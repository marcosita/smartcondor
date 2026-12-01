'use client';

import React, { useState } from 'react';
import { useTenant } from '@/components/common/ThemeProvider';
import { Header } from '@/components/navigation/Header';
import { TabNavigation, MainTabType } from '@/components/navigation/TabNavigation';
import { WeatherExchangeWidget } from '@/components/widgets/WeatherExchangeWidget';
import { CondoCalendar } from '@/components/condo/CondoCalendar';
import { ArquivosSection } from '@/components/condo/ArquivosSection';
import { ClubSection } from '@/components/club/ClubSection';
import { RotativeBanner } from '@/components/common/RotativeBanner';
import { BoardSection } from '@/components/condo/BoardSection';
import { BottomNav } from '@/components/common/BottomNav';
import { EmergencyModal } from '@/components/modals/EmergencyModal';
import { AdvertiseModal } from '@/components/modals/AdvertiseModal';
import { ExpedienteModal } from '@/components/modals/ExpedienteModal';
import { PresentationModal } from '@/components/modals/PresentationModal';
import { PWAInstallPrompt } from '@/components/common/PWAInstallPrompt';
import { TenantSelectorModal } from '@/components/navigation/TenantSelectorModal';
import { HamburgerDrawer } from '@/components/navigation/HamburgerDrawer';
import { AdminDrawer } from '@/components/admin/AdminDrawer';
import { EventFormModal } from '@/components/admin/EventFormModal';
import { BeforeAfterFormModal } from '@/components/admin/BeforeAfterFormModal';
import { ThemeCustomizerModal } from '@/components/theme/ThemeCustomizerModal';

import {
  MOCK_EVENTS,
  MOCK_BEFORE_AFTER,
  MOCK_PARTNERS,
  MOCK_BOARD,
} from '@/data/mockData';
import { CalendarEvent, BeforeAfterItem } from '@/types/tenant';
import { Sparkles } from 'lucide-react';

