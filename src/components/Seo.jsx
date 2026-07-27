import React from 'react';
import { Helmet } from 'react-helmet-async';

const Seo = ({ 
  title = "Premium Luxury Boutique & Stitching Classes", 
  description = "Rubi Stitching Centre in Islampur Bazar offers premium custom tailoring, luxury bridal dress stitching, custom designer gowns, abayas, and expert cutting & stitching classes.",
  path = "", 
  image = "/favicon.svg",
  keywords = "boutique, custom stitching, bridal dress tailoring, gown stitching, salwar suits, abaya stitching, tailoring classes, Islampur Bazar, Rubi Stitching Centre"
}) => {
  const siteUrl = "https://rubistitchingcentre.com"; // Mock production domain
  const fullUrl = `${siteUrl}${path}`;
  const displayTitle = `${title} | Rubi Stitching Centre - Luxury Tailoring & Classes`;

  const schemaJson = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Rubi Stitching Centre",
    "image": [
      `${siteUrl}/assets/hero.png`
    ],
    "@id": siteUrl,
    "url": siteUrl,
    "telephone": "+918830573572",
    "priceRange": "₹₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Islampur Bazar, NS Road, Near HDFC ATM",
      "addressLocality": "Islampur",
      "addressRegion": "West Bengal",
      "postalCode": "733202",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "26.2625", // Mock approximation for Islampur Bazar area
      "longitude": "88.1923"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "10:00",
      "closes": "20:00"
    },
    "sameAs": [
      "https://www.instagram.com/outfit__designs_07"
    ]
  };

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{displayTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={displayTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullUrl} />
      <meta property="twitter:title" content={displayTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(schemaJson)}
      </script>
    </Helmet>
  );
};

export default Seo;
