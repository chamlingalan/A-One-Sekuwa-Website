import Link from "next/link";
import Container from "@/components/ui/Container";
import { PHONE_NUMBER, STORE_HOURS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg-elevated">
      <Container className="py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-accent text-sm font-bold text-white">
                A
              </div>
              <span className="font-display text-lg font-bold text-text">
                A-One <span className="text-accent">BBQ</span>
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              Authentic charcoal-grilled flavors. Fresh ingredients, traditional
              recipes, and the smoky taste that keeps you coming back.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-text">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Menu" },
                { href: "/location", label: "Find Us" },
                { href: "/cart", label: "Order Now" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-text">Contact</h3>
            <ul className="space-y-2 text-sm text-text-muted">
              <li className="flex items-center gap-2">
                <span className="text-accent">📞</span>
                <a
                  href={`tel:+977${PHONE_NUMBER.replace(/-/g, "")}`}
                  className="hover:text-accent"
                >
                  {PHONE_NUMBER}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent">💬</span>
                <a
                  href={`https://wa.me/977${PHONE_NUMBER.replace(/-/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent"
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent">🕐</span>
                <span>{STORE_HOURS}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center text-xs text-text-muted">
          &copy; {new Date().getFullYear()} A-One BBQ Corner. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}