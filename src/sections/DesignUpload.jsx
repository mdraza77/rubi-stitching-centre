import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, Check, MessageSquare, Sparkles } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';

const outfitStyles = [
  'Bridal Lehenga / Outfit',
  'Evening Gown',
  'Designer Kurti / Salwar Suit',
  'Premium Abaya / Kaftan',
  'Party Wear Dress',
  'Custom Blouse',
  'Alteration & Fitting',
  'Other Custom Silhouette'
];

const DesignUpload = () => {
  const [name, setName] = useState('');
  const [style, setStyle] = useState(outfitStyles[0]);
  const [fabric, setFabric] = useState('I will bring my own fabric');
  const [instructions, setInstructions] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [toastVisible, setToastVisible] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Construct the WhatsApp message text
    const message = `Hello Rubi Stitching Centre! 🌸
I would like to book a stitching consultation.

📋 *CONSULTATION DETAILS*
- *Client Name:* ${name || 'Valued Guest'}
- *Outfit Style:* ${style}
- *Fabric:* ${fabric}
- *Details / Instructions:* ${instructions || 'None specified'}

${imageFile ? '📸 *I have attached my inspiration design image to this chat.*' : '💭 *I will discuss design details during consultation.*'}

Please let me know your availability for measurement/consultation!`;

    const encodedMessage = encodeURIComponent(message);
    const waLink = `https://wa.me/918830573572?text=${encodedMessage}`;
    
    // Show instruction toast advising how to attach the image
    if (imageFile) {
      setToastVisible(true);
      setTimeout(() => {
        setToastVisible(false);
        window.open(waLink, '_blank');
      }, 3500);
    } else {
      window.open(waLink, '_blank');
    }
  };

  return (
    <section id="design-upload" className="py-20 md:py-28 bg-brand-cream-dark/20 relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute top-[10%] left-[5%] w-72 h-72 rounded-full bg-brand-gold/5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[15%] right-[5%] w-80 h-80 rounded-full bg-brand-maroon/5 blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle 
          tag="Interactive Consultation"
          title="Upload Your Dress Inspiration"
          subtitle="Found a gorgeous dress on Pinterest or Instagram? Upload your inspiration sketch or image, fill in your preferences, and start a WhatsApp consultation instantly."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mt-8">
          {/* Left: Dynamic Inspiration Image Uploader (Preview Card) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="bg-brand-cream border border-brand-gold/20 p-6 md:p-8 flex flex-col items-center justify-center text-center h-full relative">
              {/* Golden vintage framing */}
              <div className="absolute inset-3 border border-brand-gold/10 pointer-events-none"></div>
              
              <AnimatePresence mode="wait">
                {imagePreview ? (
                  <motion.div 
                    key="preview"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full h-full flex flex-col items-center justify-between"
                  >
                    <div className="relative border border-brand-gold/20 p-2 bg-brand-cream-dark/30 max-w-[280px] w-full aspect-[3/4] flex items-center justify-center overflow-hidden mb-6">
                      <img 
                        src={imagePreview} 
                        alt="Dress inspiration preview" 
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={removeImage}
                        className="absolute top-4 right-4 p-1.5 rounded-full bg-brand-maroon text-brand-cream shadow hover:bg-brand-maroon-dark transition-colors"
                        aria-label="Remove image"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <div className="flex flex-col items-center gap-1.5 mb-2">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-gold font-sans uppercase">
                        <Check className="h-4 w-4" />
                        Inspiration Loaded
                      </span>
                      <p className="text-xs text-brand-charcoal/60 font-light truncate max-w-[240px]">
                        {imageFile?.name}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="dropzone"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current.click()}
                    className="w-full h-full min-h-[300px] border-2 border-dashed border-brand-gold/30 hover:border-brand-gold transition-colors duration-300 flex flex-col items-center justify-center p-6 cursor-pointer group"
                  >
                    <div className="w-14 h-14 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold bg-brand-cream group-hover:bg-brand-maroon group-hover:text-brand-cream transition-all duration-500 mb-4">
                      <Upload className="h-6 w-6" />
                    </div>
                    <h3 className="font-serif text-lg text-brand-charcoal mb-2 font-medium">
                      Drag & Drop Image
                    </h3>
                    <p className="font-sans text-xs text-brand-charcoal/50 max-w-xs leading-relaxed mb-4">
                      Drag your design inspiration photo here or click to browse files (JPEG, PNG, WEBP).
                    </p>
                    <span className="font-sans text-[0.65rem] tracking-wider uppercase font-bold text-brand-gold border border-brand-gold/25 px-4 py-1.5 group-hover:bg-brand-gold group-hover:text-brand-charcoal transition-colors duration-300">
                      Choose Design
                    </span>
                    <input 
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageChange}
                      accept="image/*"
                      className="hidden"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Custom Design Preferences Form */}
          <div className="lg:col-span-7">
            <form 
              onSubmit={handleSubmit}
              className="bg-brand-cream border border-brand-gold/20 p-8 md:p-10 flex flex-col gap-6"
            >
              <h3 className="font-serif text-2xl text-brand-maroon font-normal mb-2 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-brand-gold" />
                Custom Tailoring Spec Sheet
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Client Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="client-name" className="font-sans text-xs font-semibold tracking-wider text-brand-charcoal/80 uppercase">
                    Your Full Name
                  </label>
                  <input 
                    type="text"
                    id="client-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Enter your name"
                    className="font-sans text-sm p-3 border border-brand-gold/25 bg-brand-cream text-brand-charcoal outline-none focus:border-brand-maroon transition-colors rounded-none placeholder:text-brand-charcoal/30"
                  />
                </div>

                {/* Outfit Type */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="outfit-style" className="font-sans text-xs font-semibold tracking-wider text-brand-charcoal/80 uppercase">
                    Select Outfit Style
                  </label>
                  <select 
                    id="outfit-style"
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="font-sans text-sm p-3 border border-brand-gold/25 bg-brand-cream text-brand-charcoal outline-none focus:border-brand-maroon transition-colors rounded-none cursor-pointer"
                  >
                    {outfitStyles.map((style) => (
                      <option key={style} value={style}>{style}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Fabric Details */}
              <div className="flex flex-col gap-3">
                <span className="font-sans text-xs font-semibold tracking-wider text-brand-charcoal/80 uppercase">
                  Fabric Availability
                </span>
                <div className="flex flex-col sm:flex-row gap-4">
                  {[
                    'I will bring my own fabric',
                    'I need boutique fabric recommendations'
                  ].map((option) => (
                    <label 
                      key={option} 
                      className={`flex-1 flex items-center justify-between p-3 border cursor-pointer font-sans text-xs tracking-wide uppercase transition-all duration-300 select-none ${
                        fabric === option 
                          ? 'border-brand-maroon bg-brand-maroon/5 text-brand-maroon font-bold' 
                          : 'border-brand-gold/25 bg-brand-cream text-brand-charcoal/70'
                      }`}
                    >
                      <span>{option}</span>
                      <input 
                        type="radio" 
                        name="fabric-choice"
                        value={option}
                        checked={fabric === option}
                        onChange={() => setFabric(option)}
                        className="sr-only"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Design instructions */}
              <div className="flex flex-col gap-2">
                <label htmlFor="instructions" className="font-sans text-xs font-semibold tracking-wider text-brand-charcoal/80 uppercase">
                  Neck, Sleeves & Custom Requirements
                </label>
                <textarea 
                  id="instructions"
                  rows="4"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="E.g., Sweetheart neckline with thin lace border, elbow sleeves, floor-length lining, etc."
                  className="font-sans text-sm p-3 border border-brand-gold/25 bg-brand-cream text-brand-charcoal outline-none focus:border-brand-maroon transition-colors rounded-none placeholder:text-brand-charcoal/30 resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit"
                variant="solid"
                className="w-full flex items-center justify-center gap-2.5 font-bold"
                icon={<MessageSquare className="h-4 w-4" />}
              >
                Send Specifications via WhatsApp
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Floating Modal / Toast for attaching image instructions */}
      <AnimatePresence>
        {toastVisible && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-brand-charcoal/40 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-brand-cream border border-brand-gold p-6 max-w-sm w-full relative z-10 text-brand-charcoal shadow-2xl text-center flex flex-col items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-brand-charcoal">
                Opening WhatsApp...
              </h3>
              <p className="font-sans text-xs md:text-sm font-light text-brand-charcoal/80 leading-relaxed">
                Your consultation spec list is formatted. <strong>Please remember to attach your uploaded image</strong> once the WhatsApp chat loads!
              </p>
              <div className="w-full h-1 bg-brand-gold/20 relative overflow-hidden">
                <motion.div 
                  initial={{ left: '-100%' }}
                  animate={{ left: '0%' }}
                  transition={{ duration: 3.2, ease: 'linear' }}
                  className="absolute top-0 bottom-0 w-full bg-brand-maroon"
                ></motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default DesignUpload;
