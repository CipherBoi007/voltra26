import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero center">
      <div className="container">
        <h1 className="h1">Signal lost <span className="red">404</span></h1>
        <p className="lead">This page isn&apos;t on the circuit.</p>
        <div style={{ marginTop: 24 }}><Link className="btn" href="/">Back home</Link></div>
      </div>
    </section>
  );
}
