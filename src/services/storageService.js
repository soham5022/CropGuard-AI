/**
 * CropGuard AI - Local Storage & Persistence Service
 * Manages scan logs, mock database seeds, farmer profile, and system configs.
 */

import { SAMPLE_PRESETS } from '../data/diseaseDatabase';

const STORAGE_KEYS = {
  SCANS: 'cropguard_scans_v1',
  SETTINGS: 'cropguard_settings_v1',
  PROFILE: 'cropguard_farmer_profile_v1'
};

// Seed realistic initial field history for SIH prototype
const INITIAL_SEED_SCANS = [
  {
    id: 'scan-1024',
    crop: 'Tomato',
    disease: 'Early Blight',
    pathogen: 'Alternaria solani',
    confidence: 94.2,
    severity: 'Moderate',
    affectedArea: 38,
    symptoms: ['Brown lesions', 'Yellowing halos', 'Irregular spots'],
    date: '2026-08-28 14:22',
    status: 'Action Required',
    imageUrl: SAMPLE_PRESETS[0].image,
    recommendations: [
      'Prune lower blighted foliage',
      'Apply Bacillus subtilis bio-spray',
      'Avoid overhead irrigation'
    ],
    explanation: 'Model focused on concentric ring lesions on lateral leaf margin.'
  },
  {
    id: 'scan-1023',
    crop: 'Potato',
    disease: 'Late Blight',
    pathogen: 'Phytophthora infestans',
    confidence: 96.1,
    severity: 'High',
    affectedArea: 54,
    symptoms: ['Water-soaked lesions', 'Pale margins', 'Stem rot'],
    date: '2026-08-27 11:15',
    status: 'High Alert',
    imageUrl: SAMPLE_PRESETS[1].image,
    recommendations: [
      'Immediate field sanitation',
      'Apply preventive copper barrier spray',
      'Check nearby plots'
    ],
    explanation: 'Extensive water-soaked necrotic zones triggered high late blight confidence.'
  },
  {
    id: 'scan-1022',
    crop: 'Corn (Maize)',
    disease: 'Healthy',
    pathogen: 'None',
    confidence: 98.6,
    severity: 'Healthy',
    affectedArea: 0,
    symptoms: ['Uniform pigmentation', 'Intact parallel venation'],
    date: '2026-08-27 09:40',
    status: 'Healthy',
    imageUrl: SAMPLE_PRESETS[3].image,
    recommendations: ['Maintain regular nutrient balance and scout weekly.'],
    explanation: 'No anomalous necrotic or chlorotic lesions detected.'
  },
  {
    id: 'scan-1021',
    crop: 'Apple',
    disease: 'Apple Scab',
    pathogen: 'Venturia inaequalis',
    confidence: 91.8,
    severity: 'Moderate',
    affectedArea: 29,
    symptoms: ['Olive-green velvety spots', 'Leaf puckering'],
    date: '2026-08-26 16:05',
    status: 'Action Required',
    imageUrl: SAMPLE_PRESETS[2].image,
    recommendations: [
      'Rake and eliminate leaf litter on orchard floor',
      'Prune inner canopy for aeration'
    ],
    explanation: 'Detected olive-dark velvety fungal stroma clusters on leaf cuticle.'
  },
  {
    id: 'scan-1020',
    crop: 'Bell Pepper',
    disease: 'Bacterial Spot',
    pathogen: 'Xanthomonas campestris',
    confidence: 93.5,
    severity: 'High',
    affectedArea: 42,
    symptoms: ['Punctate water-soaked lesions', 'Yellow chlorotic halos'],
    date: '2026-08-25 15:30',
    status: 'High Alert',
    imageUrl: SAMPLE_PRESETS[4].image,
    recommendations: [
      'Avoid field operations when foliage is damp',
      'Apply copper bactericide'
    ],
    explanation: 'Dense punctate bacterial lesions with distinct haloing observed.'
  },
  {
    id: 'scan-1019',
    crop: 'Tomato',
    disease: 'Healthy',
    pathogen: 'None',
    confidence: 97.4,
    severity: 'Healthy',
    affectedArea: 0,
    symptoms: ['Vibrant green color', 'Normal pubescence'],
    date: '2026-08-24 10:12',
    status: 'Healthy',
    imageUrl: SAMPLE_PRESETS[3].image,
    recommendations: ['Continue routine monitoring.'],
    explanation: 'Optimal foliar chlorophyll distribution.'
  }
];

export const storageService = {
  // Get all scans
  getScans: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SCANS);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.SCANS, JSON.stringify(INITIAL_SEED_SCANS));
        return INITIAL_SEED_SCANS;
      }
      return JSON.parse(data);
    } catch (e) {
      console.warn('Storage read error, using seed data:', e);
      return INITIAL_SEED_SCANS;
    }
  },

  // Save new scan
  saveScan: (scan) => {
    const current = storageService.getScans();
    const newScan = {
      ...scan,
      id: scan.id || `scan-${Date.now().toString().slice(-4)}`,
      date: scan.date || new Date().toISOString().replace('T', ' ').slice(0, 16)
    };
    const updated = [newScan, ...current];
    try {
      localStorage.setItem(STORAGE_KEYS.SCANS, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save scan to localStorage:', e);
    }
    return newScan;
  },

  // Delete scan
  deleteScan: (id) => {
    const current = storageService.getScans();
    const filtered = current.filter(s => s.id !== id);
    localStorage.setItem(STORAGE_KEYS.SCANS, JSON.stringify(filtered));
    return filtered;
  },

  // Clear all scans (reset to seed)
  resetScans: () => {
    localStorage.setItem(STORAGE_KEYS.SCANS, JSON.stringify(INITIAL_SEED_SCANS));
    return INITIAL_SEED_SCANS;
  },

  // Settings
  getSettings: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (!data) {
        const defaultSettings = {
          mode: 'demo', // 'demo' | 'api'
          apiUrl: 'http://localhost:8000',
          language: 'en',
          notifications: true,
          soundEffects: true
        };
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(defaultSettings));
        return defaultSettings;
      }
      return JSON.parse(data);
    } catch (e) {
      return { mode: 'demo', apiUrl: 'http://localhost:8000', language: 'en' };
    }
  },

  saveSettings: (settings) => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings:', e);
    }
  },

  // Farmer Profile
  getProfile: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (!data) {
        const defaultProfile = {
          name: 'Ramesh Patil',
          farmName: 'Green Valley Organic Farms',
          location: 'Nashik, Maharashtra',
          farmSize: '8.5 Acres',
          crops: ['Tomato', 'Grapes', 'Potato', 'Bell Pepper'],
          role: 'Farm Manager & Agronomist'
        };
        localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(defaultProfile));
        return defaultProfile;
      }
      return JSON.parse(data);
    } catch (e) {
      return { name: 'Demo Farmer', farmName: 'Smart Farm' };
    }
  },

  saveProfile: (profile) => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
    } catch (e) {
      console.error('Failed to save profile:', e);
    }
  }
};
