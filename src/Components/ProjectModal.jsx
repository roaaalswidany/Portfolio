import { useEffect } from "react";
import { FiX, FiExternalLink, FiGithub } from "react-icons/fi";
import "./ProjectModal.css";

export default function ProjectModal({ project, onClose, language = "en" }) {
  const isAr = language === "ar";

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  if (!project) return null;

  const hasImage = project.images && project.images !== "not found image";
  const techs = [...(project.framework || []), ...(project.languages || [])];
  const hasLive =
    project.link && project.link.trim() !== "#" && project.link.trim() !== "";
  const body = project.longDescription || project.description;

  return (
    <div
      className="project-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div className="project-modal" onClick={(e) => e.stopPropagation()}>
        <button
          className="project-modal-close"
          onClick={onClose}
          aria-label={isAr ? "إغلاق" : "Close"}
        >
          <FiX size={20} />
        </button>

        {hasImage && (
          <div className="project-modal-media">
            <img src={project.images} alt={project.title} />
          </div>
        )}

        <div className="project-modal-body">
          {project.tagline && (
            <p className="project-modal-tagline">{project.tagline}</p>
          )}

          <h2 id="project-modal-title" className="project-modal-title">
            {project.title}
          </h2>

          <p className="project-modal-desc">{body}</p>

          {project.highlights && project.highlights.length > 0 && (
            <div className="project-modal-section">
              <h3 className="project-modal-section-title">
                {isAr ? "أبرز الميزات" : "Key highlights"}
              </h3>
              <ul className="project-modal-highlights">
                {project.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          )}

          {project.contribution && (
            <div className="project-modal-section">
              <h3 className="project-modal-section-title">
                {isAr ? "مساهمتي" : "My contribution"}
              </h3>
              <p className="project-modal-contribution">{project.contribution}</p>
            </div>
          )}

          {techs.length > 0 && (
            <div className="project-modal-tech">
              {techs.map((tech) => (
                <span key={tech} className="project-modal-tag">
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="project-modal-links">
            {hasLive && (
              <a
                href={project.link.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className="project-modal-link project-modal-link-primary"
              >
                <FiExternalLink size={16} />
                {isAr ? "معاينة مباشرة" : "View live"}
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="project-modal-link"
              >
                <FiGithub size={16} />
                {isAr ? "الكود المصدري" : "Source code"}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}