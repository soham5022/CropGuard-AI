import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  User, 
  Server, 
  Globe, 
  Bell, 
  Database, 
  Cpu, 
  ShieldCheck, 
  Check, 
  RefreshCw, 
  AlertCircle,
  ExternalLink,
  Code
} from 'lucide-react';
import { storageService } from '../services/storageService';
import { apiService } from '../services/apiService';
import { TRANSLATIONS } from '../data/translations';

export default function SettingsPage({ 
  isDemoMode, 
  setIsDemoMode, 
  language, 
  setLanguage 
}) {
  const [profile, setProfile] = useState(storageService.getProfile());
  const [settings, setSettings] = useState(storageService.getSettings());
  const [apiTesting, setApiTesting] = useState(false);
  const [apiStatus, setApiStatus] = useState(null); // null | 'connected' | 'offline'
  const [saveSuccess, setSaveSuccess] = useState(false);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const handleProfileChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSettingsChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveAll = () => {
    storageService.saveProfile(profile);
    storageService.saveSettings({
      ...settings,
      mode: isDemoMode ? 'demo' : 'api',
      language
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const testApiConnection = async () => {
    setApiTesting(true);
    setApiStatus(null);
    const isOnline = await apiService.checkBackendHealth();
    setApiStatus(isOnline ? 'connected' : 'offline');
    setApiTesting(false);
  };

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* Header */}
      <div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--primary-700)', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
          <Settings size={16} /> Configuration &amp; Architecture
        </div>
        <h1 style={{ fontSize: '1.85rem' }}>{t.navSettings}</h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--slate-500)' }}>
          Manage your farm identity, language localization, AI model operational mode, and FastAPI integration.
        </p>
      </div>

      {saveSuccess && (
        <div style={{ background: '#d1fae5', color: '#065f46', border: '1px solid #a7f3d0', padding: '12px 16px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem', fontWeight: 600 }}>
          <Check size={18} />
          <span>All farmer profile &amp; system settings saved successfully!</span>
        </div>
      )}

      {/* Section 1: AI Model & Backend Connection Architecture */}
      <div className="card" style={{ padding: 24, border: '1.5px solid var(--primary-200)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Server size={22} color="var(--primary-600)" />
          <div>
            <h3 style={{ fontSize: '1.2rem' }}>AI Inference Engine Mode</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>
              Toggle between client-side deterministic simulation and live FastAPI backend
            </p>
          </div>
        </div>

        {/* Toggle Mode Radio Buttons */}
        <div className="grid grid-cols-2 gap-4" style={{ marginBottom: 20 }}>
          <div
            onClick={() => {
              setIsDemoMode(true);
              handleSettingsChange('mode', 'demo');
            }}
            style={{
              padding: 16,
              borderRadius: 'var(--radius-md)',
              border: `2px solid ${isDemoMode ? 'var(--primary-600)' : 'var(--slate-200)'}`,
              background: isDemoMode ? 'var(--primary-50)' : '#ffffff',
              cursor: 'pointer',
              transition: 'all 150ms'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontWeight: 800, color: 'var(--slate-900)', fontSize: '0.95rem' }}>
                🌟 Demo AI Engine (Recommended for SIH Pitch)
              </span>
              <span style={{ width: 16, height: 16, borderRadius: '50%', border: `2px solid ${isDemoMode ? 'var(--primary-600)' : 'var(--slate-300)'}`, background: isDemoMode ? 'var(--primary-600)' : 'transparent' }} />
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--slate-600)', margin: 0, lineHeight: 1.4 }}>
              Zero-latency offline execution with pre-tuned pathology vector models, simulated Grad-CAM heatmaps, and full sample presets.
            </p>
          </div>

          <div
            onClick={() => {
              setIsDemoMode(false);
              handleSettingsChange('mode', 'api');
            }}
            style={{
              padding: 16,
              borderRadius: 'var(--radius-md)',
              border: `2px solid ${!isDemoMode ? 'var(--primary-600)' : 'var(--slate-200)'}`,
              background: !isDemoMode ? 'var(--primary-50)' : '#ffffff',
              cursor: 'pointer',
              transition: 'all 150ms'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontWeight: 800, color: 'var(--slate-900)', fontSize: '0.95rem' }}>
                ⚡ Connected FastAPI REST Backend
              </span>
              <span style={{ width: 16, height: 16, borderRadius: '50%', border: `2px solid ${!isDemoMode ? 'var(--primary-600)' : 'var(--slate-300)'}`, background: !isDemoMode ? 'var(--primary-600)' : 'transparent' }} />
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--slate-600)', margin: 0, lineHeight: 1.4 }}>
              Dispatches multipart leaf image payloads to live PyTorch server running MobileNetV3 / EfficientNet inference.
            </p>
          </div>
        </div>

        {/* API Endpoint Config & Health Test */}
        <div style={{ background: 'var(--slate-50)', padding: 16, borderRadius: 'var(--radius-md)', border: '1px solid var(--slate-200)' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--slate-700)', marginBottom: 6 }}>
            FastAPI Backend Endpoint URL (VITE_API_URL):
          </label>
          <div style={{ display: 'flex', gap: 10 }}>
            <input
              type="text"
              value={settings.apiUrl || 'http://localhost:8000'}
              onChange={(e) => handleSettingsChange('apiUrl', e.target.value)}
              placeholder="http://localhost:8000"
              style={{
                flex: 1,
                padding: '9px 12px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--slate-300)',
                fontSize: '0.875rem'
              }}
            />
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={testApiConnection}
              disabled={apiTesting}
            >
              <RefreshCw size={14} className={apiTesting ? 'animate-spin' : ''} />
              <span>{apiTesting ? 'Testing...' : 'Test Connection'}</span>
            </button>
          </div>

          {apiStatus && (
            <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', fontWeight: 600, color: apiStatus === 'connected' ? '#059669' : '#dc2626' }}>
              {apiStatus === 'connected' ? (
                <>
                  <ShieldCheck size={16} color="#059669" />
                  <span>FastAPI Service is Online &amp; Responding (PyTorch Model Ready)</span>
                </>
              ) : (
                <>
                  <AlertCircle size={16} color="#dc2626" />
                  <span>FastAPI Service not detected on endpoint. Application will fallback gracefully to Demo Mode.</span>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Section 2: Farmer & Agronomist Profile */}
      <div className="card" style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <User size={22} color="var(--primary-600)" />
          <div>
            <h3 style={{ fontSize: '1.2rem' }}>Farmer Profile &amp; Farm Identity</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>
              Used to contextualize microclimate advisories and export reports
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--slate-700)', marginBottom: 4 }}>
              Farmer / Agronomist Name
            </label>
            <input
              type="text"
              value={profile.name || ''}
              onChange={(e) => handleProfileChange('name', e.target.value)}
              style={{ width: '100%', padding: '8px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--slate-200)', fontSize: '0.875rem' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--slate-700)', marginBottom: 4 }}>
              Farm / Greenhouse Name
            </label>
            <input
              type="text"
              value={profile.farmName || ''}
              onChange={(e) => handleProfileChange('farmName', e.target.value)}
              style={{ width: '100%', padding: '8px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--slate-200)', fontSize: '0.875rem' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--slate-700)', marginBottom: 4 }}>
              Geographic Location / District
            </label>
            <input
              type="text"
              value={profile.location || ''}
              onChange={(e) => handleProfileChange('location', e.target.value)}
              style={{ width: '100%', padding: '8px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--slate-200)', fontSize: '0.875rem' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--slate-700)', marginBottom: 4 }}>
              Total Cultivated Acreage
            </label>
            <input
              type="text"
              value={profile.farmSize || ''}
              onChange={(e) => handleProfileChange('farmSize', e.target.value)}
              style={{ width: '100%', padding: '8px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--slate-200)', fontSize: '0.875rem' }}
            />
          </div>
        </div>
      </div>

      {/* Section 3: SIH 2026 Technical Architecture Blueprint */}
      <div className="card" style={{ padding: 24, background: '#0f172a', color: '#f8fafc', border: '1px solid #334155' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Code size={22} color="#34d399" />
          <div>
            <h3 style={{ fontSize: '1.2rem', color: '#ffffff' }}>SIH 2026 Technical Architecture Specification</h3>
            <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
              Full-stack design schema prepared for production deployment
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4" style={{ fontSize: '0.8rem' }}>
          <div style={{ background: '#1e293b', padding: 14, borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontWeight: 800, color: '#34d399', marginBottom: 6 }}>FastAPI REST API Contract:</div>
            <code style={{ color: '#e2e8f0', fontFamily: 'monospace', display: 'block', lineHeight: 1.6 }}>
              POST /predict (file: UploadFile)<br />
              GET&nbsp; /history (user_id: int)<br />
              GET&nbsp; /diseases (crop_filter: str)<br />
              GET&nbsp; /analytics (range: str)<br />
              GET&nbsp; /scan/&#123;id&#125;
            </code>
          </div>

          <div style={{ background: '#1e293b', padding: 14, borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontWeight: 800, color: '#38bdf8', marginBottom: 6 }}>PostgreSQL Database Schema:</div>
            <code style={{ color: '#e2e8f0', fontFamily: 'monospace', display: 'block', lineHeight: 1.6 }}>
              • users (id, name, email, farm_size)<br />
              • scans (id, user_id, crop, disease, conf, severity, area, image_url, created_at)<br />
              • diseases (id, name, crop, symptoms, management)
            </code>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div style={{ textAlign: 'right' }}>
        <button
          type="button"
          className="btn btn-primary btn-lg"
          onClick={handleSaveAll}
        >
          <Check size={18} />
          <span>Save System Preferences</span>
        </button>
      </div>
    </div>
  );
}
