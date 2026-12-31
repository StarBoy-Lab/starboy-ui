import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
};

export function Card({ children, className, hover = false, ...rest }: CardProps) {
  return (
    <div
      {...rest}
      className={cn(
        "glass rounded-2xl border border-line bg-card/80 shadow-[var(--card-shadow)]",
        hover &&
          "transition-colors duration-200 hover:border-accent/35 hover:shadow-[var(--card-shadow-hover)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
