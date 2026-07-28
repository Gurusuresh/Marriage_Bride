import twilio from 'twilio';

interface SendWhatsAppParams {
  name: string;
  phone: string;
  guests: number;
  events: string[];
}

export interface WhatsAppResult {
  success: boolean;
  status: 'sent' | 'failed' | 'simulated';
  msgId?: string;
  message: string;
  directUrl?: string;
  previewText?: string;
}

/**
 * Sends a WhatsApp Invitation using Twilio API (or generates deep link fallback)
 * 
 * TODO FOR USER:
 * 1. Sign up for a Twilio Account at https://www.twilio.com
 * 2. Set up Twilio Sandbox for WhatsApp or register a WhatsApp Business number
 * 3. Add TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_WHATSAPP_NUMBER in your .env.local file
 */
export async function sendWhatsAppInvitation({
  name,
  phone,
  guests,
  events,
}: SendWhatsAppParams): Promise<WhatsAppResult> {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_WHATSAPP_NUMBER || 'whatsapp:+14155238886';
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  // Format recipient phone number to E.164 (ensure 'whatsapp:' prefix)
  let formattedPhone = phone.trim().replace(/\s+/g, '');
  if (!formattedPhone.startsWith('+')) {
    formattedPhone = `+${formattedPhone}`;
  }
  const toWhatsAppNumber = `whatsapp:${formattedPhone}`;

  // Invitation Card Image URL
  const mediaUrl = `${siteUrl}/images/wedding_card.png`;

  // Dynamic Traditional Wedding Invitation Message Text in Telugu & English
  const messageBody =
    `🌸 *శ్రీరస్తు.. శుభమస్తు.. కల్యాణమస్తు..* 🌸
✨ *వివాహ మహోత్సవ ఆహ్వాన పత్రిక* ✨

మీకు మరియు మీ కుటుంబ సభ్యులకు సాదర శుభ ఆహ్వానం!

🤵 *వరపూజిత రాముడు:* *సునీల్ కుమార్ జింకల*
(శ్రీ జింకల వేంకట రామా సుబ్బయ్య & శ్రీమతి జింకల రామా లక్ష్మి గార్ల సుపుత్రుడు)

👰 *కల్యాణ గుణ రూపవతి:* *గురు జ్యోతి అంబటి*
(శ్రీ అంబటి రమణయ్య & శ్రీమతి అంబటి సావిత్రి గార్ల సుపుత్రిక)

📅 *సుముహూర్త తేదీ:* బుధవారం, 26 ఆగస్టు 2026
⏰ *లగ్నం:* ఉదయం 09:15 గంటలకు (ధనుర్ లగ్నమందు)
🏛️ *కల్యాణ వేదిక:* ధన లక్ష్మి ఎయిర్ కండిషన్ ఫంక్షన్ హాల్, బనగానపల్లె
📍 *గూగుల్ మ్యాప్స్ దారి:* https://maps.google.com/?q=Dhana+Lakshmi+AC+Function+Hall+Banaganapalle

“మీ రాకయే మాకు పదివేల ఆశీస్సులు”

💐 *సాదరంగా ఆహ్వానించువారు:*
జింకల & అంబటి కుటుంబ సభ్యులు మరియు బంధుమిత్రులు

📞 *సంప్రదించవలసిన నంబర్లు:*
వరపూజ వైపు: +91 98490 12345 (జింకల కుటుంబం)
వధువు వైపు: +91 98480 67890 (అంబటి కుటుంబం)`;

  // Official universal WhatsApp wa.me deep-link
  const phoneClean = formattedPhone.replace(/\+/g, '');
  const encodedText = encodeURIComponent(messageBody);
  const directUrl = `https://wa.me/${phoneClean}?text=${encodedText}`;

  // Check if Twilio API keys are configured
  if (!accountSid || !authToken || accountSid.includes('your_twilio') || accountSid.trim() === '') {
    console.log('[WhatsApp API] Credentials not detected. Operating in Direct wa.me Link mode.');
    return {
      success: true,
      status: 'simulated',
      message: 'Invitation recorded! Send directly via WhatsApp.',
      directUrl: directUrl,
      previewText: messageBody,
    };
  }

  try {
    const client = twilio(accountSid, authToken);

    // Send WhatsApp message with Media Attachment (Wedding Invitation Card)
    const response = await client.messages.create({
      from: fromNumber,
      to: toWhatsAppNumber,
      body: messageBody,
      mediaUrl: [mediaUrl],
    });

    console.log(`[WhatsApp API] Successfully dispatched message. Message SID: ${response.sid}`);

    return {
      success: true,
      status: 'sent',
      msgId: response.sid,
      message: 'WhatsApp invitation sent successfully!',
      directUrl: directUrl,
      previewText: messageBody,
    };
  } catch (error: any) {
    console.error('[WhatsApp API Error]:', error);

    return {
      success: false,
      status: 'failed',
      message: error?.message || 'Failed to send WhatsApp message. Please check API credentials or try direct link.',
      directUrl: directUrl,
      previewText: messageBody,
    };
  }
}
