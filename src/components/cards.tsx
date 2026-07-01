import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <article
      className={cn(
        "group relative rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
              {project.category}
            </span>
            <span className="text-xs text-muted-foreground">{project.year}</span>
            {project.highlight && (
              <span className="rounded-full bg-green-500/10 px-2.5 py-0.5 text-xs font-medium text-green-400">
                {project.highlight}
              </span>
            )}
          </div>
          <h3 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-accent">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

interface ResearchCardProps {
  title: string;
  description: string;
  tags: string[];
  year: number;
  status: string;
  institution?: string;
  highlight?: string;
}

export function ResearchCard({
  title,
  description,
  tags,
  year,
  status,
  institution,
  highlight,
}: ResearchCardProps) {
  return (
    <article className="group rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:border-accent/50">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span
          className={cn(
            "rounded-full px-2.5 py-0.5 text-xs font-medium",
            status === "Published"
              ? "bg-green-500/10 text-green-400"
              : status === "Preprint"
                ? "bg-yellow-500/10 text-yellow-400"
                : "bg-accent/10 text-accent"
          )}
        >
          {status}
        </span>
        {institution && (
          <span className="text-xs text-muted-foreground">{institution}</span>
        )}
        <span className="text-xs text-muted-foreground">{year}</span>
        {highlight && (
          <span className="rounded-full bg-green-500/10 px-2.5 py-0.5 text-xs font-medium text-green-400">
            {highlight}
          </span>
        )}
      </div>
      <h3 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-accent">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
}: ButtonLinkProps) {
  const classes = cn(
    "inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200",
    variant === "primary"
      ? "bg-accent text-accent-foreground hover:bg-accent/90"
      : "border border-border bg-transparent text-foreground hover:border-accent/50 hover:text-accent"
  );

  const isExternal =
    external ||
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:");

  if (isExternal) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {children}
        {href.startsWith("http") && <ArrowUpRight className="h-4 w-4" />}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
