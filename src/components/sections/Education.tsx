import { GraduationCap } from "lucide-react";
import { education } from "@/data/education";
import { Section } from "@/components/ui/Section";
import { formatPeriod } from "@/lib/utils";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education & training">
      <ul className="grid gap-6 md:grid-cols-2">
        {education.map((e) => (
          <li key={e.id} className="flex gap-4 rounded-2xl border border-border bg-surface p-6">
            <GraduationCap className="mt-1 shrink-0 text-accent" size={22} aria-hidden />
            <div>
              <h3 className="font-display text-lg font-semibold">{e.institution}</h3>
              <p className="mt-1 font-medium">
                {e.program}
                {e.level && <span className="text-muted"> — {e.level}</span>}
              </p>
              {(e.startDate || e.endDate) && <p className="text-sm text-muted">{formatPeriod(e.startDate, e.endDate)}</p>}
              {e.location && <p className="text-sm text-muted">{e.location}</p>}
              {e.description && <p className="mt-2 text-sm text-muted">{e.description}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
