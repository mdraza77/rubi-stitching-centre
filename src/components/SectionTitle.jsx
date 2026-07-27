import React from 'react';
import { motion } from 'framer-motion';

const SectionTitle = ({ 
  tag, 
  title, 
  subtitle, 
  align = 'center',
  light = false 
}) => {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  const lineVariants = {
    hidden: { width: 0 },
    visible: { 
      width: 80,
      transition: { delay: 0.3, duration: 0.8, ease: 'easeOut' }
    }
  };

  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      className={`mb-12 md:mb-16 flex flex-col ${align === 'center' ? 'items-center text-center' : 'items-start text-left'} w-full`}
    >
      {tag && (
        <span className="font-sans tracking-[0.25em] text-xs font-semibold uppercase text-brand-gold mb-3 block">
          {tag}
        </span>
      )}
      
      <h2 className={`font-serif text-3xl md:text-4xl lg:text-5xl font-normal leading-tight tracking-wide ${light ? 'text-brand-cream' : 'text-brand-charcoal'}`}>
        {title}
      </h2>

      {/* Decorative Line */}
      <div className="flex items-center gap-2 mt-4 mb-5">
        <div className="h-[1px] w-8 bg-brand-gold/40"></div>
        <motion.div 
          variants={lineVariants}
          className="h-[1px] bg-brand-gold"
        ></motion.div>
        <div className="h-1.5 w-1.5 rounded-full bg-brand-gold rotate-45"></div>
        <div className="h-[1px] w-8 bg-brand-gold/40"></div>
      </div>

      {subtitle && (
        <p className={`max-w-2xl text-sm md:text-base font-light leading-relaxed font-sans ${light ? 'text-brand-cream/70' : 'text-brand-charcoal/70'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionTitle;
