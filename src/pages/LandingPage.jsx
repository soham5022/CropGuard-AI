import React from 'react';
import { 
  Camera, 
  LayoutDashboard, 
  Sparkles, 
  ShieldCheck, 
  Activity, 
  Layers, 
  ArrowRight, 
  Cpu, 
  Droplet, 
  Award,
  CheckCircle2,
  TrendingUp,
  FileCheck
} from 'lucide-react';
import { SAMPLE_PRESETS } from '../data/diseaseDatabase';
import { TRANSLATIONS } from '../data/translations';

export default function LandingPage({ setCurrentPage, onSelectPreset, language = 'en' }) {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 64 }}>
      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, #022c22 0%, #064e3b 40%, #065f46 100%)',
        borderRadius: 'var(--radius-xl)',
        padding: '64px 36px',
        color: '#ffffff',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-xl)'
      }}>
        {/* Ambient Decorative Blur */}
        <div style={{ position: 'absolute', top: -60, right: -60, width: 300, height: 300, borderRadius: '50%', background: 'rgba(52, 211, 153, 0.2)', filter: 'blur(60px)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 40, alignItems: 'center', position: 'relative', zIndex: 2 }}>
          {/* Left Hero Copy */}
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255, 255, 255, 0.12)', backdropFilter: 'blur(8px)', padding: '6px 14px', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.05em', color: '#a7f3d0', marginBottom: 20 }}>
              <Sparkles size={15} /> SIH 2026 PROTOTYPE READY
            </div>
            <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)', fontWeight: 800, color: '#ffffff', lineHeight: 1.15, marginBottom: 18 }}>
              {t.heroTitle}
            </h1>
            <p style={{ fontSize: '1.125rem', color: '#d1fae5', lineHeight: 1.6, marginBottom: 32, maxWidth: 540 }}>
              {t.heroSubtitle}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
              <button
                type="button"
                className="btn btn-primary btn-lg"
                style={{ background: '#10b981', color: '#064e3b', fontWeight: 800 }}
                onClick={() => setCurrentPage('scanner')}
              >
                <Camera size={20} />
                <span>{t.scanCropCTA}</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary btn-lg"
                style={{ background: 'rgba(255, 255, 255, 0.15)', color: '#ffffff', borderColor: 'rgba(255, 255, 255, 0.3)', backdropFilter: 'blur(8px)' }}
                onClick={() => setCurrentPage('dashboard')}
              >
                <LayoutDashboard size={20} />
                <span>{t.viewDashboardCTA}</span>
              </button>
            </div>

            {/* Quick Metrics */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginTop: 40, paddingTop: 24, borderTop: '1px solid rgba(255, 255, 255, 0.15)' }}>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff' }}>94.8%</div>
                <div style={{ fontSize: '0.78rem', color: '#a7f3d0' }}>Avg Model Accuracy</div>
              </div>
              <div style={{ width: 1, height: 32, background: 'rgba(255,255,255,0.2)' }} />
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff' }}>&lt; 2.0s</div>
                <div style={{ fontSize: '0.78rem', color: '#a7f3d0' }}>Inference Latency</div>
              </div>
              <div style={{ width: 1, height: 32, background: 'rgba(255,255,255,0.2)' }} />
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff' }}>Grad-CAM</div>
                <div style={{ fontSize: '0.78rem', color: '#a7f3d0' }}>Explainable AI</div>
              </div>
            </div>
          </div>

          {/* Right Hero Visual: Interactive Leaf Scanner Mockup */}
          <div style={{ position: 'relative' }}>
            <div className="card" style={{ background: '#ffffff', padding: 20, borderRadius: 'var(--radius-xl)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', border: '2px solid rgba(255,255,255,0.8)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary-800)', background: 'var(--primary-100)', padding: '3px 8px', borderRadius: 6 }}>
                  LIVE AI DIAGNOSTIC ENGINE
                </span>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--slate-500)' }}>
                  Tomato Leaf Sample
                </span>
              </div>

              <div style={{ position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden', height: 220, background: '#0f172a' }}>
                <img
                  src={SAMPLE_PRESETS[0].image}
                  alt="AI Diagnostic Mockup"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div className="laser-scan-line" />
                <div className="scan-grid-overlay" />
                <div style={{ position: 'absolute', bottom: 10, left: 10, background: 'rgba(0,0,0,0.7)', color: '#34d399', fontSize: '0.7rem', padding: '2px 8px', borderRadius: 4, fontFamily: 'monospace' }}>
                  GRAD-CAM SALIENCY [ACTIVE]
                </div>
              </div>

              <div style={{ marginTop: 14, background: 'var(--slate-50)', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--slate-200)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--slate-500)' }}>PREDICTED PATHOLOGY</div>
                    <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--slate-900)' }}>Tomato Early Blight</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary-700)' }}>94.8% Confidence</div>
                    <div style={{ fontSize: '0.72rem', color: '#c2410c', fontWeight: 700 }}>Moderate Severity (38%)</div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: 12 }}
                onClick={() => {
                  onSelectPreset(SAMPLE_PRESETS[0]);
                  setCurrentPage('scanner');
                }}
              >
                <span>Try Live Detection Demo</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Pillars */}
      <section>
        <div style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto 40px' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: 12 }}>Engineered for Smart AgriTech Impact</h2>
          <p style={{ fontSize: '1rem', color: 'var(--slate-600)' }}>
            Bridging cutting-edge computer vision research with actionable on-the-ground farmer guidance.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-6">
          <div className="card card-hover-elevate">
            <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--primary-100)', color: 'var(--primary-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <Cpu size={24} />
            </div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: 8 }}>AI-Powered Detection</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)', lineHeight: 1.5 }}>
              Deep transfer-learning models trained on thousands of plant pathology specimens for instantaneous multi-crop classification.
            </p>
          </div>

          <div className="card card-hover-elevate">
            <div style={{ width: 48, height: 48, borderRadius: 12, background: '#fef3c7', color: '#b45309', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <Activity size={24} />
            </div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: 8 }}>Severity Assessment</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)', lineHeight: 1.5 }}>
              Automated estimation of necrotic lesion surface area, quantifying disease progression from Early Stage to Critical Defoliation.
            </p>
          </div>

          <div className="card card-hover-elevate">
            <div style={{ width: 48, height: 48, borderRadius: 12, background: '#e0f2fe', color: '#0369a1', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <Layers size={24} />
            </div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: 8 }}>Explainable AI (XAI)</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)', lineHeight: 1.5 }}>
              Visual Grad-CAM heatmaps showing exact pixel activations so agronomists understand exactly why a diagnosis was reached.
            </p>
          </div>

          <div className="card card-hover-elevate">
            <div style={{ width: 48, height: 48, borderRadius: 12, background: '#dcfce7', color: '#15803d', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <TrendingUp size={24} />
            </div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: 8 }}>Crop-Health Analytics</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)', lineHeight: 1.5 }}>
              Macro epidemiology tracking, microclimate fungal risk indicators, and historical yield protection analytics.
            </p>
          </div>
        </div>
      </section>

      {/* End-to-End Workflow Diagram */}
      <section className="card" style={{ padding: '40px 32px', background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)' }}>
        <div style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto 36px' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--primary-700)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            OPERATIONAL PIPELINE
          </span>
          <h2 style={{ fontSize: '1.85rem', marginTop: 4 }}>How CropGuard AI Works</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, position: 'relative' }}>
          {[
            { step: '01', title: 'Upload / Snap Photo', desc: 'Farmer captures a clear photo of an infected leaf in the field or greenhouse.' },
            { step: '02', title: 'Edge Preprocessing', desc: 'Contour segmentation isolates foliar blade from background soil/clutter.' },
            { step: '03', title: 'Pathology Inference', desc: 'Deep convolutional network scores disease probabilities & confidence.' },
            { step: '04', title: 'Grad-CAM Saliency', desc: 'Thermal attention maps highlight lesion hotspots for explainability.' },
            { step: '05', title: 'Advisory & History', desc: 'Instant biological management guidance saved to historical analytics.' }
          ].map((item, idx) => (
            <div key={idx} style={{ background: '#ffffff', padding: 20, borderRadius: 'var(--radius-md)', border: '1px solid var(--slate-200)', position: 'relative' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-600)', fontFamily: 'var(--font-heading)' }}>
                {item.step}
              </div>
              <h4 style={{ fontSize: '1rem', margin: '8px 0 6px', color: 'var(--slate-900)' }}>{item.title}</h4>
              <p style={{ fontSize: '0.825rem', color: 'var(--slate-500)', lineHeight: 1.45, margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SIH 1-Click Demo Launcher Bar */}
      <section className="card card-gradient-primary" style={{ padding: '36px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: 12 }}>Ready for Live SIH 2026 Demonstration?</h2>
        <p style={{ color: '#ecfdf5', fontSize: '1rem', maxWidth: 620, margin: '0 auto 24px' }}>
          Test the end-to-end diagnostic pipeline immediately with pre-loaded high-resolution leaf specimens or upload your own leaf image.
        </p>
        <button
          type="button"
          className="btn btn-lg"
          style={{ background: '#ffffff', color: '#064e3b', fontWeight: 800 }}
          onClick={() => setCurrentPage('scanner')}
        >
          <Camera size={20} />
          <span>Launch AI Crop Scanner Now</span>
        </button>
      </section>
    </div>
  );
}
