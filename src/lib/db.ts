import { Pool, QueryResultRow } from 'pg';
import { DEFAULT_AD_PRICING, TENANTS } from '@/config/tenants';
import { MOCK_BEFORE_AFTER, MOCK_EVENTS, MOCK_PARTNERS } from '@/data/mockData';
import { hashPassword } from '@/lib/auth';
import type {
  AdPlanPriceEntry,
  AdSubmissionOccurrence,
  AdvantagePartner,
  BeforeAfterItem,
  CalendarEvent,
  RotativeBannerItem,
  Tenant,
} from '@/types/tenant';

declare global {
  var __stornePgPool: Pool | undefined;
  var __storneSchemaInitPromise: Promise<void> | undefined;
}

export function isDbConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

export function getPool(): Pool {
  if (!isDbConfigured()) {
    throw new Error('DATABASE_URL is not configured');
  }
  if (!globalThis.__stornePgPool) {
    globalThis.__stornePgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 10,
      idleTimeoutMillis: 30_000,
    });
  }
  return globalThis.__stornePgPool;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  sql: string,
  params: unknown[] = []
): Promise<{ rows: T[]; rowCount: number }> {
  const pool = getPool();
  const res = await pool.query<T>(sql, params);
  return { rows: res.rows, rowCount: res.rowCount ?? 0 };
}

export function resolveTenantSlugFromId(tenantIdOrSlug?: string): string {
  if (!tenantIdOrSlug) return 'damha1';
  if (TENANTS[tenantIdOrSlug]) return tenantIdOrSlug;
  const found = Object.values(TENANTS).find((t) => t.id === tenantIdOrSlug);
  return found ? found.slug : 'damha1';
}

export function resolveTenantIdFromSlug(slug: string): string {
  return TENANTS[slug]?.id || 'damha-1-araraquara';
}

export const INITIAL_BANNERS: RotativeBannerItem[] = [
  {
    id: 'banner-bz',
    tenantSlug: 'damha1',
    ownerUserId: 'user-anunciante-bz',
    title: 'BZ Seguros — Betioli e Zanella',
    subtitle: 'Seguros Residencial, Auto de Alto Padrão e Vida com até 20% OFF exclusivo para condôminos.',
    imageUrl: '/images/banners/bz-seguros.jpg',
    linkUrl: 'https://storne.com.br',
    badge: 'Patrocinador Oficial',
    badgeColor: 'bg-amber-400 text-slate-950',
    bgGradient: 'from-slate-900 to-[#002D5A]',
    active: true,
    sortOrder: 1,
    expiresAt: '31/12/2026',
  },
  {
    id: 'banner-tijuca',
    tenantSlug: 'damha1',
    title: 'Tijuca Parrilla & Gastronomia Nobre',
    subtitle: '15% de desconto no cardápio de carnes nobres + sobremesa cortesia para famílias do condomínio.',
    imageUrl: '',
    linkUrl: 'https://storne.com.br',
    badge: 'Gastronomia Nobre',
    badgeColor: 'bg-orange-500 text-white',
    bgGradient: 'from-amber-950 via-stone-900 to-orange-950',
    active: true,
    sortOrder: 2,
    expiresAt: '31/12/2026',
  },
  {
    id: 'banner-morador',
    tenantSlug: 'damha1',
    title: 'Guia de Profissionais Moradores',
    subtitle: 'Contrate médicos, dentistas, arquitetos e advogados que moram no seu condomínio com benefícios.',
    imageUrl: '',
    linkUrl: '',
    badge: 'Comunidade & Apoio',
    badgeColor: 'bg-purple-600 text-white',
    bgGradient: 'from-purple-950 via-slate-900 to-indigo-950',
    active: true,
    sortOrder: 3,
  },
  {
    id: 'banner-anuncie',
    tenantSlug: 'damha1',
    title: 'Anuncie sua Empresa ou Serviço Aqui!',
    subtitle: 'Formato reto 1200×400 px • Alcance direto para moradores qualificados.',
    imageUrl: '',
    linkUrl: '',
    badge: 'Espaço Publicitário',
    badgeColor: 'bg-emerald-500 text-white',
    bgGradient: 'from-[#002D5A] via-blue-900 to-slate-950',
    active: true,
    sortOrder: 4,
  },
];

