import "./Footer.css";

export default function Footer({ language = "en" }) {
  const ar = language === "ar";

  return (
    <footer className="site-footer" id="site-footer">
      <a className="footer-brand" href="#top" aria-label="Back to top">
        R<span>.</span>
      </a>

      <p className="footer-credit">
        {ar
          ? "تصميم وتطوير رؤى السويداني."
          : "Designed & developed by Roaa Alswidany."}
      </p>

      <nav className="footer-links" aria-label="Social and contact links">
        <a href="https://github.com/roaaalswidany"
          target="_blank" rel="noopener noreferrer">
          GitHub ↗
        </a>

        <a href="https://www.linkedin.com/in/%D8%B1%D8%A4%D9%89-%D8%A7%D9%84%D8%B3%D9%88%D9%8A%D8%AF%D8%A7%D9%86%D9%8A-a6174533b/"
          target="_blank" rel="noopener noreferrer">
          LinkedIn ↗
        </a>

        <a href="mailto:roaaswidany@gmail.com">
          Email ↗
        </a>

        <a href="/cv.pdf" target="_blank" rel="noopener noreferrer">
          {ar ? "السيرة الذاتية ↗" : "Download CV ↗"}
        </a>

        <a href="#top">
          {ar ? "العودة للأعلى ↑" : "Back to top ↑"}
        </a>
      </nav>
    </footer>
  );
}
