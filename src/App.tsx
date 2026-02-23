
import React from 'react';
import { LanguageProvider } from './components/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About, WhyUs } from './components/About';
import { Services } from './components/Services';
import { AppointmentForm } from './components/AppointmentForm';
import { Contact, Footer } from './components/Contact';
import { Toaster } from 'sonner@2.0.3';

const App = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white font-sans selection:bg-[#006064]/20 selection:text-[#006064]">
        <Toaster position="top-center" />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <WhyUs />
          <AppointmentForm />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default App;
