"use client";

import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { personalInfo } from "@/data/personal";
import { Mail, MapPin } from "lucide-react";

export function Contact() {
  return (
    <Section id="contact">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="mb-4 text-3xl font-bold text-zinc-900 dark:text-zinc-100 md:text-4xl">
          Let&apos;s Work Together
        </h2>
        <p className="mb-8 text-lg text-zinc-600 dark:text-zinc-400">
          Have a project in mind or want to discuss an opportunity? I&apos;d love to
          hear from you.
        </p>

        <div className="mb-8 flex flex-col items-center gap-4">
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 text-lg text-zinc-700 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100"
          >
            <Mail className="h-5 w-5" />
            {personalInfo.email}
          </a>
        </div>

        <div className="mb-8">
          <Button
            size="lg"
            onClick={() => window.open(`mailto:${personalInfo.email}`)}
          >
            Send Me an Email
          </Button>
        </div>

        <div className="flex justify-center">
          <SocialLinks
            email={personalInfo.email}
            github={personalInfo.github}
            linkedin={personalInfo.linkedin}
            iconSize={24}
          />
        </div>
      </div>
    </Section>
  );
}
