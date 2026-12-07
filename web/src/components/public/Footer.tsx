import React from 'react';
import { Terminal, Shield, ArrowUp, Mail, Copy, ExternalLink } from 'lucide-react';
import type { Profile } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { copyToClipboard } from '../../utils/clipboard';

interface FooterProps {
  profile?: Profile | null;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const { lang, t } = useLanguage();
  const { showToast } = useToast();

  const fullName = profile?.full_name || "Narwastu Dwi Nilan Bara' Allo";
  const email = profile?.email || 'dwinarwastu02@gmail.com';
  const githubUrl = profile?.github_url || 'https://github.com/dwinarwastu';
  const linkedinUrl = profile?.linkedin_url || 'https://linkedin.com/in/dwinarwastu';
  const displayLocation = lang === 'id' ? t.locationText : (profile?.location || t.locationText);

  const sendEmailLabel = lang === 'id' ? `Kirim email ke ${email}` : `Send email to ${email}`;
  const copyEmailLabel = lang === 'id' ? 'Salin alamat email' : 'Copy email address';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = async () => {
    const copied = await copyToClipboard(email);
    if (copied) {
      showToast(t.emailCopied);
    }
  };

  return (
    <footer className="bg-white border-t border-brand-200 mt-10 sm:mt-20 scroll-mt-20" id="contact">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 sm:pb-8 border-b border-brand-200">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-sm sm:text-base text-brand-900">{fullName}</span>
              <span className="font-mono text-[10px] sm:text-[11px] px-2 py-0.5 bg-brand-100 text-brand-800 border border-brand-200 uppercase font-semibold">
                Backend Systems
              </span>
            </div>
            <p className="text-xs text-brand-500 font-mono">
              {t.footerSub}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono shrink-0">
            <span className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-2.5 py-1.5 border border-emerald-200 font-semibold text-[11px] sm:text-xs shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
              {t.apiOnline}
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center justify-center gap-1 text-brand-700 hover:text-brand-900 bg-brand-50 hover:bg-brand-100 transition-colors border border-brand-300 px-3 py-1.5 text-[11px] sm:text-xs font-semibold shrink-0 cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              {t.topBtn}
            </button>
          </div>
        </div>

        {/* Direct Contact & Profile Links (Target of Header #contact CTA) */}
        <div className="py-5 sm:py-6 border-b border-brand-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-brand-900">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
              <span>{t.directContact}</span>
            </div>
            <p className="text-xs text-brand-600 font-mono leading-relaxed">
              {displayLocation}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <div className="inline-flex items-stretch min-h-[40px] max-w-full border border-brand-900 bg-brand-900 text-white shadow-2xs">
              <a
                href={`mailto:${email}`}
                title={sendEmailLabel}
                aria-label={sendEmailLabel}
                className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 text-xs font-semibold hover:bg-brand-800 transition-colors min-w-0"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="truncate">{email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                title={copyEmailLabel}
                aria-label={copyEmailLabel}
                className="inline-flex items-center justify-center px-2.5 border-l border-brand-700 bg-brand-900 hover:bg-brand-800 transition-colors shrink-0 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5 text-brand-200" />
              </button>
            </div>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3 sm:px-3.5 py-2 bg-white text-brand-800 border border-brand-300 text-xs font-semibold hover:bg-brand-50 hover:border-brand-400 transition-colors"
            >
              <svg aria-hidden="true" className="w-3.5 h-3.5 fill-[#0a66c2] shrink-0" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              <span>LinkedIn</span>
              <ExternalLink className="w-3 h-3 text-brand-400 shrink-0" />
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3 sm:px-3.5 py-2 bg-white text-brand-800 border border-brand-300 text-xs font-semibold hover:bg-brand-50 hover:border-brand-400 transition-colors"
            >
              <svg aria-hidden="true" className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 text-brand-400 shrink-0" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 text-xs font-mono text-brand-500">
          <div>
            © {new Date().getFullYear()} {fullName}. {t.rightsReserved}
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="flex items-center gap-1">
              <Terminal className="w-3.5 h-3.5 text-brand-400" />
              Go 1.23+ // Chi Router
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-brand-400" />
              SQLite CGO-Free
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
