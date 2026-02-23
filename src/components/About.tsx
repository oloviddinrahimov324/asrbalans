import React from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'motion/react';
import { CheckCircle2, Heart, Shield, Users, Zap, Calendar } from 'lucide-react';

export const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-[50px] overflow-hidden shadow-2xl border-8 border-slate-50">
              <img 
                src="https://images.unsplash.com/photo-1589439200770-d7614e575538" 
                alt="Person standing on hill at sunrise" 
                className="w-full h-[600px] object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:pl-10"
          >
            <div className="inline-block bg-[#E0F2F1] text-[#006064] px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-widest mb-6">
              {t.about.title}
            </div>
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
              Sog'liqni saqlashning <br /> <span className="text-[#006064]">yangi standartlari</span>
            </h3>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
              Bizning klinika nafaqat davolash markazi, balki eng ilg'or texnologiyalar va insoniy g'amxo'rlik birlashgan maskandir. Biz har bir bemorga xalqaro protokollar asosida yordam ko'rsatamiz.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-[#006064] shrink-0 border border-slate-100">
                  <Shield size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Xavfsizlik</h4>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">Har bir muolaja yuqori sterillik va xavfsizlik ostida.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-[#006064] shrink-0 border border-slate-100">
                  <Heart size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">G'amxo'rlik</h4>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">Bemorlarimiz biz uchun oilamiz a'zosidek qadrlidir.</p>
                </div>
              </div>
            </div>

            <a
              href="#appointment"
              className="inline-flex items-center gap-2 text-[#006064] font-bold border-b-2 border-[#006064] pb-1 hover:gap-4 transition-all"
            >
              Ko'proq ma'lumot olish
              <Zap size={18} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const WhyUs = () => {
  const { t } = useLanguage();
  
  const icons = [
    <Users className="w-8 h-8" />,
    <Zap className="w-8 h-8" />,
    <Shield className="w-8 h-8" />,
    <Heart className="w-8 h-8" />,
    <CheckCircle2 className="w-8 h-8" />,
    <Calendar className="w-8 h-8" />
  ];

  return (
    <section className="py-24 bg-[#006064]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-[#40E0D0] uppercase tracking-[0.3em] mb-4">{t.why.title}</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-white leading-tight">Nega bemorlar bizga ishonishadi?</h3>
          </div>
          <div className="h-px bg-white/20 grow mx-10 hidden lg:block mb-6"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.why.items.map((item: string, i: number) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-md p-10 rounded-[40px] border border-white/10 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-white text-[#006064] flex items-center justify-center mb-8 shadow-xl transition-transform group-hover:scale-110">
                {icons[i]}
              </div>
              <h4 className="text-2xl font-bold text-white mb-4 leading-tight">{item}</h4>
              <p className="text-white/60 font-medium text-sm leading-relaxed">
                {t.why.descriptions[i]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};