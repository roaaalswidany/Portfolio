import content from "../data/content.js";
import "./About.css";

export default function About({ language = "en" }) {
  const t = content[language] || content.en;
  const isAr = language === "ar";
  return (
    <section id="about" className="section about">
      <div className="container">
        <header className="about-header">
          <p className="section-number">01 / {isAr ? "نبذة" : "About"}</p>
          <h2 className="about-title">{t.aboutH}</h2>
          <p className="about-text">{t.aboutP}</p>
        </header>

        <div className="about-caps">
          <h3 className="about-caps-title">{t.capH}</h3>
          <div className="about-caps-grid">
            {t.caps.map((cap, i) => (
              <article key={i} className="about-cap">
                <h4 className="about-cap-title">{cap[0]}</h4>
                <p className="about-cap-text">{cap[1]}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="about-bring">
          <h3 className="about-caps-title">{t.bringH}</h3>
          <ul className="about-bring-list">
            {t.bring.map((item, i) => (
              <li key={i} className="about-bring-item">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}