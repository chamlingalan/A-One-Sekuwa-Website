"use client";

import type { CartItem as CartItemType } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import QuantityStepper from "@/components/ui/QuantityStepper";
import DietaryBadge from "@/components/menu/DietaryBadge";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <div className="flex items-center gap-4 border-b border-border py-4">
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-medium text-text">{item.name}</h4>
          <DietaryBadge dietary={item.dietary} />
        </div>
        {item.note && (
          <p className="mt-0.5 text-xs text-text-muted">{item.note}</p>
        )}
        <p className="mt-1 text-sm font-semibold text-accent">
          {formatPrice(item.price)} each
        </p>
      </div>

      <QuantityStepper
        value={item.quantity}
        onChange={(q) => updateQuantity(item.id, q)}
      />

      <p className="min-w-[80px] text-right text-sm font-medium text-text">
        {formatPrice(item.price * item.quantity)}
      </p>

      <button
        onClick={() => removeItem(item.id)}
        className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded text-text-muted transition-colors hover:bg-red-50 hover:text-red-600"
        aria-label={`Remove ${item.name}`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}