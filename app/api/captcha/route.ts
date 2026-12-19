import { NextResponse } from 'next/server';
import { createSignedCaptcha } from '@/lib/captcha-server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const challenge = createSignedCaptcha();
  return NextResponse.json(challenge, {
    headers: {
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}
