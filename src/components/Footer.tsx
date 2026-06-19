import { BarChart2, Mail, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#02050c] border-t border-white/5 py-12 select-none relative z-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand/Signature */}
          <div 
            onClick={handleScrollTop}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="p-2 bg-slate-900 rounded-lg text-brand-cyan group-hover:rotate-12 transition-transform">
              <BarChart2 className="w-4 h-4" />
            </div>
            <span className="font-display font-semibold text-sm tracking-tight text-slate-200">
              Sneha <span className="text-brand-cyan">Dunna</span>
            </span>
          </div>

          {/* Socials quick navigation */}
          <div className="flex items-center space-x-4">
            <a 
              href="mailto:dunnasneha5@gmail.com" 
              className="p-2 text-slate-500 hover:text-brand-cyan hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
              title="Mail Sneha"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a 
              href="https://linkedin.com/in/snehadunna" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 text-slate-500 hover:text-brand-blue hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a 
              href="https://github.com/snehadunna" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 text-slate-500 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Horizontal dividing space */}
        <div className="mt-8 pt-8 border-t border-white/5 text-center text-xs text-slate-500 font-sans">
          <p className="tracking-wide">
            © 2026 Sneha Dunna | Data Analyst Portfolio | Built with Passion for Data
          </p>
        </div>
      </div>
    </footer>
  );
}
