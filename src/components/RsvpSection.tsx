'use client';

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Send, CheckCircle2, AlertCircle, Phone, Sparkles, MessageSquare, PhoneCall } from 'lucide-react';
import { Language, translations } from '@/lib/translations';

interface RsvpProps {
  lang: Language;
}

export default function RsvpSection({ lang }: RsvpProps) {
  const t = translations[lang].rsvp;

  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successData, setSuccessData] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessData(null);

    // Client-side phone validation
    const rawDigits = phone.replace(/\D/g, '');
    if (countryCode === '+91') {
      if (rawDigits.length !== 10 || !/^[6-9]\d{9}$/.test(rawDigits)) {
        setErrorMsg(t.validationError);
        return;
      }
    } else if (rawDigits.length < 7) {
      setErrorMsg('Please enter a valid mobile number.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: lang === 'te' ? 'ఆత్మీయ బంధుమిత్రులు' : 'Guest',
          countryCode,
          phone: rawDigits,
          guests: 1,
          events: ['Sumuhurtham (Wedding Ceremony)'],
        }),
      });

      const data = await res.json();

      if (!data.success) {
        setErrorMsg(data.error || t.apiError);
      } else {
        setSuccessData(data);
        // Trigger celebratory marigold/gold confetti!
        confetti({
          particleCount: 150,
          spread: 90,
          origin: { y: 0.6 },
          colors: ['#D4AF37', '#8B0000', '#FFD700', '#E63946'],
        });

        // Automatically launch WhatsApp with wedding invitation details
        if (data.whatsapp?.directUrl) {
          window.open(data.whatsapp.directUrl, '_blank');
        }
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(t.apiError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="rsvp" className="py-16 md:py-24 bg-gradient-to-b from-wedding-maroon-dark via-[#2A0407] to-wedding-maroon-deep text-wedding-cream relative overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-wedding-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-wedding-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 text-wedding-gold mb-2">
            <Sparkles className="w-5 h-5 text-wedding-gold" />
            <span className="font-telugu font-semibold uppercase tracking-widest text-sm text-amber-200">
              {lang === 'te' ? 'వాట్సాప్‌లో శుభలేఖ' : 'Get Invitation on WhatsApp'}
            </span>
            <Sparkles className="w-5 h-5 text-wedding-gold" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-wedding-gold to-amber-100 drop-shadow-md">
            {lang === 'te' ? 'వివాహ వివరాలు పొందగలరు' : 'Receive Wedding Invitation'}
          </h2>
          <p className="mt-3 font-telugu text-amber-100 text-base sm:text-lg">
            {lang === 'te' 
              ? 'మీ వాట్సాప్ నంబర్ నమోదు చేసి పూర్తి వివాహ శుభలేఖ వివరాలు వాట్సాప్‌లో పొందగలరు' 
              : 'Enter your WhatsApp number to receive complete wedding invitation details on WhatsApp'}
          </p>
          <div className="w-24 h-1 bg-wedding-gold mx-auto mt-4 rounded-full" />
        </div>

        {/* Ultra-Simple RSVP Card Form */}
        <div className="max-w-md mx-auto bg-wedding-maroon-dark/95 border-2 border-wedding-gold/70 rounded-3xl p-6 sm:p-8 shadow-gold-lg relative overflow-hidden backdrop-blur-md">
          
          {/* Top Gold Filigree Highlight */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-wedding-gold to-amber-400" />

          {successData ? (
            /* Success View */
            <div className="text-center py-6 space-y-5 my-auto">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border-2 border-emerald-400 flex items-center justify-center mx-auto animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-2xl font-heading font-bold text-wedding-gold font-telugu">
                  {t.successTitle}
                </h3>
                <p className="font-telugu text-amber-100 text-sm mt-1">
                  {t.successSub}
                </p>
              </div>

              <div className="bg-wedding-maroon/90 p-4 rounded-2xl border border-wedding-gold/40 text-center text-xs sm:text-sm text-wedding-cream space-y-1 max-w-sm mx-auto shadow-md font-telugu">
                <p><strong>మొబైల్ నంబర్:</strong> {successData.data?.phone}</p>
                <p><strong>వాట్సాప్ మెసేజ్:</strong> <span className="text-emerald-400 font-bold uppercase">{successData.whatsapp?.status}</span></p>
              </div>

              <div className="pt-2">
                <a
                  href={successData.whatsapp?.directUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-7 py-3 rounded-full shadow-lg transition-all duration-200 items-center justify-center space-x-2 text-sm font-telugu"
                >
                  <MessageSquare className="w-5 h-5 fill-current" />
                  <span>{t.openWhatsappBtn}</span>
                </a>
              </div>

              <button
                onClick={() => {
                  setSuccessData(null);
                  setPhone('');
                }}
                className="text-xs text-wedding-gold hover:underline pt-1 block mx-auto font-telugu"
              >
                {lang === 'te' ? 'మరొక నంబర్ నమోదు చేయండి' : 'Enter another number'}
              </button>

            </div>
          ) : (
            /* Simple WhatsApp Phone Number Form */
            <div className="space-y-5">
              
              <div className="border-b border-wedding-gold/30 pb-3 text-center">
                <h3 className="text-lg sm:text-xl font-heading font-bold text-wedding-gold font-telugu">
                  {lang === 'te' ? 'వాట్సాప్‌లో శుభలేఖ పొందుటకు' : 'Get Invitation on WhatsApp'}
                </h3>
                <p className="text-xs text-amber-200/80 font-telugu mt-1">
                  {lang === 'te' 
                    ? 'మీ మొబైల్ నంబర్ నమోదు చేయగానే వాట్సాప్‌లో వివరాలు పంపబడతాయి' 
                    : 'Enter your phone number to receive full marriage invitation on WhatsApp'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Error Banner */}
                {errorMsg && (
                  <div className="bg-red-950/80 border border-red-500 text-red-200 p-3 rounded-xl flex items-center space-x-2 text-xs font-telugu">
                    <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* WhatsApp Mobile Number */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-wedding-gold font-telugu">
                    {t.phoneLabel} *
                  </label>
                  <div className="flex space-x-2">
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="bg-wedding-maroon/90 border border-wedding-gold/50 rounded-xl px-2.5 py-3 text-xs sm:text-sm text-wedding-gold focus:outline-none focus:border-wedding-gold font-sans"
                    >
                      <option value="+91">🇮🇳 +91</option>
                      <option value="+1">🇺🇸 +1</option>
                      <option value="+44">🇬🇧 +44</option>
                      <option value="+971">🇦🇪 +971</option>
                      <option value="+61">🇦🇺 +61</option>
                    </select>
                    <div className="relative flex-1">
                      <Phone className="w-4 h-4 text-wedding-gold/70 absolute left-3.5 top-3.5" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.phonePlaceholder}
                        className="w-full bg-wedding-maroon/90 border border-wedding-gold/50 rounded-xl pl-10 pr-4 py-3 text-sm text-wedding-cream placeholder-amber-200/40 focus:outline-none focus:border-wedding-gold font-sans"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gold-gradient hover:opacity-95 text-wedding-maroon-dark font-bold font-telugu text-base sm:text-lg py-3.5 rounded-xl shadow-gold-lg transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 mt-4"
                >
                  {loading ? (
                    <span>{t.submitting}</span>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>{lang === 'te' ? 'వాట్సాప్‌లో వివరాలు పొందండి' : 'Get Details on WhatsApp'}</span>
                    </>
                  )}
                </button>

              </form>

              {/* Direct Contact Phone Numbers Footer Bar */}
              <div className="pt-4 border-t border-wedding-gold/30 text-center space-y-2">
                <div className="flex items-center justify-center space-x-2 text-wedding-gold font-telugu font-bold text-xs uppercase tracking-wider">
                  <PhoneCall className="w-3.5 h-3.5 text-wedding-gold" />
                  <span>{t.contactNoteTitle}</span>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-amber-200 font-telugu">
                  <a href="tel:+919866360271" className="hover:underline bg-wedding-maroon px-3.5 py-1.5 rounded-xl border border-wedding-gold/30 hover:border-wedding-gold transition-colors">
                    <span>{t.groomContactDetail}</span>
                  </a>
                  <a href="tel:+916281472740" className="hover:underline bg-wedding-maroon px-3.5 py-1.5 rounded-xl border border-wedding-gold/30 hover:border-wedding-gold transition-colors">
                    <span>{t.brideContactDetail}</span>
                  </a>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </section>
  );
}
