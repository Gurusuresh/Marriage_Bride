import { NextResponse } from 'next/server';
import { addInvitee } from '@/lib/db';
import { sendWhatsAppInvitation } from '@/lib/whatsapp';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, countryCode = '+91', phone, guests = 1, events = [] } = body;

    // Validate / Default Name
    const inviteeName = (name && name.trim().length >= 2) ? name.trim() : 'Guest';

    // Clean and Validate Phone Number
    const rawDigits = (phone || '').replace(/\D/g, '');
    
    // For +91 (India), enforce 10-digit mobile number starting with 6, 7, 8, or 9
    if (countryCode === '+91') {
      if (rawDigits.length !== 10 || !/^[6-9]\d{9}$/.test(rawDigits)) {
        return NextResponse.json(
          { 
            success: false, 
            error: 'Invalid Indian mobile number. Please enter a 10-digit mobile number starting with 6, 7, 8, or 9.' 
          },
          { status: 400 }
        );
      }
    } else {
      if (rawDigits.length < 7 || rawDigits.length > 15) {
        return NextResponse.json(
          { success: false, error: 'Invalid international phone number length.' },
          { status: 400 }
        );
      }
    }

    const fullFormattedPhone = `${countryCode}${rawDigits}`;

    // Send WhatsApp Message via Twilio / API or prepare direct link fallback
    const whatsappResult = await sendWhatsAppInvitation({
      name: inviteeName,
      phone: fullFormattedPhone,
      guests: Number(guests),
      events: Array.isArray(events) && events.length > 0 ? events : ['Sumuhurtham (Wedding Ceremony)'],
    });

    // Store in Database
    const savedEntry = await addInvitee({
      name: inviteeName,
      phone: fullFormattedPhone,
      guests: Number(guests),
      events: Array.isArray(events) && events.length > 0 ? events : ['Sumuhurtham'],
      status: whatsappResult.status,
      whatsapp_msg_id: whatsappResult.msgId || '',
    });

    return NextResponse.json({
      success: true,
      data: savedEntry,
      whatsapp: whatsappResult,
    });
  } catch (error: any) {
    console.error('RSVP API Handler Error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process RSVP. Please try again.' },
      { status: 500 }
    );
  }
}
