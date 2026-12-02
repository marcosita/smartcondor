'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  BarChart3,
  Building2,
  Calendar,
  Home,
  KeyRound,
  Mail,
  Megaphone,
  MessageCircle,
  Phone,
  Printer,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useTenant } from '@/components/common/ThemeProvider';
import { AppShell, AppShellNavItem } from '@/components/ui/AppShell';
import { PageHeader } from '@/components/ui/PageHeader';
import { KpiCard } from '@/components/ui/KpiCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { EmptyState } from '@/components/ui/StateFeedback';
import { MetricsDashboardView } from '@/components/metrics/MetricsDashboardView';
import { PartnerCard } from '@/components/club/PartnerCard';

type AnuncianteSection = 'visao_geral' | 'campanhas' | 'relatorios' | 'perfil';

export default function AnunciantePortalPage() {
  const router = useRouter();
  const {
    userSession,
    availableTenants,
    tenant,
    partners,
    banners,
    logout,
  } = useTenant();

  const [activeSection, setActiveSection] = useState<AnuncianteSection>('visao_geral');

  const isAuthorized =
    userSession &&
    (userSession.role === 'anunciante' ||
      userSession.role === 'storne_master' ||
      userSession.role === 'sindico');

  const myPartners = useMemo(() => {
    if (!userSession) return [];
    if (userSession.role === 'storne_master' || userSession.role === 'sindico') {
      return partners;
    }
    return partners.filter((p) => p.ownerUserId === userSession.id);
  }, [partners, userSession]);

  const myBanners = useMemo(() => {
    if (!userSession) return [];
    if (userSession.role === 'storne_master' || userSession.role === 'sindico') {
      return banners;
    }
    return banners.filter((b) => b.ownerUserId === userSession.id);
  }, [banners, userSession]);

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  const navItems: AppShellNavItem[] = [
    { id: 'visao_geral', label: 'Visão geral', icon: <Home className="w-4 h-4" /> },
    {
      id: 'campanhas',
      label: 'Minhas campanhas',
      icon: <Megaphone className="w-4 h-4" />,
      badge: myPartners.length + myBanners.length,
    },
    { id: 'relatorios', label: 'Relatórios', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'perfil', label: 'Perfil', icon: <User className="w-4 h-4" /> },
  ];

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-[#f4f7fa] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 p-6 text-center shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#082342] flex items-center justify-center mx-auto">
            <KeyRound className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg text-slate-900">
              Acesso Restrito ao Anunciante
            </h1>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Entre com seu login de anunciante (ex.: <code>anunciante@bzseguros.com.br</code>) para acompanhar suas campanhas e estatísticas.
            </p>
          </div>
          <Link
            href="/login"
            className="w-full py-3 px-4 rounded-xl bg-[#082342] hover:bg-[#12365d] text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Ir para Login</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <AppShell
      navItems={navItems}
      activeNavId={activeSection}
      onSelectNav={(id) => setActiveSection(id as AnuncianteSection)}
      profileLabel={userSession.name}
      profileSublabel="Portal do Anunciante"
      onLogout={handleLogout}
      topBarLeft={
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-[#082342]" aria-hidden="true" />
          <span className="text-xs font-bold text-slate-900">
            {tenant.name}
          </span>
        </div>
      }
      topBarRight={
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#082342] hover:bg-[#12365d] text-white text-xs font-bold cursor-pointer print:hidden"
        >
          <Printer className="w-4 h-4" aria-hidden="true" />
          <span>Imprimir / PDF</span>
        </button>
      }
    >
      {activeSection === 'visao_geral' && (
        <div className="space-y-5">
          <PageHeader
            title="Visão geral"
            subtitle={`Resumo das suas campanhas em ${tenant.name}.`}
            action={
              <button
                type="button"
                onClick={() => setActiveSection('relatorios')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#108a4e] hover:bg-[#0c713f] text-white text-sm font-bold cursor-pointer"
              >
                <BarChart3 className="w-4 h-4" aria-hidden="true" />
                <span>Ver relatórios</span>
              </button>
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <KpiCard
              label="Ofertas no Clube"
              value={myPartners.length}
              tone="success"
              icon={<Megaphone className="w-5 h-5" />}
            />
            <KpiCard
              label="Banners rotativos"
              value={myBanners.length}
              tone="info"
              icon={<Calendar className="w-5 h-5" />}
            />
            <KpiCard
              label="Condomínio ativo"
              value={tenant.name}
              icon={<Building2 className="w-5 h-5" />}
            />
          </div>

          <section className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-slate-900">
                Campanhas em veiculação
              </h2>
              <button
                type="button"
                onClick={() => setActiveSection('campanhas')}
                className="text-xs font-bold text-[#082342] hover:underline cursor-pointer"
              >
                Ver todas as peças
              </button>
            </div>
            {myPartners.length === 0 && myBanners.length === 0 ? (
              <EmptyState
                title="Nenhuma campanha vinculada"
                description="Quando sua campanha for publicada pela equipe Storne, ela aparecerá aqui com prévia e métricas."
              />
            ) : (
              <div className="divide-y divide-slate-100">
                {myPartners.map((p) => (
                  <div key={p.id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{p.name}</p>
                      <p className="text-xs text-slate-500">
                        {p.discountBadge || p.description} •{' '}
                        {p.validUntil
                          ? `Vigência até ${p.validUntil.split('-').reverse().join('/')}`
                          : 'Vigência contínua'}
                      </p>
                    </div>
                    <StatusBadge variant="ativo" label="Em veiculação" />
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {activeSection === 'campanhas' && (
        <div className="space-y-5">
          <PageHeader
            title="Minhas campanhas"
            subtitle="Prévia das peças publicadas e canais de contato configurados."
          />

          {myPartners.length === 0 && myBanners.length === 0 ? (
            <EmptyState
              title="Nenhuma campanha ativa"
              description="Não há peças vinculadas à sua organização no momento."
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {myPartners.map((partner) => (
                <div
                  key={partner.id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-2xs space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h2 className="text-sm font-extrabold text-slate-900">
                        {partner.name}
                      </h2>
                      <p className="text-xs text-slate-500">
                        {tenant.name} •{' '}
                        {partner.validUntil
                          ? `Até ${partner.validUntil.split('-').reverse().join('/')}`
                          : 'Contínua'}
                      </p>
                    </div>
                    <StatusBadge variant="ativo" label="Publicado" />
                  </div>

                  <div className="flex flex-wrap gap-2 text-[11px] text-slate-600">
                    {partner.whatsappMessage && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 text-emerald-800 font-semibold">
                        <MessageCircle className="w-3 h-3" aria-hidden="true" />
                        WhatsApp
                      </span>
                    )}
                    {partner.phone && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-sky-50 text-sky-800 font-semibold">
                        <Phone className="w-3 h-3" aria-hidden="true" />
                        Telefone
                      </span>
                    )}
                    {partner.email && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                        <Mail className="w-3 h-3" aria-hidden="true" />
                        E-mail
                      </span>
                    )}
                  </div>

                  <div className="border-t border-slate-100 pt-3">
                    <PartnerCard partner={partner} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeSection === 'relatorios' && (
        <div className="space-y-5">
          <PageHeader
            title="Relatórios de desempenho"
            subtitle="Telemetria first-party de impressões visíveis, cliques por canal e CTR."
          />
          <MetricsDashboardView
            availableTenants={availableTenants}
            allowTenantFilter={userSession.role === 'storne_master'}
          />
        </div>
      )}

      {activeSection === 'perfil' && (
        <div className="space-y-5">
          <PageHeader
            title="Perfil da organização"
            subtitle="Dados da conta autenticada no Portal do Anunciante."
          />
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs max-w-xl space-y-3 text-sm">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase">Nome</p>
              <p className="font-bold text-slate-900">{userSession.name}</p>
            </div>
            {userSession.email && (
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">E-mail</p>
                <p className="font-semibold text-slate-800">{userSession.email}</p>
              </div>
            )}
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase">Perfil</p>
              <p className="font-semibold text-slate-800 capitalize">{userSession.role}</p>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
