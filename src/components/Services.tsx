
import React from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'motion/react';
import { 
  Brain, 
  MessageSquare, 
  User, 
  Activity, 
  Droplets, 
  Accessibility, 
  Baby, 
  Accessibility as AccessibilityIcon,
  ChevronRight
} from 'lucide-react';

export const Services = () => {
  const { t } = useLanguage();

  const services = [
    { id: 'psychiatrist', icon: <Brain size={28} /> },
    { id: 'psychotherapist', icon: <MessageSquare size={28} /> },
    { id: 'psychologist', icon: <User size={28} /> },
    { id: 'neuropathologist', icon: <Activity size={28} /> },
    { id: 'narcologist', icon: <Droplets size={28} /> },
    { id: 'physiotherapist', icon: <Accessibility size={28} /> },
    { id: 'child_massage', icon: <Baby size={28} /> },
    { id: 'adult_massage', icon: <AccessibilityIcon size={28} /> },
  ];

  return (
    <section id="services" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block bg-[#006064]/10 text-[#006064] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            Yo'nalishlar
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Tibbiy Xizmatlarimiz</h2>
          <p className="text-slate-500 font-medium text-lg leading-relaxed">
            Bizning markazimizda har bir bemorga xalqaro standartlar asosida yuqori sifatli tibbiy yordam ko'rsatiladi.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="group bg-white p-8 rounded-2xl hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col h-full relative"
            >
              <div className="w-14 h-14 rounded-xl bg-slate-50 text-[#006064] flex items-center justify-center mb-6 group-hover:bg-[#006064] group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>
              
              <h4 className="text-xl font-bold text-slate-800 mb-3 leading-tight group-hover:text-[#006064] transition-colors">
                {t.services.items[service.id as keyof typeof t.services.items]}
              </h4>
              
              <p className="text-slate-500 text-sm mb-8 flex-grow leading-relaxed font-medium">
                {(t.services.items as any)[`${service.id}_desc`]}
              </p>
              
              <button className="flex items-center justify-between w-full group/btn cursor-pointer">
                <span className="text-sm font-bold text-[#006064]">{t.services.more}</span>
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover/btn:bg-[#006064] group-hover/btn:text-white transition-all">
                  <ChevronRight size={16} />
                </div>
              </button>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="bg-white border-2 border-[#006064] text-[#006064] px-10 py-4 rounded-lg font-bold hover:bg-[#006064] hover:text-white transition-all transform hover:scale-105">
            Barcha xizmatlarni ko'rish
          </button>
        </div>
      </div>
    </section>
  );
};
