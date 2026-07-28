# 🌸 Subhamastu - Traditional Telugu Wedding Invitation Web App

A responsive, state-of-the-art traditional Telugu Hindu wedding invitation website built with **Next.js 14**, **Tailwind CSS**, **SQLite**, and **WhatsApp Business API (Twilio)** integration.

---

## 🎨 Features & Aesthetic Highlights

- **Traditional Telugu Hindu Aesthetic**: Deep Maroon (`#3B080E`), Gold (`#D4AF37`), Deep Red, and Ivory Cream palette.
- **Traditional Elements**: Decorative Toran (mango leaf garland), Lotus Kolam/Rangoli background patterns, ornate gold arch borders, Kalash & Marigold motifs.
- **Bilingual Toggle**: Complete real-time language switcher between **Telugu (తెలుగు)** and **English**.
- **Interactive Multimedia**:
  - Soft floating Marigold & Rose flower petals.
  - Background Nadaswaram / Shehnai instrumental music player.
  - Live ticking countdown timer to the auspicious Sumuhurtham.
  - Interactive Google Maps embed with "Get Directions" navigation.
  - Photo Gallery with Lightbox modal preview.
- **WhatsApp RSVP Automation**:
  - Name and WhatsApp number form validation (10-digit Indian format check starting with 6/7/8/9 for `+91`, or international format).
  - Multi-select event attendance and guest count selector.
  - Automated WhatsApp message dispatch with invitation image card and Google Maps venue link via Twilio API.
  - Fallback direct WhatsApp Web/App trigger button & preview modal when API keys are pending setup.
  - Confetti celebration effect on RSVP confirmation!
- **SQLite Database & Admin Portal**:
  - Automatic SQLite table creation (`wedding.db`) storing all invitees, phone numbers, guest count, events, timestamp, and delivery status (`sent`, `simulated`, `failed`).
  - Password-protected Admin Dashboard (accessible via header icon or `/admin`, default password: `wedding2026`).
  - Search/filter invitees and **Export to CSV** feature.

---

## 🚀 Quick Start & Installation

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
ADMIN_PASSWORD=wedding2026

# Twilio WhatsApp Business API Credentials
TWILIO_ACCOUNT_SID=your_twilio_account_sid_here
TWILIO_AUTH_TOKEN=your_twilio_auth_token_here
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886

NEXT_PUBLIC_SITE_URL=http://localhost:3000
DATABASE_PATH=./wedding.db
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📱 WhatsApp Business API Setup Guide (Twilio)

To enable automated WhatsApp message sending directly from the server to your invitees:

1. Sign up for a **Twilio Account** at [https://www.twilio.com](https://www.twilio.com).
2. Go to **Messaging** -> **Try it out** -> **Send a WhatsApp message** to activate the Twilio WhatsApp Sandbox.
3. Obtain your **Account SID** and **Auth Token** from your Twilio Console dashboard.
4. Set `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, and `TWILIO_WHATSAPP_NUMBER` in your `.env.local` file.
5. If environment variables are not set or in test mode, the web application automatically falls back to generating a direct `https://api.whatsapp.com/send?...` link so you can test sending invitations immediately!

---

## 🔐 Admin Dashboard Access

- **URL**: Click the Shield icon in the top header or visit [http://localhost:3000/admin](http://localhost:3000/admin)
- **Default Password**: `wedding2026` (configurable via `ADMIN_PASSWORD` in `.env.local`)
- **Features**: View real-time invitee list, check delivery status, search entries, export CSV.

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS, Lucide React, Framer Motion, Canvas Confetti.
- **Backend API**: Next.js App Router API Routes (`/api/rsvp`, `/api/admin/auth`, `/api/admin/invitees`).
- **Database**: SQLite3 / promise-sqlite (`wedding.db`).
- **WhatsApp Integration**: Twilio Node SDK.
