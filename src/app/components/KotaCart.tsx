import { Minus, Plus, Trash2 } from "lucide-react";
import type { OrderItem } from "../types/commerce";

interface KotaCartProps {
  items: OrderItem[];
  onChangeQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
  recentlyAdded?: {
    productId: string;
    name: string;
    quantity: number;
  } | null;
}

export function KotaCart({ items, onChangeQuantity, onRemove, recentlyAdded }: KotaCartProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className={`rounded-[1.75rem] border bg-neutral-900 p-6 transition-all ${
      recentlyAdded ? "border-emerald-500/40 shadow-[0_0_0_1px_rgba(16,185,129,0.12)]" : "border-amber-600/20"
    }`}>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-white">Your Order</h3>
          <p className="text-sm text-gray-400">Kotas only. Collection at Maphaphela Lounge.</p>
        </div>
        <div className="rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-300">
          {items.reduce((sum, item) => sum + item.quantity, 0)} items
        </div>
      </div>

      {recentlyAdded && (
        <div className="mb-5 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">
          <span className="font-semibold">{recentlyAdded.quantity} x {recentlyAdded.name}</span> added to your cart.
        </div>
      )}

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/10 bg-black/20 px-5 py-8 text-center text-gray-500">
          Your cart is empty. Add a kota to begin your order.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.productId} className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="font-semibold text-white">{item.name}</h4>
                  <p className="mt-1 text-sm text-gray-400">R{item.price} each</p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(item.productId)}
                  className="text-gray-500 transition-colors hover:text-red-400"
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="inline-flex items-center rounded-full border border-white/10 bg-black/40">
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(item.productId, item.quantity - 1)}
                    className="px-3 py-2 text-gray-300 transition-colors hover:text-white"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-12 px-4 text-center font-semibold text-white">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(item.productId, item.quantity + 1)}
                    className="px-3 py-2 text-gray-300 transition-colors hover:text-white"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <p className="font-semibold text-amber-400">R{item.price * item.quantity}</p>
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-4">
            <div className="flex items-center justify-between text-sm text-amber-100">
              <span>Subtotal</span>
              <span>R{subtotal}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-lg font-bold text-white">
              <span>Total</span>
              <span>R{subtotal}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
