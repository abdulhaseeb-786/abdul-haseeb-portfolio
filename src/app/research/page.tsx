import type { Metadata } from "next";
import { FadeIn, SectionHeading } from "@/components/motion";
import { ResearchCard } from "@/components/cards";
import { research } from "@/lib/data";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research contributions by Abdul Haseeb Ahmed in PEFT, graph contrastive learning, computer vision, and NLP at FAST-NUCES.",
};

export default function ResearchPage() {
  return (
    <section className="section-padding container-max py-16 sm:py-24">
      <SectionHeading
        title="Research"
        subtitle="Exploring parameter-efficient fine-tuning, graph contrastive learning, edge computer vision, and low-resource NLP at FAST-NUCES."
        className="mb-12"
      />

      <div className="grid gap-6">
        {research.map((item, i) => (
          <FadeIn key={item.slug} delay={i * 0.08}>
            <ResearchCard
              title={item.title}
              description={item.description}
              tags={item.tags}
              year={item.year}
              status={item.status}
              institution={item.institution}
              highlight={item.highlight}
            />
          </FadeIn>
        ))}
      </div>

      <FadeIn className="mt-16 rounded-lg border border-border bg-card/50 p-8 text-center">
        <h3 className="text-lg font-semibold">Publications Coming Soon</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Detailed research pages, preprints, and publication links will be added
          as projects progress toward publication.
        </p>
      </FadeIn>
    </section>
  );
}
