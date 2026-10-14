import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/data";

/** Register — opens NEXT_PUBLIC_REGISTRATION_URL if set, otherwise the contact/FAQ section. */
export default function RegisterButton({ large, label = "Register now", variant = "", className = "", arrow = true }) {
  const cls = `btn ${large ? "btn-lg" : ""} ${variant} ${className}`;
  const inner = (<>{label}{arrow && <ArrowRight size={16} strokeWidth={2.4} aria-hidden="true" />}</>);
  if (site.registrationUrl) return <a className={cls} href={site.registrationUrl} target="_blank" rel="noopener noreferrer">{inner}</a>;
  return <Link className={cls} href="/#register">{inner}</Link>;
}
