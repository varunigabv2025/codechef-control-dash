import { cn } from "@/lib/utils";
import { LucideIcon, TrendingDown, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn } from "./fade-in";


interface MetricCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  footer?: string;
  className?: string;
  
  delay?: number;
}

export function MetricCard({
  label,
  value,
  icon: Icon,
  trend = "neutral",
  trendValue,
  footer,
  className,
  
  delay = 0,
}: MetricCardProps) {
  return (
    <FadeIn delay={delay}>
      <motion.div
        whileHover={{
          y: -5,
          scale: 1.02,
        }}
        transition={{
          duration: 0.2,
        }}
        className={cn(
          "group relative overflow-hidden rounded-2xl",
          "border border-border/60",
          "bg-card/70 backdrop-blur-xl",
          "p-5",
          "shadow-sm transition-all duration-300",
          "hover:border-primary/30 hover:shadow-2xl",
          className
        )}
      >
        {/* Glow */}
        <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
        </div>

        {/* Header */}
        <div className="relative flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-widest text-muted-foreground">
            {label}
          </span>

          <Icon className="h-5 w-5 text-primary transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110" />
        </div>

        {/* Value */}
      <div className="relative mt-4 font-mono text-3xl font-bold tracking-tight">
  {value}
</div>

        {(trendValue || footer) && (
          <div className="relative mt-4 flex items-center justify-between">
            {trendValue ? (
              <div
                className={cn(
                  "flex items-center gap-1 text-xs font-medium",
                  trend === "up" && "text-green-400",
                  trend === "down" && "text-red-400",
                  trend === "neutral" && "text-muted-foreground"
                )}
              >
                {trend === "up" && (
                  <TrendingUp className="h-3.5 w-3.5" />
                )}

                {trend === "down" && (
                  <TrendingDown className="h-3.5 w-3.5" />
                )}

                {trendValue}
              </div>
            ) : (
              <div />
            )}

            {footer && (
              <span className="text-xs text-muted-foreground">
                {footer}
              </span>
            )}
          </div>
        )}
      </motion.div>
    </FadeIn>
  );
}