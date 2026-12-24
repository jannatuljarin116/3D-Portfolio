import { SectionHeader } from "@/components/section-header";
import { TARGET_ROLES } from "@/lib/portfolio-data";

export function HomeRoles() {
  return (
    <section
      id="roles"
      className="border-border/50 section-surface border-t py-16 sm:py-24"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader
          id="skills-heading"
          eyebrow="Career focus"
          title="Target roles"
          description="The positions I’m pursuing across social media, content, and local search."
        />
        <ul className="flex flex-wrap gap-3">
          {TARGET_ROLES.map((role) => (
            <li key={role}>
              <span className="border-border bg-card/80 text-foreground hover:border-accent-brand/40 hover:bg-accent-brand-muted/30 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm shadow-sm transition-all duration-200">
                <span
                  className="bg-accent-brand size-2 shrink-0 rounded-full"
                  aria-hidden
                />
                {role}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
