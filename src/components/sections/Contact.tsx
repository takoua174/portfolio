import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Contact() {
  const hasAny = profile.email || profile.githubUrl || profile.linkedinUrl;
  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk">
      <p className="max-w-xl text-lg text-muted">
        I&apos;m looking for a PFE internship starting {profile.availability.label.split("—")[1]?.trim() ?? "soon"}. If you
        think I could be a good fit, I&apos;d love to hear from you.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        {profile.email && (
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            <Mail size={16} aria-hidden /> {profile.email}
          </a>
        )}
        <SocialLinks />
      </div>
      {!hasAny && process.env.NODE_ENV !== "production" && (
        <p className="mt-6 text-sm text-muted">
          Dev hint: add your email, GitHub and LinkedIn URLs in <code>src/data/profile.ts</code>.
        </p>
      )}
    </Section>
  );
}
