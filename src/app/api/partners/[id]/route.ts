import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import {
  ensureSchemaAndSeed,
  isDbConfigured,
  mapPartnerRow,
  query,
  resolveTenantSlugFromId,
} from '@/lib/db';
import type { AdvantagePartner } from '@/types/tenant';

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
  const body = (await request.json()) as AdvantagePartner;

  if (!isDbConfigured()) {
    return NextResponse.json({ partner: { ...body, id } });
  }

  try {
    await ensureSchemaAndSeed();
    const tenantSlug = resolveTenantSlugFromId(body.tenantId || session.tenantSlug);
    const { rows } = await query(
      `UPDATE partners
       SET tenant_slug = $1, folder_category = $2, main_category = $3, subcategory = $4,
           name = $5, business_name = $6, description = $7, discount_badge = $8,
           phone = $9, email = $10, whatsapp_message = $11, contact_options_json = $12::jsonb,
           address = $13, instagram = $14, website = $15, image_url = $16,
           is_resident = $17, resident_street = $18, resident_lot = $19, valid_until = $20,
           updated_at = NOW()
       WHERE id = $21
       RETURNING *`,
      [
        tenantSlug,
        body.folderCategory,
        body.mainCategory || null,
        body.subcategory || null,
        body.name,
        body.businessName || body.name,
        body.description,
        body.discountBadge || null,
        body.phone || null,
        body.email || null,
        body.whatsappMessage || null,
        JSON.stringify(body.contactOptions || []),
        body.address || null,
        body.instagram || null,
        body.website || null,
        body.imageUrl || 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=600&q=80',
        Boolean(body.isResident),
        body.residentStreet || null,
        body.residentLot || null,
        body.validUntil || null,
        id,
      ]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: 'Parceiro não encontrado.' }, { status: 404 });
    }
    return NextResponse.json({ partner: mapPartnerRow(rows[0]) });
  } catch (err) {
    console.error('PUT /api/partners/[id] error:', err);
    return NextResponse.json({ error: 'Erro ao atualizar parceiro.' }, { status: 500 });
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
    await query('DELETE FROM partners WHERE id = $1', [id]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('DELETE /api/partners/[id] error:', err);
    return NextResponse.json({ error: 'Erro ao excluir parceiro.' }, { status: 500 });
  }
}

