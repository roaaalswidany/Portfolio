import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import "./Footer.css";

const socials = [
  { href: "https://github.com/roaaalswidany", label: "GitHub", Icon: FiGithub },
  { href: "https://www.linkedin.com/in/roaa-alswidany", label: "LinkedIn", Icon: FiLinkedin },
  { href: "mailto:roaaswidany@gmail.com", label: "Email", Icon: FiMail },
];

const navItems = [
  { href: "#about", en: "About", ar: "نبذة" },
  { href: "#experience", en: "Experience", ar: "الخبرة" },
  { href: "#work", en: "Work", ar: "الأعمال" },
  { href: "#contact", en: "Contact", ar: "التواصل" },
];

export default function Footer({ language = "en" }) {
  const year = new Date().getFullYear();
  const isAr = language === "ar";

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="footer-logo-mark">RA</span>
              <span className="footer-logo-text">Roaa Alswidany</span>
            </div>
            <p className="footer-tagline">
              {isAr
                ? "مطوّرة Full-Stack · مهندسة جودة · DevOps. أبني منتجات تعمل فعلاً."
                : "Full-Stack Developer · QA Engineer · DevOps. Building products that work."}
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <span className="footer-col-title">{isAr ? "تنقّل" : "Navigate"}</span>
            <ul className="footer-nav-list">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="footer-nav-link">
                    {isAr ? item.ar : item.en}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-connect">
            <span className="footer-col-title">{isAr ? "تواصل" : "Connect"}</span>
            <div className="footer-social">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={s.label}
                  title={s.label}
                >
                  <s.Icon size={18} />
                </a>
              ))}
            </div>
            <a href="mailto:roaaswidany@gmail.com" className="footer-email">
              roaaswidany@gmail.com
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {year} Roaa Alswidany · {isAr ? "جميع الحقوق محفوظة" : "All rights reserved"}
          </p>
          <p className="footer-built">
            {isAr ? "بُني بـ React + Vite" : "Built with React + Vite"}
          </p>
        </div>
      </div>
    </footer>
  );
}