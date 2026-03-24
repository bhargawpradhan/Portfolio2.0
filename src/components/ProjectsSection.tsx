import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { ExternalLink, Github, X, MousePointerClick, ChevronLeft, ChevronRight } from "lucide-react";
import animeCharacter from "@/assets/anime-character.png";

const projects = [
  {
    title: "Aeon",
    description: "Aeon is fastHttp Networking platform also have real time memory management system also usage and how node are coonected for better performance",
    tech: ["Go", "Node.js", "React", "PostgreSQL", "Socket.io"],
    color: "cyan",
    colorClass: "primary",
    github: "https://github.com/bhargawpradhan/Aeon",
    live: "https://example.com",
    tagline: "fastHttp Networking",
  },
  {
    title: "ProcurelIQ",
    description: "ProcurelIQ is real time procurement platform with ML model also best intelligence for procurement also managent of all data in secure way",
    tech: ["Java", "Node.js", "React", "PostgreSQL", "Python","ML Model"],
    color: "cyan",
    colorClass: "primary",
    github: "https://github.com/bhargawpradhan/ProcureIQ",
    live: "https://example.com",
    tagline: "Procurement Intelligence",
  },
  
  {
    title: "Alumni Fusion",
    description: "Alumni Fusion connects alumni and students for mentorship and career opportunities.",
    tech: ["React", "Node.js", "MongoDB", "PostgreSQL", "Socket.io"],
    color: "cyan",
    colorClass: "primary",
    github: "https://github.com/bhargawpradhan/AlumniFusion",
    live: "https://example.com",
    tagline: "Global Networking",
  },
  {
    title: "Krish 2.O",
    description: "Krish 2.O is an intelligent virtual assistant acting via voice and text, automating tasks using AI.",
    tech: ["JavaScript", "PHP", "Mongodb", "NLP", "Speech Recognition"],
    color: "fuchsia",
    colorClass: "secondary",
    github: "https://github.com/bhargawpradhan/Krish-2.0",
    live: "https://example.com",
    tagline: "Artificial Intelligence",
  },
  {
    title: "Astronomy Tracker",
    description: "Astronomy Event Tracker maps real-time upcoming celestial events such as eclipses & meteor showers.",
    tech: ["React Native", "Firebase", "GraphQL", "Web Scraping"],
    color: "violet",
    colorClass: "accent",
    github: "https://github.com/bhargawpradhan/Astronomy-Event-Tracker",
    live: "https://example.com",
    tagline: "Deep Space Mapping",
  },
  {
    title: "Networking Matrix",
    description: "Social Networking Connectivity platform establishing secure, encrypted comms nodes environment.",
    tech: ["Next.js", "WebSocket", "PostgreSQL", "DSA", "Auth"],
    color: "cyan",
    colorClass: "primary",
    github: "https://github.com/bhargawpradhan/Social-Networking-Connectivity",
    live: "https://example.com",
    tagline: "Encrypted Comms",
  },
  {
    title: "Multi-Tenant Link",
    description: "Scalable architecture platform engineered to support isolated tenants via secure resource sharing.",
    tech: ["Three.js", "GSAP", "React"],
    color: "fuchsia",
    colorClass: "secondary",
    github: "https://github.com/bhargawpradhan/multi-tenant-ink",
    live: "https://example.com",
    tagline: "Cloud Infrastructure",
  },
  {
    title: "Starry Sky Seeker",
    description: "Explore the night sky with deeply interactive constellations data visualizations.",
    tech: ["React", "D3.js", "Web3", "Node.js", "Data Visualization"],
    color: "violet",
    colorClass: "accent",
    github: "https://github.com/bhargawpradhan/starry-sky-seeker-web",
    live: "https://example.com",
    tagline: "WebGL Observatory",
  },
];

const ProjectsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  
  // Mobile Support for swipe interactions
  const [touchStart, setTouchStart] = useState<number | null>(null);

  // 3D Math Logic
  const numberOfProjects = projects.length; // 6
  const angleIncrement = 360 / numberOfProjects; // 60deg
  
  // Increase depth logic to build a massive cylinder
  const Z_DEPTH = 380; 

  const nextSlide = () => setCurrentIndex(prev => prev + 1);
  const prevSlide = () => setCurrentIndex(prev => prev - 1);

  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (diff > 50) nextSlide();
    if (diff < -50) prevSlide();
    setTouchStart(null);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedProject !== null) return;
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  useEffect(() => {
    document.body.style.overflow = selectedProject !== null ? "hidden" : "auto";
  }, [selectedProject]);

  return (
    <section id="projects" className="py-24 relative w-full h-screen min-h-[900px] overflow-hidden bg-background">
      
      {/* Heavy Cybernetic Background Grid */}
      <div className="absolute inset-0 z-0 bg-transparent opacity-10 pointer-events-none" 
           style={{ backgroundImage: `linear-gradient(rgba(0,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.2) 1px, transparent 1px)`, backgroundSize: '40px 40px', transform: 'perspective(1000px) rotateX(60deg) translateY(-200px) translateZ(-400px)' }} />
      
      {/* Massive Glowing Core */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary rounded-full blur-[150px] pointer-events-none z-0 mix-blend-screen"
      />

      <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center z-20 w-full px-4">
        <span className="font-mono text-xs uppercase tracking-[0.5em] text-cyan-400 mb-4 block drop-shadow-[0_0_10px_cyan]">
          Holographic Interface · <span className="jp-text opacity-70">三次元</span>
        </span>
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-black text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] tracking-tighter mix-blend-overlay opacity-90">
          CYBER-DIRECTORY
        </h2>
      </div>

      {/* 3D Cylinder Container */}
      <div 
        className="relative w-full h-[600px] top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none z-10"
        style={{ perspective: '1800px' }}
      >
        <motion.div 
          className="relative w-[300px] sm:w-[350px] h-[450px]"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: currentIndex * -angleIncrement }}
          transition={{ type: "spring", stiffness: 60, damping: 15, mass: 1 }}
        >
          {projects.map((project, i) => {
            // Find relative active state
            const cycleNormalized = ((currentIndex % numberOfProjects) + numberOfProjects) % numberOfProjects;
            const isActive = i === cycleNormalized;

            return (
              <motion.div
                key={project.title}
                className={`absolute top-0 left-0 w-full h-full rounded-2xl flex flex-col justify-end p-6 border-2 transition-all duration-700 pointer-events-auto backdrop-blur-xl group cursor-pointer
                  ${isActive ? `border-${project.colorClass} shadow-[0_0_60px_rgba(var(--${project.colorClass}),0.6)] bg-black/40` : `border-white/10 opacity-30 shadow-none bg-black/60`}
                `}
                style={{
                  transform: `rotateY(${i * angleIncrement}deg) translateZ(${Z_DEPTH}px)`,
                  backfaceVisibility: 'hidden'
                }}
                onClick={() => {
                  if (isActive) setSelectedProject(i);
                  else setCurrentIndex(currentIndex + (i - cycleNormalized)); // Click to rotate to it approx
                }}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                
                {/* Holographic Watermark Background */}
                <div className={`absolute inset-0 pointer-events-none overflow-hidden rounded-xl transition-opacity duration-1000 ${isActive ? 'opacity-80' : 'opacity-10'}`}>
                  <motion.img 
                    src={animeCharacter}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[120%] object-cover mix-blend-screen opacity-50 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent`} />
                  {isActive && <div className={`absolute inset-0 bg-${project.colorClass}/10 mix-blend-overlay animate-pulse`} />}
                </div>

                {/* Project Brief Info */}
                <div className="relative z-10 flex flex-col gap-2">
                  <span className={`px-2 py-1 w-fit border border-${project.colorClass}/50 rounded bg-${project.colorClass}/20 font-mono text-[9px] sm:text-[10px] text-${project.colorClass} tracking-widest uppercase`}>
                    {project.tagline}
                  </span>
                  <h3 className={`font-display font-bold text-2xl md:text-3xl text-white ${isActive ? `drop-shadow-[0_0_10px_currentColor] text-${project.colorClass}` : ''}`}>
                    {project.title}
                  </h3>
                  
                  {/* Hover expansion preview */}
                  {isActive && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-2"
                    >
                      <p className="text-sm text-white/70 line-clamp-3 mb-4">{project.description}</p>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(i);
                        }}
                        className={`w-full py-3 rounded border border-white/20 bg-white/5 font-display text-xs tracking-[0.2em] font-bold text-white hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2 group/btn`}
                      >
                        EXTRACT DATA <MousePointerClick size={14} className="group-hover/btn:scale-110" />
                      </button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Cyber Controls */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-6 z-20 pointer-events-auto">
        <button 
          className="p-4 rounded-full border border-white/20 bg-black/40 backdrop-blur-md hover:bg-white/10 text-white transition-all shadow-lg active:scale-90"
          onClick={prevSlide}
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex gap-2">
          {projects.map((_, i) => {
            const active = i === ((currentIndex % numberOfProjects) + numberOfProjects) % numberOfProjects;
            return (
              <div key={i} className={`h-1.5 transition-all duration-500 rounded-full ${active ? 'w-8 bg-cyan-400 shadow-[0_0_10px_cyan]' : 'w-2 bg-white/20'}`} />
            );
          })}
        </div>
        <button 
          className="p-4 rounded-full border border-white/20 bg-black/40 backdrop-blur-md hover:bg-white/10 text-white transition-all shadow-lg active:scale-90"
          onClick={nextSlide}
        >
          <ChevronRight size={24} />
        </button>
      </div>


      {/* Deep Immersive Modal (Using Portal for absolute viewport centering) */}
      <AnimatePresence>
        {selectedProject !== null && createPortal(
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-2xl p-4 md:p-8 pointer-events-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className={`relative w-full max-w-6xl max-h-[90vh] bg-card rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-[0_0_100px_rgba(0,0,0,0.9)] border border-${projects[selectedProject].colorClass}/30`}
              onClick={(e) => e.stopPropagation()}
            >
              
              <div className={`absolute inset-0 bg-gradient-to-br from-${projects[selectedProject].colorClass}/10 to-transparent pointer-events-none blur-3xl`} />

              <button onClick={() => setSelectedProject(null)} className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50 backdrop-blur-md">
                <X size={24} className="text-white" />
              </button>

              <div className="w-full md:w-2/5 md:h-full min-h-[300px] border-b md:border-b-0 md:border-r border-white/10 relative flex items-center justify-center overflow-hidden p-8 bg-black/40">
                <motion.div
                  animate={{ rotate: 360, scale: [1, 1.05, 1] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className={`absolute w-[600px] h-[600px] rounded-full border border-dashed opacity-10 border-${projects[selectedProject].colorClass}`}
                />
                <motion.img
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  src={animeCharacter}
                  className="relative z-10 w-full max-w-[250px] object-contain filter drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                />
              </div>

              <div className="w-full md:w-3/5 p-8 md:p-14 flex flex-col justify-center overflow-y-auto custom-scrollbar relative z-10">
                
                <h3 className={`text-4xl md:text-5xl lg:text-6xl font-display font-black mb-6 tracking-tighter ${
                    projects[selectedProject].colorClass === "primary" ? "text-primary drop-shadow-[0_0_20px_rgba(0,255,255,0.4)]"
                  : projects[selectedProject].colorClass === "secondary" ? "text-secondary drop-shadow-[0_0_20px_rgba(255,0,255,0.4)]"
                  : "text-accent drop-shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                  }`}>
                  {projects[selectedProject].title}
                </h3>

                <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-10 font-body">
                  {projects[selectedProject].description}
                </p>

                <div className="mb-12">
                  <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-white/40 mb-4 font-mono">System Architecture</h4>
                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {projects[selectedProject].tech.map((t, i) => (
                      <motion.span
                        key={t}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.05 }}
                        className={`px-4 py-2 bg-${projects[selectedProject].colorClass}/5 border border-${projects[selectedProject].colorClass}/20 rounded font-code text-sm text-white/90 hover:bg-${projects[selectedProject].colorClass}/20 transition-colors`}
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                  <a href={projects[selectedProject].github} target="_blank" rel="noreferrer" className="flex-1 flex justify-center items-center gap-3 px-8 py-5 bg-white text-black rounded-xl font-bold font-display tracking-widest text-sm hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                    <Github size={20} /> REPOSITORY
                  </a>
                  <a href={projects[selectedProject].live} target="_blank" rel="noreferrer" className={`flex-1 flex justify-center items-center gap-3 px-8 py-5 border-2 rounded-xl font-bold font-display tracking-widest text-sm hover:scale-[1.02] transition-all bg-black/40 ${
                      projects[selectedProject].colorClass === "primary" ? "border-primary text-primary hover:shadow-[0_0_30px_rgba(0,255,255,0.3)]"
                    : projects[selectedProject].colorClass === "secondary" ? "border-secondary text-secondary hover:shadow-[0_0_30px_rgba(255,0,255,0.3)]"
                    : "border-accent text-accent hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]"
                  }`}>
                     LAUNCH LIVE <ExternalLink size={20} />
                  </a>
                </div>
                
              </div>
            </motion.div>
          </motion.div>,
          document.body
        )}
      </AnimatePresence>

    </section>
  );
};

export default ProjectsSection;
