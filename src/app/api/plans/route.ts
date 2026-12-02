import { NextRequest, NextResponse } from 'next/server';
import { DEFAULT_AD_PRICING } from '@/config/tenants';
import { getRequestSession } from '@/lib/auth';
import { ensureSchemaAndSeed, isDbConfigured, mapPlanRow, query } from '@/lib/db';
import type { AdPricingConfig } from '@/types/tenant';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!isDbConfigured()) {
    return NextResponse.json(DEFAULT_AD_PRICING);
  }
  try {
    await ensureSchemaAndSeed();
    const { rows } = await query('SELECT * FROM ad_plans ORDER BY sort_order ASC, months ASC');
    return NextResponse.json({
      bannerPlans: rows.filter((r) => r.plan_group === 'banner').map(mapPlanRow),
      clubPlans: rows.filter((r) => r.plan_group === 'club').map(mapPlanRow),
    });
  } catch (err) {
    console.error('GET /api/plans error:', err);
    return NextResponse.json({ error: 'Erro ao buscar planos.' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const session = getRequestSession(request);
  if (!session || (session.role !== 'storne_master' && session.role !== 'sindico')) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  const body = (await request.json()) as AdPricingConfig;
  if (!Array.isArray(body.bannerPlans) || !Array.isArray(body.clubPlans)) {
    return NextResponse.json({ error: 'Estrutura de planos inválida.' }, { status: 400 });
  }

  if (!isDbConfigured()) {
    return NextResponse.json(body);
  }

  try {
    await ensureSchemaAndSeed();
    await query('DELETE FROM ad_plans');

    let order = 1;
    for (const plan of body.bannerPlans) {
      await query(
        `INSERT INTO ad_plans (id, plan_group, label, months, price, active, sort_order, updated_at)
         VALUES ($1, 'banner', $2, $3, $4, $5, $6, NOW())`,
        [
          plan.id || `banner-${Date.now()}-${order}`,
          String(plan.label),
          Number(plan.months) || 1,
          Number(plan.price) || 0,
          plan.active ?? true,
          order++,
        ]
      );
    }

    order = 1;
    for (const plan of body.clubPlans) {
      await query(
        `INSERT INTO ad_plans (id, plan_group, label, months, price, active, sort_order, updated_at)
         VALUES ($1, 'club', $2, $3, $4, $5, $6, NOW())`,
        [
          plan.id || `club-${Date.now()}-${order}`,
          String(plan.label),
          Number(plan.months) || 1,
          Number(plan.price) || 0,
          plan.active ?? true,
          order++,
        ]
      );
    }

    return NextResponse.json(body);
  } catch (err) {
    console.error('PUT /api/plans error:', err);
    return NextResponse.json({ error: 'Erro ao salvar planos.' }, { status: 500 });
  }
}

