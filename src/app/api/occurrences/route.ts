import { NextRequest, NextResponse } from 'next/server';
import { TENANTS } from '@/config/tenants';
import { getRequestSession } from '@/lib/auth';
import {
  ensureSchemaAndSeed,
  isDbConfigured,
  mapBannerRow,
  mapOccurrenceRow,
  mapPartnerRow,
  query,
  resolveTenantIdFromSlug,
} from '@/lib/db';
import type {
  AdvantagePartner,
  AdvantageSubcategory,
  AdSubmissionOccurrence,
  FolderCategory,
  RotativeBannerItem,
} from '@/types/tenant';

export const dynamic = 'force-dynamic';

const SUB_TO_FOLDER: Record<string, FolderCategory> = {
  desconto: 'ofertas',
  brinde: 'brindes',
  home_service: 'ofertas',
  sorteio: 'sorteios',
  cashback: 'cashback',
  fidelidade: 'cashback',
  empresa: 'servicos',
  profissional: 'indicador_morador',
};

export async function GET(request: NextRequest) {
  const session = getRequestSession(request);
  if (!session) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }
  if (!isDbConfigured()) {
    return NextResponse.json({ occurrences: [] });
  }

  try {
    await ensureSchemaAndSeed();
    if (session.role === 'storne_master' || session.role === 'sindico') {
      const { rows } = await query('SELECT * FROM ad_occurrences ORDER BY created_at DESC');
      return NextResponse.json({ occurrences: rows.map(mapOccurrenceRow) });
    }
    const { rows } = await query(
      'SELECT * FROM ad_occurrences WHERE owner_user_id = $1 ORDER BY created_at DESC',
      [session.id || '']
    );
    return NextResponse.json({ occurrences: rows.map(mapOccurrenceRow) });
  } catch (err) {
    console.error('GET /api/occurrences error:', err);
    return NextResponse.json({ error: 'Erro ao listar ocorrências.' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = getRequestSession(request);
  const body = (await request.json()) as AdSubmissionOccurrence & { discountBadge?: string };

  if (!body.advertiserName || !body.businessName || !body.adFormat) {
    return NextResponse.json({ error: 'Dados do anúncio incompletos.' }, { status: 400 });
  }

  const nowMs = Date.now();
  const id = body.id || `occ-${nowMs}`;
  const protocol =
    body.protocol ||
    `STR-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
  const tenantSlug = body.tenantSlug && TENANTS[body.tenantSlug] ? body.tenantSlug : 'damha1';
  const tenantName = body.tenantName || TENANTS[tenantSlug]?.name || 'Residencial Damha 1';
  const ownerUserId = body.ownerUserId || session?.id || null;

  let linkedPartner: AdvantagePartner | undefined;
  let linkedBanner: RotativeBannerItem | undefined;

  if (body.adFormat !== 'banner') {
    const partnerId = body.linkedPartnerId || `part-${nowMs}`;
    const sub = (body.subcategory || 'desconto') as AdvantageSubcategory;
    const folderCategory: FolderCategory =
      SUB_TO_FOLDER[sub] || (body.adFormat === 'indicacao' ? 'servicos' : 'ofertas');
    const phoneOpt = body.contactOptions?.find((o) => o.type === 'phone' || o.type === 'whatsapp');
    const emailOpt = body.contactOptions?.find((o) => o.type === 'email');
    const menuOpt = body.contactOptions?.find((o) => o.type === 'menu_link');

    linkedPartner = {
      id: partnerId,
      tenantId: resolveTenantIdFromSlug(tenantSlug),
      ownerUserId: ownerUserId || undefined,
      folderCategory,
      mainCategory: body.adFormat,
      subcategory: sub,
      name: body.businessName,
      businessName: body.advertiserName,
      description: body.description || `Anúncio publicado em ${tenantName}.`,
      discountBadge:
        body.discountBadge ||
        (body.profile === 'morador' ? 'Morador Verificado' : 'Parceiro Oficial'),
      phone: phoneOpt?.value,
      email: emailOpt?.value,
      whatsappMessage: `Olá! Sou morador do ${tenantName} e vi seu anúncio no Clube de Vantagens.`,
      contactOptions: body.contactOptions || [],
      website: menuOpt?.value,
      imageUrl:
        body.artPreviewUrl ||
        'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=600&q=80',
      isResident: body.profile === 'morador',
      residentStreet: body.residentStreet,
      residentLot: body.residentStreet,
      validUntil: body.expiresAt,
      rating: 5.0,
    };
  } else {
    const bannerId = body.linkedBannerId || `banner-${nowMs}`;
    const menuOpt = body.contactOptions?.find((o) => o.type === 'menu_link');
    const waOpt = body.contactOptions?.find((o) => o.type === 'whatsapp');
    const cleanWa = waOpt?.value.replace(/\D/g, '');
    const waUrl = cleanWa
      ? `https://wa.me/${cleanWa.startsWith('55') ? cleanWa : `55${cleanWa}`}`
      : undefined;

    linkedBanner = {
      id: bannerId,
      tenantSlug,
      ownerUserId: ownerUserId || undefined,
      title: body.businessName,
      subtitle:
        body.description ||
        `Parceiro oficial em ${tenantName} • ${body.planLabel}`,
      imageUrl: body.artPreviewUrl || '',
      linkUrl: menuOpt?.value || waUrl || '',
      badge: 'Patrocinador Oficial',
      badgeColor: 'bg-amber-400 text-slate-950',
      bgGradient: 'from-[#002D5A] via-blue-900 to-slate-950',
      active: body.status !== 'aguardando_aprovacao',
      sortOrder: 5,
      expiresAt: body.expiresAt,
    };
  }

  if (!isDbConfigured()) {
    const occ: AdSubmissionOccurrence = {
      ...body,
      id,
      protocol,
      tenantSlug,
      tenantName,
      ownerUserId: ownerUserId || undefined,
      linkedPartnerId: linkedPartner?.id,
      linkedBannerId: linkedBanner?.id,
    };
    return NextResponse.json(
      { occurrence: occ, partner: linkedPartner, banner: linkedBanner },
      { status: 201 }
    );
  }

  try {
    await ensureSchemaAndSeed();

    if (linkedPartner) {
      await query(
        `INSERT INTO partners (id, tenant_slug, owner_user_id, folder_category, main_category, subcategory, name, business_name, description, discount_badge, phone, email, whatsapp_message, contact_options_json, website, image_url, is_resident, resident_street, resident_lot, rating, valid_until, active, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14::jsonb, $15, $16, $17, $18, $19, $20, $21, $22, NOW())`,
        [
          linkedPartner.id,
          tenantSlug,
          ownerUserId,
          linkedPartner.folderCategory,
          linkedPartner.mainCategory || null,
          linkedPartner.subcategory || null,
          linkedPartner.name,
          linkedPartner.businessName,
          linkedPartner.description,
          linkedPartner.discountBadge || null,
          linkedPartner.phone || null,
          linkedPartner.email || null,
          linkedPartner.whatsappMessage || null,
          JSON.stringify(linkedPartner.contactOptions || []),
          linkedPartner.website || null,
          linkedPartner.imageUrl,
          linkedPartner.isResident,
          linkedPartner.residentStreet || null,
          linkedPartner.residentLot || null,
          linkedPartner.rating ?? 5.0,
          linkedPartner.validUntil || null,
          body.status !== 'aguardando_aprovacao',
        ]
      );
    }

    if (linkedBanner) {
      await query(
        `INSERT INTO banners (id, tenant_slug, owner_user_id, title, subtitle, image_url, link_url, badge, badge_color, bg_gradient, active, sort_order, expires_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, NOW())`,
        [
          linkedBanner.id,
          tenantSlug,
          ownerUserId,
          linkedBanner.title,
          linkedBanner.subtitle || null,
          linkedBanner.imageUrl || null,
          linkedBanner.linkUrl || null,
          linkedBanner.badge || null,
          linkedBanner.badgeColor || null,
          linkedBanner.bgGradient || null,
          linkedBanner.active,
          linkedBanner.sortOrder,
          linkedBanner.expiresAt || null,
        ]
      );
    }

    const { rows } = await query(
      `INSERT INTO ad_occurrences (id, protocol, created_at_br, expires_at_br, status, profile, tenant_slug, tenant_name, ad_format, subcategory, plan_label, months, amount, payment_method, advertiser_name, business_name, document_cpf_cnpj, resident_street, contact_options_json, description, art_file_name, art_preview_url, owner_user_id, linked_partner_id, linked_banner_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19::jsonb, $20, $21, $22, $23, $24, $25)
       RETURNING *`,
      [
        id,
        protocol,
        body.createdAt,
        body.expiresAt,
        body.status || 'ativo',
        body.profile,
        tenantSlug,
        tenantName,
        body.adFormat,
        body.subcategory || null,
        body.planLabel,
        Number(body.months || 3),
        Number(body.amount || 0),
        body.paymentMethod || 'pix',
        body.advertiserName,
        body.businessName,
        body.documentCpfCnpj || null,
        body.residentStreet || null,
        JSON.stringify(body.contactOptions || []),
        body.description || null,
        body.artFileName || null,
        body.artPreviewUrl || null,
        ownerUserId,
        linkedPartner?.id || null,
        linkedBanner?.id || null,
      ]
    );

    const savedOcc = mapOccurrenceRow(rows[0]);
    let partnerOut = linkedPartner;
    let bannerOut = linkedBanner;

    if (linkedPartner) {
      const pRes = await query('SELECT * FROM partners WHERE id = $1', [linkedPartner.id]);
      if (pRes.rows[0]) partnerOut = mapPartnerRow(pRes.rows[0]);
    }
    if (linkedBanner) {
      const bRes = await query('SELECT * FROM banners WHERE id = $1', [linkedBanner.id]);
      if (bRes.rows[0]) bannerOut = mapBannerRow(bRes.rows[0]);
    }

    return NextResponse.json(
      { occurrence: savedOcc, partner: partnerOut, banner: bannerOut },
      { status: 201 }
    );
  } catch (err) {
    console.error('POST /api/occurrences error:', err);
    return NextResponse.json({ error: 'Erro ao registrar ocorrência.' }, { status: 500 });
  }
}

