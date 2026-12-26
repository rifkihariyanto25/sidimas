'use client'

import Image from 'next/image'

export default function KontenPanel({ items, title, setTitle, subtitle, setSubtitle, description, setDescription, funfact, setFunfact, isLoading, imagePreviews, isEditMode, activePage, handleMultipleImageChange, removeImage, clearAllImages, handleEdit, cancelEdit, handleSubmit, handleDelete, getCategoryData }) {
  return (
        <div className="admin-content-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 450px), 1fr))',
          gap: '30px',
          alignItems: 'start'
        }}>
          {/* Form Card */}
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
                {isEditMode ? '✏️ Edit Konten' : '✨ Tambah Konten Baru'}
              </h2>
              {isEditMode && (
                <button
                  type="button"
                  onClick={cancelEdit}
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
            
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '20px' }}>
              <div>
                <label style={{ 
                  display: 'block', 
                  fontWeight: '600', 
                  marginBottom: '8px',
                  color: '#374151',
                  fontSize: '14px'
                }}>
                  Nama Konten
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Baturraden, Soto Sokaraja, Wayang Kulit"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '15px',
                    boxSizing: 'border-box',
                    transition: 'all 0.2s',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                  required
                />
              </div>

              <div>
                <label style={{ 
                  display: 'block', 
                  fontWeight: '600', 
                  marginBottom: '8px',
                  color: '#374151',
                  fontSize: '14px'
                }}>
                  Sub Judul
                  <span style={{ 
                    color: '#9ca3af', 
                    fontSize: '12px', 
                    fontWeight: '400',
                    marginLeft: '6px'
                  }}>
                    (opsional)
                  </span>
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="Contoh: Wisata Alam Sejuk di Kaki Gunung Slamet"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '15px',
                    boxSizing: 'border-box',
                    transition: 'all 0.2s',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#65a30d'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                />
              </div>

              {/* Kategori Info (Read-only, determined by sidebar) */}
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
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '14px 16px',
                  border: `2px solid ${getCategoryData(activePage).color}`,
                  borderRadius: '12px',
                  background: `${getCategoryData(activePage).color}10`,
                  gap: '12px'
                }}>
                  <span style={{ fontSize: '24px' }}>{getCategoryData(activePage).icon}</span>
                  <span style={{ 
                    fontWeight: '700', 
                    color: getCategoryData(activePage).color,
                    fontSize: '16px',
                    flex: 1
                  }}>
                    {getCategoryData(activePage).label.split(' ')[1]}
                  </span>
                  <span style={{
                    background: getCategoryData(activePage).gradient,
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '700'
                  }}>
                    Aktif
                  </span>
                </div>
              </div>

              <div>
                <label style={{ 
                  display: 'block', 
                  fontWeight: '600', 
                  marginBottom: '8px',
                  color: '#374151',
                  fontSize: '14px'
                }}>
                  Deskripsi
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ceritakan tentang konten ini..."
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '15px',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                    boxSizing: 'border-box',
                    transition: 'all 0.2s',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#65a30d'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                />
              </div>

              {/* Fun Fact Field */}
              <div>
                <label style={{ 
                  display: 'block', 
                  fontWeight: '600', 
                  marginBottom: '8px',
                  color: '#374151',
                  fontSize: '14px'
                }}>
                  💡 Fun Fact
                  <span style={{ 
                    color: '#9ca3af', 
                    fontSize: '12px', 
                    fontWeight: '400',
                    marginLeft: '6px'
                  }}>
                    (fakta unik/menarik)
                  </span>
                </label>
                <textarea
                  value={funfact}
                  onChange={(e) => setFunfact(e.target.value)}
                  placeholder="Tambahkan fakta menarik atau unik tentang konten ini..."
                  rows={2}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '15px',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                    boxSizing: 'border-box',
                    transition: 'all 0.2s',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#f59e0b'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                />
              </div>

              {/* Upload Gambar */}
              <div>
                <label style={{ 
                  display: 'block', 
                  fontWeight: '600', 
                  marginBottom: '8px',
                  color: '#374151',
                  fontSize: '14px'
                }}>
                  📷 Gambar (Maksimal 5 foto)
                  <span style={{ 
                    color: '#65a30d', 
                    fontSize: '13px', 
                    fontWeight: '700',
                    marginLeft: '8px',
                    background: '#f0fdf4',
                    padding: '2px 8px',
                    borderRadius: '6px'
                  }}>
                    {imagePreviews.length}/5
                  </span>
                </label>
                
                {/* Preview Grid */}
                {imagePreviews.length > 0 && (
                  <div 
                    key={`preview-grid-${activePage}`}
                    className="admin-image-grid"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
                      gap: '12px',
                      marginBottom: '12px'
                    }}
                  >
                    {imagePreviews.map((preview, index) => (
                      <div key={`${activePage}-preview-${index}`} style={{ 
                        position: 'relative',
                        aspectRatio: '1',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                      }}>
                        <Image 
                          src={preview.url} 
                          alt={`Preview ${index + 1}`}
                          width={200}
                          height={200}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          style={{
                            position: 'absolute',
                            top: '6px',
                            right: '6px',
                            background: '#dc2626',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50%',
                            width: '26px',
                            height: '26px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
                            transition: 'all 0.2s'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.background = '#b91c1c'
                            e.target.style.transform = 'scale(1.1)'
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.background = '#dc2626'
                            e.target.style.transform = 'scale(1)'
                          }}
                          title="Hapus gambar"
                        >
                          ✕
                        </button>
                        <div style={{
                          position: 'absolute',
                          bottom: '6px',
                          left: '6px',
                          background: 'rgba(0,0,0,0.7)',
                          color: 'white',
                          padding: '3px 8px',
                          borderRadius: '6px',
                          fontSize: '11px',
                          fontWeight: '700',
                          backdropFilter: 'blur(4px)'
                        }}>
                          #{index + 1}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                {/* Upload Button (muncul jika belum 5 gambar) */}
                {imagePreviews.length < 5 && (
                  <label 
                    key={`upload-label-${activePage}`}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '100%',
                      height: '130px',
                      border: '2px dashed #d1d5db',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      background: '#f9fafb'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#65a30d'
                      e.currentTarget.style.background = '#f0fdf4'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#d1d5db'
                      e.currentTarget.style.background = '#f9fafb'
                    }}>
                    <input
                      key={`upload-input-${activePage}`}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleMultipleImageChange}
                      style={{ display: 'none' }}
                    />
                    <div style={{ fontSize: '40px', marginBottom: '8px' }}>📷</div>
                    <div style={{ fontSize: '14px', color: '#6b7280', fontWeight: '600' }}>
                      Klik untuk upload gambar
                    </div>
                    <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '4px' }}>
                      {5 - imagePreviews.length} slot tersisa • PNG, JPG (Max 5MB/file)
                    </div>
                  </label>
                )}

                {/* Clear All Button */}
                {imagePreviews.length > 1 && (
                  <button
                    type="button"
                    onClick={clearAllImages}
                    style={{
                      marginTop: '8px',
                      width: '100%',
                      background: '#f3f4f6',
                      color: '#6b7280',
                      border: '1px solid #e5e7eb',
                      padding: '8px',
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = '#fee2e2'
                      e.target.style.color = '#dc2626'
                      e.target.style.borderColor = '#fecaca'
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = '#f3f4f6'
                      e.target.style.color = '#6b7280'
                      e.target.style.borderColor = '#e5e7eb'
                    }}
                  >
                    🗑️ Hapus Semua Gambar
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                style={{
                  background: 'linear-gradient(135deg, #84cc16 0%, #65a30d 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '16px',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  boxShadow: '0 4px 15px rgba(101, 163, 13, 0.4)',
                  opacity: isLoading ? 0.7 : 1
                }}
                onMouseEnter={(e) => !isLoading && (e.target.style.transform = 'translateY(-2px)', e.target.style.boxShadow = '0 6px 20px rgba(101, 163, 13, 0.5)')}
                onMouseLeave={(e) => !isLoading && (e.target.style.transform = 'translateY(0)', e.target.style.boxShadow = '0 4px 15px rgba(101, 163, 13, 0.4)')}
              >
                {isLoading ? '⏳ Menyimpan...' : (isEditMode ? '💾 Update Konten' : '✨ Tambah Konten')}
              </button>
            </form>
          </div>

          {/* List Card */}
          <div className="admin-list-card" style={{
            background: 'white',
            borderRadius: '24px',
            padding: '32px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
            minHeight: '600px'
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '24px',
              flexWrap: 'wrap',
              gap: '12px'
            }}>
              <h2 style={{ 
                margin: 0,
                fontSize: 'clamp(20px, 4vw, 24px)',
                fontWeight: '700',
                color: '#1f2937',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                flexWrap: 'wrap'
              }}>
                <span>📋</span>
                <span>Daftar {getCategoryData(activePage).label.split(' ')[1]}</span>
              </h2>
              <div style={{
                background: `${getCategoryData(activePage).color}15`,
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '700',
                color: getCategoryData(activePage).color
              }}>
                {items.filter(item => item.kategori === activePage).length} Konten
              </div>
            </div>

            {items.filter(item => item.kategori === activePage).length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '60px 20px',
                color: '#9ca3af'
              }}>
                <div style={{ fontSize: '64px', marginBottom: '16px' }}>📭</div>
                <p style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>
                  Belum ada konten {getCategoryData(activePage).label.split(' ')[1].toLowerCase()}
                </p>
                <p style={{ margin: '8px 0 0 0', fontSize: '14px' }}>
                  Mulai tambahkan konten baru!
                </p>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '16px', maxHeight: '700px', overflowY: 'auto', paddingRight: '8px' }}>
                {items.filter(item => item.kategori === activePage).map(item => {
                  const catData = getCategoryData(item.kategori)
                  
                  let imageUrls = []
                  if (item.gambar_url) {
                    imageUrls = item.gambar_url.split('|||').filter(url => url.trim()).map(url => url.trim())
                  }
                  
                  return (
                    <div
                      key={item.id}
                      style={{
                        border: '2px solid #f3f4f6',
                        borderRadius: '16px',
                        padding: '20px',
                        background: 'white',
                        transition: 'all 0.2s',
                        cursor: 'pointer'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = catData.color
                        e.currentTarget.style.boxShadow = `0 8px 25px ${catData.color}20`
                        e.currentTarget.style.transform = 'translateY(-2px)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = '#f3f4f6'
                        e.currentTarget.style.boxShadow = 'none'
                        e.currentTarget.style.transform = 'translateY(0)'
                      }}
                    >
                      {/* Multiple Images Grid */}
                      {imageUrls.length > 0 && (
                        <div className="item-images-grid" style={{
                          display: 'grid',
                          gridTemplateColumns: imageUrls.length === 1 ? '1fr' : 'repeat(auto-fill, minmax(100px, 1fr))',
                          gap: '8px',
                          marginBottom: '16px'
                        }}>
                          {imageUrls.slice(0, 5).map((url, idx) => (
                            <div key={idx} style={{ position: 'relative', aspectRatio: '1' }}>
                              <Image 
                                src={url} 
                                alt={`${item.nama} ${idx + 1}`}
                                width={100}
                                height={100}
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                  borderRadius: '10px'
                                }}
                              />
                              {imageUrls.length > 1 && (
                                <div style={{
                                  position: 'absolute',
                                  bottom: '4px',
                                  right: '4px',
                                  background: 'rgba(0,0,0,0.7)',
                                  color: 'white',
                                  padding: '2px 6px',
                                  borderRadius: '4px',
                                  fontSize: '10px',
                                  fontWeight: '600'
                                }}>
                                  {idx + 1}/{imageUrls.length}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                      
                      <div className="item-card-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '16px' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ marginBottom: '12px' }}>
                            <span style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              padding: '6px 14px',
                              borderRadius: '20px',
                              fontSize: '13px',
                              fontWeight: '700',
                              color: 'white',
                              background: catData.gradient,
                            }}>
                              {catData.icon} {catData.label.split(' ')[1].toUpperCase()}
                            </span>
                          </div>
                          <h3 style={{ 
                            margin: '0 0 4px 0', 
                            fontSize: 'clamp(18px, 3vw, 20px)',
                            fontWeight: '700',
                            color: '#1f2937',
                            wordBreak: 'break-word'
                          }}>
                            {item.nama}
                          </h3>
                          {item.subtittle && (
                            <p style={{ 
                              margin: '0 0 8px 0', 
                              color: '#16a34a', 
                              fontSize: 'clamp(13px, 2vw, 14px)', 
                              fontWeight: '600',
                              lineHeight: '1.4',
                              wordBreak: 'break-word'
                            }}>
                              {item.subtittle}
                            </p>
                          )}
                          {item.deskripsi && (
                            <p style={{ 
                              margin: 0, 
                              color: '#6b7280', 
                              fontSize: 'clamp(13px, 2vw, 14px)', 
                              lineHeight: '1.6',
                              wordBreak: 'break-word'
                            }}>
                              {item.deskripsi}
                            </p>
                          )}
                        </div>
                        <div className="item-card-buttons" style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                          <button
                            onClick={() => handleEdit(item)}
                            style={{
                              background: '#dbeafe',
                              border: 'none',
                              color: '#2563eb',
                              padding: '10px',
                              borderRadius: '10px',
                              fontSize: '18px',
                              cursor: 'pointer',
                              transition: 'all 0.2s',
                              lineHeight: 1
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.background = '#2563eb'
                              e.target.style.color = 'white'
                              e.target.style.transform = 'scale(1.1)'
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.background = '#dbeafe'
                              e.target.style.color = '#2563eb'
                              e.target.style.transform = 'scale(1)'
                            }}
                            title="Edit konten"
                          >
                            ✏️
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            style={{
                              background: '#fee2e2',
                              border: 'none',
                              color: '#dc2626',
                              padding: '10px',
                              borderRadius: '10px',
                              fontSize: '18px',
                              cursor: 'pointer',
                              transition: 'all 0.2s',
                              lineHeight: 1
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.background = '#dc2626'
                              e.target.style.color = 'white'
                              e.target.style.transform = 'scale(1.1)'
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.background = '#fee2e2'
                              e.target.style.color = '#dc2626'
                              e.target.style.transform = 'scale(1)'
                            }}
                            title="Hapus konten"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
  )
}
