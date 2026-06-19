import { useState, useEffect } from 'react';
import { Menu, X, BarChart2, FileText } from 'lucide-react';

interface NavbarProps {
  onViewResume: () => void;
}

export default function Navbar({ onViewResume }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Resume Sheet', id: 'resume' },
    { label: 'Reflections', id: 'reflections' },
    { label: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const offsets = navItems.map((item) => {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          return { id: item.id, offset: Math.abs(rect.top) };
        }
        return { id: item.id, offset: Infinity };
      });

      const heroEl = document.getElementById('hero');
      const heroOffset = heroEl ? Math.abs(heroEl.getBoundingClientRect().top) : 0;

      let current = 'hero';
      let minOffset = heroOffset;

      offsets.forEach((o) => {
        if (o.offset < minOffset) {
          minOffset = o.offset;
          current = o.id;
        }
      });

      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 80) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/5 py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="p-1.5 bg-gradient-to-br from-brand-blue to-brand-cyan rounded-lg text-theme-dark transition-transform group-hover:rotate-6">
              <BarChart2 className="w-4 h-4 text-slate-950" />
            </div>
            <span className="font-display font-bold text-base sm:text-lg text-white">
              Sneha <span className="text-brand-cyan">Dunna</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`px-3 py-1.5 rounded-md font-sans text-xs font-semibold tracking-wide transition-colors relative cursor-pointer ${
                  activeSection === item.id
                    ? 'text-brand-cyan'
                    : 'text-slate-450 text-slate-450 text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-brand-cyan rounded-full" />
                )}
              </button>
            ))}

            <button
              onClick={onViewResume}
              className="ml-3 px-3.5 py-1.5 bg-brand-blue hover:bg-brand-blue/85 text-slate-950 rounded-lg font-sans text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>Resume Sheet</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={onViewResume}
              className="p-1.5 bg-brand-blue/10 text-brand-cyan border border-brand-blue/20 rounded-md cursor-pointer"
              title="View Resume Sheet"
            >
              <FileText className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-400 hover:text-white p-1.5 cursor-pointer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile context dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-white/5 animate-in fade-in slide-in-from-top duration-200">
          <div className="px-3 pt-2 pb-5 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`block w-full text-left px-4 py-2.5 rounded-lg text-xs font-medium cursor-pointer ${
                  activeSection === item.id
                    ? 'bg-brand-blue/10 text-brand-cyan'
                    : 'text-slate-450 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
