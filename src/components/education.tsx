import { GraduationCap, MapPin, Trophy } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { achievements, education } from "@/lib/data";

export function EducationSection() {
  return (
    <FadeIn>
      <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
            <GraduationCap className="h-5 w-5 text-accent" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold">{education.degree}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {education.institution}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                {education.period}
              </span>
            </div>
            <p className="mt-3 text-sm">
              <span className="font-medium text-foreground">CGPA:</span>{" "}
              <span className="text-accent">{education.cgpa}</span>
            </p>
            <div className="mt-4">
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Relevant Coursework
              </p>
              <div className="flex flex-wrap gap-2">
                {education.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

export function AchievementsSection() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {achievements.map((item, i) => (
        <FadeIn key={item.title} delay={i * 0.08}>
          <div className="flex items-start gap-3 rounded-lg border border-border bg-card/50 p-5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent/10">
              <Trophy className="h-4 w-4 text-accent" />
            </div>
            <div>
              <h4 className="font-medium">{item.title}</h4>
              {item.detail && (
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {item.detail}
                </p>
              )}
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

export function LocationBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
      <MapPin className="h-3.5 w-3.5" />
      Islamabad, Pakistan
    </span>
  );
}
