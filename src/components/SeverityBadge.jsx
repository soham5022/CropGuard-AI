import React from 'react';
import { ShieldCheck, AlertTriangle, AlertCircle, AlertOctagon, CheckCircle2 } from 'lucide-react';

export default function SeverityBadge({ severity = 'Moderate', showIcon = true, size = 'normal' }) {
  const norm = (severity || 'Moderate').toLowerCase();

  let badgeClass = 'badge-moderate';
  let Icon = AlertTriangle;
  let label = severity;

  if (norm.includes('healthy')) {
    badgeClass = 'badge-healthy';
    Icon = CheckCircle2;
    label = 'Healthy';
  } else if (norm.includes('low')) {
    badgeClass = 'badge-low';
    Icon = ShieldCheck;
    label = 'Low Severity';
  } else if (norm.includes('mod')) {
    badgeClass = 'badge-moderate';
    Icon = AlertTriangle;
    label = 'Moderate Severity';
  } else if (norm.includes('crit') || norm.includes('severe')) {
    badgeClass = 'badge-critical';
    Icon = AlertOctagon;
    label = 'Critical Severity';
  } else if (norm.includes('high')) {
    badgeClass = 'badge-high';
    Icon = AlertCircle;
    label = 'High Severity';
  }

  const paddingStyle = size === 'large' ? { padding: '6px 14px', fontSize: '0.85rem' } : {};

  return (
    <span className={`badge ${badgeClass}`} style={paddingStyle}>
      {showIcon && <Icon size={size === 'large' ? 16 : 13} />}
      <span>{label}</span>
    </span>
  );
}
