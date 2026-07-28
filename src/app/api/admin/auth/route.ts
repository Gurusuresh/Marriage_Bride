import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { password } = await request.json();
    const expectedPassword = process.env.ADMIN_PASSWORD || 'wedding2026';

    if (password === expectedPassword) {
      return NextResponse.json({ success: true, token: 'admin-authorized-token' });
    } else {
      return NextResponse.json(
        { success: false, error: 'Invalid admin password.' },
        { status: 401 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Server error during authentication.' },
      { status: 500 }
    );
  }
}
