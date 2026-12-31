import { ButtonLink } from "@/components/ButtonLink";
import { Card } from "@/components/Card";
import { ChristmasCountdown } from "@/components/ChristmasCountdown";
import { ChristmasHeroScene } from "@/components/ChristmasHeroScene";
import { Container } from "@/components/Container";
import { TerminalDemo } from "@/components/TerminalDemo";
import { TimeGreeting } from "@/components/TimeGreeting";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { christmasCountdownTargetMs, CHRISTMAS_COUNTDOWN_TITLE } from "@/lib/holiday";
import { holidayActive } from "@/lib/holiday-active";
import { terminalDemoSteps } from "@/lib/terminal-demo";

export default function HomePage() {
  const holiday = holidayActive();
  const steps = terminalDemoSteps();
  return (
    <div className="pb-20">
      <div className="relative overflow-hidden">
        <div className="bg-hero-glow pointer-events-none absolute inset-0" />
        <div className="bg-grid pointer-events-none absolute inset-0" />
        <Container className="relative grid gap-8 py-16 lg:grid-cols-2 lg:items-center sm:py-20">
          <div>
            <TimeGreeting />
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Sample site</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{site.name}</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-mute">{site.homeTagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/projects">View projects</ButtonLink>
              <ButtonLink href="/updates" variant="secondary">Update Log</ButtonLink>
            </div>
            {holiday === "christmas" ? (
              <div className="mt-8">
                <ChristmasCountdown targetMs={christmasCountdownTargetMs()} serverNow={Date.now()} title={CHRISTMAS_COUNTDOWN_TITLE} />
              </div>
            ) : null}
          </div>
          <div className="min-w-0">
            <TerminalDemo steps={steps} prompt="guest@sample:~$" />
          </div>
        </Container>
      </div>
      {holiday === "christmas" ? <ChristmasHeroScene /> : null}
      <Container className="mt-10 grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.slug} hover className="p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">{project.year}</p>
            <h2 className="mt-2 text-xl font-semibold text-ink">{project.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-mute">{project.summary}</p>
          </Card>
        ))}
      </Container>
    </div>
  );
}
