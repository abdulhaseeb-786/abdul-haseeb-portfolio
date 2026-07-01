import { Download, FileText } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { resumeVariants } from "@/lib/data";
import { cn } from "@/lib/utils";

interface ResumeDownloadsProps {
  className?: string;
  compact?: boolean;
}

export function ResumeDownloads({ className, compact }: ResumeDownloadsProps) {
  return (
    <div
      className={cn(
        compact ? "grid gap-4 sm:grid-cols-3" : "grid gap-6 sm:grid-cols-3",
        className
      )}
    >
      {resumeVariants.map((resume, i) => (
        <FadeIn key={resume.id} delay={i * 0.08}>
          <a
            href={resume.file}
            download
            className="group flex h-full flex-col rounded-lg border border-border bg-card p-5 transition-all duration-300 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5"
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 transition-colors group-hover:bg-accent/20">
              <FileText className="h-5 w-5 text-accent" />
            </div>
            <span className="mb-1 text-xs font-medium uppercase tracking-wider text-accent">
              {resume.focus}
            </span>
            <h3 className="font-semibold transition-colors group-hover:text-accent">
              {resume.title}
            </h3>
            {!compact && (
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {resume.description}
              </p>
            )}
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
              <Download className="h-4 w-4" />
              Download PDF
            </span>
          </a>
        </FadeIn>
      ))}
    </div>
  );
}
