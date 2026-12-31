import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <div>
      <div className="relative overflow-hidden">
        <div className="bg-hero-glow pointer-events-none absolute inset-0" />
        <div className="bg-grid pointer-events-none absolute inset-0" />
        <div className="relative">
          <PageHero
            eyebrow="Projects"
            title="Cybersecurity experience & projects"
            description="Recent talks and independent projects, as described on the resume and LinkedIn. Please visit Education Archive for past projects"
          />
        </div>
      </div>
      <Container className="grid gap-5 pb-20 lg:grid-cols-2 sm:pb-24">
        {projects.map((project) => (
          <Link key={project.slug} href={`/projects/${project.slug}`}>
            <Card
              hover
              className="relative h-full overflow-hidden p-6 before:pointer-events-none before:absolute before:inset-x-6 before:top-0 before:h-px before:bg-accent/45 motion-safe:hover:shadow-[var(--card-shadow-hover),0_0_28px_rgb(var(--accent-rgb)_/_0.14)] sm:p-8"
            >
              <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                <span>{project.year}</span>
                <span>{project.role}</span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold text-ink">
                {project.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-mute">
                {project.summary}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <li
                    key={`${tag}-${i}`}
                    className="rounded-md border border-line bg-navy/50 px-2 py-1 font-mono text-[11px] text-mute"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                View details →
              </p>
            </Card>
          </Link>
        ))}
      </Container>
    </div>
  );
}
