import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  CircleDollarSign, 
  UserCheck, 
  Paintbrush, 
  Clock, 
  Award 
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { whyChooseUs } from '../data/mockData';

const iconMap = {
  Sparkles: Sparkles,
  CircleDollarSign: CircleDollarSign,
  UserCheck: UserCheck,
  Paintbrush: Paintbrush,
  Clock: Clock,
  Award: Award
};

const WhyChooseUs = () => {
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
    <section id="why-choose-us" className="py-20 md:py-28 bg-brand-cream-dark/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          tag="Boutique Excellence"
          title="Why Choose Rubi Stitching Centre"
          subtitle="We treat stitching not just as tailoring, but as an art form. Our commitment to quality is evident in every seam."
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {whyChooseUs.map((item) => {
            const IconComponent = iconMap[item.icon] || Sparkles;
            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="bg-brand-cream border border-brand-gold/10 p-8 flex flex-col gap-5 hover:bg-brand-cream/80 hover:border-brand-gold/30 hover:shadow-lg transition-all duration-500 rounded-none relative group"
              >
                {/* Visual Accent Corner */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-brand-gold/40 group-hover:border-brand-gold transition-colors duration-500"></div>
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-brand-gold/40 group-hover:border-brand-gold transition-colors duration-500"></div>

                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-full bg-brand-maroon/5 flex items-center justify-center text-brand-gold">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <span className="font-serif italic text-brand-gold/25 text-3xl font-bold group-hover:text-brand-gold/40 transition-colors duration-500">
                    0{whyChooseUs.findIndex(x => x.id === item.id) + 1}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-lg text-brand-charcoal font-semibold tracking-wide">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm font-light text-brand-charcoal/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
