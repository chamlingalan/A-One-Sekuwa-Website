interface BadgeProps {
  children: React.ReactNode;
  variant?: "accent" | "veg" | "nonveg";
}

export default function Badge({ children, variant = "accent" }: BadgeProps) {
  const variants = {
    accent: "bg-accent text-white",
    veg: "bg-green-100 text-green-800",
    nonveg: "bg-red-100 text-red-800",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variants[variant]}`}
    >
      {children}
    </span>
  );
}