"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "@/components/ui/Container";
import { useCartStore } from "@/store/cart-store";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/location", label: "Location" },
  { href: "/cart", label: "Cart" },
];

export default function Header() {
  const pathname = usePathname();
  const totalItems = useCartStore((s) => s.totalItems());
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg-elevated/95 backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-accent text-sm font-bold text-white">
              A
            </div>
            <span className="font-display text-lg font-bold text-text">
              A-One <span className="text-accent">BBQ</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors hover:text-accent ${
                  pathname === link.href
                    ? "font-medium text-accent"
                    : "text-text-muted"
                }`}
              >
                {link.label}
                {link.href === "/cart" && totalItems > 0 && (
                  <span className="ml-1 rounded-full bg-accent px-1.5 py-0.5 text-xs text-white">
                    {totalItems}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex items-center gap-2 md:hidden"
            aria-label="Toggle menu"
          >
            {totalItems > 0 && (
              <span className="rounded-full bg-accent px-1.5 py-0.5 text-xs text-white">
                {totalItems}
              </span>
            )}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-text"
            >
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </Container>

      {mobileOpen && (
        <nav className="border-t border-border bg-bg-elevated px-4 pb-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block py-3 text-sm transition-colors hover:text-accent ${
                pathname === link.href
                  ? "font-medium text-accent"
                  : "text-text-muted"
              }`}
            >
              {link.label}
              {link.href === "/cart" && totalItems > 0 && (
                <span className="ml-2 rounded-full bg-accent px-1.5 py-0.5 text-xs text-white">
                  {totalItems}
                </span>
              )}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}