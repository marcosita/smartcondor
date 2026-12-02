'use client';

import React, { useState } from 'react';
import { Edit3, ImagePlus, Plus, Search, Trash2 } from 'lucide-react';
import { BeforeAfterItem } from '@/types/tenant';
import { PageHeader } from '@/components/ui/PageHeader';
import { DataTable, DataTableColumn } from '@/components/ui/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ActionMenu } from '@/components/ui/ActionMenu';

export function BeforeAfterModule({
  items,
  tenantName,
  onNew,
  onEdit,
  onDelete,
}: {
  items: BeforeAfterItem[];
  tenantName: string;
  onNew: () => void;
  onEdit: (item: BeforeAfterItem) => void;
  onDelete: (id: string) => void;
}) {
  const [search, setSearch] = useState('');

  const filtered = items.filter((item) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return `${item.title} ${item.description} ${item.completionDate}`.toLowerCase().includes(q);
  });

  const handleConfirmDelete = (item: BeforeAfterItem) => {
    if (window.confirm(`Excluir a obra "${item.title}"? Esta ação não pode ser desfeita.`)) {
      onDelete(item.id);
    }
  };

  const columns: DataTableColumn<BeforeAfterItem>[] = [
    {
      key: 'title',
      header: 'Obra / Melhoria',
      render: (item) => (
        <div className="flex items-center gap-3">
          {item.afterImageUrl && (
            <img
              src={item.afterImageUrl}
              alt=""
              className="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0"
            />
          )}
          <div>
            <p className="font-bold text-slate-900">{item.title}</p>
            <p className="text-xs text-slate-500 line-clamp-1">{item.description}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'date',
      header: 'Período',
      render: (item) => (
        <span className="text-xs font-semibold text-slate-700">{item.completionDate}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: () => <StatusBadge variant="ativo" label="Publicado" />,
    },
    {
      key: 'actions',
      header: 'Ações',
      align: 'right',
      render: (item) => (
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onEdit(item)}
            aria-label={`Editar ${item.title}`}
            className="w-9 h-9 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center cursor-pointer"
          >
            <Edit3 className="w-4 h-4" aria-hidden="true" />
          </button>
          <ActionMenu
            ariaLabel={`Ações para ${item.title}`}
            items={[
              {
                label: 'Editar',
                icon: <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />,
                onClick: () => onEdit(item),
              },
              {
                label: 'Excluir',
                icon: <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />,
                danger: true,
                onClick: () => handleConfirmDelete(item),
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
        title="Antes e depois"
        subtitle={`Registro visual de obras e melhorias em ${tenantName}.`}
        action={
          <button
            type="button"
            onClick={onNew}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#108a4e] hover:bg-[#0c713f] text-white text-sm font-bold shadow-xs cursor-pointer transition-colors"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Nova obra</span>
          </button>
        }
      />

      <section className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ImagePlus className="w-5 h-5 text-[#082342]" aria-hidden="true" />
            <h2 className="text-base font-extrabold text-slate-900">
              Galeria de obras ({items.length})
            </h2>
          </div>
          <div className="relative w-full sm:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar obra..."
              aria-label="Buscar obra"
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-sm"
            />
          </div>
        </div>

        <DataTable
          data={filtered}
          columns={columns}
          rowKey={(item) => item.id}
          footerText={`Mostrando ${filtered.length} de ${items.length} obras`}
          emptyTitle="Nenhuma obra encontrada"
          emptyDescription="Cadastre fotos comparativas de antes e depois para dar transparência aos moradores."
        />
      </section>
    </div>
  );
}

