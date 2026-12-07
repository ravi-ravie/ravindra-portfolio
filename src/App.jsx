import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SmoothScroll from "./components/SmoothScroll";
import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import ExperienceSection from "./sections/ExperienceSection";
import WorkSection from "./sections/WorkSection";
import SkillsSection from "./sections/SkillsSection";
import QuoteSection from "./sections/QuoteSection";
import EducationSection from "./sections/EducationSection";
import ContactSection from "./sections/ContactSection";

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <SmoothScroll />
      <Navbar />

      <main id="main" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <WorkSection />
        <SkillsSection />
        <QuoteSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
