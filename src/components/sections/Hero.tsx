import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { Avatar } from "@/components/ui/Avatar";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="py-16 sm:py-24">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          {profile.availability.open && (
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted">
              <span aria-hidden className="h-2 w-2 rounded-full bg-emerald-500" />
              {profile.availability.label}
            </p>
          )}
          <h1 id="hero-title" className="mt-6 font-display text-5xl font-semibold leading-[1.05] sm:text-6xl">
            {profile.fullName}
          </h1>
          <p className="mt-4 text-lg font-medium text-accent">{profile.title}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.introduction}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              Explore My Work <ArrowRight size={16} aria-hidden />
            </a>
            <ResumeButton />
          </div>
          <div className="mt-8">
            <SocialLinks />
          </div>
        </div>
        <Avatar />
      </div>
    </section>
  );
}
