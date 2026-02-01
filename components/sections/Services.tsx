"use client";

import { Section } from "@/components/layout/Section";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { services } from "@/data/services";
import {
  Layers,
  Globe,
  LayoutDashboard,
  Plug,
  Zap,
  Blocks,
  LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Layers,
  Globe,
  LayoutDashboard,
  Plug,
  Zap,
  Blocks,
};

export function Services() {
  return (
    <Section id="services" className="bg-zinc-50 dark:bg-zinc-950">
      <h2 className="mb-4 text-3xl font-bold text-zinc-900 dark:text-zinc-100 md:text-4xl">
        Services
      </h2>
      <p className="mb-12 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
        I offer a range of development services to help bring your vision to life.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = iconMap[service.icon] || Layers;
          return (
            <Card key={service.id}>
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800">
                  <Icon className="h-6 w-6 text-zinc-700 dark:text-zinc-300" />
                </div>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
