import type { Metadata } from "next";
import { FadeIn, SectionHeading } from "@/components/motion";
import { ProjectCard } from "@/components/cards";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Abdul Haseeb Ahmed's engineering projects in AI, systems programming, web development, and research.",
};

const categories = ["AI/ML", "Research", "Systems", "Web", "Games"] as const;

export default function ProjectsPage() {
  return (
    <section className="section-padding container-max py-16 sm:py-24">
      <SectionHeading
        title="Projects"
        subtitle="A collection of engineering projects spanning artificial intelligence, systems programming, games, and research."
        className="mb-12"
      />

      {categories.map((category) => {
        const filtered = projects.filter((p) => p.category === category);
        if (filtered.length === 0) return null;

        return (
          <div key={category} className="mb-16 last:mb-0">
            <FadeIn>
              <h2 className="mb-6 text-xl font-semibold tracking-tight">
                {category}
              </h2>
            </FadeIn>
            <div className="grid gap-6 sm:grid-cols-2">
              {filtered.map((project, i) => (
                <FadeIn key={project.slug} delay={i * 0.05}>
                  <ProjectCard project={project} />
                </FadeIn>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
