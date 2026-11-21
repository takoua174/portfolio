import { experience } from "@/data/experience";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { formatPeriod, sortExperience } from "@/lib/utils";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <ol className="relative space-y-10 border-l border-border pl-8">
        {sortExperience(experience).map((e) => (
          <li key={e.id} className="relative">
            <span aria-hidden className="absolute -left-[39px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-bg" />
            <Reveal>
              <p className="text-sm text-muted">{formatPeriod(e.startDate, e.endDate)}</p>
              <h3 className="mt-1 font-display text-xl font-semibold">
                {e.position} · <span className="text-accent">{e.company}</span>
              </h3>
              {e.location && <p className="text-sm text-muted">{e.location}</p>}
              <p className="mt-3 text-muted">{e.description}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted marker:text-accent">
                {e.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                {e.technologies.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
