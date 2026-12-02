import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import {
  ensureSchemaAndSeed,
  INITIAL_BANNERS,
  isDbConfigured,
  mapBannerRow,
  query,
} from '@/lib/db';
import type { RotativeBannerItem } from '@/types/tenant';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!isDbConfigured()) {
    return NextResponse.json({ banners: INITIAL_BANNERS });
  }
  try {
    await ensureSchemaAndSeed();
    const { rows } = await query(
      'SELECT * FROM banners WHERE active = TRUE ORDER BY sort_order ASC, created_at DESC'
    );
    return NextResponse.json({ banners: rows.map(mapBannerRow) });
  } catch (err) {
    console.error('GET /api/banners error:', err);
    return NextResponse.json({ error: 'Erro ao listar banners.' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = getRequestSession(request);
  if (!session || (session.role !== 'storne_master' && session.role !== 'sindico')) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  const body = (await request.json()) as RotativeBannerItem;
  if (!body.title) {
    return NextResponse.json({ error: 'Título do banner é obrigatório.' }, { status: 400 });
  }

  const id = body.id || `banner-${Date.now()}`;
  if (!isDbConfigured()) {
    return NextResponse.json({ banner: { ...body, id } }, { status: 201 });
  }

  try {
    await ensureSchemaAndSeed();
    const { rows } = await query(
      `INSERT INTO banners (id, tenant_slug, owner_user_id, title, subtitle, image_url, link_url, badge, badge_color, bg_gradient, active, sort_order, expires_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, NOW())
       RETURNING *`,
      [
        id,
        body.tenantSlug || session.tenantSlug || 'damha1',
        body.ownerUserId || null,
        body.title,
        body.subtitle || null,
        body.imageUrl || null,
        body.linkUrl || null,
        body.badge || 'Patrocinador Oficial',
        body.badgeColor || 'bg-amber-400 text-slate-950',
        body.bgGradient || 'from-[#002D5A] via-blue-900 to-slate-950',
        body.active ?? true,
        body.sortOrder ?? 10,
        body.expiresAt || null,
      ]
    );
    return NextResponse.json({ banner: mapBannerRow(rows[0]) }, { status: 201 });
  } catch (err) {
    console.error('POST /api/banners error:', err);
    return NextResponse.json({ error: 'Erro ao criar banner.' }, { status: 500 });
  }
}

