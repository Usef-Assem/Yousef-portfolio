"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, type Variants, type Transition } from "framer-motion";

// ===== ANIMATION VARIANTS =====
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0 },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0 },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0 },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const staggerContainerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

// ===== TRANSITIONS =====
export const springTransition: Transition = {
  type: "spring",
  stiffness: 100,
  damping: 20,
  mass: 0.8,
};

export const smoothTransition: Transition = {
  duration: 0.5,
  ease: [0.16, 1, 0.3, 1],
};

export const fastTransition: Transition = {
  duration: 0.35,
  ease: [0.16, 1, 0.3, 1],
};

// ===== SCROLL REVEAL COMPONENT =====
interface ScrollRevealProps {
  children: ReactNode;
  variants?: Variants;
  transition?: Transition;
  className?: string;
  delay?: number;
  once?: boolean;
}

export function ScrollReveal({
  children,
  variants = fadeInUp,
  transition = smoothTransition,
  className,
  delay = 0,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      transition={{ ...transition, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ===== STAGGER CONTAINER COMPONENT =====
interface StaggerRevealProps {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  once?: boolean;
}

export function StaggerReveal({
  children,
  className,
  variants = staggerContainer,
  once = true,
}: StaggerRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ===== STAGGER ITEM COMPONENT =====
interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  transition?: Transition;
  custom?: number;
}

export function StaggerItem({
  children,
  className,
  variants = fadeInUp,
  transition,
  custom,
}: StaggerItemProps) {
  return (
    <motion.div variants={variants} transition={transition} className={className} custom={custom}>
      {children}
    </motion.div>
  );
}

// ===== HERO REVEAL COMPONENT =====
interface HeroRevealProps {
  children: ReactNode;
  className?: string;
  variants?: Variants;
}

export function HeroReveal({
  children,
  className,
  variants = staggerContainer,
}: HeroRevealProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
