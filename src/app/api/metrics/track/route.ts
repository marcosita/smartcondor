import { createHash } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { ensureSchemaAndSeed, isDbConfigured, query } from '@/lib/db';

export const dynamic = 'force-dynamic';

const ALLOWED_EVENTS = new Set([
  'impression',
  'click_whatsapp',
  'click_phone',
  'click_email',
  'click_menu',
  'click_flyer',
  'click_banner',
]);

const BOT_PATTERN = /bot|crawler|spider|headless|slurp|lighthouse|pagespeed|curl|wget/i;

export async function POST(request: NextRequest) {
  try {
    const ua = request.headers.get('user-agent') || '';
    if (BOT_PATTERN.test(ua)) {
      return NextResponse.json({ ok: true, ignored: 'bot' });
    }

    const rawText = await request.text();
    if (!rawText) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    const body = JSON.parse(rawText) as {
      tenantSlug?: string;
      adType?: string;
      adId?: string;
      eventType?: string;
      clientSid?: string;
    };

    const tenantSlug = String(body.tenantSlug || 'damha1');
    const adType = body.adType === 'banner' ? 'banner' : 'partner';
    const adId = String(body.adId || '').trim();
    const eventType = String(body.eventType || '').trim();
    const clientSid = String(body.clientSid || 'anon').slice(0, 64);

    if (!adId || !ALLOWED_EVENTS.has(eventType)) {
      return NextResponse.json({ error: 'Evento inválido.' }, { status: 400 });
    }

    if (!isDbConfigured()) {
      return NextResponse.json({ ok: true, db: false });
    }

    await ensureSchemaAndSeed();

    const todayStr = new Date().toISOString().slice(0, 10);
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      '0.0.0.0';
    const salt = process.env.METRICS_SALT || 'storne-lgpd-daily-salt';
    const sessionHash = createHash('sha256')
      .update(`${todayStr}|${salt}|${ip}|${ua}|${clientSid}`)
      .digest('hex')
      .slice(0, 32);

    // Deduplicate impressions for same session + ad within 10 minutes
    if (eventType === 'impression') {
      const dupRes = await query(
        `SELECT 1 FROM ad_events
         WHERE session_hash = $1 AND ad_type = $2 AND ad_id = $3
           AND event_type = 'impression'
           AND created_at > NOW() - INTERVAL '10 minutes'
         LIMIT 1`,
        [sessionHash, adType, adId]
      );
      if (dupRes.rows.length > 0) {
        return NextResponse.json({ ok: true, deduplicated: true });
      }
    }

    // Check if this anonymous session already interacted with this ad today
    const seenTodayRes = await query(
      `SELECT 1 FROM ad_events
       WHERE session_hash = $1 AND tenant_slug = $2 AND ad_type = $3 AND ad_id = $4
         AND created_at::date = CURRENT_DATE
       LIMIT 1`,
      [sessionHash, tenantSlug, adType, adId]
    );
    const uniqueInc = seenTodayRes.rows.length === 0 ? 1 : 0;

    await query(
      `INSERT INTO ad_events (tenant_slug, ad_type, ad_id, event_type, session_hash)
       VALUES ($1, $2, $3, $4, $5)`,
      [tenantSlug, adType, adId, eventType, sessionHash]
    );

    const isImpression = eventType === 'impression' ? 1 : 0;
    const isClick = eventType !== 'impression' ? 1 : 0;
    const isWa = eventType === 'click_whatsapp' ? 1 : 0;
    const isPhone = eventType === 'click_phone' ? 1 : 0;
    const isEmail = eventType === 'click_email' ? 1 : 0;
    const isMenu = eventType === 'click_menu' ? 1 : 0;
    const isFlyer = eventType === 'click_flyer' ? 1 : 0;
    const isBanner = eventType === 'click_banner' ? 1 : 0;

    await query(
      `INSERT INTO ad_metrics_daily (
         metric_date, tenant_slug, ad_type, ad_id,
         impressions, unique_sessions, clicks_total,
         clicks_whatsapp, clicks_phone, clicks_email,
         clicks_menu, clicks_flyer, clicks_banner
       )
       VALUES (CURRENT_DATE, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       ON CONFLICT (metric_date, tenant_slug, ad_type, ad_id)
       DO UPDATE SET
         impressions = ad_metrics_daily.impressions + EXCLUDED.impressions,
         unique_sessions = ad_metrics_daily.unique_sessions + EXCLUDED.unique_sessions,
         clicks_total = ad_metrics_daily.clicks_total + EXCLUDED.clicks_total,
         clicks_whatsapp = ad_metrics_daily.clicks_whatsapp + EXCLUDED.clicks_whatsapp,
         clicks_phone = ad_metrics_daily.clicks_phone + EXCLUDED.clicks_phone,
         clicks_email = ad_metrics_daily.clicks_email + EXCLUDED.clicks_email,
         clicks_menu = ad_metrics_daily.clicks_menu + EXCLUDED.clicks_menu,
         clicks_flyer = ad_metrics_daily.clicks_flyer + EXCLUDED.clicks_flyer,
         clicks_banner = ad_metrics_daily.clicks_banner + EXCLUDED.clicks_banner`,
      [
        tenantSlug,
        adType,
        adId,
        isImpression,
        uniqueInc,
        isClick,
        isWa,
        isPhone,
        isEmail,
        isMenu,
        isFlyer,
        isBanner,
      ]
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('POST /api/metrics/track error:', err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

