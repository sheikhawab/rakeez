/**
 * Organization Schema
 */
export const getOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Rakeez Solutions",
  url: "https://rakeezsolutions.sa",
  logo: "https://rakeezsolutions.sa/logo.png",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+966536499916",
    contactType: "customer service",
    areaServed: "SA",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Riyadh",
    addressCountry: "Saudi Arabia",
  },
  sameAs: [
    "https://www.linkedin.com/company/rakeezsolutions",
    "https://www.instagram.com/rakeez_solutions/",
    "https://www.facebook.com/people/Rakeez-Solutions/61581383070987/",
    "https://www.tiktok.com/@rakeezconsultations",
    "https://x.com/RakeezSolutions",
    "https://www.snapchat.com/add/rakeezsolutions?share_id=VCa8jhfFgvU&locale=en-US",
  ],
});

/**
 * Local Business Schema
 */
export const getLocalBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Rakeez Solutions",
  image: "https://rakeezsolutions.sa/logo.png",
  url: "https://rakeezsolutions.sa",
  telephone: "+966536499916",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Riyadh",
    addressCountry: "Saudi Arabia",
  },
});

/**
 * Website Schema
 */
export const getWebsiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Rakeez Solutions",
  url: "https://rakeezsolutions.sa",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://rakeezsolutions.sa/?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
});

/**
 * Breadcrumb Schema (added for better SEO)
 */
export const getBreadcrumbSchema = () => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://rakeezsolutions.sa",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: "https://rakeezsolutions.sa/services",
    },
  ],
});

/**
 * FAQ Schema (optional but great for SEO)
 */
export const getFAQSchema = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What services does Rakeez Solutions offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We provide IT consulting, web development, digital marketing, and custom software solutions.",
      },
    },
    {
      "@type": "Question",
      name: "Where is Rakeez Solutions located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Riyadh, Saudi Arabia.",
      },
    },
  ],
});


/* 
// Example: pages/Home.tsx

import { SEO } from "@/seo/seo-tags";
import {
  getOrganizationSchema,
  getLocalBusinessSchema,
  getWebsiteSchema,
  getBreadcrumbSchema,
} from "@/seo/seo-schemas";

export default function HomePage() {
  return (
    <>
      <SEO
        title="Rakeez Solutions | Best IT & Marketing Company in Saudi Arabia"
        description="Rakeez Solutions provides web development, mobile apps, digital marketing, and IT consulting across Saudi Arabia."
        descriptionAr="تقدم شركة ركيز للحلول خدمات تطوير المواقع والتطبيقات والتسويق الرقمي والاستشارات التقنية في جميع أنحاء المملكة العربية السعودية."
        keywords="Rakeez Solutions, IT company Saudi Arabia, web development Riyadh"
        canonicalUrl="https://rakeezsolutions.sa"
        structuredData={[
          getOrganizationSchema(),
          getLocalBusinessSchema(),
          getWebsiteSchema(),
          getBreadcrumbSchema(),
        ]}
        lang="en"
      />

      <h1>Welcome to Rakeez Solutions</h1>
    </>
  );
}

*/