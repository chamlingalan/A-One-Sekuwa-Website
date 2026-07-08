"use client";

import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit";
}

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  disabled = false,
  className = "",
  type = "button",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50";

  const variants = {
    primary: "bg-accent text-white hover:bg-accent-hover",
    secondary: "bg-text text-white hover:opacity-90",
    outline:
      "border-2 border-accent text-accent hover:bg-accent hover:text-white",
    ghost: "text-text-muted hover:text-text hover:bg-gray-100",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}