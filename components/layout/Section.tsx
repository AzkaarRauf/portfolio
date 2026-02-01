"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionProps {
  id: string;
  className?: string;
  fullHeight?: boolean;
  children: ReactNode;
}

export function Section({
  id,
  className,
  fullHeight = false,
  children,
}: SectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "w-full px-4 py-16 md:px-6 md:py-24 lg:py-32",
        fullHeight && "min-h-screen flex items-center",
        className
      )}
    >
      <div className="mx-auto w-full max-w-5xl">{children}</div>
    </motion.section>
  );
}
