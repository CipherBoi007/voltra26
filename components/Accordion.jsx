"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";

export function AccItem({ q, a, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="acc" data-open={open}>
      <button aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        {q}<ChevronDown size={20} strokeWidth={2.2} aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id={id} key="a" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} style={{ overflow: "hidden" }}>
            <div className="ans"><p>{a}</p></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
