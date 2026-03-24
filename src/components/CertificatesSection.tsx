import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Award, X, ExternalLink, Download } from "lucide-react";
import animeCharacter from "@/assets/anime-character.png";

interface UploadedCert {
  id: string;
  title: string;
  issuer: string;
  date: string;
  imageUrl: string;
  color: "primary" | "secondary" | "accent";
}

const defaultCertificates = [];

const colorCycle: ("primary" | "secondary" | "accent")[] = ["primary", "secondary", "accent"];

const getGoogleDriveThumbnail = (url: string) => {
  const match = url.match(/\/file\/d\/([^\/]+)/) || url.match(/[?&]id=([^&]+)/);
  if (match && match[1]) {
    return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1000`;
  }
  return null;
};

const CertificatesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedCert, setSelectedCert] = useState<number | null>(null);
  const uploadedCerts: UploadedCert[] = [
    {
      id: "1",
      title: "Docker",
      issuer: "IBM",
      date: "2023",
      imageUrl: "https://drive.google.com/file/d/1dIruk6BBmFl_fA_NUf9TE2KRAURmMlos/view?usp=sharing", // Place your certificate file in public/ folder
      color: "primary"
    },
    {
      id: "2",
      title: "Gen AI",
      issuer: "BCGX",
      date: "2024",
      imageUrl: "https://drive.google.com/file/d/1g_hd4-4Scl0FSjUwGLAbpTae_zFF-moI/view?usp=sharing", // Place your certificate file in public/ folder
      color: "primary"
    },
    {
      id: "3",
      title: "Gen AI powered Data Analytics",
      issuer: "TATA",
      date: "2025",
      imageUrl: "https://drive.google.com/file/d/1a3pexSeFaT1pGjnSm4pN4nPqscau1dsn/view?usp=sharing", // Place your certificate file in public/ folder
      color: "primary"
    },
    {
      id: "5",
      title: "Development using Python",
      issuer: "Deloitte",
      date: "2025",
      imageUrl: "https://drive.google.com/file/d/1NCgx2bAWXParzipS6do919NVRg0RM3Qe/view?usp=sharing", // Place your certificate file in public/ folder
      color: "primary"
    },
    {
      id: "7",
      title: "Introduction to Machine Learning",
      issuer: "IIT Madras",
      date: "2025",
      imageUrl: "https://drive.google.com/file/d/1iY20SDwnvzcKOuPbsCxvNeM45IJSti3b/view?usp=sharing", // Place your certificate file in public/ folder
      color: "primary"
    },
    {
      id: "8",
      title: "Automata",
      issuer: "Infosys",
      date: "2025",
      imageUrl: "https://drive.google.com/file/d/1RwTXuqDdkjec-jPPZLov3xgCwWJRko9a/view?usp=sharing", // Place your certificate file in public/ folder
      color: "primary"
    },
    {
      id: "9",
      title: "Data Visualization",
      issuer: "FCC",
      date: "2024",
      imageUrl: "https://drive.google.com/file/d/1I4QTLIQhmP_yfVc5w7yKsK2zcngVDiiB/view?usp=sharing", // Place your certificate file in public/ folder
      color: "primary"
    },
    {
      id: "10",
      title: "Software Development",
      issuer: "Walmart",
      date: "2024",
      imageUrl: "https://drive.google.com/file/d/1nYR__HyhH13qbGySByaTWUNFmmCXF__9/view?usp=sharing", // Place your certificate file in public/ folder
      color: "primary"
    }
  ];
  const [engineStatus, setEngineStatus] = useState("OPTIMIZING");

  useEffect(() => {
    const statuses = ["SYNCING", "VERIFYING", "STABLE", "INDEXING", "ENCRYPTING"];
    const interval = setInterval(() => {
      setEngineStatus(statuses[Math.floor(Math.random() * statuses.length)]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Internal state file upload management disabled for static application

  const allCerts = [
    ...uploadedCerts.map((c, i) => ({
      title: c.title,
      issuer: c.issuer,
      date: c.date,
      color: c.color,
      link: c.imageUrl,
      description: `Uploaded certificate: ${c.title}`,
      isUploaded: true,
      uploadId: c.id,
      index: i,
    })),
    ...defaultCertificates.map((c, i) => ({
      ...c,
      isUploaded: false,
      uploadId: "",
      index: uploadedCerts.length + i
    })),
  ];

  return (
    <section id="certificates" className="py-32 relative" ref={ref}>
      {/* Japanese watermark */}
      <motion.span
        className="jp-watermark text-[10rem] top-10 left-10"
        animate={{ opacity: [0.02, 0.06, 0.02] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        証明書
      </motion.span>
      <motion.span
        className="jp-watermark text-[6rem] bottom-20 right-10"
        animate={{ opacity: [0.03, 0.05, 0.03], y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      >
        達成
      </motion.span>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="font-body text-secondary tracking-[0.3em] uppercase text-sm"
          >
            Achievements · <span className="jp-text">実績</span>
          </motion.span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 gradient-text">
            Certificates
          </h2>
          <motion.p
            className="jp-text text-muted-foreground/40 text-sm mt-2"
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            証明書コレクション
          </motion.p>

          {/* Live Engine Indicator */}
          <div className="mt-8 flex justify-center">
            <div className="flex items-center gap-3 px-6 py-2 bg-black/40 backdrop-blur-xl border border-primary/20 rounded-xl">
              <div className="flex flex-col items-start">
                <span className="text-[8px] uppercase tracking-[0.2em] text-primary/60 font-display">Verification Engine</span>
                <span className="font-mono text-xs text-primary tracking-widest flex items-center gap-2">
                  <span className="w-1 h-1 bg-primary rounded-full animate-ping" />
                  {engineStatus}_
                </span>
              </div>
              <div className="w-[1px] h-8 bg-primary/10 mx-2" />
              <div className="flex flex-col items-start text-left">
                <span className="text-[8px] uppercase tracking-[0.2em] text-secondary/60 font-display">System Load</span>
                <span className="font-mono text-xs text-secondary tracking-widest">{Math.floor(Math.random() * 20 + 5)}%</span>
              </div>
            </div>
          </div>

          <div className="w-20 h-0.5 bg-primary mx-auto mt-8" />
          {uploadedCerts.length > 0 && (
            <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-body text-[10px] text-primary uppercase tracking-widest">{uploadedCerts.length} Available</span>
            </motion.div>
          )}
        </motion.div>

        {/* Certificate Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
          {allCerts.map((cert, i) => {
            const isHovered = hoveredIndex === i;
            return (
              <motion.div
                key={`${cert.title}-${i}`}
                initial={{ opacity: 0, rotateY: -30, scale: 0.8 }}
                animate={isInView ? { opacity: 1, rotateY: 0, scale: 1 } : {}}
                transition={{ delay: 0.2 + i * 0.12, duration: 0.6, type: "spring", stiffness: 150 }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => {
                  setSelectedCert(i);
                }}
                className="relative group cursor-pointer"
                style={{ perspective: "1000px" }}
              >
                <motion.div
                  animate={
                    isHovered
                      ? { rotateX: -8, rotateY: 5, y: -20, z: 50, scale: 1.05 }
                      : { rotateX: 0, rotateY: 0, y: 0, z: 0, scale: 1 }
                  }
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`relative p-6 rounded-2xl bg-card overflow-hidden ${isHovered
                    ? cert.color === "primary" ? "box-glow-cyan" : cert.color === "secondary" ? "box-glow-magenta" : "box-glow-purple"
                    : ""
                    }`}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="absolute inset-0 anime-border rounded-2xl pointer-events-none" />

                  {/* Scanline on hover */}
                  {isHovered && (
                    <motion.div
                      initial={{ top: "0%" }}
                      animate={{ top: "100%" }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="absolute left-0 right-0 h-0.5 bg-primary/30 pointer-events-none"
                    />
                  )}


                  {/* Card front visuals */}
                  <div className="relative z-10 flex flex-col w-full">
                    {/* Live Verification Badge */}
                    <div className="absolute top-2 right-2 z-20 flex items-center gap-1.5 px-2 py-0.5 bg-neon-green/10 rounded-full border border-neon-green/20">
                      <span className="w-1 h-1 bg-neon-green rounded-full animate-pulse" />
                      <span className="text-[8px] font-mono text-neon-green tracking-tighter">VERIFIED_LIVE</span>
                    </div>

                    {/* Certificate Image - Full Width */}
                    <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-muted">
                      {getGoogleDriveThumbnail(cert.link) ? (
                        <img
                          src={getGoogleDriveThumbnail(cert.link)!}
                          alt={cert.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                        />
                      ) : (
                        <div className={`w-full h-full flex items-center justify-center ${cert.color === "primary" ? "text-primary" : cert.color === "secondary" ? "text-secondary" : "text-accent"}`}>
                          <Award size={40} className="drop-shadow-lg" />
                        </div>
                      )}
                      {/* Holographic overlay on hover */}
                      <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                      {/* Scan line */}
                      {isHovered && (
                        <motion.div
                          initial={{ top: "0%" }}
                          animate={{ top: "100%" }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="absolute left-0 right-0 h-0.5 bg-primary/40 pointer-events-none z-10"
                        />
                      )}
                      {/* Uploaded dot */}
                      {cert.isUploaded && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute bottom-2 right-2 bg-background rounded-full p-1.5 border border-primary/30 shadow-xl"
                        >
                          <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                            <motion.div
                              animate={{ opacity: [0.5, 1, 0.5] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                              className="w-1.5 h-1.5 rounded-full bg-white"
                            />
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {/* Title / Issuer / Date */}
                    <div className="w-full text-center px-2">
                      <h3 className="font-display text-base md:text-lg font-bold text-foreground mb-1">
                        {cert.title}
                      </h3>
                      <p className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-4">
                        {cert.issuer}
                      </p>

                      <div className="pt-4 border-t border-border/50 flex items-center justify-between">
                        <span className="font-body text-[10px] text-muted-foreground px-2 py-0.5 bg-muted rounded-full">
                          {cert.date}
                        </span>
                        <div className="flex gap-2">
                        </div>
                      </div>
                    </div>
                  </div>


                  {/* Decorative corners */}
                  <div className={`absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 rounded-tl-2xl ${cert.color === "primary" ? "border-primary/30" : cert.color === "secondary" ? "border-secondary/30" : "border-accent/30"
                    }`} />
                  <div className={`absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 rounded-br-2xl ${cert.color === "primary" ? "border-primary/30" : cert.color === "secondary" ? "border-secondary/30" : "border-accent/30"
                    }`} />
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Certificate Detail Popup */}
        <AnimatePresence>
          {selectedCert !== null && selectedCert < allCerts.length && (
            <motion.div
              key="cert-detail-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-10"
              onClick={() => setSelectedCert(null)}
            >
              <motion.div
                initial={{ scale: 0.3, rotateX: 30, opacity: 0 }}
                animate={{ scale: 1, rotateX: 0, opacity: 1 }}
                exit={{ scale: 0.3, rotateX: -30, opacity: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="relative max-w-4xl w-full"
                onClick={(e) => e.stopPropagation()}
                style={{ perspective: "1000px" }}
              >
                {/* Anime character presenting the certificate */}
                <motion.div
                  initial={{ x: 200, opacity: 0, scale: 0.8 }}
                  animate={{ x: 120, opacity: 1, scale: 1 }}
                  exit={{ x: 200, opacity: 0, scale: 0.8 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
                  className="absolute -right-32 bottom-0 w-80 h-80 z-20 hidden lg:block pointer-events-none"
                >
                  <motion.div
                    animate={{ y: [0, -10, 0], rotate: [2, -2, 2] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="relative"
                  >
                    <img
                      src={animeCharacter}
                      alt="Anime presenting certificate"
                      className="w-full h-full object-contain filter drop-shadow-[0_0_25px_rgba(255,0,255,0.6)] scale-x-[-1]"
                    />
                    {/* Character's hand appearing to hold the card edge */}
                    <motion.div
                      initial={{ rotate: 15, x: 50, opacity: 0 }}
                      animate={{
                        x: [25, 20, 25],
                        rotate: [15, 12, 15],
                        opacity: 1,
                        y: [0, -2, 0] // Synchronized breathing
                      }}
                      transition={{
                        x: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                        rotate: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                        y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                        opacity: { duration: 0.5, delay: 0.4 }
                      }}
                      className="absolute top-[45%] left-[-20px] w-20 h-10 z-30 pointer-events-none"
                    >
                      <div className="relative w-full h-full">
                        <div className="absolute left-0 top-0 w-16 h-8 bg-[#f7d7c4] rounded-full border-2 border-secondary/40 shadow-xl flex items-center justify-end pr-2">
                          <div className="w-5 h-6 bg-[#f7d7c4] rounded-full border-l border-black/10 -mr-1" /> {/* Thumb holding the edge */}
                        </div>
                        <div className="absolute left-4 top-2 w-4 h-5 bg-white/20 rounded-full blur-[1px]" />
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.div>

                <motion.div
                  animate={{ rotateX: [-2, 2, -2], rotateY: [-1, 1, -1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className={`p-1 rounded-3xl bg-card overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] ${allCerts[selectedCert].color === "primary" ? "box-glow-cyan" : allCerts[selectedCert].color === "secondary" ? "box-glow-magenta" : "box-glow-purple"
                    }`}
                >
                  <div className="p-8 md:p-12 anime-border rounded-3xl bg-card relative z-10">
                    <button onClick={(e) => { e.stopPropagation(); setSelectedCert(null); }} className="absolute top-6 right-6 p-2 rounded-full bg-muted hover:bg-muted/80 z-30 shadow-lg">
                      <X size={20} className="text-foreground" />
                    </button>

                    <div className="text-center mb-6">
                      {allCerts[selectedCert].link && (allCerts[selectedCert].link.startsWith('data:') || getGoogleDriveThumbnail(allCerts[selectedCert].link)) ? (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.7, rotateX: 30, y: 50 }}
                          animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
                          transition={{ type: "spring", stiffness: 100, delay: 0.4 }}
                          className="mb-6 rounded-xl overflow-hidden border-4 border-white shadow-2xl bg-white w-full max-w-[800px] aspect-[4/3] mx-auto relative group flex items-center justify-center"
                        >
                          {allCerts[selectedCert].link.startsWith('data:') ? (
                            allCerts[selectedCert].link.includes('application/pdf') ? (
                              <iframe
                                src={allCerts[selectedCert].link}
                                className="w-full h-full border-none"
                                title="Certificate PDF Viewer"
                              />
                            ) : (
                              <img
                                src={allCerts[selectedCert].link}
                                alt="Certificate Content"
                                className="w-full h-full object-contain cursor-zoom-in"
                                onClick={() => window.open(allCerts[selectedCert].link, '_blank')}
                              />
                            )
                          ) : (
                            <img
                              src={getGoogleDriveThumbnail(allCerts[selectedCert].link)!}
                              alt="Certificate Preview"
                              className="w-full h-full object-contain cursor-zoom-in"
                              onClick={() => window.open(allCerts[selectedCert].link, '_blank')}
                            />
                          )}
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                            <p className="text-white font-display text-[8px] tracking-widest">CONTENT PREVIEW</p>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className={`inline-block p-4 rounded-2xl bg-muted mb-4 ${allCerts[selectedCert].color === "primary" ? "text-primary" : allCerts[selectedCert].color === "secondary" ? "text-secondary" : "text-accent"
                            }`}
                        >
                          <Award size={40} />
                        </motion.div>
                      )}
                      <h3 className={`font-display text-2xl font-bold mb-2 ${allCerts[selectedCert].color === "primary" ? "text-primary text-glow-cyan" : allCerts[selectedCert].color === "secondary" ? "text-secondary text-glow-magenta" : "text-accent text-glow-purple"
                        }`}>
                        {allCerts[selectedCert].title}
                      </h3>
                      <p className="font-body text-muted-foreground">
                        Issued by <span className="text-foreground font-semibold">{allCerts[selectedCert].issuer}</span> • {allCerts[selectedCert].date}
                      </p>
                    </div>

                    <p className="font-body text-muted-foreground leading-relaxed text-center mb-8 px-4">
                      {allCerts[selectedCert].description}
                    </p>

                    {allCerts[selectedCert].link && (
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          const link = allCerts[selectedCert].link;
                          if (link.startsWith('data:')) {
                            const a = document.createElement('a');
                            a.href = link;
                            a.download = `certificate-${allCerts[selectedCert].title.replace(/\s+/g, '-').toLowerCase()}`;
                            a.click();
                          } else {
                            window.open(link, '_blank');
                          }
                        }}
                        className="w-full py-4 bg-primary text-primary-foreground font-display text-xs tracking-widest rounded-xl box-glow-cyan flex items-center justify-center gap-3 font-bold"
                      >
                        {allCerts[selectedCert].link.startsWith('data:') ? (
                          <><Download size={18} /> DOWNLOAD CERTIFICATE</>
                        ) : (
                          <><ExternalLink size={18} /> VIEW ON ISSUER SITE</>
                        )}
                      </motion.button>
                    )}

                    {/* Decorative corners */}
                    <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 rounded-tl-2xl border-primary/40" />
                    <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 rounded-tr-2xl border-secondary/40" />
                    <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 rounded-bl-2xl border-accent/40" />
                    <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 rounded-br-2xl border-primary/40" />
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CertificatesSection;
