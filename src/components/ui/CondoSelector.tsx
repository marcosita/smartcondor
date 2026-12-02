'use client';

import React from 'react';
import { Building2, ChevronDown, Lock } from 'lucide-react';
import { Tenant } from '@/types/tenant';

export function CondoSelector({
  tenants,
  selectedSlug,
  onChange,
  canSwitch = true,
  includeAllOption = false,
}: {
  tenants: Tenant[];
  selectedSlug: string;
  onChange: (slug: string) => void;
  canSwitch?: boolean;
  includeAllOption?: boolean;
}) {
  const current = tenants.find((t) => t.slug === selectedSlug) || tenants[0];

  if (!canSwitch) {
    return (
      <div
        className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-left"
        title="Condomínio vinculado à sua conta"
      >
        <Building2 className="w-4 h-4 text-[#082342] shrink-0" aria-hidden="true" />
        <div className="leading-tight">
          <div className="text-[13px] font-bold text-slate-900 flex items-center gap-1.5">
            <span>{current?.name || 'Condomínio'}</span>
            <Lock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          </div>
          {current?.city && (
            <div className="text-xs text-slate-500">{current.city}</div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="relative inline-flex items-center">
      <Building2
        className="w-4 h-4 text-[#082342] absolute left-3 pointer-events-none"
        aria-hidden="true"
      />
      <select
        aria-label="Selecionar condomínio ativo"
        value={selectedSlug}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none pl-9 pr-8 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-[13px] font-bold text-slate-900 cursor-pointer min-h-[38px] shadow-2xs transition-colors duration-200 ease-out"
      >
        {includeAllOption && <option value="todos">Toda a rede Storne</option>}
        {tenants.map((t) => (
          <option key={t.slug} value={t.slug}>
            {t.name} {t.city ? `— ${t.city}` : ''}
          </option>
        ))}
      </select>
      <ChevronDown
        className="w-4 h-4 text-slate-500 absolute right-2.5 pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}

