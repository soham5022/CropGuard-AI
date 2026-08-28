import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  Camera, 
  Trash2, 
  Sparkles, 
  Image as ImageIcon, 
  CheckCircle, 
  AlertCircle, 
  RefreshCw,
  Video,
  X,
  Play
} from 'lucide-react';
import { SAMPLE_PRESETS } from '../data/diseaseDatabase';
import { TRANSLATIONS } from '../data/translations';

export default function ScannerPage({
  selectedPreset,
  setSelectedPreset,
  uploadedImage,
  setUploadedImage,
  onAnalyze,
  language = 'en'
}) {
  const [dragActive, setDragActive] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [selectedCropFilter, setSelectedCropFilter] = useState('All');
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  // Handle Drag Events
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  // Handle Drop
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  // Handle File Input Change
  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    setSelectedPreset(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  // Start Camera Stream
  const startCamera = async () => {
    try {
      setCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn('Camera access error:', err);
      alert('Camera access unavailable or permission denied. Please upload a photo or use preset specimens.');
      setCameraActive(false);
    }
  };

  // Capture Camera Snapshot
  const capturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg');

    // Stop stream tracks
    stopCamera();
    setSelectedPreset(null);
    setUploadedImage(dataUrl);
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  // Reset/Remove Image
  const handleRemove = () => {
    setUploadedImage(null);
    setSelectedPreset(null);
    stopCamera();
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const currentPreview = uploadedImage || (selectedPreset ? selectedPreset.image : null);

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* Header */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--primary-700)', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
          <Sparkles size={16} /> Edge AI Optical Diagnostic
        </div>
        <h1 style={{ fontSize: '2.2rem' }}>AI Crop Disease Scanner</h1>
        <p style={{ fontSize: '1rem', color: 'var(--slate-600)', maxWidth: 620, margin: '8px auto 0' }}>
          Upload or photograph an infected plant leaf to receive real-time pathology classification, severity estimate, and Explainable AI heatmap.
        </p>
      </div>

      {/* SIH Instant Sample Presets Carousel Bar */}
      <div className="card" style={{ background: '#f8fafc', border: '1.5px solid var(--primary-200)', padding: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={16} color="var(--primary-600)" />
            <span style={{ fontSize: '0.875rem', fontWeight: 800, color: 'var(--slate-800)' }}>
              1-Click Demo Specimen Presets (Instant SIH Jury Evaluation):
            </span>
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>Select any specimen below</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 10 }}>
          {SAMPLE_PRESETS.map((preset) => {
            const isSelected = selectedPreset && selectedPreset.id === preset.id;
            return (
              <div
                key={preset.id}
                className={`preset-card ${isSelected ? 'active' : ''}`}
                onClick={() => {
                  stopCamera();
                  setUploadedImage(null);
                  setSelectedPreset(preset);
                }}
              >
                <img
                  src={preset.image}
                  alt={preset.title}
                  className="preset-thumb"
                />
                <div style={{ overflow: 'hidden' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--slate-900)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                    {preset.crop}
                  </div>
                  <div style={{ fontSize: '0.725rem', color: preset.severity === 'Healthy' ? '#15803d' : '#b45309', fontWeight: 600 }}>
                    {preset.disease}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Upload / Camera / Preview Area */}
      <div className="card" style={{ padding: 32 }}>
        {!currentPreview && !cameraActive && (
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png, image/jpeg, image/jpg, image/webp"
              onChange={handleChange}
              style={{ display: 'none' }}
              id="leaf-file-input"
            />

            {/* Drag & Drop Area */}
            <div
              className={`scanner-dropzone ${dragActive ? 'drag-active' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current && fileInputRef.current.click()}
            >
              <div className="scanner-icon-circle">
                <UploadCloud size={36} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: 6, color: 'var(--slate-900)' }}>
                {t.uploadTitle}
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--slate-500)', marginBottom: 20 }}>
                {t.uploadSubtitle}
              </p>

              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current && fileInputRef.current.click();
                  }}
                >
                  <ImageIcon size={18} />
                  <span>Select Image from Computer</span>
                </button>
              </div>
            </div>

            {/* Mobile Camera Option Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '24px 0', color: 'var(--slate-400)', fontSize: '0.85rem' }}>
              <div style={{ flex: 1, height: 1, background: 'var(--slate-200)' }} />
              <span>OR USE FIELD CAMERA</span>
              <div style={{ flex: 1, height: 1, background: 'var(--slate-200)' }} />
            </div>

            <div style={{ textAlign: 'center' }}>
              <button
                type="button"
                className="btn btn-secondary btn-lg"
                style={{ width: '100%', maxWidth: 360 }}
                onClick={startCamera}
              >
                <Camera size={20} color="var(--primary-600)" />
                <span>{t.takePhoto}</span>
              </button>
            </div>
          </div>
        )}

        {/* Live Camera View */}
        {cameraActive && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ position: 'relative', maxWidth: 500, margin: '0 auto', borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: '#000' }}>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                style={{ width: '100%', height: 320, objectFit: 'cover' }}
              />
              <div className="laser-scan-line" />
              <div style={{ position: 'absolute', top: 12, right: 12 }}>
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  onClick={stopCamera}
                >
                  <X size={16} /> Cancel
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 20 }}>
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={capturePhoto}
              >
                <Camera size={20} />
                <span>Capture Snapshot</span>
              </button>
            </div>
          </div>
        )}

        {/* Uploaded / Selected Image Preview */}
        {currentPreview && !cameraActive && (
          <div>
            <div className="image-preview-wrapper">
              <img
                src={currentPreview}
                alt="Selected leaf specimen"
                className="preview-image"
              />
              <div style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(15, 23, 42, 0.8)', color: '#fff', fontSize: '0.75rem', fontWeight: 700, padding: '4px 10px', borderRadius: 6, backdropFilter: 'blur(4px)' }}>
                {selectedPreset ? `Sample: ${selectedPreset.title}` : 'User Uploaded Specimen'}
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginTop: 24 }}>
              <button
                type="button"
                className="btn btn-primary btn-lg"
                style={{ minWidth: 220 }}
                onClick={() => onAnalyze(currentPreview, selectedPreset)}
              >
                <Sparkles size={20} />
                <span>{t.analyzeCrop}</span>
              </button>

              <button
                type="button"
                className="btn btn-danger"
                onClick={handleRemove}
              >
                <Trash2 size={18} />
                <span>{t.removeImage}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Best Scanning Guidelines */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card" style={{ padding: 16, background: '#ffffff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: 'var(--slate-800)', fontSize: '0.9rem', marginBottom: 4 }}>
            <CheckCircle size={16} color="var(--primary-600)" />
            <span>Optimal Lighting</span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', margin: 0 }}>
            Ensure bright, even daylight without harsh reflections or deep shadows over leaf blade.
          </p>
        </div>

        <div className="card" style={{ padding: 16, background: '#ffffff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: 'var(--slate-800)', fontSize: '0.9rem', marginBottom: 4 }}>
            <CheckCircle size={16} color="var(--primary-600)" />
            <span>Focus on Lesions</span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', margin: 0 }}>
            Center visible spots, necrotic edges, or chlorotic halos inside camera frame.
          </p>
        </div>

        <div className="card" style={{ padding: 16, background: '#ffffff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: 'var(--slate-800)', fontSize: '0.9rem', marginBottom: 4 }}>
            <CheckCircle size={16} color="var(--primary-600)" />
            <span>Single Leaf Focus</span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', margin: 0 }}>
            Avoid dense background soil, hands, or multiple overlapping non-target weeds.
          </p>
        </div>
      </div>
    </div>
  );
}
