import { FileDown, ExternalLink, Github, Award, BookOpen, Clock, FolderGit2 } from 'lucide-react';

export default function Resume() {
  const taskRepositories = [
    {
      task: 'Task 1 Repository',
      title: 'Data Immersion & Wrangling',
      link: 'https://github.com/dunnasneha/apex_data-Analytics_TASK1',
      desc: 'Acquiring, profiling, documenting data dictionaries, and structural preprocessing of transaction databases.',
    },
    {
      task: 'Task 2 Repository',
      title: 'Exploratory Data Analysis & Business Intelligence',
      link: 'https://github.com/dunnasneha/apex_data-Analytics_TASK2',
      desc: 'Formulating statistical aggregations, multi-table joins, and designing key metrics dashboards.',
    },
    {
      task: 'Task 3 Repository',
      title: 'Deep-Dive Analysis & Interactive Dashboarding',
      link: 'https://github.com/dunnasneha/apex_data-Analytics_TASK3',
      desc: 'Developing interactive analytical systems in Power BI and reporting SLA transit alerts.',
    },
    {
      task: 'Task 4 Repository',
      title: 'Data Storytelling & Statistical Validation',
      link: 'https://github.com/dunnasneha/apex_data-Analytics_TASK4',
      desc: 'Designing and executing statistical validation tests (T-Test) to back marketing conversion lifts.',
    },
  ];

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <section id="resume" className="py-24 bg-slate-900 border-t border-white/5 relative select-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Grid Setup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* ================= SECTION 09: RESUME ================= */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase font-semibold">Section 09</span>
                <h2 className="text-3xl font-bold font-display text-white">Resume Overview</h2>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 shrink-0">
                <button
                  onClick={handlePrintResume}
                  className="px-4 py-2 bg-brand-blue hover:bg-brand-blue/85 text-slate-950 text-xs font-display font-bold rounded-lg transition-all duration-200 flex items-center space-x-1.5 cursor-pointer"
                >
                  <FileDown className="w-4 h-4 shrink-0" />
                  <span>Download / Print PDF</span>
                </button>
              </div>
            </div>

            {/* Premium Interactive ATS-Style Resume Sheet Card */}
            <div className="p-6 sm:p-8 bg-slate-950 border border-white/5 rounded-2xl shadow-xl font-sans text-xs sm:text-sm space-y-6 max-h-[640px] overflow-y-auto custom-scrollbar">
              
              {/* Resume Header */}
              <div className="text-center pb-6 border-b border-white/5 space-y-1 select-text">
                <h3 className="text-xl font-bold font-display text-white">Dunna Sneha</h3>
                <p className="text-xs text-brand-cyan font-mono">+91-7416975781 | dunnasneha5@gmail.com | linkedin.com/in/dunna-sneha-6198722a6</p>
                <p className="text-xs text-slate-400 italic">B.Tech in Computer Science and Engineering Candidate</p>
              </div>

              {/* Career Objective */}
              <div className="space-y-2">
                <h4 className="font-display font-bold text-slate-200 text-xs uppercase tracking-wider border-b border-white/5 pb-1 flex items-center">
                  <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full mr-2"></span>
                  Professional Objective
                </h4>
                <p className="text-slate-400 leading-relaxed text-xs">
                  Aspiring Data Analyst with practical experience in data analysis, data cleaning, visualization, and reporting. Skilled in Python, SQL, Excel, Power BI, and statistical analysis. Passionate about transforming raw data into actionable insights and supporting data-driven decision making.
                </p>
              </div>

              {/* Education */}
              <div className="space-y-3">
                <h4 className="font-display font-bold text-slate-200 text-xs uppercase tracking-wider border-b border-white/5 pb-1 flex items-center">
                  <span className="w-1.5 h-1.5 bg-brand-blue rounded-full mr-2"></span>
                  Education
                </h4>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between items-start font-medium text-slate-200">
                      <span>Sridevi Women's Engineering College, Telangana</span>
                      <span className="text-slate-500 font-mono text-[10px]">2023 - 2027</span>
                    </div>
                    <p className="text-xs text-brand-cyan">B.Tech in Computer Science and Engineering</p>
                    <p className="text-[11px] text-slate-400">Cumulative CGPA: <strong>8.8 / 10</strong> (Up to 3-2 Semester)</p>
                  </div>
                  <div className="border-t border-white/5 pt-2">
                    <div className="flex justify-between items-start text-xs font-medium text-slate-350">
                      <span>Junior College, Telangana</span>
                      <span className="text-slate-500 font-mono text-[10px]">2021 - 2023</span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-sans">Intermediate (Maths, Physics, Chemistry) | Percentage: 95%</p>
                  </div>
                  <div className="border-t border-white/5 pt-1">
                    <div className="flex justify-between items-start text-xs font-medium text-slate-350">
                      <span>Secondary School Education</span>
                      <span className="text-slate-500 font-mono text-[10px]">2020 - 2021</span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-sans">SSC (10th Class) | CGPA/Percentage: 10/10</p>
                  </div>
                </div>
              </div>

              {/* Experience */}
              <div className="space-y-4">
                <h4 className="font-display font-bold text-slate-200 text-xs uppercase tracking-wider border-b border-white/5 pb-1 flex items-center">
                  <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full mr-2"></span>
                  Professional Internship Experience
                </h4>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-bold text-slate-200">Data Analyst Intern</h5>
                        <span className="text-xs text-brand-cyan block">Apex Planet Software Pvt. Ltd. (60-Days Program)</span>
                      </div>
                      <span className="text-slate-500 font-mono text-[10px] uppercase">May 2026 - Present</span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-xs text-slate-400 pl-1 leading-relaxed mt-1.5">
                      <li>Performing transactional data cleaning, database preprocessing, and exploratory analyses on diverse business datasets.</li>
                      <li>Developing centralized metrics dashboards and diagnostic reports using Power BI and advanced Excel structures.</li>
                      <li>Writing and optimizing complex SQL queries to extract, join, and analyze multi-table relational structures.</li>
                      <li>Translating structured data patterns into actionable insights supporting direct business strategic decisions.</li>
                    </ul>
                  </div>

                  <div className="border-t border-white/5 pt-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-bold text-slate-200">Data Analyst Intern</h5>
                        <span className="text-xs text-brand-cyan block">Internship Studio</span>
                      </div>
                      <span className="text-slate-500 font-mono text-[10px] uppercase">Previous Term</span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-xs text-slate-400 pl-1 leading-relaxed mt-1.5">
                      <li>Analyzed large datasets to identify critical trends, seasonal patterns, and key performance indicators (KPIs).</li>
                      <li>Conducted standard data cleaning, sanitization, and formats transformation to boost output data reporting quality.</li>
                      <li>Created dynamic visualizations and standard presentation reports for simple stakeholder findings review.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Competencies */}
              <div className="space-y-3">
                <h4 className="font-display font-bold text-slate-200 text-xs uppercase tracking-wider border-b border-white/5 pb-1 flex items-center">
                  <span className="w-1.5 h-1.5 bg-brand-blue rounded-full mr-2"></span>
                  Core Competencies
                </h4>
                <div className="grid grid-cols-2 gap-4 font-mono text-[10px] text-slate-400">
                  <div>
                    <span className="block text-brand-cyan font-bold mb-1">PROGRAMMING & DB:</span>
                    Python, SQL, Pandas, NumPy, MySQL, PostgreSQL.
                  </div>
                  <div>
                    <span className="block text-brand-blue font-bold mb-1">VISUALIZATION & TOOLS:</span>
                    Power BI, Microsoft Excel, Matplotlib, Seaborn, Jupyter Notebook, Git, GitHub, VS Code.
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* ================= SECTION 10: GITHUB REPOSITORY LINKS ================= */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase font-semibold">Section 10</span>
              <h2 className="text-3xl font-bold font-display text-white">Repository Log</h2>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed font-sans">
              Direct connection links to our core technical files completed during the internship tasks (Task 1 through Task 4).
            </p>

            {/* Task lists */}
            <div className="space-y-4">
              {taskRepositories.map((repo, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-slate-950/75 border border-white/5 hover:border-brand-blue/30 rounded-xl space-y-2.5 transition-all duration-300 shadow-sm"
                >
                  <div className="flex justify-between items-start">
                    <span className="px-2 py-0.5 bg-brand-blue/10 border border-brand-blue/20 text-[9px] font-mono text-brand-cyan rounded uppercase font-semibold">
                      {repo.task}
                    </span>
                    <a
                      href={repo.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 text-slate-500 hover:text-brand-cyan transition-colors"
                      title="Open Repository"
                    >
                      <FolderGit2 className="w-4 h-4" />
                    </a>
                  </div>

                  <div>
                    <h4 className="font-display font-medium text-slate-200 text-xs sm:text-sm">
                      {repo.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 font-sans mt-1 leading-normal">
                      {repo.desc}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/5 flex justify-end">
                    <a
                      href={repo.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-mono text-brand-cyan hover:underline flex items-center space-x-1 cursor-pointer"
                    >
                      <span>Github Repository Link</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
