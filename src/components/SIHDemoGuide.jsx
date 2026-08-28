import React, { useState } from 'react';
import { Presentation, CheckCircle, ChevronDown, ChevronUp, Sparkles, ArrowRight, Play } from 'lucide-react';

export default function SIHDemoGuide({ onSelectPreset, navigateTo }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      style={{
        background: 'linear-gradient(90deg, #0f172a 0%, #1e293b 100%)',
        color: '#ffffff',
        borderBottom: '1px solid #334155',
        fontSize: '0.825rem',
        padding: '8px 16px',
        zIndex: 40,
        position: 'relative'
      }}
    >
      <div style={{ maxWidth: 1320, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ background: '#10b981', color: '#0f172a', padding: '2px 8px', borderRadius: 4, fontWeight: 800, fontSize: '0.7rem' }}>
            SIH 2026
          </div>
          <span style={{ fontWeight: 600, color: '#f1f5f9' }}>
            Smart India Hackathon Live Presentation Mode
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            type="button"
            className="btn btn-sm btn-outline-primary"
            style={{ color: '#34d399', borderColor: '#059669', padding: '4px 10px', fontSize: '0.75rem' }}
            onClick={() => setIsOpen(!isOpen)}
          >
            <Presentation size={13} />
            <span>{isOpen ? 'Hide 3-Min Pitch Guide' : 'Show 3-Min Pitch Guide'}</span>
            {isOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </button>
        </div>
      </div>

      {/* Expanded Pitch Flow */}
      {isOpen && (
        <div
          style={{
            maxWidth: 1320,
            margin: '12px auto 4px',
            padding: '12px 16px',
            background: 'rgba(255, 255, 255, 0.06)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid rgba(255, 255, 255, 0.12)'
          }}
        >
          <div style={{ fontWeight: 700, color: '#34d399', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={14} /> Recommended 3-Minute SIH Jury Flow:
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: 10, borderRadius: 6, borderLeft: '3px solid #10b981' }}>
              <div style={{ fontWeight: 700, color: '#e2e8f0' }}>1. Overview &amp; Dashboard</div>
              <p style={{ color: '#94a3b8', fontSize: '0.75rem', margin: '4px 0 0' }}>
                Show total scans, weather microclimate risk alerts, and field disease tracking.
              </p>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.3)', padding: 10, borderRadius: 6, borderLeft: '3px solid #06b6d4' }}>
              <div style={{ fontWeight: 700, color: '#e2e8f0' }}>2. 1-Click AI Scanner</div>
              <p style={{ color: '#94a3b8', fontSize: '0.75rem', margin: '4px 0 0' }}>
                Select Tomato Early Blight preset or upload leaf to trigger OpenCV/PyTorch pipeline.
              </p>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.3)', padding: 10, borderRadius: 6, borderLeft: '3px solid #f59e0b' }}>
              <div style={{ fontWeight: 700, color: '#e2e8f0' }}>3. Explainable AI (XAI)</div>
              <p style={{ color: '#94a3b8', fontSize: '0.75rem', margin: '4px 0 0' }}>
                Demonstrate Grad-CAM heatmap split slider showing focus on concentric lesions.
              </p>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.3)', padding: 10, borderRadius: 6, borderLeft: '3px solid #ec4899' }}>
              <div style={{ fontWeight: 700, color: '#e2e8f0' }}>4. Guidance &amp; Analytics</div>
              <p style={{ color: '#94a3b8', fontSize: '0.75rem', margin: '4px 0 0' }}>
                Show immediate agronomic advice, save scan to history, and view Recharts analytics.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
