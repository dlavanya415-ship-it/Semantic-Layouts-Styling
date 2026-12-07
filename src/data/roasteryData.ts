export type ProcessMethod = 'Washed' | 'Natural' | 'Honey';

export interface CoffeeLot {
  id: string;
  name: string;
  origin: string;
  producer: string;
  process: ProcessMethod;
  elevationMasl: string;
  cuppingScore: string;
  tastingNotes: string;
  description: string;
  priceUsd: number;
  weightGrams: number;
  imageSrc: string;
  imageAlt: string;
}

export interface RoasteryMetric {
  value: string;
  label: string;
  detail: string;
}

export interface CraftPillar {
  index: string;
  title: string;
  summary: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_coffee_roastery_1796652500769.jpg',
  alt: 'Interior of Kestrel Roasters in Portland featuring a matte-black drum roaster, pale oak cupping bar, and tall industrial windows in morning daylight.',
};

export const CRAFT_IMAGE = {
  src: '/src/assets/images/craft_cupping_table_1796652502705.jpg',
  alt: 'Roasters evaluating sample trays and ceramic cupping bowls with silver spoons along a timber quality control table.',
};

export const COFFEE_LOTS: CoffeeLot[] = [
  {
    id: 'ethiopia-worka-sakaro',
    name: 'Worka Sakaro Lot 04',
    origin: 'Gedeb, Ethiopia',
    producer: 'Worka Washing Station',
    process: 'Washed',
    elevationMasl: '2,150 masl',
    cuppingScore: '89.25 SCA',
    tastingNotes: 'White jasmine, bergamot peel, Meyer lemon',
    description:
      'High-elevation heirloom cultivars fermented for 48 hours in spring water and dried on raised bamboo beds for crystalline floral clarity.',
    priceUsd: 22,
    weightGrams: 250,
    imageSrc: '/src/assets/images/origin_ethiopia_lot_1796652501181.jpg',
    imageAlt: 'Unbranded matte alabaster coffee bag beside roasted whole beans in a stoneware dish and white jasmine blossoms on limestone.',
  },
  {
    id: 'colombia-finca-el-paraiso',
    name: 'Finca El Paraíso',
    origin: 'Cauca, Colombia',
    producer: 'Diego Samuel Bermúdez',
    process: 'Natural',
    elevationMasl: '1,930 masl',
    cuppingScore: '88.75 SCA',
    tastingNotes: 'Red plum, black tea, cane sugar',
    description:
      'Slow-dried Pink Bourbon cherries roasted with a gentle convective airflow curve to preserve stone-fruit sweetness and clean finish.',
    priceUsd: 24,
    weightGrams: 250,
    imageSrc: '/src/assets/images/origin_colombia_lot_1796652501190.jpg',
    imageAlt: 'Glass pour-over dripper and server filled with amber brewed coffee beside a matte forest-green single-origin pouch on pale oak.',
  },
  {
    id: 'guatemala-la-bolsa',
    name: 'La Bolsa Reserva',
    origin: 'Huehuetenango, Guatemala',
    producer: 'Vides Family Estates',
    process: 'Honey',
    elevationMasl: '1,780 masl',
    cuppingScore: '87.50 SCA',
    tastingNotes: 'Roasted almond, dried apricot, cacao nib',
    description:
      'Yellow honey-processed Caturra grown on limestone slopes. Structured sweetness built for both morning filter brews and syrupy espresso.',
    priceUsd: 20,
    weightGrams: 250,
    imageSrc: '/src/assets/images/origin_guatemala_lot_1796652501815.jpg',
    imageAlt: 'Freshly ground coffee in a speckled ceramic dosing cup next to a kraft paper coffee pouch and brass scoop on concrete.',
  },
];

export const ROASTERY_METRICS: RoasteryMetric[] = [
  {
    value: '24 hrs',
    label: 'Roast-to-Dispatch Window',
    detail: 'Every retail and wholesale parcel ships within one day of roasting.',
  },
  {
    value: '87.5+',
    label: 'SCA Cupping Floor',
    detail: 'Blind-scored weekly across three roasters before green-lot release.',
  },
  {
    value: '100%',
    label: 'Farm-Gate Transparency',
    detail: 'Published FOB pricing averaging 2.4x commodity benchmarks.',
  },
  {
    value: '14 days',
    label: 'Peak Flavor Window',
    detail: 'Nitrogen-flushed valve bags hold aromatics steady through transit.',
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    index: '01',
    title: 'Convective Heat Profiling',
    summary:
      'We roast on a low-emission recirculating fluid-bed drum, emphasizing clean air transfer over scorching conductive steel so terroir reads clearly in the cup.',
  },
  {
    index: '02',
    title: 'Direct Harvest Contracts',
    summary:
      'Ninety percent of our green coffee returns to the same five washing stations and family farms each harvest, supporting multi-year agronomic planning.',
  },
  {
    index: '03',
    title: 'Weekly Production Cadence',
    summary:
      'Green inventory stays climate-controlled at 60% relative humidity and is roasted strictly to order every Tuesday and Friday morning.',
  },
];

export const PARTNER_TESTIMONIAL = {
  quote:
    'Before switching our house espresso and filter bar to Kestrel, our baristas spent three to four shots every morning chasing shifting roast development. Since moving to their Tuesday roast schedule, dial-in holds within two tenths of a second across four hoppers and filter sales rose 28% over two quarters.',
  author: 'Elena Vance',
  role: 'Head Coffee Buyer',
  organization: 'Alder & Pine Cafe, Seattle',
};
