import { AiOutlineCheck } from "react-icons/ai";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import Link from "next/link";

export default function PricingSection() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  // ✅ helper: hamesha array return kare
  const getFeatures = (key: string): string[] => {
    const value = t(key, { returnObjects: true }) as unknown;
  
    if (Array.isArray(value)) {
      // sirf strings filter karo, objects ko ignore
      return value.filter((item): item is string => typeof item === "string");
    }
  
    if (typeof value === "string") {
      return [value];
    }
  
    return [];
  };
  


  const tiers = [
    {
      id: "tier-basic",
      href: "/#contact",
      sectionId: "contact",
      name: t("pricing.basic.name"),
      price: t("pricing.basic.price"),
      description: t("pricing.basic.description"),
      features: getFeatures("pricing.basic.features"),
    },
    {
      id: "tier-professional",
      href: "/#contact",
      sectionId: "contact",
      name: t("pricing.professional.name"),
      price: t("pricing.professional.price"),
      description: t("pricing.professional.description"),
      features: getFeatures("pricing.professional.features"),
    },
    {
      id: "tier-enterprise",
      href: "/#contact",
      sectionId: "contact",
      name: t("pricing.enterprise.name"),
      price: t("pricing.enterprise.price"),
      description: t("pricing.enterprise.description"),
      features: getFeatures("pricing.enterprise.features"),
    },
  ];

  return (
    <section
      id="pricing"
      dir={isRTL ? "rtl" : "ltr"}
      className="relative isolate bg-white px-6 pt-24 sm:py-32 lg:px-12 transition-all duration-500"
      itemScope
      itemType="https://schema.org/Product"
    >
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
          {t("pricing.title")}
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-gray-600">
          {t("pricing.subtitle")}
        </p>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-y-8 sm:mt-20 lg:grid-cols-3 gap-10">
        {tiers.map((tier) => {

          return (
            <div
              key={tier.id}
              className={`flex flex-col justify-between bg-white border border-amber-400 rounded-3xl 
              overflow-hidden p-0 transition-all duration-500 transform 
              `}
            >
              {/* Header */}
              <div className="bg-orange-100 p-8 sm:p-10 text-center">
                <h2 className="text-orange-600 text-3xl font-semibold">
                  {tier.name}
                </h2>
                <p className="mt-4 flex items-baseline gap-x-2 justify-center">
                  <span className="text-2xl md:text-4xl font-semibold tracking-tight text-gray-900">
                    {tier.price}
                  </span>
                </p>
              </div>

              {/* Details */}
              <div className="p-8 sm:p-10 flex flex-col flex-grow justify-between">
                <p className="text-gray-600 text-base mb-6">
                  {tier.description}
                </p>

                <ul className="space-y-3 text-sm text-gray-600 text-start">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-x-3 items-center leading-relaxed"
                    >
                      <AiOutlineCheck className="text-orange-500 h-5 w-5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={tier.href}
                  className="mt-10 block rounded-md px-4 py-3 text-center text-sm font-semibold 
                  transition-all duration-500 "
                >
                  {t("pricing.button")}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
