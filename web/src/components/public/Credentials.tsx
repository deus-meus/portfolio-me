import React from 'react';
import { Award, CheckCircle2, Clock, ExternalLink } from 'lucide-react';
import type { Credential } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface CredentialsProps {
  credentials?: Credential[];
}

export const CredentialsSection: React.FC<CredentialsProps> = ({ credentials = [] }) => {
  const { lang, t } = useLanguage();

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-10 sm:py-12 border-t border-brand-200" id="credentials">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-brand-200">
        <div>
          <span className="font-mono text-xs font-semibold text-accent uppercase tracking-wider">
            {t.credTag}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-900 mt-1">
            {t.credTitle}
          </h2>
        </div>
        <p className="text-sm text-brand-600 max-w-md mt-2 md:mt-0 font-normal">
          {t.credDesc}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {credentials.map((c, idx) => {
          const isUT = (c.issuer || '').toLowerCase().includes('universitas terbuka');
          const override =
            lang === 'id'
              ? t.credOverrides[c.credential_id] ?? (isUT ? t.credOverrides['UT-S1-SI-2026'] : undefined)
              : undefined;

          const displayTitle = override?.title || c.title;
          const displayIssuer = override?.issuer || c.issuer;
          const displayDate = override?.issue_date || c.issue_date;
          const isOngoing = /present|sekarang/i.test(displayDate);

          return (
            <div
              key={c.id || idx}
              className="bg-white border border-brand-200 p-4 sm:p-5 flex items-start justify-between gap-3 sm:gap-4 hover:border-brand-400 transition-colors"
            >
              <div className="flex items-start gap-3 sm:gap-3.5">
                <div className="p-2 sm:p-2.5 bg-brand-50 border border-brand-200 text-brand-700 shrink-0">
                  <Award className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <h3 className="font-bold text-brand-900 text-sm sm:text-base leading-snug">{displayTitle}</h3>
                    {isOngoing ? (
                      <span className="inline-flex items-center gap-1 font-mono text-[9px] sm:text-[10px] bg-sky-50 text-sky-800 border border-sky-200 px-1.5 py-0.5 shrink-0">
                        <Clock className="w-3 h-3 text-accent" />
                        {t.inProgressBadge}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-mono text-[9px] sm:text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-1.5 py-0.5 shrink-0">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        {t.verifiedBadge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-brand-600 font-medium">{displayIssuer}</p>
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-3 font-mono text-[10px] sm:text-xs text-brand-500 pt-0.5 sm:pt-1">
                    <span>ID: {c.credential_id}</span>
                    <span>•</span>
                    <span>{isOngoing ? t.periodLabel : t.issuedLabel}{displayDate}</span>
                  </div>
                </div>
              </div>

              {c.verification_url && (
                <a
                  href={c.verification_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 text-brand-400 hover:text-brand-900 transition-colors border border-transparent hover:border-brand-200 shrink-0"
                  title="Verify Credential"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
