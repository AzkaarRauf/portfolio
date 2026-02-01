"use client";

import { cn } from "@/lib/utils";
import { Github, Linkedin, Mail } from "lucide-react";

interface SocialLinksProps {
  email?: string;
  github?: string;
  linkedin?: string;
  className?: string;
  iconSize?: number;
}

export function SocialLinks({
  email,
  github,
  linkedin,
  className,
  iconSize = 20,
}: SocialLinksProps) {
  const linkStyles =
    "inline-flex items-center justify-center rounded-full p-2 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className={linkStyles}
          aria-label="GitHub"
        >
          <Github size={iconSize} />
        </a>
      )}
      {linkedin && (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={linkStyles}
          aria-label="LinkedIn"
        >
          <Linkedin size={iconSize} />
        </a>
      )}
      {email && (
        <a href={`mailto:${email}`} className={linkStyles} aria-label="Email">
          <Mail size={iconSize} />
        </a>
      )}
    </div>
  );
}
