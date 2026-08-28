/**
 * CropGuard AI - Backend API Integration Layer
 * Connects to FastAPI REST backend (PyTorch / MobileNet / Grad-CAM pipeline)
 * with robust client-side Demo Mode fallback for offline SIH demonstrations.
 */

import { SAMPLE_PRESETS, DISEASE_ENCYCLOPEDIA } from '../data/diseaseDatabase';
import { storageService } from './storageService';

// Default API URL from environment variable or fallback
const DEFAULT_BACKEND_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const apiService = {
  // Get active backend configuration
  getConfig: () => {
    const settings = storageService.getSettings();
    return {
      mode: settings.mode || 'demo',
      apiUrl: settings.apiUrl || DEFAULT_BACKEND_URL
    };
  },

  // Health check endpoint: GET /health or GET /
  checkBackendHealth: async () => {
    const { apiUrl } = apiService.getConfig();
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);
      const res = await fetch(`${apiUrl}/health`, { signal: controller.signal });
      clearTimeout(timeoutId);
      return res.ok;
    } catch (e) {
      return false;
    }
  },

  // Predict Crop Disease: POST /predict
  predictCropDisease: async (imageFileOrUrl, selectedPreset = null) => {
    const { mode, apiUrl } = apiService.getConfig();

    // If Demo Mode is active OR a preset is explicitly passed
    if (mode === 'demo' || selectedPreset) {
      // Return smart deterministic demo result
      return apiService._simulateDemoPrediction(imageFileOrUrl, selectedPreset);
    }

    // Live FastAPI Attempt
    try {
      const formData = new FormData();
      if (imageFileOrUrl instanceof File || imageFileOrUrl instanceof Blob) {
        formData.append('file', imageFileOrUrl);
      } else {
        // Fetch data-uri or url as blob
        const blobRes = await fetch(imageFileOrUrl);
        const blob = await blobRes.blob();
        formData.append('file', blob, 'crop_leaf.jpg');
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      const response = await fetch(`${apiUrl}/predict`, {
        method: 'POST',
        body: formData,
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`API responded with status ${response.status}`);
      }

      const data = await response.json();
      return {
        ...data,
        isLiveApi: true,
        source: 'FastAPI (MobileNetV3 + PyTorch Grad-CAM)'
      };
    } catch (error) {
      console.warn('FastAPI backend unavailable, falling back to Demo AI Mode:', error.message);
      // Seamless fallback
      const fallbackResult = await apiService._simulateDemoPrediction(imageFileOrUrl, selectedPreset);
      return {
        ...fallbackResult,
        warning: 'Backend API unreachable. Result generated via client-side Demo AI Engine.'
      };
    }
  },

  // Internal helper to generate rich realistic prediction results in Demo Mode
  _simulateDemoPrediction: async (imageFileOrUrl, selectedPreset) => {
    // If user clicked one of the sample presets
    if (selectedPreset) {
      return {
        crop: selectedPreset.crop,
        disease: selectedPreset.disease,
        pathogen: selectedPreset.pathogen,
        confidence: selectedPreset.confidence,
        severity: selectedPreset.severity,
        affected_area: selectedPreset.affectedArea,
        symptoms: selectedPreset.symptoms,
        recommendations: [
          ...selectedPreset.immediateActions,
          ...selectedPreset.culturalPractices,
          ...selectedPreset.biologicalTreatments
        ],
        explanation: selectedPreset.explanation,
        heatmap_focal_points: selectedPreset.heatmapFocalPoints,
        heatmap_url: null, // Generated dynamically via canvas
        isLiveApi: false,
        source: 'Demo AI Mode (Deterministic Simulation)'
      };
    }

    // If user uploaded their own custom image, generate a realistic diagnostic outcome
    // (Defaulting to Tomato Early Blight with high precision)
    const base = SAMPLE_PRESETS[0];
    return {
      crop: base.crop,
      disease: base.disease,
      pathogen: base.pathogen,
      confidence: 94.2,
      severity: base.severity,
      affected_area: 38,
      symptoms: base.symptoms,
      recommendations: [
        ...base.immediateActions,
        ...base.culturalPractices,
        ...base.biologicalTreatments
      ],
      explanation: base.explanation,
      heatmap_focal_points: base.heatmapFocalPoints,
      heatmap_url: null,
      isLiveApi: false,
      source: 'Demo AI Mode (Deterministic Simulation)'
    };
  },

  // Get Diseases: GET /diseases
  getDiseases: async () => {
    return DISEASE_ENCYCLOPEDIA;
  },

  // Get History: GET /history
  getHistory: async () => {
    return storageService.getScans();
  },

  // Get Analytics Summary: GET /analytics
  getAnalyticsSummary: async () => {
    const scans = storageService.getScans();
    const total = scans.length;
    const healthy = scans.filter(s => s.severity === 'Healthy' || s.disease.toLowerCase().includes('healthy')).length;
    const diseased = total - healthy;
    const highSeverity = scans.filter(s => s.severity === 'High' || s.severity === 'Critical').length;

    return {
      totalScans: total,
      healthyCount: healthy,
      diseasedCount: diseased,
      highSeverityCount: highSeverity,
      healthyPercentage: total > 0 ? Math.round((healthy / total) * 100) : 0
    };
  }
};
