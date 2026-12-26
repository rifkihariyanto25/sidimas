'use client'

import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { supabase, isAdmin } from '@/lib/supabase'
import useBeranda from './admin/useBeranda'
import Sidebar from './admin/Sidebar'
import BerandaPanel from './admin/BerandaPanel'
import KontenPanel from './admin/KontenPanel'
import { CATEGORIES } from './admin/categories'


export default function AdminDashboard() {
  const router = useRouter()
  const beranda = useBeranda()
  const { dashboardItems } = beranda
  const [items, setItems] = useState([])
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [category, setCategory] = useState('wisata')
  const [description, setDescription] = useState('')
  const [funfact, setFunfact] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [filterCategory, setFilterCategory] = useState('all')
  const [adminEmail, setAdminEmail] = useState('')
  const [imageFiles, setImageFiles] = useState([])
  const [imagePreviews, setImagePreviews] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [isEditMode, setIsEditMode] = useState(false)
  const [activePage, setActivePage] = useState('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const prevActivePageRef = useRef('dashboard')
  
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

  useEffect(() => {
    if (prevActivePageRef.current !== activePage) {
      
      if (!isEditMode) {
        setTitle('')
        setSubtitle('')
        setDescription('')
        setFunfact('')
        clearAllImages()
        setCategory(activePage)
      }
      
      prevActivePageRef.current = activePage
    }
  }, [activePage, isEditMode])

  async function loadContents() {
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
    }
  }

  function handleMultipleImageChange(e) {
    
    const files = Array.from(e.target.files)
    const remainingSlots = 5 - imagePreviews.length
    
    
    if (files.length > remainingSlots) {
      alert(`⚠️ Maksimal ${remainingSlots} gambar lagi (Total maksimal 5 gambar)`)
      return
    }
    
    const maxSize = 5 * 1024 * 1024 // 5MB
    const oversizedFiles = files.filter(file => file.size > maxSize)
    if (oversizedFiles.length > 0) {
      alert('⚠️ Beberapa file melebihi 5MB. Silakan pilih file yang lebih kecil.')
      return
    }
    
    const newFiles = [...imageFiles, ...files]
    setImageFiles(newFiles)
    
    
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
    setImageFiles(prev => prev.filter((_, i) => i !== index))
    setImagePreviews(prev => prev.filter((_, i) => i !== index))
  }

  function clearAllImages() {
    setImageFiles([])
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
    
    if (item.gambar_url) {
      const urls = item.gambar_url.split('|||').filter(url => url.trim())
      
      const previews = urls.map((url, index) => ({
        url: url.trim(),
        file: null,
        name: `Gambar ${index + 1}`,
        isExisting: true
      }))
      setImagePreviews(previews)
    }
    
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

      const newFiles = imageFiles.filter((_, index) => 
        !imagePreviews[index]?.isExisting
      )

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

        if (data && data[0]) {
          const updatedItem = { ...data[0], kategori: category }
          setItems(prev => prev.map(item => 
            item.id === editingId ? updatedItem : item
          ))
        }

        alert('✅ Konten berhasil diupdate!')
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

        alert('✅ Konten berhasil ditambahkan!')
        
        setTitle('')
        setSubtitle('')
        setCategory(activePage)
        setDescription('')
        setFunfact('')
        clearAllImages()
      }
    } catch (error) {
      console.error('Error saving content:', error.message)
      alert('❌ Gagal menyimpan konten: ' + error.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm('⚠️ Yakin ingin menghapus konten ini?')) return

    try {
      const item = items.find(i => i.id === id)
      if (!item) {
        alert('❌ Konten tidak ditemukan!')
        return
      }
      
      const tableName = getTableName(item.kategori)
      
      const { error } = await supabase
        .from(tableName)
        .delete()
        .eq('id', id)

      if (error) throw error

      setItems(prev => prev.filter(item => item.id !== id))
      alert('✅ Konten berhasil dihapus!')
    } catch (error) {
      console.error('Error deleting content:', error.message)
      alert('❌ Gagal menghapus konten: ' + error.message)
    }
  }

  const getCategoryData = (cat) => {
    if (cat === 'dashboard') {
      return {
        value: 'dashboard',
        label: '🏠 Dashboard',
        icon: '🏠',
        color: '#3b82f6',
        gradient: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)'
      }
    }
    return CATEGORIES.find(c => c.value === cat) || CATEGORIES[0]
  }

  async function handleLogout() {
    // onAuthStateChange sends the user to the login page.
    if (confirm('Yakin ingin logout?')) await supabase.auth.signOut()
  }

  function handlePageChange(page) {
    setActivePage(page)
    setCategory(page)
    setFilterCategory(page)
    if (window.innerWidth <= 768) {
      setIsSidebarOpen(false)
    }
    if (!isEditMode) {
      setTitle('')
      setSubtitle('')
      setDescription('')
      clearAllImages()
    }
  }

  // Nothing is rendered until the session is confirmed.
  if (!adminEmail) return <p style={{ padding: 24 }}>Memeriksa sesi admin...</p>

  return (
    <>
      <style jsx global>{`
        /* Media Queries for Responsive Design */
        @media (max-width: 768px) {
          .admin-sidebar {
            width: ${isSidebarOpen ? '280px' : '0'} !important;
            transform: translateX(${isSidebarOpen ? '0' : '-100%'});
          }
          .admin-main-content {
            margin-left: 0 !important;
            padding: 16px !important;
          }
          .admin-content-grid {
            grid-template-columns: 1fr !important;
          }
          .mobile-menu-toggle {
            display: flex !important;
          }
          .admin-stats-card {
            flex-direction: column !important;
            text-align: center;
          }
          .admin-stats-icon {
            width: 60px !important;
            height: 60px !important;
            font-size: 30px !important;
          }
          .admin-stats-text {
            font-size: 28px !important;
          }
          .admin-form-card, .admin-list-card {
            padding: 20px !important;
          }
          .admin-image-grid {
            grid-template-columns: repeat(auto-fill, minmax(80px, 1fr)) !important;
          }
          .item-card-content {
            flex-direction: column !important;
          }
          .item-card-buttons {
            flex-direction: row !important;
            width: 100%;
            justify-content: flex-end !important;
          }
          .item-images-grid {
            grid-template-columns: repeat(auto-fill, minmax(80px, 1fr)) !important;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .admin-sidebar {
            width: ${isSidebarOpen ? '240px' : '70px'} !important;
          }
          .admin-main-content {
            margin-left: ${isSidebarOpen ? '240px' : '70px'} !important;
            padding: 24px !important;
          }
          .admin-content-grid {
            grid-template-columns: 1fr !important;
          }
          .admin-stats-card {
            padding: 20px !important;
          }
          .admin-stats-text {
            font-size: 32px !important;
          }
          .item-images-grid {
            grid-template-columns: repeat(auto-fill, minmax(90px, 1fr)) !important;
          }
        }

        @media (min-width: 1025px) and (max-width: 1366px) {
          .admin-content-grid {
            grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)) !important;
          }
        }

        @media (max-width: 480px) {
          .admin-content-grid {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
          .admin-form-card, .admin-list-card {
            padding: 16px !important;
          }
          .admin-stats-card {
            padding: 16px !important;
          }
          .admin-main-content {
            padding: 12px !important;
          }
        }

        /* Mobile Menu Toggle Button (hidden on desktop) */
        .mobile-menu-toggle {
          display: none;
          position: fixed;
          top: 16px;
          left: 16px;
          z-index: 1001;
          background: linear-gradient(135deg, #15803d 0%, #065f46 100%);
          color: white;
          border: none;
          width: 48px;
          height: 48px;
          border-radius: 12px;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
          align-items: center;
          justify-content: center;
          font-size: 24px;
        }

        /* Overlay for mobile sidebar */
        .sidebar-overlay {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
          z-index: 999;
        }

        @media (max-width: 768px) {
          .sidebar-overlay {
            display: ${isSidebarOpen ? 'block' : 'none'};
          }
        }
      `}</style>

      {/* Mobile Menu Toggle Button */}
      <button 
        className="mobile-menu-toggle"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        aria-label="Toggle Menu"
      >
        {isSidebarOpen ? '✕' : '☰'}
      </button>

      {/* Sidebar Overlay for Mobile */}
      <div 
        className="sidebar-overlay"
        onClick={() => setIsSidebarOpen(false)}
      />

      <div style={{
        display: 'flex',
        minHeight: '100vh',
        background: '#f3f4f6'
      }}>
        <Sidebar dashboardItems={dashboardItems} items={items} adminEmail={adminEmail} activePage={activePage} isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} handleLogout={handleLogout} handlePageChange={handlePageChange} />

      {/* Main Content */}
      <div className="admin-main-content" style={{
        marginLeft: isSidebarOpen ? '280px' : '80px',
        flex: 1,
        transition: 'margin-left 0.3s ease',
        padding: '30px',
        minHeight: '100vh'
      }}>
        {/* Header */}
        <div style={{
          marginBottom: '30px'
        }}>
          <h1 style={{
            margin: '0 0 8px 0',
            fontSize: 'clamp(24px, 5vw, 32px)',
            fontWeight: '800',
            color: '#1f2937',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap'
          }}>
            {getCategoryData(activePage).icon}
            <span>Kelola {getCategoryData(activePage).label.split(' ')[1]}</span>
          </h1>
          <p style={{
            margin: 0,
            fontSize: 'clamp(13px, 2vw, 15px)',
            color: '#6b7280'
          }}>
            Tambah, edit, dan kelola konten {getCategoryData(activePage).label.split(' ')[1].toLowerCase()} Banyumas
          </p>
        </div>

        {/* Stats Card */}
        <div className="admin-stats-card" style={{
          background: `linear-gradient(135deg, ${getCategoryData(activePage).color}15 0%, ${getCategoryData(activePage).color}08 100%)`,
          border: `2px solid ${getCategoryData(activePage).color}30`,
          borderRadius: '16px',
          padding: '24px',
          marginBottom: '30px',
          display: 'flex',
          alignItems: 'center',
          gap: '20px'
        }}>
          <div className="admin-stats-icon" style={{
            background: getCategoryData(activePage).gradient,
            width: '80px',
            height: '80px',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '40px',
            boxShadow: `0 8px 20px ${getCategoryData(activePage).color}40`,
            flexShrink: 0
          }}>
            {getCategoryData(activePage).icon}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{
              fontSize: '14px',
              color: '#6b7280',
              fontWeight: '600',
              marginBottom: '4px'
            }}>
              Total Konten {getCategoryData(activePage).label.split(' ')[1]}
            </div>
            <div style={{
              fontSize: '36px',
              fontWeight: '800',
              color: getCategoryData(activePage).color
            }}
            className="admin-stats-text"
            >
              {activePage === 'dashboard' 
                ? dashboardItems.length 
                : items.filter(item => item.kategori === activePage).length
              }
            </div>
          </div>
        </div>

        {/* Conditional Content - Dashboard atau Kategori Konten */}
        {activePage === 'dashboard' ? (
          <BerandaPanel {...beranda} getCategoryData={getCategoryData} />
        ) : (
          <KontenPanel items={items} title={title} setTitle={setTitle} subtitle={subtitle} setSubtitle={setSubtitle} description={description} setDescription={setDescription} funfact={funfact} setFunfact={setFunfact} isLoading={isLoading} imagePreviews={imagePreviews} isEditMode={isEditMode} activePage={activePage} handleMultipleImageChange={handleMultipleImageChange} removeImage={removeImage} clearAllImages={clearAllImages} handleEdit={handleEdit} cancelEdit={cancelEdit} handleSubmit={handleSubmit} handleDelete={handleDelete} getCategoryData={getCategoryData} />
        )}
        {/* End of Conditional Content */}
      </div>
    </div>
    </>
  )
}
