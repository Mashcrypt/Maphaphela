import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, ShoppingBag, Store } from "lucide-react";
import { defaultKotaProducts } from "../data/kotaProducts";
import { listKotaProducts } from "../lib/orders";
import type { KotaProduct, OrderItem } from "../types/commerce";
import { KotaProductCard } from "../components/KotaProductCard";
import { KotaCart } from "../components/KotaCart";
import { KotaCheckoutForm } from "../components/KotaCheckoutForm";
import { OrderPolicyCard } from "../components/OrderPolicyCard";

export function OrderKotas() {
  const [products, setProducts] = useState<KotaProduct[]>(defaultKotaProducts);
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [recentlyAdded, setRecentlyAdded] = useState<{
    productId: string;
    name: string;
    quantity: number;
  } | null>(null);

  useEffect(() => {
    setProducts(listKotaProducts().filter((product) => product.active));
  }, []);

  useEffect(() => {
    if (!recentlyAdded) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setRecentlyAdded(null);
    }, 2500);

    return () => window.clearTimeout(timeoutId);
  }, [recentlyAdded]);

  function addToCart(product: KotaProduct, quantity: number) {
    setCart((current) => {
      const existing = current.find((item) => item.productId === product.id);
      if (existing) {
        return current.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [
        ...current,
        {
          productId: product.id,
          name: product.name,
          quantity,
          price: product.price,
        },
      ];
    });

    setRecentlyAdded({
      productId: product.id,
      name: product.name,
      quantity,
    });
  }

  function changeQuantity(productId: string, quantity: number) {
    setCart((current) =>
      current
        .map((item) => (item.productId === productId ? { ...item, quantity: Math.max(1, quantity) } : item))
        .filter((item) => item.quantity > 0),
    );
  }

  function removeFromCart(productId: string) {
    setCart((current) => current.filter((item) => item.productId !== productId));
  }

  function resetCart() {
    setCart([]);
  }

  return (
    <div className="bg-neutral-950">
      <section className="relative overflow-hidden bg-black py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.2),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(245,158,11,0.1),transparent_35%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-300">
              <Store className="h-4 w-4" />
              Collection only at Maphaphela Lounge
            </div>
            <h1 className="text-5xl font-bold text-white md:text-6xl">
              Order <span className="text-amber-400">Kotas</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-gray-300">
              Fast, simple kota ordering built for mobile. Add your favourite kota, choose a collection date and time, and collect at Maphaphela Lounge.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/20"
              >
                Back to Menu
              </Link>
              <a
                href="#kota-menu"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 font-semibold text-black transition-colors hover:bg-amber-400"
              >
                Start Your Order
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-neutral-900 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <OrderPolicyCard />
        </div>
      </section>

      <section id="kota-menu" className="bg-black py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-4xl font-bold text-white">Kotas Menu</h2>
              <p className="mt-3 text-gray-400">These products are editable later, so you can change names, prices, and images easily.</p>
            </div>
            <div className="rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-300">
              Kotas only for now
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <KotaProductCard
                key={product.id}
                product={product}
                onAdd={addToCart}
                isRecentlyAdded={recentlyAdded?.productId === product.id}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-900 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-white">Cart & Checkout</h2>
            <p className="mt-3 text-gray-400">Review your order, then choose your collection details.</p>
          </div>

          <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
            <KotaCart
              items={cart}
              onChangeQuantity={changeQuantity}
              onRemove={removeFromCart}
              recentlyAdded={recentlyAdded}
            />
            <KotaCheckoutForm items={cart} onOrderPlaced={resetCart} />
          </div>
        </div>
      </section>
    </div>
  );
}
