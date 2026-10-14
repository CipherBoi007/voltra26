"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  const lenis = useLenis();
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const up = () => (lenis ? lenis.scrollTo(0, { duration: 1.4 }) : window.scrollTo({ top: 0, behavior: "smooth" }));
  return (
    <AnimatePresence>
      {show && (
        <motion.button className="to-top" onClick={up} aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.4, rotate: -20 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.4, rotate: 20 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}>
          <ArrowUp size={20} strokeWidth={2.4} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
