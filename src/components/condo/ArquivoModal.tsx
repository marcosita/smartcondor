'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  X, 
  Calendar, 
  FolderOpen, 
  Clock, 
  MapPin, 
  FileText, 
  Tag, 
  DollarSign, 
  ChevronRight,
  Sparkles,
  Layers,
  Wrench,
  ShoppingBag,
  ExternalLink
} from 'lucide-react';
import { CalendarEvent, BeforeAfterItem } from '@/types/tenant';

interface ArquivoModalProps {
  type: 'evento' | 'patrimonio' | null;
  isOpen: boolean;
  onClose: () => void;
  events: CalendarEvent[];
  beforeAfterItems: BeforeAfterItem[];
}

export const ArquivoModal: React.FC<ArquivoModalProps> = ({
  type,
  isOpen,
  onClose,
  events,
  beforeAfterItems,
}) => {
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('todos');
  const [activeBeforeAfter, setActiveBeforeAfter] = useState<BeforeAfterItem | null>(null);

  if (!isOpen || !type) return null;

  const isEvento = type === 'evento';

  // Subcategories matching PDF p.4: EVENTO & PATRIMÔNIO
  const subcategoriesEvento = [
    { id: 'todos', label: 'Todos' },
    { id: 'comemorativo', label: 'Comemoração' },
    { id: 'gastronomico', label: 'Gastronômico' },
    { id: 'beneficente', label: 'Beneficente' },
    { id: 'assembleia', label: 'Assembleia' },
    { id: 'esportivo', label: 'Esportivo' },
    { id: 'cultural', label: 'Cultural' },
  ];

  const subcategoriesPatrimonio = [
    { id: 'todos', label: 'Todos' },
    { id: 'manutencao', label: 'Manutenção' },
    { id: 'reforma', label: 'Reforma' },
    { id: 'construcao', label: 'Construção' },
    { id: 'aquisicao', label: 'Aquisição' },
  ];

  // Filter events
  const filteredEvents = events.filter((ev) => {
    if (isEvento && ev.type !== 'evento') return false;
    if (selectedSubcategory === 'todos') return true;
    return ev.subcategory === selectedSubcategory;
  });

  const filteredBeforeAfter = beforeAfterItems.filter((item) => {
    if (selectedSubcategory === 'todos') return true;
    return item.subcategory === selectedSubcategory;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div 
          className={`p-4 text-white flex items-center justify-between ${
            isEvento 
              ? 'bg-gradient-to-r from-emerald-600 to-teal-700' 
              : 'bg-gradient-to-r from-[#0084D1] to-[#004B8D]'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white backdrop-blur-xs shadow-xs">
              <FolderOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-white/80 block">
                Central de Arquivos
              </span>
              <h3 className="font-black text-sm uppercase tracking-wide text-white">
                {isEvento ? 'Pasta: Eventos Realizados' : 'Pasta: Patrimônio & Obras'}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Subcategories Filter Grid (fits cleanly inside mobile viewport) */}
        <div className="px-3 py-2.5 bg-slate-50 border-b border-slate-100 space-y-1.5">
          {(() => {
            const list = isEvento ? subcategoriesEvento : subcategoriesPatrimonio;
            const allItem = list[0];
            const rest = list.slice(1);
            return (
              <>
                <div className="flex items-center justify-between gap-2">
                  <button
                    key={allItem.id}
                    onClick={() => setSelectedSubcategory(allItem.id)}
                    className={`py-1 px-3 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      selectedSubcategory === allItem.id
                        ? isEvento
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'bg-[#0084D1] text-white shadow-xs'
                        : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-100'
                    }`}
                  >
                    {allItem.label}
                  </button>
                  <span className="text-[10px] font-semibold text-slate-400">
                    Filtrar por categoria
                  </span>
                </div>

                <div className={`grid ${isEvento ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'} gap-1.5`}>
                  {rest.map((sub) => {
                    const isSelected = selectedSubcategory === sub.id;
                    return (
                      <button
                        key={sub.id}
                        onClick={() => setSelectedSubcategory(sub.id)}
                        className={`py-1.5 px-2 rounded-xl text-[10px] font-bold uppercase tracking-tight transition-all text-center truncate cursor-pointer ${
                          isSelected
                            ? isEvento
                              ? 'bg-emerald-600 text-white shadow-xs'
                              : 'bg-[#0084D1] text-white shadow-xs'
                            : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-100'
                        }`}
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>
              </>
            );
          })()}
        </div>

        {/* Content Body */}
        <div className="p-4 overflow-y-auto space-y-3.5 flex-1">
          {isEvento ? (
            /* EVENTOS LIST */
            filteredEvents.length > 0 ? (
              filteredEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-white rounded-2xl p-3.5 border border-slate-100 shadow-xs hover:border-emerald-200 transition-all"
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <span className="text-[9px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-100">
                      {ev.subcategory ? ev.subcategory.toUpperCase() : 'EVENTO'}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">
                      {ev.date}
                    </span>
                  </div>

                  <h4 className="font-extrabold text-xs text-slate-900 leading-tight">
                    {ev.title}
                  </h4>
                  <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                    {ev.description}
                  </p>

                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-medium">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {ev.location || 'Áreas Comuns'}
                    </span>
                    {ev.time && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {ev.time}
                      </span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-slate-400">
                <p className="text-xs">Nenhum evento registrado nesta categoria.</p>
              </div>
            )
          ) : (
            /* PATRIMÔNIO LIST (Obras com Antes & Depois + Aquisições) */
            <div className="space-y-3">
              {/* Obras Antes e Depois */}
              {selectedSubcategory !== 'aquisicao' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-700">
                    <Wrench className="w-4 h-4 text-[#0084D1]" />
                    <span>Obras & Melhorias (Antes e Depois)</span>
                  </div>

                  {filteredBeforeAfter.length > 0 ? (
                    filteredBeforeAfter.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs"
                    >
                      {/* Before / After side by side preview */}
                      <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1">
                        <div className="relative h-24 rounded-lg overflow-hidden">
                          <Image
                            src={item.beforeImageUrl}
                            alt="Antes"
                            fill
                            className="object-cover"
                          />
                          <span className="absolute bottom-1 left-1 bg-red-600/90 text-white font-black text-[8px] uppercase px-1.5 py-0.5 rounded">
                            Antes
                          </span>
                        </div>
                        <div className="relative h-24 rounded-lg overflow-hidden">
                          <Image
                            src={item.afterImageUrl}
                            alt="Depois"
                            fill
                            className="object-cover"
                          />
                          <span className="absolute bottom-1 left-1 bg-emerald-600/90 text-white font-black text-[8px] uppercase px-1.5 py-0.5 rounded">
                            Depois
                          </span>
                        </div>
                      </div>

                      <div className="p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[9px] font-black uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full">
                            {item.category}
                          </span>
                          <span className="text-[9px] font-bold text-slate-400">
                            {item.completionDate}
                          </span>
                        </div>
                        <h4 className="font-extrabold text-xs text-slate-900 leading-tight">
                          {item.title}
                        </h4>
                        <p className="text-[10.5px] text-slate-600 mt-1 line-clamp-2">
                          {item.description}
                        </p>

                        <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold">
                          <span className="text-emerald-700">
                            Investimento: R$ {item.investmentValue.toLocaleString('pt-BR')}
                          </span>
                          <span className="text-slate-500">
                            Prazo: {item.durationDays} dias
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                  ) : (
                    <div className="text-center py-6 text-slate-400 text-xs">
                      Nenhum registro encontrado nesta subcategoria.
                    </div>
                  )}
                </div>
              )}

              {/* Aquisições de Patrimônio */}
              {(selectedSubcategory === 'todos' || selectedSubcategory === 'aquisicao') && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-700">
                    <ShoppingBag className="w-4 h-4 text-emerald-600" />
                    <span>Aquisições & Novos Bens</span>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <h5 className="font-extrabold text-xs text-slate-800">
                        🚜 Trator Cortador de Grama Giro Zero
                      </h5>
                      <span className="text-[9px] font-black bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                        Novo
                      </span>
                    </div>
                    <p className="text-[10.5px] text-slate-600">
                      Aquisição de equipamento profissional para manutenção ágil dos gramados das praças e campo de futebol. Redução de 40% no tempo de corte.
                    </p>
                    <div className="text-[10px] font-bold text-slate-500 flex justify-between pt-1 border-t border-slate-200/60">
                      <span>NF: 2026/0889</span>
                      <span className="text-emerald-700">R$ 28.500,00</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <h5 className="font-extrabold text-xs text-slate-800">
                        📹 Sistema Perimetral: 16 Câmeras 4K com IA
                      </h5>
                      <span className="text-[9px] font-black bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded">
                        Instalado
                      </span>
                    </div>
                    <p className="text-[10.5px] text-slate-600">
                      Ampliação da segurança do condomínio com monitoramento termográfico e detecção de movimento nos muros perimetrais.
                    </p>
                    <div className="text-[10px] font-bold text-slate-500 flex justify-between pt-1 border-t border-slate-200/60">
                      <span>NF: 2026/0942</span>
                      <span className="text-emerald-700">R$ 42.000,00</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <h5 className="font-extrabold text-xs text-slate-800">
                        🚲 4 Bicicletas Elétricas para Ronda Interna
                      </h5>
                      <span className="text-[9px] font-black bg-purple-100 text-purple-800 px-1.5 py-0.5 rounded">
                        Em uso
                      </span>
                    </div>
                    <p className="text-[10.5px] text-slate-600">
                      Veículos silenciosos e sustentáveis para vigilância ostensiva e ronda noturna nas alamedas do Residencial Damha 1.
                    </p>
                    <div className="text-[10px] font-bold text-slate-500 flex justify-between pt-1 border-t border-slate-200/60">
                      <span>NF: 2026/0995</span>
                      <span className="text-emerald-700">R$ 18.000,00</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            Storne Condomínios ®
          </span>
          <button
            onClick={onClose}
            className="py-1.5 px-4 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

