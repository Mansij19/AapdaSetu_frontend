import React from 'react';

export function SeverityBadge({ severity }) {
  const styles = {
    Critical: 'bg-red-50 text-emergency-red border border-emergency-red/20',
    High: 'bg-amber/10 text-amber border border-amber/30',
    Moderate: 'bg-blue-50 text-navy border border-navy/20',
    Low: 'bg-emerald-50 text-green border border-green/20',
  };

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold tracking-wide uppercase ${styles[severity] || styles.Moderate}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse"></span>
      {severity}
    </span>
  );
}

export function StatusBadge({ status }) {
  const styles = {
    'Dispatched': 'bg-blue-50 text-navy border border-navy/20',
    'On-Scene': 'bg-amber/15 text-amber border border-amber/30',
    'In Progress': 'bg-indigo-50 text-indigo-700 border border-indigo-200',
    'Pending Triage': 'bg-amber/10 text-amber border border-amber/20',
    'Monitored': 'bg-slate-100 text-slate-700 border border-slate-200',
    'Resolved': 'bg-emerald-50 text-green border border-green/20',
    'Open': 'bg-emerald-50 text-green border border-green/20',
    'Limited Capacity': 'bg-amber/15 text-amber border border-amber/30',
    '24/7 ER Active': 'bg-red-50 text-emergency-red border border-emergency-red/20',
    'Deployed': 'bg-blue-50 text-navy border border-navy/20',
    'Available': 'bg-emerald-50 text-green border border-green/20',
    'Standby': 'bg-slate-100 text-slate-700 border border-slate-200',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-semibold ${styles[status] || 'bg-slate-100 text-slate-700'}`}>
      {status}
    </span>
  );
}
