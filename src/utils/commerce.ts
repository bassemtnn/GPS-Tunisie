import type { Lang, PlanType, ProductId } from '../data/catalog';

export const BASE_PRICES: Record<ProductId, number> = {
  car: 290,
  moto: 260,
};

export const LIFETIME_ADDON_PRICE = 120;
export const DUO_BUNDLE_DISCOUNT = 30;
export const WHATSAPP_PHONE = '21626363616';
export const WHATSAPP_DISPLAY_NUMBER = '+216 26 36 36 16';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export interface CartItem {
  productId: ProductId;
  plan: PlanType;
  quantity: number;
}

export interface CartTotals {
  devicesSubtotal: number;
  lifetimeSubtotal: number;
  duoPairs: number;
  duoDiscount: number;
  deliveryFee: number;
  total: number;
  itemCount: number;
}

export interface OrderFormData {
  fullName: string;
  phone: string;
  governorate: string;
  address: string;
  installMode: 'technician' | 'delivery';
}

export interface OrderValidationErrors {
  fullName?: string;
  phone?: string;
  governorate?: string;
  address?: string;
}

export interface ConfirmedOrder {
  code: string;
  createdAt: string;
  items: CartItem[];
  totals: CartTotals;
  customer: OrderFormData;
}

export function getUnitPrice(productId: ProductId, plan: PlanType): number {
  return BASE_PRICES[productId] + (plan === 'lifetime' ? LIFETIME_ADDON_PRICE : 0);
}

export function calculateCartTotals(items: CartItem[]): CartTotals {
  let devicesSubtotal = 0;
  let lifetimeSubtotal = 0;
  let carCount = 0;
  let motoCount = 0;
  let itemCount = 0;

  for (const item of items) {
    const qty = Math.max(0, Math.floor(item.quantity));
    if (qty === 0) continue;
    itemCount += qty;
    devicesSubtotal += BASE_PRICES[item.productId] * qty;
    if (item.plan === 'lifetime') {
      lifetimeSubtotal += LIFETIME_ADDON_PRICE * qty;
    }
    if (item.productId === 'car') {
      carCount += qty;
    } else if (item.productId === 'moto') {
      motoCount += qty;
    }
  }

  const duoPairs = Math.min(carCount, motoCount);
  const duoDiscount = duoPairs * DUO_BUNDLE_DISCOUNT;
  const deliveryFee = 0;
  const total = Math.max(0, devicesSubtotal + lifetimeSubtotal - duoDiscount + deliveryFee);

  return {
    devicesSubtotal,
    lifetimeSubtotal,
    duoPairs,
    duoDiscount,
    deliveryFee,
    total,
    itemCount,
  };
}

export function addOrIncrementCartItem(
  items: CartItem[],
  productId: ProductId,
  plan: PlanType,
  delta = 1
): CartItem[] {
  const existingIdx = items.findIndex((i) => i.productId === productId && i.plan === plan);
  if (existingIdx === -1) {
    if (delta <= 0) return items;
    return [...items, { productId, plan, quantity: delta }];
  }
  const nextQty = items[existingIdx].quantity + delta;
  if (nextQty <= 0) {
    return items.filter((_, idx) => idx !== existingIdx);
  }
  return items.map((item, idx) =>
    idx === existingIdx ? { ...item, quantity: nextQty } : item
  );
}

export function normalizeTunisianPhone(raw: string): string {
  const digitsOnly = raw.replace(/\D/g, '');
  if (digitsOnly.startsWith('00216') && digitsOnly.length === 13) {
    return digitsOnly.slice(5);
  }
  if (digitsOnly.startsWith('216') && digitsOnly.length === 11) {
    return digitsOnly.slice(3);
  }
  return digitsOnly;
}

export function isValidTunisianPhone(raw: string): boolean {
  const local = normalizeTunisianPhone(raw);
  return /^[24579]\d{7}$/.test(local);
}

export function validateOrderForm(form: OrderFormData, lang: Lang): OrderValidationErrors {
  const errors: OrderValidationErrors = {};
  if (form.fullName.trim().length < 3) {
    errors.fullName =
      lang === 'ar'
        ? 'يرجى إدخال الاسم الكامل (3 أحرف على الأقل)'
        : 'Veuillez saisir votre nom complet (min. 3 caractères)';
  }
  if (!isValidTunisianPhone(form.phone)) {
    errors.phone =
      lang === 'ar'
        ? 'يرجى إدخال رقم تونسي صحيح من 8 أرقام (مثال: 55 123 456)'
        : 'Numéro tunisien invalide à 8 chiffres (ex : 55 123 456)';
  }
  if (!form.governorate.trim()) {
    errors.governorate =
      lang === 'ar' ? 'يرجى اختيار الولاية' : 'Veuillez choisir votre gouvernorat';
  }
  if (form.address.trim().length < 3) {
    errors.address =
      lang === 'ar'
        ? 'يرجى إدخال المعتمدية أو العنوان التقريبي'
        : 'Veuillez indiquer votre délégation ou adresse';
  }
  return errors;
}

export function generateOrderCode(seedTimestamp = Date.now()): string {
  const suffix = String(seedTimestamp % 10000).padStart(4, '0');
  return `TRK-2026-${suffix}`;
}

export function formatPrice(amount: number, lang: Lang): string {
  return lang === 'ar' ? `${amount} د.ت` : `${amount} DT`;
}
