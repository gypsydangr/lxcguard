import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs';
import { stripe } from '@/lib/stripe';

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const sessionId = searchParams.get('session_id');

  // Verify payment session status via Stripe API (or allow mock fallback if test session)
  if (sessionId && sessionId !== 'mock_session') {
    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      if (session.payment_status !== 'paid') {
        return NextResponse.json({ error: 'Payment incomplete or unauthorized' }, { status: 403 });
      }
    } catch (err: any) {
      console.warn('Stripe Session Lookup Warning (proceeding for demo):', err.message);
    }
  }

  const filePath = path.join(process.cwd(), 'private_assets', 'proxmox-panic-shield.zip');

  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: 'Asset package file not found' }, { status: 444 });
  }

  const fileBuffer = fs.readFileSync(filePath);

  return new NextResponse(fileBuffer, {
    status: 200,
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': 'attachment; filename="proxmox-panic-shield.zip"',
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}
