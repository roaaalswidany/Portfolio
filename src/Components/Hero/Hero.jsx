import content from "../../data/content.js";
import "./Hero.css";

export default function Hero({ language = "en" }) {
  const t = content[language] || content.en;
  return (
    <section id="top" className="hero">
      <div className="container hero-container">
        <p className="hero-eyebrow">
          <span className="hero-dot" aria-hidden="true" />
          {t.availability}
        </p>

        <h1 className="hero-title">
          {language === "ar" ? (
            <>
              مرحباً، أنا <em>رؤى</em>.
              <br />
              أبني منتجات تعمل فعلاً.
            </>
          ) : (
            <>
              Hi, I&apos;m <em>Roaa</em>.
              <br />
              I build products that work.
            </>
          )}
        </h1>

        <p className="hero-subtitle">
          {language === "ar"
            ? "مطوّرة Full-Stack · مهندسة جودة · ممارسة DevOps."
            : "Full-Stack Developer · QA Engineer · DevOps practitioner."}
          <br />
          {language === "ar"
            ? "أنظر إلى المنتج كاملاً، لا إلى الشاشة فقط."
            : "I look at the product, not just the screen."}
        </p>

        <div className="hero-actions">
          <a href="#work" className="hero-btn hero-btn-primary">
            {language === "ar" ? "استكشفي أعمالي" : "View my work"}
          </a>
          <a href="/cv.pdf" download className="hero-btn hero-btn-secondary">
            {t.cv}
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