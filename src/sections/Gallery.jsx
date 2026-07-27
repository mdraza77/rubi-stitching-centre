import React, { useState } from 'react';
import { motion as framerMotion, AnimatePresence as framerAnimatePresence } from 'framer-motion';
import { ZoomIn, ChevronLeft, ChevronRight, X, MessageCircle } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { galleryItems } from '../data/mockData';

const categories = ['All', 'Gown', 'Kurti', 'Abaya', 'Party Wear', 'Custom Designs'];

const Gallery = () => {
  const [selectedCat, setSelectedCat] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = selectedCat === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCat);

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section id="gallery" className="py-20 md:py-28 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          tag="Boutique Portfolio"
          title="Our Design Showcase"
          subtitle="Explore some of our recent creations. From elegant abayas to bridal gowns, each piece is stitched with meticulous care."
        />

        {/* Categories Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`font-sans tracking-widest text-[0.65rem] sm:text-xs uppercase font-semibold py-2.5 px-5 transition-all duration-300 border ${
                selectedCat === cat 
                  ? 'bg-brand-maroon border-brand-maroon text-brand-cream' 
                  : 'bg-transparent border-brand-charcoal/10 text-brand-charcoal hover:border-brand-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <framerMotion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <framerAnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <framerMotion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-brand-cream-dark/30 aspect-[3/4] overflow-hidden border border-brand-gold/10 hover:border-brand-gold/40 cursor-pointer"
                onClick={() => setLightboxIndex(index)}
              >
                {/* Visual placeholder inside for fashion styling */}
                <div className="absolute inset-0 bg-brand-charcoal flex flex-col justify-between p-6">
                  {/* Decorative vintage lines */}
                  <div className="absolute inset-3 border border-brand-gold/15 pointer-events-none"></div>
                  
                  <div className="z-10 flex items-center justify-between text-brand-gold/60 text-xs tracking-widest">
                    <span>RUBI BOUTIQUE</span>
                    <span>{item.category.toUpperCase()}</span>
                  </div>

                  <div className="z-10 text-center flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold bg-brand-charcoal/40 group-hover:scale-110 transition-transform duration-300">
                      <ZoomIn className="h-4 w-4" />
                    </div>
                    <span className="font-serif text-lg text-brand-cream group-hover:text-brand-gold transition-colors duration-300">
                      {item.title}
                    </span>
                    <span className="font-sans text-[0.65rem] text-brand-cream/50 tracking-wider">
                      Click to View Outfit
                    </span>
                  </div>

                  <div className="z-10 text-center text-brand-cream/30 text-[9px] tracking-widest">
                    ISLAMPUR BAZAR
                  </div>
                </div>
              </framerMotion.div>
            ))}
          </framerAnimatePresence>
        </framerMotion.div>
      </div>

      {/* Lightbox Modal */}
      <framerAnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <framerMotion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="absolute inset-0 bg-brand-charcoal/95 backdrop-blur-md"
            ></framerMotion.div>

            {/* Lightbox Card */}
            <framerMotion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-lg w-full bg-brand-cream border border-brand-gold/30 p-6 md:p-8 z-10 shadow-2xl flex flex-col items-center"
            >
              {/* Close button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 p-2 text-brand-charcoal hover:text-brand-maroon transition-colors"
                aria-label="Close Lightbox"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Arrow navigation */}
              <button
                onClick={handlePrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-brand-cream/80 text-brand-charcoal hover:bg-brand-maroon hover:text-brand-cream shadow transition-all"
                aria-label="Previous Outfit"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <button
                onClick={handleNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-brand-cream/80 text-brand-charcoal hover:bg-brand-maroon hover:text-brand-cream shadow transition-all"
                aria-label="Next Outfit"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              {/* Picture frame representation */}
              <div className="relative border border-brand-gold/20 p-2 bg-brand-cream-dark/30 aspect-[3/4] w-full flex items-center justify-center overflow-hidden mb-6 mt-4">
                <div className="absolute inset-0 bg-brand-charcoal flex flex-col justify-between p-8 text-center text-brand-cream">
                  <div className="border border-brand-gold/15 p-4 h-full flex flex-col justify-between">
                    <span className="text-[10px] tracking-widest text-brand-gold">RUBI PREMIUM LINE</span>
                    <div className="flex flex-col gap-2">
                      <span className="font-serif italic text-brand-gold/80 text-xs">Exquisite Pattern Cutting</span>
                      <h4 className="font-serif text-2xl text-brand-cream tracking-wide">{filteredItems[lightboxIndex].title}</h4>
                      <p className="text-xs font-light text-brand-cream/60 max-w-xs mx-auto leading-relaxed">{filteredItems[lightboxIndex].desc}</p>
                    </div>
                    <span className="text-[9px] tracking-widest text-brand-cream/40">CUSTOM FIT STITCHED</span>
                  </div>
                </div>
              </div>

              {/* Active description details */}
              <div className="text-center w-full px-4 mb-4">
                <span className="font-sans text-[0.65rem] tracking-widest font-bold text-brand-gold uppercase block mb-1">
                  Category: {filteredItems[lightboxIndex].category}
                </span>
                <h3 className="font-serif text-xl text-brand-charcoal font-medium">
                  {filteredItems[lightboxIndex].title}
                </h3>
              </div>

              {/* Stitch Consultation Link for specific outfit */}
              <a
                href={`https://wa.me/918830573572?text=${encodeURIComponent(`Hello Rubi Stitching Centre! I saw the "${filteredItems[lightboxIndex].title}" in your gallery and want to order a similar design.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 font-sans tracking-widest text-xs uppercase font-bold bg-brand-maroon text-brand-cream hover:bg-brand-maroon-dark py-4 transition-all duration-300 shadow-md"
              >
                <MessageCircle className="h-4 w-4" />
                Stitch Similar Design
              </a>
            </framerMotion.div>
          </div>
        )}
      </framerAnimatePresence>
    </section>
  );
};

export default Gallery;
