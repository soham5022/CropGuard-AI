import React, { useState, useEffect, useRef } from 'react';
import { Layers, Sliders, Eye, Info, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { generateGradCAMHeatmap } from '../utils/heatmapGenerator';

export default function HeatmapViewer({
  originalImage,
  heatmapUrl,
  focalPoints = [],
  explanation = '',
  crop = 'Tomato',
  disease = 'Early Blight'
}) {
  const [activeTab, setActiveTab] = useState('split'); // 'split' | 'overlay'
  const [opacity, setOpacity] = useState(0.75);
  const [splitPos, setSplitPos] = useState(50); // percentage 0-100
  const [generatedHeatmap, setGeneratedHeatmap] = useState(heatmapUrl || null);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  // Generate dynamic Grad-CAM overlay if no pre-rendered heatmapUrl provided
  useEffect(() => {
    if (heatmapUrl) {
      setGeneratedHeatmap(heatmapUrl);
    } else if (originalImage) {
      generateGradCAMHeatmap(originalImage, focalPoints).then((url) => {
        setGeneratedHeatmap(url);
      });
    }
  }, [originalImage, heatmapUrl, focalPoints]);

  const handlePointerMove = (e) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
    const pos = Math.max(5, Math.min(95, ((x - rect.left) / rect.width) * 100));
    setSplitPos(pos);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="card" style={{ padding: 24, border: '1px solid var(--primary-200)', background: '#ffffff' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--primary-700)', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <Sparkles size={16} /> Explainable AI (XAI) Engine
          </div>
          <h3 style={{ fontSize: '1.25rem', marginTop: 2 }}>Grad-CAM Attention Heatmap</h3>
        </div>

        {/* View Mode Switcher */}
        <div style={{ display: 'flex', background: 'var(--slate-100)', padding: 4, borderRadius: 'var(--radius-md)', gap: 4 }}>
          <button
            type="button"
            className={`btn btn-sm ${activeTab === 'split' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ border: 'none', padding: '6px 12px' }}
            onClick={() => setActiveTab('split')}
          >
            <Sliders size={14} /> Split Slider
          </button>
          <button
            type="button"
            className={`btn btn-sm ${activeTab === 'overlay' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ border: 'none', padding: '6px 12px' }}
            onClick={() => setActiveTab('overlay')}
          >
            <Layers size={14} /> Overlay Opacity
          </button>
        </div>
      </div>

      {/* Main Interactive Visualizer */}
      <div
        ref={containerRef}
        className="xai-comparison-container"
        onMouseMove={handlePointerMove}
        onTouchMove={handlePointerMove}
        onMouseUp={handlePointerUp}
        onTouchEnd={handlePointerUp}
        onMouseLeave={handlePointerUp}
        style={{ cursor: activeTab === 'split' ? 'ew-resize' : 'default' }}
      >
        {/* Layer 1: Raw Original Image */}
        <img
          src={originalImage}
          alt="Original leaf specimen"
          className="xai-image-layer"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* Layer 2: Heatmap Overlay */}
        {generatedHeatmap && (
          activeTab === 'split' ? (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                bottom: 0,
                width: `${splitPos}%`,
                overflow: 'hidden',
                zIndex: 10,
                borderRight: '2px solid #ffffff'
              }}
            >
              {/* Underneath image inside split */}
              <img
                src={originalImage}
                alt="Split base"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: containerRef.current ? containerRef.current.clientWidth : '100%',
                  height: '100%',
                  objectFit: 'cover',
                  maxWidth: 'none'
                }}
              />
              {/* Heatmap overlay inside split */}
              <img
                src={generatedHeatmap}
                alt="Grad-CAM activation"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: containerRef.current ? containerRef.current.clientWidth : '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: 0.88,
                  mixBlendMode: 'multiply',
                  maxWidth: 'none'
                }}
              />
            </div>
          ) : (
            <img
              src={generatedHeatmap}
              alt="Grad-CAM activation"
              className="xai-image-layer"
              style={{
                opacity: opacity,
                mixBlendMode: 'multiply',
                transition: 'opacity 150ms ease-out',
                zIndex: 10
              }}
            />
          )
        )}

        {/* Split Slider Draggable Divider */}
        {activeTab === 'split' && (
          <div
            className="xai-slider-divider"
            style={{ left: `${splitPos}%` }}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
          >
            <div className="xai-slider-handle">
              <ChevronLeft size={12} />
              <ChevronRight size={12} />
            </div>
          </div>
        )}

        {/* Dynamic Labels */}
        <div style={{ position: 'absolute', bottom: 12, left: 12, zIndex: 30, background: 'rgba(15, 23, 42, 0.75)', color: '#fff', padding: '4px 10px', borderRadius: 6, fontSize: '0.75rem', fontWeight: 600, backdropFilter: 'blur(4px)' }}>
          {activeTab === 'split' ? 'AI Saliency Focus ←' : 'Original Leaf'}
        </div>
        <div style={{ position: 'absolute', bottom: 12, right: 12, zIndex: 30, background: 'rgba(15, 23, 42, 0.75)', color: '#fff', padding: '4px 10px', borderRadius: 6, fontSize: '0.75rem', fontWeight: 600, backdropFilter: 'blur(4px)' }}>
          {activeTab === 'split' ? '→ Unprocessed Input' : `Heatmap: ${Math.round(opacity * 100)}%`}
        </div>
      </div>

      {/* Control Bar: Opacity Slider (When in Overlay Mode) */}
      {activeTab === 'overlay' && (
        <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 16, background: 'var(--slate-50)', padding: '12px 16px', borderRadius: 'var(--radius-md)' }}>
          <Eye size={18} color="var(--slate-600)" />
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--slate-700)', minWidth: 120 }}>
            Heatmap Opacity: {Math.round(opacity * 100)}%
          </span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={opacity}
            onChange={(e) => setOpacity(parseFloat(e.target.value))}
            style={{ flex: 1, accentColor: 'var(--primary-600)', cursor: 'pointer' }}
          />
        </div>
      )}

      {/* Heatmap Legend */}
      <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, padding: '8px 12px', background: 'var(--slate-50)', borderRadius: 'var(--radius-md)', border: '1px solid var(--slate-200)' }}>
        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--slate-600)', textTransform: 'uppercase' }}>
          Gradient Saliency Scale:
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>Low Impact</span>
          <div style={{ width: 140, height: 10, borderRadius: 5, background: 'linear-gradient(90deg, #3b82f6 0%, #06b6d4 35%, #eab308 70%, #ef4444 100%)' }} />
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#dc2626' }}>High Focus (Lesion)</span>
        </div>
      </div>

      {/* Natural Language Explanation Box */}
      <div style={{ marginTop: 16, padding: '16px', borderRadius: 'var(--radius-md)', background: 'linear-gradient(180deg, #f0fdf4 0%, #ffffff 100%)', border: '1px solid var(--primary-200)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <Info size={20} color="var(--primary-700)" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <h4 style={{ fontSize: '0.95rem', color: 'var(--primary-900)', marginBottom: 4 }}>
              Why did AI make this prediction?
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--slate-700)', lineHeight: 1.5, margin: 0 }}>
              {explanation || `The convolutional neural network localized primary attention on dark necrotic concentric ring formations and surrounding chlorotic yellow halos on the leaf blade, matching ${disease} morphological signatures.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
