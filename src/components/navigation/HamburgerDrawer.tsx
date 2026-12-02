'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTenant } from '../common/ThemeProvider';
import {
  X,
  Users,
  PhoneCall,
  FileText,
  Shield,
  Smartphone,
  Building2,
  ExternalLink,
  Presentation,
  Sparkles,
  BarChart3
} from 'lucide-react';

interface HamburgerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBoard: () => void;
  onOpenEmergency: () => void;
  onOpenExpediente: () => void;
  onOpenAdmin: () => void;
  onOpenPresentation: () => void;
  onOpenInstallPWA: () => void;
  onOpenTenantSelector: () => void;
}

export const HamburgerDrawer: React.FC<HamburgerDrawerProps> = ({
  isOpen,
  onClose,
  onOpenBoard,
  onOpenEmergency,
  onOpenExpediente,
  onOpenAdmin,
  onOpenPresentation,
  onOpenInstallPWA,
  onOpenTenantSelector,
}) => {
  const { tenant, isPresentationVisible, userSession, logout } = useTenant();

  if (!isOpen) return null;

  const userInitials = userSession?.name
    ? userSession.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0])
        .join('')
        .toUpperCase()
    : 'U';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-start bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white text-slate-900 w-full max-w-xs h-full shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-left duration-300">
        <div>
          {/* Header */}
          <div className="p-4 bg-[#002D5A] text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-white p-1 rounded-xl shadow-xs">
                <Image
                  src="/images/brand/storne-logo-cropped.png"
                  alt="Storne"
                  width={64}
                  height={28}
                  className="object-contain h-6 w-auto"
                />
              </div>
              <div className="leading-tight">
                <span className="font-black text-xs uppercase tracking-tight block">
                  {tenant.name}
                </span>
                <span className="text-[9px] text-blue-200">
                  {tenant.city} - {tenant.state}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Info Bar */}
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-black text-xs">
                {userInitials}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800">
                  {userSession ? userSession.name : 'Visitante / Morador'}
                </p>
                <p className="text-[10px] text-slate-500">
                  {userSession?.unit || (userSession ? userSession.role : 'Não identificado')}
                </p>
              </div>
            </div>
            {userSession ? (
              <button
                type="button"
                onClick={async () => {
                  await logout();
                }}
                className="text-[9.5px] bg-slate-200 hover:bg-red-100 text-slate-700 hover:text-red-700 font-bold px-2 py-0.5 rounded-full cursor-pointer transition-colors"
              >
                Sair
              </button>
            ) : (
              <span className="text-[9px] bg-slate-200 text-slate-600 font-bold px-1.5 py-0.5 rounded-full">
                Visitante
              </span>
            )}
          </div>

          {/* Menu Items */}
          <nav className="p-3 space-y-1">
            {/* Special Pitch / Presentation Mode (hidden after contract signed) */}
            {isPresentationVisible && (
              <button
                onClick={() => {
                  onClose();
                  onOpenPresentation();
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-left shadow-xs hover:shadow-md transition-all mb-2 cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-amber-300 group-hover:rotate-12 transition-transform" />
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-wider block">
                      Apresentação ao Conselho
                    </span>
                    <span className="text-[9px] text-blue-100 block">
                      Slides de proposta & vantagens
                    </span>
                  </div>
                </div>
                <span className="text-[9px] bg-white/20 font-bold px-1.5 py-0.5 rounded-full">
                  Pitch
                </span>
              </button>
            )}

            <button
              onClick={() => {
                onClose();
                onOpenBoard();
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Users className="w-4 h-4 text-blue-600" />
              <span>Diretoria & Conselho</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenEmergency();
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-emerald-600" />
              <span>Contatos do Condomínio</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenExpediente();
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4 text-amber-600" />
              <span>Expediente & Copyright</span>
            </button>

            {/* Install PWA Button */}
            <button
              onClick={() => {
                onClose();
                onOpenInstallPWA();
              }}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 transition-colors border border-emerald-200/60 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Smartphone className="w-4 h-4 text-emerald-600" />
                <span>Instalar App no Celular</span>
              </div>
              <span className="text-[9px] bg-emerald-600 text-white font-extrabold px-1.5 py-0.5 rounded-md">
                PWA
              </span>
            </button>

            <div className="pt-2 pb-1 border-t border-slate-100 my-1" />

            {/* Link to Dedicated Login Page */}
            <Link
              href="/login"
              onClick={onClose}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs font-bold text-blue-800 bg-blue-50/70 hover:bg-blue-100 transition-colors border border-blue-200/60"
            >
              <div className="flex items-center gap-3">
                <Shield className="w-4 h-4 text-blue-600" />
                <span>Login Síndico / Anunciante / Storne</span>
              </div>
              <span className="text-[9px] bg-blue-600 text-white font-extrabold px-1.5 py-0.5 rounded-md">
                Acesso
              </span>
            </Link>

            {(userSession?.role === 'anunciante' || userSession?.role === 'storne_master') && (
              <Link
                href="/anunciante"
                onClick={onClose}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs font-bold text-emerald-800 bg-emerald-50/70 hover:bg-emerald-100 transition-colors border border-emerald-200/60"
              >
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-4 h-4 text-emerald-600" />
                  <span>Estatísticas do Anunciante</span>
                </div>
                <span className="text-[9px] bg-emerald-600 text-white font-extrabold px-1.5 py-0.5 rounded-md">
                  Métricas
                </span>
              </Link>
            )}

            <button
              onClick={() => {
                onClose();
                onOpenTenantSelector();
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Building2 className="w-4 h-4 text-slate-500" />
              <span>Trocar Condomínio (White-Label)</span>
            </button>
          </nav>
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 text-center">
          <p className="text-[10px] font-bold text-slate-600">
            Storne Condomínios ®
          </p>
          <p className="text-[9px] text-slate-400 mt-0.5">
            www.storne.com.br
          </p>
        </div>
      </div>
    </div>
  );
};
