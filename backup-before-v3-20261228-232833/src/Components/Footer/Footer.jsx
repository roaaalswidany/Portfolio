import "./Footer.css";

export default function Footer({ language }) {
  return <footer className="site-footer"><div><span>R<span className="footer-dot">.</span></span><p>{language === "ar" ? "تصميم وتطوير رؤى السويداني." : "Designed & built by Roaa Alswidany."}</p></div><small>© {new Date().getFullYear()} ROAA ALSWIDANY</small><a href="#top">{language === "ar" ? "العودة للأعلى ↑" : "BACK TO TOP ↑"}</a></footer>;
}