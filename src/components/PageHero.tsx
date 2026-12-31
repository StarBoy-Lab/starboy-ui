import type { ReactNode } from "react";
import { Container } from "@/components/Container";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
};

export function PageHero({ eyebrow, title, description, action }: PageHeroProps) {
  return (
    <Container as="header" className="pt-16 pb-10 sm:pt-20 sm:pb-12">
      <p className="eyebrow font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
        {eyebrow}
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">
        {description}
      </p>
      {action ? <div className="mt-5">{action}</div> : null}
    </Container>
  );
}
