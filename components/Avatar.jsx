"use client";
import { useEffect, useRef, useState } from "react";

export const slug = (name) => name.toLowerCase().replace(/^(dr|mr|ms|mrs)\.\s*/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const initials = (name) => {
  const parts = name.replace(/^(Dr|Mr|Ms|Mrs)\.\s*/i, "").split(/[\s.]+/).filter(Boolean);
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
};

/** Photo from /public/team/<slug>.jpg, or initials until the photo is added. */
export default function Avatar({ name, className = "avatar" }) {
  const ref = useRef(null);
  const [ok, setOk] = useState(false);
  useEffect(() => { const i = ref.current; if (i && i.complete && i.naturalWidth > 0) setOk(true); }, []);
  return (
    <div className={className}>
      {!ok && <span className="ini" aria-hidden="true">{initials(name)}</span>}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={ref} src={`/team/${slug(name)}.jpg`} alt={ok ? name : ""} loading="lazy"
        onLoad={() => setOk(true)} onError={() => setOk(false)} style={{ opacity: ok ? 1 : 0, position: ok ? "static" : "absolute" }} />
    </div>
  );
}
