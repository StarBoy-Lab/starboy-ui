import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { getProject, projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  return { title: project.title };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <article className="pb-20 sm:pb-24">
      <div className="relative overflow-hidden">
        <div className="bg-hero-glow pointer-events-none absolute inset-0" />
        <div className="bg-grid pointer-events-none absolute inset-0" />
        <Container className="relative pt-16 sm:pt-20">
          <Link
            href="/projects"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute hover:text-accent"
          >
            ← All projects
          </Link>
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            Project
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">
            {project.summary}
          </p>
          
        </Container>
      </div>
      <Container className="mt-8">
        <Card className="relative max-w-2xl p-5 before:pointer-events-none before:absolute before:inset-x-5 before:top-0 before:h-px before:bg-accent/45 sm:p-6">
          <dl className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                Year
              </dt>
              <dd className="mt-1 text-ink">{project.year}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                Role
              </dt>
              <dd className="mt-1 text-ink">{project.role}</dd>
            </div>
          </dl>
        </Card>
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag, i) => (
            <li
              key={`${tag}-${i}`}
              className="rounded-md border border-line bg-card px-2 py-1 font-mono text-[11px] text-mute"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-10 max-w-2xl space-y-5 text-base leading-relaxed text-mute">
          {project.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {project.image ? (
          <figure className="mt-10 max-w-md">
            <div className="overflow-hidden rounded-xl border border-line bg-navy/60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                className="h-auto w-full"
              />
            </div>
            {project.image.caption ? (
              <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                {project.image.caption}
              </figcaption>
            ) : null}
          </figure>
        ) : null}
        {project.links?.length ? (
          <Card className="relative mt-8 max-w-2xl p-5 before:pointer-events-none before:absolute before:inset-x-5 before:top-0 before:h-px before:bg-accent/45 sm:p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">Source</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {project.links.map((link, index) => (
                <ButtonLink
                  key={`${project.slug}-${index}`}
                  href={link.href}
                  variant="secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </ButtonLink>
              ))}
            </div>
          </Card>
        ) : null}
      </Container>
    </article>
  );
}
