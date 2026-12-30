import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "./Components/NavBar/NavBar";
import Home from "./Pages/Home";
import Footer from "./Components/Footer/Footer";
import BackToTop from "./Components/BackToTop.jsx";
import "./App.css";

export default function App() {
  const [language, setLanguage] = useState(() =>
    localStorage.getItem("portfolio-language") || "en"
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    localStorage.setItem("portfolio-language", language);
  }, [language]);

  return (
    <div className="app-shell">
      <Navbar language={language} onLanguageChange={setLanguage} />
      <main>
        <Home language={language} />
      </main>
      <Footer language={language} />
      <BackToTop />
      <Analytics />
    </div>
  );
}