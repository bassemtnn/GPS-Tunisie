import { COPY, type Lang } from '../data/catalog';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../utils/commerce';
import { WhatsAppIcon } from './WhatsAppButton';

interface FooterProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export function Footer({ lang, onChangeLang }: FooterProps) {
  return (
    <footer className="bg-[#07090D] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="space-y-3 max-w-sm">
            <a
              href="#top"
              className="font-display-latin text-xl font-bold tracking-tight text-white"
            >
              Track<span className="text-amber-500">TN</span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed">
              {COPY.footer.tagline[lang]}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span>{COPY.footer.serviceHours[lang]}</span>
              <span aria-hidden="true">·</span>
              <a
                href={buildWhatsAppUrl(
                  lang === 'ar'
                    ? 'مرحباً TrackTN، أريد الاستفسار عن أجهزة GPS.'
                    : 'Bonjour TrackTN, je souhaite des informations sur vos traceurs GPS.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#25D366] hover:text-emerald-300 font-medium transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span className="font-mono tabular-nums" dir="ltr">
                  {WHATSAPP_DISPLAY_NUMBER}
                </span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300">
            <a href="#products" className="hover:text-amber-400 transition-colors">
              {COPY.nav.products[lang]}
            </a>
            <a href="#demo" className="hover:text-amber-400 transition-colors">
              {COPY.nav.demo[lang]}
            </a>
            <a href="#comparison" className="hover:text-amber-400 transition-colors">
              {COPY.nav.comparison[lang]}
            </a>
            <a href="#faq" className="hover:text-amber-400 transition-colors">
              {COPY.nav.faq[lang]}
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <span>{COPY.footer.copyright[lang]}</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onChangeLang('ar')}
              className={`cursor-pointer transition-colors ${
                lang === 'ar' ? 'text-amber-400 font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              العربية
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onChangeLang('fr')}
              className={`cursor-pointer transition-colors ${
                lang === 'fr' ? 'text-amber-400 font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Français
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
