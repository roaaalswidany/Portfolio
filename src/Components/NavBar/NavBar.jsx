import { useState, useEffect } from "react";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";
import "./NavBar.css";

const navLinks = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ language = "en", onLanguageChange }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof document === "undefined") return "light";
    return document.documentElement.getAttribute("data-theme") || "light";
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");
  const toggleLanguage = () => {
    if (onLanguageChange) onLanguageChange(language === "en" ? "ar" : "en");
  };

  const headerClass = "navbar" + (scrolled ? " navbar-scrolled" : "");

  return (
    <header className={headerClass}>
      <div className="navbar-container">
        <a href="#top" className="navbar-logo" aria-label="Home">
          <span className="navbar-logo-mark">RA</span>
          <span className="navbar-logo-text">Roaa Alswidany</span>
        </a>

        <nav className="navbar-links" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.id} href={"#" + link.id} className="navbar-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-controls">
          <button
            onClick={toggleLanguage}
            className="navbar-icon-btn"
            aria-label="Toggle language"
            title="Toggle language"
          >
            {language === "en" ? "ع" : "EN"}
          </button>

          <button
            onClick={toggleTheme}
            className="navbar-icon-btn"
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="navbar-icon-btn navbar-menu-btn"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="navbar-mobile" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={"#" + link.id}
              className="navbar-mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}