import { motion } from "framer-motion";

// Programming Languages
const row1 = [
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
  { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
  { name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg" },
  { name: "Go", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg" },
  { name: "Rust", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rust/rust-original.svg" },
  { name: "Solidity", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/solidity/solidity-original.svg" },
  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
];

// Tools & Frameworks
const row2 = [
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
  { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg" },
  { name: "GraphQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg" },
];

const TechBadge = ({ tech, color, delay }: { tech: any, color: string, delay: number }) => {
  const needsInvert = tech.name === "Next.js" || tech.name === "Express" || tech.name === "AWS" || tech.name === "Rust" || tech.name === "Solidity";
  
  return (
    <motion.div 
      className={`flex items-center gap-3 px-6 py-4 rounded-xl bg-card border border-${color}/20 mx-4 shrink-0 hover:scale-105 hover:box-glow-${color.replace("primary", "cyan").replace("secondary", "magenta")}`}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <img 
        src={tech.icon} 
        alt={tech.name} 
        className={`w-8 h-8 ${needsInvert ? 'invert opacity-90' : ''}`} 
      />
      <span className="font-display font-bold text-foreground text-lg whitespace-nowrap">{tech.name}</span>
    </motion.div>
  );
};

const TechStackMarquee = () => {
  return (
    <section className="py-20 relative overflow-hidden bg-background border-y border-primary/10">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[200px] bg-primary/5 blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold gradient-text mb-4">Tech Arsenal</h2>
        <p className="font-body text-muted-foreground text-sm uppercase tracking-widest">Programming Languages & Frameworks</p>
      </div>

      <div className="relative flex flex-col gap-12">
        
        {/* Row 1: Left to Right */}
        <div className="flex w-fit relative overflow-hidden">
          <motion.div
            className="flex shrink-0 w-max"
            animate={{ x: ["-50%", "0%"] }}
            transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          >
            {[...row1, ...row1, ...row1, ...row1].map((tech, i) => (
              <TechBadge key={`r1-${i}`} tech={tech} color="primary" delay={i * 0.2} />
            ))}
          </motion.div>
        </div>

        {/* Row 2: Right to Left */}
        <div className="flex w-fit relative overflow-hidden">
          <motion.div
            className="flex shrink-0 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
          >
            {[...row2, ...row2, ...row2, ...row2].map((tech, i) => (
              <TechBadge key={`r2-${i}`} tech={tech} color="secondary" delay={i * 0.2} />
            ))}
          </motion.div>
        </div>

      </div>
      
      {/* Fading Edges */}
      <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
    </section>
  );
};

export default TechStackMarquee;
