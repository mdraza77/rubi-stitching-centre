import React from 'react';

const Button = ({ 
  children, 
  variant = 'solid', 
  onClick, 
  type = 'button', 
  className = '', 
  icon = null,
  disabled = false
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-sans tracking-widest text-xs uppercase font-semibold transition-all duration-500 rounded-none py-3.5 px-8 outline-none border focus:ring-1 focus:ring-brand-gold/30 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    solid: 'bg-brand-maroon text-brand-cream border-brand-maroon hover:bg-brand-maroon-dark hover:border-brand-maroon-dark shadow-lg shadow-brand-maroon/10 hover:shadow-brand-maroon/20',
    outline: 'bg-transparent text-brand-cream border-brand-cream/30 hover:border-brand-gold hover:text-brand-gold',
    gold: 'bg-brand-gold text-brand-charcoal border-brand-gold hover:bg-brand-gold-light hover:border-brand-gold-light shadow-lg shadow-brand-gold/10 hover:shadow-brand-gold/20',
    goldOutline: 'bg-transparent text-brand-gold border-brand-gold/40 hover:bg-brand-gold hover:text-brand-charcoal hover:border-brand-gold',
    maroonOutline: 'bg-transparent text-brand-maroon border-brand-maroon/40 hover:bg-brand-maroon hover:text-brand-cream hover:border-brand-maroon',
    dark: 'bg-brand-charcoal text-brand-cream border-brand-charcoal hover:bg-brand-charcoal-dark hover:border-brand-charcoal-dark shadow-md'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
      {icon && <span className="ml-2.5 transition-transform duration-300 group-hover:translate-x-1">{icon}</span>}
    </button>
  );
};

export default Button;
