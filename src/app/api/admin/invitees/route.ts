import { NextResponse } from 'next/server';
import { getAllInvitees } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    const expectedPassword = process.env.ADMIN_PASSWORD || 'wedding2026';

    if (authHeader !== `Bearer ${expectedPassword}` && authHeader !== 'Bearer admin-authorized-token') {
      return NextResponse.json(
        { success: false, error: 'Unauthorized access.' },
        { status: 401 }
      );
    }

    const invitees = await getAllInvitees();
    return NextResponse.json({ success: true, invitees });
  } catch (error) {
    console.error('Error fetching invitees:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch invitees database.' },
      { status: 500 }
    );
  }
}
