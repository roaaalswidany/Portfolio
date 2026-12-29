import { useState } from "react";
import "./NavBar.css";

export default function Navbar({ language, onLanguageChange }) {
  const [open, setOpen] = useState(false);
  const ar = language === "ar";

  const links = ar
    ? [
        ["عنّي", "#about"],
        ["مجالات العمل", "#capabilities"],
        ["المشاريع", "#work"],
        ["الخبرة", "#experience"],
        ["تواصل", "#contact"],
      ]
    : [
        ["About", "#about"],
        ["Capabilities", "#capabilities"],
        ["Work", "#work"],
        ["Experience", "#experience"],
        ["Contact", "#contact"],
      ];

  const toggleLanguage = () => {
    setOpen(false);
    onLanguageChange(ar ? "en" : "ar");
  };

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <a className="brand-mark" href="#top" aria-label="Roaa home">
          R<span>.</span>
        </a>

        <nav
          id="primary-navigation"
          className={`nav-links ${open ? "is-open" : ""}`}
          aria-label={ar ? "القائمة الرئيسية" : "Main navigation"}
        >
          {links.map(([label, href], index) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
            >
              <span className="nav-link-index">0{index + 1}</span>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <span className="availability">
            <i />
            {ar ? "متاحة للفرص" : "OPEN TO OPPORTUNITIES"}
          </span>

          <button
            className="language-switch"
            onClick={toggleLanguage}
            aria-label={ar ? "Switch to English" : "التبديل إلى العربية"}
          >
            {ar ? "EN" : "عربي"}
          </button>

          <button
            className={`menu-toggle ${open ? "is-active" : ""}`}
            onClick={() => setOpen((value) => !value)}
            aria-label={open
              ? (ar ? "إغلاق القائمة" : "Close navigation")
              : (ar ? "فتح القائمة" : "Open navigation")}
            aria-expanded={open}
            aria-controls="primary-navigation"
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
