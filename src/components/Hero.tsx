import { ArrowRight, FileText, Mail, Database, TrendingUp, Sparkles, Github, Linkedin, MapPin } from 'lucide-react';

interface HeroProps {
  onViewProjects: () => void;
  onViewResume: () => void;
  onContactMe: () => void;
}

export default function Hero({ onViewProjects, onViewResume, onContactMe }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-gradient-to-b from-[#020510] via-[#091530] to-slate-950"
    >
      {/* Background Ambient Grid */}
      <div className="absolute inset-0 z-0 opacity-25 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(59, 130, 246, 0.15)" strokeWidth="1" />
            </pattern>
            <radialGradient id="hero-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#020510" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
          <circle cx="50%" cy="50%" r="45%" fill="url(#hero-grad)" />
        </svg>
      </div>

      {/* Decorative Badges */}
      <div className="absolute top-[25%] left-12 animate-pulse duration-3000 opacity-30 hidden lg:block select-none">
        <div className="flex items-center space-x-2 bg-brand-cyan/10 border border-brand-cyan/20 px-3.5 py-2 rounded-full text-brand-cyan font-mono text-xs">
          <Database className="w-3.5 h-3.5" />
          <span>SELECT COUNT(*) FROM portfolio;</span>
        </div>
      </div>
      <div className="absolute bottom-[25%] right-12 animate-bounce duration-4000 opacity-30 hidden lg:block select-none">
        <div className="flex items-center space-x-2 bg-brand-blue/10 border border-brand-blue/20 px-3.5 py-2 rounded-full text-brand-blue font-mono text-xs">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>p-value = 0.034 &lt; 0.05</span>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column Left (Metadata & Intro) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left select-text">
            {/* Tag/Availability */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-slate-300 text-xs font-medium">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <span>Available for Data Analyst Positions</span>
            </div>

            {/* Main Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display tracking-tight text-white leading-none">
              Sneha <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-cyan-400 to-brand-cyan">Dunna</span>
            </h1>

            {/* Underline Title */}
            <div className="text-xl sm:text-2xl font-display font-semibold text-slate-200">
              Data Analyst Intern
            </div>

            {/* Custom Prescribed Statement */}
            <div className="relative p-5 bg-slate-900/50 border border-white/5 rounded-xl text-lg text-slate-200 leading-relaxed font-sans font-medium text-left">
              <div className="absolute -top-3 left-4 px-2 py-0.5 bg-brand-blue text-white text-[10px] font-mono tracking-widest uppercase rounded">
                Profile Introduction
              </div>
              "Hi, I'm <span className="text-brand-cyan font-semibold">Sneha Dunna</span>, a Data Analytics enthusiast skilled in Python, SQL, Excel, and Power BI."
            </div>

            {/* Main paragraph */}
            <p className="text-sm text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans">
              Passionate about turning massive logs and raw data points into clear executive strategies. Welcome to my Portfolio for **Task 5: Capstone Integration & Portfolio Finalization** displaying verified academic foundations, analytical tools, real metrics, and statistical validation.
            </p>

            {/* Social Badges and Actions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onViewProjects}
                className="px-6 py-3 bg-gradient-to-r from-brand-blue to-brand-cyan hover:from-cyan-400 hover:to-brand-blue text-theme-dark font-display font-semibold rounded-lg shadow-lg shadow-brand-blue/10 hover:shadow-cyan-450/20 transition-all duration-300 hover:-translate-y-0.5 flex items-center space-x-2 cursor-pointer"
              >
                <span>Internship Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onViewResume}
                className="px-5 py-3 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 hover:border-slate-700 font-display font-medium rounded-lg transition-all duration-200 flex items-center space-x-2 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-brand-cyan" />
                <span>View ATS Resume</span>
              </button>

              <button
                onClick={onContactMe}
                className="px-5 py-3 bg-cyan-400/10 hover:bg-cyan-400/20 text-brand-cyan border border-brand-cyan/20 hover:border-brand-cyan/40 font-display font-medium rounded-lg transition-all duration-200 flex items-center space-x-2 cursor-pointer"
              >
                <Mail className="w-4 h-4 text-brand-cyan" />
                <span>Contact Details</span>
              </button>
            </div>
          </div>

          {/* Column Right (Professional Avatar representational display) */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-slate-900/40 border border-brand-blue/20 shadow-2xl p-6 flex items-center justify-center overflow-hidden">
              {/* Backglow element */}
              <div className="absolute inset-0 bg-radial-gradient from-brand-blue/20 to-transparent blur-2xl rounded-full" />

              {/* Central avatar card info */}
              <div className="relative w-full h-full border border-slate-800/60 rounded-full flex flex-col items-center justify-center bg-slate-950/80 p-6 z-10 text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-blue via-brand-cyan to-indigo-650 flex items-center justify-center text-slate-950 font-display font-bold text-3xl shadow-lg ring-2 ring-brand-cyan">
                  SD
                </div>

                <div className="space-y-0.5">
                  <h3 className="font-display font-bold text-lg text-slate-100">Sneha Dunna</h3>
                  <p className="text-xs text-brand-cyan font-mono tracking-widest font-semibold uppercase">Data Analytics Intern</p>
                </div>

                <div className="w-full grid grid-cols-2 gap-2 pt-2 border-t border-white/5 font-mono text-[10px] text-slate-400">
                  <div className="text-center p-2 bg-white/2 rounded border border-white/5">
                    <span className="block text-brand-cyan font-bold text-sm">4.2M</span>
                    <span>Rows Parsed</span>
                  </div>
                  <div className="text-center p-2 bg-white/2 rounded border border-white/5">
                    <span className="block text-emerald-400 font-bold text-sm">100%</span>
                    <span>Task Score</span>
                  </div>
                </div>

                <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-brand-cyan/10 rounded text-[10px] font-mono text-brand-cyan">
                  <Sparkles className="w-3.5 h-3.5 text-brand-cyan shrink-0" />
                  <span>Sridevi CSE Candidate</span>
                </div>
              </div>

              {/* Orbits */}
              <div className="absolute w-[105%] h-[105%] border border-dashed border-brand-blue/20 rounded-full animate-spin duration-30000" />
              <div className="absolute w-[114%] h-[114%] border border-solid border-brand-cyan/10 rounded-full animate-spin duration-45000" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
