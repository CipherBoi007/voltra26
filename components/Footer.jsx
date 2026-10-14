import Link from "next/link";
import { contacts, keyInfo, navLinks, site, studentCoordinators, tel } from "@/lib/data";
import { Logo } from "./Navbar";
import Avatar from "./Avatar";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>{site.tagline} by the {site.organizer}, {site.college}.</p>
            <p>{keyInfo.map((k) => `${k.label}: ${k.short}`).join(" · ")}</p>
          </div>
          <div>
            <h4>Links</h4>
            <ul>
              {navLinks.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
              <li><Link href="/#register">Register now</Link></li>
            </ul>
          </div>
          <div>
            <h4>Call us</h4>
            <ul>
              {contacts.student.map((n) => <li key={n}><a href={tel(n)}>{n}</a></li>)}
              {contacts.faculty.map((n) => <li key={n}><a href={tel(n)}>{n}</a> · Faculty</li>)}
            </ul>
          </div>
          <div>
            <h4>Team</h4>
            <div className="foot-team">
              {studentCoordinators.map((p) => <div key={p.name} title={p.name}><Avatar name={p.name} className="fa" /></div>)}
            </div>
          </div>
        </div>
        <div className="footer-bottom">© 2026 VOLTRA 26 · {site.organizer}, {site.college}. All rights reserved.</div>
      </div>
    </footer>
  );
}
