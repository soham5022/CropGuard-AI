import React, { useState, useEffect } from 'react';
import { Cpu, CheckCircle2, Loader2, Sparkles, ShieldAlert } from 'lucide-react';

const ANALYSIS_STEPS = [
  { label: 'Image uploaded & RGB normalized', duration: 300 },
  { label: 'OpenCV contour & leaf segmentation', duration: 350 },
  { label: 'Deep feature vector extraction (MobileNetV3)', duration: 400 },
  { label: 'Classifying fungal/bacterial lesion patterns', duration: 400 },
  { label: 'Computing Grad-CAM attention saliency & severity', duration: 350 },
  { label: 'Synthesizing agronomic management advisory', duration: 300 }
];

export default function ScanAnalysisModal({ isOpen, imagePreview, onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(0);
      setProgress(0);
      return;
    }

    let isMounted = true;
    let stepIndex = 0;

    const runSteps = () => {
      if (stepIndex >= ANALYSIS_STEPS.length) {
        setTimeout(() => {
          if (isMounted) onComplete();
        }, 300);
        return;
      }

      const step = ANALYSIS_STEPS[stepIndex];
      setCurrentStep(stepIndex);
      setProgress(Math.round(((stepIndex + 1) / ANALYSIS_STEPS.length) * 100));

      setTimeout(() => {
        if (isMounted) {
          stepIndex++;
          runSteps();
        }
      }, step.duration);
    };

    runSteps();

    return () => {
      isMounted = false;
    };
  }, [isOpen, onComplete]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: 520, textAlign: 'center' }}>
        {/* Animated Scanner Preview */}
        <div style={{ position: 'relative', width: 220, height: 180, margin: '0 auto 20px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '2px solid var(--primary-500)', boxShadow: 'var(--shadow-emerald-lg)' }}>
          <img
            src={imagePreview}
            alt="Scanning leaf"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div className="laser-scan-line" />
          <div className="scan-grid-overlay" />
          <div style={{ position: 'absolute', top: 8, left: 8, background: 'rgba(5, 150, 105, 0.9)', color: '#fff', fontSize: '0.65rem', fontWeight: 800, padding: '2px 6px', borderRadius: 4, letterSpacing: 0.5 }}>
            INFERENCE RUNNING
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
          <Cpu size={22} className="text-primary-600" color="var(--primary-600)" />
          <h3 style={{ fontSize: '1.35rem', color: 'var(--slate-900)' }}>
            Analyzing Foliar Pathology...
          </h3>
        </div>
        <p style={{ fontSize: '0.875rem', color: 'var(--slate-500)', marginBottom: 20 }}>
          Processing specimen through dual-stage PyTorch convolutional classifier & attention localizer.
        </p>

        {/* Overall Progress Bar */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-700)', marginBottom: 6 }}>
            <span>Inference Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="progress-bar-bg" style={{ height: 8 }}>
            <div
              className="progress-bar-fill"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, var(--primary-500), var(--primary-700))',
                boxShadow: '0 0 10px rgba(16, 185, 129, 0.5)'
              }}
            />
          </div>
        </div>

        {/* Step Checkmarks List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, textAlign: 'left', background: 'var(--slate-50)', padding: 16, borderRadius: 'var(--radius-md)', border: '1px solid var(--slate-200)' }}>
          {ANALYSIS_STEPS.map((step, idx) => {
            const isDone = idx < currentStep;
            const isCurrent = idx === currentStep;

            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontSize: '0.85rem',
                  color: isDone ? 'var(--primary-800)' : isCurrent ? 'var(--slate-900)' : 'var(--slate-400)',
                  fontWeight: isCurrent ? 700 : isDone ? 600 : 400,
                  transition: 'all 200ms ease'
                }}
              >
                {isDone ? (
                  <CheckCircle2 size={18} color="var(--primary-600)" style={{ flexShrink: 0 }} />
                ) : isCurrent ? (
                  <Loader2 size={18} color="var(--primary-600)" className="animate-spin" style={{ flexShrink: 0, animation: 'spin 1s linear infinite' }} />
                ) : (
                  <div style={{ width: 18, height: 18, borderRadius: '50%', border: '2px solid var(--slate-300)', flexShrink: 0 }} />
                )}
                <span>{step.label}</span>
              </div>
            );
          })}
        </div>

        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  );
}
