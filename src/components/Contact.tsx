import { useState } from 'react';
import { Mail, Linkedin, Github, MapPin, Phone, Copy, Check } from 'lucide-react';

export default function Contact() {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const contactOptions = [
    {
      id: 'email',
      icon: <Mail className="w-5 h-5" />,
      label: 'EMAIL COORDINATES',
      value: 'dunnasneha5@gmail.com',
      href: 'mailto:dunnasneha5@gmail.com',
      accent: 'border-brand-cyan/20 text-brand-cyan bg-brand-cyan/10',
    },
    {
      id: 'linkedin',
      icon: <Linkedin className="w-5 h-5" />,
      label: 'LINKEDIN PROFILE',
      value: 'linkedin.com/in/dunna-sneha-6198722a6',
      href: 'https://www.linkedin.com/in/dunna-sneha-6198722a6/',
      accent: 'border-brand-blue/20 text-brand-blue bg-brand-blue/10',
    },
    {
      id: 'github',
      icon: <Github className="w-5 h-5" />,
      label: 'GITHUB CODEBASE',
      value: 'github.com/dunnasneha',
      href: 'https://github.com/dunnasneha',
      accent: 'border-slate-700 text-slate-300 bg-slate-800/60',
    },
    {
      id: 'phone',
      icon: <Phone className="w-5 h-5" />,
      label: 'PHONE COORDINATES',
      value: '+91 7416975781',
      href: 'tel:+917416975781',
      accent: 'border-brand-cyan/20 text-brand-cyan bg-brand-cyan/10',
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-theme-dark to-theme-navy relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 select-text text-center">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12 max-w-2xl mx-auto select-text">
          <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase font-semibold">Initiate Engagement</span>
          <h2 className="text-3xl font-bold font-display text-white mb-2">Connect with Sneha</h2>
          <p className="text-slate-450 text-sm leading-relaxed text-slate-400">
            Interested in discussing internship opportunities, projects, or analytical positions? Feel free to reach out directly via any of the channels below.
          </p>
        </div>

        {/* Center Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto items-stretch">
          {contactOptions.map((opt) => (
            <div 
              key={opt.id}
              className="p-6 bg-slate-950/40 border border-white/5 hover:border-brand-cyan/10 rounded-2xl flex flex-col justify-between space-y-4 hover:scale-[1.02] transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center space-y-3">
                <div className={`p-3 rounded-xl shrink-0 ${opt.accent}`}>
                  {opt.icon}
                </div>
                <span className="text-[10px] text-slate-500 font-mono block tracking-wider uppercase">{opt.label}</span>
                <span className="text-slate-200 font-medium text-xs break-all max-w-full block">
                  {opt.value}
                </span>
              </div>

              <div className="flex items-center justify-center space-x-2 pt-3 border-t border-white/5">
                <a 
                  href={opt.href} 
                  target={opt.href.startsWith('http') ? '_blank' : '_self'} 
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-white/5 hover:border-brand-blue/30 text-slate-300 hover:text-white rounded text-[11px] font-medium transition-all"
                >
                  Visit Link
                </a>
                <button
                  onClick={() => handleCopy(opt.value, opt.id)}
                  className="p-1.5 bg-slate-900 text-slate-400 hover:text-white rounded border border-white/5 hover:border-slate-800 transition-all flex items-center justify-center cursor-pointer"
                  title="Copy to clipboard"
                >
                  {copiedText === opt.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Centered Office Location indicator */}
        <div className="mt-10 inline-flex items-center space-x-3.5 px-6 py-4 rounded-2xl bg-slate-950/40 border border-white/5 select-none text-left max-w-xs mx-auto">
          <div className="p-2.5 bg-slate-800 text-slate-400 rounded-lg shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-mono block">OFFICE LOCATION</span>
            <span className="text-slate-300 font-medium text-xs">Telangana, India (Open to Relocation)</span>
          </div>
        </div>

      </div>
    </section>
  );
}
