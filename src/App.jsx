import { NavBar } from "./Layout/NavBar";
import { Hero } from "./Sections/Hero";
import { About } from "./Sections/About";
import { Contact } from "./Sections/Contact";
import { Footer } from "./Layout/Footer";
export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <NavBar />
      <main>
        <Hero />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
