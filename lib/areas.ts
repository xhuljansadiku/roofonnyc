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
  {
    name: "Long Island",
    areas: [
      { label: "Long Beach", href: "/long-beach-ny/" },
      { label: "Oceanside", href: "/oceanside-ny/" },
    ],
  },
  {
    name: "New Jersey",
    areas: [
      { label: "Jersey City", href: "/jersey-city-ny/" },
      { label: "Harrison", href: "/roof-installation-harrison-ny/" },
      { label: "Newark", href: "/roof-replacement-newark-ny/" },
    ],
  },
];

export function allAreas(): { label: string; href: string }[] {
  return REGIONS.flatMap((r) => r.areas);
}
