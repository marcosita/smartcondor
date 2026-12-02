'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTenant } from '@/components/common/ThemeProvider';
import { MetricsDashboardView } from '@/components/metrics/MetricsDashboardView';
import {
  ArrowLeft,
  Printer,
  LogOut,
  ShieldCheck,
  BarChart3,
  KeyRound,
} from 'lucide-react';

export default function AnunciantePortalPage() {
  const router = useRouter();
  const { userSession, availableTenants, logout } = useTenant();

  const isAuthorized =
    userSession &&
    (userSession.role === 'anunciante' ||
      userSession.role === 'storne_master' ||
      userSession.role === 'sindico');

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans print:bg-white">
      {/* Header */}
      <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs print:static print:shadow-none">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/brand/storne-logo-cropped.png"
                alt="Storne"
                width={80}
                height={32}
                className="object-contain h-7 w-auto"
                priority
              />
            </Link>
            <div className="border-l border-slate-200 pl-3">
              <h1 className="font-black text-sm uppercase tracking-tight text-[#002D5A] flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4 text-emerald-600" />
                <span>Relatório de Métricas & Desempenho</span>
              </h1>
              <p className="text-[11px] text-slate-500 font-semibold">
                {userSession
                  ? `${userSession.name} • Telemetria First-Party Storne`
                  : 'Portal do Anunciante Storne'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 print:hidden">
            {isAuthorized && (
              <button
                type="button"
                onClick={() => window.print()}
                className="py-2 px-3.5 rounded-xl bg-[#002D5A] hover:bg-[#004285] text-white text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Printer className="w-4 h-4" />
                <span>Imprimir / PDF</span>
              </button>
            )}

            <Link
              href="/"
              className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Portal</span>
            </Link>

            {userSession && (
              <button
                type="button"
                onClick={handleLogout}
                className="p-2 rounded-xl bg-slate-100 hover:bg-red-50 text-slate-500 hover:text-red-600 cursor-pointer"
                title="Sair"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto w-full p-4 sm:p-6 flex-1 space-y-4">
        {!isAuthorized ? (
          <div className="max-w-md mx-auto bg-white rounded-3xl border border-slate-200 p-6 text-center shadow-sm space-y-4 mt-8">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#002D5A] flex items-center justify-center mx-auto">
              <KeyRound className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-black text-base text-[#002D5A]">
                Acesso Restrito ao Anunciante / Gestão
              </h2>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Entre com seu login de anunciante (ex.: <code>anunciante@bzseguros.com.br</code>) ou perfil administrativo para visualizar as estatísticas detalhadas de acessos e cliques.
              </p>
            </div>
            <Link
              href="/login"
              className="w-full py-3 px-4 rounded-xl bg-[#002D5A] hover:bg-[#004285] text-white font-black text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Ir para Login</span>
            </Link>
          </div>
        ) : (
          <>
            {/* Printable Report Header Note */}
            <div className="hidden print:block pb-3 border-b border-slate-300">
              <p className="text-xs font-bold text-slate-700">
                Relatório Oficial de Veiculação — Storne Condomínios (storne.com.br) • Gerado em{' '}
                {new Date().toLocaleDateString('pt-BR')}
              </p>
            </div>

            <MetricsDashboardView
              availableTenants={availableTenants}
              allowTenantFilter={userSession.role === 'storne_master'}
            />
          </>
        )}
      </main>
    </div>
  );
}

