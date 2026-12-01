import { NextRequest, NextResponse } from 'next/server';
import { DEFAULT_TENANT, TENANTS } from '@/config/tenants';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tenantParam = searchParams.get('tenant');
  const host = request.headers.get('host') || '';
  const subdomain = host.split('.')[0]?.toLowerCase();

  const tenant =
    (tenantParam && TENANTS[tenantParam]) ||
    (subdomain && TENANTS[subdomain]) ||
    DEFAULT_TENANT;

  const manifest = {
    name: `Storne Condomínios — ${tenant.name}`,
    short_name: tenant.shortName,
    description: `Informativo Digital e Clube de Vantagens exclusivo para moradores do ${tenant.name} (${tenant.city} - ${tenant.state}).`,
    start_url: `/?tenant=${tenant.slug}`,
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#002D5A',
    orientation: 'portrait',
    scope: '/',
    lang: 'pt-BR',
    icons: [
      {
        src: '/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any maskable',
      },
      {
        src: '/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any maskable',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };

  return NextResponse.json(manifest, {
    headers: {
      'Content-Type': 'application/manifest+json; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}

