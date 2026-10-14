"use client";
import { motion, useReducedMotion } from "framer-motion";

/** Stacked 3D letter-blocks (Protothon-style) that drop in one by one and settle. */
export default function BlockTitle({ rows, tag }) {
  const reduce = useReducedMotion();
  let i = 0;
  return (
    <div className="blocks" role="heading" aria-level={1} aria-label={rows.map((r) => r.map((b) => b.text).join("")).join(" ")}>
      {rows.map((row, r) => (
        <div className="row" key={r} aria-hidden="true">
          {row.map((b) => {
            const n = i++;
            return (
              <motion.span
                key={b.text} className={`block ${b.tone || ""}`}
                initial={reduce ? false : { y: -220, rotate: n % 2 ? 14 : -12, opacity: 0 }}
                animate={{ y: 0, rotate: b.tilt || 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 160, damping: 13, delay: 0.25 + n * 0.14 }}
                whileHover={reduce ? undefined : { y: -6, rotate: (b.tilt || 0) + (n % 2 ? 2 : -2) }}
              >
                {b.text}
              </motion.span>
            );
          })}
        </div>
      ))}
      {tag && (
        <motion.span className="tag" aria-hidden="true"
          initial={reduce ? false : { scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: -4 }}
          transition={{ type: "spring", stiffness: 220, damping: 12, delay: 0.25 + i * 0.14 + 0.1 }}>
          {tag}
        </motion.span>
      )}
    </div>
  );
}
