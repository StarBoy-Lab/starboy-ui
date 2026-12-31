import { AppLink } from "@/components/AppLink";
import { cn } from "@/lib/cn";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  target?: string;
  rel?: string;
  "data-ref"?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  target,
  rel,
  "data-ref": dataRef,
}: ButtonLinkProps) {
  const styles = {
    primary:
      "bg-accent text-on-accent hover:bg-accent-soft shadow-[0_0_24px_rgb(var(--accent-rgb)_/_0.18)]",
    secondary:
      "border border-line bg-transparent text-ink hover:border-accent/50 hover:bg-accent/5",
    ghost: "text-mute hover:text-ink",
  } as const;

  return (
    <AppLink
      href={href}
      target={target}
      rel={rel}
      data-ref={dataRef}
      className={cn(
        "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium transition-colors",
        styles[variant],
        className,
      )}
    >
      {children}
    </AppLink>
  );
}
