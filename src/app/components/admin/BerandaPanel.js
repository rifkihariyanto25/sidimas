'use client'

import Image from 'next/image'
import { CATEGORIES } from './categories'

export default function BerandaPanel({ dashboardItems, dashboardCategory, setDashboardCategory, dashboardImagePreview, editingDashboardId, handleDashboardImageChange, handleDashboardSubmit, handleDashboardDelete, handleDashboardEdit, cancelDashboardEdit, isLoading, resetKey, getCategoryData }) {
  return (
          <div className="admin-content-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 450px), 1fr))',
            gap: '30px',
            alignItems: 'start'
          }}>
            {/* Form Card - Dashboard */}
            <div className="admin-form-card" style={{
              background: 'white',
              borderRadius: '24px',
              padding: '32px',
              boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
            }}>
              <div style={{ 
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '24px'
              }}>
                <h2 style={{ 
                  margin: 0,
                  fontSize: 'clamp(20px, 4vw, 24px)',
                  fontWeight: '700',
                  color: '#1f2937',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  flexWrap: 'wrap'
                }}>
                  {editingDashboardId ? '✏️ Edit Gambar Beranda' : '✨ Tambah Gambar Beranda'}
                </h2>
                {editingDashboardId && (
                  <button
                    type="button"
                    onClick={cancelDashboardEdit}
                    style={{
                      background: '#6b7280',
                      color: 'white',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.background = '#4b5563'}
                    onMouseLeave={(e) => e.target.style.background = '#6b7280'}
                  >
                    ✕ Batal Edit
                  </button>
                )}
              </div>
              
              <form onSubmit={handleDashboardSubmit} style={{ display: 'grid', gap: '20px' }}>
                <div>
                  <label style={{ 
                    display: 'block', 
                    fontWeight: '600', 
                    marginBottom: '8px',
                    color: '#374151',
                    fontSize: '14px'
                  }}>
                    Kategori
                  </label>
                  <select
                    value={dashboardCategory}
                    onChange={(e) => setDashboardCategory(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      border: '2px solid #e5e7eb',
                      borderRadius: '12px',
                      fontSize: '15px',
                      boxSizing: 'border-box',
                      outline: 'none'
                    }}
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ 
                    display: 'block', 
                    fontWeight: '600', 
                    marginBottom: '8px',
                    color: '#374151',
                    fontSize: '14px'
                  }}>
                    Upload Gambar
                  </label>
                  <input
                    key={resetKey}
                    type="file"
                    accept="image/*"
                    onChange={handleDashboardImageChange}
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      border: '2px dashed #e5e7eb',
                      borderRadius: '12px',
                      fontSize: '15px',
                      boxSizing: 'border-box',
                      cursor: 'pointer'
                    }}
                  />
                  <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '8px', marginBottom: 0 }}>
                    Max 5MB • Format: JPG, PNG, WEBP
                  </p>
                </div>

                {/* Image Preview */}
                {dashboardImagePreview && (
                  <div style={{
                    position: 'relative',
                    width: '100%',
                    height: '200px',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '2px solid #e5e7eb'
                  }}>
                    <Image
                      src={dashboardImagePreview}
                      alt="Preview"
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  style={{
                    background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
                    color: 'white',
                    border: 'none',
                    padding: '16px',
                    borderRadius: '12px',
                    fontSize: '16px',
                    fontWeight: '700',
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    opacity: isLoading ? 0.7 : 1,
                    transition: 'all 0.2s',
                    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                  }}
                  onMouseEnter={(e) => {
                    if (!isLoading) e.target.style.boxShadow = '0 6px 16px rgba(59, 130, 246, 0.4)'
                  }}
                  onMouseLeave={(e) => {
                    if (!isLoading) e.target.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.3)'
                  }}
                >
                  {isLoading ? '⏳ Menyimpan...' : editingDashboardId ? '✏️ Update Gambar' : '✨ Tambah Gambar'}
                </button>
              </form>
            </div>

            {/* List Card - Dashboard */}
            <div style={{
              background: 'white',
              borderRadius: '24px',
              padding: '32px',
              boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
              maxHeight: '700px',
              overflowY: 'auto'
            }}>
              <h2 style={{
                margin: '0 0 24px 0',
                fontSize: 'clamp(20px, 4vw, 24px)',
                fontWeight: '700',
                color: '#1f2937',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <span>📸 Daftar Gambar Beranda</span>
                <span style={{
                  background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
                  color: 'white',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: '700'
                }}>
                  {dashboardItems.length}
                </span>
              </h2>

              {dashboardItems.length === 0 ? (
                <div style={{
                  textAlign: 'center',
                  padding: '40px 20px',
                  color: '#9ca3af'
                }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>📸</div>
                  <p style={{ margin: 0, fontSize: '15px' }}>
                    Belum ada gambar beranda
                  </p>
                </div>
        ) : (
                <div style={{ display: 'grid', gap: '16px' }}>
                  {dashboardItems.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        background: '#f9fafb',
                        border: '2px solid #e5e7eb',
                        borderRadius: '16px',
                        padding: '16px',
                        display: 'flex',
                        gap: '16px',
                        alignItems: 'center'
                      }}
                    >
                      {/* Image Thumbnail */}
                      <div style={{
                        position: 'relative',
                        width: '80px',
                        height: '80px',
                        flexShrink: 0,
                        borderRadius: '12px',
                        overflow: 'hidden',
                        border: '2px solid #d1d5db'
                      }}>
                        <Image
                          src={item.gambar_url}
                          alt={item.kategori}
                          fill
                          style={{ objectFit: 'cover' }}
                        />
                      </div>

                      {/* Info */}
                      <div style={{ flex: 1 }}>
                        <div style={{
                          display: 'inline-block',
                          background: getCategoryData(item.kategori).gradient,
                          color: 'white',
                          padding: '4px 12px',
                          borderRadius: '8px',
                          fontSize: '13px',
                          fontWeight: '600',
                          marginBottom: '4px'
                        }}>
                          {getCategoryData(item.kategori).icon} {getCategoryData(item.kategori).label.split(' ')[1]}
                        </div>
                        <div style={{
                          fontSize: '12px',
                          color: '#6b7280'
                        }}>
                          {new Date(item.created_at).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => handleDashboardEdit(item)}
                          style={{
                            background: '#3b82f6',
                            color: 'white',
                            border: 'none',
                            padding: '8px 12px',
                            borderRadius: '8px',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                          }}
                          onMouseEnter={(e) => e.target.style.background = '#2563eb'}
                          onMouseLeave={(e) => e.target.style.background = '#3b82f6'}
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDashboardDelete(item.id)}
                          style={{
                            background: '#ef4444',
                            color: 'white',
                            border: 'none',
                            padding: '8px 12px',
                            borderRadius: '8px',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                          }}
                          onMouseEnter={(e) => e.target.style.background = '#dc2626'}
                          onMouseLeave={(e) => e.target.style.background = '#ef4444'}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
  )
}
