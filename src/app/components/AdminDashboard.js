'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase, isAdmin } from '@/lib/supabase'
import { toImages } from '@/lib/konten'
import useBeranda from './admin/useBeranda'
import Sidebar from './admin/Sidebar'
import BerandaPanel from './admin/BerandaPanel'
import KontenPanel from './admin/KontenPanel'
import { KATEGORI } from '@/lib/kategori'

export default function AdminDashboard() {
  const router = useRouter()
  const [message, setMessage] = useState(null)
  const showMessage = (text, failed = false) => setMessage({ text, failed })
  const beranda = useBeranda(showMessage)
  const { dashboardItems } = beranda
  const [items, setItems] = useState([])
  const [loadError, setLoadError] = useState(false)
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [category, setCategory] = useState('wisata')
  const [description, setDescription] = useState('')
  const [funfact, setFunfact] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [adminEmail, setAdminEmail] = useState('')
  const [imagePreviews, setImagePreviews] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [isEditMode, setIsEditMode] = useState(false)
  const [activePage, setActivePage] = useState('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  // On a phone the menu covers the page, so it starts closed.
  useEffect(() => {
    const closeOnPhone = () => window.innerWidth < 768 && setIsSidebarOpen(false)
    const onEscape = (e) => e.key === 'Escape' && closeOnPhone()
    closeOnPhone()
    window.addEventListener('keydown', onEscape)
    return () => window.removeEventListener('keydown', onEscape)
  }, [])

  useEffect(() => {
    const check = (session) => {
      if (isAdmin(session?.user)) setAdminEmail(session.user.email)
      else {
        setAdminEmail('')
        router.replace('/admin/login')
      }
    }
    supabase.auth.getSession().then(({ data }) => check(data.session))
    const { data } = supabase.auth.onAuthStateChange((_event, session) => check(session))
    return () => data.subscription.unsubscribe()
  }, [router])

  useEffect(() => {
    loadContents()
  }, [])

  async function loadContents() {
    setLoadError(false)
    try {
      const [wisataResult, kulinerResult, budayaResult] = await Promise.all([
        supabase.from('konten_wisata').select('*').order('created_at', { ascending: false }),
        supabase.from('konten_kuliner').select('*').order('created_at', { ascending: false }),
        supabase.from('konten_budaya').select('*').order('created_at', { ascending: false })
      ])

      if (wisataResult.error) throw wisataResult.error
      if (kulinerResult.error) throw kulinerResult.error
      if (budayaResult.error) throw budayaResult.error
      
      const allItems = [
        ...(wisataResult.data || []).map(item => ({ ...item, kategori: 'wisata' })),
        ...(kulinerResult.data || []).map(item => ({ ...item, kategori: 'kuliner' })),
        ...(budayaResult.data || []).map(item => ({ ...item, kategori: 'budaya' }))
      ]
      
      allItems.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      
      setItems(allItems)
    } catch (error) {
      console.error('Error loading contents:', error.message)
      setLoadError(true)
    }
  }

  function handleMultipleImageChange(e) {
    
    const files = Array.from(e.target.files)
    const remainingSlots = 5 - imagePreviews.length
    
    
    if (files.length > remainingSlots) {
      showMessage(`Paling banyak 5 foto. Sisa tempat: ${remainingSlots}.`, true)
      return
    }
    
    const maxSize = 5 * 1024 * 1024 // 5MB
    const oversizedFiles = files.filter(file => file.size > maxSize)
    if (oversizedFiles.length > 0) {
      showMessage('Ada foto yang lebih dari 5 MB. Pilih foto yang lebih kecil.', true)
      return
    }
    
    files.forEach(file => {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreviews(prev => {
          const updated = [...prev, {
            url: reader.result,
            file: file,
            name: file.name
          }]
          return updated
        })
      }
      reader.readAsDataURL(file)
    })
  }

  function removeImage(index) {
    setImagePreviews(prev => prev.filter((_, i) => i !== index))
  }

  function clearAllImages() {
    setImagePreviews([])
  }

  function getTableName(kategori) {
    return `konten_${kategori}` // 'wisata' -> 'konten_wisata'
  }

  function handleEdit(item) {
    setIsEditMode(true)
    setEditingId(item.id)
    setTitle(item.nama)
    setSubtitle(item.subtittle || '')
    setCategory(item.kategori)
    setDescription(item.deskripsi || '')
    setFunfact(item.funfact || '')
    
    setImagePreviews(toImages(item.gambar_url).map((url, index) => ({
      url,
      file: null,
      name: `Gambar ${index + 1}`,
      isExisting: true
    })))
    
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelEdit() {
    setIsEditMode(false)
    setEditingId(null)
    setTitle('')
    setSubtitle('')
    setCategory(activePage)
    setDescription('')
    setFunfact('')
    clearAllImages()
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return

    setIsLoading(true)
    
    try {
      let gambarUrls = []

      const existingUrls = imagePreviews
        .filter(preview => preview.isExisting)
        .map(preview => preview.url)

      const newFiles = imagePreviews.filter(preview => !preview.isExisting).map(preview => preview.file)

      for (const file of newFiles) {
        const fileExt = file.name.split('.').pop()
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`
        const filePath = `konten/${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('images')
          .upload(filePath, file)

        if (uploadError) throw uploadError

        const { data: urlData } = supabase.storage
          .from('images')
          .getPublicUrl(filePath)

        gambarUrls.push(urlData.publicUrl)
      }

      const allUrls = [...existingUrls, ...gambarUrls]
      const gambarUrlsString = allUrls.join('|||')

      if (isEditMode) {
        const updateData = {
          nama: title.trim(),
          subtittle: subtitle.trim(),
          deskripsi: description.trim(),
          funfact: funfact.trim(),
          gambar_url: gambarUrlsString,
        }

        const tableName = getTableName(category)
        
        const { data, error } = await supabase
          .from(tableName)
          .update(updateData)
          .eq('id', editingId)
          .select()

        if (error) throw error
        if (!data.length) throw new Error('konten tidak ditemukan atau akun ini tidak berhak mengubahnya.')

        if (data && data[0]) {
          const updatedItem = { ...data[0], kategori: category }
          setItems(prev => prev.map(item => 
            item.id === editingId ? updatedItem : item
          ))
        }

        showMessage('Perubahan tersimpan.')
        cancelEdit()
      } else {
        const newItem = {
          nama: title.trim(),
          subtittle: subtitle.trim(),
          deskripsi: description.trim(),
          funfact: funfact.trim(),
          gambar_url: gambarUrlsString,
        }

        const tableName = getTableName(activePage)
        
        const { data, error } = await supabase
          .from(tableName)
          .insert([newItem])
          .select()

        if (error) throw error

        if (data && data[0]) {
          const insertedItem = { ...data[0], kategori: activePage }
          setItems(prev => [insertedItem, ...prev])
        }

        showMessage('Konten ditambahkan.')
        
        setTitle('')
        setSubtitle('')
        setCategory(activePage)
        setDescription('')
        setFunfact('')
        clearAllImages()
      }
    } catch (error) {
      console.error('Error saving content:', error.message)
      showMessage('Gagal menyimpan: ' + error.message, true)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Hapus konten ini? Tindakan ini tidak bisa dibatalkan.')) return

    try {
      const item = items.find(i => i.id === id)
      if (!item) {
        showMessage('Konten tidak ditemukan.', true)
        return
      }
      
      const tableName = getTableName(item.kategori)
      
      const { data, error } = await supabase
        .from(tableName)
        .delete()
        .eq('id', id)
        .select('id')

      if (error) throw error
      if (!data.length) throw new Error('konten tidak ditemukan atau akun ini tidak berhak menghapusnya.')

      setItems(prev => prev.filter(item => item.id !== id))
      showMessage('Konten dihapus.')
    } catch (error) {
      console.error('Error deleting content:', error.message)
      showMessage('Gagal menghapus: ' + error.message, true)
    }
  }

  async function handleKeluar() {
    // onAuthStateChange sends the user to the login page.
    if (confirm('Yakin ingin keluar?')) await supabase.auth.signOut()
  }

  function handlePageChange(page) {
    if (window.innerWidth < 768) setIsSidebarOpen(false)
    if (page === activePage) return
    if (isEditMode && !confirm('Perubahan belum disimpan. Pindah halaman dan batalkan edit?')) return
    cancelEdit()
    setMessage(null)
    setActivePage(page)
    setCategory(page)
  }

  // Nothing is rendered until the session is confirmed.
  if (!adminEmail) return <p className="p-6">Memeriksa sesi admin...</p>

  const label = activePage === 'dashboard' ? 'gambar beranda' : KATEGORI[activePage].label.toLowerCase()

  return (
    <div className="min-h-screen bg-daun-50">
      <button
        type="button"
        className="tombol fixed left-4 top-4 z-50 md:hidden"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        aria-expanded={isSidebarOpen}
        aria-controls="menu-admin"
      >
        {isSidebarOpen ? 'Tutup' : 'Menu'}
      </button>
      {isSidebarOpen && <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setIsSidebarOpen(false)} />}

      <Sidebar dashboardCount={beranda.loadError ? '-' : dashboardItems.length} items={items} loadError={loadError} adminEmail={adminEmail} activePage={activePage} isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} handleKeluar={handleKeluar} handlePageChange={handlePageChange} />

      <main className={`px-4 pb-10 pt-24 transition-[margin] md:p-8 ${isSidebarOpen ? 'md:ml-72' : 'md:ml-24'}`}>
        <h1 className="text-3xl">Kelola {label}</h1>
        <p className="mt-2 max-w-[70ch]">
          Perubahan di panel ini belum tampil di situs. Halaman publik memakai isi di src/lib/data-konten.js.
        </p>

        <div role="status" className="sticky top-20 z-20 md:top-4">
          {message && (
            <div className={`mt-4 flex items-center justify-between gap-4 rounded-lg border-2 px-4 py-2 font-semibold ${message.failed ? 'border-red-800 bg-red-50 text-red-800' : 'border-daun-700 bg-daun-100 text-daun-900'}`}>
              <p>{message.text}</p>
              <button type="button" className="min-h-[44px] shrink-0 px-2 underline" onClick={() => setMessage(null)}>Tutup</button>
            </div>
          )}
        </div>

        <div className="mt-6">
          {activePage === 'dashboard' ? (
            <BerandaPanel {...beranda} />
          ) : (
            <KontenPanel loadError={loadError} loadContents={loadContents} items={items.filter((item) => item.kategori === activePage)} label={label} title={title} setTitle={setTitle} subtitle={subtitle} setSubtitle={setSubtitle} description={description} setDescription={setDescription} funfact={funfact} setFunfact={setFunfact} isLoading={isLoading} imagePreviews={imagePreviews} isEditMode={isEditMode} handleMultipleImageChange={handleMultipleImageChange} removeImage={removeImage} clearAllImages={clearAllImages} handleEdit={handleEdit} cancelEdit={cancelEdit} handleSubmit={handleSubmit} handleDelete={handleDelete} />
          )}
        </div>
      </main>
    </div>
  )
}
