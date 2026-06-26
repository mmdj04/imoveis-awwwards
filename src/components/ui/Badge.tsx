import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "outline";
  className?: string;
}

export default function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium tracking-wide",
        {
          "bg-bg-secondary text-text-secondary": variant === "default",
          "bg-accent text-white": variant === "accent",
          "border border-border text-text-secondary": variant === "outline",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
