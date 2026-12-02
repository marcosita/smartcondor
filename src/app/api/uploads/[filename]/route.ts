import { NextRequest, NextResponse } from 'next/server';
import { readFile } from 'fs/promises';
import path from 'path';

export const dynamic = 'force-dynamic';

const EXT_TO_MIME: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  pdf: 'application/pdf',
};

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  const { filename } = await params;
  if (!filename || !/^[a-z0-9._-]+$/i.test(filename)) {
    return NextResponse.json({ error: 'Nome de arquivo inválido.' }, { status: 400 });
  }

  const ext = filename.split('.').pop()?.toLowerCase() || '';
  const contentType = EXT_TO_MIME[ext];
  if (!contentType) {
    return NextResponse.json({ error: 'Tipo não permitido.' }, { status: 400 });
  }

  try {
    const filePath = path.join(process.cwd(), 'uploads', filename);
    const buf = await readFile(filePath);
    return new NextResponse(buf, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Arquivo não encontrado.' }, { status: 404 });
  }
}

