import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { COPY, FAQS, IMAGES, TESTIMONIALS, type Lang, type ProductId } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface ComparisonAndProofProps {
  lang: Lang;
  onOrderProduct: (productId: ProductId) => void;
}

export function ComparisonAndProof({ lang, onOrderProduct }: ComparisonAndProofProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="comparison" className="py-16 lg:py-24 border-b border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 1. Technical Comparison Table */}
        <div>
          <div className="max-w-2xl mb-8 space-y-3">
            <p className="text-xs font-medium text-amber-400">
              {COPY.comparison.kicker[lang]}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {COPY.comparison.title[lang]}
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/[0.09] bg-[#0E121A]">
            <table className="w-full text-start border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-white/[0.08] bg-[#0B0E15] text-sm">
                  <th scope="col" className="py-4 px-5 text-start font-semibold text-slate-400">
                    {COPY.comparison.featureCol[lang]}
                  </th>
                  <th scope="col" className="py-4 px-5 text-start font-bold text-white">
                    {COPY.comparison.carCol[lang]}
                  </th>
                  <th scope="col" className="py-4 px-5 text-start font-bold text-amber-400">
                    {COPY.comparison.motoCol[lang]}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {COPY.comparison.rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-5 font-medium text-slate-300">{row.f[lang]}</td>
                    <td className="py-3.5 px-5 text-white tabular-nums">{row.c[lang]}</td>
                    <td className="py-3.5 px-5 text-slate-200 tabular-nums">{row.m[lang]}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-white/[0.08] bg-[#0B0E15]">
                  <td className="py-4 px-5 text-xs text-slate-400">
                    {lang === 'ar' ? 'الدفع عند الاستلام في 24 ولاية' : 'Paiement à la livraison'}
                  </td>
                  <td className="py-4 px-5">
                    <button
                      type="button"
                      onClick={() => onOrderProduct('car')}
                      className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-[#080A0F] hover:bg-amber-400 transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
                    >
                      {lang === 'ar' ? 'اطلب جهاز السيارة — 290 د.ت' : 'Commander Voiture — 290 DT'}
                    </button>
                  </td>
                  <td className="py-4 px-5">
                    <button
                      type="button"
                      onClick={() => onOrderProduct('moto')}
                      className="rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#080A0F] hover:bg-amber-400 transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
                    >
                      {lang === 'ar' ? 'اطلب جهاز الدراجة — 260 د.ت' : 'Commander Moto — 260 DT'}
                    </button>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* 2. Installation & Mobile Experience Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-white/[0.09] bg-[#0E121A] min-h-[320px]">
            <ResilientImage
              src={IMAGES.installApp}
              alt={
                lang === 'ar'
                  ? 'سائق يتابع موقع سيارته عبر تطبيق TrackTN على الهاتف الذكي'
                  : 'Conducteur consultant le suivi GPS TrackTN sur son smartphone'
              }
              fallbackTitle="TrackTN App"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-3">
              <p className="text-xs font-medium text-amber-400">
                {COPY.comparison.processKicker[lang]}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {COPY.comparison.processTitle[lang]}
              </h2>
            </div>

            <ol className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
              {COPY.comparison.steps.map((step) => (
                <li key={step.num} className="py-5 flex items-start gap-4">
                  <span className="font-mono text-sm font-bold text-amber-400 tabular-nums pt-0.5 shrink-0">
                    {step.num}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white">{step.title[lang]}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{step.desc[lang]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* 3. Attributable Tunisian Customer Testimonials */}
        <div className="space-y-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {COPY.comparison.testimonialsTitle[lang]}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <figure
                key={idx}
                className="flex flex-col justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#0E121A] p-6"
              >
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-amber-400">{t.metric[lang]}</p>
                  <blockquote className="text-sm text-slate-200 leading-relaxed">
                    “{t.quote[lang]}”
                  </blockquote>
                </div>

                <figcaption className="pt-4 border-t border-white/[0.07] space-y-0.5">
                  <div className="text-sm font-bold text-white">{t.name[lang]}</div>
                  <div className="text-xs text-slate-400">
                    {t.role[lang]} · {t.city[lang]}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* 4. FAQ Accordion */}
        <div id="faq" className="scroll-mt-24 max-w-3xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {COPY.comparison.faqTitle[lang]}
          </h2>

          <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-start cursor-pointer group"
                  >
                    <span className="text-base font-semibold text-white group-hover:text-amber-400 transition-colors">
                      {item.q[lang]}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-amber-400' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm text-slate-300 leading-relaxed">
                      {item.a[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
