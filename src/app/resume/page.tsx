import type { Metadata } from "next";
import { Download, Github, Mail } from "lucide-react";
import { FadeIn, SectionHeading } from "@/components/motion";
import { ButtonLink } from "@/components/cards";
import { siteConfig, skillCategories, timeline, projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Abdul Haseeb Ahmed — AI Engineer, Software Developer, and Researcher.",
};

export default function ResumePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <section className="section-padding container-max py-16 sm:py-24">
      <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          title="Resume"
          subtitle="A concise overview of my technical capabilities, projects, and engineering growth."
        />
        <FadeIn>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent/50 hover:text-accent"
            aria-label="Download resume PDF"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </button>
        </FadeIn>
      </div>

      <div className="space-y-12">
        {/* Header */}
        <FadeIn>
          <div className="rounded-lg border border-border bg-card p-8">
            <h2 className="text-2xl font-bold">{siteConfig.name}</h2>
            <p className="mt-1 text-accent">{siteConfig.identity.join(" · ")}</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {siteConfig.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 transition-colors hover:text-accent"
              >
                <Mail className="h-4 w-4" />
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-accent"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>
        </FadeIn>

        {/* Skills */}
        <FadeIn>
          <h3 className="mb-4 text-lg font-semibold">Technical Skills</h3>
          <div className="grid gap-6 sm:grid-cols-2">
            {skillCategories.map((cat) => (
              <div key={cat.name}>
                <h4 className="mb-2 text-sm font-medium text-accent">
                  {cat.name}
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {cat.skills.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Projects */}
        <FadeIn>
          <h3 className="mb-4 text-lg font-semibold">Key Projects</h3>
          <div className="space-y-4">
            {featuredProjects.map((project) => (
              <div
                key={project.slug}
                className="rounded-lg border border-border bg-card/50 p-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <h4 className="font-medium">{project.title}</h4>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {project.year}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {project.description}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {project.tags.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Timeline */}
        <FadeIn>
          <h3 className="mb-4 text-lg font-semibold">Engineering Timeline</h3>
          <div className="space-y-4">
            {timeline.map((entry) => (
              <div
                key={entry.year}
                className="flex gap-4 rounded-lg border border-border bg-card/50 p-5"
              >
                <span className="shrink-0 font-semibold text-accent">
                  {entry.year}
                </span>
                <p className="text-sm text-muted-foreground">
                  {entry.highlights.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      <FadeIn className="mt-12 text-center">
        <ButtonLink href="/contact">Get in Touch</ButtonLink>
      </FadeIn>
    </section>
  );
}
