"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "relative inline-flex items-center justify-center font-medium transition-all duration-300 ease-out",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
          "disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-accent text-white hover:bg-accent-hover shadow-lg shadow-accent/20":
              variant === "primary",
            "bg-bg-secondary text-text-primary hover:bg-border":
              variant === "secondary",
            "text-text-primary hover:text-accent":
              variant === "ghost",
            "border border-border text-text-primary hover:border-accent hover:text-accent":
              variant === "outline",
          },
          {
            "h-9 px-4 text-sm rounded-full": size === "sm",
            "h-11 px-6 text-sm rounded-full": size === "md",
            "h-13 px-8 text-base rounded-full": size === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
