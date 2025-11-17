

import React from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import Link from "next/link";

import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/X";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { FaTiktok, FaSnapchat } from "react-icons/fa6";

export const Footer = () => {
  const { t, i18n } = useTranslation();
  const currentYear = new Date().getFullYear();
  const isRTL = i18n.language === "ar";

  // // ⭐ Same smooth scroll pattern
  // const handleNavClick = (
  //   e: React.MouseEvent<HTMLAnchorElement>,
  //   href: string,
  //   sectionId: string
  // ) => {
  //   e.preventDefault();

  //   const target = document.getElementById(sectionId);
  //   if (!target) {
  //     // fallback: normal navigation
  //     window.location.href = href;
  //     return;
  //   }

  //   const headerOffset = 100;
  //   const elementPosition = target.getBoundingClientRect().top;
  //   const offsetPosition =
  //     elementPosition + window.pageYOffset - headerOffset;

  //   window.scrollTo({
  //     top: offsetPosition,
  //     behavior: "smooth",
  //   });
  // };

  const quickLinks = [
    { label: t("nav.home"), href: "/#home", sectionId: "home" },
    { label: t("nav.services"), href: "/#services", sectionId: "services" },
    { label: t("nav.about"), href: "/#about", sectionId: "about" },
    { label: t("nav.portfolio"), href: "/#portfolio", sectionId: "portfolio" },
    { label: t("nav.contact"), href: "/#contact", sectionId: "contact" },
  ];

  const services = [
    {
      label: t("services.webDev.title"),
      href: "/#services",
      sectionId: "services",
    },
    {
      label: t("services.customSoftware.title"),
      href: "/#services",
      sectionId: "services",
    },
    {
      label: t("services.mobileApps.title"),
      href: "/#services",
      sectionId: "services",
    },
    {
      label: t("services.uiux.title"),
      href: "/#services",
      sectionId: "services",
    },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      icon: <FacebookIcon />,
      href: "https://www.facebook.com/people/Rakeez-Solutions/61581383070987/",
    },
    {
      name: "Twitter",
      icon: <TwitterIcon />,
      href: "https://x.com/RakeezSolutions",
    },
    {
      name: "LinkedIn",
      icon: <LinkedInIcon />,
      href: "https://www.linkedin.com/in/rakeez-rakeez-b792a2389/",
    },
    {
      name: "Instagram",
      icon: <InstagramIcon />,
      href: "https://www.instagram.com/rakeez_solutions/",
    },
    {
      name: "Snapchat",
      icon: <FaSnapchat />,
      href: "https://www.snapchat.com/add/rakeezsolutions?share_id=VCa8jhfFgvU&locale=en-US",
    },
    {
      name: "Tiktok",
      icon: <FaTiktok />,
      href: "https://www.tiktok.com/@rakeezconsultations",
    },
    {
      name: "Whatsapp",
      icon: <WhatsAppIcon />,
      href: "https://wa.me/966536499916",
    },
  ];

  return (
    <footer className="relative bg-gradient-to-r from-primary-500 to-primary-600 text-white pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-0 opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div>
                <h3 className="text-xl font-bold text-white">
                  {t("footer.company")}
                </h3>
                <p className="text-sm text-amber-400 font-medium">
                  {t("footer.tagline")}
                </p>
              </div>
            </div>
            <p className="text-amber-100 text-sm leading-relaxed">
              {t("hero.description")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">
              {t("footer.quickLinks")}
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <motion.div whileHover={{ x: isRTL ? -5 : 5 }}>
                    <Link
                      href={link.href}
                      className="text-amber-200 hover:text-amber-400 transition-colors text-sm flex items-center gap-2"
                    >
                      <span className="text-amber-500">→</span>
                      {link.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </div>

          {/* Services with Smooth Scroll */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">
              {t("footer.services")}
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <motion.div whileHover={{ x: isRTL ? -5 : 5 }}>
                    <Link
                      href={service.href}
                      className="text-amber-200 hover:text-amber-400 transition-colors cursor-pointer text-sm flex items-center gap-2"
                    >
                      <span className="text-amber-500">✦</span>
                      {service.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">
              {t("footer.social")}
            </h4>
            <div className="flex gap-3 mb-6 flex-wrap">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl flex items-center justify-center transition-all"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.name}
                >
                  <span className="text-xl text-amber-100">
                    {social.icon}
                  </span>
                </motion.a>
              ))}
            </div>

            <div className="space-y-3 text-sm text-amber-100">
              <p className="flex items-center gap-2">
                <span className="text-amber-400">✉</span>
                <a
                  href="mailto:it@rakeezsolutions.sa"
                  className="text-white hover:text-amber-950 transition-colors"
                >
                  it@rakeezsolutions.sa
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span>📞</span>
                <a
                  href="tel:+966536499916"
                  className="text-white hover:text-amber-950 transition-colors"
                >
                  +966 536499916
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-amber-800/50 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-amber-300 text-sm">
              {t("footer.copyright", { year: currentYear })}
            </p>
            <div className="flex gap-8 text-sm">
              <a
                href="#"
                className="text-amber-300 hover:text-amber-400 transition-colors"
              >
                {t("footer.privacyPolicy")}
              </a>
              <a
                href="#"
                className="text-amber-300 hover:text-amber-400 transition-colors"
              >
                {t("footer.termsOfService")}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* SEO Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Rakeez Solutions",
          url: "https://rakeezsolutions.sa",
          image: "https://rakeezsolutions.sa/rakeez.png",
          email: "it@rakeezsolutions.sa",
          telephone: "+966536499916",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Riyadh",
            addressCountry: "Saudi Arabia",
          },
          sameAs: [
            "https://x.com/RakeezSolutions",
            "https://www.linkedin.com/company/rakeezsolutions",
            "https://www.instagram.com/rakeez_solutions/",
          ],
        })}
      </script>
    </footer>
  );
};
