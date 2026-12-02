'use client';

import React from 'react';

export function KpiCard({
  label,
  value,
  icon,
  tone = 'default',
  scopeLabel,
  hint,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  tone?: 'default' | 'success' | 'info' | 'warning';
  scopeLabel?: string;
  hint?: string;
}) {
  const valueColor =
    tone === 'success'
      ? 'text-[#108a4e]'
      : tone === 'warning'
      ? 'text-amber-700'
      : 'text-slate-900';

  const iconBg =
    tone === 'success'
      ? 'bg-emerald-50 text-[#108a4e]'
      : tone === 'warning'
      ? 'bg-amber-50 text-amber-600'
      : tone === 'info'
      ? 'bg-sky-50 text-[#0084d1]'
      : 'bg-blue-50 text-[#082342]';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 px-4 py-3.5 shadow-2xs flex items-center gap-3.5 min-w-0">
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}
        aria-hidden="true"
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-slate-500 truncate">{label}</p>
          {scopeLabel && (
            <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">
              {scopeLabel}
            </span>
          )}
        </div>
        <p className={`text-2xl font-extrabold tracking-tight tabular-nums leading-tight mt-0.5 ${valueColor}`}>
          {value}
        </p>
        {hint && <p className="text-[11px] text-slate-400 truncate mt-0.5">{hint}</p>}
      </div>
    </div>
  );
}

