import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface Props {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, eyebrow, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t border-border py-20 sm:py-24">
      <div className="container-page">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-accent">{eyebrow}</p>
          <h2 id={`${id}-title`} className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            {title}
          </h2>
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
