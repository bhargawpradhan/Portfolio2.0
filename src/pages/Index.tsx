import { useState, useEffect, Suspense } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import CertificatesSection from "@/components/CertificatesSection";
import InternshipSection from "@/components/InternshipSection";
import CVSection from "@/components/CVSection";
import ContactSection from "@/components/ContactSection";
import AnimatedSection from "@/components/AnimatedSection";
import PopupAnimation from "@/components/PopupAnimation";
import TechStackMarquee from "@/components/TechStackMarquee";
import StatsSection from "@/components/StatsSection";
import CreativeBootLoader from "@/components/CreativeBootLoader";
import BackgroundAnimation from "@/components/BackgroundAnimation";
import CustomCursor from "@/components/CustomCursor";

const Index = () => {
  const [isBooted, setIsBooted] = useState(false);
  const [errorOccurred, setErrorOccurred] = useState(false);
  
  useEffect(() => {
    const handleBoot = () => {
      console.log("AEON SYSTEM: Event-based boot transition triggered.");
      setIsBooted(true);
    };

    // Listen for custom event
    window.addEventListener('AEON_BOOT_COMPLETE', handleBoot);
    
    // Polling fallback for extreme cases
    const fallbackInterval = setInterval(() => {
      if ((window as any).AEON_BOOT_SUCCESS && !isBooted) {
        console.log("AEON SYSTEM: Fallback boot flag detected.");
        setIsBooted(true);
        clearInterval(fallbackInterval);
      }
    }, 1000);

    return () => {
      window.removeEventListener('AEON_BOOT_COMPLETE', handleBoot);
      clearInterval(fallbackInterval);
    };
  }, [isBooted]);

  if (errorOccurred) {
    return (
      <div className="min-h-screen bg-black text-primary flex flex-col items-center justify-center p-10 font-mono">
        <h1 className="text-4xl font-bold mb-4 tracking-tighter text-red-500">SYSTEM_CRITICAL_ERROR</h1>
        <p className="text-xl opacity-70 mb-8">A component failure has been detected in the portfolio core.</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-6 py-3 border border-primary hover:bg-primary/10 transition-colors"
        >
          FORCE_RECOVERY_PROTOCOL (RELOAD)
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative text-white selection:bg-primary/30">
      {/* Portfolio Content Container */}
      <div 
        className={`relative transition-all duration-1000 ease-in-out ${
          isBooted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <Suspense fallback={<div className="fixed inset-0 bg-black" />}>
          <BackgroundAnimation />
          {/* <CustomCursor /> */}
          <Navigation />

          <main className="overflow-x-hidden pt-20">
            <HeroSection />
            <TechStackMarquee />

            <div className="relative space-y-24 pb-20">
              <AnimatedSection id="about" delay={0.1}>
                <PopupAnimation delay={0.2}>
                  <AboutSection />
                </PopupAnimation>
              </AnimatedSection>

              <AnimatedSection id="stats" className="bg-primary/5" delay={0.15}>
                <PopupAnimation delay={0.25} direction="up">
                  <StatsSection />
                </PopupAnimation>
              </AnimatedSection>

              <AnimatedSection id="projects" delay={0.2}>
                <PopupAnimation delay={0.3} direction="left">
                  <ProjectsSection />
                </PopupAnimation>
              </AnimatedSection>

              <AnimatedSection id="certificates" className="bg-primary/5" delay={0.3}>
                <PopupAnimation delay={0.4} direction="right">
                  <CertificatesSection />
                </PopupAnimation>
              </AnimatedSection>

              <AnimatedSection id="experience" delay={0.4}>
                <PopupAnimation delay={0.5}>
                  <InternshipSection />
                </PopupAnimation>
              </AnimatedSection>

              <AnimatedSection id="cv" className="bg-primary/5" delay={0.5}>
                <PopupAnimation delay={0.6} direction="left">
                  <CVSection />
                </PopupAnimation>
              </AnimatedSection>

              <AnimatedSection id="contact" delay={0.6}>
                <PopupAnimation delay={0.7} direction="up">
                  <ContactSection />
                </PopupAnimation>
              </AnimatedSection>
            </div>
          </main>
        </Suspense>
      </div>

      {/* Persistent Boot Overlay */}
      {!isBooted && (
        <CreativeBootLoader />
      )}
      
      {/* Emergency Unlock (Double tap bottom right if stuck) */}
      <div 
        className="fixed bottom-0 right-0 w-10 h-10 z-[10000] cursor-pointer" 
        onDoubleClick={() => setIsBooted(true)} 
      />
    </div>
  );
};

export default Index;