import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import SiteBackground from "./components/layout/SiteBackground";
import About from "./components/sections/About";
import CodingProfiles from "./components/sections/CodingProfiles";
import Contact from "./components/sections/Contact";
import Education from "./components/sections/Education";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import ScrollProgress from "./components/ui/ScrollProgress";

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <SiteBackground />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <CodingProfiles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
