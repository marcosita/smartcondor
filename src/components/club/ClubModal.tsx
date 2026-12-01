'use client';

import React, { useState } from 'react';
import { AdvantagePartner } from '@/types/tenant';
import { PartnerCard } from './PartnerCard';
import { 
  X, 
  Gift, 
  Users, 
  Sparkles, 
  Percent, 
  ShieldCheck, 
  Home, 
  Ticket, 
  BadgePercent, 
  Briefcase,
  Building,
  PlusCircle
} from 'lucide-react';

interface ClubModalProps {
  type: 'beneficio' | 'indicacao' | null;
  isOpen: boolean;
  onClose: () => void;
  partners: AdvantagePartner[];
  onOpenAdvertise: () => void;
}

export const ClubModal: React.FC<ClubModalProps> = ({
  type,
  isOpen,
  onClose,
  partners,
  onOpenAdvertise,
}) => {
  const [selectedSub, setSelectedSub] = useState<string>('todos');

  if (!isOpen || !type) return null;

  const isBeneficio = type === 'beneficio';

  // Subcategories defined by Flávio in Estrutura do APP.docx
  const subcategoriesBeneficio = [
    { id: 'todos', label: 'Todos' },
    { id: 'oferta', label: 'Ofertas & Descontos' },
    { id: 'brinde', label: 'Brindes' },
    { id: 'home_service', label: 'Home Service' },
    { id: 'sorteio', label: 'Sorteios' },
    { id: 'cashback', label: 'Cashback & Fidelidade' },
  ];

  const subcategoriesIndicacao = [
    { id: 'todos', label: 'Todos' },
    { id: 'empresa', label: 'Empresas' },
    { id: 'profissional', label: 'Profissionais Liberais' },
    { id: 'morador', label: 'Moradores (Grátis)' },
  ];

  // Filter partners
  const filteredPartners = partners.filter((p) => {
    if (isBeneficio) {
      if (p.folderCategory === 'indicador_morador' || p.folderCategory === 'servicos') return false;
      if (selectedSub === 'todos') return true;
      if (selectedSub === 'oferta') return p.folderCategory === 'ofertas';
      if (selectedSub === 'brinde') return p.folderCategory === 'brindes';
      if (selectedSub === 'sorteio') return p.folderCategory === 'sorteios';
      if (selectedSub === 'cashback') return p.folderCategory === 'cashback';
      if (selectedSub === 'home_service') return p.subcategory === 'home_service' || p.description.toLowerCase().includes('domicílio') || p.description.toLowerCase().includes('home');
      return true;
    } else {
      // Indicações
      if (p.folderCategory !== 'indicador_morador' && p.folderCategory !== 'servicos') return false;
      if (selectedSub === 'todos') return true;
      if (selectedSub === 'morador') return p.isResident;
      if (selectedSub === 'empresa') return !p.isResident && p.folderCategory === 'servicos';
      if (selectedSub === 'profissional') return p.isResident || p.folderCategory === 'indicador_morador';
      return true;
    }
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div 
          className={`p-4 text-white flex items-center justify-between ${
            isBeneficio 
              ? 'bg-gradient-to-r from-orange-500 to-amber-600' 
              : 'bg-gradient-to-r from-purple-700 to-indigo-800'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white backdrop-blur-xs shadow-xs">
              {isBeneficio ? <Gift className="w-5 h-5" /> : <Users className="w-5 h-5" />}
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-white/80 block">
                Clube de Vantagens
              </span>
              <h3 className="font-black text-sm uppercase tracking-wide text-white">
                {isBeneficio ? 'Pasta: Benefícios Exclusivos' : 'Pasta: Indicações Locais & Morador'}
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

        {/* Subcategories Filter Chips */}
        <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 overflow-x-auto flex items-center gap-1.5 no-scrollbar">
          {(isBeneficio ? subcategoriesBeneficio : subcategoriesIndicacao).map((sub) => {
            const isSelected = selectedSub === sub.id;
            return (
              <button
                key={sub.id}
                onClick={() => setSelectedSub(sub.id)}
                className={`py-1 px-2.5 rounded-full text-[10.5px] font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? isBeneficio
                      ? 'bg-orange-500 text-white shadow-xs'
                      : 'bg-purple-700 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-100'
                }`}
              >
                {sub.label}
              </button>
            );
          })}
        </div>

        {/* Banner callout for Resident Free Ad if in Indicação */}
        {!isBeneficio && (
          <div className="px-4 pt-3">
            <div className="p-2.5 bg-purple-50 border border-purple-200 rounded-xl flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-purple-700 shrink-0" />
                <p className="text-[10px] font-bold text-purple-900 leading-tight">
                  Morador anuncia 100% grátis nesta seção!
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onOpenAdvertise();
                }}
                className="py-1 px-2.5 bg-purple-700 hover:bg-purple-800 text-white font-extrabold text-[10px] uppercase rounded-lg shrink-0 cursor-pointer"
              >
                Cadastrar
              </button>
            </div>
          </div>
        )}

        {/* Content Body */}
        <div className="p-4 overflow-y-auto space-y-3 flex-1">
          {filteredPartners.length > 0 ? (
            filteredPartners.map((partner) => (
              <PartnerCard key={partner.id} partner={partner} />
            ))
          ) : (
            <div className="text-center py-8 text-slate-400">
              <p className="text-xs">Nenhum parceiro encontrado nesta subcategoria.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={() => {
              onClose();
              onOpenAdvertise();
            }}
            className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Anunciar no Clube</span>
          </button>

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

