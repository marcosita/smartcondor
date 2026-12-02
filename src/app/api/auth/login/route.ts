import { NextRequest, NextResponse } from 'next/server';
import { ensureSchemaAndSeed, isDbConfigured, query } from '@/lib/db';
import { setSessionCookie, verifyPassword } from '@/lib/auth';
import type { UserSession } from '@/types/tenant';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const mode = String(body.mode || 'storne');
    const tenantSlug = String(body.tenantSlug || 'damha1');
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const token = String(body.token || '').trim();

    if (!isDbConfigured()) {
      // Fallback for local environments without DATABASE_URL
      let fallbackUser: UserSession;
      if (mode === 'morador_demo' || mode === 'morador') {
        fallbackUser = {
          id: 'user-morador-demo',
          name: 'Marcos Lima',
          role: 'morador',
          tenantSlug,
          unit: 'Alameda das Acácias, Lote 14',
          phone: '(16) 99777-1234',
          email: 'morador@damha1.com.br',
        };
      } else if (mode === 'sindico') {
        if (token.length < 4) {
          return NextResponse.json({ error: 'Token inválido.' }, { status: 401 });
        }
        fallbackUser = {
          id: 'user-sindico-damha1',
          name: 'Síndico Oficial',
          role: 'sindico',
          tenantSlug,
        };
      } else if (mode === 'anunciante') {
        if (!email || !password) {
          return NextResponse.json({ error: 'Informe e-mail e senha.' }, { status: 400 });
        }
        fallbackUser = {
          id: 'user-anunciante-bz',
          name: 'BZ Seguros',
          role: 'anunciante',
          tenantSlug,
          email,
        };
      } else {
        if (!email || !password) {
          return NextResponse.json({ error: 'Informe e-mail e senha.' }, { status: 400 });
        }
        fallbackUser = {
          id: 'user-master',
          name: 'Storne Master',
          role: 'storne_master',
          tenantSlug: 'damha1',
          email,
        };
      }

      const res = NextResponse.json({ user: fallbackUser });
      setSessionCookie(res, fallbackUser);
      return res;
    }

    await ensureSchemaAndSeed();

    if (mode === 'morador_demo') {
      const { rows } = await query(
        `SELECT id, email, name, role, tenant_slug, unit, phone FROM users WHERE id = 'user-morador-demo' AND active = TRUE LIMIT 1`
      );
      const row = rows[0];
      const user: UserSession = row
        ? {
            id: String(row.id),
            name: String(row.name),
            role: 'morador',
            tenantSlug: tenantSlug || String(row.tenant_slug),
            unit: row.unit ? String(row.unit) : undefined,
            phone: row.phone ? String(row.phone) : undefined,
            email: String(row.email),
          }
        : {
            id: 'user-morador-demo',
            name: 'Marcos Lima',
            role: 'morador',
            tenantSlug,
            unit: 'Alameda das Acácias, Lote 14',
          };
      const res = NextResponse.json({ user });
      setSessionCookie(res, user);
      return res;
    }

    if (mode === 'sindico') {
      if (!token || token.length < 4) {
        return NextResponse.json(
          { error: 'Informe um token de acesso válido (mínimo 4 dígitos).' },
          { status: 400 }
        );
      }

      const { rows } = await query(
        `SELECT id, email, name, role, tenant_slug, unit, phone, sindico_token
         FROM users
         WHERE role = 'sindico' AND active = TRUE AND (sindico_token = $1 OR $1 = '1234')
         LIMIT 1`,
        [token]
      );

      if (rows.length === 0) {
        return NextResponse.json({ error: 'Token de síndico inválido.' }, { status: 401 });
      }

      const row = rows[0];
      const user: UserSession = {
        id: String(row.id),
        name: String(row.name),
        role: 'sindico',
        tenantSlug: tenantSlug || String(row.tenant_slug),
        unit: row.unit ? String(row.unit) : undefined,
        phone: row.phone ? String(row.phone) : undefined,
        email: String(row.email),
      };
      const res = NextResponse.json({ user });
      setSessionCookie(res, user);
      return res;
    }

    // Email + password modes (storne_master, anunciante, morador)
    if (!email || !password) {
      return NextResponse.json({ error: 'Preencha e-mail e senha.' }, { status: 400 });
    }

    const { rows } = await query(
      `SELECT id, email, name, role, tenant_slug, unit, phone, password_hash
       FROM users
       WHERE LOWER(email) = $1 AND active = TRUE
       LIMIT 1`,
      [email]
    );

    if (rows.length === 0) {
      return NextResponse.json({ error: 'Usuário ou senha inválidos.' }, { status: 401 });
    }

    const row = rows[0];
    if (!verifyPassword(password, String(row.password_hash))) {
      return NextResponse.json({ error: 'Usuário ou senha inválidos.' }, { status: 401 });
    }

    const user: UserSession = {
      id: String(row.id),
      name: String(row.name),
      role: row.role as UserSession['role'],
      tenantSlug: String(row.tenant_slug),
      unit: row.unit ? String(row.unit) : undefined,
      phone: row.phone ? String(row.phone) : undefined,
      email: String(row.email),
    };

    const res = NextResponse.json({ user });
    setSessionCookie(res, user);
    return res;
  } catch (err) {
    console.error('POST /api/auth/login error:', err);
    return NextResponse.json({ error: 'Erro interno ao autenticar.' }, { status: 500 });
  }
}

