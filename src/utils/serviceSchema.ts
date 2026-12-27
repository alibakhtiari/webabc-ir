import {
  serviceTypeMap,
  offerSubServicesMap,
  ogImageMap,
} from "@/config/services";
import { resolveInLanguage } from "@/utils/schemaIds";

export function createServiceSchema(
  slugVal: string,
  langVal: string,
  titleVal: string,
  descVal: string,
  _homeLabel: string = "Home",
  _servicesLabel: string = "Services",
) {
  const inLang = resolveInLanguage(langVal, `services/${slugVal}`);
  const canonicalUrl = `https://webabc.ir/${langVal}/services/${slugVal}/`;
  const founderPersonId = `https://webabc.ir/${langVal}/about/ali-bakhtiari/#person`;
  const founderName =
    langVal === "fa"
      ? "علی بختیاری"
      : langVal === "ar"
        ? "علي بختياري"
        : "Ali Bakhtiari";
  const founderJobTitle =
    langVal === "fa"
      ? "بنیان‌گذار و معمار ارشد وب و سئو"
      : langVal === "ar"
        ? "المؤسس ومهندس الويب والسيو الرئيسي"
        : "Founder & Principal Web/SEO Engineer";

  const selectedType =
    serviceTypeMap[slugVal]?.[langVal] ||
    serviceTypeMap[slugVal]?.en ||
    "Digital Services";
  const offersList = offerSubServicesMap[slugVal]?.[langVal] ||
    offerSubServicesMap[slugVal]?.en || [
      "Professional Consultation",
      "Custom Implementation",
    ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: titleVal,
        description: descVal,
        inLanguage: inLang,
        dateModified: "2026-12-16",
        author: {
          "@id": founderPersonId,
        },
        isPartOf: {
          "@id": `https://webabc.ir/${langVal}/#website`,
        },
        mainEntity: {
          "@id": `${canonicalUrl}#service`,
        },
        keywords: offersList.join(", "),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".aeo-quick-answer"],
        },
      },
      {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        name: titleVal,
        description: descVal,
        url: canonicalUrl,
        image: `https://webabc.ir${ogImageMap[slugVal] || "/images/og/services/web-development.webp"}`,
        serviceType: selectedType,
        category: serviceTypeMap[slugVal]?.en || "Digital Services",
        audience: {
          "@type": "BusinessAudience",
          audienceType: "Small to medium-sized businesses and startups",
        },
        provider: {
          "@id": "https://webabc.ir/#organization",
        },
        areaServed: [
          { "@type": "City", name: "Tehran" },
          { "@type": "City", name: "Dubai" },
          { "@type": "City", name: "Muscat" },
          { "@type": "City", name: "Riyadh" },
          { "@type": "City", name: "Abu Dhabi" },
          { "@type": "City", name: "Qazvin" },
          { "@type": "AdministrativeArea", name: "Worldwide" },
        ],
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          url: canonicalUrl,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${titleVal} Solutions`,
          itemListElement: offersList.map((offerName) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: offerName,
            },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": founderPersonId,
        name: founderName,
        jobTitle: founderJobTitle,
        url: `https://webabc.ir/${langVal}/about/ali-bakhtiari/`,
        worksFor: {
          "@id": "https://webabc.ir/#organization",
        },
        knowsAbout: [
          "Technical SEO",
          "Answer Engine Optimization (AEO)",
          "Generative Engine Optimization (GEO)",
          "Core Web Vitals Optimization",
          "Multilingual Web Architecture",
        ],
      },
    ],
  };
}
