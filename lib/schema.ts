import { SITE_URL, SITE_NAME, PHONE, EMAIL } from "./site";

// Adresa + koordinatat reale të HQ (Brooklyn)  nxjerrë nga content/pages/contact-us.json
// (icon-box "Find Us") dhe embed-i i Google Maps po aty.
const ADDRESS = {
  streetAddress: "530 83rd St",
  addressLocality: "Brooklyn",
  addressRegion: "NY",
  postalCode: "11209",
  addressCountry: "US",
};
const GEO = { latitude: 40.622957, longitude: -74.024402 };
const GOOGLE_MAPS_URL = "https://www.google.com/maps?cid=18255031662204915150";
const TEL_E164 = `+1${PHONE.replace(/\D/g, "")}`;

// Qyteti/shteti për secilën nga 18 faqet e lokacioneve (content/pages/*-ny.json).
// Shënim: 2 faqe (jersey-city-ny, roof-replacement-newark-ny) e kanë titullin/tekstin
// e dukshëm gabimisht "NY" (trashëguar nga siti i vjetër WP  Newark/Jersey City janë
// në NJ) — schema këtu përdor shtetin gjeografikisht të saktë, i pavarur nga ai gabim
// i dukshëm te teksti. Shih diskutimin me userin (2026-08-15) para se ta "korrigjosh"
// tekstin e dukshëm; kjo skedë s'e prek atë tekst.
const LOCATION_AREA: Record<string, { city: string; state: string }> = {
  "astoria-ny": { city: "Astoria", state: "NY" },
  "basement-waterproofing-staten-island-ny": { city: "Staten Island", state: "NY" },
  "elmhurst-ny": { city: "Elmhurst", state: "NY" },
  "flat-roof-queens-ny": { city: "Queens", state: "NY" },
  "flat-roofing-manhattan-ny": { city: "Manhattan", state: "NY" },
  "jamaica-ny": { city: "Jamaica", state: "NY" },
  "jersey-city-ny": { city: "Jersey City", state: "NJ" },
  "long-beach-ny": { city: "Long Beach", state: "NY" },
  "manhattan-ny": { city: "Manhattan", state: "NY" },
  "oceanside-ny": { city: "Oceanside", state: "NY" },
  "queens-ny": { city: "Queens", state: "NY" },
  "roof-inspection-long-beach-ny": { city: "Long Beach", state: "NY" },
  "roof-installation-harrison-ny": { city: "Harrison", state: "NY" },
  "roof-replacement-newark-ny": { city: "Newark", state: "NJ" },
  "staten-island-ny": { city: "Staten Island", state: "NY" },
  "waterproofing-long-beach-ny": { city: "Long Beach", state: "NY" },
  "waterproofing-manhattan-ny": { city: "Manhattan", state: "NY" },
  "waterproofing-queens-ny": { city: "Queens", state: "NY" },
};

function allServedAreas(): { city: string; state: string }[] {
  const list = [{ city: "Brooklyn", state: "NY" }];
  const seen = new Set(["Brooklyn|NY"]);
  for (const area of Object.values(LOCATION_AREA)) {
    const key = `${area.city}|${area.state}`;
    if (!seen.has(key)) {
      seen.add(key);
      list.push(area);
    }
  }
  return list;
}

/** Schema RoofingContractor  identike kudo (@id i njëjtë), ndryshon vetëm areaServed. */
export function organizationSchema(areaServed?: { city: string; state: string }[]) {
  const areas = areaServed ?? allServedAreas();
  return {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: "Roof ON  NYC Roofing & Waterproofing Experts",
    url: SITE_URL,
    telephone: TEL_E164,
    email: EMAIL,
    image: `${SITE_URL}/img/hero-rooftop.jpg`,
    logo: `${SITE_URL}/img/roofon-icon.png`,
    priceRange: "$$",
    address: { "@type": "PostalAddress", ...ADDRESS },
    geo: { "@type": "GeoCoordinates", ...GEO },
    hasMap: GOOGLE_MAPS_URL,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    areaServed: areas.map((a) => ({
      "@type": "City",
      name: a.city,
      containedInPlace: { "@type": "State", name: a.state },
    })),
  };
}

/** Për faqet e lokacioneve: e njëjta organizatë, areaServed i ngushtuar te ajo qyteti. */
export function locationSchema(slug: string) {
  const area = LOCATION_AREA[slug];
  return organizationSchema(area ? [area] : undefined);
}
