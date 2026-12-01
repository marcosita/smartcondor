'use client';

import React from 'react';
import Image from 'next/image';
import { useTenant } from '../common/ThemeProvider';
import { Menu } from 'lucide-react';

interface HeaderProps {
  onOpenMenu: () => void;
  activeTab?: 'condominio' | 'clube_vantagens';
}

export const Header: React.FC<HeaderProps> = ({ onOpenMenu, activeTab = 'condominio' }) => {
  const { tenant } = useTenant();

  // Helper to format condominium name cleanly matching the official branding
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

  return (
    <header className="w-full bg-white sticky top-0 z-30 shadow-xs border-b border-slate-100">
      {/* Top Navbar matching APP.pdf Mockup */}
      <div className="max-w-md mx-auto px-4 py-2 flex items-center justify-between">
        {/* Left: Hamburger Menu + Storne Logo */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenMenu}
            className="p-1.5 -ml-1 text-slate-800 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            aria-label="Abrir menu de navegação"
          >
            <Menu className="w-6 h-6 stroke-[2.5]" />
          </button>

          {/* Storne Logo */}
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

        {/* Right: Resident Profile Avatar */}
        <div className="flex items-center justify-end">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 p-0.5 shadow-xs flex items-center justify-center text-white">
            <span className="text-xs font-black">M</span>
          </div>
        </div>
      </div>

      {/* Sub-Header Banner matching Mockup: "INFORMATIVO INTERNO DIGITAL" */}
      <div className="w-full bg-[#002D5A] text-white py-1.5 px-4 text-center">
        <h2 className="text-[11px] font-black uppercase tracking-wider text-white">
          {activeTab === 'condominio' ? 'INFORMATIVO INTERNO DIGITAL' : 'CLUBE DE VANTAGENS'}
        </h2>
      </div>
    </header>
  );
};
