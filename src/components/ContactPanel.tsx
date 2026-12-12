import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const ContactPanel: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-emerald-400">
          COMMUNICATION CHANNEL • LINKEDIN & EMAIL ONLY
        </span>
        <h2 className="mt-1 font-display text-xl font-bold text-white">
          Terhubung dengan {PROFILE.name}
        </h2>
        <p className="text-xs text-slate-300 mt-1 leading-relaxed">
          Terbuka untuk diskusi profesional, kolaborasi teknis, serta peluang karier di bidang{' '}
          <span className="text-amber-300 font-medium">
            Electrical Reliability, Condition Monitoring & Predictive Maintenance
          </span>
          .
        </p>
      </div>

      {/* Availability Status Card */}
      <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/35 p-3.5 flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Status: Aktif & Terbuka untuk Peluang</span>
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>{PROFILE.location}</span>
          </div>
        </div>
      </div>

      {/* Primary Contact Buttons (LinkedIn & Email ONLY — No Phone Number) */}
      <div className="space-y-2.5">
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-[#0A66C2] hover:bg-[#0958a8] text-white font-semibold transition shadow-lg shadow-sky-900/30"
        >
          <div className="flex items-center gap-3 min-w-0">
            <Linkedin className="w-5 h-5 shrink-0" />
            <div className="text-left min-w-0">
              <div className="text-sm font-bold leading-tight">
                Kunjungi Profil LinkedIn
              </div>
              <div className="text-[11px] text-sky-100/85 truncate font-mono-tech">
                {PROFILE.linkedinHandle}
              </div>
            </div>
          </div>
          <ExternalLink className="w-4 h-4 shrink-0 opacity-85" />
        </a>

        <div className="flex gap-2">
          <a
            href={`mailto:${PROFILE.email}?subject=Diskusi%20Peluang%20Electrical%20%26%20Reliability`}
            className="flex-1 flex items-center gap-3 px-4 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold transition shadow-lg shadow-amber-500/15 min-w-0"
          >
            <Mail className="w-5 h-5 shrink-0" />
            <div className="text-left min-w-0">
              <div className="text-sm font-bold leading-tight">Kirim Email</div>
              <div className="text-[11px] text-slate-800 truncate font-mono-tech">
                {PROFILE.email}
              </div>
            </div>
          </a>

          <button
            onClick={handleCopyEmail}
            title="Salin alamat email"
            className="px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 flex flex-col items-center justify-center gap-1 transition cursor-pointer shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-[10px] text-emerald-300 font-mono-tech">
                  Tersalin
                </span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-300" />
                <span className="text-[10px] text-slate-400 font-mono-tech">
                  Salin
                </span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Privacy & Confidentiality Footer */}
      <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1.5 text-[11px] text-slate-400">
        <div className="flex items-center gap-1.5 text-slate-200 font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Etika Privasi & Kerahasiaan Industri</span>
        </div>
        <p className="leading-relaxed">
          Untuk keamanan publik, halaman ini hanya mencantumkan kontak email dan LinkedIn (tanpa nomor telepon pribadi). Seluruh studi kasus dan diagram kelistrikan disajikan secara generik tanpa data sensitif pembangkit.
        </p>
      </div>
    </div>
  );
};
