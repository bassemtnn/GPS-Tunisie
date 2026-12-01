import { useEffect, useState } from 'react';
import { CheckoutDrawer } from './components/CheckoutDrawer';
import { ComparisonAndProof } from './components/ComparisonAndProof';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LiveTrackerDemo } from './components/LiveTrackerDemo';
import { Navbar } from './components/Navbar';
import { ProductsSection } from './components/ProductsSection';
import { WhatsAppButton } from './components/WhatsAppButton';
import type { Lang, PlanType, ProductId } from './data/catalog';
import {
  addOrIncrementCartItem,
  calculateCartTotals,
  type CartItem,
  type ConfirmedOrder,
} from './utils/commerce';

const STORAGE_CART_KEY = 'tracktn_cart_v1';
const STORAGE_ORDERS_KEY = 'tracktn_orders_v1';

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadStoredJson<CartItem[]>(STORAGE_CART_KEY, [])
  );
  const [recentOrders, setRecentOrders] = useState<ConfirmedOrder[]>(() =>
    loadStoredJson<ConfirmedOrder[]>(STORAGE_ORDERS_KEY, [])
  );
  const [cartOpen, setCartOpen] = useState(false);

  // Sync HTML direction and lang attributes seamlessly on bilingual toggle
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(recentOrders));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentOrders]);

  const totals = calculateCartTotals(cart);

  const handleAddToCart = (productId: ProductId, plan: PlanType = 'annual') => {
    setCart((prev) => addOrIncrementCartItem(prev, productId, plan, 1));
    setCartOpen(true);
  };

  const handleAddDuoPack = () => {
    setCart((prev) => {
      const withCar = addOrIncrementCartItem(prev, 'car', 'annual', 1);
      return addOrIncrementCartItem(withCar, 'moto', 'annual', 1);
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (productId: ProductId, plan: PlanType, delta: number) => {
    setCart((prev) => addOrIncrementCartItem(prev, productId, plan, delta));
  };

  const handleChangePlan = (productId: ProductId, fromPlan: PlanType, toPlan: PlanType) => {
    setCart((prev) => {
      const target = prev.find((i) => i.productId === productId && i.plan === fromPlan);
      if (!target) return prev;
      const withoutOld = prev.filter((i) => !(i.productId === productId && i.plan === fromPlan));
      return addOrIncrementCartItem(withoutOld, productId, toPlan, target.quantity);
    });
  };

  const handleOrderConfirmed = (order: ConfirmedOrder) => {
    setRecentOrders((prev) => [order, ...prev.slice(0, 4)]);
    setCart([]);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#080A0F] text-[#F4F6F9]">
      <Navbar
        lang={lang}
        cartCount={totals.itemCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <HeroSection
          lang={lang}
          onChangeLang={setLang}
          onQuickAdd={(productId) => handleAddToCart(productId, 'annual')}
        />

        <ProductsSection
          lang={lang}
          onAddToCart={handleAddToCart}
          onAddDuoPack={handleAddDuoPack}
        />

        <LiveTrackerDemo
          lang={lang}
          onOrderVehicle={(vehicle) => handleAddToCart(vehicle, 'annual')}
        />

        <ComparisonAndProof
          lang={lang}
          onOrderProduct={(productId) => handleAddToCart(productId, 'annual')}
        />
      </main>

      <Footer lang={lang} onChangeLang={setLang} />

      <WhatsAppButton lang={lang} />

      <CheckoutDrawer
        open={cartOpen}
        lang={lang}
        items={cart}
        recentOrders={recentOrders}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onChangePlan={handleChangePlan}
        onOrderConfirmed={handleOrderConfirmed}
      />
    </div>
  );
}
