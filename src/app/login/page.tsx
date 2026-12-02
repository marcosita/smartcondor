'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  Lock,
  Building2,
  KeyRound,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Megaphone,
} from 'lucide-react';
import { TENANTS } from '@/config/tenants';
import { useTenant } from '@/components/common/ThemeProvider';

export default function LoginPage() {
  const router = useRouter();
  const { refreshBootstrap } = useTenant();

  const [activeTab, setActiveTab] = useState<'sindico' | 'anunciante' | 'storne'>('sindico');

  // Síndico credentials
  const [selectedTenantSlug, setSelectedTenantSlug] = useState('damha1');
  const [tokenInput, setTokenInput] = useState('');

  // E-mail + Password credentials (Anunciante & Storne Master)
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');

  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFillDemoSindico = () => {
    setSelectedTenantSlug('damha1');
    setTokenInput('1234');
    setErrorMessage('');
  };

  const handleFillDemoAnunciante = () => {
    setEmailInput('anunciante@bzseguros.com.br');
    setPasswordInput('storne2026');
    setErrorMessage('');
  };

  const handleFillDemoStorne = () => {
    setEmailInput('admin@storne.com.br');
    setPasswordInput('storne2026');
    setErrorMessage('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    try {
      const payload =
        activeTab === 'sindico'
          ? { mode: 'sindico', tenantSlug: selectedTenantSlug, token: tokenInput }
          : { mode: activeTab, email: emailInput, password: passwordInput };

      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.error || 'Falha ao autenticar.');
        setIsLoading(false);
        return;
      }

      await refreshBootstrap();

      if (activeTab === 'anunciante') {
        router.push('/anunciante');
      } else {
        router.push('/admin');
      }
    } catch {
      setErrorMessage('Erro de conexão com o servidor.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col justify-between p-4 sm:p-6 font-sans">
      {/* Top Navigation */}
      <div className="w-full max-w-md mx-auto flex items-center justify-between py-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-blue-700 transition-colors bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-2xs"
        >
          <ArrowLeft className="w-4 h-4 text-slate-500" />
          <span>Voltar ao Portal do Morador</span>
        </Link>

        <span className="text-[10px] bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-full font-bold">
          Ambiente Seguro
        </span>
      </div>

      {/* Main Login Card */}
      <div className="w-full max-w-md mx-auto bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xl my-auto">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center p-2 mb-2">
            <Image
              src="/images/brand/storne-logo-cropped.png"
              alt="Storne Compliance"
              width={120}
              height={50}
              className="object-contain h-9 w-auto"
              priority
            />
          </div>
          <h1 className="text-lg font-black tracking-tight text-[#002D5A] uppercase">
            Acesso à Plataforma
          </h1>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            Síndico, Anunciante ou Administração Storne
          </p>
        </div>

        {/* Tab Toggle: Síndico vs Anunciante vs Storne */}
        <div className="grid grid-cols-3 p-1 bg-slate-100 rounded-2xl mb-5 border border-slate-200 gap-1">
          <button
            type="button"
            onClick={() => {
              setActiveTab('sindico');
              setErrorMessage('');
            }}
            className={`py-2 px-2 rounded-xl text-[11px] font-black transition-all flex items-center justify-center gap-1 cursor-pointer ${
              activeTab === 'sindico'
                ? 'bg-[#002D5A] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Síndico</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('anunciante');
              setErrorMessage('');
            }}
            className={`py-2 px-2 rounded-xl text-[11px] font-black transition-all flex items-center justify-center gap-1 cursor-pointer ${
              activeTab === 'anunciante'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Megaphone className="w-3.5 h-3.5" />
            <span>Anunciante</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('storne');
              setErrorMessage('');
            }}
            className={`py-2 px-2 rounded-xl text-[11px] font-black transition-all flex items-center justify-center gap-1 cursor-pointer ${
              activeTab === 'storne'
                ? 'bg-[#002D5A] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>Storne</span>
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {activeTab === 'sindico' ? (
            <>
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  Selecione o seu Condomínio
                </label>
                <select
                  value={selectedTenantSlug}
                  onChange={(e) => setSelectedTenantSlug(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                >
                  {Object.values(TENANTS).map((t) => (
                    <option key={t.id} value={t.slug}>
                      {t.name} ({t.city})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
                    <KeyRound className="w-3.5 h-3.5 text-blue-600" />
                    Token Seguro do Síndico
                  </label>
                  <span className="text-[10px] text-slate-400">Ex: 1234</span>
                </div>
                <input
                  type="password"
                  maxLength={8}
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  placeholder="Digite o código (ex: 1234)"
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono tracking-widest text-center text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <button
                type="button"
                onClick={handleFillDemoSindico}
                className="w-full py-2 px-3 bg-blue-50 hover:bg-blue-100 border border-blue-200/80 rounded-xl text-[11px] font-bold text-blue-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Preencher Demo Síndico Damha 1</span>
              </button>
            </>
          ) : (
            <>
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  {activeTab === 'anunciante' ? 'E-mail do Anunciante' : 'E-mail Corporativo Storne'}
                </label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder={
                    activeTab === 'anunciante'
                      ? 'anunciante@bzseguros.com.br'
                      : 'admin@storne.com.br'
                  }
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  Senha de Acesso
                </label>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              <button
                type="button"
                onClick={
                  activeTab === 'anunciante' ? handleFillDemoAnunciante : handleFillDemoStorne
                }
                className="w-full py-2 px-3 bg-blue-50 hover:bg-blue-100 border border-blue-200/80 rounded-xl text-[11px] font-bold text-blue-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>
                  {activeTab === 'anunciante'
                    ? 'Preencher Demo Anunciante (BZ Seguros)'
                    : 'Preencher Demo Storne Master'}
                </span>
              </button>
            </>
          )}

          {errorMessage && (
            <div className="p-2.5 bg-red-50 border border-red-200 rounded-xl text-[11px] text-red-700 font-semibold text-center">
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 rounded-xl bg-[#002D5A] hover:bg-[#004285] active:scale-98 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
          >
            {isLoading ? (
              <span>Autenticando...</span>
            ) : (
              <>
                <span>
                  {activeTab === 'anunciante' ? 'Ver Minhas Estatísticas' : 'Entrar no Painel'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[10.5px] text-slate-500">
          <Lock className="w-3.5 h-3.5 text-emerald-600" />
          <span>Sessão protegida com cookie HttpOnly e criptografia</span>
        </div>
      </div>

      <div className="w-full max-w-md mx-auto text-center py-3 text-[10.5px] text-slate-400 font-medium">
        Storne Condomínios ® • Plataforma de Gestão Integrada
      </div>
    </div>
  );
}
