import Link from "next/link";
import { ArrowRight, Cpu, FlaskConical, Code2 } from "lucide-react";
import { FadeIn, SectionHeading } from "@/components/motion";
import { ProjectCard, ButtonLink } from "@/components/cards";
import {
  siteConfig,
  projects,
  skillCategories,
  timeline,
} from "@/lib/data";

const identityIcons = [Cpu, Code2, FlaskConical];

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="section-padding container-max py-24 sm:py-32">
        <FadeIn>
          <p className="mb-4 text-sm font-medium text-accent">
            {siteConfig.identity.join(" · ")}
          </p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {siteConfig.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {siteConfig.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/projects">View Projects</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Get in Touch
            </ButtonLink>
          </div>
        </FadeIn>
      </section>

      {/* Identity */}
      <section className="border-y border-border/50 bg-card/30 section-padding py-16">
        <div className="container-max">
          <div className="grid gap-8 sm:grid-cols-3">
            {siteConfig.identity.map((item, i) => {
              const Icon = identityIcons[i];
              return (
                <FadeIn key={item} delay={i * 0.1}>
                  <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                      <Icon className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="font-semibold">{item}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {i === 0 &&
                        "Building intelligent systems with deep learning, NLP, and computer vision."}
                      {i === 1 &&
                        "Crafting scalable applications with modern web technologies and clean architecture."}
                      {i === 2 &&
                        "Exploring novel approaches in ML research, graph learning, and efficient fine-tuning."}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding container-max py-20">
        <div className="mb-10 flex items-end justify-between">
          <SectionHeading
            title="Featured Projects"
            subtitle="Selected work spanning AI, systems programming, and research."
          />
          <Link
            href="/projects"
            className="hidden items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-accent sm:flex"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 0.05}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <ButtonLink href="/projects" variant="secondary">
            View All Projects
          </ButtonLink>
        </div>
      </section>

      {/* Skills */}
      <section className="border-t border-border/50 bg-card/30 section-padding py-20">
        <div className="container-max">
          <SectionHeading
            title="Technical Skills"
            subtitle="Technologies and tools I work with across AI, software, and systems."
            className="mb-10"
          />
          <div className="grid gap-8 sm:grid-cols-2">
            {skillCategories.map((category, i) => (
              <FadeIn key={category.name} delay={i * 0.1}>
                <div>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent">
                    {category.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-border bg-background px-3 py-1.5 text-sm transition-colors hover:border-accent/50"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding container-max py-20">
        <SectionHeading
          title="Engineering Timeline"
          subtitle="Key milestones in my engineering journey."
          className="mb-10"
        />
        <div className="relative space-y-8 before:absolute before:left-[7px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-border sm:before:left-[11px]">
          {timeline.map((entry, i) => (
            <FadeIn key={entry.year} delay={i * 0.1}>
              <div className="relative pl-8 sm:pl-10">
                <div className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-accent bg-background sm:h-5 sm:w-5" />
                <p className="text-lg font-semibold text-accent">{entry.year}</p>
                <ul className="mt-2 space-y-1">
                  {entry.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-muted-foreground before:mr-2 before:content-['→']"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/50 section-padding py-20">
        <FadeIn className="container-max text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Let&apos;s build something together
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            Open to collaborations, research opportunities, and interesting
            engineering challenges.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/contact">Contact Me</ButtonLink>
            <ButtonLink href="/resume" variant="secondary">
              View Resume
            </ButtonLink>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
