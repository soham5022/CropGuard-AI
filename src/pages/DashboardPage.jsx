import React, { useState, useEffect } from 'react';
import { 
  Camera, 
  CheckCircle2, 
  AlertTriangle, 
  AlertOctagon, 
  Activity, 
  ArrowUpRight, 
  TrendingUp, 
  Eye, 
  ShieldCheck, 
  Calendar,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, AreaChart, Area 
} from 'recharts';
import SeverityBadge from '../components/SeverityBadge';
import WeatherRiskCard from '../components/WeatherRiskCard';
import { storageService } from '../services/storageService';
import { TRANSLATIONS } from '../data/translations';

export default function DashboardPage({ setCurrentPage, onSelectHistoryScan, language = 'en' }) {
  const [scans, setScans] = useState([]);
  const [profile, setProfile] = useState({});
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  useEffect(() => {
    setScans(storageService.getScans());
    setProfile(storageService.getProfile());
  }, []);

  const totalScans = scans.length;
  const healthyScans = scans.filter(s => s.severity === 'Healthy' || (s.disease && s.disease.toLowerCase().includes('healthy'))).length;
  const diseasedScans = totalScans - healthyScans;
  const highSeverityScans = scans.filter(s => s.severity === 'High' || s.severity === 'Critical').length;
  const healthRate = totalScans > 0 ? Math.round((healthyScans / totalScans) * 100) : 0;

  // Mini distribution data for Recharts
  const pieData = [
    { name: 'Healthy Crops', value: healthyScans || 18, color: '#10b981' },
    { name: 'Moderate Infection', value: diseasedScans - highSeverityScans > 0 ? diseasedScans - highSeverityScans : 4, color: '#f59e0b' },
    { name: 'High Severity Alerts', value: highSeverityScans || 2, color: '#ef4444' }
  ];

  // 7-day trend mock data
  const trendData = [
    { day: 'Mon', healthy: 4, diseased: 1 },
    { day: 'Tue', healthy: 5, diseased: 2 },
    { day: 'Wed', healthy: 3, diseased: 0 },
    { day: 'Thu', healthy: 6, diseased: 1 },
    { day: 'Fri', healthy: 4, diseased: 2 },
    { day: 'Sat', healthy: 7, diseased: 1 },
    { day: 'Sun', healthy: 5, diseased: 0 }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* Header Banner */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--primary-700)', fontSize: '0.875rem', fontWeight: 700 }}>
            <Sparkles size={16} /> FARM HEALTH INTELLIGENCE
          </div>
          <h1 style={{ fontSize: '1.85rem', marginTop: 2 }}>{profile.farmName || 'Green Valley Agricultural Hub'}</h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--slate-500)' }}>
            Manager: <strong>{profile.name || 'Ramesh Patil'}</strong> • Location: <strong>{profile.location || 'Nashik, Maharashtra'}</strong>
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-lg"
          onClick={() => setCurrentPage('scanner')}
        >
          <Camera size={18} />
          <span>New Leaf Scan</span>
        </button>
      </div>

      {/* 4 Statistics KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        {/* Card 1: Total Scans */}
        <div className="card card-hover-elevate">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--slate-500)', textTransform: 'uppercase' }}>
              {t.statsTotalScans}
            </span>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--slate-100)', color: 'var(--slate-700)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Activity size={18} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--slate-900)', fontFamily: 'var(--font-heading)' }}>
            {totalScans}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem', color: 'var(--primary-700)', marginTop: 4, fontWeight: 600 }}>
            <TrendingUp size={14} /> +4 scans completed today
          </div>
        </div>

        {/* Card 2: Healthy Crops */}
        <div className="card card-hover-elevate">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--slate-500)', textTransform: 'uppercase' }}>
              {t.statsHealthy}
            </span>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--primary-100)', color: 'var(--primary-700)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-700)', fontFamily: 'var(--font-heading)' }}>
            {healthyScans}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)', marginTop: 4 }}>
            <strong style={{ color: 'var(--primary-700)' }}>{healthRate}%</strong> healthy canopy ratio
          </div>
        </div>

        {/* Card 3: Diseases Detected */}
        <div className="card card-hover-elevate">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--slate-500)', textTransform: 'uppercase' }}>
              {t.statsDiseases}
            </span>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: '#fef3c7', color: '#b45309', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AlertTriangle size={18} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#b45309', fontFamily: 'var(--font-heading)' }}>
            {diseasedScans}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)', marginTop: 4 }}>
            Active foliar pathogens detected
          </div>
        </div>

        {/* Card 4: High Severity Cases */}
        <div className="card card-hover-elevate">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--slate-500)', textTransform: 'uppercase' }}>
              {t.statsHighSeverity}
            </span>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: '#fee2e2', color: '#b91c1c', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AlertOctagon size={18} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#b91c1c', fontFamily: 'var(--font-heading)' }}>
            {highSeverityScans}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#b91c1c', marginTop: 4, fontWeight: 600 }}>
            Immediate spray isolation needed
          </div>
        </div>
      </div>

      {/* Weather Microclimate Risk Widget */}
      <WeatherRiskCard location={profile.location} />

      {/* Main Split: Recent Scans Stream & Quick Analytics */}
      <div className="grid grid-cols-3 gap-6">
        {/* Left 2 Cols: Recent Scans Table */}
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div>
              <h3 style={{ fontSize: '1.2rem' }}>{t.recentScans}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>Latest crop health assessments from your fields</p>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setCurrentPage('history')}
            >
              <span>View All History</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--slate-200)', color: 'var(--slate-500)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                  <th style={{ padding: '10px 12px' }}>Specimen</th>
                  <th style={{ padding: '10px 12px' }}>Crop</th>
                  <th style={{ padding: '10px 12px' }}>Predicted Pathology</th>
                  <th style={{ padding: '10px 12px' }}>Confidence</th>
                  <th style={{ padding: '10px 12px' }}>Severity</th>
                  <th style={{ padding: '10px 12px', textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {scans.slice(0, 5).map((scan) => (
                  <tr
                    key={scan.id}
                    style={{ borderBottom: '1px solid var(--slate-100)', transition: 'background 150ms' }}
                    className="hover:bg-slate-50"
                  >
                    <td style={{ padding: '12px' }}>
                      <img
                        src={scan.imageUrl}
                        alt={scan.disease}
                        style={{ width: 44, height: 44, borderRadius: 8, objectFit: 'cover', border: '1px solid var(--slate-200)' }}
                      />
                    </td>
                    <td style={{ padding: '12px', fontWeight: 700, color: 'var(--slate-800)' }}>
                      {scan.crop}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ fontWeight: 600, color: 'var(--slate-900)' }}>{scan.disease}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>{scan.date}</div>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span style={{ fontWeight: 700, color: 'var(--primary-700)' }}>
                        {Number(scan.confidence || 90).toFixed(1)}%
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <SeverityBadge severity={scan.severity} />
                    </td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>
                      <button
                        type="button"
                        className="btn btn-outline-primary btn-sm"
                        onClick={() => {
                          onSelectHistoryScan(scan);
                          setCurrentPage('result');
                        }}
                      >
                        <Eye size={13} />
                        <span>View XAI</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 1 Col: Quick Distribution Chart */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Donut Chart */}
          <div className="card" style={{ flex: 1 }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Canopy Health Split</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', marginBottom: 16 }}>Current health vs infection ratio</p>

            <div style={{ width: '100%', height: 180 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={pieData}
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12, fontSize: '0.8rem' }}>
              {pieData.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: item.color }} />
                    <span style={{ color: 'var(--slate-700)' }}>{item.name}</span>
                  </div>
                  <span style={{ fontWeight: 700, color: 'var(--slate-900)' }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Scanner Action Card */}
          <div className="card card-gradient-primary" style={{ padding: 20 }}>
            <h4 style={{ fontSize: '1.1rem', marginBottom: 6 }}>Detect Disease in 2 Seconds</h4>
            <p style={{ fontSize: '0.8rem', color: '#d1fae5', lineHeight: 1.4, marginBottom: 16 }}>
              Capture a leaf photo to trigger convolutional AI classification &amp; Grad-CAM saliency mapping.
            </p>
            <button
              type="button"
              className="btn btn-sm"
              style={{ background: '#ffffff', color: '#064e3b', fontWeight: 800, width: '100%' }}
              onClick={() => setCurrentPage('scanner')}
            >
              <Camera size={15} />
              <span>Open Scanner</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