async function initAndSeedInternal(): Promise<void> {
  if (!isDbConfigured()) return;

  await query(`
    CREATE TABLE IF NOT EXISTS tenants (
      slug TEXT PRIMARY KEY,
      id TEXT NOT NULL,
      short_name TEXT NOT NULL,
      name TEXT NOT NULL,
      association_name TEXT NOT NULL,
      city TEXT NOT NULL,
      state TEXT NOT NULL,
      resident_count INT NOT NULL DEFAULT 0,
      unit_count INT NOT NULL DEFAULT 0,
      welcome_message TEXT NOT NULL,
      show_council_presentation BOOLEAN NOT NULL DEFAULT TRUE,
      config_json JSONB NOT NULL DEFAULT '{}'::jsonb,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      tenant_slug TEXT NOT NULL,
      unit TEXT,
      phone TEXT,
      password_hash TEXT NOT NULL,
      sindico_token TEXT,
      active BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      tenant_slug TEXT NOT NULL,
      title TEXT NOT NULL,
      type TEXT NOT NULL,
      subcategory TEXT,
      event_date TEXT NOT NULL,
      time TEXT,
      location TEXT,
      description TEXT NOT NULL,
      organizer TEXT,
      status TEXT,
      image_url TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS before_after_items (
      id TEXT PRIMARY KEY,
      tenant_slug TEXT NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      subcategory TEXT,
      description TEXT NOT NULL,
      before_image_url TEXT,
      after_image_url TEXT,
      completion_date TEXT,
      investment_value NUMERIC NOT NULL DEFAULT 0,
      supplier_name TEXT,
      duration_days INT NOT NULL DEFAULT 0,
      detailed_report TEXT,
      benefits_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      pdf_url TEXT,
      video_url TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS partners (
      id TEXT PRIMARY KEY,
      tenant_slug TEXT NOT NULL,
      owner_user_id TEXT,
      folder_category TEXT NOT NULL,
      main_category TEXT,
      subcategory TEXT,
      name TEXT NOT NULL,
      business_name TEXT NOT NULL,
      description TEXT NOT NULL,
      discount_badge TEXT,
      phone TEXT,
      email TEXT,
      whatsapp_message TEXT,
      contact_options_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      address TEXT,
      instagram TEXT,
      website TEXT,
      image_url TEXT NOT NULL,
      is_resident BOOLEAN NOT NULL DEFAULT FALSE,
      resident_street TEXT,
      resident_lot TEXT,
      rating NUMERIC DEFAULT 5.0,
      valid_until TEXT,
      active BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS banners (
      id TEXT PRIMARY KEY,
      tenant_slug TEXT NOT NULL,
      owner_user_id TEXT,
      title TEXT NOT NULL,
      subtitle TEXT,
      image_url TEXT,
      link_url TEXT,
      badge TEXT,
      badge_color TEXT,
      bg_gradient TEXT,
      active BOOLEAN NOT NULL DEFAULT TRUE,
      sort_order INT NOT NULL DEFAULT 0,
      expires_at TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS ad_plans (
      id TEXT PRIMARY KEY,
      plan_group TEXT NOT NULL,
      label TEXT NOT NULL,
      months INT NOT NULL,
      price NUMERIC NOT NULL,
      active BOOLEAN NOT NULL DEFAULT TRUE,
      sort_order INT NOT NULL DEFAULT 0,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS ad_occurrences (
      id TEXT PRIMARY KEY,
      protocol TEXT UNIQUE NOT NULL,
      created_at_br TEXT NOT NULL,
      expires_at_br TEXT NOT NULL,
      status TEXT NOT NULL,
      profile TEXT NOT NULL,
      tenant_slug TEXT NOT NULL,
      tenant_name TEXT NOT NULL,
      ad_format TEXT NOT NULL,
      subcategory TEXT,
      plan_label TEXT NOT NULL,
      months INT NOT NULL,
      amount NUMERIC NOT NULL DEFAULT 0,
      payment_method TEXT NOT NULL,
      advertiser_name TEXT NOT NULL,
      business_name TEXT NOT NULL,
      document_cpf_cnpj TEXT,
      resident_street TEXT,
      contact_options_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      description TEXT,
      art_file_name TEXT,
      art_preview_url TEXT,
      owner_user_id TEXT,
      linked_partner_id TEXT,
      linked_banner_id TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS ad_events (
      id BIGSERIAL PRIMARY KEY,
      tenant_slug TEXT NOT NULL,
      ad_type TEXT NOT NULL,
      ad_id TEXT NOT NULL,
      event_type TEXT NOT NULL,
      session_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_ad_events_lookup
      ON ad_events (ad_type, ad_id, created_at);

    CREATE INDEX IF NOT EXISTS idx_ad_events_dedup
      ON ad_events (session_hash, ad_type, ad_id, event_type, created_at);

    CREATE TABLE IF NOT EXISTS ad_metrics_daily (
      metric_date DATE NOT NULL,
      tenant_slug TEXT NOT NULL,
      ad_type TEXT NOT NULL,
      ad_id TEXT NOT NULL,
      impressions INT NOT NULL DEFAULT 0,
      unique_sessions INT NOT NULL DEFAULT 0,
      clicks_total INT NOT NULL DEFAULT 0,
      clicks_whatsapp INT NOT NULL DEFAULT 0,
      clicks_phone INT NOT NULL DEFAULT 0,
      clicks_email INT NOT NULL DEFAULT 0,
      clicks_menu INT NOT NULL DEFAULT 0,
      clicks_flyer INT NOT NULL DEFAULT 0,
      clicks_banner INT NOT NULL DEFAULT 0,
      PRIMARY KEY (metric_date, tenant_slug, ad_type, ad_id)
    );
  `);

  // Seed tenants
  const tenantCount = await query<{ c: string }>('SELECT COUNT(*)::text AS c FROM tenants');
  if (Number(tenantCount.rows[0]?.c || 0) === 0) {
    for (const t of Object.values(TENANTS)) {
      await query(
        `INSERT INTO tenants (slug, id, short_name, name, association_name, city, state, resident_count, unit_count, welcome_message, show_council_presentation, config_json)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12::jsonb)
         ON CONFLICT (slug) DO NOTHING`,
        [
          t.slug,
          t.id,
          t.shortName,
          t.name,
          t.associationName,
          t.city,
          t.state,
          t.residentCount,
          t.unitCount,
          t.welcomeMessage,
          t.showCouncilPresentation ?? true,
          JSON.stringify({
            logoSvgType: t.logoSvgType,
            theme: t.theme,
            emergencyContacts: t.emergencyContacts,
            widgetSettings: t.widgetSettings,
          }),
        ]
      );
    }
  }

  // Seed users
  const usersCount = await query<{ c: string }>('SELECT COUNT(*)::text AS c FROM users');
  if (Number(usersCount.rows[0]?.c || 0) === 0) {
    const defaultPwdHash = hashPassword('storne2026');
    const seedUsers = [
      {
        id: 'user-master',
        email: 'admin@storne.com.br',
        name: 'Storne Master',
        role: 'storne_master',
        tenantSlug: 'damha1',
        unit: null,
        phone: '(16) 99999-1444',
        sindicoToken: null,
      },
      {
        id: 'user-sindico-damha1',
        email: 'sindico@damha1.com.br',
        name: 'Síndico Oficial',
        role: 'sindico',
        tenantSlug: 'damha1',
        unit: 'Administração Damha 1',
        phone: '(16) 3333-1002',
        sindicoToken: '1234',
      },
      {
        id: 'user-anunciante-bz',
        email: 'anunciante@bzseguros.com.br',
        name: 'BZ Seguros',
        role: 'anunciante',
        tenantSlug: 'damha1',
        unit: null,
        phone: '(16) 99777-1444',
        sindicoToken: null,
      },
      {
        id: 'user-morador-demo',
        email: 'morador@damha1.com.br',
        name: 'Marcos Lima',
        role: 'morador',
        tenantSlug: 'damha1',
        unit: 'Alameda das Acácias, Lote 14',
        phone: '(16) 99777-1234',
        sindicoToken: null,
      },
    ];
    for (const u of seedUsers) {
      await query(
        `INSERT INTO users (id, email, name, role, tenant_slug, unit, phone, password_hash, sindico_token)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         ON CONFLICT (email) DO NOTHING`,
        [
          u.id,
          u.email,
          u.name,
          u.role,
          u.tenantSlug,
          u.unit,
          u.phone,
          defaultPwdHash,
          u.sindicoToken,
        ]
      );
    }
  }

  // Seed events
  const eventsCount = await query<{ c: string }>('SELECT COUNT(*)::text AS c FROM events');
  if (Number(eventsCount.rows[0]?.c || 0) === 0) {
    for (const ev of MOCK_EVENTS) {
      await query(
        `INSERT INTO events (id, tenant_slug, title, type, subcategory, event_date, time, location, description, organizer, status, image_url)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
         ON CONFLICT (id) DO NOTHING`,
        [
          ev.id,
          resolveTenantSlugFromId(ev.tenantId),
          ev.title,
          ev.type,
          ev.subcategory || null,
          ev.date,
          ev.time || null,
          ev.location || null,
          ev.description,
          ev.organizer || null,
          ev.status || 'agendado',
          ev.imageUrl || null,
        ]
      );
    }
  }

  // Seed before/after items
  const baCount = await query<{ c: string }>('SELECT COUNT(*)::text AS c FROM before_after_items');
  if (Number(baCount.rows[0]?.c || 0) === 0) {
    for (const item of MOCK_BEFORE_AFTER) {
      await query(
        `INSERT INTO before_after_items (id, tenant_slug, title, category, subcategory, description, before_image_url, after_image_url, completion_date, investment_value, supplier_name, duration_days, detailed_report, benefits_json, pdf_url, video_url)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14::jsonb, $15, $16)
         ON CONFLICT (id) DO NOTHING`,
        [
          item.id,
          resolveTenantSlugFromId(item.tenantId),
          item.title,
          item.category,
          item.subcategory || null,
          item.description,
          item.beforeImageUrl,
          item.afterImageUrl,
          item.completionDate,
          item.investmentValue,
          item.supplierName,
          item.durationDays,
          item.detailedReport || null,
          JSON.stringify(item.benefitsList || []),
          item.pdfUrl || null,
          item.videoUrl || null,
        ]
      );
    }
  }

  // Seed partners
  const partnersCount = await query<{ c: string }>('SELECT COUNT(*)::text AS c FROM partners');
  if (Number(partnersCount.rows[0]?.c || 0) === 0) {
    for (const p of MOCK_PARTNERS) {
      const ownerId = p.id === 'part-bz' ? 'user-anunciante-bz' : null;
      await query(
        `INSERT INTO partners (id, tenant_slug, owner_user_id, folder_category, main_category, subcategory, name, business_name, description, discount_badge, phone, email, whatsapp_message, contact_options_json, address, instagram, website, image_url, is_resident, resident_street, resident_lot, rating, valid_until)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14::jsonb, $15, $16, $17, $18, $19, $20, $21, $22, $23)
         ON CONFLICT (id) DO NOTHING`,
        [
          p.id,
          resolveTenantSlugFromId(p.tenantId),
          ownerId,
          p.folderCategory,
          p.mainCategory || null,
          p.subcategory || null,
          p.name,
          p.businessName,
          p.description,
          p.discountBadge || null,
          p.phone || null,
          p.email || null,
          p.whatsappMessage || null,
          JSON.stringify(p.contactOptions || []),
          p.address || null,
          p.instagram || null,
          p.website || null,
          p.imageUrl,
          p.isResident,
          p.residentStreet || null,
          p.residentLot || null,
          p.rating ?? 5.0,
          p.validUntil || null,
        ]
      );
    }
  }

  // Seed banners
  const bannersCount = await query<{ c: string }>('SELECT COUNT(*)::text AS c FROM banners');
  if (Number(bannersCount.rows[0]?.c || 0) === 0) {
    for (const b of INITIAL_BANNERS) {
      await query(
        `INSERT INTO banners (id, tenant_slug, owner_user_id, title, subtitle, image_url, link_url, badge, badge_color, bg_gradient, active, sort_order, expires_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
         ON CONFLICT (id) DO NOTHING`,
        [
          b.id,
          b.tenantSlug,
          b.ownerUserId || null,
          b.title,
          b.subtitle || null,
          b.imageUrl || null,
          b.linkUrl || null,
          b.badge || null,
          b.badgeColor || null,
          b.bgGradient || null,
          b.active,
          b.sortOrder,
          b.expiresAt || null,
        ]
      );
    }
  }

  // Seed ad_plans
  const plansCount = await query<{ c: string }>('SELECT COUNT(*)::text AS c FROM ad_plans');
  if (Number(plansCount.rows[0]?.c || 0) === 0) {
    let idx = 1;
    for (const plan of DEFAULT_AD_PRICING.bannerPlans) {
      await query(
        `INSERT INTO ad_plans (id, plan_group, label, months, price, active, sort_order)
         VALUES ($1, 'banner', $2, $3, $4, $5, $6) ON CONFLICT (id) DO NOTHING`,
        [plan.id, plan.label, plan.months, plan.price, plan.active, idx++]
      );
    }
    idx = 1;
    for (const plan of DEFAULT_AD_PRICING.clubPlans) {
      await query(
        `INSERT INTO ad_plans (id, plan_group, label, months, price, active, sort_order)
         VALUES ($1, 'club', $2, $3, $4, $5, $6) ON CONFLICT (id) DO NOTHING`,
        [plan.id, plan.label, plan.months, plan.price, plan.active, idx++]
      );
    }
  }
}

