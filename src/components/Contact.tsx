
import React from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'motion/react';
import { MapPin, Phone, MessageCircle, Instagram, Facebook, Youtube, Send } from 'lucide-react';

import logo from 'figma:asset/e10471a37a23b4fa68cbb92be89bc33a5e7f3af1.png';

export const Contact = () => {
  const { t } = useLanguage();

  const socialLinks = [
    { icon: <Send size={20} />, url: 'https://t.me/asr21balansclinic', label: 'Telegram Channel', color: 'bg-[#0088cc]' },
    { icon: <MessageCircle size={20} />, url: 'https://t.me/asrbalansclinic', label: 'Telegram Direct', color: 'bg-[#229ED9]' },
    { icon: <Instagram size={20} />, url: 'https://www.instagram.com/21asrbalans_klinikasi?igsh=MXU3dnlqZzVpcjl2', label: 'Instagram', color: 'bg-linear-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888]' },
    { icon: <Facebook size={20} />, url: 'https://www.facebook.com/share/184RjReFeW/', label: 'Facebook', color: 'bg-[#1877F2]' },
    { icon: <Youtube size={20} />, url: 'https://youtube.com/@21asrbalansklinikasi?si=rG7AM_lAVgg0LF-p', label: 'YouTube', color: 'bg-[#FF0000]' },
  ];

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-[#006064] uppercase tracking-[0.2em] mb-4">{t.contact.title}</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-12 leading-tight">Biz bilan hamisha aloqada bo'ling</h3>
            
            <div className="grid md:grid-cols-2 gap-12 mb-16 max-w-3xl mx-auto">
              <div className="flex flex-col items-center text-center gap-4 p-8 rounded-[40px] bg-slate-50 border border-slate-100">
                <div className="w-16 h-16 rounded-2xl bg-[#006064]/5 flex items-center justify-center text-[#006064] shrink-0">
                  <MapPin size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-800 mb-2">Manzilimiz</h4>
                  <p className="text-slate-500 leading-relaxed mb-1 font-bold">{t.contact.address}</p>
                  <p className="text-[#40E0D0] font-bold">{t.contact.landmark}</p>
                </div>
              </div>

              <div className="flex flex-col items-center text-center gap-4 p-8 rounded-[40px] bg-slate-50 border border-slate-100">
                <div className="w-16 h-16 rounded-2xl bg-[#006064]/5 flex items-center justify-center text-[#006064] shrink-0">
                  <Phone size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-800 mb-2">Telefon raqami</h4>
                  <p className="text-3xl font-bold text-[#006064]">{t.contact.shortNum.split(': ')[1]}</p>
                  <p className="text-slate-400 text-sm uppercase tracking-widest font-bold">24/7 qisqa raqam</p>
                </div>
              </div>
            </div>

            <h4 className="text-lg font-bold text-slate-800 mb-8">{t.contact.socials}</h4>
            <div className="flex flex-wrap justify-center gap-6">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-14 h-14 ${social.color} text-white rounded-2xl flex items-center justify-center shadow-lg hover:-translate-y-2 transition-all duration-300`}
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-linear-to-r from-transparent via-[#40E0D0] to-transparent"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="mb-8">
              <img 
                src={logo} 
                alt="Asr Balans Clinic" 
                className="h-24 w-auto object-contain"
              />
            </div>
            <p className="text-slate-400 leading-relaxed mb-8 font-bold">
              Biz har bir bemorning ruhiy va jismoniy salomatligini uyg'unlashtirishni, ularga baxtli hayot qaytarishni maqsad qilganmiz.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-slate-500">Tezkor havolalar</h4>
            <ul className="space-y-4 text-slate-400 font-bold">
              <li><a href="#about" className="hover:text-[#40E0D0] transition-colors">Biz haqimizda</a></li>
              <li><a href="#services" className="hover:text-[#40E0D0] transition-colors">Xizmatlar</a></li>
              <li><a href="#specialists" className="hover:text-[#40E0D0] transition-colors">Mutaxassislar</a></li>
              <li><a href="#contact" className="hover:text-[#40E0D0] transition-colors">Aloqa</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-slate-500">Ish vaqti</h4>
            <ul className="space-y-4 text-slate-400 font-bold">
              <li className="flex justify-between">
                <span>Dushanba - Shanba</span>
                <span className="text-white">08:00 - 18:00</span>
              </li>
              <li className="flex justify-between">
                <span>Yakshanba</span>
                <span className="text-rose-400">Dam olish</span>
              </li>
              <li className="pt-4 border-t border-slate-800">
                <p className="text-xs text-slate-500 mb-1 uppercase font-bold tracking-widest">Favqulodda holatlar uchun</p>
                <p className="text-xl font-bold text-[#40E0D0]">1832</p>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-slate-500">Yangiliklar</h4>
            <p className="text-slate-400 text-sm mb-6 font-bold">Klinikamiz yangiliklari va chegirmalardan xabardor bo'lish uchun obuna bo'ling.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Emailingiz" 
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl py-4 pl-6 pr-12 focus:outline-none focus:ring-1 focus:ring-[#40E0D0] font-bold"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#006064] rounded-xl flex items-center justify-center hover:bg-[#40E0D0] transition-colors cursor-pointer">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm font-bold">
          <p>{t.footer.rights}</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Maxfiylik siyosati</a>
            <a href="#" className="hover:text-white transition-colors">Foydalanish shartlari</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
