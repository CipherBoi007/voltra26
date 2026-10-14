import SlideSplit from "@/components/SlideSplit";
import Illo from "@/components/Illo";
import Reveal from "@/components/Reveal";
import { AccItem } from "@/components/Accordion";
import { contacts, faqs, tel } from "@/lib/data";

export const metadata = { title: "FAQ" };

export default function Faq() {
  return (
    <>
      <section className="hero" style={{ paddingBottom: 40 }}>
        <div className="container">
          <SlideSplit onLoad
            left={
              <div>
                <h1 className="h1">FAQ</h1>
                <p className="lead">If there&apos;s an answer you can&apos;t find, call us on <a className="text-link" href={tel(contacts.student[0])}>{contacts.student[0]}</a>.</p>
              </div>
            }
            right={<Illo name="faq" alt="" style={{ maxWidth: 440, marginInline: "auto" }} />}
          />
        </div>
      </section>
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={Math.min(i, 6) * 0.04} y={24}><AccItem q={f.q} a={f.a} /></Reveal>
            ))}
          </div>
          <p className="center lead" style={{ marginTop: 40 }}>
            Still have questions? Call us on <a className="text-link" href={tel(contacts.student[0])}>{contacts.student[0]}</a> or <a className="text-link" href={tel(contacts.faculty[0])}>{contacts.faculty[0]}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
