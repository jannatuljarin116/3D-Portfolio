import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SectionHeader } from "@/components/section-header";
import { EXPERIENCE } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

export function HomeExperience() {
  return (
    <section
      id="experience"
      className="border-border/50 border-t py-16 sm:py-24"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader
          id="experience-heading"
          eyebrow="Track record"
          title="Experience"
          description="Dates are shown as supplied. The Mar–Aug 2025 work overlaps the Rafusoft period, and the Mynt Marketing Agency and Australia client entries share a Mar 2026 start date; no end dates were supplied for those ongoing entries."
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {EXPERIENCE.map((exp) => (
            <article key={exp.company}>
              <Card className="border-border/80 bg-card/90 hover:border-accent-brand/35 group h-full transition-all duration-300 hover:shadow-md motion-reduce:transition-none">
                <CardHeader className="flex flex-col items-start justify-between gap-3 space-y-0 sm:flex-row">
                  <h3 className="font-heading text-lg font-semibold tracking-tight">
                    {exp.company}
                  </h3>
                  <div className="flex shrink-0 flex-col items-end gap-1 text-right">
                    <span
                      className={cn(
                        "text-accent-brand-foreground rounded-md px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide",
                        "bg-accent-brand-muted"
                      )}
                    >
                      {exp.type}
                    </span>
                    <span className="text-muted-foreground text-xs font-medium">
                      {exp.period}
                    </span>
                  </div>
                </CardHeader>
                {exp.description ? (
                  <CardContent>
                    <p className="text-muted-foreground text-base leading-relaxed">
                      {exp.description}
                    </p>
                  </CardContent>
                ) : null}
              </Card>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
