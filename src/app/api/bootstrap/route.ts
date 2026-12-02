import { NextRequest, NextResponse } from 'next/server';
import { DEFAULT_AD_PRICING, TENANTS } from '@/config/tenants';
import { MOCK_BEFORE_AFTER, MOCK_EVENTS, MOCK_PARTNERS } from '@/data/mockData';
import { getRequestSession } from '@/lib/auth';
import {
  ensureSchemaAndSeed,
  INITIAL_BANNERS,
  isDbConfigured,
  mapBannerRow,
  mapBeforeAfterRow,
  mapEventRow,
  mapOccurrenceRow,
  mapPartnerRow,
  mapPlanRow,
  mapTenantRow,
  query,
} from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const user = getRequestSession(request);

  if (!isDbConfigured()) {
    return NextResponse.json({
      db: false,
      user,
      tenants: Object.values(TENANTS),
      events: MOCK_EVENTS,
      beforeAfterItems: MOCK_BEFORE_AFTER,
      partners: MOCK_PARTNERS,
      banners: INITIAL_BANNERS,
      adPricing: DEFAULT_AD_PRICING,
      occurrences: [],
    });
  }

  try {
    await ensureSchemaAndSeed();

    const [
      tenantsRes,
      eventsRes,
      baRes,
      partnersRes,
      bannersRes,
      plansRes,
    ] = await Promise.all([
      query('SELECT * FROM tenants ORDER BY slug ASC'),
      query('SELECT * FROM events ORDER BY event_date DESC, created_at DESC'),
      query('SELECT * FROM before_after_items ORDER BY created_at DESC'),
      query('SELECT * FROM partners WHERE active = TRUE ORDER BY created_at DESC'),
      query('SELECT * FROM banners WHERE active = TRUE ORDER BY sort_order ASC, created_at DESC'),
      query('SELECT * FROM ad_plans ORDER BY sort_order ASC, months ASC'),
    ]);

    const bannerPlans = plansRes.rows
      .filter((r) => r.plan_group === 'banner')
      .map(mapPlanRow);
    const clubPlans = plansRes.rows
      .filter((r) => r.plan_group === 'club')
      .map(mapPlanRow);

    let occurrences: ReturnType<typeof mapOccurrenceRow>[] = [];
    if (user && (user.role === 'storne_master' || user.role === 'sindico')) {
      const occRes = await query('SELECT * FROM ad_occurrences ORDER BY created_at DESC');
      occurrences = occRes.rows.map(mapOccurrenceRow);
    } else if (user && user.id) {
      const occRes = await query(
        'SELECT * FROM ad_occurrences WHERE owner_user_id = $1 ORDER BY created_at DESC',
        [user.id]
      );
      occurrences = occRes.rows.map(mapOccurrenceRow);
    }

    return NextResponse.json({
      db: true,
      user,
      tenants: tenantsRes.rows.map(mapTenantRow),
      events: eventsRes.rows.map(mapEventRow),
      beforeAfterItems: baRes.rows.map(mapBeforeAfterRow),
      partners: partnersRes.rows.map(mapPartnerRow),
      banners: bannersRes.rows.map(mapBannerRow),
      adPricing: {
        bannerPlans: bannerPlans.length > 0 ? bannerPlans : DEFAULT_AD_PRICING.bannerPlans,
        clubPlans: clubPlans.length > 0 ? clubPlans : DEFAULT_AD_PRICING.clubPlans,
      },
      occurrences,
    });
  } catch (err) {
    console.error('GET /api/bootstrap error:', err);
    return NextResponse.json({ error: 'Erro ao carregar dados do servidor.' }, { status: 500 });
  }
}

