export default function Footer({ language = "en" }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-container">
        <p className="footer-text">© {year} Roaa Alswidany</p>
        <nav className="footer-links" aria-label="Social links">
          <a href="https://github.com/roaaalswidany" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/roaa-alswidany" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </nav>
      </div>
    </footer>
  );
}