'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTenant } from '../common/ThemeProvider';
import { Menu, User, LogOut, ShieldCheck, UserCheck, BarChart3 } from 'lucide-react';

interface HeaderProps {
  onOpenMenu: () => void;
  activeTab?: 'condominio' | 'clube_vantagens';
}

export const Header: React.FC<HeaderProps> = ({ onOpenMenu, activeTab = 'condominio' }) => {
  const { tenant, userSession, setUserSession, logout } = useTenant();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const renderCondoTitle = () => {
    switch (tenant.slug) {
      case 'damha1':
        return (
          <span>
            DAMHA <span className="text-[#00A3E0]">1</span>
          </span>
        );
      case 'village_damha1':
        return (
          <span>
            VILLAGE DAMHA <span className="text-[#00A3E0]">1</span>
          </span>
        );
      case 'village_damha2':
        return (
          <span>
            VILLAGE DAMHA <span className="text-[#00A3E0]">2</span>
          </span>
        );
      case 'village_damha3':
        return (
          <span>
            VILLAGE DAMHA <span className="text-[#00A3E0]">3</span>
          </span>
        );
      default:
        return <span>{tenant.name}</span>;
    }
  };

  const getInitials = () => {
    if (!userSession?.name) return 'U';
    const parts = userSession.name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return parts[0].slice(0, 2).toUpperCase();
  };

  const getRoleLabel = () => {
    if (!userSession) return '';
    switch (userSession.role) {
      case 'storne_master':
        return 'Storne Master';
      case 'sindico':
        return 'Síndico Oficial';
      case 'anunciante':
        return 'Anunciante';
      default:
        return 'Morador Identificado';
    }
  };

  const handleQuickDemoResident = async () => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'morador_demo', tenantSlug: tenant.slug }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.user) {
          setUserSession(data.user);
          setIsUserMenuOpen(false);
          return;
        }
      }
    } catch {}
    setUserSession({
      name: 'Marcos Lima',
      role: 'morador',
      tenantSlug: tenant.slug,
      unit: 'Alameda das Acácias, Lote 14',
      phone: '(16) 99777-1234',
      email: 'marcos@morador.com.br',
    });
    setIsUserMenuOpen(false);
  };

  return (
    <header className="w-full bg-white sticky top-0 z-30 shadow-xs border-b border-slate-100">
      <div className="max-w-md mx-auto px-4 py-2 flex items-center justify-between relative">
        {/* Left: Hamburger Menu + Storne Logo */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenMenu}
            className="p-1.5 -ml-1 text-slate-800 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            aria-label="Abrir menu de navegação"
          >
            <Menu className="w-6 h-6 stroke-[2.5]" />
          </button>

          <div className="flex items-center">
            <Image
              src="/images/brand/storne-logo-cropped.png"
              alt="Storne"
              width={54}
              height={32}
              className="object-contain h-7 w-auto"
              priority
            />
          </div>
        </div>

        {/* Center: White-Label Condominium Name */}
        <div className="flex-1 text-center px-1">
          <h1 className="text-base font-black uppercase tracking-tight text-[#002D5A] leading-tight">
            {renderCondoTitle()}
          </h1>
          <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest block -mt-0.5">
            {tenant.city}
          </span>
        </div>

        {/* Right: Dynamic Session Avatar */}
        <div className="flex items-center justify-end relative">
          <button
            type="button"
            onClick={() => setIsUserMenuOpen((prev) => !prev)}
            title={userSession ? `${userSession.name} (${getRoleLabel()})` : 'Identificar-se'}
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-xs transition-all cursor-pointer ${
              userSession
                ? 'bg-gradient-to-tr from-[#002D5A] to-[#0084D1] text-white'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200'
            }`}
            aria-label="Perfil do usuário"
          >
            {userSession ? (
              <span className="text-[11px] font-black">{getInitials()}</span>
            ) : (
              <User className="w-4 h-4" />
            )}
          </button>

          {isUserMenuOpen && (
            <div className="absolute right-0 top-10 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50 text-left animate-in fade-in duration-150">
              {userSession ? (
                <div className="space-y-2.5">
                  <div className="pb-2 border-b border-slate-100">
                    <p className="text-xs font-black text-slate-900 leading-tight">
                      {userSession.name}
                    </p>
                    <p className="text-[10px] font-bold text-[#0084D1] mt-0.5">
                      {getRoleLabel()}
                    </p>
                    {userSession.unit && (
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        {userSession.unit}
                      </p>
                    )}
                  </div>

                  {(userSession.role === 'sindico' || userSession.role === 'storne_master') && (
                    <Link
                      href="/admin"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="w-full py-1.5 px-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 text-[11px] font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Ir para Painel de Gestão</span>
                    </Link>
                  )}

                  {(userSession.role === 'anunciante' || userSession.role === 'storne_master') && (
                    <Link
                      href="/anunciante"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="w-full py-1.5 px-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[11px] font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <BarChart3 className="w-3.5 h-3.5" />
                      <span>Estatísticas de Anúncios</span>
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={async () => {
                      await logout();
                      setIsUserMenuOpen(false);
                    }}
                    className="w-full py-1.5 px-2.5 rounded-xl bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-700 text-[11px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sair da conta</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="pb-1.5 border-b border-slate-100">
                    <p className="text-[11px] font-black text-slate-900">
                      Identificação na Plataforma
                    </p>
                    <p className="text-[10px] text-slate-500">
                      Mostra quem acessou e preenche dados automaticamente.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleQuickDemoResident}
                    className="w-full py-2 px-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[11px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer border border-emerald-200"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Entrar como Morador (Demo)</span>
                  </button>

                  <Link
                    href="/login"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="w-full py-2 px-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 text-[11px] font-bold flex items-center gap-1.5 transition-colors border border-blue-200"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Login Síndico / Anunciante / Storne</span>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Sub-Header Banner */}
      <div className="w-full bg-[#002D5A] text-white py-1.5 px-4 text-center">
        <h2 className="text-[11px] font-black uppercase tracking-wider text-white">
          {activeTab === 'condominio' ? 'INFORMATIVO INTERNO DIGITAL' : 'CLUBE DE VANTAGENS'}
        </h2>
      </div>
    </header>
  );
};