export async function ensureSchemaAndSeed(): Promise<void> {
  if (!isDbConfigured()) return;
  if (!globalThis.__storneSchemaInitPromise) {
    globalThis.__storneSchemaInitPromise = initAndSeedInternal().catch((err) => {
      globalThis.__storneSchemaInitPromise = undefined;
      throw err;
    });
  }
  return globalThis.__storneSchemaInitPromise;
}

// Shared row mappers
export function mapTenantRow(row: QueryResultRow): Tenant {
  const cfg = (row.config_json || {}) as Partial<Tenant>;
  return {
    id: String(row.id),
    slug: String(row.slug),
    shortName: String(row.short_name),
    name: String(row.name),
    associationName: String(row.association_name),
    city: String(row.city),
    state: String(row.state),
    residentCount: Number(row.resident_count),
    unitCount: Number(row.unit_count),
    welcomeMessage: String(row.welcome_message),
    showCouncilPresentation: Boolean(row.show_council_presentation),
    logoSvgType: cfg.logoSvgType || 'damha1',
    theme: cfg.theme || TENANTS.damha1.theme,
    emergencyContacts: cfg.emergencyContacts || TENANTS.damha1.emergencyContacts,
    widgetSettings: cfg.widgetSettings || TENANTS.damha1.widgetSettings,
  };
}

