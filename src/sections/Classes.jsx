import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Clock, Award, Star, Scissors, Heart, ArrowRight, CheckCircle2 } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { classes } from '../data/mockData';
import Button from '../components/Button';

const iconMap = {
  Heart: Heart,
  Scissors: Scissors,
  Award: Award
};

const syllabusSteps = [
  {
    phase: 'Phase 1: Stitching Fundamentals',
    title: 'Machine Basics & Operations',
    desc: 'Master the setup, bobbin winding, cleaning, straight lines, corners, and hem types.'
  },
  {
    phase: 'Phase 2: Pattern Drafting',
    title: 'Precision Sizing & Drawing',
    desc: 'Learn body structural math, drafting neckline papers, and template-based fabric cutting.'
  },
  {
    phase: 'Phase 3: Basic Garments',
    title: 'Ethnic Suits & Kurtis',
    desc: 'Execute real projects like daily wear Kurtis, pyjamas, palazzos, and neckline borders.'
  },
  {
    phase: 'Phase 4: Advanced Styling',
    title: 'Bridal Outfits & Heavy Gowns',
    desc: 'Master custom padded structures, lining insertion, zips, net manipulation, and zardozi placements.'
  }
];

const Classes = () => {
  const [selectedCourse, setSelectedCourse] = useState(classes[0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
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

  const handleEnroll = (courseTitle) => {
    const text = encodeURIComponent(`Hello Rubi Stitching Centre! I'm interested in enrolling in your "${courseTitle}" course. Could you please share the details and next available batch timings?`);
    window.open(`https://wa.me/918830573572?text=${text}`, '_blank');
  };

  return (
    <section id="classes" className="py-20 md:py-28 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          tag="Tailoring Academy"
          title="Learn the Art of Stitching"
          subtitle="Join our certified stitching classes designed for all skill levels. Learn drafting, cutting, and premium finish sewing from expert boutique masters."
        />

        {/* Level Switcher (Tabs) */}
        <div className="flex flex-col md:flex-row gap-8 items-start mt-8">
          {/* Left Side: Course Panels */}
          <div className="w-full lg:w-7/12 flex flex-col gap-6">
            <div className="flex border-b border-brand-gold/15 pb-4 gap-4">
              {classes.map((course) => (
                <button
                  key={course.id}
                  onClick={() => setSelectedCourse(course)}
                  className={`font-sans tracking-widest text-[0.65rem] sm:text-xs uppercase font-bold py-2 transition-all relative ${
                    selectedCourse.id === course.id 
                      ? 'text-brand-maroon' 
                      : 'text-brand-charcoal/55 hover:text-brand-maroon'
                  }`}
                >
                  {course.level}
                  {selectedCourse.id === course.id && (
                    <motion.div 
                      layoutId="activeTabUnderline" 
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-maroon"
                    ></motion.div>
                  )}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCourse.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.4 }}
                className="bg-brand-cream-dark/20 border border-brand-gold/10 p-6 sm:p-8 flex flex-col gap-6"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="font-sans text-[0.65rem] tracking-wider font-bold text-brand-gold uppercase">
                      Level: {selectedCourse.difficulty}
                    </span>
                    <h3 className="font-serif text-2xl font-normal text-brand-charcoal mt-1">
                      {selectedCourse.title}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="font-sans text-[0.65rem] text-brand-charcoal/50 uppercase tracking-widest block">Fees</span>
                    <span className="font-serif text-2xl text-brand-maroon font-semibold">{selectedCourse.price}</span>
                  </div>
                </div>

                <p className="font-sans text-xs sm:text-sm font-light text-brand-charcoal/80 leading-relaxed border-t border-brand-gold/10 pt-4">
                  {selectedCourse.description}
                </p>

                <div className="flex items-center gap-6 text-xs text-brand-charcoal/70 bg-brand-cream p-3 border-l-2 border-brand-gold">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-brand-gold" />
                    <span>{selectedCourse.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star className="h-4 w-4 text-brand-gold fill-brand-gold" />
                    <span>Personal Attention Batches</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 mt-2">
                  <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-brand-charcoal/80">
                    Syllabus Skills Covered:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedCourse.skills.map((skill, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-brand-charcoal/75">
                        <CheckCircle2 className="h-4 w-4 text-brand-gold shrink-0 mt-0.5" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4">
                  <Button 
                    variant="solid" 
                    className="w-full flex items-center justify-center font-bold"
                    onClick={() => handleEnroll(selectedCourse.title)}
                  >
                    Enroll in This Course
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Side: Learning Roadmap Timeline */}
          <div className="w-full lg:w-5/12">
            <div className="bg-brand-cream border border-brand-gold/20 p-8 flex flex-col gap-8">
              <h3 className="font-serif text-xl text-brand-maroon font-normal mb-2 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-brand-gold" />
                Academy Study Path
              </h3>

              <div className="relative border-l border-brand-gold/20 pl-6 flex flex-col gap-8 ml-2">
                {syllabusSteps.map((step, idx) => (
                  <div key={idx} className="relative flex flex-col gap-1.5">
                    {/* Node Dot */}
                    <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 bg-brand-cream border border-brand-gold flex items-center justify-center rotate-45">
                      <div className="w-1 h-1 bg-brand-maroon"></div>
                    </div>
                    
                    <span className="font-sans text-[0.6rem] tracking-wider uppercase font-bold text-brand-gold">
                      {step.phase}
                    </span>
                    <h4 className="font-serif text-sm font-semibold text-brand-charcoal">
                      {step.title}
                    </h4>
                    <p className="font-sans text-xs text-brand-charcoal/60 leading-relaxed font-light">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Classes;
