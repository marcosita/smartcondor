'use client';

import React from 'react';
import { Calendar, Home, Sparkles, User } from 'lucide-react';

export type MoradorTab = 'inicio' | 'agenda' | 'vantagens' | 'perfil';

interface BottomNavProps {
  activeTab: MoradorTab;
  onChangeTab: (tab: MoradorTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onChangeTab,
}) => {
  const items: { id: MoradorTab; label: string; icon: React.ReactNode }[] = [
    { id: 'inicio', label: 'Início', icon: <Home className="w-5 h-5" aria-hidden="true" /> },
    { id: 'agenda', label: 'Agenda', icon: <Calendar className="w-5 h-5" aria-hidden="true" /> },
    { id: 'vantagens', label: 'Vantagens', icon: <Sparkles className="w-5 h-5" aria-hidden="true" /> },
    { id: 'perfil', label: 'Perfil', icon: <User className="w-5 h-5" aria-hidden="true" /> },
  ];

  return (
    <nav
      aria-label="Navegação do morador"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-lg border-t border-slate-200 shadow-lg py-1.5 px-2"
    >
      <div className="max-w-md mx-auto grid grid-cols-4 gap-1">
        {items.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl min-h-[48px] transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#108a4e] bg-emerald-50/70 font-extrabold'
                  : 'text-slate-500 hover:text-slate-800 font-semibold'
              }`}
            >
              {item.icon}
              <span className="text-[11px] tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
