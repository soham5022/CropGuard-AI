import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  ShieldCheck, 
  AlertTriangle, 
  Bug, 
  Sprout, 
  X, 
  ExternalLink, 
  ChevronRight,
  Droplets
} from 'lucide-react';
import SeverityBadge from '../components/SeverityBadge';
import { DISEASE_ENCYCLOPEDIA } from '../data/diseaseDatabase';
import { TRANSLATIONS } from '../data/translations';

export default function DiseaseLibraryPage({ language = 'en' }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCrop, setSelectedCrop] = useState('All');
  const [activeModalDisease, setActiveModalDisease] = useState(null);
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const crops = ['All', 'Tomato', 'Potato', 'Apple', 'Corn (Maize)', 'Grape', 'Rice (Paddy)', 'Wheat', 'Citrus (Orange, Lemon)', 'Bell Pepper'];

  const filteredDiseases = DISEASE_ENCYCLOPEDIA.filter((item) => {
    const matchesSearch = 
      item.disease.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.pathogen && item.pathogen.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCrop = selectedCrop === 'All' || item.crop.toLowerCase().includes(selectedCrop.toLowerCase());
    return matchesSearch && matchesCrop;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* Header */}
      <div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--primary-700)', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
          <BookOpen size={16} /> Agronomic Knowledge Base
        </div>
        <h1 style={{ fontSize: '1.85rem' }}>{t.navLibrary}</h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--slate-500)' }}>
          Comprehensive compendium of agricultural crop foliar diseases, pathogen profiles, and preventive management strategies.
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          {/* Search Bar */}
          <div style={{ flex: 1, minWidth: 260, position: 'relative' }}>
            <Search size={16} color="var(--slate-400)" style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: 12 }} />
            <input
              type="text"
              placeholder="Search diseases, pathogens, symptoms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '9px 12px 9px 36px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--slate-200)',
                fontSize: '0.875rem',
                outline: 'none'
              }}
            />
          </div>

          {/* Crop Selector Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--slate-600)' }}>Crop:</span>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              style={{
                padding: '8px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--slate-200)',
                fontSize: '0.85rem',
                outline: 'none',
                background: '#ffffff'
              }}
            >
              {crops.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Disease Cards Grid */}
      <div className="grid grid-cols-3 gap-6">
        {filteredDiseases.map((item) => (
          <div
            key={item.id}
            className="card card-hover-elevate"
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', cursor: 'pointer' }}
            onClick={() => setActiveModalDisease(item)}
          >
            <div>
              {/* Top Tag & Severity */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ background: 'var(--primary-50)', color: 'var(--primary-800)', border: '1px solid var(--primary-200)', padding: '3px 8px', borderRadius: 4, fontSize: '0.725rem', fontWeight: 700 }}>
                  {item.crop}
                </span>
                <SeverityBadge severity={item.severity} />
              </div>

              {/* Title & Pathogen */}
              <h3 style={{ fontSize: '1.2rem', marginBottom: 4, color: 'var(--slate-900)' }}>
                {item.disease}
              </h3>
              {item.pathogen && (
                <div style={{ fontSize: '0.78rem', color: 'var(--slate-500)', fontStyle: 'italic', marginBottom: 12 }}>
                  {item.pathogen}
                </div>
              )}

              {/* Description */}
              <p style={{ fontSize: '0.85rem', color: 'var(--slate-600)', lineHeight: 1.45, marginBottom: 16 }}>
                {item.description}
              </p>

              {/* Symptoms Preview */}
              {item.symptoms && item.symptoms.length > 0 && (
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--slate-500)', textTransform: 'uppercase', marginBottom: 6 }}>
                    Key Visual Symptoms:
                  </div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.8rem', color: 'var(--slate-700)' }}>
                    {item.symptoms.slice(0, 2).map((s, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--primary-600)' }} />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Card Footer Link */}
            <div style={{ paddingTop: 14, borderTop: '1px solid var(--slate-100)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--primary-700)', fontWeight: 700, fontSize: '0.825rem' }}>
              <span>View Full Pathogen Profile</span>
              <ChevronRight size={16} />
            </div>
          </div>
        ))}
      </div>

      {/* Disease Detail Modal */}
      {activeModalDisease && (
        <div className="modal-backdrop" onClick={() => setActiveModalDisease(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ background: 'var(--primary-100)', color: 'var(--primary-800)', padding: '2px 8px', borderRadius: 4, fontSize: '0.75rem', fontWeight: 700 }}>
                    {activeModalDisease.crop}
                  </span>
                  <SeverityBadge severity={activeModalDisease.severity} />
                </div>
                <h2 style={{ fontSize: '1.6rem', color: 'var(--slate-900)' }}>{activeModalDisease.disease}</h2>
                {activeModalDisease.pathogen && (
                  <div style={{ fontSize: '0.85rem', color: 'var(--slate-500)', fontStyle: 'italic' }}>
                    Pathogen: {activeModalDisease.pathogen}
                  </div>
                )}
              </div>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => setActiveModalDisease(null)}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {/* Description */}
              <div>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--slate-800)', marginBottom: 4 }}>Overview</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)', lineHeight: 1.5, margin: 0 }}>
                  {activeModalDisease.description}
                </p>
              </div>

              {/* Symptoms */}
              {activeModalDisease.symptoms && (
                <div style={{ background: 'var(--slate-50)', padding: 14, borderRadius: 'var(--radius-md)' }}>
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--slate-800)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Bug size={16} color="var(--primary-600)" /> Visual Diagnostic Symptoms
                  </h4>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.85rem', color: 'var(--slate-700)' }}>
                    {activeModalDisease.symptoms.map((s, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ color: 'var(--primary-600)', fontWeight: 800 }}>✓</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Favorable Conditions */}
              {activeModalDisease.favorableConditions && (
                <div>
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--slate-800)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Droplets size={16} color="#0284c7" /> Favorable Epidemic Conditions
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--slate-600)', margin: 0 }}>
                    {activeModalDisease.favorableConditions}
                  </p>
                </div>
              )}

              {/* Recommended Management */}
              <div>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--primary-800)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <ShieldCheck size={16} color="var(--primary-600)" /> Agronomic Management Protocol
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--slate-600)', lineHeight: 1.5, margin: 0 }}>
                  {activeModalDisease.management || (activeModalDisease.immediateActions ? activeModalDisease.immediateActions.join(' ') : 'Ensure balanced foliar nutrition, avoid prolonged leaf moisture, and apply bio-fungicidal sprays as necessary.')}
                </p>
              </div>
            </div>

            <div style={{ marginTop: 24, textAlign: 'right' }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setActiveModalDisease(null)}
              >
                Close Encyclopedia Entry
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
