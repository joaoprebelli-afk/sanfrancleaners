import { PRICING } from "@/lib/estimate";
import { EAST_BAY_CITIES, PENINSULA_CITIES, SITE } from "@/lib/site";

export const cleaningBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE.url}/#business`,
  name: SITE.name,
  description: "House and apartment cleaning in San Francisco, the Peninsula and the East Bay: weekly, every two weeks or one time, plus deep and move-out cleans.",
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  image: SITE.ogImage,
  logo: `${SITE.url}/icon-512.png`,
  priceRange: `From $${PRICING.cleaning.base.studio}`,
  address: { "@type": "PostalAddress", addressLocality: "San Francisco", addressRegion: "CA", addressCountry: "US" },
  areaServed: ["San Francisco", ...PENINSULA_CITIES, ...EAST_BAY_CITIES].map((name) => ({ "@type": "City", name })),
  makesOffer: [
    ["House cleaning", "/house-cleaning"],
    ["Deep cleaning", "/deep-cleaning"],
    ["Move-out cleaning", "/move-out-cleaning"],
  ].map(([name, path]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, url: `${SITE.url}${path}` } })),
};

export const service = (name: string, description: string, path: string, areas = ["San Francisco", "San Francisco Peninsula", "East Bay"], price?: number) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  url: `${SITE.url}${path}`,
  provider: { "@type": "LocalBusiness", "@id": `${SITE.url}/#business`, name: SITE.name, telephone: SITE.phone, url: SITE.url },
  areaServed: areas.map((a) => ({ "@type": "Place", name: a })),
  ...(price ? { offers: { "@type": "Offer", priceCurrency: "USD", price, description: `From $${price}` } } : {}),
});

export const crumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...items].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE.url}${path}` })),
});

export const article = (headline: string, description: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline,
  description,
  url: `${SITE.url}${path}`,
  image: SITE.ogImage,
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  author: { "@type": "Organization", name: SITE.name, url: SITE.url },
  publisher: { "@id": `${SITE.url}/#business` },
});

