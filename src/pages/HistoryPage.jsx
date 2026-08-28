import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Trash2, 
  Eye, 
  RotateCcw, 
  Calendar, 
  Layers, 
  Sparkles,
  ArrowUpDown
} from 'lucide-react';
import SeverityBadge from '../components/SeverityBadge';
import { storageService } from '../services/storageService';
import { TRANSLATIONS } from '../data/translations';

export default function HistoryPage({ setCurrentPage, onSelectHistoryScan, language = 'en' }) {
  const [scans, setScans] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [cropFilter, setCropFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  useEffect(() => {
    setScans(storageService.getScans());
  }, []);

  const handleDelete = (id, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this scan record?')) {
      const updated = storageService.deleteScan(id);
      setScans(updated);
    }
  };

  const handleResetHistory = () => {
    if (window.confirm('Reset scan history to initial demonstration records?')) {
      const reset = storageService.resetScans();
      setScans(reset);
    }
  };

  const handleExportCSV = () => {
    const headers = ['Scan ID', 'Crop', 'Disease', 'Confidence', 'Severity', 'Affected Area %', 'Date'];
    const rows = scans.map(s => [
      s.id,
      `"${s.crop}"`,
      `"${s.disease}"`,
      `${s.confidence}%`,
      s.severity,
      `${s.affectedArea || 0}%`,
      `"${s.date}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `cropguard_scans_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter & Sort Logic
  const filteredScans = scans
    .filter((scan) => {
      const matchesSearch = 
        scan.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scan.disease.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scan.id.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCrop = cropFilter === 'All' || scan.crop.toLowerCase() === cropFilter.toLowerCase();
      const matchesSeverity = severityFilter === 'All' || scan.severity.toLowerCase() === severityFilter.toLowerCase();

      return matchesSearch && matchesCrop && matchesSeverity;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.date || 0) - new Date(a.date || 0);
      if (sortBy === 'oldest') return new Date(a.date || 0) - new Date(b.date || 0);
      if (sortBy === 'confidence') return (b.confidence || 0) - (a.confidence || 0);
      if (sortBy === 'severity') {
        const score = { Critical: 4, High: 3, Moderate: 2, Low: 1, Healthy: 0 };
        return (score[b.severity] || 0) - (score[a.severity] || 0);
      }
      return 0;
    });

  // Unique Crops List for Filter Dropdown
  const uniqueCrops = ['All', ...Array.from(new Set(scans.map(s => s.crop)))];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: '1.85rem' }}>{t.navHistory}</h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--slate-500)' }}>
            Historical record of all AI leaf diagnostic scans with Explainable AI audits
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleExportCSV}
          >
            <Download size={15} />
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleResetHistory}
            title="Reset to default demo data"
          >
            <RotateCcw size={15} />
            <span>Reset Demo Scans</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar Card */}
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, alignItems: 'center' }}>
          {/* Search Input */}
          <div style={{ position: 'relative' }}>
            <Search size={16} color="var(--slate-400)" style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: 12 }} />
            <input
              type="text"
              placeholder="Search crop, disease, ID..."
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

          {/* Crop Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--slate-600)', minWidth: 40 }}>Crop:</span>
            <select
              value={cropFilter}
              onChange={(e) => setCropFilter(e.target.value)}
              style={{
                flex: 1,
                padding: '8px 12px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--slate-200)',
                fontSize: '0.85rem',
                outline: 'none',
                background: '#ffffff'
              }}
            >
              {uniqueCrops.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Severity Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--slate-600)', minWidth: 60 }}>Severity:</span>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              style={{
                flex: 1,
                padding: '8px 12px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--slate-200)',
                fontSize: '0.85rem',
                outline: 'none',
                background: '#ffffff'
              }}
            >
              <option value="All">All Severities</option>
              <option value="Healthy">Healthy</option>
              <option value="Low">Low</option>
              <option value="Moderate">Moderate</option>
              <option value="High">High</option>
            </select>
          </div>

          {/* Sort Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--slate-600)', minWidth: 40 }}>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                flex: 1,
                padding: '8px 12px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--slate-200)',
                fontSize: '0.85rem',
                outline: 'none',
                background: '#ffffff'
              }}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="severity">Highest Severity</option>
              <option value="confidence">Highest Confidence</option>
            </select>
          </div>
        </div>
      </div>

      {/* Scans Table / Grid */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {filteredScans.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ color: 'var(--slate-400)', fontSize: '1rem' }}>No scan history matches your filter criteria.</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ background: 'var(--slate-50)', borderBottom: '1px solid var(--slate-200)', color: 'var(--slate-600)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  <th style={{ padding: '14px 16px' }}>Scan ID</th>
                  <th style={{ padding: '14px 16px' }}>Specimen</th>
                  <th style={{ padding: '14px 16px' }}>Crop</th>
                  <th style={{ padding: '14px 16px' }}>Predicted Pathology</th>
                  <th style={{ padding: '14px 16px' }}>Confidence</th>
                  <th style={{ padding: '14px 16px' }}>Severity</th>
                  <th style={{ padding: '14px 16px' }}>Scan Date</th>
                  <th style={{ padding: '14px 16px', textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredScans.map((scan) => (
                  <tr
                    key={scan.id}
                    style={{ borderBottom: '1px solid var(--slate-100)', cursor: 'pointer', transition: 'background 150ms' }}
                    onClick={() => {
                      onSelectHistoryScan(scan);
                      setCurrentPage('result');
                    }}
                    className="hover:bg-slate-50"
                  >
                    <td style={{ padding: '14px 16px', fontWeight: 700, color: 'var(--slate-600)', fontFamily: 'monospace' }}>
                      #{scan.id}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <img
                        src={scan.imageUrl}
                        alt={scan.disease}
                        style={{ width: 44, height: 44, borderRadius: 8, objectFit: 'cover', border: '1px solid var(--slate-200)' }}
                      />
                    </td>
                    <td style={{ padding: '14px 16px', fontWeight: 700, color: 'var(--slate-900)' }}>
                      {scan.crop}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ fontWeight: 600, color: 'var(--slate-900)' }}>{scan.disease}</div>
                      {scan.pathogen && scan.pathogen !== 'None' && (
                        <div style={{ fontSize: '0.725rem', color: 'var(--slate-500)', fontStyle: 'italic' }}>{scan.pathogen}</div>
                      )}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ fontWeight: 800, color: 'var(--primary-700)' }}>
                        {Number(scan.confidence || 90).toFixed(1)}%
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <SeverityBadge severity={scan.severity} />
                    </td>
                    <td style={{ padding: '14px 16px', color: 'var(--slate-500)', fontSize: '0.8rem' }}>
                      {scan.date}
                    </td>
                    <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: 6 }} onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => {
                            onSelectHistoryScan(scan);
                            setCurrentPage('result');
                          }}
                        >
                          <Eye size={13} />
                          <span>View</span>
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm"
                          style={{ background: '#fee2e2', color: '#b91c1c', border: 'none' }}
                          onClick={(e) => handleDelete(scan.id, e)}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