export default function HomePage() {
  const { tenant } = useTenant();

  // Tab State: Informativo Interno vs Clube de Vantagens
  const [activeTab, setActiveTab] = useState<MainTabType>('condominio');

  // Dynamic Data State
  const [events, setEvents] = useState<CalendarEvent[]>(MOCK_EVENTS);
  const [beforeAfterItems, setBeforeAfterItems] = useState<BeforeAfterItem[]>(MOCK_BEFORE_AFTER);

  // Modals & Drawers State
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false);
  const [isExpedienteOpen, setIsExpedienteOpen] = useState(false);
  const [isPresentationOpen, setIsPresentationOpen] = useState(false);
  const [isInstallPWAOpen, setIsInstallPWAOpen] = useState(false);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [isAdvertiseOpen, setIsAdvertiseOpen] = useState(false);
  const [isTenantSelectorOpen, setIsTenantSelectorOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAddEventOpen, setIsAddEventOpen] = useState(false);
  const [isAddBeforeAfterOpen, setIsAddBeforeAfterOpen] = useState(false);
  const [isThemeCustomizerOpen, setIsThemeCustomizerOpen] = useState(false);

  // Handlers for adding items via Síndico panel
  const handleAddEvent = (newEvent: CalendarEvent) => {
    setEvents((prev) => [newEvent, ...prev]);
  };

  const handleAddBeforeAfter = (newItem: BeforeAfterItem) => {
    setBeforeAfterItems((prev) => [newItem, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-200/70 pb-24 md:py-8 flex flex-col items-center justify-start font-sans">
      {/* Mobile-first frame on desktop */}
      <main className="w-full max-w-md bg-white min-h-screen md:min-h-[844px] md:rounded-[44px] shadow-2xl md:border-[10px] md:border-slate-800/90 relative overflow-hidden flex flex-col justify-between">
        {/* Mobile Status Bar Simulation (visible on desktop) */}
        <div className="hidden md:flex items-center justify-between px-6 pt-3 pb-1 text-[11px] font-bold text-slate-800 select-none">
          <span>9:41</span>
          <div className="w-24 h-4 bg-slate-900 rounded-full mx-auto" />
          <div className="flex items-center gap-1.5">
            <span className="text-[9px]">5G</span>
            <div className="w-4 h-2.5 border border-slate-700 rounded-xs p-0.5">
              <div className="w-full h-full bg-slate-800 rounded-2xs" />
            </div>
          </div>
        </div>

        {/* Top Header matching APP.pdf */}
        <Header
          onOpenMenu={() => setIsHamburgerOpen(true)}
          activeTab={activeTab}
        />

        {/* Main Content Area */}
        <div className="flex-1 px-4 py-3 overflow-y-auto">
          {/* Weather & Exchange Rates Live Widget (discreet) */}
          <WeatherExchangeWidget />

          {/* Quick Pitch Banner for Meeting Presentation */}
          <button
            onClick={() => setIsPresentationOpen(true)}
            className="w-full mb-3 py-2 px-3.5 bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 hover:from-blue-800 hover:to-indigo-800 text-white rounded-2xl shadow-xs flex items-center justify-between text-left transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-2">
              <span className="p-1 rounded-lg bg-white/20 text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider block leading-tight">
                  Apresentação para o Conselho
                </span>
                <span className="text-[9.5px] text-blue-100 block">
                  Slides de proposta, transparência e vantagens
                </span>
              </div>
            </div>
            <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded-full uppercase tracking-wider group-hover:bg-white group-hover:text-blue-900 transition-colors">
              Abrir
            </span>
          </button>

          {/* Main Segmented Switcher ("INFORMATIVO INTERNO" vs "CLUBE DE VANTAGENS") */}
          <TabNavigation activeTab={activeTab} onChangeTab={setActiveTab} />

          {/* TAB 1: INFORMATIVO INTERNO (Calendário, Banners Rotativos, Arquivos: Evento & Patrimônio) */}
          {activeTab === 'condominio' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              {/* Calendário Interativo Outubro 2026 com 🟢 EVENTO e 🔵 PATRIMÔNIO */}
              <CondoCalendar events={events} />

              {/* Banner Rotativo de Patrocinadores (BZ Seguros, etc.) */}
              <RotativeBanner onOpenAdvertise={() => setIsAdvertiseOpen(true)} />

              {/* Central de ARQUIVOS com [ EVENTO ] e [ PATRIMÔNIO ] */}
              <ArquivosSection 
                events={events}
                beforeAfterItems={beforeAfterItems}
              />

              {/* Rodapé Institucional & Conselho */}
              <BoardSection board={MOCK_BOARD} />
            </div>
          )}

          {/* TAB 2: CLUBE DE VANTAGENS ([ BENEFÍCIO ] e [ INDICAÇÃO ] + WhatsApp Anunciar) */}
          {activeTab === 'clube_vantagens' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              {/* Banner Rotativo de Patrocinadores */}
              <RotativeBanner onOpenAdvertise={() => setIsAdvertiseOpen(true)} />

              {/* Seção de Vantagens: Pastas Benefício e Indicação + Selo + Botão WhatsApp Anunciar */}
              <ClubSection
                partners={MOCK_PARTNERS}
                onOpenAdvertise={() => setIsAdvertiseOpen(true)}
              />

              {/* Rodapé Institucional & Conselho */}
              <BoardSection board={MOCK_BOARD} />
            </div>
          )}
        </div>

        {/* Bottom Navigation */}
        <BottomNav
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          onOpenAdvertise={() => setIsAdvertiseOpen(true)}
          onOpenAdmin={() => setIsAdminOpen(true)}
          onOpenThemeCustomizer={() => setIsThemeCustomizerOpen(true)}
        />
      </main>

      {/* Hamburger Lateral Drawer (Menu 3 traços) */}
      <HamburgerDrawer
        isOpen={isHamburgerOpen}
        onClose={() => setIsHamburgerOpen(false)}
        onOpenBoard={() => {
          // Scroll or focus board
          const el = document.getElementById('board-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenEmergency={() => setIsEmergencyOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenTenantSelector={() => setIsTenantSelectorOpen(true)}
        onOpenExpediente={() => setIsExpedienteOpen(true)}
        onOpenPresentation={() => setIsPresentationOpen(true)}
        onOpenInstallPWA={() => setIsInstallPWAOpen(true)}
      />

      {/* PWA Install Prompt Banner & Visual Instructional Modal */}
      <PWAInstallPrompt
        isOpenModal={isInstallPWAOpen}
        onCloseModal={() => setIsInstallPWAOpen(false)}
      />

      {/* Presentation / Pitch Modal */}
      <PresentationModal
        isOpen={isPresentationOpen}
        onClose={() => setIsPresentationOpen(false)}
      />

      {/* Expediente Institucional Modal */}
      <ExpedienteModal
        isOpen={isExpedienteOpen}
        onClose={() => setIsExpedienteOpen(false)}
      />

      {/* Global Interactive Modals */}
      <EmergencyModal
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
      />

      <AdvertiseModal
        isOpen={isAdvertiseOpen}
        onClose={() => setIsAdvertiseOpen(false)}
      />

      <TenantSelectorModal
        isOpen={isTenantSelectorOpen}
        onClose={() => setIsTenantSelectorOpen(false)}
      />

      <AdminDrawer
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onOpenAddEvent={() => setIsAddEventOpen(true)}
        onOpenAddBeforeAfter={() => setIsAddBeforeAfterOpen(true)}
      />

      <EventFormModal
        isOpen={isAddEventOpen}
        onClose={() => setIsAddEventOpen(false)}
        onAddEvent={handleAddEvent}
      />

      <BeforeAfterFormModal
        isOpen={isAddBeforeAfterOpen}
        onClose={() => setIsAddBeforeAfterOpen(false)}
        onAddBeforeAfter={handleAddBeforeAfter}
      />

      <ThemeCustomizerModal
        isOpen={isThemeCustomizerOpen}
        onClose={() => setIsThemeCustomizerOpen(false)}
      />
    </div>
  );
}
