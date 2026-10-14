"use client";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Sliding-window section: the left half glides in from the left,
 * the right half from the right, and they meet in the middle with a soft spring.
 */
export default function SlideSplit({ left, right, className = "", leftClass = "", rightClass = "", flipMobile, delay = 0, onLoad }) {
  const reduce = useReducedMotion();
  const spring = { type: "spring", stiffness: 55, damping: 15, mass: 1 };
  const common = { viewport: { once: true, amount: 0.3 } };
  const anim = onLoad ? "animate" : "whileInView";
  return (
    <div className={`split ${className}`}>
      <motion.div
        className={leftClass}
        initial={reduce ? false : { x: -160, opacity: 0, rotate: -2 }}
        {...{ [anim]: { x: 0, opacity: 1, rotate: 0 } }}
        transition={{ ...spring, delay }}
        {...(onLoad ? {} : common)}
      >
        {left}
      </motion.div>
      <motion.div
        className={`${rightClass} ${flipMobile ? "flip-mobile" : ""}`}
        initial={reduce ? false : { x: 160, opacity: 0, rotate: 2 }}
        {...{ [anim]: { x: 0, opacity: 1, rotate: 0 } }}
        transition={{ ...spring, delay: delay + 0.08 }}
        {...(onLoad ? {} : common)}
      >
        {right}
      </motion.div>
    </div>
  );
}
