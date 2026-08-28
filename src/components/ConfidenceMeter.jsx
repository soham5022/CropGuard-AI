import React from 'react';
import { Award, Zap } from 'lucide-react';

export default function ConfidenceMeter({ confidence = 94.2, showDetails = true, variant = 'radial' }) {
  const score = Math.min(100, Math.max(0, Number(confidence) || 0));
  
  // Determine color theme
  let color = '#10b981'; // emerald
  let ratingText = 'High Precision';
  
  if (score >= 90) {
    color = '#10b981';
    ratingText = 'High Precision';
  } else if (score >= 75) {
    color = '#0284c7';
    ratingText = 'Reliable Match';
  } else {
    color = '#f59e0b';
    ratingText = 'Moderate Signal';
  }

  // Radial calculations for SVG circle
  const size = 110;
  const strokeWidth = 9;
  const center = size / 2;
  const radius = center - strokeWidth;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  if (variant === 'bar') {
    return (
      <div style={{ width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.875rem' }}>
          <span style={{ fontWeight: 600, color: 'var(--slate-700)', display: 'flex', alignItems: 'center', gap: 5 }}>
            <Zap size={14} color={color} /> AI Confidence Score
          </span>
          <span style={{ fontWeight: 700, color }}>{score.toFixed(1)}%</span>
        </div>
        <div className="progress-bar-bg" style={{ height: 10 }}>
          <div 
            className="progress-bar-fill" 
            style={{ 
              width: `${score}%`, 
              backgroundColor: color,
              boxShadow: `0 0 12px ${color}80` 
            }} 
          />
        </div>
        {showDetails && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: '0.75rem', color: 'var(--slate-500)' }}>
            <span>Model Agreement</span>
            <span style={{ fontWeight: 600, color: 'var(--slate-700)' }}>{ratingText}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <div className="gauge-circular" style={{ width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          {/* Track background */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="transparent"
            stroke="var(--slate-100)"
            strokeWidth={strokeWidth}
          />
          {/* Progress circle */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="transparent"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          />
        </svg>
        <div style={{ position: 'absolute', textAlign: 'center' }}>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--slate-900)' }}>
            {score.toFixed(1)}%
          </span>
          <div style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--slate-400)', textTransform: 'uppercase' }}>
            Score
          </div>
        </div>
      </div>

      {showDetails && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
            <Award size={16} color={color} />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--slate-800)' }}>
              {ratingText}
            </span>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--slate-500)', lineHeight: 1.35, margin: 0, maxWidth: 160 }}>
            Convoluted feature vector correlation to field pathology database.
          </p>
        </div>
      )}
    </div>
  );
}
