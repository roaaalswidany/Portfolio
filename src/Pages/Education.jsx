import content from "../data/content.js";
import "./Education.css";

export default function Education({ language = "en" }) {
  const t = content[language] || content.en;
  const isAr = language === "ar";
  return (
    <section id="experience" className="section education">
      <div className="container">
        <p className="section-number">02 / {isAr ? "الخبرة" : "Experience"}</p>
        <h2 className="education-title">{t.expH}</h2>

        <div className="education-timeline">
          {t.roles.map((role, i) => (
            <article key={i} className="education-item">
              <div className="education-period">{role[0]}</div>
              <div className="education-body">
                <h3 className="education-company">{role[1]}</h3>
                <p className="education-role">{role[2]}</p>
                <p className="education-desc">{role[3]}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}