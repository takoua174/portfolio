import { CalendarClock, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { formatMonth } from "@/lib/utils";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="A bit about me">
      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-4 text-lg leading-relaxed text-muted">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <dl className="space-y-4 rounded-2xl border border-border bg-surface p-6 text-sm">
          <div className="flex gap-3">
            <MapPin size={18} className="mt-0.5 text-accent" aria-hidden />
            <div>
              <dt className="text-muted">Location</dt>
              <dd className="font-medium">{profile.location}</dd>
            </div>
          </div>
          <div className="flex gap-3">
            <CalendarClock size={18} className="mt-0.5 text-accent" aria-hidden />
            <div>
              <dt className="text-muted">Internship (PFE) start</dt>
              <dd className="font-medium">{formatMonth(profile.internshipStartDate)}</dd>
            </div>
          </div>
        </dl>
      </div>
    </Section>
  );
}
