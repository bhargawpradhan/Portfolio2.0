import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const BOOT_LOGS = [
  "INITIALIZING AEON KERNEL v9.4...",
  "LOADING VIRTUAL DOM FRAMEWORKS...",
  "ESTABLISHING SECURE HOLOGRAPHIC CONNECTION...",
  "BYPASSING NEURAL ENCRYPTION...",
  "DECRYPTING PORTFOLIO ASSETS [98%]...",
  "COMPILING 3D MATRICES AND PHYSICS ENGINES...",
  "INJECTING CYBERNETIC ANIMATION PROTOCOLS...",
  "BOOT SEQUENCE COMPLETE.",
  "ACCESS GRANTED."
];

const CreativeBootLoader = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let currentLogIndex = 0;
    let isDone = false;
    
    console.log("CreativeBootLoader: Effect started");
    
    const interval = setInterval(() => {
      try {
        if (currentLogIndex < BOOT_LOGS.length) {
          const nextLog = BOOT_LOGS[currentLogIndex];
          if (nextLog) {
            setLogs(prev => {
              const newLogs = [...prev];
              if (newLogs.length > 5) newLogs.shift();
              newLogs.push(nextLog);
              return newLogs;
            });
            setProgress(((currentLogIndex + 1) / BOOT_LOGS.length) * 100);
          }
          currentLogIndex++;
        } else if (!isDone) {
          isDone = true;
          clearInterval(interval);
          console.log("CreativeBootLoader: Sequence finished, queuing message...");
          
          setTimeout(() => {
            try {
              console.log("CreativeBootLoader: Dispatching AEON_BOOT_COMPLETE");
              window.dispatchEvent(new CustomEvent('AEON_BOOT_COMPLETE'));
            } catch (err) {
              console.error("CreativeBootLoader: Dispatch failed", err);
              // Fallback: direct window flag
              (window as any).AEON_BOOT_SUCCESS = true;
            }
          }, 1000);
        }
      } catch (err) {
        console.error("CreativeBootLoader: Interval error", err);
        clearInterval(interval);
      }
    }, 150);
    
    return () => {
      clearInterval(interval);
      isDone = true;
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center p-6 font-mono overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.05)_1px,transparent_1px)] bg-[size:30px_30px]" />
      
      <div className="relative z-10 w-full max-w-3xl flex flex-col gap-4">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin shadow-[0_0:10px_cyan]" />
          <h1 className="text-3xl md:text-5xl font-black text-primary tracking-widest drop-shadow-[0_0_15px_rgba(0,255,255,0.8)]">
            SYSTEM.INIT
          </h1>
        </div>

        <div className="flex flex-col gap-2 h-[300px] overflow-hidden justify-end border-l-2 border-primary/50 pl-4 py-2 bg-black/40">
          {logs && logs.map((log, i) => (
            <motion.div 
              key={`log-${i}-${(log || '').substring(0, 5)}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`text-sm md:text-base font-bold tracking-wider ${
                (log || '').includes("GRANTED") ? "text-neon-green" :
                (log || '').includes("BYPASS") ? "text-secondary" : "text-primary/70"
              }`}
            >
              <span className="opacity-50 mr-2">{'>'}</span> {log}
            </motion.div>
          ))}
        </div>

        <div className="w-full mt-8">
          <div className="flex justify-between text-xs text-primary/50 mb-2 font-bold tracking-widest uppercase">
            <span>Kernel Loading</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreativeBootLoader;
