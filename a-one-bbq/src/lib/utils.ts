import type { CartItem } from "@/types";
import { WHATSAPP_NUMBER } from "./constants";

export function formatPrice(price: number): string {
  return `NPR ${price.toLocaleString("ne-NP")}`;
}

export function buildWhatsAppUrl(items: CartItem[]): string {
  const lines = items.map(
    (i) => `• ${i.name}${i.note ? ` (${i.note})` : ""} × ${i.quantity} = NPR ${i.price * i.quantity}`,
  );
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const text = `*A-One BBQ Corner Order*\n\n${lines.join("\n")}\n\n*Subtotal: NPR ${subtotal}*\n\nPlease confirm pickup time.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function getCategorySlug(category: string): string {
  return category.toLowerCase().replace(/\s+/g, "-");
}