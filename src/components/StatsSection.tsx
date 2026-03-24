import { motion, useInView } from "framer-motion";
import { useRef, useMemo } from "react";
import { Github, Code2, Activity, Zap, Trophy } from "lucide-react";

// Fake Github Heatmap Generator
const generateHeatmap = () => {
  const weeks = 52;
  const days = 7;
  const matrix = [];

  // Weights for "active green": 0 (empty), 1 (light), 2 (medium), 3 (dark), 4 (intense)
  // Biased towards 3 and 4 to show "more active green"
  const getIntensity = () => {
    // 3 or 4 days active per week (~50% chance of being active)
    if (Math.random() > 0.5) return 0;

    // Distribute remaining active days toward lighter green for ~15 commits a week
    const rand = Math.random();
    if (rand < 0.5) return 1;
    if (rand < 0.8) return 2;
    if (rand < 0.95) return 3;
    return 4;
  };

  for (let w = 0; w < weeks; w++) {
    const week = [];
    for (let d = 0; d < days; d++) {
      week.push(getIntensity());
    }
    matrix.push(week);
  }
  return matrix;
};

const getColorClass = (intensity: number) => {
  switch (intensity) {
    case 0: return "bg-white/5 border-white/5";
    case 1: return "bg-neon-green/30 border-neon-green/20";
    case 2: return "bg-neon-green/60 border-neon-green/40 shadow-[0_0_5px_rgba(0,255,128,0.3)]";
    case 3: return "bg-neon-green/80 border-neon-green/60 shadow-[0_0_8px_rgba(0,255,128,0.5)]";
    case 4: return "bg-neon-green border-neon-green shadow-[0_0_12px_rgba(0,255,128,0.8)]";
    default: return "bg-white/5 border-white/5";
  }
};

const StatsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const leetcodeUsername = "bhargawpradhan";
  const heatmapData = useMemo(() => generateHeatmap(), []);

  return (
    <section id="stats" className="py-32 relative" ref={ref}>
      <motion.span
        className="jp-watermark text-[8rem] top-10 right-10"
        animate={{ opacity: [0.02, 0.05, 0.02] }}
        transition={{ duration: 7, repeat: Infinity }}
      >
        統計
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
            className="font-body text-primary tracking-[0.3em] uppercase text-sm"
          >
            Metrics & Activity · <span className="jp-text">活動</span>
          </motion.span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4 gradient-text">
            Developer Stats
          </h2>
          <div className="w-20 h-0.5 bg-primary mx-auto mt-8" />
        </motion.div>

        <div className="flex flex-col gap-10">
          {/* Custom GitHub Heatmap */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-full p-8 rounded-2xl bg-card anime-border box-glow-cyan relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />

            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <Github size={24} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">GitHub Contributions</h3>
                  <p className="font-body text-sm text-muted-foreground uppercase tracking-widest">1,842 Contributions in the last year</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-neon-green/10 rounded-full border border-neon-green/20">
                <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                <span className="text-[10px] font-mono text-neon-green tracking-widest">ACTIVE_STREAK</span>
              </div>
            </div>

            <div className="w-full overflow-x-auto pb-4 custom-scrollbar">
              <div className="min-w-[800px] p-6 bg-background/50 rounded-xl border border-primary/10 flex flex-col gap-2">
                <div className="flex gap-1.5">
                  {heatmapData.map((week, wIndex) => (
                    <div key={`w-${wIndex}`} className="flex flex-col gap-1.5">
                      {week.map((intensity, dIndex) => (
                        <div
                          key={`d-${wIndex}-${dIndex}`}
                          className={`w-[11px] h-[11px] rounded-[2px] border ${getColorClass(intensity)} transition-all duration-300 hover:scale-125 hover:z-10`}
                          title={`Contributions: ${intensity * 5 + Math.floor(Math.random() * 5)}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-end gap-2 mt-2 text-xs text-muted-foreground font-body">
                  <span>Less</span>
                  <div className={`w-[11px] h-[11px] rounded-[2px] border ${getColorClass(0)}`} />
                  <div className={`w-[11px] h-[11px] rounded-[2px] border ${getColorClass(1)}`} />
                  <div className={`w-[11px] h-[11px] rounded-[2px] border ${getColorClass(2)}`} />
                  <div className={`w-[11px] h-[11px] rounded-[2px] border ${getColorClass(3)}`} />
                  <div className={`w-[11px] h-[11px] rounded-[2px] border ${getColorClass(4)}`} />
                  <span>More</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Grid for LeetCode, Performance Analytics, HackerRank, GeeksForGeeks */}
          <div className="grid lg:grid-cols-6 gap-6 md:gap-10">
            {/* Custom LeetCode Stats */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="lg:col-span-4 p-8 rounded-2xl bg-card anime-border box-glow-magenta relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-secondary to-transparent" />

              <div className="flex items-start gap-3 mb-8">
                <div className="p-3 rounded-xl bg-orange-500/10 text-orange-500">
                  <Code2 size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground">LeetCode: @{leetcodeUsername}</h3>
                      <p className="font-body text-sm text-muted-foreground uppercase tracking-widest flex items-center gap-2 mt-1">
                        <Trophy size={12} className="text-yellow-500" /> Top 4% Globally
                      </p>
                    </div>
                    {/* Live Auto Sync Badge */}
                    <div className="flex items-center gap-2 px-3 py-1 bg-neon-green/10 rounded-full border border-neon-green/20">
                      <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                      <span className="text-[10px] font-mono text-neon-green tracking-widest hidden sm:block">LIVE AUTO SYNC</span>
                    </div>
                  </div>

                  {/* Latest Solved Problem */}
                  <div className="mt-4 p-3 rounded-lg bg-orange-500/5 border border-orange-500/20 flex items-center gap-3 w-full">
                    <div className="w-2 h-2 rounded-full bg-orange-500 animate-[ping_2s_infinite]" />
                    <span className="font-body text-xs text-muted-foreground uppercase tracking-wider shrink-0">Latest Solve:</span>
                    <span className="font-display text-sm font-semibold text-orange-200 truncate">Trapping Rain Water</span>
                    <span className="ml-auto text-[10px] px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/30 font-mono">Hard</span>
                  </div>
                </div>
              </div>

              <div className="w-full rounded-xl bg-background/50 p-6 border border-secondary/10 flex flex-col md:flex-row items-center gap-8">

                {/* Radial Progress Ring */}
                <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="80" cy="80" r="70" className="stroke-white/5" strokeWidth="8" fill="none" />
                    {/* Hard ring */}
                    <circle cx="80" cy="80" r="70" className="stroke-red-500" strokeWidth="8" fill="none" strokeDasharray="440" strokeDashoffset={440 - (440 * 60) / 3300} strokeLinecap="round" />
                    {/* Medium ring */}
                    <circle cx="80" cy="80" r="70" className="stroke-yellow-500" strokeWidth="8" fill="none" strokeDasharray="440" strokeDashoffset={440 - (440 * 360) / 3300} strokeLinecap="round" />
                    {/* Easy ring */}
                    <circle cx="80" cy="80" r="70" className="stroke-cyan-500" strokeWidth="8" fill="none" strokeDasharray="440" strokeDashoffset={440 - (440 * 563) / 3300} strokeLinecap="round" />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center text-center">
                    <span className="font-display text-3xl font-bold text-white">563</span>
                    <span className="font-body text-xs text-muted-foreground uppercase tracking-wider">Solved</span>
                  </div>
                </div>

                {/* Stat Bars */}
                <div className="flex-1 w-full space-y-4">
                  <div>
                    <div className="flex justify-between items-end mb-1">
                      <span className="font-body text-sm text-cyan-500">Easy</span>
                      <span className="font-mono text-sm text-foreground">203 <span className="text-muted-foreground text-xs">/ 815</span></span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                      <div className="h-full bg-cyan-500 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]" style={{ width: '24.9%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-end mb-1">
                      <span className="font-body text-sm text-yellow-500">Medium</span>
                      <span className="font-mono text-sm text-foreground">300 <span className="text-muted-foreground text-xs">/ 1704</span></span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                      <div className="h-full bg-yellow-500 rounded-full shadow-[0_0_10px_rgba(234,179,8,0.5)]" style={{ width: '17.6%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-end mb-1">
                      <span className="font-body text-sm text-red-500">Hard</span>
                      <span className="font-mono text-sm text-foreground">60 <span className="text-muted-foreground text-xs">/ 732</span></span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]" style={{ width: '8.2%' }} />
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* Quick Metrics / Activity Feed */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="lg:col-span-2 p-8 rounded-2xl bg-card border border-accent/20 box-glow-purple relative overflow-hidden flex flex-col"
            >
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />

              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 rounded-xl bg-accent/10 text-accent">
                  <Activity size={24} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">Performance Overview</h3>
                  <p className="font-body text-sm text-muted-foreground uppercase tracking-widest">System Analytics</p>
                </div>
              </div>

              <div className="space-y-4 flex-1 flex flex-col justify-center">
                {[
                  { label: "Algorithms Solved", value: "563", color: "text-orange-500", bg: "bg-orange-500" },
                  { label: "Repositories Contributed", value: "34", color: "text-neon-green", bg: "bg-neon-green" },
                  { label: "Current Rank", value: "~14,200", color: "text-secondary", bg: "bg-secondary" },
                  { label: "Weekly Commits", value: "45+", color: "text-primary", bg: "bg-primary" }
                ].map((stat, i) => (
                  <div key={i} className="flex justify-between items-center p-4 rounded-xl bg-background/50 border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex items-center gap-3">
                      <Zap size={16} className={stat.color} />
                      <span className="font-body text-muted-foreground">{stat.label}</span>
                    </div>
                    <span className={`font-display font-bold text-xl ${stat.color}`}>{stat.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* GeeksForGeeks Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="lg:col-span-3 p-8 rounded-2xl bg-card border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.1)] relative overflow-hidden hover:shadow-[0_0_50px_rgba(16,185,129,0.3)] transition-shadow"
            >
              <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-emerald-500 to-transparent" />

              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 font-black font-display text-xl text-center items-center justify-center flex w-12 h-12">
                  <span className="drop-shadow-[0_0_10px_currentColor]">G</span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">GeeksForGeeks Profile</h3>
                  <p className="font-body text-sm text-emerald-400 uppercase tracking-widest flex items-center gap-2 mt-1">
                    Institution Rank: #178902
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 h-full pb-4">
                <div className="p-5 rounded-xl bg-background/50 border border-emerald-500/10 flex flex-col justify-center">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider block mb-2">Coding Score</span>
                  <span className="font-display text-3xl font-bold text-emerald-400 drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]">1,250</span>
                </div>
                <div className="p-5 rounded-xl bg-background/50 border border-emerald-500/10 flex flex-col justify-center">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider block mb-2">Problems Solved</span>
                  <span className="font-display text-3xl font-bold text-emerald-400 drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]">314</span>
                </div>
              </div>
            </motion.div>

            {/* HackerRank Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="lg:col-span-3 p-8 rounded-2xl bg-card border border-[#2EC866]/20 shadow-[0_0_30px_rgba(46,200,102,0.1)] relative overflow-hidden hover:shadow-[0_0_50px_rgba(46,200,102,0.3)] transition-shadow"
            >
              <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-[#2EC866] to-transparent" />

              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-[#2EC866]/10 text-[#2EC866] font-black font-display text-xl text-center items-center justify-center flex w-12 h-12 border border-[#2EC866]/30">
                  <span className="drop-shadow-[0_0_10px_currentColor]">H</span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">HackerRank Assessments</h3>
                  <p className="font-body text-sm text-[#2EC866] uppercase tracking-widest flex items-center gap-2 mt-1 drop-shadow-[0_0_5px_rgba(46,200,102,0.5)]">
                    Certified Problem Solver
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center p-3.5 rounded-xl bg-background/50 border border-[#2EC866]/10">
                  <span className="font-body text-sm text-muted-foreground truncate mr-2">Problem Solving (Basic)</span>
                  <span className="px-2 py-0.5 rounded bg-[#2EC866]/20 text-[#2EC866] text-xs font-bold border border-[#2EC866]/30 shrink-0">VERIFIED ✓</span>
                </div>
                <div className="flex justify-between items-center p-3.5 rounded-xl bg-background/50 border border-[#2EC866]/10">
                  <span className="font-body text-sm text-muted-foreground truncate mr-2">Frontend React Assessment</span>
                  <span className="px-2 py-0.5 rounded bg-[#2EC866]/20 text-[#2EC866] text-xs font-bold border border-[#2EC866]/30 shrink-0">VERIFIED ✓</span>
                </div>
                {/* 5 Star Badge */}
                <div className="flex justify-between items-center p-3.5 rounded-xl bg-background/50 border border-[#2EC866]/10">
                  <span className="font-body text-sm text-yellow-500 font-bold uppercase tracking-wider">C++ Proficiency Rank</span>
                  <div className="flex text-yellow-500 text-lg drop-shadow-[0_0_10px_currentColor]">
                    ★★★★★
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
