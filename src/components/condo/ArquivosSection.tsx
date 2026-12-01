'use client';

import React, { useState } from 'react';
import { CalendarEvent, BeforeAfterItem } from '@/types/tenant';
import { ArquivoModal } from './ArquivoModal';
import { Folder, Sparkles } from 'lucide-react';

interface ArquivosSectionProps {
  events: CalendarEvent[];
  beforeAfterItems: BeforeAfterItem[];
}

export const ArquivosSection: React.FC<ArquivosSectionProps> = ({
  events,
  beforeAfterItems,
}) => {
  const [activeModalType, setActiveModalType] = useState<'evento' | 'patrimonio' | null>(null);

  return (
    <section className="w-full mb-4">
      {/* Title matching APP.pdf Mockup: "ARQUIVOS" */}
      <div className="text-center mb-2.5">
        <h3 className="font-black text-sm uppercase tracking-widest text-[#002D5A]">
          ARQUIVOS
        </h3>
        <p className="text-[10px] text-slate-500 font-medium">
          Acesse os registros documentados e prestação de contas
        </p>
      </div>

      {/* Two Big Interactive Buttons matching Mockup */}
      <div className="grid grid-cols-2 gap-3 px-1">
        {/* EVENTO Button - Vibrant Green */}
        <button
          onClick={() => setActiveModalType('evento')}
          className="relative py-6 px-4 rounded-2xl bg-[#00B050] hover:bg-[#009b45] active:scale-95 text-white shadow-md hover:shadow-lg transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer group border border-emerald-400/40"
        >
          <span className="font-black text-sm uppercase tracking-wider text-white group-hover:scale-105 transition-transform">
            EVENTO
          </span>
          <span className="text-[9.5px] font-semibold text-emerald-100 uppercase tracking-tight">
            Comemorações & Cursos
          </span>
        </button>

        {/* PATRIMÔNIO Button - Vibrant Blue */}
        <button
          onClick={() => setActiveModalType('patrimonio')}
          className="relative py-6 px-4 rounded-2xl bg-[#0084D1] hover:bg-[#0074b8] active:scale-95 text-white shadow-md hover:shadow-lg transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer group border border-sky-400/40"
        >
          <span className="font-black text-sm uppercase tracking-wider text-white group-hover:scale-105 transition-transform">
            PATRIMÔNIO
          </span>
          <span className="text-[9.5px] font-semibold text-sky-100 uppercase tracking-tight">
            Obras & Aquisições
          </span>
        </button>
      </div>

      {/* Modal displaying the files */}
      <ArquivoModal
        type={activeModalType}
        isOpen={!!activeModalType}
        onClose={() => setActiveModalType(null)}
        events={events}
        beforeAfterItems={beforeAfterItems}
      />
    </section>
  );
};

