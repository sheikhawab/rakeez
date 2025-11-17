import { useEffect } from "react";

/**
 * Types
 */
export type Language = "en" | "ar";

export interface SEOProps {
  title: string;
  description: string;
  descriptionAr?: string;
  keywords?: string;
  keywordsAr?: string;
  canonicalUrl: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  structuredData?: object[];
  lang?: Language;
}

/**
 * SEO Tag Manager
 */
export const SEO = ({
  title,
  description,
  descriptionAr,
  keywords,
  keywordsAr,
  canonicalUrl,
  ogTitle,
  ogDescription,
  ogImage = "https://rakeezsolutions.sa/logo.jpg",
  twitterTitle,
  twitterDescription,
  twitterImage = "https://rakeezsolutions.sa/logo.jpg",
  structuredData,
  lang = "en",
}: SEOProps) => {
  useEffect(() => {
    document.title = title;

    const setMetaTag = (name: string, content: string, attribute = "name", langAttr?: string) => {
      if (!content) return;
      let selector = `meta[${attribute}="${name}"]`;
      if (langAttr) selector += `[lang="${langAttr}"]`;

      let element = document.querySelector(selector) as HTMLMetaElement;
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        if (langAttr) element.setAttribute("lang", langAttr);
        document.head.appendChild(element);
      }
      element.content = content;
    };

    const setLinkTag = (rel: string, href: string) => {
      if (!href) return;
      let element = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement;
      if (!element) {
        element = document.createElement("link");
        element.rel = rel;
        document.head.appendChild(element);
      }
      element.href = href;
    };

    // Basic Meta
    setMetaTag("description", description);
    if (descriptionAr) setMetaTag("description", descriptionAr, "name", "ar");
    if (keywords) setMetaTag("keywords", keywords);
    if (keywordsAr) setMetaTag("keywords", keywordsAr, "name", "ar");

    // Extra SEO meta
    setMetaTag("author", "Rakeez Solutions");
    setMetaTag("robots", "index, follow");
    setMetaTag("theme-color", "#0A0A0A");

    // Canonical
    setLinkTag("canonical", canonicalUrl);

    // Open Graph
    setMetaTag("og:title", ogTitle || title, "property");
    setMetaTag("og:description", ogDescription || description, "property");
    setMetaTag("og:url", canonicalUrl, "property");
    setMetaTag("og:image", ogImage, "property");
    setMetaTag("og:type", "website", "property");
    setMetaTag("og:locale", lang === "ar" ? "ar_SA" : "en_US", "property");
    setMetaTag("og:site_name", "Rakeez Solutions", "property");

    // Twitter
    setMetaTag("twitter:card", "summary_large_image");
    setMetaTag("twitter:title", twitterTitle || title);
    setMetaTag("twitter:description", twitterDescription || description);
    setMetaTag("twitter:image", twitterImage);

    // HTML lang
    document.documentElement.lang = lang;

    // Structured Data
    if (structuredData && structuredData.length > 0) {
      const existingScripts = document.querySelectorAll('script[type="application/ld+json"]');
      existingScripts.forEach((script) => script.remove());
      structuredData.forEach((data) => {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.textContent = JSON.stringify(data);
        document.head.appendChild(script);
      });
    }
  }, [
    title,
    description,
    descriptionAr,
    keywords,
    keywordsAr,
    canonicalUrl,
    ogTitle,
    ogDescription,
    ogImage,
    twitterTitle,
    twitterDescription,
    twitterImage,
    structuredData,
    lang,
  ]);

  return null;
};
