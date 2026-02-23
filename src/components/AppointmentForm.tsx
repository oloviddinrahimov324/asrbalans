
import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { motion } from 'motion/react';
import { toast } from 'sonner@2.0.3';
import { Send, Phone, User, MessageCircle } from 'lucide-react';

export const AppointmentForm = () => {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'psychiatrist',
    comment: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // 1. TOKEN VA CHAT_ID NI TO'G'RI KIRITGANINGIZGA ISHONCH HOSIL QILING
    // Diqqat: Tokenni kiritayotganda 'bot' so'zini qo'shmang, faqat BotFather bergan raqamli tokenni qo'ying.
    const BOT_TOKEN = 'YOUR_BOT_TOKEN_HERE'; 
    const CHAT_ID = 'YOUR_CHAT_ID_HERE';

    const message = `
<b>🔔 YANGI MUROJAAT</b>
--------------------------
<b>👤 Ism:</b> ${formData.name}
<b>📞 Telefon:</b> ${formData.phone}
<b>🏥 Xizmat:</b> ${(t.services.items as any)[formData.service]}
<b>💬 Izoh:</b> ${formData.comment || 'Yo\'q'}
    `;

    try {
      // Token kiritilganligini tekshirish
      if (!BOT_TOKEN || BOT_TOKEN === 'YOUR_BOT_TOKEN_HERE') {
        throw new Error("Iltimos, AppointmentForm.tsx faylida Telegram Bot Tokeningizni kiriting!");
      }

      const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: 'HTML'
        })
      });

      const data = await response.json();

      if (!response.ok) {
        // Agar Telegram 404 bersa, demak BOT_TOKEN noto'g'ri
        if (data.error_code === 404) {
          throw new Error("Telegram Bot topilmadi (404). Tokeningizni tekshiring!");
        }
        throw new Error(data.description || "Telegram'ga yuborishda xatolik");
      }

      toast.success(t.appointment.success, {
        style: { background: '#006064', color: '#fff', borderRadius: '20px' }
      });
      
      setFormData({ name: '', phone: '', service: 'psychiatrist', comment: '' });
      (e.target as HTMLFormElement).reset();

    } catch (error: any) {
      console.error('Xatolik tafsiloti:', error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="appointment" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#006064]/5 -z-10"></div>
      
      <div className="container mx-auto px-4 md:px-8">
        <div className="bg-white rounded-[60px] shadow-2xl border border-white/50 overflow-hidden flex flex-col lg:flex-row max-w-6xl mx-auto">
          
          {/* Chap taraf - Ma'lumotlar */}
          <div className="lg:w-[40%] bg-linear-to-br from-[#006064] to-[#40E0D0] p-12 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-4xl font-bold mb-6 leading-tight">{t.appointment.title}</h2>
              <p className="text-white/80 text-lg mb-12 font-bold">
                Sizning muammoingizga professional va maxfiy yondashamiz. Hoziroq ro'yxatdan o'ting.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-white/60 uppercase font-bold tracking-widest">Call Center</p>
                    <p className="text-2xl font-bold">1832</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-white/60 uppercase font-bold tracking-widest">Telegram</p>
                    <p className="text-2xl font-bold">@asrbalansclinic</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20">
              <p className="text-sm font-bold">
                "Asr Balans — sog'lom kelajak poydevori."
              </p>
            </div>
          </div>

          {/* O'ng taraf - Forma */}
          <div className="lg:w-[60%] p-12 lg:p-20">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-wider ml-1">{t.appointment.name}</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                    <input
                      name="name"
                      required
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#40E0D0] transition-all font-bold"
                      placeholder="Ism sharifingiz"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-wider ml-1">{t.appointment.phone}</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
                    <input
                      name="phone"
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#40E0D0] transition-all font-bold"
                      placeholder="+998"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 uppercase tracking-wider ml-1">{t.appointment.service}</label>
                <select 
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#40E0D0] transition-all appearance-none cursor-pointer font-bold"
                >
                  {Object.keys(t.services.items).filter(k => !k.includes('_desc')).map(key => (
                    <option key={key} value={key}>{(t.services.items as any)[key]}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 uppercase tracking-wider ml-1">{t.appointment.comment}</label>
                <textarea
                  name="comment"
                  value={formData.comment}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#40E0D0] transition-all resize-none font-bold"
                  placeholder="Xohishlaringiz yoki shikoyatlaringiz..."
                ></textarea>
              </div>

              <button
                disabled={loading}
                className="w-full bg-linear-to-r from-[#006064] to-[#40E0D0] text-white py-5 rounded-2xl font-bold text-xl shadow-xl hover:shadow-[#40E0D0]/30 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer"
              >
                {loading ? 'Yuborilmoqda...' : (
                  <>
                    {t.appointment.submit}
                    <Send size={24} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
