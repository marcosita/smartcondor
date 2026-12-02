'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  BarChart3,
  Calendar,
  Home,
  ImagePlus,
  KeyRound,
  Layers,
  Megaphone,
  QrCode,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import { useTenant } from '@/components/common/ThemeProvider';
import { AppShell, AppShellNavItem } from '@/components/ui/AppShell';
import { CondoSelector } from '@/components/ui/CondoSelector';
import { PageHeader } from '@/components/ui/PageHeader';
import { EventFormModal } from '@/components/admin/EventFormModal';
import { BeforeAfterFormModal } from '@/components/admin/BeforeAfterFormModal';
import { PartnerFormModal } from '@/components/admin/PartnerFormModal';
import { MetricsDashboardView } from '@/components/metrics/MetricsDashboardView';
import { AgendaObrasModule } from '@/components/admin/modules/AgendaObrasModule';
import { AdminOverviewModule } from '@/components/admin/modules/AdminOverviewModule';
import { BeforeAfterModule } from '@/components/admin/modules/BeforeAfterModule';
import { AdvertisersBannersModule } from '@/components/admin/modules/AdvertisersBannersModule';
import { PlansModule } from '@/components/admin/modules/PlansModule';
import { SettingsModule } from '@/components/admin/modules/SettingsModule';
import {
  AdvantagePartner,
  BeforeAfterItem,
  CalendarEvent,
} from '@/types/tenant';

type AdminSection =
  | 'visao_geral'
  | 'agenda'
  | 'antes_depois'
  | 'anunciantes'
  | 'planos'
  | 'metricas'
  | 'config';

