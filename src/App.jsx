import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Projects from "./components/Projects";
import Team from "./components/Team";
import Contact from "./components/Contact";
import SmoothScroll from "./components/SmoothScroll";

export default function App() {
  return (
    <main className="relative bg-black text-bone">
      <SmoothScroll />
      <Nav />
      <Hero />
      <Marquee />
      <Projects />
      <Team />
      <Contact />
    </main>
  );
}
