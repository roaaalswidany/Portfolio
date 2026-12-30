import content from "../data/content.js";
import projects from "../Components/data/data.jsx";
import "./Projects.css";

export default function Projects({ language = "en" }) {
  const t = content[language] || content.en;
  return (
    <section id="work" className="section projects">
      <div className="container">
        <h2 className="projects-title">{t.workH}</h2>

        <div className="projects-grid">
          {projects.map((p) => {
            const hasImage = p.images && p.images !== "not found image";
            const techs = [...(p.framework || []), ...(p.languages || [])];
            const hasLive = p.link && p.link.trim() !== "#" && p.link.trim() !== "";
            return (
              <article key={p.id} className="project-card">
                <div className="project-card-media">
                  {hasImage ? (
                    <img src={p.images} alt={p.title} loading="lazy" />
                  ) : (
                    <span className="project-card-placeholder">{p.title}</span>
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
                      <a href={p.link.trim()} target="_blank" rel="noopener noreferrer" className="project-link">
                        Live ↗
                      </a>
                    )}
                    {p.repo && (
                      <a href={p.repo} target="_blank" rel="noopener noreferrer" className="project-link">
                        Code ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}