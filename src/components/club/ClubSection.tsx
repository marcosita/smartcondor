'use client';

import React, { useState } from 'react';
import { AdvantagePartner } from '@/types/tenant';
import { ClubModal } from './ClubModal';
import { Gift, Users, MessageCircle, Sparkles, Megaphone } from 'lucide-react';

interface ClubSectionProps {
  partners: AdvantagePartner[];
  onOpenAdvertise: () => void;
}

export const ClubSection: React.FC<ClubSectionProps> = ({
  partners,
  onOpenAdvertise,
}) => {
  const [activeModalType, setActiveModalType] = useState<'beneficio' | 'indicacao' | null>(null);

  return (
    <section className="w-full mb-4 flex flex-col items-center">
      {/* Title matching APP.pdf Mockup: "VANTAGENS" */}
      <div className="text-center mb-3">
        <h3 className="font-black text-sm uppercase tracking-widest text-[#002D5A]">
          VANTAGENS
        </h3>
        <p className="text-[10px] text-slate-500 font-medium">
          Benefícios exclusivos para moradores e guia de indicações
        </p>
      </div>

      {/* Two Big Interactive Folders / Cards matching APP.pdf Mockup */}
      <div className="grid grid-cols-2 gap-3 w-full px-1 mb-5">
        {/* BENEFÍCIO Folder - Vibrant Orange / Coral */}
        <button
          onClick={() => setActiveModalType('beneficio')}
          className="relative py-8 px-4 rounded-2xl bg-gradient-to-br from-[#F37023] to-[#E05600] hover:from-[#E05600] hover:to-[#C74800] active:scale-95 text-white shadow-md hover:shadow-lg transition-all flex flex-col items-center justify-center gap-2 cursor-pointer group border border-orange-300/40"
        >
          <Gift className="w-6 h-6 text-white/90 group-hover:scale-110 transition-transform" />
          <span className="font-black text-sm uppercase tracking-wider text-white">
            BENEFÍCIO
          </span>
          <span className="text-[9.5px] font-semibold text-orange-100 uppercase tracking-tight text-center">
            Ofertas & Área VIP
          </span>
        </button>

        {/* INDICAÇÃO Folder - Vibrant Purple */}
        <button
          onClick={() => setActiveModalType('indicacao')}
          className="relative py-8 px-4 rounded-2xl bg-gradient-to-br from-[#803895] to-[#631F75] hover:from-[#631F75] hover:to-[#4D155C] active:scale-95 text-white shadow-md hover:shadow-lg transition-all flex flex-col items-center justify-center gap-2 cursor-pointer group border border-purple-300/40"
        >
          <Users className="w-6 h-6 text-white/90 group-hover:scale-110 transition-transform" />
          <span className="font-black text-sm uppercase tracking-wider text-white">
            INDICAÇÃO
          </span>
          <span className="text-[9.5px] font-semibold text-purple-100 uppercase tracking-tight text-center">
            Empresa & Morador
          </span>
        </button>
      </div>

      {/* Central Badge Graphic: "Informativo Interno + Clube de Vantagens" matching APP.pdf */}
      <div className="w-full my-3 p-3 bg-gradient-to-r from-blue-50 via-emerald-50 to-amber-50 rounded-2xl border border-slate-200/70 text-center relative overflow-hidden">
        <div className="flex items-center justify-center gap-2 font-black text-xs uppercase tracking-tight text-[#002D5A]">
          <span className="bg-[#002D5A] text-white px-2 py-0.5 rounded-lg shadow-xs">
            Informativo Interno
          </span>
          <span className="text-amber-500 text-sm font-extrabold">+</span>
          <span className="bg-[#00B050] text-white px-2 py-0.5 rounded-lg shadow-xs">
            Clube de Vantagens
          </span>
        </div>
        <p className="text-[10px] text-slate-500 font-medium mt-1">
          A união perfeita de transparência com economia para a sua família
        </p>
      </div>

      {/* Big Official Action Button: "WHATSAPP ANUNCIAR" matching APP.pdf */}
      <button
        onClick={onOpenAdvertise}
        className="w-full py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] active:scale-95 text-white font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2.5 cursor-pointer border border-emerald-400/50 mt-2"
      >
        <MessageCircle className="w-5 h-5 fill-white" />
        <span>WHATSAPP ANUNCIAR</span>
      </button>

      {/* Modal for detail viewing */}
      <ClubModal
        type={activeModalType}
        isOpen={!!activeModalType}
        onClose={() => setActiveModalType(null)}
        partners={partners}
        onOpenAdvertise={onOpenAdvertise}
      />
    </section>
  );
};
