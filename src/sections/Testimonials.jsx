import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Star, Quote } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { testimonials } from '../data/mockData';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-brand-cream-dark/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          tag="Client Love"
          title="Testimonials & Reviews"
          subtitle="Read stories and feedback shared by our lovely bridal clients, custom design patrons, and academy graduates."
        />

        <div className="mt-8 px-4 testimonial-swiper-wrapper">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-16"
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="bg-brand-cream border border-brand-gold/10 p-8 flex flex-col gap-6 h-full min-h-[280px] shadow-sm select-none relative group hover:border-brand-gold/30 transition-all duration-300">
                  {/* Decorative quote icon */}
                  <Quote className="absolute right-6 top-6 h-10 w-10 text-brand-gold/10 group-hover:text-brand-gold/15 transition-colors duration-300" />
                  
                  {/* Rating Stars */}
                  <div className="flex gap-1 text-brand-gold">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-brand-gold" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="font-sans text-xs md:text-sm font-light text-brand-charcoal/70 leading-relaxed italic">
                    "{item.text}"
                  </p>

                  {/* Customer Profile */}
                  <div className="mt-auto flex items-center gap-4 pt-4 border-t border-brand-gold/10">
                    <img 
                      src={item.avatar} 
                      alt={item.name} 
                      className="w-12 h-12 rounded-full object-cover border border-brand-gold/30"
                    />
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-brand-charcoal">
                        {item.name}
                      </h4>
                      <span className="font-sans text-[10px] tracking-wider font-bold text-brand-gold uppercase">
                        {item.role}
                      </span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
