import { NextRequest, NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const user = getRequestSession(request);
  return NextResponse.json({ user });
}

