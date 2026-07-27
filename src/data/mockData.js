export const services = [
  {
    id: 'custom-stitching',
    title: 'Custom Stitching',
    description: 'Bespoke tailoring tailored specifically to your body shape, style preferences, and fabric choice.',
    details: 'From casual daily wear to formal business attire, we ensure each garment is cut and sewn to fit your exact measurements. Bring your fabric and let us transform it into a wardrobe favorite.',
    icon: 'Scissors',
    badge: 'Popular'
  },
  {
    id: 'bridal-wear',
    title: 'Bridal Outfits',
    description: 'Exquisite bridal lehengas, heavy anarkalis, and wedding trousseau stitched with pure luxury craftsmanship.',
    details: 'Your special day deserves perfection. We specialize in tailoring high-end bridal dresses with complex embroideries, delicate lace work, and structured fits that make you glow.',
    icon: 'Sparkles',
    badge: 'Luxury'
  },
  {
    id: 'gowns-party',
    title: 'Gowns & Party Wear',
    description: 'Stunning evening gowns, cocktail dresses, and fusion wear designed to make heads turn at any event.',
    details: 'Specializing in contemporary silhouettes, flared party gowns, drapery designs, and classic cuts that balance modern fashion trends with traditional elegance.',
    icon: 'Flame',
    badge: 'Elegant'
  },
  {
    id: 'kurtis-suits',
    title: 'Designer Kurtis & Suits',
    description: 'Perfectly fitted salwar suits, designer kurtis, palazzo sets, and ethnic wear with elegant necklines.',
    details: 'Daily-wear or semi-formal suits tailored for maximum comfort and style. We offer custom collar designs, sleeve patterns, and smart cuts.',
    icon: 'Shirt',
    badge: 'Classic'
  },
  {
    id: 'abayas-hijabs',
    title: 'Premium Abayas',
    description: 'Modern, elegant abayas, capes, and modest wear stitched with premium quality flowy fabrics.',
    details: 'Tailoring elegant kaftans, butterfly abayas, front-open gowns, and designer modest wear using imported fabrics with delicate detailing and lace inserts.',
    icon: 'Layers',
    badge: 'Modest'
  },
  {
    id: 'alterations-fitting',
    title: 'Alterations & Fitting',
    description: 'Precision resizing, length adjustments, and style revamping for your existing wardrobe.',
    details: 'Got a dress that does not fit right? We reconstruct waistlines, adjust shoulders, shorten hems, and alter luxury pieces to give them a second life and a tailored feel.',
    icon: 'Ruler',
    badge: 'Fast'
  },
  {
    id: 'stitching-classes',
    title: 'Stitching Classes',
    description: 'Learn the art of fashion drafting, cutting, and stitching under expert guidance.',
    details: 'Hands-on courses ranging from beginner-friendly machine handling to advanced gown pattern making. Open to all sewing enthusiasts.',
    icon: 'GraduationCap',
    badge: 'Academy'
  }
];

export const classes = [
  {
    id: 'beginner',
    level: 'Beginner Course',
    title: 'Introduction to Sewing',
    duration: '4 Weeks (Weekends / Weekdays)',
    price: '₹2,999',
    description: 'Perfect for absolute beginners. Learn sewing machine basics, stitching straight lines, seams, and making basic items.',
    skills: [
      'Stitching machine operation & maintenance',
      'Understanding stitches, seams, and hems',
      'Basic cutting techniques',
      'Designing custom cushion covers, tote bags, and simple aprons',
      'Basic alterations and buttoning'
    ],
    difficulty: 'Easy',
    icon: 'Heart'
  },
  {
    id: 'intermediate',
    level: 'Intermediate Course',
    title: 'Ethnic & Daily Wear Tailoring',
    duration: '8 Weeks (3 days/week)',
    price: '₹5,999',
    description: 'Step into garment drafting. Learn to take accurate body measurements and sew custom daily wear garments.',
    skills: [
      'Body measurements and pattern drafting',
      'Cutting and stitching Designer Kurtis',
      'Salwar & Pyjama variations (Patiala, Palazzo, Pants)',
      'Designing necklines, piping, and zip insertion',
      'Introduction to fabric selection & lining'
    ],
    difficulty: 'Medium',
    icon: 'Scissors'
  },
  {
    id: 'advanced',
    level: 'Advanced Course',
    title: 'High Fashion & Luxury Wear',
    duration: '12 Weeks (Daily sessions)',
    price: '₹9,999',
    description: 'Master the art of luxury fashion. Learn complex draping, lining, padded garments, gowns, and designer outfits.',
    skills: [
      'Advanced pattern making & paper drafting',
      'Designer Gowns and flared evening wear',
      'Bridal blouses, padded chest structures, and lehengas',
      'Modest wear: Designer Abayas and Kaftans',
      'Fabric manipulation, embroidery placement, and couture finishing'
    ],
    difficulty: 'Hard',
    icon: 'Award'
  }
];

