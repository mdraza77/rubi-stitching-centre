import React from 'react';
import { motion } from 'framer-motion';
import { 
  PhoneCall, 
  MessageSquare, 
  Ruler, 
  Scissors, 
  CheckSquare, 
  Gift 
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { processSteps } from '../data/mockData';

const iconMap = {
  PhoneCall: PhoneCall,
  Comments: MessageSquare,
  Ruler: Ruler,
  Scissors: Scissors,
  CheckSquare: CheckSquare,
  Gift: Gift
};

const Process = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <section id="process" className="py-20 md:py-28 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          tag="Customer Journey"
          title="How It Works"
          subtitle="Our seamless client tailoring experience guarantees custom fitting precision and boutique satisfaction at every phase."
        />

        {/* Process Timeline Flex/Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 items-start mt-8"
        >
          {/* Horizontal Line Connector (Only visible on large screens) */}
          <div className="hidden lg:block absolute top-[44px] left-[8%] right-[8%] h-[1px] bg-gradient-to-r from-brand-gold/10 via-brand-gold/60 to-brand-gold/10 z-0"></div>

          {processSteps.map((step, idx) => {
            const IconComponent = iconMap[step.icon] || Scissors;
            return (
              <motion.div
                key={step.step}
                variants={itemVariants}
                className="flex flex-col items-center text-center relative z-10 group"
              >
                {/* Step Indicator / Icon Circle */}
                <div className="w-20 h-20 border border-brand-gold bg-brand-cream text-brand-maroon flex items-center justify-center relative group-hover:bg-brand-maroon group-hover:text-brand-cream group-hover:border-brand-maroon transition-all duration-500 shadow-md mb-6">
                  {/* Step Number Badge */}
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-brand-gold text-brand-charcoal text-[0.65rem] font-bold flex items-center justify-center font-sans">
                    0{step.step}
                  </span>
                  
                  <IconComponent className="h-6 w-6" />
                </div>

                <h3 className="font-serif text-base text-brand-charcoal font-semibold tracking-wide mb-2 group-hover:text-brand-maroon transition-colors duration-300">
                  {step.title}
                </h3>
                
                <p className="font-sans text-xs font-light text-brand-charcoal/70 leading-relaxed max-w-[160px] mx-auto">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
