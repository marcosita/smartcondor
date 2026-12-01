'use client';

import React from 'react';
import { useTenant } from '../common/ThemeProvider';
import { Building2, Check, X, MapPin, Users, Home, Sparkles } from 'lucide-react';

interface TenantSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TenantSelectorModal: React.FC<TenantSelectorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { tenant, setTenantSlug, availableTenants } = useTenant();

  if (!isOpen) return null;

  const damhaTenants = availableTenants.filter((t) => t.slug.includes('damha'));
  const otherTenants = availableTenants.filter((t) => !t.slug.includes('damha'));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white text-slate-900 w-full max-w-md rounded-3xl p-5 shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 leading-tight">
                Rede Multi-Condomínio (White-Label)
              </h3>
              <p className="text-[11px] text-slate-500">
                Alterne instantaneamente para demonstração ou apresentação
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Commercial Synergy Pitch Highlight */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-3.5 mb-3.5 shadow-xs">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5 text-xs font-black uppercase text-amber-300 tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Complexo Damha Araraquara
            </div>
            <span className="text-[10px] bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
              4 Condomínios
            </span>
          </div>
          <p className="text-[11px] text-blue-100/90 leading-relaxed">
            Potencial total de <strong>1.440 casas</strong> e <strong>~4.680 moradores</strong> de altíssimo poder aquisitivo. Argumento de ouro para cotas com grandes patrocinadores.
          </p>
        </div>

        {/* Scrollable List */}
        <div className="overflow-y-auto space-y-3 pr-1 flex-1 mb-3">
          {/* Section 1: Complexo Damha */}
          <div>
            <div className="text-[11px] font-black uppercase text-slate-400 tracking-wider mb-2 px-1">
              Complexo Residencial Damha
            </div>
            <div className="space-y-2">
              {damhaTenants.map((t) => {
                const isSelected = t.slug === tenant.slug;
                const isPiloto = t.slug === 'damha1';

                return (
                  <button
                    key={t.id}
                    onClick={() => {
                      setTenantSlug(t.slug);
                      onClose();
                    }}
                    className={`w-full p-3 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 shadow-xs ring-1 ring-blue-600/30'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-white text-sm shadow-xs"
                        style={{ backgroundColor: t.theme.primaryColor }}
                      >
                        {t.name.includes('Village') ? 'V' : 'D'}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-extrabold text-sm text-slate-900 leading-tight">
                            {t.name}
                          </span>
                          {isPiloto ? (
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                              ⭐ Piloto Ativo
                            </span>
                          ) : (
                            <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full">
                              Expansão
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                          <span className="flex items-center gap-1">
                            <Home className="w-3 h-3 text-slate-400" />
                            {t.unitCount} casas
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3 text-slate-400" />
                            {t.residentCount} moradores
                          </span>
                        </div>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Other Regions */}
          {otherTenants.length > 0 && (
            <div>
              <div className="text-[11px] font-black uppercase text-slate-400 tracking-wider mb-2 px-1 pt-1">
                Outras Praças
              </div>
              <div className="space-y-2">
                {otherTenants.map((t) => {
                  const isSelected = t.slug === tenant.slug;

                  return (
                    <button
                      key={t.id}
                      onClick={() => {
                        setTenantSlug(t.slug);
                        onClose();
                      }}
                      className={`w-full p-3 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50/70 shadow-xs ring-1 ring-blue-600/30'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-white text-sm shadow-xs"
                          style={{ backgroundColor: t.theme.primaryColor }}
                        >
                          {t.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-extrabold text-sm text-slate-900 leading-tight">
                            {t.name}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-slate-400" />
                              {t.city} - {t.state}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3 text-slate-400" />
                              {t.residentCount} moradores
                            </span>
                          </div>
                        </div>
                      </div>

                      {isSelected && (
                        <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                          <Check className="w-4 h-4" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex items-center gap-2">
          <span>💡</span>
          <span>
            Em produção cada condomínio possui seu próprio link direto (ex: <code>storne.com.br/damha1</code>).
          </span>
        </div>
      </div>
    </div>
  );
};
