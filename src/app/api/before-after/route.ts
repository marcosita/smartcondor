import { NextRequest, NextResponse } from 'next/server';
import { MOCK_BEFORE_AFTER } from '@/data/mockData';
import { getRequestSession } from '@/lib/auth';
import {
  ensureSchemaAndSeed,
  isDbConfigured,
  mapBeforeAfterRow,
  query,
  resolveTenantSlugFromId,
} from '@/lib/db';
import type { BeforeAfterItem } from '@/types/tenant';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!isDbConfigured()) {
    return NextResponse.json({ items: MOCK_BEFORE_AFTER });
  }
  try {
    await ensureSchemaAndSeed();
    const { rows } = await query('SELECT * FROM before_after_items ORDER BY created_at DESC');
    return NextResponse.json({ items: rows.map(mapBeforeAfterRow) });
  } catch (err) {
    console.error('GET /api/before-after error:', err);
    return NextResponse.json({ error: 'Erro ao listar obras.' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = getRequestSession(request);
  if (!session || (session.role !== 'storne_master' && session.role !== 'sindico')) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  const body = (await request.json()) as BeforeAfterItem;
  if (!body.title || !body.description) {
    return NextResponse.json({ error: 'Campos obrigatórios ausentes.' }, { status: 400 });
  }

  const id = body.id || `ba-${Date.now()}`;
  const tenantSlug = resolveTenantSlugFromId(body.tenantId || session.tenantSlug);

  if (!isDbConfigured()) {
    return NextResponse.json({ item: { ...body, id } }, { status: 201 });
  }

  try {
    await ensureSchemaAndSeed();
    const { rows } = await query(
      `INSERT INTO before_after_items (id, tenant_slug, title, category, subcategory, description, before_image_url, after_image_url, completion_date, investment_value, supplier_name, duration_days, detailed_report, benefits_json, pdf_url, video_url, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14::jsonb, $15, $16, NOW())
       ON CONFLICT (id) DO UPDATE SET
         tenant_slug = EXCLUDED.tenant_slug,
         title = EXCLUDED.title,
         category = EXCLUDED.category,
         subcategory = EXCLUDED.subcategory,
         description = EXCLUDED.description,
         before_image_url = EXCLUDED.before_image_url,
         after_image_url = EXCLUDED.after_image_url,
         completion_date = EXCLUDED.completion_date,
         investment_value = EXCLUDED.investment_value,
         supplier_name = EXCLUDED.supplier_name,
         duration_days = EXCLUDED.duration_days,
         detailed_report = EXCLUDED.detailed_report,
         benefits_json = EXCLUDED.benefits_json,
         pdf_url = EXCLUDED.pdf_url,
         video_url = EXCLUDED.video_url,
         updated_at = NOW()
       RETURNING *`,
      [
        id,
        tenantSlug,
        body.title,
        body.category || 'Infraestrutura',
        body.subcategory || null,
        body.description,
        body.beforeImageUrl || '',
        body.afterImageUrl || '',
        body.completionDate || '',
        Number(body.investmentValue || 0),
        body.supplierName || '',
        Number(body.durationDays || 0),
        body.detailedReport || null,
        JSON.stringify(body.benefitsList || []),
        body.pdfUrl || null,
        body.videoUrl || null,
      ]
    );
    return NextResponse.json({ item: mapBeforeAfterRow(rows[0]) }, { status: 201 });
  } catch (err) {
    console.error('POST /api/before-after error:', err);
    return NextResponse.json({ error: 'Erro ao salvar obra.' }, { status: 500 });
  }
}

