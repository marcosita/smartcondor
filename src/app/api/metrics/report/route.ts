import { NextRequest, NextResponse } from 'next/server';
import { TENANTS } from '@/config/tenants';
import { getRequestSession } from '@/lib/auth';
import { ensureSchemaAndSeed, isDbConfigured, query } from '@/lib/db';
import type { MetricsAdRow, MetricsChannelCounts, MetricsDailyPoint } from '@/types/tenant';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const session = getRequestSession(request);
  if (
    !session ||
    (session.role !== 'storne_master' &&
      session.role !== 'sindico' &&
      session.role !== 'anunciante')
  ) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const daysParam = searchParams.get('days') || '30';
  const isAllPeriod = daysParam === 'all';
  const daysRaw = Number(daysParam);
  const days = isAllPeriod ? 3650 : [7, 30, 90, 365].includes(daysRaw) ? daysRaw : 30;
  const tenantFilter = searchParams.get('tenant') || '';
  const adIdFilter = searchParams.get('adId') || '';

  if (!isDbConfigured()) {
    return NextResponse.json({
      days,
      summary: {
        impressions: 0,
        uniqueSessions: 0,
        clicksTotal: 0,
        ctr: 0,
        channels: { whatsapp: 0, phone: 0, email: 0, menu: 0, flyer: 0, banner: 0 },
      },
      dailySeries: [],
      byAd: [],
      byTenant: [],
    });
  }

  try {
    await ensureSchemaAndSeed();

    // Load metadata to resolve titles, ownership & validity
    const [partnersRes, bannersRes] = await Promise.all([
      query('SELECT id, name, owner_user_id, valid_until FROM partners'),
      query('SELECT id, title, owner_user_id, expires_at FROM banners'),
    ]);

    const adMeta = new Map<
      string,
      { title: string; ownerUserId: string | null; validUntil?: string }
    >();
    for (const r of partnersRes.rows) {
      adMeta.set(`partner:${r.id}`, {
        title: String(r.name),
        ownerUserId: r.owner_user_id ? String(r.owner_user_id) : null,
        validUntil: r.valid_until ? String(r.valid_until) : undefined,
      });
    }
    for (const r of bannersRes.rows) {
      adMeta.set(`banner:${r.id}`, {
        title: `Banner: ${r.title}`,
        ownerUserId: r.owner_user_id ? String(r.owner_user_id) : null,
        validUntil: r.expires_at ? String(r.expires_at) : undefined,
      });
    }

    const conditions: string[] = isAllPeriod
      ? ['1=1']
      : [`metric_date >= CURRENT_DATE - ($1::int - 1)`];
    const params: unknown[] = isAllPeriod ? [] : [days];

    if (session.role === 'sindico') {
      params.push(session.tenantSlug);
      conditions.push(`tenant_slug = $${params.length}`);
    } else if (tenantFilter && tenantFilter !== 'todos') {
      params.push(tenantFilter);
      conditions.push(`tenant_slug = $${params.length}`);
    }

    if (adIdFilter && adIdFilter !== 'todos') {
      params.push(adIdFilter);
      conditions.push(`ad_id = $${params.length}`);
    }

    const { rows } = await query(
      `SELECT metric_date::text AS metric_date, tenant_slug, ad_type, ad_id,
              impressions, unique_sessions, clicks_total,
              clicks_whatsapp, clicks_phone, clicks_email,
              clicks_menu, clicks_flyer, clicks_banner
       FROM ad_metrics_daily
       WHERE ${conditions.join(' AND ')}
       ORDER BY metric_date ASC`,
      params
    );

    // Filter rows for advertiser ownership if role === 'anunciante'
    const scopedRows =
      session.role === 'anunciante'
        ? rows.filter((r) => {
            const meta = adMeta.get(`${r.ad_type}:${r.ad_id}`);
            return meta && meta.ownerUserId === session.id;
          })
        : rows;

    const channels: MetricsChannelCounts = {
      whatsapp: 0,
      phone: 0,
      email: 0,
      menu: 0,
      flyer: 0,
      banner: 0,
    };
    let impressions = 0;
    let uniqueSessions = 0;
    let clicksTotal = 0;

    const dailyMap = new Map<string, MetricsDailyPoint>();
    const adMap = new Map<string, MetricsAdRow>();
    const tenantMap = new Map<
      string,
      { tenantSlug: string; tenantName: string; impressions: number; clicksTotal: number }
    >();

    for (const r of scopedRows) {
      const imp = Number(r.impressions || 0);
      const uniq = Number(r.unique_sessions || 0);
      const clk = Number(r.clicks_total || 0);
      const wa = Number(r.clicks_whatsapp || 0);
      const ph = Number(r.clicks_phone || 0);
      const em = Number(r.clicks_email || 0);
      const mn = Number(r.clicks_menu || 0);
      const fl = Number(r.clicks_flyer || 0);
      const bn = Number(r.clicks_banner || 0);

      impressions += imp;
      uniqueSessions += uniq;
      clicksTotal += clk;
      channels.whatsapp += wa;
      channels.phone += ph;
      channels.email += em;
      channels.menu += mn;
      channels.flyer += fl;
      channels.banner += bn;

      const dKey = String(r.metric_date).slice(0, 10);
      const existingDaily = dailyMap.get(dKey) || {
        date: dKey,
        impressions: 0,
        uniqueSessions: 0,
        clicksTotal: 0,
      };
      existingDaily.impressions += imp;
      existingDaily.uniqueSessions += uniq;
      existingDaily.clicksTotal += clk;
      dailyMap.set(dKey, existingDaily);

      const adType = r.ad_type === 'banner' ? 'banner' : 'partner';
      const adId = String(r.ad_id);
      const tSlug = String(r.tenant_slug);
      const tName = TENANTS[tSlug]?.name || tSlug;
      const meta = adMeta.get(`${adType}:${adId}`);
      const adKey = `${adType}:${adId}:${tSlug}`;
      const existingAd = adMap.get(adKey) || {
        adType,
        adId,
        title: meta?.title || adId,
        tenantSlug: tSlug,
        tenantName: tName,
        impressions: 0,
        uniqueSessions: 0,
        clicksTotal: 0,
        ctr: 0,
        channels: { whatsapp: 0, phone: 0, email: 0, menu: 0, flyer: 0, banner: 0 },
        validUntil: meta?.validUntil,
      };
      existingAd.impressions += imp;
      existingAd.uniqueSessions += uniq;
      existingAd.clicksTotal += clk;
      existingAd.channels.whatsapp += wa;
      existingAd.channels.phone += ph;
      existingAd.channels.email += em;
      existingAd.channels.menu += mn;
      existingAd.channels.flyer += fl;
      existingAd.channels.banner += bn;
      adMap.set(adKey, existingAd);

      const existingTenant = tenantMap.get(tSlug) || {
        tenantSlug: tSlug,
        tenantName: tName,
        impressions: 0,
        clicksTotal: 0,
      };
      existingTenant.impressions += imp;
      existingTenant.clicksTotal += clk;
      tenantMap.set(tSlug, existingTenant);
    }

    const byAd = Array.from(adMap.values())
      .map((a) => ({
        ...a,
        ctr: a.impressions > 0 ? Number(((a.clicksTotal / a.impressions) * 100).toFixed(2)) : 0,
      }))
      .sort((a, b) => b.impressions - a.impressions || b.clicksTotal - a.clicksTotal);

    const byTenant = Array.from(tenantMap.values())
      .map((t) => ({
        ...t,
        ctr: t.impressions > 0 ? Number(((t.clicksTotal / t.impressions) * 100).toFixed(2)) : 0,
      }))
      .sort((a, b) => b.impressions - a.impressions);

    const ctr = impressions > 0 ? Number(((clicksTotal / impressions) * 100).toFixed(2)) : 0;

    // Accurate distinct session count from ad_events for the same filtered scope
    const evConditions: string[] = isAllPeriod
      ? ['1=1']
      : [`created_at >= CURRENT_DATE - ($1::int - 1)`];
    const evParams: unknown[] = isAllPeriod ? [] : [days];
    if (session.role === 'sindico') {
      evParams.push(session.tenantSlug);
      evConditions.push(`tenant_slug = $${evParams.length}`);
    } else if (tenantFilter && tenantFilter !== 'todos') {
      evParams.push(tenantFilter);
      evConditions.push(`tenant_slug = $${evParams.length}`);
    }
    if (adIdFilter && adIdFilter !== 'todos') {
      evParams.push(adIdFilter);
      evConditions.push(`ad_id = $${evParams.length}`);
    }
    if (session.role === 'anunciante') {
      const ownedIds = Array.from(adMeta.entries())
        .filter(([, meta]) => meta.ownerUserId === session.id)
        .map(([k]) => k.split(':')[1]);
      if (ownedIds.length > 0) {
        evParams.push(ownedIds);
        evConditions.push(`ad_id = ANY($${evParams.length}::text[])`);
      } else {
        evConditions.push('1=0');
      }
    }

    const distinctRes = await query(
      `SELECT COUNT(DISTINCT session_id)::int AS cnt FROM ad_events WHERE ${evConditions.join(' AND ')}`,
      evParams
    );
    const accurateUniqueSessions = Number(distinctRes.rows[0]?.cnt ?? uniqueSessions);

    return NextResponse.json({
      days: isAllPeriod ? 'all' : days,
      generatedAt: new Date().toISOString(),
      summary: {
        impressions,
        uniqueSessions: accurateUniqueSessions,
        clicksTotal,
        ctr,
        channels,
      },
      dailySeries: Array.from(dailyMap.values()),
      byAd,
      byTenant,
    });
  } catch (err) {
    console.error('GET /api/metrics/report error:', err);
    return NextResponse.json({ error: 'Erro ao gerar relatório de métricas.' }, { status: 500 });
  }
}

