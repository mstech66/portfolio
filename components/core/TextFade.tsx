"use client";
import { motion, useInView, useReducedMotion } from "framer-motion";
import * as React from "react";

export function TextFade({
  direction,
  children,
  className = "",
  staggerChildren = 0.1,
  delay = 0,
}: {
  direction: "up" | "down";
  children: React.ReactNode;
  className?: string;
  staggerChildren?: number;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  const itemVariants = {
    hidden: prefersReducedMotion
      ? { opacity: 1, y: 0, filter: "blur(0px)" }
      : { opacity: 0, y: direction === "down" ? -12 : 12, filter: "blur(6px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: prefersReducedMotion
        ? { duration: 0 }
        : {
            duration: 0.78,
            ease: [0.22, 1, 0.36, 1],
          },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "show" : "hidden"}
      variants={{
        hidden: {},
        show: {
          transition: {
            delayChildren: delay,
            staggerChildren,
          },
        },
      }}
      className={className}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child) ? (
          <motion.div variants={itemVariants}>{child}</motion.div>
        ) : (
          child
        ),
      )}
    </motion.div>
  );
}
