"use client";
import { useEffect, useRef, useState } from "react";
import { illos } from "@/lib/data";

/**
 * Illustration slot. Shows a labelled placeholder until
 * /public/illustrations/<file> exists — then the art appears automatically.
 */
export default function Illo({ name, className = "", style, alt = "" }) {
  const meta = illos[name];
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);
  if (!meta) return null;
  return (
    <div className={`illo ${className}`} style={{ aspectRatio: meta.ratio, ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={ref} src={`/illustrations/${meta.file}`} alt={alt} loading="lazy"
        onLoad={() => setLoaded(true)} onError={() => setLoaded(false)}
        style={{ opacity: loaded ? 1 : 0, transition: "opacity .5s" }}
      />
      {!loaded && (
        <div className="illo-ph" aria-hidden="true">
          <b>Illustration</b>
          <code>/illustrations/{meta.file}</code>
          <span>{meta.brief}</span>
        </div>
      )}
    </div>
  );
}
