import React from 'react';
import Navbar from './layouts/Navbar';
import Footer from './layouts/Footer';
import Seo from './components/Seo';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import DesignUpload from './sections/DesignUpload';
import Gallery from './sections/Gallery';
import Classes from './sections/Classes';
import WhyChooseUs from './sections/WhyChooseUs';
import Process from './sections/Process';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';
import { FaWhatsapp } from 'react-icons/fa';

function App() {
  return (
    <>
      <Seo />
      <Navbar />
      <main className="bg-brand-cream min-h-screen">
        <Hero />
        <About />
        <Services />
        <DesignUpload />
        <Gallery />
        <Classes />
        <WhyChooseUs />
        <Process />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />

      {/* Floating WhatsApp CTA */}
      <a
        href="https://wa.me/918830573572?text=Hello%20Rubi%20Stitching%20Centre%21%20I%20would%20like%20to%20consult%20about%20a%20design%20stitching."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-3.5 sm:p-4 rounded-full shadow-2xl hover:bg-[#128C7E] transition-all duration-300 hover:scale-110 flex items-center justify-center group"
        aria-label="Chat with designer on WhatsApp"
      >
        <FaWhatsapp className="h-6 w-6 sm:h-7 sm:w-7" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-[200px] group-hover:ml-2 transition-all duration-300 ease-out font-sans text-[0.65rem] tracking-widest uppercase font-bold whitespace-nowrap">
          Chat With Us
        </span>
      </a>
    </>
  );
}

export default App;
