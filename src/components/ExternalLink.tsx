import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "plain";

const styles: Record<Variant, string> = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-on-accent shadow-[0_0_24px_rgb(var(--accent-rgb)_/_0.18)] transition-colors hover:bg-accent-soft",
  secondary:
    "inline-flex items-center justify-center gap-2 rounded-lg border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/50 hover:bg-accent/5",
  ghost: "inline-flex items-center gap-1.5 text-mute transition-colors hover:text-ink",
  plain: "text-accent transition-colors hover:text-accent-soft",
};

/** Outbound link to one of the owner's own profiles. rel="me" marks it as an identity link. */
export function ExternalLink({
  href,
  children,
  variant = "plain",
  className,
  label,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="me noopener"
      aria-label={label}
      className={cn(styles[variant], className)}
    >
      {children}
    </a>
  );
}
