import useScrollReveal from "./Hooks/UseScrollReveal";
import Navbar from "./components/Homepage/Navbar/Navbar";
import Hero from "./components/Homepage/Hero/Hero";
import About from "./components/Homepage/About/About";
import Skills from "./components/Homepage/Skills/Skills";
import Projects from "./components/Homepage/Projects/Projects";
import SocialLinks from "./components/Homepage/SocialLinks/SocialLinks";
import Education from "./components/Homepage/Education/Education";
import Contact from "./components/Homepage/Contact/Contact";

function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-[#080d18] text-white">

      <Navbar />

      <Hero />
      <About />

      <Skills />
      <Projects />
      <SocialLinks />
      <Education />
      <Contact />

      <footer className="text-center py-6 border-t border-gray-800 text-gray-500">
        © 2026 Abidur Rahman. All rights reserved.
      </footer>

    </div>
  );
}

export default App;
