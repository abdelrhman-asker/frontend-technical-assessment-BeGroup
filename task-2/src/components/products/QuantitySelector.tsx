"use client";

import { Minus, Plus, Trash2 } from "lucide-react";

interface QuantitySelectorBaseProps {
  quantity: number;
  maximum: number;
  disabled?: boolean;
  label?: string;
}

type QuantitySelectorProps = QuantitySelectorBaseProps & (
  | { variant?: "default"; onChange: (quantity: number) => void }
  | {
    variant: "cart";
    onIncrease: () => void;
    onDecrease: () => void;
    onRemove: () => void;
    removeLabel: string;
  }
);

export function QuantitySelector(props: QuantitySelectorProps) {
  const { quantity, maximum, disabled = false, label = "Product quantity" } = props;
  const inline = props.variant === "cart";
  const remove = inline && quantity === 1;
  const buttonClassName = inline
    ? "flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-primary-hover disabled:opacity-50"
    : "flex size-12 items-center justify-center rounded-full hover:bg-border";

  return (
    <div
      role="group"
      aria-label={label}
      className={inline
        ? "flex h-11 w-full min-w-0 items-center rounded-control bg-primary font-medium text-primary-foreground"
        : "inline-flex min-h-12 items-center rounded-control bg-surface"}
    >
      <button
        type="button"
        aria-label={remove ? props.removeLabel : `Decrease ${label.toLowerCase()}`}
        disabled={disabled || (!inline && quantity <= 1)}
        onClick={() => {
          if (props.variant === "cart") {
            if (quantity === 1) props.onRemove();
            else props.onDecrease();
          } else props.onChange(Math.max(1, quantity - 1));
        }}
        className={buttonClassName}
      >
        {remove ? <Trash2 aria-hidden="true" size={18} /> : <Minus aria-hidden="true" size={18} />}
      </button>
      <output
        aria-label={label}
        aria-live="polite"
        aria-atomic="true"
        className={inline
          ? "min-w-0 flex-1 whitespace-nowrap text-center text-label tabular-nums sm:text-secondary"
          : "min-w-8 text-center tabular-nums"}
      >
        {quantity}{inline ? " in cart" : null}
      </output>
      <button
        type="button"
        aria-label={`Increase ${label.toLowerCase()}`}
        disabled={disabled || quantity >= maximum}
        onClick={() => {
          if (props.variant === "cart") props.onIncrease();
          else props.onChange(Math.min(maximum, quantity + 1));
        }}
        className={buttonClassName}
      >
        <Plus aria-hidden="true" size={18} />
      </button>
    </div>
  );
}
