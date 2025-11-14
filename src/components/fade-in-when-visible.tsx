"use client";

import { HTMLMotionProps, motion, Variants } from "framer-motion";
import { ReactNode } from "react";
import { useInView } from "react-intersection-observer";

interface FadeInWhenVisibleProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  variants?: Variants;
  threshold?: number;
  delay?: number;
  triggerOnce?: boolean;
}

export const FadeInWhenVisible = ({
  children,
  variants,
  threshold = 0.1,
  delay = 0,
  triggerOnce = false, // allow repeated animation
  ...props
}: FadeInWhenVisibleProps) => {
  const { ref, inView } = useInView({
    threshold,
    triggerOnce,
  });

  const defaultVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay },
    },
    exit: {
      opacity: 0,
      y: -30,
      transition: { duration: 0.4 }, // smooth fade out
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={variants || defaultVariants}
      initial="hidden"
      animate={inView ? "visible" : "exit"} // animate exit when not in view
      {...props}
    >
      {children}
    </motion.div>
  );
};
