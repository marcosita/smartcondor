'use client';

import React, { useMemo } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ImagePlus,
  Megaphone,
  Store,
} from 'lucide-react';
import {
  AdSubmissionOccurrence,
  AdvantagePartner,
  BeforeAfterItem,
  CalendarEvent,
} from '@/types/tenant';
import { PageHeader } from '@/components/ui/PageHeader';
import { KpiCard } from '@/components/ui/KpiCard';
import { StatusBadge } from '@/components/ui/StatusBadge';

export function AdminOverviewModule({
  role,
  tenantName,
  events,
  beforeAfterItems,
  partners,
  adOccurrences,
  onNavigate,
}: {
  role: 'storne_master' | 'sindico';
  tenantName: string;
  events: CalendarEvent[];
  beforeAfterItems: BeforeAfterItem[];
  partners: AdvantagePartner[];
  adOccurrences: AdSubmissionOccurrence[];
  onNavigate: (tab: string) => void;
}) {
  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const upcomingCount = useMemo(
    () => events.filter((e) => e.date >= todayIso).length,
    [events, todayIso]
  );

  const pendingOccurrences = useMemo(
    () => adOccurrences.filter((o) => o.status === 'aguardando_aprovacao'),
    [adOccurrences]
  );

  const expiringPartners = useMemo(() => {
    const in30Days = new Date();
    in30Days.setDate(in30Days.getDate() + 30);
    const limitIso = in30Days.toISOString().slice(0, 10);
    return partners.filter(
      (p) => p.validUntil && p.validUntil >= todayIso && p.validUntil <= limitIso
    );
  }, [partners, todayIso]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Visão geral"
        subtitle={
          role === 'storne_master'
            ? `Resumo operacional de ${tenantName} e da rede Storne.`
            : `Resumo operacional de ${tenantName}.`
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <KpiCard
          label="Próximos eventos"
          value={upcomingCount}
          tone="success"
          icon={<Calendar className="w-5 h-5" />}
          scopeLabel="Condomínio"
        />
        <KpiCard
          label="Obras Antes & Depois"
          value={beforeAfterItems.length}
          tone="info"
          icon={<ImagePlus className="w-5 h-5" />}
          scopeLabel="Condomínio"
        />
        <KpiCard
          label="Parceiros ativos"
          value={partners.length}
          icon={<Store className="w-5 h-5" />}
          scopeLabel="Condomínio"
        />
        {role === 'storne_master' ? (
          <KpiCard
            label="Campanhas em revisão"
            value={pendingOccurrences.length}
            tone={pendingOccurrences.length > 0 ? 'warning' : 'default'}
            icon={<Megaphone className="w-5 h-5" />}
            scopeLabel="Rede"
          />
        ) : (
          <KpiCard
            label="Total na agenda"
            value={events.length}
            icon={<CheckCircle2 className="w-5 h-5" />}
            scopeLabel="Condomínio"
          />
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Próximos eventos e obras */}
        <section className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-slate-900">
              Próximos eventos e obras
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('agenda')}
              className="text-xs font-bold text-[#082342] hover:underline cursor-pointer"
            >
              Ver agenda completa
            </button>
          </div>
          {events.slice(0, 4).length === 0 ? (
            <p className="text-xs text-slate-500 py-4">
              Nenhum evento cadastrado para este condomínio.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {events.slice(0, 4).map((ev) => (
                <div key={ev.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{ev.title}</p>
                    <p className="text-[11px] text-slate-500 tabular-nums">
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
                        ? 'Patrimônio'
                        : ev.type === 'assembleia'
                        ? 'Assembleia'
                        : 'Evento'
                    }
                  />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Pendências / Contratos */}
        {role === 'storne_master' ? (
          <section className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-slate-900">
                Fila de campanhas e vencimentos
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('anunciantes')}
                className="text-xs font-bold text-[#082342] hover:underline cursor-pointer"
              >
                Gerenciar anunciantes
              </button>
            </div>
            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                  <Clock className="w-4 h-4 text-amber-700" aria-hidden="true" />
                  <span>Solicitações pendentes de revisão</span>
                </div>
                <span className="text-sm font-extrabold text-amber-900 tabular-nums">
                  {pendingOccurrences.length}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">
                  Parceiros com vigência nos próximos 30 dias
                </span>
                <span className="text-sm font-extrabold text-slate-900 tabular-nums">
                  {expiringPartners.length}
                </span>
              </div>
            </div>
          </section>
        ) : (
          <section className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-slate-900">
                Obras recentes (Antes e depois)
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('antes_depois')}
                className="text-xs font-bold text-[#082342] hover:underline cursor-pointer"
              >
                Gerenciar obras
              </button>
            </div>
            {beforeAfterItems.slice(0, 3).length === 0 ? (
              <p className="text-xs text-slate-500 py-4">
                Nenhuma obra registrada ainda.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {beforeAfterItems.slice(0, 3).map((item) => (
                  <div key={item.id} className="py-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{item.title}</p>
                      <p className="text-[11px] text-slate-500">{item.completionDate}</p>
                    </div>
                    <StatusBadge variant="ativo" label="Publicado" />
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}

