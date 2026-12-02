'use client';

import React, { useEffect, useState, useCallback } from 'react';
import type { MetricsReportResponse, Tenant } from '@/types/tenant';
import {
  Eye,
  MousePointerClick,
  Percent,
  Users,
  MessageCircle,
  Phone,
  Mail,
  Globe,
  FileText,
  Sparkles,
  RefreshCw,
} from 'lucide-react';

interface MetricsDashboardViewProps {
  availableTenants: Tenant[];
  allowTenantFilter?: boolean;
  defaultTenantFilter?: string;
}

export const MetricsDashboardView: React.FC<MetricsDashboardViewProps> = ({
  availableTenants,
  allowTenantFilter = false,
  defaultTenantFilter = 'todos',
}) => {
  const [days, setDays] = useState<7 | 30 | 90 | 'all'>(30);
  const [tenantFilter, setTenantFilter] = useState<string>(defaultTenantFilter);
  const [adIdFilter, setAdIdFilter] = useState<string>('todos');
  const [report, setReport] = useState<(MetricsReportResponse & { generatedAt?: string }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const loadReport = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const qs = new URLSearchParams({ days: String(days) });
      if (allowTenantFilter && tenantFilter !== 'todos') {
        qs.set('tenant', tenantFilter);
      }
      if (adIdFilter !== 'todos') {
        qs.set('adId', adIdFilter);
      }
      const res = await fetch(`/api/metrics/report?${qs.toString()}`, {
        cache: 'no-store',
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setErrorMsg(d.error || 'Faça login como Síndico, Anunciante ou Storne Master para ver métricas.');
        setLoading(false);
        return;
      }
      const data = (await res.json()) as MetricsReportResponse & { generatedAt?: string };
      setReport(data);
    } catch {
      setErrorMsg('Não foi possível carregar as estatísticas.');
    } finally {
      setLoading(false);
    }
  }, [days, tenantFilter, adIdFilter, allowTenantFilter]);

  const handleExportCsv = () => {
    if (!report) return;
    const headers = ['Campanha', 'Tipo', 'Condominio', 'Impressoes', 'Cliques', 'CTR (%)'];
    const rows = report.byAd.map((row) => [
      `"${row.title.replace(/"/g, '""')}"`,
      row.adType,
      `"${row.tenantName.replace(/"/g, '""')}"`,
      row.impressions,
      row.clicksTotal,
      row.ctr,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `storne-metricas-${days}d.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    loadReport();
  }, [loadReport]);

  const maxDailyImp = Math.max(
    1,
    ...(report?.dailySeries.map((d) => d.impressions) || [1])
  );

  const channelsList = report
    ? [
        {
          key: 'whatsapp',
          label: 'WhatsApp',
          value: report.summary.channels.whatsapp,
          icon: MessageCircle,
          barColor: 'bg-emerald-500',
        },
        {
          key: 'phone',
          label: 'Telefone',
          value: report.summary.channels.phone,
          icon: Phone,
          barColor: 'bg-sky-500',
        },
        {
          key: 'menu',
          label: 'Cardápio / Site',
          value: report.summary.channels.menu,
          icon: Globe,
          barColor: 'bg-blue-600',
        },
        {
          key: 'flyer',
          label: 'Folheto / PDF',
          value: report.summary.channels.flyer,
          icon: FileText,
          barColor: 'bg-amber-500',
        },
        {
          key: 'email',
          label: 'E-mail',
          value: report.summary.channels.email,
          icon: Mail,
          barColor: 'bg-indigo-500',
        },
        {
          key: 'banner',
          label: 'Cliques em Banner',
          value: report.summary.channels.banner,
          icon: Sparkles,
          barColor: 'bg-purple-600',
        },
      ]
    : [];

  const maxChannel = Math.max(1, ...channelsList.map((c) => c.value));

  return (
    <div className="space-y-4">
      {/* Filter Toolbar */}
      <div className="bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-xs flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex items-center gap-1.5 flex-wrap">
          {(
            [
              { d: 7, label: '7 dias' },
              { d: 30, label: '30 dias' },
              { d: 90, label: '90 dias' },
              { d: 'all', label: 'Vigência completa' },
            ] as const
          ).map((opt) => (
            <button
              key={String(opt.d)}
              type="button"
              onClick={() => setDays(opt.d)}
              className={`py-1.5 px-3 rounded-xl text-[13px] font-bold transition-colors duration-200 ease-out cursor-pointer ${
                days === opt.d
                  ? 'bg-[#082342] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {report && report.byAd.length > 0 && (
            <select
              aria-label="Filtrar por campanha"
              value={adIdFilter}
              onChange={(e) => setAdIdFilter(e.target.value)}
              className="px-3 py-1.5 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
            >
              <option value="todos">Todas as campanhas</option>
              {Array.from(new Map(report.byAd.map((a) => [a.adId, a.title])).entries()).map(
                ([id, title]) => (
                  <option key={id} value={id}>
                    {title}
                  </option>
                )
              )}
            </select>
          )}
          {allowTenantFilter && (
            <select
              aria-label="Filtrar por condomínio"
              value={tenantFilter}
              onChange={(e) => setTenantFilter(e.target.value)}
              className="px-3 py-1.5 text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
            >
              <option value="todos">Todos os Condomínios</option>
              {availableTenants.map((t) => (
                <option key={t.id} value={t.slug}>
                  {t.name}
                </option>
              ))}
            </select>
          )}
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={!report || report.byAd.length === 0}
            className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs font-bold text-slate-700 cursor-pointer"
          >
            Exportar CSV
          </button>

          <button
            type="button"
            onClick={loadReport}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
            title="Atualizar métricas"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {errorMsg ? (
        <div className="p-5 bg-amber-50 border border-amber-200 rounded-2xl text-xs font-bold text-amber-900">
          {errorMsg}
        </div>
      ) : (
        <>
          {/* 4 KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase text-slate-500 mb-1">
                <span>Impressões Reais</span>
                <Eye className="w-4 h-4 text-blue-600" />
              </div>
              <div className="text-2xl font-black text-slate-900">
                {(report?.summary.impressions ?? 0).toLocaleString('pt-BR')}
              </div>
              <div className="text-[10.5px] text-slate-500 mt-0.5">
                Exibições visíveis em tela
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase text-slate-500 mb-1">
                <span>Cliques Totais</span>
                <MousePointerClick className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl font-black text-emerald-600">
                {(report?.summary.clicksTotal ?? 0).toLocaleString('pt-BR')}
              </div>
              <div className="text-[10.5px] text-slate-500 mt-0.5">
                Ações nos canais de contato
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase text-slate-500 mb-1">
                <span>CTR (Taxa de Cliques)</span>
                <Percent className="w-4 h-4 text-amber-600" />
              </div>
              <div className="text-2xl font-black text-[#002D5A]">
                {(report?.summary.ctr ?? 0).toFixed(2)}%
              </div>
              <div className="text-[10.5px] text-slate-500 mt-0.5">
                Cliques ÷ Impressões
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase text-slate-500 mb-1">
                <span>Alcance Único</span>
                <Users className="w-4 h-4 text-purple-600" />
              </div>
              <div className="text-2xl font-black text-purple-700">
                {(report?.summary.uniqueSessions ?? 0).toLocaleString('pt-BR')}
              </div>
              <div className="text-[10.5px] text-slate-500 mt-0.5">
                Sessões diárias anônimas (LGPD)
              </div>
            </div>
          </div>

          {/* Daily Evolution + Channel Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <h4 className="font-black text-sm text-[#002D5A] mb-1">
                Evolução Diária ({days} dias)
              </h4>
              <p className="text-[11px] text-slate-500 mb-4">
                Impressões (azul) e cliques (verde) por dia
              </p>

              {report && report.dailySeries.length > 0 ? (
                <div className="h-44 flex items-end gap-1.5 pt-4 border-b border-slate-200 overflow-x-auto">
                  {report.dailySeries.map((pt) => {
                    const impH = Math.max(6, Math.round((pt.impressions / maxDailyImp) * 100));
                    const clkH = Math.max(
                      pt.clicksTotal > 0 ? 6 : 0,
                      Math.round((pt.clicksTotal / maxDailyImp) * 100)
                    );
                    return (
                      <div
                        key={pt.date}
                        className="flex-1 min-w-[22px] flex flex-col items-center gap-1 group"
                        title={`${pt.date}: ${pt.impressions} impressões, ${pt.clicksTotal} cliques`}
                      >
                        <div className="w-full h-32 flex items-end justify-center gap-0.5">
                          <div
                            className="w-2.5 bg-[#0084D1] rounded-t-sm transition-all"
                            style={{ height: `${impH}%` }}
                          />
                          <div
                            className="w-2.5 bg-emerald-500 rounded-t-sm transition-all"
                            style={{ height: `${clkH}%` }}
                          />
                        </div>
                        <span className="text-[9px] font-bold text-slate-400">
                          {pt.date.slice(8, 10)}/{pt.date.slice(5, 7)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="h-36 flex items-center justify-center bg-slate-50 rounded-xl text-xs text-slate-500">
                  Ainda não há eventos registrados neste período.
                </div>
              )}
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <h4 className="font-black text-sm text-[#002D5A] mb-1">
                Cliques por Canal de Contato
              </h4>
              <p className="text-[11px] text-slate-500 mb-3">
                Detalhamento exato de cada ponto de conversão
              </p>

              <div className="space-y-2.5">
                {channelsList.map((ch) => {
                  const Icon = ch.icon;
                  const pct = Math.round((ch.value / maxChannel) * 100);
                  return (
                    <div key={ch.key} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-700 flex items-center gap-1.5">
                          <Icon className="w-3.5 h-3.5 text-slate-500" />
                          <span>{ch.label}</span>
                        </span>
                        <span className="font-black text-slate-900">
                          {ch.value.toLocaleString('pt-BR')}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${ch.barColor} rounded-full transition-all`}
                          style={{ width: `${ch.value > 0 ? Math.max(4, pct) : 0}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Performance Table by Ad */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div>
              <h4 className="font-black text-sm text-[#002D5A]">
                Desempenho por Anúncio & Banner ({report?.byAd.length ?? 0})
              </h4>
              <p className="text-[11px] text-slate-500">
                Impressões, cliques, CTR e condomínio de exibição
              </p>
            </div>

            {report && report.byAd.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-[10px] uppercase font-black text-slate-500">
                      <th className="py-2 pr-3">Anúncio / Banner</th>
                      <th className="py-2 px-2">Condomínio</th>
                      <th className="py-2 px-2 text-right">Impressões</th>
                      <th className="py-2 px-2 text-right">Cliques</th>
                      <th className="py-2 px-2 text-right">CTR</th>
                      <th className="py-2 pl-2 text-right">Validade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.byAd.map((row) => (
                      <tr
                        key={`${row.adType}-${row.adId}-${row.tenantSlug}`}
                        className="border-b border-slate-100 last:border-0"
                      >
                        <td className="py-2.5 pr-3">
                          <span className="font-bold text-slate-900 block">{row.title}</span>
                          <span className="text-[10px] uppercase font-semibold text-slate-400">
                            {row.adType === 'banner' ? 'Banner Rotativo' : 'Clube de Vantagens'}
                          </span>
                        </td>
                        <td className="py-2.5 px-2 text-slate-600 font-medium">
                          {row.tenantName}
                        </td>
                        <td className="py-2.5 px-2 text-right font-bold text-slate-800">
                          {row.impressions.toLocaleString('pt-BR')}
                        </td>
                        <td className="py-2.5 px-2 text-right font-black text-emerald-700">
                          {row.clicksTotal.toLocaleString('pt-BR')}
                        </td>
                        <td className="py-2.5 px-2 text-right font-bold text-[#002D5A]">
                          {row.ctr.toFixed(2)}%
                        </td>
                        <td className="py-2.5 pl-2 text-right text-slate-500">
                          {row.validUntil || '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-6 text-center bg-slate-50 rounded-xl text-xs text-slate-500">
                Nenhum dado de acesso registrado no período selecionado.
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

