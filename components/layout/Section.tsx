"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { HTMLAttributes, forwardRef } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  id: string;
  fullHeight?: boolean;
}

const Section = forwardRef<HTMLElement, SectionProps>(
  ({ id, className, fullHeight = false, children, ...props }, ref) => {
    return (
      <motion.section
        ref={ref}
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
        {...props}
      >
        <div className="mx-auto w-full max-w-5xl">{children}</div>
      </motion.section>
    );
  }
);

Section.displayName = "Section";

export { Section };
