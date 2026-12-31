import type { Metadata } from "next";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="pb-20 sm:pb-24">
      <PageHero
        eyebrow="About"
        title="About this sample"
        description="This page is a content template. Replace the sample text with your own."
      />
      <Container className="grid gap-4 pb-8 sm:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-ink">What is included</h2>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            Shared layout pieces, holiday decorations, and sample pages for a portfolio-style site.
          </p>
        </Card>
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-ink">Sample profile</h2>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            No personal biography or photo is included. Add your own text here.
          </p>
        </Card>
      </Container>
    </div>
  );
}