export function mapEventRow(row: QueryResultRow): CalendarEvent {
  return {
    id: String(row.id),
    tenantId: resolveTenantIdFromSlug(String(row.tenant_slug)),
    title: String(row.title),
    type: row.type as CalendarEvent['type'],
    subcategory: (row.subcategory || undefined) as CalendarEvent['subcategory'],
    date: String(row.event_date),
    time: row.time ? String(row.time) : undefined,
    location: row.location ? String(row.location) : undefined,
    description: String(row.description),
    organizer: row.organizer ? String(row.organizer) : undefined,
    status: (row.status || 'agendado') as CalendarEvent['status'],
    imageUrl: row.image_url ? String(row.image_url) : undefined,
  };
}

export function mapBeforeAfterRow(row: QueryResultRow): BeforeAfterItem {
  return {
    id: String(row.id),
    tenantId: resolveTenantIdFromSlug(String(row.tenant_slug)),
    title: String(row.title),
    category: String(row.category),
    subcategory: (row.subcategory || undefined) as BeforeAfterItem['subcategory'],
    description: String(row.description),
    beforeImageUrl: String(row.before_image_url || ''),
    afterImageUrl: String(row.after_image_url || ''),
    completionDate: String(row.completion_date || ''),
    investmentValue: Number(row.investment_value || 0),
    supplierName: String(row.supplier_name || ''),
    durationDays: Number(row.duration_days || 0),
    detailedReport: row.detailed_report ? String(row.detailed_report) : undefined,
    benefitsList: Array.isArray(row.benefits_json) ? row.benefits_json : [],
    pdfUrl: row.pdf_url ? String(row.pdf_url) : undefined,
    videoUrl: row.video_url ? String(row.video_url) : undefined,
  };
}

