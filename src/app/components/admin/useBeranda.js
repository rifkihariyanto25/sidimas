'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

// Images of the home page slider (table `konten`).
export default function useBeranda() {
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
      alert('File melebihi 5MB. Silakan pilih file yang lebih kecil.')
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
      alert('Pilih gambar terlebih dahulu!')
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
          throw new Error(`Gagal upload gambar: ${uploadError.message}. Pastikan bucket 'images' sudah dibuat di Supabase Storage.`)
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
        alert('Konten beranda berhasil diupdate!')
      } else {
        const { error } = await supabase
          .from('konten')
          .insert([{
            kategori: dashboardCategory,
            gambar_url: imageUrl
          }])

        if (error) throw error
        alert('Konten beranda berhasil ditambahkan!')
      }

      setDashboardCategory('wisata')
      setDashboardImageFile(null)
      setDashboardImagePreview('')
      setEditingDashboardId(null)
      setResetKey(prev => prev + 1)

      await loadDashboardContents()

    } catch (error) {
      console.error('Error:', error)
      alert('Gagal menyimpan konten: ' + error.message)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleDashboardDelete(id) {
    if (!confirm('Yakin ingin menghapus konten ini?')) return

    try {
      const { data, error } = await supabase
        .from('konten')
        .delete()
        .eq('id', id)
        .select('id')

      if (error) throw error
      if (!data.length) throw new Error('gambar tidak ditemukan atau akun ini tidak berhak menghapusnya.')

      alert('Konten berhasil dihapus!')
      await loadDashboardContents()
    } catch (error) {
      console.error('Error:', error)
      alert('Gagal menghapus konten: ' + error.message)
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
