import { NextRequest, NextResponse } from 'next/server';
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

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = getRequestSession(request);
  if (!session || (session.role !== 'storne_master' && session.role !== 'sindico')) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  const { id } = await params;
  const body = (await request.json()) as BeforeAfterItem;

  if (!isDbConfigured()) {
    return NextResponse.json({ item: { ...body, id } });
  }

  try {
    await ensureSchemaAndSeed();
    const tenantSlug = resolveTenantSlugFromId(body.tenantId || session.tenantSlug);
    const { rows } = await query(
      `UPDATE before_after_items
       SET tenant_slug = $1, title = $2, category = $3, subcategory = $4, description = $5,
           before_image_url = $6, after_image_url = $7, completion_date = $8, investment_value = $9,
           supplier_name = $10, duration_days = $11, detailed_report = $12, benefits_json = $13::jsonb,
           pdf_url = $14, video_url = $15, updated_at = NOW()
       WHERE id = $16
       RETURNING *`,
      [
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
        id,
      ]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: 'Registro não encontrado.' }, { status: 404 });
    }
    return NextResponse.json({ item: mapBeforeAfterRow(rows[0]) });
  } catch (err) {
    console.error('PUT /api/before-after/[id] error:', err);
    return NextResponse.json({ error: 'Erro ao atualizar obra.' }, { status: 500 });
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
    await query('DELETE FROM before_after_items WHERE id = $1', [id]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('DELETE /api/before-after/[id] error:', err);
    return NextResponse.json({ error: 'Erro ao excluir obra.' }, { status: 500 });
  }
}

