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
                {role[4] && <span className="education-tag">{role[4]}</span>}
              </div>
            </article>
          ))}
        </div>

        <div className="education-section">
          <p className="section-number">03 / {isAr ? "التعليم" : "Education"}</p>
          <h2 className="education-title">{t.eduSectionH}</h2>
          <article className="edu-card">
            <h3 className="edu-institution">{t.eduInstitution}</h3>
            <p className="edu-degree">{t.eduDegree}</p>
            <p className="edu-period">
              {t.eduPeriod} · {t.eduStatus}
            </p>
          </article>
        </div>

        <div className="education-section">
          <p className="section-number">04 / {isAr ? "الشهادات" : "Certificates"}</p>
          <h2 className="education-title">{t.certH}</h2>
          <ul className="cert-list">
            {t.certs.map((c, i) => (
              <li key={i} className="cert-item">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}