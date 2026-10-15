import Reveal from "./Reveal";
import { conveners, facultyCoordinators, studentCoordinators } from "@/lib/data";

const PLURAL = { "Secretary": "Secretaries", "Joint Secretary": "Joint Secretaries", "Executive Member": "Executive Members" };
const groupByRole = (list) =>
  list.reduce((acc, p) => { (acc[p.role] ||= []).push(p); return acc; }, {});

export default function TeamSection() {
  const studentGroups = Object.entries(groupByRole(studentCoordinators));
  return (
    <section className="section tight" id="team" style={{ scrollMarginTop: 80 }}>
      <div className="container">
        <Reveal className="sec-head">
          <h2 className="h2">The Team</h2>
          <p className="lead">The people making VOLTRA 26 happen.</p>
        </Reveal>

        <div className="team-tier">
          <Reveal as="h3" className="tier-title">Conveners</Reveal>
          <div className="tier-grid tier-lg">
            {conveners.map((p, i) => (
              <Reveal key={p.name} className="tcard tcard-lg" delay={i * 0.08}>
                <span className="tcard-tag">Convener</span>
                <h4>{p.name}</h4>
                <p>{p.role}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="team-tier">
          <Reveal as="h3" className="tier-title">Faculty <span>Coordinators</span></Reveal>
          <div className="tier-grid tier-md">
            {facultyCoordinators.map((p, i) => (
              <Reveal key={p.name} className="tcard" delay={i * 0.08}>
                <h4>{p.name}</h4>
                <p>{p.role}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="team-tier">
          <Reveal as="h3" className="tier-title">Student <span>Coordinators</span></Reveal>
          {studentGroups.map(([role, people]) => (
            <div className="sub-tier" key={role}>
              <Reveal as="h5">{PLURAL[role] || role}</Reveal>
              <div className="tier-grid tier-sm">
                {people.map((p, i) => (
                  <Reveal key={p.name} className="tcard tcard-sm" delay={(i % 5) * 0.06}>
                    <h4>{p.name}</h4>
                    <p>{p.year} Year · {p.dept}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
