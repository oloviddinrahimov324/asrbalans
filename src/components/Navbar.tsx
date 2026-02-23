
import React, { useState, useEffect } from 'react';
import { useLanguage } from './LanguageContext';
import { Menu, X, Search, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import logo from 'figma:asset/e10471a37a23b4fa68cbb92be89bc33a5e7f3af1.png';

export const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.about, href: '#about' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.contact, href: '#contact' },
  ];

  const languages = [
    { code: 'uz', label: 'O\'zbekcha' },
    { code: 'ru', label: 'Русский' },
    { code: 'en', label: 'English' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top bar like Akfa Medline */}
      <div className={`hidden lg:block py-2 border-b border-slate-100 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md' : 'bg-slate-50'}`}>
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center text-sm font-medium text-slate-500">
          <div className="flex items-center gap-6">
            <a href="tel:1832" className="flex items-center gap-2 hover:text-[#006064] transition-colors">
              <PhoneCall size={14} />
              <span>1832</span>
            </a>
            <span className="text-slate-300">|</span>
            <span>Navoiyshox ko‘chasi 62-uy, Urgut</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex gap-4">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code as any)}
                  className={`hover:text-[#006064] transition-colors cursor-pointer ${language === lang.code ? 'text-[#006064] font-bold' : ''}`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 bg-slate-200/50 px-3 py-1 rounded-full">
              <Search size={14} />
              <input type="text" placeholder="Qidiruv..." className="bg-transparent border-none focus:outline-none w-32 text-xs" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className={`transition-all duration-300 ${scrolled ? 'bg-white shadow-xl py-2' : 'bg-white py-4'}`}>
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          <a href="/" className="flex items-center gap-2 shrink-0">
            <img 
              src={logo} 
              alt="Asr Balans Clinic" 
              className="h-10 md:h-14 w-auto object-contain"
            />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-800 hover:text-[#006064] font-bold tracking-wide transition-colors relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#006064] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#appointment"
              className="bg-[#006064] text-white px-8 py-3 rounded-lg font-bold shadow-lg hover:bg-[#004d40] transition-all transform hover:scale-[1.02]"
            >
              {t.nav.appointment}
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="lg:hidden text-slate-800" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="lg:hidden bg-white border-t border-slate-100 absolute w-full left-0 top-full shadow-2xl"
            >
              <div className="container mx-auto px-4 py-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-xl font-bold text-slate-800 border-b border-slate-50 pb-4"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <div className="flex flex-col gap-4 py-4">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tilni tanlang</p>
                  <div className="flex gap-4">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code as any);
                          setIsOpen(false);
                        }}
                        className={`px-4 py-2 rounded-lg text-sm font-bold ${language === lang.code ? 'bg-[#006064] text-white' : 'bg-slate-100 text-slate-600'}`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                </div>
                <a
                  href="#appointment"
                  className="w-full bg-[#006064] text-white text-center py-4 rounded-xl font-bold shadow-lg"
                  onClick={() => setIsOpen(false)}
                >
                  {t.nav.appointment}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};
