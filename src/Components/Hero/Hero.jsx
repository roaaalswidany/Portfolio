import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import content from "../../data/content.js";
import "./Hero.css";

const socials = [
  { href: "https://github.com/roaaalswidany", label: "GitHub", Icon: FiGithub },
  {
    href: "https://www.linkedin.com/in/%D8%B1%D8%A4%D9%89-%D8%A7%D9%84%D8%B3%D9%88%D9%8A%D8%AF%D8%A7%D9%86%D9%8A-a6174533b",
    label: "LinkedIn",
    Icon: FiLinkedin,
  },
  { href: "mailto:roaaswidany@gmail.com", label: "Email", Icon: FiMail },
  { href: "https://wa.me/qr/6DQBNIYBIUM4F1?s=p", label: "WhatsApp", Icon: FaWhatsapp },
];

export default function Hero({ language = "en" }) {
  const t = content[language] || content.en;
  const isAr = language === "ar";

  return (
    <section id="top" className="hero">
      <div className="container hero-container">
        <p className="hero-eyebrow">
          <span className="hero-dot" aria-hidden="true" />
          {t.availability}
        </p>

        <h1 className="hero-title">
          {isAr ? (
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
          {t.heroRole}
          <br />
          {isAr
            ? "أنظر إلى المنتج كاملاً، لا إلى الشاشة فقط."
            : "I look at the product, not just the screen."}
        </p>

        <p className="hero-meta">
          <span>{isAr ? "سوريا · متاحة للعمل عن بُعد" : "Syria · Open to remote"}</span>
        </p>

        <div className="hero-actions">
          <a href="#work" className="hero-btn hero-btn-primary">
            {isAr ? "استكشفي أعمالي" : "View my work"}
          </a>
          <a href="/cv.pdf" download className="hero-btn hero-btn-secondary">
            {t.cv}
          </a>
        </div>

        <div className="hero-footer-row">
          <ul className="hero-stack" aria-label="Core technologies">
            <li>React</li>
            <li>Next.js</li>
            <li>TypeScript</li>
            <li>Node.js</li>
            <li>PostgreSQL</li>
            <li>Docker</li>
          </ul>

          <div className="hero-social" aria-label="Social links">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
                aria-label={s.label}
                title={s.label}
              >
                <s.Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}