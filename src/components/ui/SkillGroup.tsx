import type { SkillCategory } from "@/types";
import { SafeImage } from "./SafeImage";
import { skillStatusDot, skillStatusLabel } from "@/lib/utils";

export function SkillGroup({ group }: { group: SkillCategory }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <h3 className="font-display text-lg font-semibold">{group.category}</h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {group.items.map((skill) => {
          const label = skill.proficiencyLabel ?? (skill.status ? skillStatusLabel[skill.status] : undefined);
          return (
            <li
              key={skill.name}
              title={skill.description}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-3 py-1.5 text-sm"
            >
              {skill.icon && (
                <span className="relative inline-block h-4 w-4">
                  <SafeImage src={skill.icon} alt="" sizes="16px" className="object-contain" fallback={null} />
                </span>
              )}
              <span>{skill.name}</span>
              {skill.status && label && (
                <span className="inline-flex items-center gap-1.5 border-l border-border pl-2 text-xs text-muted">
                  <span aria-hidden className={`h-2 w-2 rounded-full ${skillStatusDot[skill.status]}`} />
                  {label}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
