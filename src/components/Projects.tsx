import { Github, ExternalLink, Award, Sparkles } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Task 1: Data Immersion & Wrangling',
      githubUrl: 'https://github.com/dunnasneha/apex_data-Analytics_TASK1',
      desc: 'Acquiring, profiling, documenting data dictionaries, and structural preprocessing of transaction databases.'
    },
    {
      title: 'Task 2: Exploratory Data Analysis & Business Intelligence',
      githubUrl: 'https://github.com/dunnasneha/apex_data-Analytics_TASK2',
      desc: 'Formulating statistical aggregations, multi-table joins, and designing key metrics dashboards.'
    },
    {
      title: 'Task 3: Deep-Dive Analysis & Interactive Dashboarding',
      githubUrl: 'https://github.com/dunnasneha/apex_data-Analytics_TASK3',
      desc: 'Developing interactive analytical systems in Power BI and reporting SLA transit alerts.'
    },
    {
      title: 'Task 4: Data Storytelling & Statistical Validation',
      githubUrl: 'https://github.com/dunnasneha/apex_data-Analytics_TASK4',
      desc: 'Designing and executing statistical validation tests (T-Test) to back marketing conversion lifts.'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-900 border-t border-white/5 relative select-text">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header section info */}
        <div className="space-y-2 mb-12">
          <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase font-semibold">Section 04</span>
          <h2 className="text-3xl font-bold font-display text-white">Internship Projects</h2>
          <p className="text-slate-400 text-sm max-w-xl">
            A simplified compilation of our core data analytics repositories completed during the internship program.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, idx) => (
            <div 
              key={idx}
              className="p-6 bg-slate-950/70 border border-white/5 rounded-xl hover:border-brand-blue/30 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:translate-y-[-2px]"
            >
              <div className="space-y-4">
                {/* Header card indicator */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                    Task 0{idx + 1}
                  </span>
                  <a 
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 text-slate-400 hover:text-brand-cyan transition-colors"
                    title="Open GitHub Repository"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-slate-100 text-sm sm:text-base group-hover:text-white transition-colors leading-snug">
                  {project.title}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed font-sans pt-1">
                  {project.desc}
                </p>
              </div>

              {/* Bottom direct github link block */}
              <div className="pt-6 mt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] text-brand-cyan font-mono flex items-center">
                  <Sparkles className="w-3 h-3 mr-1" /> Active Codebase
                </span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 bg-brand-blue/10 hover:bg-brand-blue text-brand-cyan hover:text-slate-950 rounded-lg text-xs font-display font-semibold border border-brand-blue/20 hover:border-brand-blue transition-all duration-200 flex items-center space-x-1.5 cursor-pointer"
                >
                  <span>GitHub Link</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
