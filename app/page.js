import Link from "next/link";
import SlideSplit from "@/components/SlideSplit";
import BlockTitle from "@/components/BlockTitle";
import Illo from "@/components/Illo";
import Avatar from "@/components/Avatar";
import Reveal from "@/components/Reveal";
import RegisterButton from "@/components/RegisterButton";
import { Bolt, Pulse, Spark } from "@/components/Doodles";
import { contacts, conveners, events, facultyCoordinators, keyInfo, site, steps, studentCoordinators, tel } from "@/lib/data";

function People({ title, accent, people, few }) {
  return (
    <div className="team-block">
      <Reveal as="h3">{title} <span>{accent}</span></Reveal>
      <div className={`people ${few ? "few" : ""}`}>
        {people.map((p, i) => (
          <Reveal key={p.name} className="person" delay={(i % 6) * 0.06}>
            <Avatar name={p.name} />
            <h4>{p.name}</h4>
            <p>{p.role}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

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
                <p className="dates"><b>{keyInfo[0].long}</b> · Abstracts close <b>{keyInfo[2].long}</b></p>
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

      {/* ── Team (judges grid) ── */}
      <section className="section tight" id="team" style={{ scrollMarginTop: 80 }}>
        <div className="container">
          <Reveal className="sec-head">
            <h2 className="h2">The Team</h2>
            <p className="lead">The people making VOLTRA 26 happen.</p>
          </Reveal>
          <People title="Conveners" people={conveners} few />
          <People title="Faculty" accent="Coordinators" people={facultyCoordinators} few />
          <People title="Student" accent="Coordinators" people={studentCoordinators} />
        </div>
      </section>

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
      <section className="section tight">
        <div className="container">
          <Reveal className="sec-head" style={{ marginBottom: 32 }}>
            <h2 className="h2">Organised By</h2>
            <p className="lead">{site.organizer}, {site.college}, {site.location}.</p>
          </Reveal>
          <Reveal><Illo name="collegeLogo" alt={`${site.college} logo`} style={{ maxWidth: 360, marginInline: "auto" }} /></Reveal>
        </div>
      </section>
    </>
  );
}
