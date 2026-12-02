'use client';

import React from 'react';
import { Sliders, ToggleLeft, ToggleRight } from 'lucide-react';
import { Tenant } from '@/types/tenant';
import { BANNER_SPEC } from '@/config/tenants';
import { PageHeader } from '@/components/ui/PageHeader';

export function SettingsModule({
  tenant,
  isPresentationVisible,
  onTogglePresentation,
}: {
  tenant: Tenant;
  isPresentationVisible: boolean;
  onTogglePresentation: (slug: string, visible: boolean) => void;
}) {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Configurações"
        subtitle={`Preferências de exibição e especificações de ${tenant.name}.`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-4">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#082342]" aria-hidden="true" />
            <h2 className="text-base font-extrabold text-slate-900">
              Apresentação ao Conselho
            </h2>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Controla a exibição do banner de apresentação comercial no topo do portal do morador para {tenant.name}.
          </p>
          <button
            type="button"
            onClick={() => onTogglePresentation(tenant.slug, !isPresentationVisible)}
            className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
              isPresentationVisible
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            {isPresentationVisible ? (
              <ToggleRight className="w-5 h-5 text-[#108a4e]" aria-hidden="true" />
            ) : (
              <ToggleLeft className="w-5 h-5 text-slate-400" aria-hidden="true" />
            )}
            <span>
              {isPresentationVisible
                ? 'Apresentação visível no portal'
                : 'Apresentação oculta'}
            </span>
          </button>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-3">
          <h2 className="text-base font-extrabold text-slate-900">
            Especificação técnica de banners
          </h2>
          <div className="text-xs text-slate-600 space-y-1.5">
            <p>
              <strong>Dimensões recomendadas:</strong> {BANNER_SPEC.width} x {BANNER_SPEC.height} px
            </p>
            <p>
              <strong>Proporção:</strong> {BANNER_SPEC.aspectRatio}
            </p>
            <p>
              <strong>Formatos aceitos:</strong> {BANNER_SPEC.acceptedLabel}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

