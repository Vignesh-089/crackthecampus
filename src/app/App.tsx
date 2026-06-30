import { useDarkMode } from "../hooks/useDarkMode";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Statistics from "../components/Statistics";
import Companies from "../components/Companies";
import Courses from "../components/Courses";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

export default function App() {
  const { isDark, toggle } = useDarkMode();

  return (
    <div
      className="min-h-screen bg-background text-foreground transition-colors duration-300"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <Navbar isDark={isDark} toggle={toggle} />

      <main>
        <Hero />
        <Features />
        <Statistics />
        <Companies />
        <Courses />
        <Testimonials />
      </main>

      <Footer />
    </div>
  );
}
