import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Subhamastu | Suneel & Guru Jyothi Traditional Telugu Wedding Invitation',
  description: 'Cordially inviting you to celebrate the traditional Telugu wedding ceremony of Suneel Kumar Jinkala and Guru Jyothi Ambati at Dhana Lakshmi AC Function Hall, Banaganapalle.',
  keywords: ['Telugu Wedding Invitation', 'Subhamastu', 'Mana Pelli', 'Suneel weds Guru Jyothi', 'South Indian Wedding', 'WhatsApp Wedding Invite'],
  openGraph: {
    title: 'Suneel & Guru Jyothi Wedding Invitation | సునీల్ Weds గురు జ్యోతి',
    description: 'Join us for the auspicious Sumuhurtham on Wednesday, 26th August 2026 at Dhana Lakshmi AC Function Hall, Banaganapalle.',
    images: ['/images/wedding_card.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Suneel & Guru Jyothi Traditional Telugu Wedding Invitation',
    description: 'Join us for the auspicious Sumuhurtham on Wednesday, 26th August 2026 at Dhana Lakshmi AC Function Hall, Banaganapalle.',
    images: ['/images/wedding_card.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className="antialiased min-h-screen selection:bg-wedding-gold selection:text-wedding-maroon-dark">
        {children}
      </body>
    </html>
  );
}
