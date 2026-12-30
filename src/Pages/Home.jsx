import Hero from "../Components/Hero/Hero";
import About from "./About";
import Education from "./Education";
import Projects from "./Projects";
import Contact from "./Contact";

export default function Home({ language = "en" }) {
  return (
    <>
      <Hero language={language} />
      <About language={language} />
      <Education language={language} />
      <Projects language={language} />
      <Contact language={language} />
    </>
  );
}