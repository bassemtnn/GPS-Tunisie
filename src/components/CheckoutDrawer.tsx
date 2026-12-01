import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { COPY, GOVERNORATES, PRODUCTS, type Lang, type PlanType, type ProductId } from '../data/catalog';
import {
  buildWhatsAppUrl,
  calculateCartTotals,
  formatPrice,
  generateOrderCode,
  getUnitPrice,
  validateOrderForm,
  type CartItem,
  type ConfirmedOrder,
  type OrderFormData,
  type OrderValidationErrors,
} from '../utils/commerce';
import { WhatsAppIcon } from './WhatsAppButton';

interface CheckoutDrawerProps {
  open: boolean;
  lang: Lang;
  items: CartItem[];
  recentOrders: ConfirmedOrder[];
  onClose: () => void;
  onUpdateQty: (productId: ProductId, plan: PlanType, delta: number) => void;
  onChangePlan: (productId: ProductId, fromPlan: PlanType, toPlan: PlanType) => void;
  onOrderConfirmed: (order: ConfirmedOrder) => void;
}

const INITIAL_FORM: OrderFormData = {
  fullName: '',
  phone: '',
  governorate: 'tunis',
  address: '',
  installMode: 'technician',
};

export function CheckoutDrawer({
  open,
  lang,
  items,
  recentOrders,
  onClose,
  onUpdateQty,
  onChangePlan,
  onOrderConfirmed,
}: CheckoutDrawerProps) {
  const [form, setForm] = useState<OrderFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<OrderValidationErrors>({});
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  const totals = calculateCartTotals(items);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateOrderForm(form, lang);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0 || items.length === 0) {
      return;
    }

    const order: ConfirmedOrder = {
      code: generateOrderCode(Date.now()),
      createdAt: new Date().toLocaleString(lang === 'ar' ? 'ar-TN' : 'fr-TN'),
      items: items.map((i) => ({ ...i })),
      totals,
      customer: { ...form },
    };

    setConfirmedOrder(order);
    onOrderConfirmed(order);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={COPY.checkout.title[lang]}
    >
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-200"
      />

      {/* Slide-over panel */}
      <div className="relative z-10 flex h-full w-full max-w-lg flex-col border-s border-white/[0.1] bg-[#0B0E15] shadow-2xl">
            {/* Drawer Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-amber-500 shrink-0" aria-hidden="true" />
                <h2 className="text-base font-bold text-white">
                  {COPY.checkout.title[lang]}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label={lang === 'ar' ? 'إغلاق سلة الطلب' : 'Fermer le panier'}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/[0.1] text-slate-300 hover:bg-white/[0.06] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {confirmedOrder ? (
                /* Confirmed Receipt View */
                <div className="space-y-6">
                  <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 space-y-3">
                    <div className="flex items-center gap-2.5 text-emerald-400">
                      <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                      <h3 className="text-lg font-bold text-white">
                        {COPY.checkout.confirmedTitle[lang]}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {COPY.checkout.confirmedSub[lang]}
                    </p>
                    <p className="font-mono text-sm font-bold text-amber-400 tabular-nums" dir="ltr">
                      #{confirmedOrder.code}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/[0.08] bg-[#0E121A] p-5 space-y-3 text-sm">
                    <div className="flex justify-between text-slate-300">
                      <span>{COPY.checkout.nameLabel[lang]}</span>
                      <span className="font-semibold text-white">
                        {confirmedOrder.customer.fullName}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>{COPY.checkout.phoneLabel[lang]}</span>
                      <span className="font-mono text-white tabular-nums" dir="ltr">
                        {confirmedOrder.customer.phone}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>{COPY.checkout.govLabel[lang]}</span>
                      <span className="text-white">
                        {GOVERNORATES.find((g) => g.id === confirmedOrder.customer.governorate)?.[
                          lang
                        ] ?? confirmedOrder.customer.governorate}{' '}
                        · {confirmedOrder.customer.address}
                      </span>
                    </div>
                    <div className="pt-3 border-t border-white/[0.08] flex justify-between items-baseline">
                      <span className="font-semibold text-white">
                        {COPY.checkout.total[lang]}
                      </span>
                      <span className="font-mono text-xl font-bold text-amber-400 tabular-nums">
                        {formatPrice(confirmedOrder.totals.total, lang)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <a
                      href={buildWhatsAppUrl(
                        lang === 'ar'
                          ? `مرحباً TrackTN، قمت بتأكيد الطلب #${confirmedOrder.code} باسم ${confirmedOrder.customer.fullName} (المجموع: ${confirmedOrder.totals.total} د.ت).`
                          : `Bonjour TrackTN, je confirme ma commande #${confirmedOrder.code} au nom de ${confirmedOrder.customer.fullName} (Total : ${confirmedOrder.totals.total} DT).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-bold text-[#062111] hover:bg-[#22C35E] transition-colors min-h-[44px]"
                    >
                      <WhatsAppIcon className="w-5 h-5 shrink-0" />
                      <span>
                        {lang === 'ar'
                          ? 'إرسال تأكيد الطلب عبر واتساب'
                          : 'Envoyer la confirmation sur WhatsApp'}
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={handleClose}
                      className="w-full rounded-lg border border-white/[0.12] bg-[#0E121A] px-4 py-3 text-sm font-bold text-white hover:bg-white/[0.06] transition-colors cursor-pointer min-h-[44px]"
                    >
                      {COPY.checkout.newOrder[lang]}
                    </button>
                  </div>
                </div>
              ) : items.length === 0 ? (
                /* Empty Cart State + Recent Orders if any */
                <div className="space-y-8 py-6">
                  <div className="text-center space-y-4">
                    <p className="text-sm text-slate-400">{COPY.checkout.empty[lang]}</p>
                    <a
                      href="#products"
                      onClick={handleClose}
                      className="inline-flex items-center justify-center rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-bold text-[#080A0F] hover:bg-amber-400 transition-colors"
                    >
                      {COPY.checkout.browseProducts[lang]}
                    </a>
                  </div>

                  {recentOrders.length > 0 && (
                    <div className="space-y-3 border-t border-white/[0.08] pt-6">
                      <h3 className="text-xs font-semibold text-slate-400">
                        {COPY.checkout.recentOrders[lang]}
                      </h3>
                      <ul className="space-y-3">
                        {recentOrders.map((ord) => (
                          <li
                            key={ord.code}
                            className="rounded-xl border border-white/[0.08] bg-[#0E121A] p-4 flex items-center justify-between gap-4 text-xs"
                          >
                            <div className="space-y-1">
                              <div className="font-mono font-bold text-amber-400" dir="ltr">
                                #{ord.code}
                              </div>
                              <div className="text-slate-300">
                                {ord.customer.fullName} · {ord.totals.itemCount}{' '}
                                {lang === 'ar' ? 'جهاز' : 'boîtier(s)'}
                              </div>
                            </div>
                            <div className="font-mono text-sm font-bold text-white tabular-nums">
                              {formatPrice(ord.totals.total, lang)}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                /* Populated Cart + COD Checkout Form */
                <>
                  {/* Itemized List */}
                  <ul className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
                    {items.map((item) => {
                      const product = PRODUCTS[item.productId];
                      const unit = getUnitPrice(item.productId, item.plan);
                      return (
                        <li
                          key={`${item.productId}-${item.plan}`}
                          className="py-4 first:pt-0 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="space-y-1">
                              <h3 className="text-sm font-bold text-white">
                                {product.name[lang]}
                              </h3>
                              <p className="text-xs text-slate-400">
                                {item.plan === 'lifetime'
                                  ? COPY.products.planLifetime[lang]
                                  : COPY.products.planAnnual[lang]}
                              </p>
                            </div>
                            <span className="font-mono text-sm font-bold text-amber-400 tabular-nums whitespace-nowrap">
                              {formatPrice(unit * item.quantity, lang)}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3">
                            {/* Plan quick switch */}
                            <button
                              type="button"
                              onClick={() =>
                                onChangePlan(
                                  item.productId,
                                  item.plan,
                                  item.plan === 'annual' ? 'lifetime' : 'annual'
                                )
                              }
                              className="text-xs font-medium text-slate-300 underline decoration-white/25 underline-offset-4 hover:text-amber-400 transition-colors cursor-pointer"
                            >
                              {item.plan === 'annual'
                                ? lang === 'ar'
                                  ? 'ترقية إلى مدى الحياة (+120 د.ت)'
                                  : 'Passer à vie (+120 DT)'
                                : lang === 'ar'
                                  ? 'العودة للسنة الأولى مجاناً'
                                  : 'Revenir à 1ère année offerte'}
                            </button>

                            {/* Quantity Steppers */}
                            <div className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#0E121A] p-1">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.productId, item.plan, -1)}
                                aria-label={
                                  lang === 'ar'
                                    ? `إنقاص كمية ${product.name.ar}`
                                    : `Diminuer quantité ${product.name.fr}`
                                }
                                className="inline-flex items-center justify-center w-8 h-8 rounded-md text-slate-300 hover:bg-white/[0.08] hover:text-white cursor-pointer"
                              >
                                {item.quantity === 1 ? (
                                  <Trash2 className="w-3.5 h-3.5 text-red-400" />
                                ) : (
                                  <Minus className="w-3.5 h-3.5" />
                                )}
                              </button>
                              <span className="w-7 text-center font-mono text-sm font-bold text-white tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.productId, item.plan, 1)}
                                aria-label={
                                  lang === 'ar'
                                    ? `زيادة كمية ${product.name.ar}`
                                    : `Augmenter quantité ${product.name.fr}`
                                }
                                className="inline-flex items-center justify-center w-8 h-8 rounded-md text-slate-300 hover:bg-white/[0.08] hover:text-white cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Order Totals Breakdown */}
                  <div className="rounded-xl border border-white/[0.08] bg-[#0E121A] p-4 space-y-2.5 text-sm">
                    <div className="flex justify-between text-slate-300">
                      <span>{COPY.checkout.subtotal[lang]}</span>
                      <span className="font-mono tabular-nums">
                        {formatPrice(totals.devicesSubtotal, lang)}
                      </span>
                    </div>

                    {totals.lifetimeSubtotal > 0 && (
                      <div className="flex justify-between text-slate-300">
                        <span>{COPY.checkout.lifetimeAddon[lang]}</span>
                        <span className="font-mono tabular-nums">
                          +{formatPrice(totals.lifetimeSubtotal, lang)}
                        </span>
                      </div>
                    )}

                    {totals.duoDiscount > 0 && (
                      <div className="flex justify-between text-emerald-400 font-medium">
                        <span>{COPY.checkout.duoDiscount[lang]}</span>
                        <span className="font-mono tabular-nums">
                          -{formatPrice(totals.duoDiscount, lang)}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between text-slate-300">
                      <span>{COPY.checkout.delivery[lang]}</span>
                      <span className="text-emerald-400 font-medium">
                        {COPY.checkout.free[lang]}
                      </span>
                    </div>

                    <div className="pt-3 border-t border-white/[0.08] flex justify-between items-baseline">
                      <span className="font-bold text-white">{COPY.checkout.total[lang]}</span>
                      <span
                        data-testid="cart-total-amount"
                        className="font-mono text-2xl font-bold text-amber-400 tabular-nums"
                      >
                        {formatPrice(totals.total, lang)}
                      </span>
                    </div>
                  </div>

                  {/* Cash on Delivery Form */}
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <h3 className="text-sm font-bold text-white">
                      {COPY.checkout.formTitle[lang]}
                    </h3>

                    <div className="space-y-1.5">
                      <label htmlFor="cod-name" className="block text-xs font-medium text-slate-300">
                        {COPY.checkout.nameLabel[lang]}
                      </label>
                      <input
                        id="cod-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                        placeholder={COPY.checkout.namePlaceholder[lang]}
                        className="w-full rounded-lg border border-white/[0.12] bg-[#0E121A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-500"
                      />
                      {errors.fullName && (
                        <p role="alert" className="text-xs text-red-400">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="cod-phone"
                        className="block text-xs font-medium text-slate-300"
                      >
                        {COPY.checkout.phoneLabel[lang]}
                      </label>
                      <input
                        id="cod-phone"
                        type="tel"
                        dir="ltr"
                        value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                        placeholder={COPY.checkout.phonePlaceholder[lang]}
                        className="w-full rounded-lg border border-white/[0.12] bg-[#0E121A] px-3.5 py-2.5 text-sm font-mono text-white placeholder:text-slate-500 focus:border-amber-500"
                      />
                      {errors.phone && (
                        <p role="alert" className="text-xs text-red-400">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="cod-gov"
                          className="block text-xs font-medium text-slate-300"
                        >
                          {COPY.checkout.govLabel[lang]}
                        </label>
                        <select
                          id="cod-gov"
                          value={form.governorate}
                          onChange={(e) => setForm((f) => ({ ...f, governorate: e.target.value }))}
                          className="w-full rounded-lg border border-white/[0.12] bg-[#0E121A] px-3.5 py-2.5 text-sm text-white focus:border-amber-500"
                        >
                          {GOVERNORATES.map((gov) => (
                            <option key={gov.id} value={gov.id} className="bg-[#0B0E15]">
                              {gov[lang]}
                            </option>
                          ))}
                        </select>
                        {errors.governorate && (
                          <p role="alert" className="text-xs text-red-400">
                            {errors.governorate}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="cod-address"
                          className="block text-xs font-medium text-slate-300"
                        >
                          {COPY.checkout.addressLabel[lang]}
                        </label>
                        <input
                          id="cod-address"
                          type="text"
                          value={form.address}
                          onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                          placeholder={COPY.checkout.addressPlaceholder[lang]}
                          className="w-full rounded-lg border border-white/[0.12] bg-[#0E121A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-500"
                        />
                        {errors.address && (
                          <p role="alert" className="text-xs text-red-400">
                            {errors.address}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Installation Mode Selector */}
                    <div className="space-y-1.5">
                      <span className="block text-xs font-medium text-slate-300">
                        {COPY.checkout.installLabel[lang]}
                      </span>
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, installMode: 'technician' }))}
                          aria-pressed={form.installMode === 'technician'}
                          className={`rounded-lg px-3 py-2.5 text-xs font-semibold border transition-colors cursor-pointer ${
                            form.installMode === 'technician'
                              ? 'border-amber-500 bg-amber-500/15 text-white'
                              : 'border-white/[0.1] bg-[#0E121A] text-slate-300'
                          }`}
                        >
                          {COPY.checkout.installTech[lang]}
                        </button>
                        <button
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, installMode: 'delivery' }))}
                          aria-pressed={form.installMode === 'delivery'}
                          className={`rounded-lg px-3 py-2.5 text-xs font-semibold border transition-colors cursor-pointer ${
                            form.installMode === 'delivery'
                              ? 'border-amber-500 bg-amber-500/15 text-white'
                              : 'border-white/[0.1] bg-[#0E121A] text-slate-300'
                          }`}
                        >
                          {COPY.checkout.installDelivery[lang]}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-amber-500 px-5 py-3.5 text-sm font-bold text-[#080A0F] hover:bg-amber-400 transition-colors cursor-pointer min-h-[48px]"
                    >
                      {COPY.checkout.submitOrder[lang]} · {formatPrice(totals.total, lang)}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
  );
}
