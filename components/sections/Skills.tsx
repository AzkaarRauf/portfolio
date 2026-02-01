"use client";

import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { skillGroups } from "@/data/skills";
import { Code2, Server, Database, Cloud } from "lucide-react";

const categoryIcons = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  "Cloud/Tools": Cloud,
};

export function Skills() {
  return (
    <Section id="skills">
      <h2 className="mb-4 text-3xl font-bold text-zinc-900 dark:text-zinc-100 md:text-4xl">
        Skills & Technologies
      </h2>
      <p className="mb-12 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
        The technologies and tools I use to bring ideas to life.
      </p>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => {
          const Icon = categoryIcons[group.category];
          return (
            <div
              key={group.category}
              className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
                  <Icon className="h-5 w-5 text-zinc-700 dark:text-zinc-300" />
                </div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge key={skill} variant="outline">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
