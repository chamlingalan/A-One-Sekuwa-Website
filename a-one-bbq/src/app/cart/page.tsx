"use client";

import Container from "@/components/ui/Container";
import CartItem from "@/components/cart/CartItem";
import CartSummary from "@/components/cart/CartSummary";
import { useCartStore } from "@/store/cart-store";

export default function CartPage() {
  const items = useCartStore((s) => s.items);

  return (
    <Container className="py-8">
      <h1 className="font-display text-3xl font-bold text-text">Your Order</h1>
      <p className="mt-1 text-text-muted">
        Minimum order of NPR 2,000 required for checkout
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {items.length > 0 ? (
            <div>
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-border bg-bg-elevated p-12 text-center">
              <p className="text-text-muted">
                Your cart is empty. Browse our menu to add items.
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-lg border border-border bg-bg-elevated p-6">
            <h2 className="text-lg font-semibold text-text">Order Summary</h2>
            <div className="mt-4">
              <CartSummary />
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}