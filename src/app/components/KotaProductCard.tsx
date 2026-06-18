import { Check, Minus, Plus, ShoppingCart } from "lucide-react";
import { useState } from "react";
import type { KotaProduct } from "../types/commerce";

interface KotaProductCardProps {
  product: KotaProduct;
  onAdd: (product: KotaProduct, quantity: number) => void;
  isRecentlyAdded?: boolean;
}

export function KotaProductCard({ product, onAdd, isRecentlyAdded = false }: KotaProductCardProps) {
  const [quantity, setQuantity] = useState(1);

  function changeQuantity(next: number) {
    setQuantity(Math.max(1, next));
  }

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-amber-600/20 bg-neutral-900">
      <div className="relative h-56 overflow-hidden">
        {product.image ? (
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top,#f59e0b33,#171717_60%)]">
            <span className="text-6xl font-bold text-white/20">{product.name.charAt(0)}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-white">{product.name}</h3>
            <p className="mt-1 text-sm text-gray-300">{product.description}</p>
          </div>
          <span className="rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-black">R{product.price}</span>
        </div>
      </div>

      <div className="space-y-4 p-6">
        <div className="inline-flex items-center rounded-full border border-white/10 bg-black/30">
          <button
            type="button"
            onClick={() => changeQuantity(quantity - 1)}
            className="px-3 py-2 text-gray-300 transition-colors hover:text-white"
            aria-label={`Decrease ${product.name} quantity`}
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-12 px-4 text-center font-semibold text-white">{quantity}</span>
          <button
            type="button"
            onClick={() => changeQuantity(quantity + 1)}
            className="px-3 py-2 text-gray-300 transition-colors hover:text-white"
            aria-label={`Increase ${product.name} quantity`}
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onAdd(product, quantity)}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold transition-colors ${
            isRecentlyAdded
              ? "bg-emerald-500 text-white hover:bg-emerald-400"
              : "bg-amber-500 text-black hover:bg-amber-400"
          }`}
        >
          {isRecentlyAdded ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
          {isRecentlyAdded ? "Added to Cart" : "Add to Order"}
        </button>
      </div>
    </div>
  );
}
