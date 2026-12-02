'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, LogOut, Menu, User, X } from 'lucide-react';

export interface AppShellNavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: string | number;
}

export function AppShell({
  navItems,
  activeNavId,
  onSelectNav,
  profileLabel,
  profileSublabel,
  topBarLeft,
  topBarRight,
  onLogout,
  children,
}: {
  navItems: AppShellNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  profileLabel: string;
  profileSublabel?: string;
  topBarLeft?: React.ReactNode;
  topBarRight?: React.ReactNode;
  onLogout?: () => void;
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#082342] text-slate-200 select-none">
      {/* Brand */}
      <div className="px-5 py-5 flex items-center justify-between border-b border-white/10">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/images/brand/storne-logo-cropped.png"
            alt="Storne"
            width={112}
            height={36}
            className="h-8 w-auto object-contain brightness-0 invert"
            priority
          />
        </Link>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Fechar menu"
          className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav aria-label="Navegação principal" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = item.id === activeNavId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectNav(item.id);
                setMobileMenuOpen(false);
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`relative w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#12365d] text-white'
                  : 'text-slate-300 hover:bg-white/8 hover:text-white'
              }`}
            >
              {isActive && (
                <span
                  className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#108a4e]"
                  aria-hidden="true"
                />
              )}
              <span className="flex items-center gap-3 min-w-0">
                <span className={isActive ? 'text-emerald-400' : 'text-slate-400'}>
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge !== undefined && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-white/10 space-y-2.5">
        <Link
          href="/"
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-white/20 hover:bg-white/10 text-xs font-bold text-white transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Portal do morador</span>
        </Link>

        <div className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-xl bg-white/5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#108a4e] text-white flex items-center justify-center shrink-0">
              <User className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">{profileLabel}</p>
              {profileSublabel && (
                <p className="text-[11px] text-slate-400 truncate">{profileSublabel}</p>
              )}
            </div>
          </div>
          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              title="Sair"
              aria-label="Sair da conta"
              className="p-1.5 rounded-lg text-slate-300 hover:text-red-300 hover:bg-white/10 cursor-pointer shrink-0"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f7fa] text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen print:hidden">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full z-10 shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between gap-3 print:hidden">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menu lateral"
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="min-w-0">{topBarLeft}</div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">{topBarRight}</div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