export function mapPartnerRow(row: QueryResultRow): AdvantagePartner {
  return {
    id: String(row.id),
    tenantId: resolveTenantIdFromSlug(String(row.tenant_slug)),
    ownerUserId: row.owner_user_id ? String(row.owner_user_id) : undefined,
    folderCategory: row.folder_category as AdvantagePartner['folderCategory'],
    mainCategory: (row.main_category || undefined) as AdvantagePartner['mainCategory'],
    subcategory: (row.subcategory || undefined) as AdvantagePartner['subcategory'],
    name: String(row.name),
    businessName: String(row.business_name),
    description: String(row.description),
    discountBadge: row.discount_badge ? String(row.discount_badge) : undefined,
    phone: row.phone ? String(row.phone) : undefined,
    email: row.email ? String(row.email) : undefined,
    whatsappMessage: row.whatsapp_message ? String(row.whatsapp_message) : undefined,
    contactOptions: Array.isArray(row.contact_options_json) ? row.contact_options_json : [],
    address: row.address ? String(row.address) : undefined,
    instagram: row.instagram ? String(row.instagram) : undefined,
    website: row.website ? String(row.website) : undefined,
    imageUrl: String(row.image_url),
    isResident: Boolean(row.is_resident),
    residentStreet: row.resident_street ? String(row.resident_street) : undefined,
    residentLot: row.resident_lot ? String(row.resident_lot) : undefined,
    rating: row.rating !== null && row.rating !== undefined ? Number(row.rating) : 5.0,
    validUntil: row.valid_until ? String(row.valid_until) : undefined,
  };
}

