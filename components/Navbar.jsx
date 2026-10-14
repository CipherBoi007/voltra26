"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";
import RegisterButton from "./RegisterButton";

export function Logo() {
  return <span className="logo"><span>VOLTRA</span><span>26</span></span>;
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 10);
      if (y > 500 && y > last.current + 4) setHidden(true);
      else if (y < last.current - 4 || y < 500) setHidden(false);
      last.current = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const current = (href) => (href === pathname ? "page" : undefined);
  return (
    <>
      <motion.header className={`nav ${scrolled ? "scrolled" : ""} ${hidden && !open ? "hidden" : ""}`}
        initial={{ y: -80 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 120, damping: 18 }}>
        <div className="container">
          <Link href="/" aria-label="VOLTRA 26 home"><Logo /></Link>
          <nav aria-label="Main">
            <ul className="nav-links">
              {navLinks.map((l) => <li key={l.href}><Link href={l.href} aria-current={current(l.href)}>{l.label}</Link></li>)}
              <li><RegisterButton arrow={false} /></li>
            </ul>
          </nav>
          <button className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-menu" aria-label="Mobile" initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}>
            {navLinks.map((l) => <Link key={l.href} className="mm-link" href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>)}
            <RegisterButton />
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
