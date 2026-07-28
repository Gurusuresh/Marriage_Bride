'use client';

import React, { useState, useEffect } from 'react';
import { X, Lock, Search, Download, RefreshCw, CheckCircle2, Clock, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Language, translations } from '@/lib/translations';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export default function AdminModal({ isOpen, onClose, lang }: AdminModalProps) {
  const t = translations[lang].admin;

  const [password, setPassword] = useState('');
  const [isAuth, setIsAuth] = useState(false);
  const [token, setToken] = useState('');
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);
  const [invitees, setInvitees] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setLoading(true);

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();

      if (data.success) {
        setIsAuth(true);
        setToken(data.token || password);
        fetchInvitees(password);
      } else {
        setAuthError(t.invalidPass);
      }
    } catch (e) {
      setAuthError('Login request failed.');
    } finally {
      setLoading(false);
    }
  };

  const fetchInvitees = async (authPass: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/invitees', {
        headers: { Authorization: `Bearer ${authPass}` },
      });
      const data = await res.json();
      if (data.success) {
        setInvitees(data.invitees || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = () => {
    if (invitees.length === 0) return;
    const headers = ['ID', 'Name', 'Phone', 'Guests', 'Events', 'Status', 'Submitted Date'];
    const rows = invitees.map((inv) => [
      inv.id,
      `"${inv.name}"`,
      `"${inv.phone}"`,
      inv.guests,
      `"${inv.events}"`,
      inv.status,
      `"${inv.created_at}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `wedding_invitees_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isOpen) return null;

  const filteredInvitees = invitees.filter(
    (inv) =>
      inv.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.phone.includes(searchTerm) ||
      inv.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-wedding-maroon-dark border-2 border-wedding-gold rounded-3xl max-w-5xl w-full p-6 sm:p-8 shadow-gold-lg text-wedding-cream relative my-8">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-wedding-maroon text-wedding-gold border border-wedding-gold hover:bg-wedding-gold hover:text-wedding-maroon-dark transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isAuth ? (
          /* Admin Login View */
          <div className="max-w-md mx-auto py-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-wedding-gold/20 text-wedding-gold border border-wedding-gold flex items-center justify-center mx-auto">
              <ShieldCheck className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-2xl font-heading font-bold text-wedding-gold">
                {t.title}
              </h3>
              <p className="text-xs text-amber-200/80 font-sans mt-1">
                {t.loginTitle}
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              {authError && (
                <div className="text-xs text-red-300 bg-red-950 p-2.5 rounded-lg border border-red-500">
                  {authError}
                </div>
              )}
              <div className="relative">
                <Lock className="w-4 h-4 text-wedding-gold absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.passwordPlaceholder}
                  className="w-full bg-wedding-maroon border border-wedding-gold/50 rounded-xl pl-10 pr-4 py-3 text-sm text-wedding-cream placeholder-amber-200/40 focus:outline-none focus:border-wedding-gold"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gold-gradient text-wedding-maroon-dark font-bold py-3 rounded-xl shadow-gold text-sm uppercase tracking-wider"
              >
                {loading ? 'Authenticating...' : t.loginBtn}
              </button>
            </form>
          </div>
        ) : (
          /* Admin Dashboard Table */
          <div className="space-y-6">
            
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-wedding-gold/30">
              <div>
                <h3 className="text-xl font-heading font-bold text-wedding-gold">
                  {t.title}
                </h3>
                <p className="text-xs text-amber-200 font-telugu">
                  {t.totalInvitees}: <span className="font-bold text-white text-sm">{invitees.length}</span>
                </p>
              </div>

              <div className="flex items-center space-x-3 w-full sm:w-auto">
                <button
                  onClick={() => fetchInvitees(password)}
                  className="p-2.5 rounded-xl bg-wedding-maroon text-wedding-gold border border-wedding-gold/40 hover:bg-wedding-gold hover:text-wedding-maroon-dark transition-colors"
                  title="Refresh Data"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
                <button
                  onClick={handleExportCSV}
                  className="flex items-center space-x-2 bg-gold-gradient text-wedding-maroon-dark px-4 py-2.5 rounded-xl text-xs font-bold shadow-md"
                >
                  <Download className="w-4 h-4" />
                  <span>{t.exportCsv}</span>
                </button>
              </div>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-wedding-gold absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full bg-wedding-maroon border border-wedding-gold/40 rounded-xl pl-10 pr-4 py-2.5 text-xs text-wedding-cream placeholder-amber-200/40 focus:outline-none"
              />
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-xl border border-wedding-gold/30">
              <table className="w-full text-left text-xs text-wedding-cream">
                <thead className="bg-wedding-maroon text-wedding-gold uppercase font-telugu text-[11px] tracking-wider border-b border-wedding-gold/30">
                  <tr>
                    <th className="py-3 px-4">#</th>
                    <th className="py-3 px-4">{t.colName}</th>
                    <th className="py-3 px-4">{t.colPhone}</th>
                    <th className="py-3 px-4">{t.colGuests}</th>
                    <th className="py-3 px-4">{t.colEvents}</th>
                    <th className="py-3 px-4">{t.colStatus}</th>
                    <th className="py-3 px-4">{t.colDate}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-wedding-gold/10">
                  {filteredInvitees.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-8 text-amber-200/60">
                        {t.noRecords}
                      </td>
                    </tr>
                  ) : (
                    filteredInvitees.map((inv, i) => (
                      <tr key={inv.id} className="hover:bg-wedding-maroon/40 transition-colors">
                        <td className="py-3 px-4 font-mono text-amber-200/80">{i + 1}</td>
                        <td className="py-3 px-4 font-bold text-white">{inv.name}</td>
                        <td className="py-3 px-4 font-mono text-wedding-gold">{inv.phone}</td>
                        <td className="py-3 px-4 text-center font-bold">{inv.guests}</td>
                        <td className="py-3 px-4 max-w-xs truncate text-amber-100">{inv.events}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                              inv.status === 'sent'
                                ? 'bg-emerald-950 text-emerald-300 border border-emerald-500'
                                : inv.status === 'simulated'
                                ? 'bg-amber-950 text-amber-300 border border-amber-500'
                                : 'bg-red-950 text-red-300 border border-red-500'
                            }`}
                          >
                            {inv.status === 'sent' && <CheckCircle2 className="w-3 h-3" />}
                            {inv.status === 'simulated' && <Clock className="w-3 h-3" />}
                            {inv.status === 'failed' && <AlertTriangle className="w-3 h-3" />}
                            <span>{inv.status}</span>
                          </span>
                        </td>
                        <td className="py-3 px-4 text-amber-200/60 text-[10px]">
                          {new Date(inv.created_at).toLocaleString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
