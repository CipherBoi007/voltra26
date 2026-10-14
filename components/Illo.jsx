"use client";
import Image from "next/image";
import { useState } from "react";
import { illos } from "@/lib/data";

const isDev = process.env.NODE_ENV !== "production";

const SIZES = {
  hero: "(max-width: 820px) 90vw, 400px",
  paper: "180px", project: "180px", circuit: "180px", startup: "180px", ipl: "180px",
  collegeLogo: "360px",
};
const DEFAULT_SIZES = "(max-width: 820px) 90vw, 460px";

export default function Illo({ name, className = "", style, alt = "", priority }) {
  const meta = illos[name];
  const [state, setState] = useState("loading"); // loading | ready | missing
  if (!meta) return null;
  const eager = priority ?? name === "hero";

  return (
    <div className={`illo ${className}`} style={{ aspectRatio: meta.ratio, ...style }}>
      {state === "loading" && <div className="illo-skeleton" aria-hidden="true" />}
      {state !== "missing" && (
        <Image
          src={`/illustrations/${meta.file}`} alt={alt} fill
          sizes={SIZES[name] || DEFAULT_SIZES}
          priority={eager} quality={85}
          unoptimized={meta.file.endsWith(".svg")}
          style={{ objectFit: "contain", opacity: state === "ready" ? 1 : 0, transition: "opacity .45s ease" }}
          onLoad={() => setState("ready")}
          onError={() => setState("missing")}
        />
      )}
      {state === "missing" && isDev && (
        <div className="illo-ph" aria-hidden="true">
          <b>Illustration</b>
          <code>/illustrations/{meta.file}</code>
          <span>{meta.brief}</span>
        </div>
      )} 
    </div>
  );
}
