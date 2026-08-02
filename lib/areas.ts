// Zonat e mbulimit reale (18 faqe lokacioni) të grupuara sipas rajonit — shih content/pages/*-ny.json
export const REGIONS: { name: string; areas: { label: string; href: string }[] }[] = [
  { name: "Brooklyn", areas: [{ label: "Brooklyn (HQ)", href: "/contact-us/" }] },
  {
    name: "Queens",
    areas: [
      { label: "Astoria", href: "/astoria-ny/" },
      { label: "Elmhurst", href: "/elmhurst-ny/" },
      { label: "Jamaica", href: "/jamaica-ny/" },
      { label: "Queens", href: "/queens-ny/" },
    ],
  },
  { name: "Manhattan", areas: [{ label: "Manhattan", href: "/manhattan-ny/" }] },
  { name: "Staten Island", areas: [{ label: "Staten Island", href: "/staten-island-ny/" }] },
  { name: "Long Island City", areas: [{ label: "Long Island City", href: "/queens-ny/" }] },
];

export function allAreas(): { label: string; href: string }[] {
  return REGIONS.flatMap((r) => r.areas);
}
