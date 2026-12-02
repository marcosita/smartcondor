'use client';

export type TrackEventType =
  | 'impression'
  | 'click_whatsapp'
  | 'click_phone'
  | 'click_email'
  | 'click_menu'
  | 'click_flyer'
  | 'click_banner';

export interface TrackEventInput {
  tenantSlug: string;
  adType: 'banner' | 'partner';
  adId: string;
  eventType: TrackEventType;
}

function getOrCreateClientSessionId(): string {
  if (typeof window === 'undefined') return 'ssr';
  try {
    const key = 'storne_anon_sid';
    let sid = window.sessionStorage.getItem(key);
    if (!sid) {
      sid =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      window.sessionStorage.setItem(key, sid);
    }
    return sid;
  } catch {
    return 'anon';
  }
}

export function trackAdEvent(input: TrackEventInput): void {
  if (typeof window === 'undefined') return;
  const payload = JSON.stringify({
    tenantSlug: input.tenantSlug,
    adType: input.adType,
    adId: input.adId,
    eventType: input.eventType,
    clientSid: getOrCreateClientSessionId(),
  });

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'application/json' });
      const queued = navigator.sendBeacon('/api/metrics/track', blob);
      if (queued) return;
    }
    fetch('/api/metrics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Telemetry should never interrupt user navigation
  }
}

