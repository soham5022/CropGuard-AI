import React from 'react';
import { CloudRain, Droplets, Thermometer, Wind, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function WeatherRiskCard({ location = 'Nashik Agricultural Zone', crop = 'Tomato & Potato' }) {
  return (
    <div className="card" style={{ background: 'linear-gradient(135deg, #064e3b 0%, #065f46 60%, #047857 100%)', color: '#ffffff', border: 'none' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255, 255, 255, 0.15)', padding: '4px 10px', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            <CloudRain size={13} /> Microclimate Disease Forecast
          </div>
          <h3 style={{ color: '#ffffff', fontSize: '1.25rem', marginTop: 4 }}>{location}</h3>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#fef3c7', color: '#92400e', padding: '6px 12px', borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: '0.8rem' }}>
          <AlertTriangle size={15} />
          <span>Fungal Spore Risk: ELEVATED</span>
        </div>
      </div>

      {/* Atmospheric Metrics Grid */}
      <div className="grid grid-cols-4 gap-3" style={{ marginBottom: 16 }}>
        <div style={{ background: 'rgba(255, 255, 255, 0.12)', backdropFilter: 'blur(8px)', padding: '12px', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
          <Thermometer size={20} style={{ margin: '0 auto 4px', color: '#a7f3d0' }} />
          <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>27.4°C</div>
          <div style={{ fontSize: '0.72rem', opacity: 0.85 }}>Air Temp</div>
        </div>

        <div style={{ background: 'rgba(255, 255, 255, 0.12)', backdropFilter: 'blur(8px)', padding: '12px', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
          <Droplets size={20} style={{ margin: '0 auto 4px', color: '#93c5fd' }} />
          <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>86%</div>
          <div style={{ fontSize: '0.72rem', opacity: 0.85 }}>Rel. Humidity</div>
        </div>

        <div style={{ background: 'rgba(255, 255, 255, 0.12)', backdropFilter: 'blur(8px)', padding: '12px', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
          <CloudRain size={20} style={{ margin: '0 auto 4px', color: '#67e8f9' }} />
          <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>60%</div>
          <div style={{ fontSize: '0.72rem', opacity: 0.85 }}>Rain Chance</div>
        </div>

        <div style={{ background: 'rgba(255, 255, 255, 0.12)', backdropFilter: 'blur(8px)', padding: '12px', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
          <Wind size={20} style={{ margin: '0 auto 4px', color: '#fde047' }} />
          <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>14 km/h</div>
          <div style={{ fontSize: '0.72rem', opacity: 0.85 }}>Wind (SW)</div>
        </div>
      </div>

      {/* Advisory Insight */}
      <div style={{ background: 'rgba(0, 0, 0, 0.25)', padding: '12px 14px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <ShieldCheck size={20} color="#34d399" style={{ flexShrink: 0 }} />
        <p style={{ color: '#ecfdf5', fontSize: '0.825rem', margin: 0, lineHeight: 1.4 }}>
          <strong>Agronomist Advisory:</strong> High relative humidity (&gt;85%) and leaf wetness duration favor rapid sporulation of <em>Alternaria solani</em> &amp; <em>Phytophthora infestans</em> over the next 48 hours. Ensure adequate furrow drainage.
        </p>
      </div>
    </div>
  );
}
