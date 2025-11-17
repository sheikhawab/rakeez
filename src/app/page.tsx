// src/app/page.tsx
"use client";

import { MainLayout } from "@/components/MainLayout";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import TechnologiesSection from "@/components/TechnologiesSection";
import ClientsSection from "@/components/ClientsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import Price from "@/components/Price";
import ContactSection from "@/components/ContactSection";
import {Footer} from "@/components/Footer";
import "../i18n"; 

export default function HomePage() {
  return (
    <MainLayout>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <TechnologiesSection />
      <ClientsSection />
      <TestimonialsSection />
      <Price />
      <ContactSection />
      <Footer />
    </MainLayout>
  );
}
