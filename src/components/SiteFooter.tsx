import { AppLink } from "@/components/AppLink";
import { Container } from "@/components/Container";
import { Logo } from "@/components/Logo";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer glass mt-auto border-t border-line">
      <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Logo size={24} className="rounded-md" />
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{site.name}</p>
            <p className="mt-1 text-xs text-faint">© {new Date().getFullYear()} · {site.tagline}</p>
          </div>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <AppLink href="/projects" className="text-mute transition-colors hover:text-ink">Projects</AppLink>
          <AppLink href="/updates" className="text-mute transition-colors hover:text-ink">Update Log</AppLink>
          <AppLink href="/about" className="text-mute transition-colors hover:text-ink">About</AppLink>
        </nav>
      </Container>
    </footer>
  );
}
