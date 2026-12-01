import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, ShoppingBag } from 'lucide-react';
import { COPY, PRODUCTS, type Lang, type PlanType, type ProductId } from '../data/catalog';
import {
  DUO_BUNDLE_DISCOUNT,
  formatPrice,
  getUnitPrice,
  LIFETIME_ADDON_PRICE,
} from '../utils/commerce';
import { ResilientImage } from './ResilientImage';

interface ProductsSectionProps {
  lang: Lang;
  onAddToCart: (productId: ProductId, plan: PlanType) => void;
  onAddDuoPack: () => void;
}

export function ProductsSection({
  lang,
  onAddToCart,
  onAddDuoPack,
}: ProductsSectionProps) {
  const [selectedPlans, setSelectedPlans] = useState<Record<ProductId, PlanType>>({
    car: 'annual',
    moto: 'annual',
  });
  const [expandedSpecs, setExpandedSpecs] = useState<Record<ProductId, boolean>>({
    car: false,
    moto: false,
  });

  const productList = [PRODUCTS.car, PRODUCTS.moto];

  return (
    <section id="products" className="py-16 lg:py-24 border-b border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="text-xs font-medium text-amber-400">
            {COPY.products.kicker[lang]}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {COPY.products.title[lang]}
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            {COPY.products.subtitle[lang]}
          </p>
        </div>

        {/* 2-Column Flagship Product Grid — Uniform 4:3 Imagery & Aligned Baselines */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {productList.map((product) => {
            const plan = selectedPlans[product.id];
            const finalUnitPrice = getUnitPrice(product.id, plan);
            const specsOpen = expandedSpecs[product.id];

            return (
              <article
                key={product.id}
                className="flex flex-col rounded-2xl border border-white/[0.09] bg-[#0E121A] overflow-hidden transition-transform duration-200 ease-out hover:-translate-y-0.5"
              >
                {/* Uniform 4:3 Product Hardware Photography */}
                <div className="relative aspect-[4/3] w-full bg-[#121620] overflow-hidden border-b border-white/[0.07]">
                  <ResilientImage
                    src={product.image}
                    alt={product.imageAlt[lang]}
                    fallbackTitle={product.name[lang]}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>

                {/* Card Body */}
                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    {/* Clean unboxed metadata + Title + Price */}
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-slate-400">
                        {product.category[lang]}
                        <span className="mx-2" aria-hidden="true">·</span>
                        <span className="text-amber-400">{product.tag[lang]}</span>
                      </p>

                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                          {product.name[lang]}
                        </h3>
                        <span className="font-mono text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums whitespace-nowrap shrink-0">
                          {formatPrice(finalUnitPrice, lang)}
                        </span>
                      </div>

                      <p className="text-sm text-slate-400 leading-relaxed">
                        {product.subtitle[lang]}
                      </p>
                    </div>

                    {/* Key Highlights */}
                    <ul className="space-y-2.5 border-t border-white/[0.07] pt-5">
                      {product.highlights[lang].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                          <Check className="w-4 h-4 text-amber-500 shrink-0 mt-1" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Interactive Platform Plan Selector */}
                    <div className="space-y-2 pt-2">
                      <span className="block text-xs font-medium text-slate-400">
                        {COPY.products.planLabel[lang]}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedPlans((prev) => ({ ...prev, [product.id]: 'annual' }))
                          }
                          aria-pressed={plan === 'annual'}
                          className={`rounded-lg px-3.5 py-2.5 text-start text-xs font-semibold border transition-colors cursor-pointer ${
                            plan === 'annual'
                              ? 'border-amber-500 bg-amber-500/12 text-white'
                              : 'border-white/[0.09] bg-[#0A0D13] text-slate-300 hover:border-white/[0.2]'
                          }`}
                        >
                          {COPY.products.planAnnual[lang]}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedPlans((prev) => ({ ...prev, [product.id]: 'lifetime' }))
                          }
                          aria-pressed={plan === 'lifetime'}
                          className={`rounded-lg px-3.5 py-2.5 text-start text-xs font-semibold border transition-colors cursor-pointer ${
                            plan === 'lifetime'
                              ? 'border-amber-500 bg-amber-500/12 text-white'
                              : 'border-white/[0.09] bg-[#0A0D13] text-slate-300 hover:border-white/[0.2]'
                          }`}
                        >
                          {COPY.products.planLifetime[lang]}
                        </button>
                      </div>
                    </div>

                    {/* Expandable Technical Specification Sheet */}
                    <div className="border-t border-white/[0.07] pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedSpecs((prev) => ({
                            ...prev,
                            [product.id]: !prev[product.id],
                          }))
                        }
                        aria-expanded={specsOpen}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-amber-400 transition-colors cursor-pointer"
                      >
                        <span>
                          {specsOpen
                            ? COPY.products.hideSpecs[lang]
                            : COPY.products.viewSpecs[lang]}
                        </span>
                        {specsOpen ? (
                          <ChevronUp className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>

                      {specsOpen && (
                        <dl className="mt-4 divide-y divide-white/[0.06] text-xs">
                          {product.specs.map((spec, idx) => (
                            <div key={idx} className="py-2 flex items-center justify-between gap-4">
                              <dt className="text-slate-400">{spec.label[lang]}</dt>
                              <dd className="font-mono text-slate-200 text-end tabular-nums">
                                {spec.value[lang]}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>
                  </div>

                  {/* Contiguous Purchase Footer */}
                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4">
                    <div className="text-xs text-slate-400">
                      <span className="block text-slate-200 font-semibold">
                        {lang === 'ar' ? 'الدفع عند الاستلام' : 'Paiement à la livraison'}
                      </span>
                      <span>
                        {plan === 'lifetime'
                          ? lang === 'ar'
                            ? `شامل اشتراك مدى الحياة (+${LIFETIME_ADDON_PRICE} د.ت)`
                            : `Inclut accès à vie (+${LIFETIME_ADDON_PRICE} DT)`
                          : lang === 'ar'
                            ? 'توصيل وتركيب في 24 ولاية'
                            : 'Livraison 24 gouvernorats'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddToCart(product.id, plan)}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-[#080A0F] hover:bg-amber-400 transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
                    >
                      <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {COPY.products.addToCart[lang]} · {formatPrice(finalUnitPrice, lang)}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Pack Duo Bundle Strip (Car 290 + Moto 260 - 30 = 520 DT) */}
        <div className="mt-8 rounded-2xl border border-amber-500/25 bg-[#10141D] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-amber-400">
              {lang === 'ar'
                ? `عرض الثنائي · وفر ${DUO_BUNDLE_DISCOUNT} دينار تلقائياً`
                : `Offre Duo · Économisez ${DUO_BUNDLE_DISCOUNT} DT automatiquement`}
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {COPY.products.duoTitle[lang]}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {COPY.products.duoDesc[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-sm text-slate-500 line-through tabular-nums">
                {formatPrice(550, lang)}
              </span>
              <span className="font-mono text-3xl font-bold text-white tabular-nums">
                {formatPrice(520, lang)}
              </span>
            </div>
            <button
              type="button"
              onClick={onAddDuoPack}
              className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#080A0F] hover:bg-amber-400 transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
            >
              {COPY.products.duoCta[lang]}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
