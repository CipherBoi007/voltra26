import Link from "next/link";
import Image from "next/image";
import SlideSplit from "@/components/SlideSplit";
import BlockTitle from "@/components/BlockTitle";
import Illo from "@/components/Illo";
import Reveal from "@/components/Reveal";
import RegisterButton from "@/components/RegisterButton";
import TeamSection from "@/components/TeamSection";
import { Bolt, Pulse, Spark } from "@/components/Doodles";
import { contacts, events, keyInfo, site, steps, tel } from "@/lib/data";
import campusPhoto from "@/public/images/saec-campus.jpg";
import founderBadge from "@/public/images/founder-centenary.png";

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="hero">
        <div className="container">
          <SlideSplit onLoad className="wide-left"
            left={
              <div className="hero-art">
                <div style={{ position: "relative", display: "inline-block" }}>
                  <BlockTitle tag="ECE × BME" rows={[
                    [{ text: "VOL" }],
                    [{ text: "TRA", tone: "pink" }],
                    [{ text: "26", tone: "red", tilt: -3 }],
                  ]} />
                  <Bolt className="float" size={46} style={{ right: -64, top: 6 }} />
                  <Spark className="float" style={{ left: -30, top: "48%", animationDelay: "-2s" }} />
                </div>
                <Illo name="hero" alt="Students leaping around a circuit chip and a heart" />
              </div>
            }
            right={
              <div className="hero-copy">
                <div className="kicker">{site.organizer} · {site.college}</div>
                <h1 className="h1">A National Level<b>Technical Symposium</b></h1>
                <p className="dates"><b>{keyInfo[0].long}</b> · Abstracts close on <b>{keyInfo[2].long}</b></p>
                <p className="lead">Present your research, show off your project, debug live circuits, pitch your startup — and win exciting cash prizes.</p>
                <div className="hero-actions">
                  <RegisterButton large />
                  <Link className="btn btn-lg btn-ghost" href="#events">See events</Link>
                </div>
                <div className="facts">
                  {keyInfo.map((k) => <div key={k.id}><small>{k.label}</small><b>{k.short}</b></div>)}
                </div>
                <Pulse width={160} style={{ position: "static", marginTop: 26 }} />
              </div>
            }
          />
        </div>
      </section>

      {/* ── How does it work? ── */}
      <section className="section tight" id="how" style={{ scrollMarginTop: 80 }}>
        <div className="container">
          <Reveal className="sec-head">
            <h2 className="h2">How does it work?</h2>
            <p className="lead">Four steps from idea to stage. <b>Innovate. Integrate. Inspire.</b></p>
          </Reveal>
          <div className="steps-list">
            {steps.map((s, i) => {
              const copy = (
                <div className="copy">
                  <h3 className="h3"><span className="step-no">{i + 1}.</span> {s.title}</h3>
                  <p>{s.text}</p>
                </div>
              );
              const art = <Illo name={s.illo} style={{ maxWidth: 440, marginInline: "auto" }} />;
              return i % 2 === 0
                ? <SlideSplit key={s.title} left={copy} right={art} />
                : <SlideSplit key={s.title} left={art} right={copy} flipMobile />;
            })}
          </div>
        </div>
      </section>

      {/* ── Events (tracks) ── */}
      <section className="section" id="events" style={{ scrollMarginTop: 80 }}>
        <div className="container">
          <Reveal className="sec-head">
            <h2 className="h2">The Events</h2>
            <p className="lead">Four technical events and one non-technical event. Pick yours and build your team.</p>
          </Reveal>
          <div className="events-grid">
            {events.map((e, i) => (
              <Reveal key={e.id} className="event" delay={(i % 3) * 0.1}>
                <Illo name={e.illo} alt="" />
                <span className={`badge ${e.type === "Technical" ? "" : "dark"}`}>{e.type}</span>
                <h3>{e.name}</h3>
                <p>{e.blurb}</p>
                <ul>{e.rules.map((r) => <li key={r}>{r}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />

      {/* ── Mark your calendar (what's going down) ── */}
      <section className="section">
        <div className="container">
          <Reveal className="sec-head">
            <h2 className="h2">Mark Your Calendar</h2>
            <p className="lead">Key dates for VOLTRA 26.</p>
          </Reveal>
          <SlideSplit className="dates-grid"
            left={
              <div className="dates-col">
                <h3>Before the event</h3>
                <h4>Friday, 23 October 2026</h4>
                <ul>
                  <li><span>Abstract submission closes</span><b>{keyInfo[2].short}</b></li>
                  <li><span>Registration fee</span><b>{keyInfo[1].short}</b></li>
                </ul>
              </div>
            }
            right={
              <div className="dates-col">
                <h3>Event day</h3>
                <h4>Monday, 26 October 2026</h4>
                <ul>{events.map((e) => <li key={e.id}><span>{e.name}</span><b>{e.type}</b></li>)}</ul>
              </div>
            }
          />
        </div>
      </section>

      {/* ── Register now ── */}
      <section className="section tight" id="register" style={{ scrollMarginTop: 80 }}>
        <div className="container">
          <SlideSplit
            left={
              <div className="copy">
                <h2 className="h2">Register Now</h2>
                <p className="lead">The registration fee is <b>{keyInfo[1].short}</b> Submit your abstract before <b>{keyInfo[2].long}</b> and see you on <b>{keyInfo[0].long}</b>.</p>
                {!site.registrationUrl && (
                  <p className="lead" style={{ fontSize: 15 }}>To register, call: {contacts.student.map((n, i) => <span key={n}><a className="text-link" href={tel(n)}>{n}</a>{i < contacts.student.length - 1 ? " / " : ""}</span>)}</p>
                )}
                <div style={{ marginTop: 24 }}><RegisterButton large label="Register" /></div>
              </div>
            }
            right={<Illo name="register" alt="" style={{ maxWidth: 460, marginInline: "auto" }} />}
          />
        </div>
      </section>

      {/* ── Have a question? ── */}
      <section className="section">
        <div className="container">
          <SlideSplit flipMobile
            left={<Illo name="question" alt="" style={{ maxWidth: 460, marginInline: "auto" }} />}
            right={
              <div className="copy">
                <h2 className="h2">Have a Question?</h2>
                <p className="lead">We&apos;ve answered the most common questions about events, teams, slides and timings. Still stuck? Call us on <a className="text-link" href={tel(contacts.student[0])}>{contacts.student[0]}</a>.</p>
                <div style={{ marginTop: 24 }}><Link className="btn btn-lg" href="/faq">Read FAQ</Link></div>
              </div>
            }
          />
        </div>
      </section>

      {/* ── Organised by (powered by) ── */}
      <section className="section tight" id="organised-by">
        <div className="container">
          <SlideSplit flipMobile
            left={
              <div className="copy">
                <Illo name="collegeLogo" alt={`${site.college} logo`} style={{ width: 90, marginBottom: 14 }} />
                <span className="org-kicker">Organised by</span>
                <h2 className="h2" style={{ marginTop: 8 }}>{site.organizer}</h2>
                <p className="lead" style={{ marginTop: 10 }}><b>{site.college}</b><br />{site.location}</p>
                <p className="lead">Two departments, one stage: electronics and biomedical engineering come together to host VOLTRA 26.</p>
              </div>
            }
            right={
              <figure className="campus-card">
                <Image
                  src={campusPhoto}
                  alt={`${site.college} main building, ${site.location}`}
                  placeholder="blur"
                  sizes="(max-width: 820px) 92vw, 540px"
                  quality={85}
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
                <figcaption className="campus-tag">Venue · {site.location.split(",")[0]}</figcaption>
              </figure>
            }
          />
        </div>
      </section>
      {/* ── Founder centenary tribute ── */}
      <section className="section tight" aria-labelledby="tribute-title">
        <div className="container">
          <Reveal className="tribute-inner">
            <Image
              src={founderBadge}
              alt="Dr. E.M. Abdullah, Founder of Syed Ammal Trust, 100 years 1927 to 2026"
              placeholder="blur"
              sizes="(max-width: 720px) 220px, 280px"
              className="tribute-badge"
            />
            <div className="tribute-copy">
              <span className="org-kicker">Centenary tribute · 1927 – 2026</span>
              <h2 id="tribute-title" className="h2">Celebrating 100 years of Dr. E.M. Abdullah</h2>
              <p className="lead">Founder of the Syed Ammal Trust. VOLTRA 26 is proud to be part of his centenary year.</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
