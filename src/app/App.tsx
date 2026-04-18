import { Hero } from "./components/Hero";
import { TechnicalSkills } from "./components/TechnicalSkills";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Achievements } from "./components/Achievements";
import { Contact } from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-[#050505] overflow-x-hidden">
      <Hero />
      <TechnicalSkills />
      <Projects />
      <Experience />
      <Achievements />
      <Contact />
    </div>
  );
}

export default App;
