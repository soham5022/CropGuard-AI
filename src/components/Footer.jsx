import React from 'react';
import { Sprout, ShieldAlert, Cpu, Heart, ExternalLink } from 'lucide-react';

export default function Footer({ setCurrentPage }) {
  return (
    <footer style={{ background: '#0f172a', color: '#94a3b8', borderTop: '1px solid #1e293b', padding: '40px 20px 80px', marginTop: 'auto' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 32 }}>
        {/* Brand Col */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#ffffff', fontWeight: 800, fontSize: '1.25rem', marginBottom: 12 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--primary-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Sprout size={20} color="#fff" />
            </div>
            <span>CropGuard AI</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: 1.5, marginBottom: 16 }}>
            Smart India Hackathon 2026 Prototype. Deep learning foliar pathology prediction, Explainable AI Grad-CAM visualization, and agronomic management for resilient agriculture.
          </p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#1e293b', padding: '4px 10px', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', color: '#34d399', fontWeight: 600 }}>
            <Cpu size={14} /> MobileNetV3 + PyTorch Engine
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: '#f8fafc', fontSize: '0.95rem', marginBottom: 14 }}>Core Modules</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.85rem' }}>
            <li><a href="#scanner" onClick={(e) => { e.preventDefault(); setCurrentPage('scanner'); }} style={{ color: '#94a3b8' }}>AI Leaf Scanner</a></li>
            <li><a href="#dashboard" onClick={(e) => { e.preventDefault(); setCurrentPage('dashboard'); }} style={{ color: '#94a3b8' }}>Farmer Health Dashboard</a></li>
            <li><a href="#library" onClick={(e) => { e.preventDefault(); setCurrentPage('library'); }} style={{ color: '#94a3b8' }}>Crop Disease Knowledge Base</a></li>
            <li><a href="#analytics" onClick={(e) => { e.preventDefault(); setCurrentPage('analytics'); }} style={{ color: '#94a3b8' }}>Macro Epidemiology Analytics</a></li>
            <li><a href="#settings" onClick={(e) => { e.preventDefault(); setCurrentPage('settings'); }} style={{ color: '#94a3b8' }}>FastAPI Backend Settings</a></li>
          </ul>
        </div>

        {/* Agricultural Safety Standard */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#fde047', fontWeight: 700, fontSize: '0.9rem', marginBottom: 10 }}>
            <ShieldAlert size={18} /> Agronomic Notice
          </div>
          <p style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.5 }}>
            CropGuard AI provides preliminary diagnostic guidance. Always confirm with your local Krishi Vigyan Kendra (KVK) or state agricultural extension officers before deploying major chemical interventions.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '32px auto 0', paddingTop: 20, borderTop: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, fontSize: '0.8rem', color: '#475569' }}>
        <div>
          © 2026 CropGuard AI — Built for Smart India Hackathon (SIH)
        </div>
        <div>
          Production Standard Agricultural SaaS Architecture
        </div>
      </div>
    </footer>
  );
}
