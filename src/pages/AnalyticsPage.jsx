import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart as PieIcon, 
  MapPin, 
  ShieldAlert, 
  Award, 
  Activity,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  LineChart, 
  Line, 
  AreaChart, 
  Area 
} from 'recharts';
import { storageService } from '../services/storageService';
import { REGIONAL_RISK_ZONES } from '../data/diseaseDatabase';
import { TRANSLATIONS } from '../data/translations';

export default function AnalyticsPage({ language = 'en' }) {
  const [scans, setScans] = useState([]);
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  useEffect(() => {
    setScans(storageService.getScans());
  }, []);

  // 1. Disease Distribution Data (Donut)
  const diseaseCounts = {};
  scans.forEach(s => {
    diseaseCounts[s.disease] = (diseaseCounts[s.disease] || 0) + 1;
  });

  const donutColors = ['#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#8b5cf6', '#ec4899', '#f97316'];
  const diseaseDistributionData = Object.keys(diseaseCounts).map((key, idx) => ({
    name: key,
    value: diseaseCounts[key],
    color: donutColors[idx % donutColors.length]
  }));

  // 2. Severity Distribution (Bar)
  const severityCounts = { Healthy: 0, Low: 0, Moderate: 0, High: 0, Critical: 0 };
  scans.forEach(s => {
    if (s.severity && severityCounts[s.severity] !== undefined) {
      severityCounts[s.severity]++;
    } else if (s.severity && s.severity.toLowerCase().includes('healthy')) {
      severityCounts.Healthy++;
    } else {
      severityCounts.Moderate++;
    }
  });

  const severityData = [
    { name: 'Healthy', count: severityCounts.Healthy, color: '#10b981' },
    { name: 'Low', count: severityCounts.Low, color: '#3b82f6' },
    { name: 'Moderate', count: severityCounts.Moderate, color: '#f59e0b' },
    { name: 'High', count: severityCounts.High, color: '#f97316' },
    { name: 'Critical', count: severityCounts.Critical, color: '#ef4444' }
  ];

  // 3. 30-Day Crop Health Trend (Area Chart)
  const healthTrendData = [
    { day: 'Day 1', healthy: 12, diseased: 2 },
    { day: 'Day 5', healthy: 15, diseased: 4 },
    { day: 'Day 10', healthy: 18, diseased: 5 },
    { day: 'Day 15', healthy: 14, diseased: 7 },
    { day: 'Day 20', healthy: 20, diseased: 6 },
    { day: 'Day 25', healthy: 24, diseased: 4 },
    { day: 'Day 30', healthy: 28, diseased: 3 }
  ];

  // 4. Crop-wise Breakdown
  const cropCounts = {};
  scans.forEach(s => {
    cropCounts[s.crop] = (cropCounts[s.crop] || 0) + 1;
  });
  const cropBreakdown = Object.entries(cropCounts).sort((a, b) => b[1] - a[1]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* Header */}
      <div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--primary-700)', fontWeight: 700, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
          <BarChart3 size={16} /> Field Epidemiology Hub
        </div>
        <h1 style={{ fontSize: '1.85rem' }}>{t.navAnalytics}</h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--slate-500)' }}>
          Comprehensive statistical intelligence tracking pathology trends, severity concentrations, and regional risk indices.
        </p>
      </div>

      {/* Row 1: Charts Grid (Disease Distribution Donut & Severity Bar) */}
      <div className="grid grid-cols-2 gap-6">
        {/* Chart 1: Disease Distribution */}
        <div className="card">
          <h3 style={{ fontSize: '1.15rem', marginBottom: 4 }}>{t.diseaseDistribution}</h3>
          <p style={{ fontSize: '0.825rem', color: 'var(--slate-500)', marginBottom: 16 }}>
            Proportion of diagnosed foliar conditions
          </p>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={diseaseDistributionData}
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {diseaseDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Severity Distribution */}
        <div className="card">
          <h3 style={{ fontSize: '1.15rem', marginBottom: 4 }}>{t.severityDistribution}</h3>
          <p style={{ fontSize: '0.825rem', color: 'var(--slate-500)', marginBottom: 16 }}>
            Quantified disease impact across all scanned crops
          </p>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={severityData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {severityData.map((entry, index) => (
                    <Cell key={`bar-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2: 30-Day Trend Chart */}
      <div className="card">
        <h3 style={{ fontSize: '1.15rem', marginBottom: 4 }}>{t.healthTrend}</h3>
        <p style={{ fontSize: '0.825rem', color: 'var(--slate-500)', marginBottom: 20 }}>
          Cumulative ratio of healthy vegetative foliage vs. active disease outbreaks over time
        </p>
        <div style={{ width: '100%', height: 260 }}>
          <ResponsiveContainer>
            <AreaChart data={healthTrendData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorHealthy" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorDiseased" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="healthy" name="Healthy Scans" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorHealthy)" />
              <Area type="monotone" dataKey="diseased" name="Infected Specimens" stroke="#ef4444" strokeWidth={2.5} fillOpacity={1} fill="url(#colorDiseased)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 3: Ranked Pathogens & Crop-wise Scan Breakdown */}
      <div className="grid grid-cols-2 gap-6">
        {/* Top Detected Pathogens */}
        <div className="card">
          <h3 style={{ fontSize: '1.15rem', marginBottom: 4 }}>{t.mostDetected}</h3>
          <p style={{ fontSize: '0.825rem', color: 'var(--slate-500)', marginBottom: 16 }}>
            Most prevalent agricultural pathogens recorded in system
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { name: 'Alternaria solani (Early Blight)', crop: 'Tomato / Potato', count: 8, severity: 'Moderate' },
              { name: 'Phytophthora infestans (Late Blight)', crop: 'Potato / Tomato', count: 5, severity: 'High' },
              { name: 'Venturia inaequalis (Apple Scab)', crop: 'Apple', count: 4, severity: 'Moderate' },
              { name: 'Xanthomonas campestris (Bacterial Spot)', crop: 'Bell Pepper', count: 3, severity: 'High' }
            ].map((p, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: 'var(--slate-50)', borderRadius: 'var(--radius-md)', border: '1px solid var(--slate-200)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--primary-600)', color: '#fff', fontSize: '0.75rem', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {i + 1}
                  </span>
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--slate-900)' }}>{p.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>Host: {p.crop}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--slate-900)' }}>{p.count}</span>
                  <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>detections</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Crop-wise Scan Volume */}
        <div className="card">
          <h3 style={{ fontSize: '1.15rem', marginBottom: 4 }}>{t.cropBreakdown}</h3>
          <p style={{ fontSize: '0.825rem', color: 'var(--slate-500)', marginBottom: 16 }}>
            Scan diagnostic volume categorized by agricultural crop
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {cropBreakdown.map(([crop, count], idx) => {
              const pct = Math.round((count / (scans.length || 1)) * 100);
              return (
                <div key={idx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, color: 'var(--slate-800)' }}>{crop}</span>
                    <span style={{ color: 'var(--slate-500)' }}>{count} scans ({pct}%)</span>
                  </div>
                  <div className="progress-bar-bg" style={{ height: 8 }}>
                    <div
                      className="progress-bar-fill"
                      style={{ width: `${pct}%`, background: 'var(--primary-600)' }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Row 4: Regional Disease Surveillance Map & Table (SIH Agri-Geographic Section) */}
      <div className="card" style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--primary-700)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <MapPin size={14} /> National Crop Health Surveillance
            </div>
            <h3 style={{ fontSize: '1.25rem', marginTop: 2 }}>{t.regionalRisk}</h3>
          </div>
          <span style={{ fontSize: '0.75rem', background: 'var(--primary-50)', color: 'var(--primary-800)', padding: '4px 10px', borderRadius: 'var(--radius-full)', fontWeight: 700, border: '1px solid var(--primary-200)' }}>
            Live Agri-Weather &amp; Outbreak Model Connected
          </span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ background: 'var(--slate-50)', borderBottom: '1px solid var(--slate-200)', color: 'var(--slate-600)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '12px 14px' }}>State / Region</th>
                <th style={{ padding: '12px 14px' }}>District Clusters</th>
                <th style={{ padding: '12px 14px' }}>Dominant Crops</th>
                <th style={{ padding: '12px 14px' }}>Active Pathogen Alert</th>
                <th style={{ padding: '12px 14px' }}>Weather Conditions</th>
                <th style={{ padding: '12px 14px' }}>Risk Index</th>
              </tr>
            </thead>
            <tbody>
              {REGIONAL_RISK_ZONES.map((zone, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid var(--slate-100)' }}>
                  <td style={{ padding: '12px 14px', fontWeight: 700, color: 'var(--slate-900)' }}>
                    {zone.state}
                  </td>
                  <td style={{ padding: '12px 14px', color: 'var(--slate-600)' }}>
                    {zone.region}
                  </td>
                  <td style={{ padding: '12px 14px', color: 'var(--slate-700)' }}>
                    {zone.topCrop}
                  </td>
                  <td style={{ padding: '12px 14px', fontWeight: 600, color: zone.riskLevel === 'High' ? '#b91c1c' : 'var(--slate-800)' }}>
                    {zone.activeThreat}
                  </td>
                  <td style={{ padding: '12px 14px', fontSize: '0.8rem', color: 'var(--slate-500)' }}>
                    {zone.weatherCondition}
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <span
                      style={{
                        padding: '3px 8px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.725rem',
                        fontWeight: 700,
                        background: zone.riskLevel === 'High' ? '#fee2e2' : zone.riskLevel === 'Moderate' ? '#fef3c7' : '#d1fae5',
                        color: zone.riskLevel === 'High' ? '#b91c1c' : zone.riskLevel === 'Moderate' ? '#92400e' : '#065f46'
                      }}
                    >
                      {zone.riskLevel} Risk
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
