import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";

const cls =
  "inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted transition hover:border-accent hover:text-accent";

export function SocialLinks() {
  return (
    <ul className="flex items-center gap-2" aria-label="Social links">
      {profile.githubUrl && (
        <li>
          <a className={cls} href={profile.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={18} aria-hidden />
          </a>
        </li>
      )}
      {profile.linkedinUrl && (
        <li>
          <a className={cls} href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin size={18} aria-hidden />
          </a>
        </li>
      )}
      {profile.email && (
        <li>
          <a className={cls} href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={18} aria-hidden />
          </a>
        </li>
      )}
    </ul>
  );
}
