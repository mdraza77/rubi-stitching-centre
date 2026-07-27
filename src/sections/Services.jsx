import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scissors, 
  Sparkles, 
  Flame, 
  Shirt, 
  Layers, 
  Ruler, 
  GraduationCap, 
  ChevronRight, 
  X 
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { services } from '../data/mockData';
import Button from '../components/Button';

const iconMap = {
  Scissors: Scissors,
  Sparkles: Sparkles,
  Flame: Flame,
  Shirt: Shirt,
  Layers: Layers,
  Ruler: Ruler,
  GraduationCap: GraduationCap
};

const Services = () => {
  const [activeService, setActiveService] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  const scrollSection = (selector) => {
    const element = document.querySelector(selector);
    if (element) {
      const navHeight = 80;
      const targetPos = element.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({
        top: targetPos,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          tag="Boutique Offerings"
          title="Tailoring Services Redefined"
          subtitle="Explore our expert bespoke design and alterations services crafted with premium detail and perfect fitting guarantees."
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => {
            const IconComponent = iconMap[service.icon] || Scissors;
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative bg-brand-cream-dark/20 p-8 border border-brand-gold/10 hover:border-brand-gold/40 transition-all duration-300 flex flex-col justify-between h-full shadow-sm hover:shadow-xl"
              >
                {/* Gold corner hover lines */}
                <div className="absolute top-0 right-0 w-0 h-[1px] bg-brand-gold group-hover:w-full transition-all duration-500"></div>
                <div className="absolute top-0 right-0 w-[1px] h-0 bg-brand-gold group-hover:h-full transition-all duration-500"></div>
                
                <div>
                  {/* Service Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-none border border-brand-gold/30 flex items-center justify-center text-brand-maroon bg-brand-cream group-hover:bg-brand-maroon group-hover:text-brand-cream transition-colors duration-500">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    {service.badge && (
                      <span className="font-sans text-[0.6rem] tracking-wider uppercase font-bold text-brand-gold border border-brand-gold/25 px-2.5 py-0.5 rounded-none">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-xl text-brand-charcoal font-medium mb-3 group-hover:text-brand-maroon transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="font-sans text-xs sm:text-sm font-light text-brand-charcoal/70 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="mt-auto">
                  <button 
                    onClick={() => setActiveService(service)}
                    className="inline-flex items-center text-brand-gold hover:text-brand-maroon font-sans tracking-widest text-[0.7rem] uppercase font-bold transition-colors duration-300"
                  >
                    Read Details
                    <ChevronRight className="ml-1 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Service Details Modal */}
      <AnimatePresence>
        {activeService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveService(null)}
              className="absolute inset-0 bg-brand-charcoal/60 backdrop-blur-sm"
            ></motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-brand-cream border border-brand-gold/30 p-8 md:p-10 max-w-lg w-full z-10 shadow-2xl text-brand-charcoal max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button 
                onClick={() => setActiveService(null)}
                className="absolute top-4 right-4 p-2 text-brand-charcoal/60 hover:text-brand-maroon transition-colors"
                aria-label="Close details"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 border border-brand-gold/30 flex items-center justify-center text-brand-maroon">
                  {React.createElement(iconMap[activeService.icon] || Scissors, { className: "h-6 w-6" })}
                </div>
                <div>
                  <span className="font-sans text-[0.65rem] tracking-widest uppercase font-bold text-brand-gold">Boutique Service</span>
                  <h3 className="font-serif text-2xl font-normal text-brand-charcoal">{activeService.title}</h3>
                </div>
              </div>

              <div className="border-t border-brand-gold/15 pt-5 flex flex-col gap-4">
                <p className="font-sans text-sm leading-relaxed text-brand-charcoal/80">
                  {activeService.details}
                </p>
                <p className="font-sans text-xs text-brand-charcoal/60 bg-brand-cream-dark/40 p-4 border-l-2 border-brand-gold">
                  <strong>Estimated completion:</strong> {activeService.id === 'bridal-wear' || activeService.id === 'gowns-party' ? '2-4 weeks' : '7-10 days'}. trials are scheduled prior to handoff.
                </p>
              </div>

              <div className="mt-8 flex gap-3">
                <Button 
                  variant="solid" 
                  className="w-full"
                  onClick={() => {
                    setActiveService(null);
                    scrollSection('#design-upload');
                  }}
                >
                  Stitch This Style
                </Button>
                <Button 
                  variant="goldOutline" 
                  className="w-full"
                  onClick={() => {
                    setActiveService(null);
                    const text = encodeURIComponent(`Hello, I am interested in your "${activeService.title}" service. Can you share more details?`);
                    window.open(`https://wa.me/918830573572?text=${text}`, '_blank');
                  }}
                >
                  WhatsApp Inquiry
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Services;
