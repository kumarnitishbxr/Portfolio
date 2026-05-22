import { Helmet } from "react-helmet-async";
import HeroSection from "../sections/HeroSection";
import AboutSection from "../sections/AboutSection";
import JourneySection from "../sections/JourneySection";
import EducationSection from "../sections/EducationSection";
import SkillsSection from "../sections/SkillsSection";
import ProjectsSection from "../sections/ProjectsSection";
import HackathonsSection from "../sections/HackathonsSection";
import CertificationsSection from "../sections/CertificationsSection";
import AchievementsSection from "../sections/AchievementsSection";
import GallerySection from "../sections/GallerySection";
import WritingsSection from "../sections/WritingsSection";
import DashboardSection from "../sections/DashboardSection";
import TestimonialsSection from "../sections/TestimonialsSection";
import ContactSection from "../sections/ContactSection";
import FooterSection from "../sections/FooterSection";
import ChatbotWidget from "../components/ChatbotWidget";
import { useSectionReveal } from "../animations/gsapSetup";

export default function HomePage() {
  useSectionReveal(".reveal-section");

  return (
    <>
      <Helmet>
        <title>Nitish Kumar | Immersive Portfolio</title>
        <meta
          name="description"
          content="A cinematic personal portfolio combining storytelling, projects, AI expertise, achievements, and future vision."
        />
      </Helmet>
      <HeroSection />
      <div className="reveal-section">
        <AboutSection />
      </div>
      <div className="reveal-section">
        <JourneySection />
      </div>
      <div className="reveal-section">
        <EducationSection />
      </div>
      <div className="reveal-section">
        <SkillsSection />
      </div>
      <div className="reveal-section">
        <ProjectsSection />
      </div>
      <div className="reveal-section">
        <HackathonsSection />
      </div>
      <div className="reveal-section">
        <CertificationsSection />
      </div>
      <div className="reveal-section">
        <AchievementsSection />
      </div>
      <div className="reveal-section">
        <GallerySection />
      </div>
      <div className="reveal-section">
        <WritingsSection />
      </div>
      <div className="reveal-section">
        <DashboardSection />
      </div>
      <div className="reveal-section container-shell">
        <ChatbotWidget />
      </div>
      <div className="reveal-section">
        <TestimonialsSection />
      </div>
      <div className="reveal-section">
        <ContactSection />
      </div>
      <FooterSection />
    </>
  );
}
