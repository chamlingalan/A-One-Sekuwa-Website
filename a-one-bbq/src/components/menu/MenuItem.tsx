"use client";

import type { MenuItem as MenuItemType } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import DietaryBadge from "./DietaryBadge";

interface MenuItemProps {
  item: MenuItemType;
}

export default function MenuItem({ item }: MenuItemProps) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <div className="flex items-center gap-4 rounded-lg border border-border bg-bg-elevated p-4 transition-shadow hover:shadow-sm">
      <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-100 text-sm text-text-muted">
        {item.hasPhoto ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent-light to-gray-100">
            <span className="text-center text-[10px] leading-tight text-accent/60">
              {item.category}
            </span>
          </div>
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gray-50">
            <span className="text-2xl text-gray-300">🍽</span>
          </div>
        )}
      </div>

      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-medium text-text">{item.name}</h3>
          <DietaryBadge dietary={item.dietary} />
        </div>
        {item.note && (
          <p className="mt-0.5 text-xs text-text-muted">{item.note}</p>
        )}
        <p className="mt-1 text-sm font-semibold text-accent">
          {formatPrice(item.price)}
        </p>
      </div>

      <button
        onClick={() =>
          addItem({
            id: item.id,
            name: item.name,
            price: item.price,
            note: item.note,
            dietary: item.dietary,
          })
        }
        className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-accent text-white transition-colors hover:bg-accent-hover"
        aria-label={`Add ${item.name} to cart`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    </div>
  );
}