import Link from "next/link";
import { ArrowRight, Cpu, FlaskConical, Code2, Github } from "lucide-react";
import { FadeIn, SectionHeading } from "@/components/motion";
import { ProjectCard, ButtonLink } from "@/components/cards";
import {
  EducationSection,
  AchievementsSection,
  LocationBadge,
} from "@/components/education";
import { ResumeDownloads } from "@/components/resume-downloads";
import {
  siteConfig,
  projects,
  skillCategories,
  timeline,
  stats,
} from "@/lib/data";

const identityIcons = [Cpu, Code2, FlaskConical];

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="hero-grid relative overflow-hidden section-padding">
        <div className="container-max relative py-24 sm:py-32">
          <FadeIn>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <p className="text-sm font-medium text-accent">
                {siteConfig.identity.join(" · ")}
              </p>
              <span className="hidden text-muted-foreground sm:inline">·</span>
              <LocationBadge />
            </div>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {siteConfig.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {siteConfig.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/projects">View Projects</ButtonLink>
              <ButtonLink href="/resume" variant="secondary">
                Download Resume
              </ButtonLink>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:border-accent/50 hover:text-accent"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </FadeIn>

          {/* Stats */}
          <FadeIn delay={0.15} className="mt-16">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-border/50 bg-card/50 px-4 py-5 text-center backdrop-blur-sm"
                >
                  <p className="text-2xl font-bold text-accent">{stat.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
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
                        "Deep learning, NLP, computer vision, LLMs, and applied AI systems."}
                      {i === 1 &&
                        "Full-stack development with React, FastAPI, and modern web technologies."}
                      {i === 2 &&
                        "PEFT, graph contrastive learning, parallel computing, and efficient ML."}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="section-padding container-max py-20">
        <SectionHeading
          title="Education"
          subtitle="Currently pursuing a BS in Artificial Intelligence at FAST-NUCES, Islamabad."
          className="mb-8"
        />
        <EducationSection />
      </section>

      {/* Featured Projects */}
      <section className="border-t border-border/50 bg-card/30 section-padding py-20">
        <div className="container-max">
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
        </div>
      </section>

      {/* Skills */}
      <section className="section-padding container-max py-20">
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
                      className="rounded-md border border-border bg-card px-3 py-1.5 text-sm transition-colors hover:border-accent/50"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="border-t border-border/50 bg-card/30 section-padding py-20">
        <div className="container-max">
          <SectionHeading
            title="Achievements"
            subtitle="Academic honors and competitive programming recognition."
            className="mb-8"
          />
          <AchievementsSection />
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

      {/* Resume CTA */}
      <section className="border-t border-border/50 bg-card/30 section-padding py-20">
        <div className="container-max">
          <SectionHeading
            title="Resumes"
            subtitle="Tailored resumes for engineering, AI, and research roles."
            className="mb-8"
          />
          <ResumeDownloads compact />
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
            <ButtonLink href="/research" variant="secondary">
              View Research
            </ButtonLink>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
