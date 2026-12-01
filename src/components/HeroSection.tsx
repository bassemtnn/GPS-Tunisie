import { useState } from 'react';
import { ArrowDownLeft, ArrowDownRight, Play, ShieldCheck } from 'lucide-react';
import { COPY, PRODUCTS, type Lang, type ProductId } from '../data/catalog';
import { formatPrice } from '../utils/commerce';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onQuickAdd: (productId: ProductId) => void;
}

export function HeroSection({ lang, onChangeLang, onQuickAdd }: HeroSectionProps) {
  const [activeVehicle, setActiveVehicle] = useState<ProductId>('car');
  const activeProduct = PRODUCTS[activeVehicle];
  const ArrowIcon = lang === 'ar' ? ArrowDownLeft : ArrowDownRight;

  return (
    <section id="top" className="relative overflow-hidden border-b border-white/[0.08]">
      {/* Subtle architectural radial gradient glow — disciplined 10% warm accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 start-1/2 -translate-x-1/2 h-[420px] w-[860px] rounded-full bg-amber-500/[0.06] blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
        {/* Two-column stretched split hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              {/* Language Switcher + Clean Unboxed Regional Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs font-medium text-slate-400 tracking-wide">
                  {COPY.hero.eyebrow[lang]}
                </p>

                <div
                  role="group"
                  aria-label={lang === 'ar' ? 'تغيير اللغة' : 'Changer de langue'}
                  className="inline-flex items-center rounded-lg bg-[#11151E] p-1 border border-white/[0.08]"
                >
                  <button
                    type="button"
                    onClick={() => onChangeLang('ar')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      lang === 'ar'
                        ? 'bg-amber-500 text-[#080A0F]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    العربية
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLang('fr')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      lang === 'fr'
                        ? 'bg-amber-500 text-[#080A0F]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Français
                  </button>
                </div>
              </div>

              <h1 className="text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold leading-[1.15] tracking-tight text-white">
                {COPY.hero.headline[lang]}
              </h1>

              <p className="text-base leading-relaxed text-slate-300 max-w-xl">
                {COPY.hero.subhead[lang]}
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#products"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold text-[#080A0F] hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>{COPY.hero.primaryCta[lang]}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#demo"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-white/[0.02] px-5 py-3 text-sm font-semibold text-white hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <Play className="w-4 h-4 text-amber-400" aria-hidden="true" />
                  <span>{COPY.hero.secondaryCta[lang]}</span>
                </a>
              </div>
            </div>

            {/* Quiet Trust Line (unboxed metadata) */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-6 border-t border-white/[0.08] text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
                {lang === 'ar' ? 'ضمان سنتين شامل' : 'Garantie 2 ans'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'ar' ? 'السنة الأولى للتطبيق مجاناً' : '1ère année app offerte'}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'ar' ? 'الدفع عند الاستلام' : 'Paiement à la livraison'}</span>
            </div>
          </div>

          {/* Interactive Car / Moto Visual Showcase Column */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] lg:min-h-[470px] rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0E121A]">
              {(['car', 'moto'] as const).map((vehicleId) => {
                const isActive = activeVehicle === vehicleId;
                const prod = PRODUCTS[vehicleId];
                return (
                  <div
                    key={vehicleId}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-all duration-500 ease-out ${
                      isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03] pointer-events-none'
                    }`}
                  >
                    <ResilientImage
                      src={prod.heroImage}
                      alt={prod.imageAlt[lang]}
                      fallbackTitle={prod.name[lang]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                );
              })}

              {/* Measured contrast scrim for overlaid controls */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0F]/95 via-[#080A0F]/35 to-[#080A0F]/20"
              />

              {/* Top Interactive Vehicle Selector */}
              <div className="relative z-10 flex items-center justify-between p-4 sm:p-6">
                <div
                  role="tablist"
                  aria-label={lang === 'ar' ? 'اختر نوع المركبة' : 'Choisir le type de véhicule'}
                  className="inline-flex items-center rounded-xl bg-[#080A0F]/85 backdrop-blur-md p-1 border border-white/[0.12]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeVehicle === 'car'}
                    onClick={() => setActiveVehicle('car')}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      activeVehicle === 'car'
                        ? 'bg-amber-500 text-[#080A0F]'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    {COPY.hero.carTab[lang]}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeVehicle === 'moto'}
                    onClick={() => setActiveVehicle('moto')}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      activeVehicle === 'moto'
                        ? 'bg-amber-500 text-[#080A0F]'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    {COPY.hero.motoTab[lang]}
                  </button>
                </div>
              </div>

              {/* Bottom Product Caption & Direct Add Strip inside Hero Frame */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-amber-400">
                    {activeProduct.category[lang]}
                  </p>
                  <h2 className="text-lg sm:text-xl font-bold text-white">
                    {activeProduct.name[lang]}
                  </h2>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-end">
                    <span className="block font-mono text-2xl font-bold text-white tabular-nums">
                      {formatPrice(activeProduct.price, lang)}
                    </span>
                    <span className="text-xs text-slate-300">
                      {lang === 'ar' ? 'شامل التركيب والضمان' : 'Pose & garantie incluses'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(activeVehicle)}
                    className="rounded-lg bg-white text-[#080A0F] hover:bg-amber-400 px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[42px]"
                  >
                    {COPY.hero.quickOrder[lang]}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-white/[0.08] divide-y sm:divide-y-0 lg:divide-x lg:rtl:divide-x-reverse divide-white/[0.08]">
          {COPY.hero.metrics.map((m, idx) => (
            <div key={idx} className="py-5 px-4 lg:px-6 flex flex-col gap-1">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {m.value[lang]}
              </span>
              <span className="text-xs sm:text-sm text-slate-400 leading-snug">
                {m.label[lang]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
