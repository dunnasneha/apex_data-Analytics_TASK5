import { BookOpen, Award, Target, Brain, Code2, HeartHandshake, CheckCircle2, Terminal } from 'lucide-react';

export default function About() {
  const technicalSkills = [
    { name: 'Programming', level: 'Expert', desc: 'Python, SQL (complex queries, window functions, and database joins).' },
    { name: 'Data Analysis', level: 'Expert', desc: 'Pandas, NumPy, intensive transactional data cleaning, preprocessing, and Exploratory Data Analysis (EDA).' },
    { name: 'Visualization', level: 'Expert', desc: 'Power BI, Excel, Matplotlib, Seaborn dashboard creation and interactive storytelling.' },
    { name: 'Database Systems', level: 'Advanced', desc: 'MySQL, PostgreSQL, query tuning, relational modeling, and data dictionary building.' },
    { name: 'Machine Learning', level: 'Advanced', desc: 'Regression, Classification, and modeling using Scikit-learn workflows.' },
    { name: 'Tools / Platforms', level: 'Expert', desc: 'Jupyter Notebook, Git, GitHub, VS Code, and BigQuery.' },
  ];

  const softSkills = [
    { name: 'Problem Solving', desc: 'Deconstructing real-world business challenges into structured actionable analytics pipelines.' },
    { name: 'Communication', desc: 'Presenting technical data-driven insights and reports clearly to non-technical stakeholders.' },
    { name: 'Teamwork', desc: 'Collaborating effectively with operations and technical software groups.' },
    { name: 'Analytical Thinking', desc: 'Identifying hidden trends, key performance metrics, and outliers in business datasets.' },
  ];

  return (
    <section id="about" className="py-24 bg-slate-950 relative border-t border-white/5 select-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ================= SECTION 2: ABOUT ME ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          {/* Left Column: Intro text */}
          <div className="lg:col-span-12 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase font-semibold">Section 02</span>
              <h2 className="text-3xl font-bold font-display text-white">About Me</h2>
              <div className="h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-cyan rounded"></div>
            </div>

            <p className="text-slate-300 leading-relaxed text-sm bg-slate-900/40 p-5 rounded-xl border border-white/5">
              I am an aspiring Data Analyst who possesses practical experience in structured data analysis, cleaning, visualization, and metric reporting. Focused on establishing programmatic ETL pipelines, replacing business gut feelings with verified statistical validations, and crafting dashboard telemetry for Apex Planet Software Pvt. Ltd. and Internship Studio.
            </p>

            {/* Structured Academic Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              <div className="p-4 bg-slate-900/20 border border-white/5 rounded-xl flex items-start space-x-3">
                <div className="p-2 bg-brand-blue/10 rounded-lg text-brand-blue shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-100">Educational Background</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    <strong>B.Tech in Computer Science and Engineering</strong> (2023 – 2027) at Sridevi Women’s Engineering College, Telangana. Cumulative CGPA: <strong>8.8 / 10</strong> (Up to 3-2 Semester).
                  </p>
                </div>
              </div>

              <div className="p-4 bg-slate-900/20 border border-white/5 rounded-xl flex items-start space-x-3">
                <div className="p-2 bg-brand-cyan/10 rounded-lg text-brand-cyan shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-100">Career Objective</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    To leverage high-level quantitative analysis, SQL/Python scripts, and BI automation to turn raw transactional records into actionable decision boundaries for growing businesses.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-slate-900/20 border border-white/5 rounded-xl flex items-start space-x-3">
                <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-100">Internship Summary</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Completed 60 days of intensive training and projects at <strong>Apex Planet Software Pvt. Ltd.</strong> and <strong>Internship Studio</strong>, maintaining complex analytical metrics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= SECTION 03: SKILLS ================= */}
        <div id="skills" className="pt-16 border-t border-white/5">
          <div className="space-y-2 mb-12">
            <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase font-semibold">Section 03</span>
            <h2 className="text-3xl font-bold font-display text-white">Skills Matrix</h2>
            <p className="text-slate-440 text-slate-400 text-sm max-w-xl">
              An inventory of core technical competencies split into program code tools and professional soft skills.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Technical Grid */}
            <div className="lg:col-span-7 space-y-6">
              <h3 className="font-display font-bold text-slate-200 text-base flex items-center space-x-2">
                <Code2 className="w-5 h-5 text-brand-cyan" />
                <span>Technical Skills Matrix</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {technicalSkills.map((sk) => (
                  <div key={sk.name} className="p-4 bg-slate-900/30 border border-white/5 rounded-xl hover:border-slate-800 transition-all">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="font-medium font-display text-xs sm:text-sm text-slate-100">{sk.name}</span>
                      <span className="px-2 py-0.5 bg-brand-blue/10 border border-brand-blue/25 text-[9px] font-mono text-brand-cyan rounded uppercase font-semibold">
                        {sk.level}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans mt-1">
                      {sk.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Soft Skills Grid */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="font-display font-bold text-slate-200 text-base flex items-center space-x-2">
                <Brain className="w-5 h-5 text-brand-blue" />
                <span>Core Soft Skills</span>
              </h3>

              <div className="space-y-4">
                {softSkills.map((sk) => (
                  <div key={sk.name} className="p-4 bg-slate-900/30 border border-white/5 rounded-xl hover:border-slate-800 transition-all">
                    <h4 className="font-display font-semibold text-slate-200 text-xs sm:text-sm flex items-center">
                      <CheckCircle2 className="w-4 h-4 text-emerald-450 text-emerald-400 shrink-0 mr-2" />
                      {sk.name}
                    </h4>
                    <p className="text-xs text-slate-450 leading-relaxed font-sans mt-1.5 pl-6">
                      {sk.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
