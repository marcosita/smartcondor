import { NextRequest, NextResponse } from 'next/server';
import { MOCK_EVENTS } from '@/data/mockData';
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

export async function GET() {
  if (!isDbConfigured()) {
    return NextResponse.json({ events: MOCK_EVENTS });
  }
  try {
    await ensureSchemaAndSeed();
    const { rows } = await query('SELECT * FROM events ORDER BY event_date DESC, created_at DESC');
    return NextResponse.json({ events: rows.map(mapEventRow) });
  } catch (err) {
    console.error('GET /api/events error:', err);
    return NextResponse.json({ error: 'Erro ao listar eventos.' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = getRequestSession(request);
  if (!session || (session.role !== 'storne_master' && session.role !== 'sindico')) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  const body = (await request.json()) as CalendarEvent;
  if (!body.title || !body.date || !body.description) {
    return NextResponse.json({ error: 'Campos obrigatórios ausentes.' }, { status: 400 });
  }

  const id = body.id || `evt-${Date.now()}`;
  const tenantSlug = resolveTenantSlugFromId(body.tenantId || session.tenantSlug);

  if (!isDbConfigured()) {
    return NextResponse.json({ event: { ...body, id } }, { status: 201 });
  }

  try {
    await ensureSchemaAndSeed();
    const { rows } = await query(
      `INSERT INTO events (id, tenant_slug, title, type, subcategory, event_date, time, location, description, organizer, status, image_url, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, NOW())
       ON CONFLICT (id) DO UPDATE SET
         tenant_slug = EXCLUDED.tenant_slug,
         title = EXCLUDED.title,
         type = EXCLUDED.type,
         subcategory = EXCLUDED.subcategory,
         event_date = EXCLUDED.event_date,
         time = EXCLUDED.time,
         location = EXCLUDED.location,
         description = EXCLUDED.description,
         organizer = EXCLUDED.organizer,
         status = EXCLUDED.status,
         image_url = EXCLUDED.image_url,
         updated_at = NOW()
       RETURNING *`,
      [
        id,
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
      ]
    );
    return NextResponse.json({ event: mapEventRow(rows[0]) }, { status: 201 });
  } catch (err) {
    console.error('POST /api/events error:', err);
    return NextResponse.json({ error: 'Erro ao salvar evento.' }, { status: 500 });
  }
}

