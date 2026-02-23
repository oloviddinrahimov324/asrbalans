import React from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'framer-motion';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight, PhoneCall } from 'lucide-react';

export const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] flex items-center pt-32 overflow-hidden bg-slate-50">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="h-px w-12 bg-[#006064]"></div>
              <span className="text-sm font-bold text-[#006064] uppercase tracking-widest">Markaziy Osiyodagi zamonaviy klinika</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-slate-900 leading-tight mb-8">
              21-ASR BALANS
              <span className="block text-[#006064] mt-2">Klinikasi</span>
            </h1>
            
            <p className="text-xl text-slate-600 mb-10 leading-relaxed font-medium">
              Sizning salomatligingiz — bizning oliy maqsadimiz. Eng so'nggi texnologiyalar va tajribali mutaxassislar xizmatida.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <a
                href="#appointment"
                className="bg-[#006064] text-white px-10 py-5 rounded-lg font-bold text-lg shadow-xl hover:bg-[#004d40] hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
              >
                {t.hero.cta1}
                <ArrowRight size={20} />
              </a>
              <div className="flex items-center gap-4 px-6 text-slate-700">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                   <PhoneCall size={20} className="text-[#006064]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Call Center</p>
                  <p className="text-lg font-bold">1832</p>
                </div>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-8 pt-10 border-t border-slate-200">
              <div className="flex flex-col gap-2">
                <h4 className="text-3xl font-bold text-[#006064]">50+</h4>
                <p className="text-xs font-bold text-slate-400 uppercase">Malakali shifokorlar</p>
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="text-3xl font-bold text-[#006064]">10k+</h4>
                <p className="text-xs font-bold text-slate-400 uppercase">Sog'aygan bemorlar</p>
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="text-3xl font-bold text-[#006064]">24/7</h4>
                <p className="text-xs font-bold text-slate-400 uppercase">Tibbiy yordam</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-[60px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border-4 border-white">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1604515168052-28e052c04238"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/40 to-transparent"></div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background patterns like Akfa */}
      <div className="absolute top-0 right-0 -z-10 opacity-[0.03]">
        <svg width="800" height="800" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 0 L100 0 L100 100 Z" fill="#006064" />
        </svg>
      </div>
    </section>
  );
};