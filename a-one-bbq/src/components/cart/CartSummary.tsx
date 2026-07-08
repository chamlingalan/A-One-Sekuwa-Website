"use client";

import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { MIN_ORDER_AMOUNT } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function CartSummary() {
  const subtotal = useCartStore((s) => s.subtotal());
  const totalItems = useCartStore((s) => s.totalItems());
  const items = useCartStore((s) => s.items);
  const remaining = Math.max(0, MIN_ORDER_AMOUNT - subtotal);
  const progress = Math.min(100, (subtotal / MIN_ORDER_AMOUNT) * 100);
  const canCheckout = subtotal >= MIN_ORDER_AMOUNT;

  const buildWhatsAppUrl = () => {
    const lines = items.map(
      (i) =>
        `• ${i.name}${i.note ? ` (${i.note})` : ""} × ${i.quantity} = NPR ${i.price * i.quantity}`,
    );
    const text = `*A-One BBQ Corner Order*\n\n${lines.join("\n")}\n\n*Subtotal: NPR ${subtotal}*\n\nPlease confirm pickup time.`;
    return `https://wa.me/9779818366500?text=${encodeURIComponent(text)}`;
  };

  if (items.length === 0) {
    return (
      <div className="py-12 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-text-muted"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-text">Your cart is empty</h3>
        <p className="mt-1 text-sm text-text-muted">
          Browse our menu and add items to get started.
        </p>
        <Button href="/menu" variant="primary" className="mt-4">
          View Menu
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-muted">Items ({totalItems})</span>
          <span className="font-medium text-text">
            {formatPrice(subtotal)}
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${Math.min(100, progress)}%` }}
            />
          </div>
          {!canCheckout ? (
            <p className="text-xs text-text-muted">
              Add {formatPrice(remaining)} more to reach the minimum order of{" "}
              {formatPrice(MIN_ORDER_AMOUNT)}
            </p>
          ) : (
            <p className="text-xs font-medium text-green-600">
              Minimum order met! You can now checkout.
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <div className="flex items-center justify-between">
          <span className="text-base font-semibold text-text">Subtotal</span>
          <span className="text-lg font-bold text-accent">
            {formatPrice(subtotal)}
          </span>
        </div>
      </div>

      <Button
        variant="primary"
        disabled={!canCheckout}
        className="w-full"
        onClick={() => {
          if (canCheckout) {
            window.open(buildWhatsAppUrl(), "_blank");
          }
        }}
      >
        {canCheckout ? "Checkout via WhatsApp" : `Add ${formatPrice(remaining)} more`}
      </Button>
    </div>
  );
}