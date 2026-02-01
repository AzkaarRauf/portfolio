"use client";

import { personalInfo } from "@/data/personal";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          &copy; {currentYear} {personalInfo.name}. All rights reserved.
        </p>
        <SocialLinks
          email={personalInfo.email}
          github={personalInfo.github}
          linkedin={personalInfo.linkedin}
        />
      </div>
    </footer>
  );
}
