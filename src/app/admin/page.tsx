'use client';

import React, { useState } from 'react';
import AdminModal from '@/components/AdminModal';
import { Language } from '@/lib/translations';

export default function AdminPage() {
  const [lang, setLang] = useState<Language>('en');

  return (
    <div className="min-h-screen bg-wedding-maroon-dark flex items-center justify-center p-4">
      <AdminModal
        isOpen={true}
        onClose={() => {
          if (typeof window !== 'undefined') {
            window.location.href = '/';
          }
        }}
        lang={lang}
      />
    </div>
  );
}
