import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import boutiqueImg from '../assets/hero.png'; // Will use a fallback/generated boutique asset

const StatCounter = ({ endValue, duration = 2000, suffix = "+" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(endValue, 10);
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 10);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (duration / incrementTime));
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, endValue, duration]);

  return (
    <span ref={ref} className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-brand-maroon">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="about" className="py-20 md:py-28 bg-brand-cream-dark/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          tag="Our Heritage"
          title="Crafting Luxury Silhouettes"
          subtitle="Rubi Stitching Centre represents the perfect blend of traditional Indian craftsmanship and contemporary fashion dynamics."
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Left: Decorative Boutique Image Frame */}
          <motion.div 
            variants={imageVariants}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative p-3 border border-brand-gold/30 bg-brand-cream max-w-sm sm:max-w-md w-full shadow-2xl">
              {/* Gold corners */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-brand-gold -mt-1 -ml-1"></div>
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-brand-gold -mt-1 -mr-1"></div>
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-brand-gold -mb-1 -ml-1"></div>
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-brand-gold -mb-1 -mr-1"></div>
              
              <div className="overflow-hidden bg-brand-charcoal h-[400px] flex items-center justify-center">
                {/* Embedded placeholder structure or loaded boutique graphic */}
                <div className="text-center p-6 flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full border border-brand-gold flex items-center justify-center text-brand-gold text-2xl font-serif">R</div>
                  <span className="font-serif italic text-brand-cream/80 text-lg">Rubi Boutique, Islampur</span>
                  <p className="text-xs font-light text-brand-cream/50 max-w-[240px]">Where fabric meets custom tailor artistry and every outfit tells a unique design story.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Company Story, Mission, Vision, and Stats */}
          <motion.div 
            variants={textVariants}
            className="lg:col-span-7 flex flex-col justify-center text-brand-charcoal"
          >
            <h3 className="font-serif text-2xl font-normal text-brand-maroon mb-4">
              Our Story
            </h3>
            <p className="font-sans text-sm md:text-base font-light leading-relaxed text-brand-charcoal/80 mb-6">
              Founded over a decade ago under the artistic direction of our master tailors, Rubi Stitching Centre has grown from a humble local tailoring unit to a premium fashion sanctuary. We serve clients who demand premium quality stitching, precise measurements, and designer outfits that flatter their unique build.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="p-5 bg-brand-cream border border-brand-gold/10 shadow-sm">
                <h4 className="font-serif text-base text-brand-gold uppercase tracking-wider mb-2 font-medium">
                  Our Mission
                </h4>
                <p className="font-sans text-xs md:text-sm font-light text-brand-charcoal/70 leading-relaxed">
                  To provide absolute perfection in sizing and customized details, turning custom apparel inspirations into reality at affordable prices.
                </p>
              </div>

              <div className="p-5 bg-brand-cream border border-brand-gold/10 shadow-sm">
                <h4 className="font-serif text-base text-brand-gold uppercase tracking-wider mb-2 font-medium">
                  Our Vision
                </h4>
                <p className="font-sans text-xs md:text-sm font-light text-brand-charcoal/70 leading-relaxed">
                  To empower sewing enthusiasts with master tailoring training, nurturing the next generation of designers in West Bengal.
                </p>
              </div>
            </div>

            {/* Statistics Row with Counters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-brand-gold/15 pt-8 text-center sm:text-left">
              <div className="flex flex-col">
                <StatCounter endValue="10" suffix="+" />
                <span className="font-sans text-[0.65rem] tracking-widest uppercase font-bold text-brand-charcoal/50 mt-1">
                  Years Exp
                </span>
              </div>
              <div className="flex flex-col">
                <StatCounter endValue="5000" suffix="+" />
                <span className="font-sans text-[0.65rem] tracking-widest uppercase font-bold text-brand-charcoal/50 mt-1">
                  Garments Sewn
                </span>
              </div>
              <div className="flex flex-col">
                <StatCounter endValue="3000" suffix="+" />
                <span className="font-sans text-[0.65rem] tracking-widest uppercase font-bold text-brand-charcoal/50 mt-1">
                  Happy Clients
                </span>
              </div>
              <div className="flex flex-col">
                <StatCounter endValue="250" suffix="+" />
                <span className="font-sans text-[0.65rem] tracking-widest uppercase font-bold text-brand-charcoal/50 mt-1">
                  Students Trained
                </span>
              </div>
            </div>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
