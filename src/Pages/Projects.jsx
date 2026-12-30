import content from "../data/content.js";
import projects from "../Components/data/data.jsx";
import "./Projects.css";

const FEATURED_IDS = [7, 8, 9];

export default function Projects({ language = "en" }) {
  const t = content[language] || content.en;
  const isAr = language === "ar";

  const featured = projects.filter((p) => FEATURED_IDS.includes(p.id));
  const rest = projects.filter((p) => !FEATURED_IDS.includes(p.id));

  const renderCard = (p, isFeatured) => {
    const hasImage = p.images && p.images !== "not found image";
    const techs = [...(p.framework || []), ...(p.languages || [])];
    const hasLive = p.link && p.link.trim() !== "#" && p.link.trim() !== "";
    return (
      <article key={p.id} className={"project-card" + (isFeatured ? " project-card-featured" : "")}>
        <div className="project-card-media">
          {hasImage ? (
            <img src={p.images} alt={p.title} loading="lazy" />
          ) : (
            <span className="project-card-placeholder">{p.title}</span>
          )}
          {isFeatured && (
            <span className="project-card-badge">{isAr ? "مميّز" : "Featured"}</span>
          )}
        </div>

        <div className="project-card-body">
          <h3 className="project-card-title">{p.title}</h3>
          <p className="project-card-desc">{p.description}</p>

          {techs.length > 0 && (
            <div className="project-card-tech">
              {techs.map((tech) => (
                <span key={tech} className="project-card-tag">{tech}</span>
              ))}
            </div>
          )}

          <div className="project-card-links">
            {hasLive && (
              <a href={p.link.trim()} target="_blank" rel="noopener noreferrer" className="project-link" aria-label={`Live demo of ${p.title}`}>
                Live ↗
              </a>
            )}
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="project-link" aria-label={`Source code of ${p.title}`}>
                Code ↗
              </a>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <section id="work" className="section projects">
      <div className="container">
        <p className="section-number">03 / {isAr ? "الأعمال" : "Work"}</p>
        <h2 className="projects-title">{t.workH}</h2>

        {featured.length > 0 && (
          <>
            <p className="projects-subsection">{isAr ? "مشاريع مميزة" : "Featured"}</p>
            <div className="projects-grid projects-grid-featured">
              {featured.map((p) => renderCard(p, true))}
            </div>
          </>
        )}

        {rest.length > 0 && (
          <>
            <p className="projects-subsection">{isAr ? "أعمال أخرى" : "More work"}</p>
            <div className="projects-grid">
              {rest.map((p) => renderCard(p, false))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}