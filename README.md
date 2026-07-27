# Rubi Stitching Centre - Web Platform

### ⚠️ Confidentiality & Proprietary Notice
*This software is proprietary and confidential. Unauthorized copying, distribution, or modifications of this project via any medium is strictly prohibited. All rights reserved.*

---

## 📋 Overview
This repository contains the commercial web application and booking platform for **Rubi Stitching Centre** (boutique, tailoring, and sewing academy in Islampur, West Bengal). The platform is optimized for conversions, enabling customers to select styles, upload design inspirations, and directly initiate WhatsApp consultations with precise parameters.

---

## 🛠️ Technology Stack
- **Framework**: React 19 + Vite
- **CSS Engine**: Tailwind CSS v4 (using the `@tailwindcss/vite` compiler)
- **Animations**: Framer Motion (staggered transitions, hover scales, accordion heights)
- **Components**: Swiper.js (carousels), Lucide Icons, React Icons
- **SEO & Structured Data**: React Helmet Async (local business schema metadata)

---

## ⚙️ Administration & Configuration

To update business details, change catalog items, or modify the WhatsApp recipient, adjust the configurations as shown below.

### 1. Changing WhatsApp Contact / Recipient
To change the phone number receiving consultation details, locate and update the phone variables (e.g. `918830573572`) in:
- `src/layouts/Navbar.jsx`
- `src/sections/DesignUpload.jsx`
- `src/sections/Gallery.jsx`
- `src/sections/Classes.jsx`
- `src/sections/Contact.jsx`
- `src/App.jsx`

### 2. Updating Catalog, Courses, and FAQs
All static content, including pricing, syllabus steps, gallery mock lists, and service items, is centralized in the database mock file:
📄 `src/data/mockData.js`

To update a service or add a new gallery outfit card, append or modify the objects in their respective arrays:
- `services`: Modifies cards in the Services segment.
- `classes`: Modifies curriculum details and pricing for Beginner, Intermediate, and Advanced courses.
- `galleryItems`: Populates the filterable portfolio grid.
- `testimonials`: Controls customer feedback sliders.

---

## 🚀 Commands & Workflows

### Setup
Install all vendor packages:
```bash
npm install
```

### Run Locally (Development Mode)
Launch the local hot-reloading server:
```bash
npm run dev
```

### Compile (Production Mode)
Build the highly optimized, minified production assets:
```bash
npm run build
```
*The static files will build directly into the `/dist` directory for immediate deployment to hosting servers (e.g., Netlify, Vercel, Hostinger).*
