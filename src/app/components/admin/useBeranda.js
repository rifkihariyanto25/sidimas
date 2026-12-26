'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

// Images of the home page slider (table `konten`).
export default function useBeranda(showMessage) {
  const [isLoading, setIsLoading] = useState(false)
  const [resetKey, setResetKey] = useState(0)
  const [dashboardItems, setDashboardItems] = useState([])
  const [loadError, setLoadError] = useState(false)
  const [dashboardCategory, setDashboardCategory] = useState('wisata')
  const [dashboardImageFile, setDashboardImageFile] = useState(null)
  const [dashboardImagePreview, setDashboardImagePreview] = useState('')
  const [editingDashboardId, setEditingDashboardId] = useState(null)

  useEffect(() => {
    loadDashboardContents()
  }, [])

  async function loadDashboardContents() {
    setLoadError(false)
    try {
      const { data, error } = await supabase
        .from('konten')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      
      setDashboardItems(data || [])
    } catch (error) {
      console.error('Error loading dashboard contents:', error.message)
      setLoadError(true)
    }
  }

  function handleDashboardImageChange(e) {
    const file = e.target.files[0]
    if (!file) return

    const maxSize = 5 * 1024 * 1024
    if (file.size > maxSize) {
      showMessage('Ukuran foto lebih dari 5 MB. Pilih foto yang lebih kecil.', true)
      return
    }

    setDashboardImageFile(file)

    const reader = new FileReader()
    reader.onloadend = () => {
      setDashboardImagePreview(reader.result)
    }
    reader.readAsDataURL(file)
  }

  async function handleDashboardSubmit(e) {
    e.preventDefault()
    
    if (!dashboardImageFile && !editingDashboardId) {
      showMessage('Pilih foto terlebih dahulu.', true)
      return
    }

    setIsLoading(true)

    try {
      let imageUrl = ''

      if (dashboardImageFile) {
        const fileExt = dashboardImageFile.name.split('.').pop()
        const fileName = `konten_${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`
        const filePath = `${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('images')
          .upload(filePath, dashboardImageFile, {
            cacheControl: '3600',
            upsert: false
          })

        if (uploadError) {
          console.error('Upload error:', uploadError)
          throw new Error(`Foto gagal diunggah: ${uploadError.message}. Pastikan bucket 'images' sudah dibuat di Supabase Storage.`)
        }

        const { data: { publicUrl } } = supabase.storage
          .from('images')
          .getPublicUrl(filePath)

        imageUrl = publicUrl
      }

      if (editingDashboardId) {
        const updateData = {
          kategori: dashboardCategory,
          ...(imageUrl && { gambar_url: imageUrl })
        }

        const { data, error } = await supabase
          .from('konten')
          .update(updateData)
          .eq('id', editingDashboardId)
          .select('id')

        if (error) throw error
        if (!data.length) throw new Error('gambar tidak ditemukan atau akun ini tidak berhak mengubahnya.')
        showMessage('Perubahan gambar beranda tersimpan.')
      } else {
        const { error } = await supabase
          .from('konten')
          .insert([{
            kategori: dashboardCategory,
            gambar_url: imageUrl
          }])

        if (error) throw error
        showMessage('Gambar beranda ditambahkan.')
      }

      setDashboardCategory('wisata')
      setDashboardImageFile(null)
      setDashboardImagePreview('')
      setEditingDashboardId(null)
      setResetKey(prev => prev + 1)

      await loadDashboardContents()

    } catch (error) {
      console.error('Error:', error)
      showMessage('Gagal menyimpan: ' + error.message, true)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleDashboardDelete(id) {
    if (!confirm('Hapus gambar ini? Tindakan ini tidak bisa dibatalkan.')) return

    try {
      const { data, error } = await supabase
        .from('konten')
        .delete()
        .eq('id', id)
        .select('id')

      if (error) throw error
      if (!data.length) throw new Error('gambar tidak ditemukan atau akun ini tidak berhak menghapusnya.')

      showMessage('Gambar beranda dihapus.')
      await loadDashboardContents()
    } catch (error) {
      console.error('Error:', error)
      showMessage('Gagal menghapus: ' + error.message, true)
    }
  }

  function handleDashboardEdit(item) {
    setEditingDashboardId(item.id)
    setDashboardCategory(item.kategori)
    setDashboardImagePreview(item.gambar_url)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelDashboardEdit() {
    setEditingDashboardId(null)
    setDashboardCategory('wisata')
    setDashboardImageFile(null)
    setDashboardImagePreview('')
    setResetKey(prev => prev + 1)
  }

  return {
    loadError,
    dashboardItems,
    setDashboardItems,
    dashboardCategory,
    setDashboardCategory,
    dashboardImageFile,
    setDashboardImageFile,
    dashboardImagePreview,
    setDashboardImagePreview,
    editingDashboardId,
    setEditingDashboardId,
    loadDashboardContents,
    handleDashboardImageChange,
    handleDashboardSubmit,
    handleDashboardDelete,
    handleDashboardEdit,
    cancelDashboardEdit,
    isLoading,
    resetKey,
  }
}
