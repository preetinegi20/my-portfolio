import Header from "./Components/Header";
import HeroSection from "./Components/HeroSection";
import About from "./Components/About";
import Experience from "./Components/Experience";
import Projects from "./Components/Projects";
import OtherProjects from "./Components/OtherProjects";
import Contact from "./Components/Contact";
import ClientWork from "./Components/Work/Clientwork";

export default function Home() {
  return (
    <>
      <HeroSection />
      <About />
      <Experience />
      <ClientWork/>
      <Projects />
      <OtherProjects />
    </>
  );
}
