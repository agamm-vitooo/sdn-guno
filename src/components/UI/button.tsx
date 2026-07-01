import { forwardRef, type ButtonHTMLAttributes } from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={clsx(
          "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50",

          {
            "bg-primary text-white hover:bg-secondary":
              variant === "primary",

            "bg-secondary text-white hover:opacity-90":
              variant === "secondary",

            "border border-primary text-primary hover:bg-primary hover:text-white":
              variant === "outline",

            "text-text hover:bg-slate-100 dark:hover:bg-slate-800":
              variant === "ghost",

            "bg-red-600 text-white hover:bg-red-700":
              variant === "danger",
          },

          {
            "h-9 px-3 text-sm": size === "sm",
            "h-10 px-5 text-sm": size === "md",
            "h-12 px-6 text-base": size === "lg",
          },

          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export default Button;