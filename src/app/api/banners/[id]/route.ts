import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import { ensureSchemaAndSeed, isDbConfigured, mapBannerRow, query } from '@/lib/db';
import type { RotativeBannerItem } from '@/types/tenant';

export const dynamic = 'force-dynamic';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = getRequestSession(request);
  if (!session || (session.role !== 'storne_master' && session.role !== 'sindico')) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  const { id } = await params;
  const body = (await request.json()) as Partial<RotativeBannerItem>;

  if (!isDbConfigured()) {
    return NextResponse.json({ banner: { ...body, id } });
  }

  try {
    await ensureSchemaAndSeed();
    const { rows } = await query(
      `UPDATE banners
       SET title = COALESCE($1, title),
           subtitle = COALESCE($2, subtitle),
           image_url = COALESCE($3, image_url),
           link_url = COALESCE($4, link_url),
           active = COALESCE($5, active),
           sort_order = COALESCE($6, sort_order),
           updated_at = NOW()
       WHERE id = $7
       RETURNING *`,
      [
        body.title ?? null,
        body.subtitle ?? null,
        body.imageUrl ?? null,
        body.linkUrl ?? null,
        body.active ?? null,
        body.sortOrder ?? null,
        id,
      ]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: 'Banner não encontrado.' }, { status: 404 });
    }
    return NextResponse.json({ banner: mapBannerRow(rows[0]) });
  } catch (err) {
    console.error('PUT /api/banners/[id] error:', err);
    return NextResponse.json({ error: 'Erro ao atualizar banner.' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = getRequestSession(request);
  if (!session || (session.role !== 'storne_master' && session.role !== 'sindico')) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  const { id } = await params;
  if (!isDbConfigured()) {
    return NextResponse.json({ ok: true });
  }

  try {
    await ensureSchemaAndSeed();
    await query('DELETE FROM banners WHERE id = $1', [id]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('DELETE /api/banners/[id] error:', err);
    return NextResponse.json({ error: 'Erro ao excluir banner.' }, { status: 500 });
  }
}