export const whyChooseUs = [
  {
    id: 'perfect-fitting',
    title: 'Perfect Fitting',
    description: 'We believe a great dress starts with a perfect fit. Our precise measurements ensure unmatched comfort and silhouette enhancement.',
    icon: 'Sparkles'
  },
  {
    id: 'affordable-pricing',
    title: 'Affordable Pricing',
    description: 'Get luxury boutique design and custom tailoring without the exorbitant designer price tags. Complete value for your money.',
    icon: 'CircleDollarSign'
  },
  {
    id: 'experienced-tailoring',
    title: 'Experienced Tailors',
    description: 'With over a decade of hands-on expertise, our master designers sew magic into every single thread and seam.',
    icon: 'UserCheck'
  },
  {
    id: 'custom-designs',
    title: 'Custom Creations',
    description: 'Bring any inspiration sketch or online image from Pinterest/Instagram. We recreate it customized exactly for you.',
    icon: 'Paintbrush'
  },
  {
    id: 'timely-delivery',
    title: 'Timely Handoffs',
    description: 'We value your schedule. No infinite waiting or delayed promises; we deliver your garments right when you need them.',
    icon: 'Clock'
  },
  {
    id: 'quality-finishing',
    title: 'Premium Finish',
    description: 'From seamless inside linings to sturdy button loops and interlock stitching, we focus on durability and visual neatness.',
    icon: 'Award'
  }
];

export const processSteps = [
  {
    step: 1,
    title: 'Contact',
    description: 'Reach out to us via WhatsApp, phone call, or drop by our boutique to share your initial sewing requirements.',
    icon: 'PhoneCall'
  },
  {
    step: 2,
    title: 'Consultation',
    description: 'Discuss dress styles, select suitable fabrics, choose neckline borders, and finalize the design concept.',
    icon: 'Comments'
  },
  {
    step: 3,
    title: 'Measurement',
    description: 'We take meticulous body measurements or you send us your best-fitting garment to replicate the dimensions.',
    icon: 'Ruler'
  },
  {
    step: 4,
    title: 'Stitching',
    description: 'Our experienced master tailors cut, draft, and assemble the outfit with high-quality threads and accessories.',
    icon: 'Scissors'
  },
  {
    step: 5,
    title: 'Trial',
    description: 'Visit us for a fit check trial. We fine-tune minor adjustments to ensure the outfit contours beautifully.',
    icon: 'CheckSquare'
  },
  {
    step: 6,
    title: 'Delivery',
    description: 'Receive your gorgeously pressed, tailored designer outfit, ready to make you shine at your special event.',
    icon: 'Gift'
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Ananya Roy',
    role: 'Bridal Client',
    text: 'Rubi Stitching Centre stitched my wedding lehenga exactly as I envisioned! The fitting was absolutely flawless, and their attention to detail on the heavy blouse embroidery was remarkable.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 2,
    name: 'Fariha Siddique',
    role: 'Loyal Customer',
    text: 'I get all my custom abayas and kurtis stitched here. The designs are modern and comfortable. Master-ji is incredibly polite, patient with adjustments, and delivers on time!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 3,
    name: 'Tanvi Sen',
    role: 'Stitching Student',
    text: 'Enrolling in their Advanced Stitching Class was the best decision. The lessons were hands-on, starting from paper drafting to styling gowns. I can now design my own collection!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 4,
    name: 'Preeti Deshmukh',
    role: 'Corporate Professional',
    text: 'Their alterations and blazer fittings are top-notch. They saved three of my high-end dresses that had fitting issues. Reasonable pricing and quick turnaround!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150'
  }
];

