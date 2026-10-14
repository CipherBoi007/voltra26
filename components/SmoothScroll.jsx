"use client";
import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Route reset: every new page opens at the top instantly. */
function RouteReset() {
  const pathname = usePathname();
  const lenis = useLenis();
  useEffect(() => {
    if (window.location.hash) return; // let #anchor links land on their target
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname, lenis]);
  return null;
}

/** Lenis smooth scrolling — disabled for users who prefer reduced motion. */
export default function SmoothScroll({ children }) {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = (e) => setReduced(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  if (reduced) return (<><RouteReset />{children}</>);

  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true, anchors: { offset: -96 } }}>
      <RouteReset />
      {children}
    </ReactLenis>
  );
}