export default function AdminPage() {
  const router = useRouter();
  const {
    tenant,
    setTenantSlug,
    availableTenants,
    isPresentationVisible,
    setTenantPresentationVisible,
    adPricing,
    updateAdPricing,
    adOccurrences,
    updateAdOccurrenceStatus,
    events,
    saveEvent,
    deleteEvent,
    beforeAfterItems,
    saveBeforeAfter,
    deleteBeforeAfter,
    partners,
    savePartner,
    deletePartner,
    userSession,
    logout,
  } = useTenant();

  const isMaster = userSession?.role === 'storne_master';
  const isSindico = userSession?.role === 'sindico';
  const isAuthorized = isMaster || isSindico;

  const [activeSection, setActiveSection] = useState<AdminSection>('agenda');

  // Modals state
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);

  const [isBeforeAfterModalOpen, setIsBeforeAfterModalOpen] = useState(false);
  const [editingBeforeAfter, setEditingBeforeAfter] = useState<BeforeAfterItem | null>(null);

  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<AdvantagePartner | null>(null);

  // Enforce condo scoping for Síndico
  useEffect(() => {
    if (isSindico && userSession?.tenantSlug) {
      setTenantSlug(userSession.tenantSlug);
    }
  }, [isSindico, userSession?.tenantSlug, setTenantSlug]);

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  const navItems: AppShellNavItem[] = useMemo(() => {
    const pendingCount = adOccurrences.filter((o) => o.status === 'aguardando_aprovacao').length;

    if (isMaster) {
      return [
        { id: 'visao_geral', label: 'Visão geral', icon: <Home className="w-4 h-4" /> },
        { id: 'agenda', label: 'Agenda e obras', icon: <Calendar className="w-4 h-4" /> },
        { id: 'antes_depois', label: 'Antes e depois', icon: <ImagePlus className="w-4 h-4" /> },
        {
          id: 'anunciantes',
          label: 'Anunciantes e banners',
          icon: <Megaphone className="w-4 h-4" />,
          badge: pendingCount > 0 ? pendingCount : undefined,
        },
        { id: 'planos', label: 'Planos', icon: <Layers className="w-4 h-4" /> },
        { id: 'metricas', label: 'Métricas e auditoria', icon: <BarChart3 className="w-4 h-4" /> },
        { id: 'config', label: 'Configurações', icon: <Sliders className="w-4 h-4" /> },
      ];
    }

    return [
      { id: 'visao_geral', label: 'Visão geral', icon: <Home className="w-4 h-4" /> },
      { id: 'agenda', label: 'Agenda e obras', icon: <Calendar className="w-4 h-4" /> },
      { id: 'antes_depois', label: 'Antes e depois', icon: <ImagePlus className="w-4 h-4" /> },
      { id: 'metricas', label: 'Indicadores', icon: <BarChart3 className="w-4 h-4" /> },
    ];
  }, [isMaster, adOccurrences]);

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-[#f4f7fa] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 p-6 text-center shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#082342] flex items-center justify-center mx-auto">
            <KeyRound className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg text-slate-900">
              Acesso Restrito à Gestão
            </h1>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Entre com uma conta de <strong>Storne Master</strong> ou <strong>Síndico</strong> para acessar o painel administrativo.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <Link
              href="/login"
              className="w-full py-3 px-4 rounded-xl bg-[#082342] hover:bg-[#12365d] text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Ir para Login</span>
            </Link>
            <Link
              href="/"
              className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs inline-flex items-center justify-center"
            >
              Voltar ao Portal do Morador
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <AppShell
        navItems={navItems}
        activeNavId={activeSection}
        onSelectNav={(id) => setActiveSection(id as AdminSection)}
        profileLabel={userSession?.name || (isMaster ? 'Storne Master' : 'Síndico')}
        profileSublabel={isMaster ? 'Rede Storne' : tenant.name}
        onLogout={handleLogout}
        topBarLeft={
          <CondoSelector
            tenants={availableTenants}
            selectedSlug={tenant.slug}
            onChange={setTenantSlug}
            canSwitch={isMaster}
          />
        }
        topBarRight={
          <Link
            href="/divulgacao"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100 text-[#108a4e] text-xs font-bold transition-colors"
          >
            <QrCode className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Kit divulgação</span>
          </Link>
        }
      >
        {activeSection === 'visao_geral' && (
          <AdminOverviewModule
            role={isMaster ? 'storne_master' : 'sindico'}
            tenantName={tenant.name}
            events={events}
            beforeAfterItems={beforeAfterItems}
            partners={partners}
            adOccurrences={adOccurrences}
            onNavigate={(tab) => setActiveSection(tab as AdminSection)}
          />
        )}

        {activeSection === 'agenda' && (
          <AgendaObrasModule
            events={events}
            tenantName={tenant.name}
            onNewEvent={() => {
              setEditingEvent(null);
              setIsEventModalOpen(true);
            }}
            onEditEvent={(ev) => {
              setEditingEvent(ev);
              setIsEventModalOpen(true);
            }}
            onDeleteEvent={deleteEvent}
          />
        )}

        {activeSection === 'antes_depois' && (
          <BeforeAfterModule
            items={beforeAfterItems}
            tenantName={tenant.name}
            onNew={() => {
              setEditingBeforeAfter(null);
              setIsBeforeAfterModalOpen(true);
            }}
            onEdit={(item) => {
              setEditingBeforeAfter(item);
              setIsBeforeAfterModalOpen(true);
            }}
            onDelete={deleteBeforeAfter}
          />
        )}

        {activeSection === 'anunciantes' && isMaster && (
          <AdvertisersBannersModule
            partners={partners}
            adOccurrences={adOccurrences}
            tenantName={tenant.name}
            onNewPartner={() => {
              setEditingPartner(null);
              setIsPartnerModalOpen(true);
            }}
            onEditPartner={(p) => {
              setEditingPartner(p);
              setIsPartnerModalOpen(true);
            }}
            onDeletePartner={deletePartner}
            onUpdateOccurrenceStatus={updateAdOccurrenceStatus}
          />
        )}

        {activeSection === 'planos' && isMaster && (
          <PlansModule adPricing={adPricing} onUpdatePricing={updateAdPricing} />
        )}

        {activeSection === 'metricas' && (
          <div className="space-y-5">
            <PageHeader
              title={isMaster ? 'Métricas e auditoria' : 'Indicadores do condomínio'}
              subtitle={
                isMaster
                  ? 'Telemetria first-party de impressões, cliques e desempenho por canal.'
                  : `Resultados agregados do Clube de Vantagens em ${tenant.name}.`
              }
            />
            <MetricsDashboardView
              availableTenants={availableTenants}
              allowTenantFilter={isMaster}
            />
          </div>
        )}

        {activeSection === 'config' && isMaster && (
          <SettingsModule
            tenant={tenant}
            isPresentationVisible={isPresentationVisible}
            onTogglePresentation={setTenantPresentationVisible}
          />
        )}
      </AppShell>

      {isEventModalOpen && (
        <EventFormModal
          isOpen={isEventModalOpen}
          eventToEdit={editingEvent}
          onClose={() => {
            setIsEventModalOpen(false);
            setEditingEvent(null);
          }}
          onSaveEvent={saveEvent}
        />
      )}

      {isBeforeAfterModalOpen && (
        <BeforeAfterFormModal
          isOpen={isBeforeAfterModalOpen}
          itemToEdit={editingBeforeAfter}
          onClose={() => {
            setIsBeforeAfterModalOpen(false);
            setEditingBeforeAfter(null);
          }}
          onSaveBeforeAfter={saveBeforeAfter}
        />
      )}

      {isPartnerModalOpen && (
        <PartnerFormModal
          isOpen={isPartnerModalOpen}
          partnerToEdit={editingPartner}
          onClose={() => {
            setIsPartnerModalOpen(false);
            setEditingPartner(null);
          }}
          onSavePartner={savePartner}
        />
      )}
    </>
  );
}
