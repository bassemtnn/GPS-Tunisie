import type { Lang } from '../data/catalog';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../utils/commerce';

interface WhatsAppButtonProps {
  lang: Lang;
}

export function WhatsAppIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 3.2C8.94 3.2 3.2 8.94 3.2 16c0 2.256.59 4.46 1.712 6.4L3.08 29.12l6.912-1.812A12.74 12.74 0 0 0 16.004 28.8c7.064 0 12.8-5.74 12.8-12.8S23.068 3.2 16.004 3.2zm0 23.436a10.58 10.58 0 0 1-5.402-1.48l-.388-.23-4.102 1.076 1.096-3.998-.252-.402A10.59 10.59 0 0 1 5.364 16c0-5.866 4.774-10.64 10.64-10.64 2.842 0 5.514 1.108 7.522 3.118a10.57 10.57 0 0 1 3.116 7.522c0 5.866-4.772 10.636-10.638 10.636zm5.834-7.972c-.32-.16-1.894-.934-2.188-1.04-.294-.108-.508-.16-.72.16-.214.32-.826 1.04-1.014 1.254-.186.214-.374.24-.694.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.896-1.778-2.216-.188-.32-.02-.494.14-.654.144-.144.32-.374.48-.56.16-.186.214-.32.32-.534.106-.214.054-.4-.026-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55l-.614-.01c-.214 0-.56.08-.854.4-.294.32-1.12 1.094-1.12 2.668s1.146 3.096 1.306 3.31c.16.214 2.256 3.444 5.466 4.83.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.126.614-.092 1.894-.774 2.16-1.522.268-.748.268-1.388.188-1.522-.08-.134-.294-.214-.614-.374z" />
    </svg>
  );
}

export function WhatsAppButton({ lang }: WhatsAppButtonProps) {
  const defaultMsg =
    lang === 'ar'
      ? 'مرحباً TrackTN، أريد الاستفسار عن جهاز GPS للسيارة (290 د.ت) أو الدراجة (260 د.ت).'
      : 'Bonjour TrackTN, je souhaite des informations sur les traceurs GPS Voiture (290 DT) ou Moto (260 DT).';

  const href = buildWhatsAppUrl(defaultMsg);

  return (
    <div className="fixed bottom-4 end-4 sm:bottom-6 sm:end-6 z-40 group flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="pointer-events-none hidden sm:inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#0E121A]/95 px-3 py-2 text-xs font-semibold text-white shadow-lg opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200 whitespace-nowrap"
      >
        <span>{lang === 'ar' ? 'تواصل عبر واتساب' : 'WhatsApp'}</span>
        <span className="font-mono text-[#25D366] tabular-nums" dir="ltr">
          {WHATSAPP_DISPLAY_NUMBER}
        </span>
      </span>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          lang === 'ar'
            ? `تواصل عبر واتساب على الرقم ${WHATSAPP_DISPLAY_NUMBER}`
            : `Contacter sur WhatsApp au ${WHATSAPP_DISPLAY_NUMBER}`
        }
        className="inline-flex items-center justify-center rounded-full bg-[#25D366] text-[#062111] shadow-lg shadow-black/45 hover:bg-[#22C35E] hover:-translate-y-0.5 transition-all duration-200 w-13 h-13"
      >
        <WhatsAppIcon className="w-7 h-7 shrink-0" />
      </a>
    </div>
  );
}
