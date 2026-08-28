import React, { useState } from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  Share2, 
  Download, 
  Save, 
  RefreshCw, 
  ShieldAlert, 
  Sparkles, 
  Leaf, 
  Bug, 
  Layers, 
  Clock, 
  ExternalLink,
  MessageCircle,
  FileText
} from 'lucide-react';
import confetti from 'canvas-confetti';
import ConfidenceMeter from '../components/ConfidenceMeter';
import SeverityBadge from '../components/SeverityBadge';
import HeatmapViewer from '../components/HeatmapViewer';
import { storageService } from '../services/storageService';
import { TRANSLATIONS } from '../data/translations';

export default function ResultPage({
  resultData,
  uploadedImage,
  setCurrentPage,
  onNewScan,
  language = 'en'
}) {
  const [isSaved, setIsSaved] = useState(false);
  const [saveToast, setSaveToast] = useState(false);
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  if (!resultData) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px' }}>
        <h2>No Scan Diagnostic Available</h2>
        <p style={{ color: 'var(--slate-500)', marginBottom: 20 }}>
          Please scan or select a crop leaf to generate an AI diagnosis.
        </p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setCurrentPage('scanner')}
        >
          Go to AI Scanner
        </button>
      </div>
    );
  }

  const {
    crop = 'Tomato',
    disease = 'Early Blight',
    pathogen = 'Alternaria solani',
    confidence = 94.2,
    severity = 'Moderate',
    affected_area = 38,
    symptoms = ['Concentric dark brown lesions', 'Yellow chlorotic halos', 'Lower leaf defoliation'],
    recommendations = [
      'Prune heavily blighted lower foliage and dispose off-premises.',
      'Ensure strict drip irrigation; avoid leaf wetting.',
      'Apply Bacillus subtilis or Trichoderma viride bio-fungicide.'
    ],
    explanation = '',
    heatmap_focal_points = [],
    heatmap_url = null,
    isLiveApi = false,
    source = 'Demo AI Engine (Deterministic)'
  } = resultData;

  const isHealthy = severity === 'Healthy' || disease.toLowerCase().includes('healthy');

  // Trigger celebration confetti if healthy
  React.useEffect(() => {
    if (isHealthy) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  }, [isHealthy]);

  const handleSaveToHistory = () => {
    storageService.saveScan({
      crop,
      disease,
      pathogen,
      confidence,
      severity,
      affectedArea: affected_area,
      symptoms,
      recommendations,
      explanation,
      imageUrl: uploadedImage || resultData.imageUrl
    });
    setIsSaved(true);
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 3000);
  };

  const handlePrintOrExport = () => {
    window.print();
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(
      `🌾 CropGuard AI Diagnostic Report 🌾\n\n` +
      `• Crop: ${crop}\n` +
      `• Diagnosis: ${disease} (${severity} Severity)\n` +
      `• AI Confidence: ${confidence}%\n` +
      `• Affected Canopy Area: ${affected_area}%\n\n` +
      `Immediate Actions:\n` +
      recommendations.slice(0, 2).map((r, i) => `${i + 1}. ${r}`).join('\n') +
      `\n\nGenerated with CropGuard AI (SIH 2026 Prototype)`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div style={{ maxWidth: 1040, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* Toast Notification */}
      {saveToast && (
        <div
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            background: 'var(--primary-800)',
            color: '#ffffff',
            padding: '12px 20px',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-xl)',
            zIndex: 150,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            animation: 'fadeIn 200ms ease'
          }}
        >
          <CheckCircle2 size={20} color="#34d399" />
          <span>Diagnostic record successfully saved to history!</span>
        </div>
      )}

      {/* Top Banner: Engine Source & Action Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ background: isLiveApi ? 'var(--primary-100)' : '#fef3c7', color: isLiveApi ? 'var(--primary-800)' : '#92400e', border: `1px solid ${isLiveApi ? 'var(--primary-300)' : '#fde68a'}`, padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={13} />
            <span>Source: {source}</span>
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--slate-500)' }}>
            Diagnosis timestamp: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleSaveToHistory}
            disabled={isSaved}
          >
            <Save size={15} color={isSaved ? '#059669' : 'inherit'} />
            <span>{isSaved ? 'Saved to History' : t.saveHistory}</span>
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handlePrintOrExport}
          >
            <Download size={15} />
            <span>{t.exportReport}</span>
          </button>

          <button
            type="button"
            className="btn btn-sm"
            style={{ background: '#25D366', color: '#ffffff' }}
            onClick={handleShareWhatsApp}
          >
            <MessageCircle size={15} />
            <span>Share</span>
          </button>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={onNewScan}
          >
            <RefreshCw size={15} />
            <span>Scan Another</span>
          </button>
        </div>
      </div>

      {/* Primary Diagnostic Summary Card */}
      <div className="card" style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f0fdf4 100%)', border: '1.5px solid var(--primary-200)', padding: 32 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32, alignItems: 'center' }}>
          {/* Left: Specimen Details */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--slate-500)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {t.cropDetected}
              </span>
              <span style={{ background: 'var(--slate-200)', padding: '2px 8px', borderRadius: 4, fontSize: '0.75rem', fontWeight: 700, color: 'var(--slate-700)' }}>
                {crop}
              </span>
            </div>

            <h1 style={{ fontSize: '2.4rem', color: isHealthy ? 'var(--primary-800)' : '#991b1b', lineHeight: 1.15, marginBottom: 8 }}>
              {disease}
            </h1>

            {pathogen && pathogen !== 'None' && (
              <div style={{ fontSize: '0.9rem', color: 'var(--slate-600)', marginBottom: 16, fontStyle: 'italic' }}>
                Causal Pathogen: <strong>{pathogen}</strong>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <SeverityBadge severity={severity} size="large" />
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', color: 'var(--slate-600)' }}>
                <Clock size={15} /> Estimated Progression: <strong>{isHealthy ? 'N/A' : severity === 'High' ? 'Advanced' : 'Mid Stage'}</strong>
              </div>
            </div>
          </div>

          {/* Right: Confidence Gauge & Affected Surface Area */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, background: '#ffffff', padding: 24, borderRadius: 'var(--radius-lg)', border: '1px solid var(--slate-200)', boxShadow: 'var(--shadow-sm)' }}>
            <ConfidenceMeter confidence={confidence} />

            {/* Affected Area Bar */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: 6 }}>
                <span style={{ fontWeight: 600, color: 'var(--slate-700)' }}>
                  {t.affectedArea}
                </span>
                <span style={{ fontWeight: 800, color: isHealthy ? 'var(--primary-700)' : '#c2410c' }}>
                  {affected_area}%
                </span>
              </div>
              <div className="progress-bar-bg" style={{ height: 10 }}>
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${affected_area}%`,
                    backgroundColor: isHealthy ? '#10b981' : affected_area > 50 ? '#ef4444' : '#f59e0b'
                  }}
                />
              </div>
              <div style={{ fontSize: '0.725rem', color: 'var(--slate-400)', marginTop: 4 }}>
                *Calculated via OpenCV contour pixel thresholding
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Symptoms Identified */}
      {symptoms && symptoms.length > 0 && (
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontSize: '1.05rem', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Bug size={18} color="var(--primary-600)" />
            <span>{t.symptomsTitle}</span>
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {symptoms.map((symp, idx) => (
              <div
                key={idx}
                style={{
                  background: isHealthy ? 'var(--primary-50)' : '#fef2f2',
                  color: isHealthy ? 'var(--primary-800)' : '#991b1b',
                  border: `1px solid ${isHealthy ? 'var(--primary-200)' : '#fecaca'}`,
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6
                }}
              >
                <CheckCircle2 size={14} />
                <span>{symp}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Explainable AI (XAI) Grad-CAM Heatmap Viewer */}
      <HeatmapViewer
        originalImage={uploadedImage || resultData.imageUrl}
        heatmapUrl={heatmap_url}
        focalPoints={heatmap_focal_points}
        explanation={explanation}
        crop={crop}
        disease={disease}
      />

      {/* Recommended Agronomic Management Guidance */}
      <div className="card" style={{ padding: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <Leaf size={22} color="var(--primary-600)" />
          <div>
            <h3 style={{ fontSize: '1.35rem' }}>{t.managementTitle}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>
              Scientifically verified, non-prescriptive agronomic guidance for {crop}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Col 1: Immediate Field Action */}
          <div style={{ background: '#f8fafc', padding: 20, borderRadius: 'var(--radius-md)', border: '1px solid var(--slate-200)' }}>
            <h4 style={{ fontSize: '0.95rem', color: '#b91c1c', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <AlertTriangle size={16} /> {t.immediateAction}
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.85rem', color: 'var(--slate-700)' }}>
              {recommendations.slice(0, 2).map((rec, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <span style={{ color: '#b91c1c', fontWeight: 700 }}>•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2: Preventive & Cultural Control */}
          <div style={{ background: '#f8fafc', padding: 20, borderRadius: 'var(--radius-md)', border: '1px solid var(--slate-200)' }}>
            <h4 style={{ fontSize: '0.95rem', color: 'var(--primary-800)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <ShieldAlert size={16} /> {t.culturalMethods}
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.85rem', color: 'var(--slate-700)' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <span style={{ color: 'var(--primary-700)', fontWeight: 700 }}>•</span>
                <span>Switch from overhead sprinklers to drip irrigation to keep foliar surface dry.</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <span style={{ color: 'var(--primary-700)', fontWeight: 700 }}>•</span>
                <span>Maintain 60cm row spacing to facilitate maximum canopy air circulation.</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Safe Biological & Bio-fungicides */}
          <div style={{ background: '#f8fafc', padding: 20, borderRadius: 'var(--radius-md)', border: '1px solid var(--slate-200)' }}>
            <h4 style={{ fontSize: '0.95rem', color: '#0369a1', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={16} /> {t.biologicalTreatments}
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.85rem', color: 'var(--slate-700)' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <span style={{ color: '#0369a1', fontWeight: 700 }}>•</span>
                <span>Foliar spray of <em>Bacillus subtilis</em> or <em>Trichoderma viride</em> (2g/L).</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <span style={{ color: '#0369a1', fontWeight: 700 }}>•</span>
                <span>Cold-pressed Neem seed oil spray (0.5% v/v) as a preventative spore barrier.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Mandatory Agricultural Disclaimer */}
        <div style={{ marginTop: 24, padding: 16, borderRadius: 'var(--radius-md)', background: '#fffbeb', border: '1px solid #fef3c7', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <ShieldAlert size={20} color="#b45309" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#92400e', marginBottom: 2 }}>
              {t.disclaimerTitle}
            </div>
            <p style={{ fontSize: '0.8rem', color: '#78350f', margin: 0, lineHeight: 1.45 }}>
              {t.disclaimerText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
