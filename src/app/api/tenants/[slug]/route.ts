import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import { ensureSchemaAndSeed, isDbConfigured, mapTenantRow, query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = getRequestSession(request);
  if (!session || (session.role !== 'storne_master' && session.role !== 'sindico')) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  const { slug } = await params;
  const body = await request.json();
  const showCouncilPresentation = Boolean(body.showCouncilPresentation);

  if (!isDbConfigured()) {
    return NextResponse.json({ slug, showCouncilPresentation });
  }

  try {
    await ensureSchemaAndSeed();
    const { rows } = await query(
      `UPDATE tenants
       SET show_council_presentation = $1, updated_at = NOW()
       WHERE slug = $2
       RETURNING *`,
      [showCouncilPresentation, slug]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: 'Condomínio não encontrado.' }, { status: 404 });
    }
    return NextResponse.json({ tenant: mapTenantRow(rows[0]) });
  } catch (err) {
    console.error('PATCH /api/tenants/[slug] error:', err);
    return NextResponse.json({ error: 'Erro ao atualizar condomínio.' }, { status: 500 });
  }
}

