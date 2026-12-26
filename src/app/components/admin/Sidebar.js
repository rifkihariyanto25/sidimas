'use client'

import { CATEGORIES } from './categories'

export default function Sidebar({ dashboardCount, items, loadError, adminEmail, activePage, isSidebarOpen, setIsSidebarOpen, handleKeluar, handlePageChange }) {
  return (
        <div className="admin-sidebar" style={{
          width: isSidebarOpen ? '280px' : '80px',
          background: '#17330b',
          color: 'white',
          transition: 'all 0.3s ease',
          position: 'fixed',
          height: '100dvh',
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          boxShadow: '4px 0 20px rgba(0,0,0,0.1)',
          zIndex: 1000
        }}>
        {/* Logo & Toggle */}
        <div style={{
          padding: '24px 20px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          {isSidebarOpen && (
            <div>
              <h2 style={{
                color: 'white',
                margin: 0,
                fontSize: '22px',
                fontWeight: '800',
                letterSpacing: '-0.5px'
              }}>
                SIDimas
              </h2>
              <p style={{
                margin: '4px 0 0 0',
                fontSize: '12px',
                opacity: 0.8
              }}>
                Panel admin
              </p>
            </div>
          )}
          <button
            className="hidden md:block"
            aria-label={isSidebarOpen ? 'Kecilkan menu' : 'Lebarkan menu'}
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              color: 'white',
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
          >
            {isSidebarOpen ? '«' : '»'}
          </button>
        </div>

        {/* Navigation Menu */}
        <div style={{ padding: '20px 12px' }}>
          {isSidebarOpen && (
            <div style={{
              fontSize: '13px',
              fontWeight: '700',
              opacity: 0.6,
              marginBottom: '12px',
              paddingLeft: '12px'
            }}>
              Menu Utama
            </div>
          )}
          
          {/* Dashboard Menu */}
          <button
            aria-label="Gambar Beranda"
            onClick={() => handlePageChange('dashboard')}
            style={{
              width: '100%',
              background: activePage === 'dashboard' ? 'rgba(255,255,255,0.15)' : 'transparent',
              border: activePage === 'dashboard' ? '2px solid rgba(255,255,255,0.3)' : '2px solid transparent',
              color: 'white',
              padding: isSidebarOpen ? '14px 16px' : '14px 8px',
              borderRadius: '12px',
              marginBottom: '8px',
              cursor: 'pointer',
              fontSize: '15px',
              fontWeight: activePage === 'dashboard' ? '700' : '600',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'all 0.2s',
              textAlign: 'left',
              justifyContent: isSidebarOpen ? 'flex-start' : 'center'
            }}
            onMouseEnter={(e) => {
              if (activePage !== 'dashboard') {
                e.target.style.background = 'rgba(255,255,255,0.08)'
              }
            }}
            onMouseLeave={(e) => {
              if (activePage !== 'dashboard') {
                e.target.style.background = 'transparent'
              }
            }}
          >
            {!isSidebarOpen && <span aria-hidden="true">Ber</span>}
            {isSidebarOpen && (
              <>
                <span style={{ flex: 1 }}>Gambar Beranda</span>
                <span style={{
                  background: activePage === 'dashboard' ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.15)',
                  padding: '4px 10px',
                  borderRadius: '12px',
                  fontSize: '13px',
                  fontWeight: '700'
                }}>
                  {dashboardCount}
                </span>
              </>
            )}
          </button>

          {isSidebarOpen && (
            <div style={{
              fontSize: '13px',
              fontWeight: '700',
              opacity: 0.6,
              marginTop: '20px',
              marginBottom: '12px',
              paddingLeft: '12px'
            }}>
              Kategori Konten
            </div>
          )}
          
          {CATEGORIES.map(cat => {
            const isActive = activePage === cat.value
            const itemCount = loadError ? '-' : items.filter(item => item.kategori === cat.value).length
            
            return (
              <button
                key={cat.value}
                aria-label={cat.label}
                onClick={() => handlePageChange(cat.value)}
                style={{
                  width: '100%',
                  background: isActive ? 'rgba(255,255,255,0.15)' : 'transparent',
                  border: isActive ? '2px solid rgba(255,255,255,0.3)' : '2px solid transparent',
                  color: 'white',
                  padding: isSidebarOpen ? '14px 16px' : '14px 8px',
                  borderRadius: '12px',
                  marginBottom: '8px',
                  cursor: 'pointer',
                  fontSize: '15px',
                  fontWeight: isActive ? '700' : '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'all 0.2s',
                  textAlign: 'left',
                  justifyContent: isSidebarOpen ? 'flex-start' : 'center'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.target.style.background = 'rgba(255,255,255,0.08)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.target.style.background = 'transparent'
                  }
                }}
              >
                {!isSidebarOpen && <span aria-hidden="true">{cat.label.slice(0, 3)}</span>}
                {isSidebarOpen && (
                  <>
                    <span style={{ flex: 1 }}>{cat.label}</span>
                    <span style={{
                      background: isActive ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.15)',
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '13px',
                      fontWeight: '700'
                    }}>
                      {itemCount}
                    </span>
                  </>
                )}
              </button>
            )
          })}
        </div>

        {/* User Info & Keluar */}
        <div style={{
          marginTop: 'auto',
          padding: '20px',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          background: 'rgba(0,0,0,0.1)'
        }}>
          {isSidebarOpen ? (
            <>
              <div style={{
                background: 'rgba(255,255,255,0.1)',
                padding: '12px',
                borderRadius: '10px',
                marginBottom: '12px',
                fontSize: '13px'
              }}>
                <div style={{ opacity: 0.7, fontSize: '13px', marginBottom: '4px' }}>
                  Masuk sebagai
                </div>
                <div style={{ fontWeight: '700', wordBreak: 'break-word' }}>
                  {adminEmail}
                </div>
              </div>
              <button
                onClick={handleKeluar}
                style={{
                  width: '100%',
                  background: 'rgba(220, 38, 38, 0.2)',
                  border: '2px solid rgba(220, 38, 38, 0.3)',
                  color: 'white',
                  padding: '12px',
                  borderRadius: '10px',
                  fontSize: '14px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(220, 38, 38, 0.3)'
                  e.target.style.borderColor = 'rgba(220, 38, 38, 0.5)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(220, 38, 38, 0.2)'
                  e.target.style.borderColor = 'rgba(220, 38, 38, 0.3)'
                }}
              >
                Keluar
              </button>
            </>
          ) : (
            <button
              onClick={handleKeluar}
              style={{
                width: '100%',
                background: 'rgba(220, 38, 38, 0.2)',
                border: 'none',
                color: 'white',
                padding: '12px',
                borderRadius: '10px',
                fontSize: '20px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.background = 'rgba(220, 38, 38, 0.3)'}
              onMouseLeave={(e) => e.target.style.background = 'rgba(220, 38, 38, 0.2)'}
              title="Keluar"
            >
              Keluar
            </button>
          )}
        </div>
      </div>
  )
}
