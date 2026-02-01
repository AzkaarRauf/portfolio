"use client";

import { Section } from "@/components/layout/Section";
import { personalInfo } from "@/data/personal";

export function About() {
  return (
    <Section id="about">
      <h2 className="mb-8 text-3xl font-bold text-zinc-900 dark:text-zinc-100 md:text-4xl">
        About Me
      </h2>
      <div className="max-w-3xl space-y-6 text-lg text-zinc-600 dark:text-zinc-400">
        <p>
          I&apos;m a passionate fullstack JavaScript developer specializing in building
          modern, scalable web applications. With expertise in Next.js, React, and
          Node.js, I help businesses transform their ideas into high-performance
          digital solutions.
        </p>
        <p>
          My focus is on creating clean, maintainable code that delivers exceptional
          user experiences. I stay current with the latest technologies and best
          practices to ensure every project I work on meets the highest standards of
          quality and performance.
        </p>
        <p>
          Whether it&apos;s building a SaaS platform from scratch, optimizing an existing
          application, or architecting a complex frontend system, I bring dedication
          and technical excellence to every project.
        </p>
      </div>
    </Section>
  );
}
