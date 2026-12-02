'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  Calendar,
  Clock,
  FileText,
  Home,
  LogIn,
  Megaphone,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import { useTenant } from '@/components/common/ThemeProvider';
import { Header } from '@/components/navigation/Header';
import { WeatherExchangeWidget } from '@/components/widgets/WeatherExchangeWidget';
import { CondoCalendar } from '@/components/condo/CondoCalendar';
import { ArquivosSection } from '@/components/condo/ArquivosSection';
import { BeforeAfterSection } from '@/components/condo/BeforeAfterSection';
import { ClubSection } from '@/components/club/ClubSection';
import { RotativeBanner } from '@/components/common/RotativeBanner';
import { BottomNav, MoradorTab } from '@/components/common/BottomNav';
import { EmergencyModal } from '@/components/modals/EmergencyModal';
import { AdvertiseModal } from '@/components/modals/AdvertiseModal';
import { ExpedienteModal } from '@/components/modals/ExpedienteModal';
import { PresentationModal } from '@/components/modals/PresentationModal';
import { BoardModal } from '@/components/modals/BoardModal';
import { PWAInstallPrompt } from '@/components/common/PWAInstallPrompt';
import { TenantSelectorModal } from '@/components/navigation/TenantSelectorModal';
import { HamburgerDrawer } from '@/components/navigation/HamburgerDrawer';
import { AdminDrawer } from '@/components/admin/AdminDrawer';
import { EventFormModal } from '@/components/admin/EventFormModal';
import { BeforeAfterFormModal } from '@/components/admin/BeforeAfterFormModal';
import { EventDetailModal } from '@/components/condo/EventDetailModal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { MOCK_BOARD } from '@/data/mockData';
import { BeforeAfterItem, CalendarEvent } from '@/types/tenant';

