import { ThemeProvider } from "@/context/ThemeContext";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/sections/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Skills } from "@/sections/Skills";
import { Projects } from "@/sections/Projects";
// import { GithubRepos } from "@/sections/GithubRepos";
import { Experience } from "@/sections/Experience";
import { LearningJourney } from "@/sections/LearningJourney";
// import { Testimonials } from "@/sections/Testimonials";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { portfolioConfig } from "@/config/portfolioConfig";
import { useEffect } from "react";
import { MotionConfig } from "framer-motion";

function PortfolioApp() {
  // Update document title
  useEffect(() => {
    document.title = `${portfolioConfig.personal.name} | ${portfolioConfig.personal.title}`;
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        {/* <GithubRepos /> */}
        <Experience />
        <LearningJourney />
        {/* <Testimonials /> */}
        <Contact />
      </main>
      <Footer />
      <Toaster position="bottom-right" />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <PortfolioApp />
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
