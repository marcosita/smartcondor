import { NextRequest, NextResponse } from 'next/server';
import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
import { randomBytes } from 'crypto';
import { BANNER_SPEC } from '@/config/tenants';

export const dynamic = 'force-dynamic';

const MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'application/pdf': 'pdf',
};

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const kind = String(formData.get('kind') || 'partner');

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Arquivo não enviado.' }, { status: 400 });
    }

    const mime = file.type;
    const ext = MIME_TO_EXT[mime];
    if (!ext) {
      return NextResponse.json(
        { error: 'Tipo de arquivo não suportado. Use JPG, PNG, WebP ou PDF.' },
        { status: 400 }
      );
    }

    if (kind === 'banner') {
      if (!BANNER_SPEC.acceptedFormats.includes(mime)) {
        return NextResponse.json(
          { error: `Banner aceita apenas ${BANNER_SPEC.acceptedLabel}.` },
          { status: 400 }
        );
      }
      if (file.size > BANNER_SPEC.maxSizeBytes) {
        return NextResponse.json(
          { error: `Banner excede o limite de ${BANNER_SPEC.maxSizeLabel}.` },
          { status: 400 }
        );
      }
    } else if (kind === 'flyer') {
      if (file.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { error: 'Folheto/jornal deve ter no máximo 5 MB.' },
          { status: 400 }
        );
      }
    } else {
      if (mime === 'application/pdf') {
        return NextResponse.json(
          { error: 'Foto do card aceita apenas JPG, PNG ou WebP.' },
          { status: 400 }
        );
      }
      if (file.size > 2 * 1024 * 1024) {
        return NextResponse.json(
          { error: 'Imagem deve ter no máximo 2 MB.' },
          { status: 400 }
        );
      }
    }

    const uploadsDir = path.join(process.cwd(), 'uploads');
    await mkdir(uploadsDir, { recursive: true });

    const safeKind = kind.replace(/[^a-z0-9_-]/gi, '').toLowerCase() || 'file';
    const fileName = `${safeKind}-${Date.now()}-${randomBytes(4).toString('hex')}.${ext}`;
    const destPath = path.join(uploadsDir, fileName);

    const bytes = await file.arrayBuffer();
    await writeFile(destPath, Buffer.from(bytes));

    return NextResponse.json(
      {
        url: `/api/uploads/${fileName}`,
        fileName: file.name,
        storedName: fileName,
        mimeType: mime,
        size: file.size,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('POST /api/uploads error:', err);
    return NextResponse.json({ error: 'Erro ao salvar arquivo enviado.' }, { status: 500 });
  }
}