export default function HomePage() {
  const {
    isPresentationVisible,
    partners,
    tenant,
    events,
    saveEvent,
    beforeAfterItems,
    saveBeforeAfter,
    userSession,
    logout,
  } = useTenant();

  const [activeTab, setActiveTab] = useState<MoradorTab>('inicio');
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

  // Modals & Drawers State
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false);
  const [isBoardModalOpen, setIsBoardModalOpen] = useState(false);
  const [isExpedienteOpen, setIsExpedienteOpen] = useState(false);
  const [isPresentationOpen, setIsPresentationOpen] = useState(false);
  const [isInstallPWAOpen, setIsInstallPWAOpen] = useState(false);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [isAdvertiseOpen, setIsAdvertiseOpen] = useState(false);
  const [isTenantSelectorOpen, setIsTenantSelectorOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAddEventOpen, setIsAddEventOpen] = useState(false);
  const [isAddBeforeAfterOpen, setIsAddBeforeAfterOpen] = useState(false);

  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const upcomingEvents = useMemo(
    () =>
      [...events]
        .filter((e) => e.date >= todayIso)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 3),
    [events, todayIso]
  );

  const handleAddEvent = (newEvent: CalendarEvent) => saveEvent(newEvent);
  const handleAddBeforeAfter = (newItem: BeforeAfterItem) => saveBeforeAfter(newItem);

  return (
    <div className="min-h-screen bg-[#f4f7fa] text-slate-900 pb-24 md:pb-10 flex flex-col">
      {/* Top Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto">
          <Header
            onOpenMenu={() => setIsHamburgerOpen(true)}
            activeTab={activeTab === 'vantagens' ? 'clube_vantagens' : 'condominio'}
          />
          {/* Desktop Navigation Bar */}
          <nav
            aria-label="Navegação do portal"
            className="hidden md:flex items-center gap-2 px-4 pb-2.5"
          >
            {(
              [
                { id: 'inicio', label: 'Início', icon: <Home className="w-4 h-4" /> },
                { id: 'agenda', label: 'Agenda e obras', icon: <Calendar className="w-4 h-4" /> },
                { id: 'vantagens', label: 'Clube de Vantagens', icon: <Sparkles className="w-4 h-4" /> },
                { id: 'perfil', label: 'Perfil', icon: <User className="w-4 h-4" /> },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#082342] text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Responsive Content */}
      <main className="max-w-5xl w-full mx-auto px-4 py-4 sm:py-6 flex-1 space-y-5">
        {activeTab === 'inicio' && (
          <>
            <WeatherExchangeWidget />

            {isPresentationVisible && (
              <button
                type="button"
                onClick={() => setIsPresentationOpen(true)}
                className="w-full py-2.5 px-4 bg-gradient-to-r from-[#082342] to-[#12365d] text-white rounded-2xl shadow-xs flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider block">
                      Apresentação para o Conselho
                    </span>
                    <span className="text-[11px] text-slate-200 block">
                      Slides de proposta, transparência e vantagens
                    </span>
                  </div>
                </div>
                <span className="text-[10px] font-bold bg-white/20 px-2.5 py-1 rounded-full uppercase">
                  Abrir
                </span>
              </button>
            )}

            {/* What's happening in my condo */}
            <section className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h1 className="text-base sm:text-lg font-extrabold text-slate-900">
                    O que está acontecendo em {tenant.name}?
                  </h1>
                  <p className="text-xs text-slate-500">
                    Próximos eventos, avisos e melhorias do residencial
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('agenda')}
                  className="text-xs font-bold text-[#108a4e] hover:underline cursor-pointer shrink-0"
                >
                  Ver agenda
                </button>
              </div>

              {upcomingEvents.length === 0 ? (
                <p className="text-[13px] text-slate-500 py-2">
                  Nenhum evento futuro programado no momento.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {upcomingEvents.map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => setSelectedEvent(ev)}
                      className="w-full text-left py-3 first:pt-1 last:pb-1 hover:bg-slate-50/70 transition-colors duration-200 ease-out cursor-pointer flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">
                          {ev.title}
                        </p>
                        <p className="text-[13px] text-slate-500 tabular-nums mt-0.5">
                          {ev.date.split('-').reverse().join('/')}
                          {ev.time ? ` • ${ev.time}` : ''}
                        </p>
                      </div>
                      <StatusBadge
                        variant={
                          ev.type === 'patrimonio'
                            ? 'patrimonio'
                            : ev.type === 'assembleia'
                            ? 'assembleia'
                            : 'evento'
                        }
                        label={
                          ev.type === 'patrimonio'
                            ? 'Obra / Patrimônio'
                            : ev.type === 'assembleia'
                            ? 'Assembleia'
                            : 'Evento'
                        }
                      />
                    </button>
                  ))}
                </div>
              )}
            </section>

            {/* Quick Shortcuts */}
            <section aria-label="Atalhos rápidos" className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                type="button"
                onClick={() => setIsEmergencyOpen(true)}
                className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-red-300 text-left flex items-center gap-3 cursor-pointer shadow-2xs"
              >
                <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                  <PhoneCall className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold text-slate-800">Emergência</span>
              </button>

              <button
                type="button"
                onClick={() => setIsExpedienteOpen(true)}
                className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 text-left flex items-center gap-3 cursor-pointer shadow-2xs"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#082342] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold text-slate-800">Expediente</span>
              </button>

              <button
                type="button"
                onClick={() => setIsBoardModalOpen(true)}
                className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 text-left flex items-center gap-3 cursor-pointer shadow-2xs"
              >
                <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold text-slate-800">Diretoria</span>
              </button>

              <button
                type="button"
                onClick={() => setIsAdvertiseOpen(true)}
                className="p-3.5 rounded-2xl bg-white border border-emerald-200 hover:border-emerald-400 text-left flex items-center gap-3 cursor-pointer shadow-2xs"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#108a4e] flex items-center justify-center shrink-0">
                  <Megaphone className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold text-emerald-900">Anuncie aqui</span>
              </button>
            </section>

            <RotativeBanner />
          </>
        )}

        {activeTab === 'agenda' && (
          <div className="space-y-5">
            <CondoCalendar events={events} />
            <BeforeAfterSection items={beforeAfterItems} />
            <ArquivosSection events={events} beforeAfterItems={beforeAfterItems} />
          </div>
        )}

        {activeTab === 'vantagens' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 bg-white rounded-2xl border border-slate-200 px-4 py-3">
              <div>
                <h1 className="text-base font-extrabold text-slate-900">
                  Clube de Vantagens
                </h1>
                <p className="text-xs text-slate-500">
                  Ofertas e benefícios exclusivos para moradores de {tenant.name}.
                </p>
              </div>
              <StatusBadge variant="patrocinado" label="Conteúdo patrocinado" />
            </div>
            <ClubSection
              partners={partners}
              tenantName={tenant.name}
              onOpenAdvertise={() => setIsAdvertiseOpen(true)}
            />
          </div>
        )}

        {activeTab === 'perfil' && (
          <section className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs max-w-xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#082342] text-white flex items-center justify-center">
                <Building2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-base font-extrabold text-slate-900">
                  {userSession ? userSession.name : 'Visitante do Portal'}
                </h1>
                <p className="text-xs text-slate-500">
                  Condomínio ativo: <strong>{tenant.name}</strong>
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
              <p className="font-bold text-slate-800 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Acesso público vs autenticado</span>
              </p>
              <p>
                Agenda, obras e Clube de Vantagens são públicos para moradores. Informações administrativas e painéis de gestão exigem sessão autenticada.
              </p>
              <p className="text-slate-500 italic">
                Favoritos e histórico de resgates serão disponibilizados em evolução futura.
              </p>
            </div>

            {userSession ? (
              <div className="flex flex-wrap gap-2">
                {(userSession.role === 'storne_master' || userSession.role === 'sindico') && (
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#082342] text-white text-xs font-bold"
                  >
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Abrir Painel Administrativo</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={logout}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Sair da conta
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#108a4e] hover:bg-[#0c713f] text-white text-xs font-bold"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>Entrar na minha conta</span>
              </Link>
            )}
          </section>
        )}
      </main>

      <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} />

      {/* Modals & Drawers */}
      {selectedEvent && (
        <EventDetailModal
          isOpen={!!selectedEvent}
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
      {isEmergencyOpen && (
        <EmergencyModal isOpen={isEmergencyOpen} onClose={() => setIsEmergencyOpen(false)} />
      )}
      {isAdvertiseOpen && (
        <AdvertiseModal isOpen={isAdvertiseOpen} onClose={() => setIsAdvertiseOpen(false)} />
      )}
      {isExpedienteOpen && (
        <ExpedienteModal isOpen={isExpedienteOpen} onClose={() => setIsExpedienteOpen(false)} />
      )}
      {isPresentationOpen && (
        <PresentationModal isOpen={isPresentationOpen} onClose={() => setIsPresentationOpen(false)} />
      )}
      {isBoardModalOpen && (
        <BoardModal
          isOpen={isBoardModalOpen}
          board={MOCK_BOARD}
          onClose={() => setIsBoardModalOpen(false)}
        />
      )}
      {isInstallPWAOpen && <PWAInstallPrompt />}
      {isTenantSelectorOpen && (
        <TenantSelectorModal
          isOpen={isTenantSelectorOpen}
          onClose={() => setIsTenantSelectorOpen(false)}
        />
      )}

      <HamburgerDrawer
        isOpen={isHamburgerOpen}
        onClose={() => setIsHamburgerOpen(false)}
        onOpenBoard={() => setIsBoardModalOpen(true)}
        onOpenExpediente={() => setIsExpedienteOpen(true)}
        onOpenPresentation={() => setIsPresentationOpen(true)}
        onOpenInstallPWA={() => setIsInstallPWAOpen(true)}
        onOpenEmergency={() => setIsEmergencyOpen(true)}
        onOpenTenantSelector={() => setIsTenantSelectorOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      <AdminDrawer
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onOpenAddEvent={() => setIsAddEventOpen(true)}
        onOpenAddBeforeAfter={() => setIsAddBeforeAfterOpen(true)}
      />

      {isAddEventOpen && (
        <EventFormModal
          isOpen={isAddEventOpen}
          onClose={() => setIsAddEventOpen(false)}
          onSaveEvent={handleAddEvent}
        />
      )}

      {isAddBeforeAfterOpen && (
        <BeforeAfterFormModal
          isOpen={isAddBeforeAfterOpen}
          onClose={() => setIsAddBeforeAfterOpen(false)}
          onSaveBeforeAfter={handleAddBeforeAfter}
        />
      )}
    </div>
  );
}
