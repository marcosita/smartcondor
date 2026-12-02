'use client';

import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CalendarClock,
  ChevronRight,
  Edit3,
  Eye,
  Layers,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { CalendarEvent } from '@/types/tenant';
import { PageHeader } from '@/components/ui/PageHeader';
import { KpiCard } from '@/components/ui/KpiCard';
import { StatusBadge, StatusVariant } from '@/components/ui/StatusBadge';
import { DataTable, DataTableColumn } from '@/components/ui/DataTable';
import { ActionMenu } from '@/components/ui/ActionMenu';
import { MiniCalendar } from '@/components/ui/MiniCalendar';
import { EventDetailModal } from '@/components/condo/EventDetailModal';

function formatBrDate(iso: string) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-');
  return y && m && d ? `${d}/${m}/${y}` : iso;
}

function getTypeMeta(type: CalendarEvent['type']): {
  label: string;
  variant: StatusVariant;
} {
  if (type === 'patrimonio') return { label: 'Patrimônio', variant: 'patrimonio' };
  if (type === 'assembleia') return { label: 'Assembleia', variant: 'assembleia' };
  return { label: 'Evento', variant: 'evento' };
}

export function AgendaObrasModule({
  events,
  tenantName,
  onNewEvent,
  onEditEvent,
  onDeleteEvent,
}: {
  events: CalendarEvent[];
  tenantName: string;
  onNewEvent: () => void;
  onEditEvent: (ev: CalendarEvent) => void;
  onDeleteEvent: (id: string) => void;
}) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'todos' | CalendarEvent['type']>('todos');
  const [periodFilter, setPeriodFilter] = useState<'todos' | 'proximos' | 'mes' | 'passados'>('todos');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [detailEvent, setDetailEvent] = useState<CalendarEvent | null>(null);
  const [mobileView, setMobileView] = useState<'lista' | 'calendario'>('lista');

  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const currentMonthPrefix = todayIso.slice(0, 7);

  const stats = useMemo(() => {
    const total = events.length;
    const upcoming = events.filter((e) => e.date >= todayIso).length;
    const works = events.filter((e) => e.type === 'patrimonio').length;
    const thisMonth = events.filter((e) => e.date.startsWith(currentMonthPrefix)).length;
    return { total, upcoming, works, thisMonth };
  }, [events, todayIso, currentMonthPrefix]);

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events
      .filter((ev) => {
        if (selectedDate && ev.date !== selectedDate) return false;
        if (typeFilter !== 'todos' && ev.type !== typeFilter) return false;
        if (periodFilter === 'proximos' && ev.date < todayIso) return false;
        if (periodFilter === 'passados' && ev.date >= todayIso) return false;
        if (periodFilter === 'mes' && !ev.date.startsWith(currentMonthPrefix)) return false;
        if (q) {
          const hay = `${ev.title} ${ev.description} ${ev.location || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) =>
        sortDir === 'asc'
          ? a.date.localeCompare(b.date)
          : b.date.localeCompare(a.date)
      );
  }, [events, search, typeFilter, periodFilter, selectedDate, sortDir, todayIso, currentMonthPrefix]);

  const upcomingEvents = useMemo(() => {
    return [...events]
      .filter((e) => e.date >= todayIso)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 4);
  }, [events, todayIso]);

  const handleConfirmDelete = (ev: CalendarEvent) => {
    if (
      window.confirm(
        `Tem certeza que deseja excluir "${ev.title}" (${formatBrDate(ev.date)})? Esta ação não pode ser desfeita.`
      )
    ) {
      onDeleteEvent(ev.id);
    }
  };

  const columns: DataTableColumn<CalendarEvent>[] = [
    {
      key: 'title',
      header: 'Título',
      render: (ev) => (
        <button
          type="button"
          onClick={() => setDetailEvent(ev)}
          className="text-left font-bold text-slate-900 hover:text-[#082342] cursor-pointer"
        >
          <span className="block">{ev.title}</span>
          {ev.location && (
            <span className="block text-xs font-normal text-slate-500 mt-0.5">
              {ev.location}
              {ev.time ? ` • ${ev.time}` : ''}
            </span>
          )}
        </button>
      ),
    },
    {
      key: 'type',
      header: 'Tipo',
      render: (ev) => {
        const meta = getTypeMeta(ev.type);
        return <StatusBadge variant={meta.variant} label={meta.label} />;
      },
    },
    {
      key: 'date',
      header: 'Data',
      sortable: true,
      render: (ev) => (
        <span className="text-slate-700 font-medium tabular-nums whitespace-nowrap">
          {formatBrDate(ev.date)}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Ações',
      align: 'right',
      render: (ev) => (
        <div className="inline-flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => onEditEvent(ev)}
            aria-label={`Editar ${ev.title}`}
            className="w-9 h-9 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center cursor-pointer transition-colors"
          >
            <Edit3 className="w-4 h-4" aria-hidden="true" />
          </button>
          <ActionMenu
            ariaLabel={`Mais ações para ${ev.title}`}
            items={[
              {
                label: 'Ver detalhes',
                icon: <Eye className="w-3.5 h-3.5" aria-hidden="true" />,
                onClick: () => setDetailEvent(ev),
              },
              {
                label: 'Editar registro',
                icon: <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />,
                onClick: () => onEditEvent(ev),
              },
              {
                label: 'Excluir',
                icon: <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />,
                danger: true,
                onClick: () => handleConfirmDelete(ev),
              },
            ]}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Agenda e obras"
        subtitle={`Gerencie os eventos e as melhorias de ${tenantName}.`}
        action={
          <button
            type="button"
            onClick={onNewEvent}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#108a4e] hover:bg-[#0c713f] text-white text-sm font-bold shadow-xs cursor-pointer transition-colors"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Novo evento ou obra</span>
          </button>
        }
      />

      {/* Real KPIs calculated from agenda */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <KpiCard
          label="Registros na agenda"
          value={stats.total}
          icon={<Calendar className="w-5 h-5" />}
          scopeLabel="Condomínio"
        />
        <KpiCard
          label="Próximos eventos"
          value={stats.upcoming}
          tone="success"
          icon={<CalendarClock className="w-5 h-5" />}
          scopeLabel="Condomínio"
        />
        <KpiCard
          label="Obras e patrimônio"
          value={stats.works}
          tone="info"
          icon={<Layers className="w-5 h-5" />}
          scopeLabel="Condomínio"
        />
        <KpiCard
          label="Programados no mês"
          value={stats.thisMonth}
          icon={<Calendar className="w-5 h-5" />}
          scopeLabel="Condomínio"
        />
      </div>

      {/* Mobile View Switcher */}
      <div className="flex lg:hidden bg-white p-1 rounded-xl border border-slate-200">
        <button
          type="button"
          onClick={() => setMobileView('lista')}
          className={`flex-1 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
            mobileView === 'lista'
              ? 'bg-[#082342] text-white'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Lista ({filteredEvents.length})
        </button>
        <button
          type="button"
          onClick={() => setMobileView('calendario')}
          className={`flex-1 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
            mobileView === 'calendario'
              ? 'bg-[#082342] text-white'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          Calendário & Próximos
        </button>
      </div>

      {/* Main 2-column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Table & Filters */}
        <section
          aria-label="Calendário e obras"
          className={`lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs ${
            mobileView === 'calendario' ? 'hidden lg:block' : ''
          }`}
        >
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-[#082342]" aria-hidden="true" />
            <h2 className="text-base font-extrabold text-slate-900">
              Calendário e obras
            </h2>
          </div>

          {/* Filter Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 mb-4">
            <div className="sm:col-span-6 relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar na agenda..."
                aria-label="Buscar na agenda"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400"
              />
            </div>

            <div className="sm:col-span-3">
              <select
                aria-label="Filtrar por tipo"
                value={typeFilter}
                onChange={(e) =>
                  setTypeFilter(e.target.value as 'todos' | CalendarEvent['type'])
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 min-h-[38px]"
              >
                <option value="todos">Todos os tipos</option>
                <option value="evento">Evento</option>
                <option value="patrimonio">Patrimônio</option>
                <option value="assembleia">Assembleia</option>
              </select>
            </div>

            <div className="sm:col-span-3">
              <select
                aria-label="Filtrar por período"
                value={periodFilter}
                onChange={(e) =>
                  setPeriodFilter(
                    e.target.value as 'todos' | 'proximos' | 'mes' | 'passados'
                  )
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 min-h-[38px]"
              >
                <option value="todos">Período: Todos</option>
                <option value="proximos">Próximos</option>
                <option value="mes">Este mês</option>
                <option value="passados">Passados</option>
              </select>
            </div>
          </div>

          <DataTable
            data={filteredEvents}
            columns={columns}
            rowKey={(ev) => ev.id}
            sortKey="date"
            sortDir={sortDir}
            onSort={() => setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
            footerText={`Mostrando ${filteredEvents.length} de ${events.length} registros`}
            emptyTitle="Nenhum evento ou obra encontrado"
            emptyDescription="Ajuste os filtros acima ou clique em '+ Novo evento ou obra' para cadastrar."
            renderMobileCard={(ev) => {
              const meta = getTypeMeta(ev.type);
              return (
                <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setDetailEvent(ev)}
                      className="text-left font-bold text-sm text-slate-900"
                    >
                      {ev.title}
                    </button>
                    <StatusBadge variant={meta.variant} label={meta.label} />
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="tabular-nums font-semibold">
                      {formatBrDate(ev.date)}
                      {ev.time ? ` • ${ev.time}` : ''}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onEditEvent(ev)}
                        className="px-2.5 py-1 rounded-lg border border-slate-200 font-bold text-slate-700"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleConfirmDelete(ev)}
                        className="px-2.5 py-1 rounded-lg border border-red-200 font-bold text-red-700"
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                </div>
              );
            }}
          />
        </section>

        {/* Right: MiniCalendar & Upcoming Events */}
        <aside
          aria-label="Calendário mensal e próximos eventos"
          className={`lg:col-span-4 space-y-4 ${
            mobileView === 'lista' ? 'hidden lg:block' : ''
          }`}
        >
          <MiniCalendar
            events={events}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />

          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-2xs">
            <div className="flex items-center gap-2 mb-3">
              <CalendarClock className="w-4 h-4 text-[#108a4e]" aria-hidden="true" />
              <h3 className="text-sm font-extrabold text-slate-900">
                Próximos eventos
              </h3>
            </div>

            {upcomingEvents.length === 0 ? (
              <p className="text-xs text-slate-500 py-2">
                Nenhum evento futuro agendado neste condomínio.
              </p>
            ) : (
              <div className="space-y-2.5">
                {upcomingEvents.map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setDetailEvent(ev)}
                    className="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/30 transition-colors flex items-center justify-between gap-2 cursor-pointer border-l-4 border-l-[#108a4e]"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {ev.title}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                        {formatBrDate(ev.date)}
                        {ev.time ? ` • ${ev.time}` : ''}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>

      {detailEvent && (
        <EventDetailModal
          isOpen={!!detailEvent}
          event={detailEvent}
          onClose={() => setDetailEvent(null)}
        />
      )}
    </div>
  );
}

