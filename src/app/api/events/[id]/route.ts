import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import {
  ensureSchemaAndSeed,
  isDbConfigured,
  mapEventRow,
  query,
  resolveTenantSlugFromId,
} from '@/lib/db';
import type { CalendarEvent } from '@/types/tenant';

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
  const body = (await request.json()) as CalendarEvent;

  if (!isDbConfigured()) {
    return NextResponse.json({ event: { ...body, id } });
  }

  try {
    await ensureSchemaAndSeed();
    const tenantSlug = resolveTenantSlugFromId(body.tenantId || session.tenantSlug);
    const { rows } = await query(
      `UPDATE events
       SET tenant_slug = $1, title = $2, type = $3, subcategory = $4, event_date = $5,
           time = $6, location = $7, description = $8, organizer = $9, status = $10,
           image_url = $11, updated_at = NOW()
       WHERE id = $12
       RETURNING *`,
      [
        tenantSlug,
        body.title,
        body.type || 'evento',
        body.subcategory || null,
        body.date,
        body.time || null,
        body.location || null,
        body.description,
        body.organizer || null,
        body.status || 'agendado',
        body.imageUrl || null,
        id,
      ]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: 'Evento não encontrado.' }, { status: 404 });
    }
    return NextResponse.json({ event: mapEventRow(rows[0]) });
  } catch (err) {
    console.error('PUT /api/events/[id] error:', err);
    return NextResponse.json({ error: 'Erro ao atualizar evento.' }, { status: 500 });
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
    await query('DELETE FROM events WHERE id = $1', [id]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('DELETE /api/events/[id] error:', err);
    return NextResponse.json({ error: 'Erro ao excluir evento.' }, { status: 500 });
  }
}

