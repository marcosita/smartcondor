'use client';

import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  Megaphone,
  Plus,
  Search,
  Trash2,
  XCircle,
} from 'lucide-react';
import { AdSubmissionOccurrence, AdvantagePartner } from '@/types/tenant';
import { PageHeader } from '@/components/ui/PageHeader';
import { DataTable, DataTableColumn } from '@/components/ui/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ActionMenu } from '@/components/ui/ActionMenu';

export function AdvertisersBannersModule({
  partners,
  adOccurrences,
  tenantName,
  onNewPartner,
  onEditPartner,
  onDeletePartner,
  onUpdateOccurrenceStatus,
}: {
  partners: AdvantagePartner[];
  adOccurrences: AdSubmissionOccurrence[];
  tenantName: string;
  onNewPartner: () => void;
  onEditPartner: (p: AdvantagePartner) => void;
  onDeletePartner: (id: string) => void;
  onUpdateOccurrenceStatus: (id: string, status: AdSubmissionOccurrence['status']) => void;
}) {
  const [search, setSearch] = useState('');
  const [benefitFilter, setBenefitFilter] = useState<string>('todos');

  const filteredPartners = useMemo(() => {
    const q = search.trim().toLowerCase();
    return partners.filter((p) => {
      if (benefitFilter !== 'todos' && p.subcategory !== benefitFilter) return false;
      if (q) {
        const hay = `${p.name} ${p.folderCategory} ${p.discountBadge || ''} ${p.email || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [partners, search, benefitFilter]);

  const handleConfirmDelete = (p: AdvantagePartner) => {
    if (window.confirm(`Excluir o anunciante "${p.name}"? Esta ação não pode ser desfeita.`)) {
      onDeletePartner(p.id);
    }
  };

  const partnerColumns: DataTableColumn<AdvantagePartner>[] = [
    {
      key: 'name',
      header: 'Anunciante / Peça',
      render: (p) => (
        <div>
          <p className="font-bold text-slate-900">{p.name}</p>
          <p className="text-xs text-slate-500">
            {p.folderCategory} • {p.discountBadge || p.description}
          </p>
        </div>
      ),
    },
    {
      key: 'condo',
      header: 'Condomínio',
      render: () => <span className="text-xs font-semibold text-slate-700">{tenantName}</span>,
    },
    {
      key: 'validity',
      header: 'Vigência',
      render: (p) => (
        <span className="text-xs text-slate-600 tabular-nums">
          {p.validUntil ? `Até ${p.validUntil.split('-').reverse().join('/')}` : 'Contínua'}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Estado',
      render: () => <StatusBadge variant="ativo" label="Publicado" />,
    },
    {
      key: 'actions',
      header: 'Ações',
      align: 'right',
      render: (p) => (
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onEditPartner(p)}
            aria-label={`Editar ${p.name}`}
            className="w-9 h-9 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center cursor-pointer"
          >
            <Edit3 className="w-4 h-4" aria-hidden="true" />
          </button>
          <ActionMenu
            ariaLabel={`Ações para ${p.name}`}
            items={[
              {
                label: 'Editar campanha',
                icon: <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />,
                onClick: () => onEditPartner(p),
              },
              {
                label: 'Excluir',
                icon: <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />,
                danger: true,
                onClick: () => handleConfirmDelete(p),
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
        title="Anunciantes e banners"
        subtitle={`Gestão de parceiros, peças e revisões em ${tenantName}.`}
        action={
          <button
            type="button"
            onClick={onNewPartner}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#108a4e] hover:bg-[#0c713f] text-white text-sm font-bold shadow-xs cursor-pointer transition-colors"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Novo anunciante</span>
          </button>
        }
      />

      {/* Active Campaigns Table */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <div className="sm:col-span-8 relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar anunciante, categoria ou benefício..."
              aria-label="Buscar anunciante"
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-sm"
            />
          </div>
          <div className="sm:col-span-4">
            <select
              aria-label="Filtrar por tipo de benefício"
              value={benefitFilter}
              onChange={(e) => setBenefitFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 min-h-[38px]"
            >
              <option value="todos">Todos os benefícios</option>
              <option value="desconto">Desconto</option>
              <option value="brinde">Brinde</option>
              <option value="home">Atendimento Home</option>
              <option value="sorteio">Sorteio</option>
              <option value="cashback">Cashback</option>
              <option value="fidelidade">Fidelidade</option>
            </select>
          </div>
        </div>

        <DataTable
          data={filteredPartners}
          columns={partnerColumns}
          rowKey={(p) => p.id}
          footerText={`Mostrando ${filteredPartners.length} de ${partners.length} anunciantes`}
          emptyTitle="Nenhum anunciante encontrado"
          emptyDescription="Ajuste os filtros ou cadastre um novo parceiro."
        />
      </section>

      {/* Review Queue (Ad Occurrences) */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs space-y-3">
        <div className="flex items-center gap-2">
          <Megaphone className="w-5 h-5 text-[#082342]" aria-hidden="true" />
          <h2 className="text-base font-extrabold text-slate-900">
            Solicitações e revisão de peças ({adOccurrences.length})
          </h2>
        </div>

        {adOccurrences.length === 0 ? (
          <p className="text-xs text-slate-500 py-3">
            Nenhuma solicitação de anúncio registrada até o momento.
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {adOccurrences.map((occ) => (
              <div
                key={occ.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-bold text-slate-900">{occ.protocol}</p>
                    <StatusBadge
                      variant={occ.status === 'ativo' ? 'ativo' : 'em_revisao'}
                      label={occ.status === 'ativo' ? 'Ativo' : 'Aguardando aprovação'}
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {occ.profile} • {occ.adFormat} • {occ.tenantName}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {occ.status !== 'ativo' && (
                    <button
                      type="button"
                      onClick={() => onUpdateOccurrenceStatus(occ.id, 'ativo')}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#108a4e] hover:bg-[#0c713f] text-white text-xs font-bold cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Aprovar</span>
                    </button>
                  )}
                  {occ.status !== 'aguardando_aprovacao' && (
                    <button
                      type="button"
                      onClick={() => onUpdateOccurrenceStatus(occ.id, 'aguardando_aprovacao')}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-amber-50 text-slate-700 hover:text-amber-700 text-xs font-bold cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Revisar</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

