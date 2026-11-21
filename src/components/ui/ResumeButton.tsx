"use client";

import { Download } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { profile } from "@/data/profile";

export function ResumeButton({ className = "btn btn-ghost" }: { className?: string }) {
  const [missing, setMissing] = useState(false);

  async function onClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    try {
      const res = await fetch(profile.resumePath, { method: "HEAD" });
      const type = res.headers.get("content-type") ?? "";
      if (!res.ok || type.includes("text/html")) throw new Error("missing");
      setMissing(false);
      const a = document.createElement("a");
      a.href = profile.resumePath;
      a.download = `${profile.fullName.replace(/\s+/g, "_")}_CV.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch {
      setMissing(true);
    }
  }

  return (
    <span className="relative inline-flex flex-col">
      <a href={profile.resumePath} onClick={onClick} className={className}>
        <Download size={16} aria-hidden /> Download CV
      </a>
      {missing && (
        <span role="status" className="absolute left-0 top-full z-10 mt-2 w-64 rounded-lg border border-border bg-surface p-3 text-xs text-muted shadow-lg">
          CV not found. Place your PDF at <code className="text-fg">public/resume.pdf</code> and redeploy.
        </span>
      )}
    </span>
  );
}
