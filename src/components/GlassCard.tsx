import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  glow?: boolean;
  interactive?: boolean;
  variant?: "default" | "glass" | "outlined" | "filled";
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, glow, interactive, variant = "default", children, ...props }, ref) => {
    const variants = {
      default: "bg-card border border-border",
      glass: "glass",
      outlined: "bg-transparent border border-border",
      filled: "bg-surface-muted border border-border/40",
    };
    return (
      <motion.div
        ref={ref}
        whileHover={interactive ? { y: -2 } : undefined}
        whileTap={interactive ? { scale: 0.995 } : undefined}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
        className={cn(
          "rounded-2xl transition-shadow",
          variants[variant],
          glow && "shadow-glow",
          interactive && "cursor-pointer hover:shadow-card",
          className,
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  },
);
GlassCard.displayName = "GlassCard";
