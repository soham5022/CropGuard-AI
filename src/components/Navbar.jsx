import React from 'react';
import { 
  Sprout, 
  LayoutDashboard, 
  Camera, 
  History, 
  BookOpen, 
  BarChart3, 
  Settings, 
  Globe, 
  CheckCircle,
  Menu,
  X
} from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';

export default function Navbar({ 
  currentPage, 
  setCurrentPage, 
  isDemoMode, 
  language, 
  setLanguage,
  mobileMenuOpen,
  setMobileMenuOpen
}) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const navItems = [
    { id: 'dashboard', label: t.navDashboard, icon: LayoutDashboard },
    { id: 'scanner', label: t.navScanner, icon: Camera, isPrimary: true },
    { id: 'history', label: t.navHistory, icon: History },
    { id: 'library', label: t.navLibrary, icon: BookOpen },
    { id: 'analytics', label: t.navAnalytics, icon: BarChart3 },
    { id: 'settings', label: t.navSettings, icon: Settings }
  ];

  return (
    <>
      <header className="navbar-wrapper">
        <div className="navbar-container">
          {/* Brand Identity */}
          <div 
            className="brand-logo" 
            style={{ cursor: 'pointer' }}
            onClick={() => setCurrentPage('landing')}
          >
            <div className="brand-icon-box">
              <Sprout size={24} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>CropGuard</span>
                <span style={{ color: 'var(--primary-600)' }}>AI</span>
              </div>
              <div style={{ fontSize: '0.65rem', fontWeight: 600, color: 'var(--slate-500)', marginTop: -3, letterSpacing: '0.02em' }}>
                AGRITECH INTELLIGENCE
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <ul className="nav-links">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => setCurrentPage(item.id)}
                    style={{ border: 'none', background: 'transparent' }}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right Action Suite: Mode Badge & Language Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Mode Indicator */}
            <div 
              className="nav-badge-live" 
              style={{ cursor: 'pointer' }}
              onClick={() => setCurrentPage('settings')}
              title="Click to configure AI Engine Backend"
            >
              <div className={isDemoMode ? 'pulse-dot-amber' : 'pulse-dot'} />
              <span>{isDemoMode ? t.demoModeBadge : t.liveApiBadge}</span>
            </div>

            {/* Language Selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'var(--slate-100)', padding: '4px 8px', borderRadius: 'var(--radius-md)', border: '1px solid var(--slate-200)' }}>
              <Globe size={15} color="var(--slate-600)" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  fontWeight: 600,
                  fontSize: '0.8rem',
                  color: 'var(--slate-700)',
                  cursor: 'pointer',
                  outline: 'none'
                }}
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
                <option value="mr">मराठी</option>
                <option value="es">Español</option>
              </select>
            </div>

            {/* Quick Scan CTA Button */}
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setCurrentPage('scanner')}
              style={{ display: currentPage === 'scanner' ? 'none' : 'inline-flex' }}
            >
              <Camera size={15} />
              <span>Scan Leaf</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="mobile-nav-bar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <div
              key={item.id}
              className={`mobile-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setCurrentPage(item.id)}
              style={{ cursor: 'pointer' }}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </div>
          );
        })}
      </nav>
    </>
  );
}
