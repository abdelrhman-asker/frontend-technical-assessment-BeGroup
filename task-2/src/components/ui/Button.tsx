import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  loadingLabel?: string;
  icon?: ReactNode;
  iconPosition?: "start" | "end";
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-foreground",
  secondary:
    "border border-border bg-background text-foreground hover:bg-surface active:bg-border",
  ghost: "bg-transparent text-foreground hover:bg-surface active:bg-border",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 text-secondary",
  md: "min-h-11 px-6 text-action",
  lg: "min-h-13 px-8 text-action",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
}: Pick<ButtonProps, "variant" | "size" | "fullWidth" | "className"> = {}) {
  return `inline-flex items-center justify-center gap-2 rounded-control font-medium transition-[color,background-color,border-color,box-shadow,transform,opacity] enabled:active:scale-[0.98] disabled:pointer-events-none ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? "w-full" : ""} ${className}`;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    children,
    className = "",
    disabled = false,
    fullWidth = false,
    icon,
    iconPosition = "start",
    loading = false,
    loadingLabel = "Loading",
    size = "md",
    type = "button",
    variant = "primary",
    ...buttonProps
  },
  ref,
) {
  const isDisabled = disabled || loading;
  const content = loading ? (
    <>
      <span
        aria-hidden="true"
        className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none"
      />
      <span>{loadingLabel}</span>
    </>
  ) : (
    <>
      {icon && iconPosition === "start" ? icon : null}
      <span>{children}</span>
      {icon && iconPosition === "end" ? icon : null}
    </>
  );

  return (
    <button
      ref={ref}
      {...buttonProps}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={buttonStyles({ variant, size, fullWidth, className })}
    >
      {content}
    </button>
  );
});
