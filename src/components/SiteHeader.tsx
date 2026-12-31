import { AppLink } from "@/components/AppLink";
import { Container } from "@/components/Container";
import { Logo } from "@/components/Logo";
import { navItems, site } from "@/data/site";

export function SiteHeader({
  santa = false,
  newyear = false,
}: {
  santa?: boolean;
  newyear?: boolean;
}) {
  return (
    <header className="site-sticky glass border-b border-line">
      <Container as="div" className="flex h-16 items-center justify-between gap-4">
        <AppLink href="/" className="flex items-center gap-2 text-ink">
          <Logo size={28} santa={santa} newyear={newyear} />
          <span className="font-mono text-xs uppercase tracking-[0.18em]">{site.name}</span>
        </AppLink>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          {navItems.map((item) => (
            <AppLink key={item.href} href={item.href} className="text-mute transition-colors hover:text-ink">
              {item.label}
            </AppLink>
          ))}
        </nav>
      </Container>
    </header>
  );
}
