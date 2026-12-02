'use client';

import React, { useState } from 'react';
import { Layers, Plus, Trash2 } from 'lucide-react';
import { AdPlanPriceEntry, AdPricingConfig } from '@/types/tenant';
import { PageHeader } from '@/components/ui/PageHeader';

export function PlansModule({
  adPricing,
  onUpdatePricing,
}: {
  adPricing: AdPricingConfig;
  onUpdatePricing: (next: AdPricingConfig) => void;
}) {
  const [bannerLabel, setBannerLabel] = useState('');
  const [bannerMonths, setBannerMonths] = useState('3');
  const [bannerPrice, setBannerPrice] = useState('');

  const [clubLabel, setClubLabel] = useState('');
  const [clubMonths, setClubMonths] = useState('3');
  const [clubPrice, setClubPrice] = useState('');

  const addPlan = (kind: 'banner' | 'club') => {
    const label = (kind === 'banner' ? bannerLabel : clubLabel).trim();
    const months = Number(kind === 'banner' ? bannerMonths : clubMonths) || 3;
    const price = Number((kind === 'banner' ? bannerPrice : clubPrice).replace(',', '.')) || 0;
    if (!label || price <= 0) return;

    const entry: AdPlanPriceEntry = {
      id: `${kind}-${Date.now()}`,
      label,
      months,
      price,
      active: true,
    };

    const key = kind === 'banner' ? 'bannerPlans' : 'clubPlans';
    onUpdatePricing({
      ...adPricing,
      [key]: [...adPricing[key], entry],
    });

    if (kind === 'banner') {
      setBannerLabel('');
      setBannerPrice('');
    } else {
      setClubLabel('');
      setClubPrice('');
    }
  };

  const removePlan = (kind: 'banner' | 'club', id: string) => {
    const key = kind === 'banner' ? 'bannerPlans' : 'clubPlans';
    onUpdatePricing({
      ...adPricing,
      [key]: adPricing[key].filter((p) => p.id !== id),
    });
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Planos comerciais"
        subtitle="Tabela global de preços para Banners e Clube de Vantagens."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Banner Plans */}
        <section className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#082342]" aria-hidden="true" />
            <h2 className="text-base font-extrabold text-slate-900">Planos de Banner</h2>
          </div>

          <div className="divide-y divide-slate-100">
            {adPricing.bannerPlans.map((p) => (
              <div key={p.id} className="py-2.5 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-slate-900">{p.label}</p>
                  <p className="text-xs text-slate-500">{p.months} meses</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-extrabold text-[#108a4e] tabular-nums">
                    R$ {p.price.toFixed(2).replace('.', ',')}
                  </span>
                  <button
                    type="button"
                    onClick={() => removePlan('banner', p.id)}
                    aria-label={`Remover plano ${p.label}`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-12 gap-2">
            <input
              type="text"
              value={bannerLabel}
              onChange={(e) => setBannerLabel(e.target.value)}
              placeholder="Nome (ex: Trimestral)"
              className="sm:col-span-5 px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
            <input
              type="number"
              value={bannerMonths}
              onChange={(e) => setBannerMonths(e.target.value)}
              placeholder="Meses"
              className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
            <input
              type="text"
              value={bannerPrice}
              onChange={(e) => setBannerPrice(e.target.value)}
              placeholder="Valor (R$)"
              className="sm:col-span-3 px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
            <button
              type="button"
              onClick={() => addPlan('banner')}
              className="sm:col-span-2 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-[#108a4e] hover:bg-[#0c713f] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add</span>
            </button>
          </div>
        </section>

        {/* Club Plans */}
        <section className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#108a4e]" aria-hidden="true" />
            <h2 className="text-base font-extrabold text-slate-900">
              Planos do Clube de Vantagens
            </h2>
          </div>

          <div className="divide-y divide-slate-100">
            {adPricing.clubPlans.map((p) => (
              <div key={p.id} className="py-2.5 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-slate-900">{p.label}</p>
                  <p className="text-xs text-slate-500">{p.months} meses</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-extrabold text-[#108a4e] tabular-nums">
                    R$ {p.price.toFixed(2).replace('.', ',')}
                  </span>
                  <button
                    type="button"
                    onClick={() => removePlan('club', p.id)}
                    aria-label={`Remover plano ${p.label}`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-12 gap-2">
            <input
              type="text"
              value={clubLabel}
              onChange={(e) => setClubLabel(e.target.value)}
              placeholder="Nome (ex: Semestral)"
              className="sm:col-span-5 px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
            <input
              type="number"
              value={clubMonths}
              onChange={(e) => setClubMonths(e.target.value)}
              placeholder="Meses"
              className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
            <input
              type="text"
              value={clubPrice}
              onChange={(e) => setClubPrice(e.target.value)}
              placeholder="Valor (R$)"
              className="sm:col-span-3 px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
            <button
              type="button"
              onClick={() => addPlan('club')}
              className="sm:col-span-2 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-[#108a4e] hover:bg-[#0c713f] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

