import React from 'react';
import { Phone, MapPin, Clock, Mail, Heart } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';

const Footer = () => {
  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const navHeight = 80;
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-brand-charcoal border-t border-brand-gold/10 text-brand-cream/80 font-sans">
      {/* Upper Footer section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand & Logo */}
          <div className="flex flex-col gap-5">
            <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="flex flex-col">
              <span className="font-serif text-3xl font-bold tracking-wider text-brand-gold">
                RUBI
              </span>
              <span className="text-[0.7rem] tracking-[0.3em] font-semibold text-brand-cream uppercase -mt-1 block">
                Stitching Centre
              </span>
            </a>
            <p className="text-sm font-light leading-relaxed text-brand-cream/60">
              A premium luxury fashion boutique in Islampur. We specialize in custom wedding lehengas, evening gowns, designer abayas, and perfect fitting tailoring services.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a 
                href="https://www.instagram.com/outfit__designs_07" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-charcoal transition-all duration-300"
                aria-label="Follow us on Instagram"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
              <a 
                href="tel:+918830573572"
                className="w-10 h-10 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-charcoal transition-all duration-300"
                aria-label="Call designer"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-serif text-lg text-brand-gold font-medium mb-6 tracking-wide">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3 text-sm font-light">
              {[
                { name: 'Home', href: '#home' },
                { name: 'About Us', href: '#about' },
                { name: 'Our Services', href: '#services' },
                { name: 'Design Portfolio', href: '#gallery' },
                { name: 'Stitching Classes', href: '#classes' },
                { name: 'Contact Us', href: '#contact' },
              ].map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-brand-gold transition-colors duration-300 flex items-center gap-1.5"
                  >
                    <span className="text-[10px] text-brand-gold/50">✦</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="font-serif text-lg text-brand-gold font-medium mb-6 tracking-wide">
              Our Services
            </h3>
            <ul className="flex flex-col gap-3 text-sm font-light text-brand-cream/60">
              {[
                'Custom Stitching',
                'Bridal Outfits',
                'Gowns & Party Wear',
                'Salwar Suits & Kurtis',
                'Premium Abayas',
                'Wardrobe Alterations',
                'Cutting & Stitching Academy'
              ].map((service) => (
                <li key={service} className="flex items-center gap-1.5">
                  <span className="text-[10px] text-brand-gold/40">✦</span>
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="font-serif text-lg text-brand-gold font-medium mb-6 tracking-wide">
              Boutique Details
            </h3>
            <ul className="flex flex-col gap-4 text-sm font-light">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-brand-cream">Rubi Stitching Centre</p>
                  <p className="text-brand-cream/60">Islampur Bazar, NS Road,</p>
                  <p className="text-brand-cream/60">Near HDFC ATM,</p>
                  <p className="text-brand-cream/60">Islampur, West Bengal 733202</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-brand-gold shrink-0" />
                <a href="tel:+918830573572" className="hover:text-brand-gold transition-colors duration-300">
                  +91 88305 73572
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-brand-gold shrink-0" />
                <span className="text-brand-cream/60">
                  Mon - Sun: 10:00 AM - 08:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Lower Copyright section */}
      <div className="bg-brand-charcoal-dark border-t border-brand-gold/5 py-8 text-center text-xs font-light text-brand-cream/40">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Rubi Stitching Centre. All Rights Reserved.</p>
          <p className="flex items-center justify-center gap-1.5">
            Designed with <Heart className="h-3 w-3 text-brand-gold fill-brand-gold" /> for fashion lovers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
