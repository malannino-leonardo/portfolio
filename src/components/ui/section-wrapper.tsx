"use client";

import { useRef } from "react";
import { motion, transform, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

const SectionWrapper = ({ id, className, children, ...props }: SectionWrapperProps) => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Function-form useTransform keeps these values JS-driven. Passing scrollYProgress
  // straight in lets framer-motion offload opacity to a native ScrollTimeline, which
  // miscomputes the range here and leaves hero/contact dimmed at the page edges.
  const opacity = useTransform(() =>
    transform(scrollYProgress.get(), [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  );
  const scale = useTransform(() =>
    transform(scrollYProgress.get(), [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8])
  );

  return (
    <section
      id={id}
      ref={containerRef}
      className={cn("relative", className)}
      {...props}
    >
      <motion.div
        style={{ opacity, scale }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </section>
  );
};

export default SectionWrapper;
