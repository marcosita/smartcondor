'use client';

import React from 'react';
import { ArrowUpDown } from 'lucide-react';
import { EmptyState, ErrorState, LoadingState } from './StateFeedback';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  sortable?: boolean;
  align?: 'left' | 'right' | 'center';
  render: (row: T) => React.ReactNode;
}

export function DataTable<T>({
  data,
  columns,
  rowKey,
  sortKey,
  sortDir,
  onSort,
  renderMobileCard,
  loading = false,
  error,
  onRetry,
  emptyTitle = 'Nenhum registro encontrado',
  emptyDescription = 'Tente ajustar os filtros ou cadastrar um novo item.',
  footerText,
}: {
  data: T[];
  columns: DataTableColumn<T>[];
  rowKey: (row: T) => string;
  sortKey?: string;
  sortDir?: 'asc' | 'desc';
  onSort?: (key: string) => void;
  renderMobileCard?: (row: T) => React.ReactNode;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
  footerText?: string;
}) {
  if (loading) return <LoadingState />;
  if (error) return <ErrorState description={error} onRetry={onRetry} />;
  if (data.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold text-slate-600">
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={`py-3 px-3 ${
                    col.align === 'right'
                      ? 'text-right'
                      : col.align === 'center'
                      ? 'text-center'
                      : 'text-left'
                  }`}
                >
                  {col.sortable && onSort ? (
                    <button
                      type="button"
                      onClick={() => onSort(col.key)}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer font-bold"
                    >
                      <span>{col.header}</span>
                      <ArrowUpDown
                        className={`w-3.5 h-3.5 ${
                          sortKey === col.key ? 'text-[#082342]' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="sr-only">
                        {sortKey === col.key && sortDir === 'asc'
                          ? 'ordem crescente'
                          : 'ordem decrescente'}
                      </span>
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {data.map((row) => (
              <tr
                key={rowKey(row)}
                className="hover:bg-slate-50/80 transition-colors"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`py-3.5 px-3 align-middle ${
                      col.align === 'right'
                        ? 'text-right'
                        : col.align === 'center'
                        ? 'text-center'
                        : 'text-left'
                    }`}
                  >
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Compact Cards */}
      <div className="md:hidden space-y-2.5">
        {data.map((row) =>
          renderMobileCard ? (
            <div key={rowKey(row)}>{renderMobileCard(row)}</div>
          ) : (
            <div
              key={rowKey(row)}
              className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2"
            >
              {columns.map((col) => (
                <div key={col.key} className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-500">{col.header}</span>
                  <div className="text-right">{col.render(row)}</div>
                </div>
              ))}
            </div>
          )
        )}
      </div>

      {footerText && (
        <div className="pt-3 mt-2 border-t border-slate-100 text-xs font-medium text-slate-500">
          {footerText}
        </div>
      )}
    </div>
  );
}

