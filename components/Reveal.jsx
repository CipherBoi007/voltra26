"use client";
import { motion, useReducedMotion } from "framer-motion";

/** Scroll-reveal: pops up once when it enters the viewport. */
export default function Reveal({ children, delay = 0, y = 36, as = "div", className, style, ...rest }) {
  const reduce = useReducedMotion();
  const M = motion[as] || motion.div;
  return (
    <M className={className} style={style}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ type: "spring", stiffness: 70, damping: 16, delay }}
      {...rest}>
      {children}
    </M>
  );
}
