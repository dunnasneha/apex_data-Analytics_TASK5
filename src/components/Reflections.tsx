import { Lightbulb, Info, CheckCircle, ShieldAlert, Sparkles, BookOpen } from 'lucide-react';

export default function Reflections() {
  const learnings = [
    { title: 'Data Cleaning', desc: 'Wrangling disparate transactional CSV data logs, aligning timestamp configurations, and imputing missing coordinate dimensions.' },
    { title: 'Data Analysis', desc: 'Establishing longitudinal user cohort mappings to isolate Month-over-Month retention decay rates and computing LTV variables.' },
    { title: 'Dashboard Development', desc: 'Structuring Star Schemas inside Power BI, tuning relationship maps, and drafting complex nested hierarchies.' }
  ];

  const challenges = [
    { title: 'Missing Data', desc: 'Geospatial delivery locations and customer profiling coordinates were frequently corrupted or omitted across transaction series.' },
    { title: 'Data Preprocessing', desc: 'Heavy temporal datasets containing non-uniform date layouts and redundant columns causing reporting bottlenecks.' }
  ];

  const solutions = [
    { title: 'Applied Programmatic Cleaning Techniques', desc: 'Wrote robust cleaning metrics in Python (Pandas), parsing regular expressions to align timestamps and using regional coordinate medians to impute void entries.' },
    { title: 'Leveraged Modern Visualization Tools', desc: 'Architected progressive disclosure dashboards within Power BI using DAX hierarchies to reduce stakeholder cognitive overload.' }
  ];

  return (
    <section id="reflections" className="py-24 bg-slate-950 border-t border-white/5 relative select-text">
      {/* Background Graphic Orbit */}
      <div className="absolute left-10 bottom-1/4 w-[350px] h-[350px] bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase font-semibold">Section 11</span>
          <h2 className="text-3xl font-bold font-display text-white">Learning Reflection</h2>
          <p className="text-slate-450 text-sm max-w-xl">
            A reflective summary of tactical knowledge acquired, friction points navigated, and robust solutions deployed.
          </p>
        </div>

        {/* 3 Columns Grid representing Learnings, Challenges, and Solutions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Column 1: What I Learned */}
          <div className="p-6 bg-slate-900/40 border border-white/5 rounded-2xl space-y-6">
            <div className="flex items-center space-x-2.5 pb-4 border-b border-white/5">
              <div className="p-2 bg-brand-cyan/10 rounded-lg text-brand-cyan shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-slate-100 text-sm sm:text-base">What I Learned</h3>
            </div>

            <div className="space-y-4">
              {learnings.map((it) => (
                <div key={it.title} className="p-4 bg-slate-950/50 border border-white/5 rounded-xl space-y-1 hover:border-brand-cyan/25 transition-all">
                  <h4 className="font-display font-semibold text-slate-200 text-xs sm:text-sm flex items-center">
                    <Sparkles className="w-4 h-4 text-brand-cyan shrink-0 mr-1.5" />
                    {it.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed font-sans pl-5 pt-0.5">
                    {it.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Challenges Faced */}
          <div className="p-6 bg-slate-900/40 border border-white/5 rounded-2xl space-y-6">
            <div className="flex items-center space-x-2.5 pb-4 border-b border-white/5">
              <div className="p-2 bg-rose-500/10 rounded-lg text-rose-400 shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-slate-100 text-sm sm:text-base">Challenges Faced</h3>
            </div>

            <div className="space-y-4">
              {challenges.map((it) => (
                <div key={it.title} className="p-4 bg-slate-950/50 border border-white/5 rounded-xl space-y-1 hover:border-rose-500/20 transition-all">
                  <h4 className="font-display font-semibold text-slate-200 text-xs sm:text-sm flex items-center">
                    <span className="w-1.5 h-1.5 bg-rose-500 rounded-full mr-2 shrink-0"></span>
                    {it.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-450 text-slate-400 leading-relaxed font-sans pl-3.5 pt-0.5">
                    {it.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Solutions Deployed */}
          <div className="p-6 bg-slate-900/40 border border-white/5 rounded-2xl space-y-6">
            <div className="flex items-center space-x-2.5 pb-4 border-b border-white/5">
              <div className="p-2 bg-brand-blue/10 rounded-lg text-brand-blue shrink-0">
                <CheckCircle className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-slate-100 text-sm sm:text-base">Solutions</h3>
            </div>

            <div className="space-y-4">
              {solutions.map((it) => (
                <div key={it.title} className="p-4 bg-slate-950/50 border border-white/5 rounded-xl space-y-1 hover:border-brand-blue/20 transition-all">
                  <h4 className="font-display font-semibold text-slate-200 text-xs sm:text-sm flex items-center">
                    <span className="w-1.5 h-1.5 bg-brand-blue rounded-full mr-2 shrink-0"></span>
                    {it.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-450 text-slate-400 leading-relaxed font-sans pl-3.5 pt-0.5 font-medium text-slate-300">
                    {it.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
