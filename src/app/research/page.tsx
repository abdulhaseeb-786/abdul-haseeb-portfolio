import type { Metadata } from "next";
import { FadeIn, SectionHeading } from "@/components/motion";
import { ResearchCard } from "@/components/cards";
import { research } from "@/lib/data";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research contributions by Abdul Haseeb Ahmed in machine learning, graph neural networks, computer vision, and NLP.",
};

export default function ResearchPage() {
  return (
    <section className="section-padding container-max py-16 sm:py-24">
      <SectionHeading
        title="Research"
        subtitle="Exploring novel approaches in parameter-efficient fine-tuning, graph contrastive learning, computer vision, and low-resource NLP."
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
            />
          </FadeIn>
        ))}
      </div>

      <FadeIn className="mt-16 rounded-lg border border-border bg-card/50 p-8 text-center">
        <h3 className="text-lg font-semibold">More Research Coming Soon</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Publications, preprints, and detailed research pages will be added in
          Phase 2 of the portfolio roadmap.
        </p>
      </FadeIn>
    </section>
  );
}
