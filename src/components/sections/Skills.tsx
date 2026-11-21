import { skills } from "@/data/skills";
import { Section } from "@/components/ui/Section";
import { SkillGroup } from "@/components/ui/SkillGroup";
import { skillStatusDot, skillStatusLabel } from "@/lib/utils";
import type { SkillStatus } from "@/types";

export function Skills() {
  // Legend is derived from the statuses actually used in skills.ts
  const used = Array.from(
    new Set(skills.flatMap((c) => c.items.map((i) => i.status).filter(Boolean))),
  ) as SkillStatus[];

  return (
    <Section id="skills" eyebrow="Skills" title="Technologies I work with">
      {used.length > 0 && (
        <ul className="mb-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted" aria-label="Legend">
          {used.map((s) => (
            <li key={s} className="flex items-center gap-2">
              <span aria-hidden className={`h-2.5 w-2.5 rounded-full ${skillStatusDot[s]}`} />
              {skillStatusLabel[s]}
            </li>
          ))}
        </ul>
      )}
      <div className="grid gap-6 md:grid-cols-2">
        {skills.map((group) => (
          <SkillGroup key={group.category} group={group} />
        ))}
      </div>
    </Section>
  );
}
