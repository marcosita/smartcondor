import { NextRequest, NextResponse } from 'next/server';
import { MOCK_PARTNERS } from '@/data/mockData';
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

export async function GET() {
  if (!isDbConfigured()) {
    return NextResponse.json({ partners: MOCK_PARTNERS });
  }
  try {
    await ensureSchemaAndSeed();
    const { rows } = await query('SELECT * FROM partners WHERE active = TRUE ORDER BY created_at DESC');
    return NextResponse.json({ partners: rows.map(mapPartnerRow) });
  } catch (err) {
    console.error('GET /api/partners error:', err);
    return NextResponse.json({ error: 'Erro ao listar parceiros.' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = getRequestSession(request);
  if (!session || (session.role !== 'storne_master' && session.role !== 'sindico')) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  const body = (await request.json()) as AdvantagePartner;
  if (!body.name || !body.description) {
    return NextResponse.json({ error: 'Campos obrigatórios ausentes.' }, { status: 400 });
  }

  const id = body.id || `part-${Date.now()}`;
  const tenantSlug = resolveTenantSlugFromId(body.tenantId || session.tenantSlug);

  if (!isDbConfigured()) {
    return NextResponse.json({ partner: { ...body, id } }, { status: 201 });
  }

  try {
    await ensureSchemaAndSeed();
    const { rows } = await query(
      `INSERT INTO partners (id, tenant_slug, owner_user_id, folder_category, main_category, subcategory, name, business_name, description, discount_badge, phone, email, whatsapp_message, contact_options_json, address, instagram, website, image_url, is_resident, resident_street, resident_lot, rating, valid_until, active, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14::jsonb, $15, $16, $17, $18, $19, $20, $21, $22, $23, TRUE, NOW())
       ON CONFLICT (id) DO UPDATE SET
         tenant_slug = EXCLUDED.tenant_slug,
         folder_category = EXCLUDED.folder_category,
         main_category = EXCLUDED.main_category,
         subcategory = EXCLUDED.subcategory,
         name = EXCLUDED.name,
         business_name = EXCLUDED.business_name,
         description = EXCLUDED.description,
         discount_badge = EXCLUDED.discount_badge,
         phone = EXCLUDED.phone,
         email = EXCLUDED.email,
         whatsapp_message = EXCLUDED.whatsapp_message,
         contact_options_json = EXCLUDED.contact_options_json,
         address = EXCLUDED.address,
         instagram = EXCLUDED.instagram,
         website = EXCLUDED.website,
         image_url = EXCLUDED.image_url,
         is_resident = EXCLUDED.is_resident,
         resident_street = EXCLUDED.resident_street,
         resident_lot = EXCLUDED.resident_lot,
         valid_until = EXCLUDED.valid_until,
         updated_at = NOW()
       RETURNING *`,
      [
        id,
        tenantSlug,
        body.ownerUserId || null,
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
        body.rating ?? 5.0,
        body.validUntil || null,
      ]
    );
    return NextResponse.json({ partner: mapPartnerRow(rows[0]) }, { status: 201 });
  } catch (err) {
    console.error('POST /api/partners error:', err);
    return NextResponse.json({ error: 'Erro ao salvar parceiro.' }, { status: 500 });
  }
}

