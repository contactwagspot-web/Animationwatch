export interface WatchProduct {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  priceNumeric: number;
  image: string;
  reference: string;
  caliber: string;
  caseMaterial: string;
  diameter: string;
  crystal: string;
  powerReserve: string;
  waterResistance: string;
  strap: string;
  edition: string;
  story: string;
}

export const WATCH_COLLECTION: WatchProduct[] = [
  {
    id: 'chronos-noir',
    name: 'CHRONOS NOIR',
    subtitle: 'Black and gold luxury mechanical watch.',
    price: '$2,499',
    priceNumeric: 2499,
    image: '/src/assets/images/chronos_noir_watch_1797608275925.jpg',
    reference: 'Ref. CH-014.NR',
    caliber: 'Calibre CH-890 Automatic',
    caseMaterial: 'Black DLC Brushed Grade 5 Titanium & 18k Champagne Gold Bezel',
    diameter: '41.0 mm · 10.8 mm thickness',
    crystal: 'Domed Sapphire with Dual Anti-Reflective Coating',
    powerReserve: '72 Hours · 28,800 vph (4 Hz)',
    waterResistance: '100 Meters / 10 ATM',
    strap: 'Hand-Stitched Matte Black Alligator Leather',
    edition: 'Atelier Series',
    story:
      'Sculpted in stealth black DLC titanium and crowned with a brushed 18k champagne gold tachymeter bezel, the CHRONOS NOIR pairs architectural restraint with column-wheel chronograph precision.',
  },
  {
    id: 'chronos-eclipse',
    name: 'CHRONOS ECLIPSE',
    subtitle: 'Silver skeleton automatic watch.',
    price: '$3,199',
    priceNumeric: 3199,
    image: '/src/assets/images/chronos_eclipse_watch_1797608276623.jpg',
    reference: 'Ref. CH-027.EC',
    caliber: 'Calibre CH-912 Openworked Skeleton',
    caseMaterial: 'Brushed 904L Stainless Steel with Beveled Lugs',
    diameter: '40.5 mm · 9.9 mm thickness',
    crystal: 'Box-Domed Sapphire Front & Exhibition Caseback',
    powerReserve: '72 Hours · 25 Synthetic Ruby Jewels',
    waterResistance: '50 Meters / 5 ATM',
    strap: 'Integrated Brushed 904L Steel Link Bracelet',
    edition: 'Skeleton Series',
    story:
      'Stripped of every unnecessary gram, the CHRONOS ECLIPSE suspends its champagne gold gear train and oscillating balance wheel within hand-chamfered rhodium bridges.',
  },
  {
    id: 'chronos-imperial',
    name: 'CHRONOS IMPERIAL',
    subtitle: 'Premium gold mechanical watch.',
    price: '$4,899',
    priceNumeric: 4899,
    image: '/src/assets/images/chronos_imperial_watch_1797608276371.jpg',
    reference: 'Ref. CH-001.IM',
    caliber: 'Calibre CH-770 Chronometer',
    caseMaterial: 'Solid 18k Champagne Gold, Satin-Brushed Flanks',
    diameter: '39.5 mm · 8.6 mm ultra-thin profile',
    crystal: 'Camaro-Curved Sapphire Crystal',
    powerReserve: '72 Hours · Free-Sprung Balance',
    waterResistance: '50 Meters / 5 ATM',
    strap: 'Hand-Selected Obsidian Alligator with 18k Folding Clasp',
    edition: 'Heritage Series',
    story:
      'Our purest tribute to traditional Genevan dress horology. A deep sunburst obsidian dial meets faceted 18k gold dauphine hands driven by a COSC-certified chronometer caliber.',
  },
];

export const PRECISION_MEDIA = {
  caliberMacro: '/src/assets/images/chronos_precision_caliber_1797608275700.jpg',
  atelierStory: '/src/assets/images/chronos_swiss_atelier_1797608277341.jpg',
};
