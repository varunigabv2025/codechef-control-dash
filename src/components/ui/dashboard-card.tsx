import * as React from "react";
import { cn } from "@/lib/utils";

interface DashboardCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
  hover?: boolean;
}

export function DashboardCard({
  className,
  glow = false,
  hover = true,
  children,
  ...props
}: DashboardCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl",
        "border border-border/60",
        "bg-card/70 backdrop-blur-xl",
        "shadow-sm",
        "transition-all duration-300 ease-out",

        hover &&
          "hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl",

        glow &&
          "before:absolute before:inset-0 before:bg-gradient-to-br before:from-primary/10 before:to-transparent before:pointer-events-none",

        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}