export const galleryItems = [
  {
    id: 1,
    title: 'Royal Maroon Velvet Gown',
    category: 'Gown',
    image: 'gown-1.jpg',
    desc: 'Heavy flair velvet gown with custom gold zardozi border detailing.'
  },
  {
    id: 2,
    title: 'Mint Green Anarkali Suit',
    category: 'Party Wear',
    image: 'party-1.jpg',
    desc: 'Pastel net flared suit paired with designer dupatta and silk lining.'
  },
  {
    id: 3,
    title: 'Modern Front-Open Abaya',
    category: 'Abaya',
    image: 'abaya-1.jpg',
    desc: 'Deep black georgette abaya with soft lace-trimmed sleeves.'
  },
  {
    id: 4,
    title: 'Floral Summer Kurtis',
    category: 'Kurti',
    image: 'kurti-1.jpg',
    desc: 'Breathable cotton casual kurtis featuring smart sweetheart necklines.'
  },
  {
    id: 5,
    title: 'Champagne Bridal Lehenga',
    category: 'Custom Designs',
    image: 'custom-1.jpg',
    desc: 'Customized luxury bridal lehenga styled with handcrafted details.'
  },
  {
    id: 6,
    title: 'Emerald Silk Evening Gown',
    category: 'Gown',
    image: 'gown-2.jpg',
    desc: 'Flared silk evening gown featuring a sleek boat neck and waist corset.'
  },
  {
    id: 7,
    title: 'Butterfly Sleeves Modest Dress',
    category: 'Abaya',
    image: 'abaya-2.jpg',
    desc: 'Flowy olive-green modest dress with embroidered cuffs.'
  },
  {
    id: 8,
    title: 'Peach Embroidered Kurti',
    category: 'Kurti',
    image: 'kurti-2.jpg',
    desc: 'Chanderi silk kurti adorned with threadwork and organza details.'
  }
];

export const faqs = [
  {
    id: 1,
    question: 'How long does it take to stitch a custom outfit?',
    answer: 'Standard tailoring usually takes 7 to 10 days. Bridal wears, heavy lehengas, or customized party gowns can take 2 to 4 weeks depending on the hand embroidery and design complexity. Express stitching service is available on request.'
  },
  {
    id: 2,
    question: 'Do I need to buy fabric beforehand or do you provide it?',
    answer: 'You can bring your own fabric and we will sew it. Alternatively, we have catalogs of premium materials, or we can assist you in selecting the ideal fabric type (silk, georgette, velvet, cotton) during your consultation.'
  },
  {
    id: 3,
    question: 'What are the batch sizes and timings for stitching classes?',
    answer: 'To ensure personal attention, our batch size is restricted to 5-6 students. We offer morning (10:00 AM - 12:00 PM), afternoon (2:00 PM - 4:00 PM), and weekend special classes. You can choose a flexible schedule.'
  },
  {
    id: 4,
    question: 'How do you handle size adjustments and fitting trials?',
    answer: 'Once the stitching is nearly complete, we schedule a brief trial session. If there are any adjustments needed, our in-house master tailors fix them on the spot before final pressing and delivery.'
  },
  {
    id: 5,
    question: 'Can I upload a design from Pinterest and get it stitched?',
    answer: 'Absolutely! That is our specialty. Use our "Upload Your Dress Design" tool on the homepage or send it to us via WhatsApp, and we will tailor it to match your size and custom requests.'
  }
];
