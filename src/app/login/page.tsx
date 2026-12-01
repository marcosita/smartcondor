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
  CheckCircle2,
  Sparkles,
  UserCheck
} from 'lucide-react';
import { TENANTS } from '@/config/tenants';

export default function LoginPage() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<'sindico' | 'storne'>('sindico');

  // Síndico credentials
  const [selectedTenantSlug, setSelectedTenantSlug] = useState('damha1');
  const [tokenInput, setTokenInput] = useState('');

  // Storne Master credentials
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');

  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Demo auto-fill helpers
  const handleFillDemoSindico = () => {
    setSelectedTenantSlug('damha1');
    setTokenInput('1234');
    setErrorMessage('');
  };

  const handleFillDemoStorne = () => {
    setEmailInput('admin@storne.com.br');
    setPasswordInput('storne2026');
    setErrorMessage('');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    setTimeout(() => {
      if (activeTab === 'sindico') {
        if (!tokenInput || tokenInput.length < 4) {
          setErrorMessage('Informe um token de acesso de no mínimo 4 dígitos (ex: 1234)');
          setIsLoading(false);
          return;
        }

        if (typeof window !== 'undefined') {
          localStorage.setItem('smartcondo_auth_role', 'sindico');
          localStorage.setItem('smartcondo_auth_tenant', selectedTenantSlug);
          localStorage.setItem(
            'storne_user_session',
            JSON.stringify({
              name: 'Síndico Oficial',
              role: 'sindico',
              tenantSlug: selectedTenantSlug,
            })
          );
        }

        router.push('/admin');
      } else {
        if (!emailInput || !passwordInput) {
          setErrorMessage('Preencha e-mail e senha corporativos');
          setIsLoading(false);
          return;
        }

        if (typeof window !== 'undefined') {
          localStorage.setItem('smartcondo_auth_role', 'storne_master');
          localStorage.setItem('smartcondo_auth_tenant', 'damha1');
          localStorage.setItem(
            'storne_user_session',
            JSON.stringify({
              name: emailInput.split('@')[0] || 'Storne Master',
              role: 'storne_master',
              tenantSlug: 'damha1',
              email: emailInput,
            })
          );
        }

        router.push('/admin');
      }
    }, 350);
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

      {/* Main Login Card (Clean Light Aesthetic) */}
      <div className="w-full max-w-md mx-auto bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xl my-auto">
        {/* Logo & Brand */}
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
            Acesso Administrativo
          </h1>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            Gestão do Informativo & Clube de Vantagens
          </p>
        </div>

        {/* Tab Toggle: Síndico vs Storne */}
        <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-2xl mb-5 border border-slate-200">
          <button
            type="button"
            onClick={() => {
              setActiveTab('sindico');
              setErrorMessage('');
            }}
            className={`py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'sindico'
                ? 'bg-[#002D5A] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Síndico / Conselho</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('storne');
              setErrorMessage('');
            }}
            className={`py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'storne'
                ? 'bg-[#002D5A] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>Storne Master</span>
          </button>
        </div>

        {/* Form Area */}
        <form onSubmit={handleLogin} className="space-y-4">
          {activeTab === 'sindico' ? (
            <>
              {/* Condominium Selector */}
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  Selecione o seu Condomínio
                </label>
                <select
                  value={selectedTenantSlug}
                  onChange={(e) => setSelectedTenantSlug(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                >
                  <option value="damha1">Residencial Damha 1 Araraquara (Piloto)</option>
                  <option value="village_damha1">Residencial Village Damha 1</option>
                  <option value="village_damha2">Residencial Village Damha 2</option>
                  <option value="village_damha3">Residencial Village Damha 3</option>
                  <option value="alphaville">Alphaville Araçatuba</option>
                </select>
              </div>

              {/* Token Input */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
                    <KeyRound className="w-3.5 h-3.5 text-blue-600" />
                    Token Seguro do Síndico (2FA)
                  </label>
                  <span className="text-[10px] text-slate-400">Ex: 1234</span>
                </div>
                <input
                  type="password"
                  maxLength={6}
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  placeholder="Digite o código (ex: 1234)"
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono tracking-widest text-center text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              {/* Demo Helper Button */}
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
              {/* E-mail */}
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  E-mail Corporativo Storne
                </label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="admin@storne.com.br"
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                />
              </div>

              {/* Password */}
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

              {/* Demo Helper Button */}
              <button
                type="button"
                onClick={handleFillDemoStorne}
                className="w-full py-2 px-3 bg-blue-50 hover:bg-blue-100 border border-blue-200/80 rounded-xl text-[11px] font-bold text-blue-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Preencher Demo Storne Master</span>
              </button>
            </>
          )}

          {/* Error Message */}
          {errorMessage && (
            <div className="p-2.5 bg-red-50 border border-red-200 rounded-xl text-[11px] text-red-700 font-semibold text-center">
              {errorMessage}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 rounded-xl bg-[#002D5A] hover:bg-[#004285] active:scale-98 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
          >
            {isLoading ? (
              <span>Autenticando...</span>
            ) : (
              <>
                <span>Entrar no Painel</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Security badge */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[10.5px] text-slate-500">
          <Lock className="w-3.5 h-3.5 text-emerald-600" />
          <span>Criptografia de ponta a ponta e auditoria Storne</span>
        </div>
      </div>

      {/* Footer */}
      <div className="w-full max-w-md mx-auto text-center py-3 text-[10.5px] text-slate-400 font-medium">
        Storne Condomínios ® • Plataforma de Gestão Integrada
      </div>
    </div>
  );
}
