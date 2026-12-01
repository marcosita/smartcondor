'use client';

import React from 'react';
import Image from 'next/image';
import { X, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useTenant } from '../common/ThemeProvider';

interface ExpedienteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExpedienteModal: React.FC<ExpedienteModalProps> = ({ isOpen, onClose }) => {
  const { tenant } = useTenant();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col">
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-[#002D5A] to-[#004B8D] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white p-1 flex items-center justify-center">
              <Image
                src="/images/brand/storne-logo-cropped.png"
                alt="Storne"
                width={30}
                height={30}
                className="object-contain"
              />
            </div>
            <div>
              <h3 className="font-black text-xs uppercase tracking-wider text-white">
                Expediente Institucional
              </h3>
              <p className="text-[10px] text-emerald-300 font-medium">
                Informativo Interno Digital & Clube de Vantagens
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/20 text-white/80 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 text-xs text-slate-600 max-h-[70vh] overflow-y-auto">
          <div className="bg-slate-900 text-slate-300 p-3.5 rounded-2xl space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-extrabold text-white">
              <span>{tenant.name}</span>
              <span className="text-emerald-400">Associação Ativa</span>
            </div>
            <p className="text-[10.5px] leading-relaxed text-slate-300">
              {tenant.welcomeMessage}
            </p>
            <p className="text-[9.5px] text-slate-400 pt-1 border-t border-slate-800">
              Tecnologia & Infraestrutura: <strong className="text-white">STORNE</strong> • storne.com.br
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-800 text-[11px] uppercase">
              Direitos & Copyright
            </h4>
            <p className="text-[10.5px] leading-relaxed text-slate-500">
              © {new Date().getFullYear()} Storne Condomínio ® / Storne Compliance.
              Todos os direitos reservados. É estritamente proibida a cópia, distribuição ou reprodução comercial não autorizada desta tecnologia e metodologia de informativo.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-800 text-[11px] uppercase">
              Responsabilidades
            </h4>
            <ul className="space-y-1.5 text-[10.5px] text-slate-600">
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                <span><strong>Síndico / Administração:</strong> Conteúdo das ações, eventos, obras e comunicados oficiais.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Storne:</strong> Gestão comercial do Clube de Vantagens, anunciantes, apoio técnico e manutenção da plataforma.</span>
              </li>
            </ul>
          </div>

          <div className="pt-2 border-t border-slate-100 text-center">
            <p className="text-[11px] font-bold text-slate-700">
              Portal Oficial: <span className="text-blue-600">www.storne.com.br</span>
            </p>
          </div>
        </div>

        <div className="p-3 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="w-full py-2 bg-[#002D5A] hover:bg-[#004B8D] text-white font-bold text-xs rounded-xl shadow-xs transition-colors"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};

