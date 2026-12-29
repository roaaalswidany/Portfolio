import React, { useState } from "react";
import "./NavBar.css";

const copy = {
  en: { about: "About", skills: "Stack", work: "Work", experience: "Experience", contact: "Contact", available: "OPEN TO OPPORTUNITIES" },
  ar: { about: "نبذة", skills: "المهارات", work: "المشاريع", experience: "الخبرة", contact: "تواصل", available: "متاحة للفرص المهنية" }
};

export default function Navbar({ language, onLanguageChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];
  const links = [["#about", t.about], ["#stack", t.skills], ["#work", t.work], ["#experience", t.experience], ["#contact", t.contact]];
  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a className="brand-mark" href="#top" aria-label="Roaa home">R<span>.</span></a>
        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {links.map(([href, label]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </div>
        <div className="nav-actions">
          <span className="availability"><i />{t.available}</span>
          <button className="language-switch" onClick={() => onLanguageChange(language === "en" ? "ar" : "en")} aria-label="Switch language">{language === "en" ? "عربي" : "EN"}</button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? "×" : "☰"}</button>
        </div>
      </nav>
    </header>
  );
}