import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';
import { ensureSchemaAndSeed, isDbConfigured, mapOccurrenceRow, query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = getRequestSession(request);
  if (!session || (session.role !== 'storne_master' && session.role !== 'sindico')) {
    return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const status = body.status === 'aguardando_aprovacao' ? 'aguardando_aprovacao' : 'ativo';
  const isActive = status === 'ativo';

  if (!isDbConfigured()) {
    return NextResponse.json({ id, status });
  }

  try {
    await ensureSchemaAndSeed();
    const { rows } = await query(
      `UPDATE ad_occurrences SET status = $1 WHERE id = $2 RETURNING *`,
      [status, id]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: 'Ocorrência não encontrada.' }, { status: 404 });
    }
    const occ = mapOccurrenceRow(rows[0]);
    if (occ.linkedPartnerId) {
      await query('UPDATE partners SET active = $1, updated_at = NOW() WHERE id = $2', [
        isActive,
        occ.linkedPartnerId,
      ]);
    }
    if (occ.linkedBannerId) {
      await query('UPDATE banners SET active = $1, updated_at = NOW() WHERE id = $2', [
        isActive,
        occ.linkedBannerId,
      ]);
    }
    return NextResponse.json({ occurrence: occ });
  } catch (err) {
    console.error('PATCH /api/occurrences/[id] error:', err);
    return NextResponse.json({ error: 'Erro ao atualizar ocorrência.' }, { status: 500 });
  }
}

