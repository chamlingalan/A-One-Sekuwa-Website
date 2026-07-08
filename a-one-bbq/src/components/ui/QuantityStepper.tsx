"use client";

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export default function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
}: QuantityStepperProps) {
  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        className="flex h-8 w-8 items-center justify-center rounded border border-border text-text-muted transition-colors hover:bg-gray-100 disabled:pointer-events-none disabled:opacity-40"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="flex h-8 w-10 items-center justify-center text-sm font-medium text-text">
        {value}
      </span>
      <button
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        className="flex h-8 w-8 items-center justify-center rounded border border-border text-text-muted transition-colors hover:bg-gray-100 disabled:pointer-events-none disabled:opacity-40"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}