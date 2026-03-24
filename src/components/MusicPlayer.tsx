import { useState } from "react";
import { Music, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const MusicPlayer = () => {
  const [isOpen, setIsOpen] = useState(false);

  // A generic Synthwave/Cyberpunk playlist that matches the aesthetic.
  // Standard Spotify compact embed theme.
  const spotifyUrl = "https://open.spotify.com/embed/playlist/37i9dQZF1DXdLEN7aqioJC?utm_source=generator&theme=0";

  return (
    <div className="fixed bottom-6 left-6 z-[100] flex flex-col items-start gap-4">
      {/* Pop-up Spotify Player */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="w-[300px] sm:w-[350px] h-[152px] bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(0,255,255,0.2)] relative"
          >
            {/* Close Button overlaying the top right of the iframe */}
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 p-1.5 bg-black/50 text-white/50 hover:text-white rounded-full z-10 backdrop-blur-md transition-colors"
            >
              <X size={14} />
            </button>
            <iframe 
              style={{ borderRadius: '16px' }} 
              src={spotifyUrl} 
              width="100%" 
              height="152" 
              frameBorder="0" 
              allowFullScreen={false} 
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
              loading="lazy"
              className="absolute inset-0 w-full h-full bg-transparent"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`relative flex items-center gap-3 px-5 py-3 rounded-full backdrop-blur-xl border transition-all duration-500 overflow-hidden group shadow-lg pointer-events-auto
          ${isOpen 
            ? "bg-primary/20 border-primary/50 text-cyan-400 shadow-[0_0_30px_rgba(0,255,255,0.2)]" 
            : "bg-card/80 border-white/10 text-muted-foreground hover:border-cyan-400/50 hover:text-cyan-400 hover:shadow-[0_0_15px_rgba(0,255,255,0.3)]"
          }
        `}
      >
        <div className="relative z-10 flex items-center gap-3">
          <div className={`p-1.5 rounded-full shrink-0 transition-colors ${isOpen ? 'bg-cyan-400/20' : 'bg-white/5 group-hover:bg-cyan-400/10'}`}>
            <Music size={14} className={isOpen ? "text-cyan-400" : "group-hover:text-cyan-400"} />
          </div>
          
          <span className="font-mono text-[10px] tracking-[0.3em] font-bold uppercase whitespace-nowrap overflow-hidden">
             {isOpen ? "Spotify Connected" : "Open Spotify Player"}
          </span>
        </div>
      </motion.button>
    </div>
  );
};

export default MusicPlayer;
