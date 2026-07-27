import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Sparkles, Shirt, Ruler } from 'lucide-react';
import Button from '../components/Button';

const Hero = () => {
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const floatAnimation = (delay) => ({
    animate: {
      y: [0, -15, 0],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        repeatType: 'reverse',
        ease: 'easeInOut',
        delay: delay
      }
    }
  });

  return (
    <section 
      id="home" 
      className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center bg-brand-cream overflow-hidden pt-20"
    >
      {/* Premium Luxury Background Gradients */}
      <div className="absolute inset-0 bg-radial-gradient from-brand-cream-dark via-brand-cream to-brand-cream z-0 opacity-80"></div>
      
      {/* Decorative luxury abstract circles */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full border border-brand-gold/15 pointer-events-none"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full border border-brand-gold/15 pointer-events-none"></div>
      <div className="absolute top-[30%] left-[10%] w-[500px] h-[500px] bg-brand-maroon/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-brand-gold/5 rounded-full filter blur-3xl pointer-events-none"></div>

      {/* Floating Sewing Icons (Decorative) */}
      <motion.div 
        variants={floatAnimation(0)}
        animate="animate"
        className="absolute top-[25%] left-[8%] md:left-[15%] text-brand-gold/25 pointer-events-none"
      >
        <Scissors className="h-10 w-10 md:h-14 md:w-14" />
      </motion.div>
      
      <motion.div 
        variants={floatAnimation(1.5)}
        animate="animate"
        className="absolute bottom-[25%] left-[10%] md:left-[18%] text-brand-maroon/15 pointer-events-none"
      >
        <Ruler className="h-10 w-10 md:h-12 md:w-12 -rotate-45" />
      </motion.div>

      <motion.div 
        variants={floatAnimation(0.8)}
        animate="animate"
        className="absolute top-[30%] right-[8%] md:right-[15%] text-brand-maroon/15 pointer-events-none"
      >
        <Shirt className="h-10 w-10 md:h-12 md:w-12" />
      </motion.div>

      <motion.div 
        variants={floatAnimation(2.2)}
        animate="animate"
        className="absolute bottom-[30%] right-[10%] md:right-[18%] text-brand-gold/25 pointer-events-none"
      >
        <Sparkles className="h-10 w-10 md:h-14 md:w-14" />
      </motion.div>

      {/* Hero Content */}
      <div className="max-w-5xl mx-auto px-4 text-center z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Subtle gold badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 border border-brand-gold/30 px-4 py-1.5 rounded-full mb-6 bg-brand-cream-dark/50"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-gold" />
            <span className="font-sans text-[0.65rem] tracking-[0.2em] font-bold uppercase text-brand-gold">
              Exquisite Handcrafted Fashion Boutique
            </span>
          </motion.div>

          {/* Luxury Main Heading */}
          <motion.h1 
            variants={itemVariants}
            className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-normal text-brand-charcoal tracking-wide leading-[1.1] mb-6 max-w-4xl"
          >
            Elevating Elegance <br />
            <span className="italic font-light text-brand-maroon text-3xl sm:text-4xl md:text-6xl lg:text-7xl block mt-2">
              Tailored to Perfection
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            variants={itemVariants}
            className="font-sans text-sm sm:text-base md:text-lg text-brand-charcoal/70 font-light max-w-2xl leading-relaxed mb-10"
          >
            Experience premium custom stitching, bridal outfits, elegant abayas, and expert cutting & stitching academy classes designed to craft your fashion aspirations.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Button 
              variant="solid" 
              onClick={() => scrollSection('#design-upload')}
              className="w-full sm:w-auto group"
            >
              Book Your Dress
            </Button>
            <Button 
              variant="goldOutline" 
              onClick={() => scrollSection('#classes')}
              className="w-full sm:w-auto"
            >
              Join Stitching Classes
            </Button>
          </motion.div>

          {/* Decorative scroll guide */}
          <motion.div 
            variants={itemVariants}
            className="mt-20 flex flex-col items-center gap-2 pointer-events-none opacity-60"
          >
            <span className="font-sans text-[0.6rem] tracking-[0.25em] uppercase font-bold text-brand-charcoal/50">
              Scroll to explore
            </span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold to-transparent"></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