export function mapBannerRow(row: QueryResultRow): RotativeBannerItem {
  return {
    id: String(row.id),
    tenantSlug: String(row.tenant_slug),
    ownerUserId: row.owner_user_id ? String(row.owner_user_id) : undefined,
    title: String(row.title),
    subtitle: row.subtitle ? String(row.subtitle) : undefined,
    imageUrl: row.image_url ? String(row.image_url) : undefined,
    linkUrl: row.link_url ? String(row.link_url) : undefined,
    badge: row.badge ? String(row.badge) : undefined,
    badgeColor: row.badge_color ? String(row.badge_color) : undefined,
    bgGradient: row.bg_gradient ? String(row.bg_gradient) : undefined,
    active: Boolean(row.active),
    sortOrder: Number(row.sort_order || 0),
    expiresAt: row.expires_at ? String(row.expires_at) : undefined,
  };
}

export function mapPlanRow(row: QueryResultRow): AdPlanPriceEntry {
  return {
    id: String(row.id),
    label: String(row.label),
    months: Number(row.months),
    price: Number(row.price),
    active: Boolean(row.active),
  };
}

export function mapOccurrenceRow(row: QueryResultRow): AdSubmissionOccurrence {
  return {
    id: String(row.id),
    protocol: String(row.protocol),
    createdAt: String(row.created_at_br),
    expiresAt: String(row.expires_at_br),
    status: row.status as AdSubmissionOccurrence['status'],
    profile: row.profile as AdSubmissionOccurrence['profile'],
    tenantSlug: String(row.tenant_slug),
    tenantName: String(row.tenant_name),
    adFormat: row.ad_format as AdSubmissionOccurrence['adFormat'],
    subcategory: row.subcategory ? String(row.subcategory) : undefined,
    planLabel: String(row.plan_label),
    months: Number(row.months),
    amount: Number(row.amount),
    paymentMethod: row.payment_method as AdSubmissionOccurrence['paymentMethod'],
    advertiserName: String(row.advertiser_name),
    businessName: String(row.business_name),
    documentCpfCnpj: row.document_cpf_cnpj ? String(row.document_cpf_cnpj) : undefined,
    residentStreet: row.resident_street ? String(row.resident_street) : undefined,
    contactOptions: Array.isArray(row.contact_options_json) ? row.contact_options_json : [],
    description: row.description ? String(row.description) : undefined,
    artFileName: row.art_file_name ? String(row.art_file_name) : undefined,
    artPreviewUrl: row.art_preview_url ? String(row.art_preview_url) : undefined,
    ownerUserId: row.owner_user_id ? String(row.owner_user_id) : undefined,
    linkedPartnerId: row.linked_partner_id ? String(row.linked_partner_id) : undefined,
    linkedBannerId: row.linked_banner_id ? String(row.linked_banner_id) : undefined,
  };
}

