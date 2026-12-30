import "./Hero.css";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-container">
        <p className="hero-eyebrow">
          <span className="hero-dot" aria-hidden="true" />
          Available for new opportunities
        </p>

        <h1 className="hero-title">
          Hi, I&apos;m <em>Roaa</em>.
          <br />
          I build products that work.
        </h1>

        <p className="hero-subtitle">
          Full-Stack Developer · QA Engineer · DevOps practitioner.
          <br />
          I look at the product, not just the screen.
        </p>

        <div className="hero-actions">
          <a href="#work" className="hero-btn hero-btn-primary">
            View my work
          </a>
          <a href="/cv.pdf" download className="hero-btn hero-btn-secondary">
            Download CV
          </a>
        </div>

        <ul className="hero-stack" aria-label="Core technologies">
          <li>React</li>
          <li>Next.js</li>
          <li>TypeScript</li>
          <li>Node.js</li>
          <li>PostgreSQL</li>
          <li>Docker</li>
        </ul>
      </div>
    </section>
  );
}