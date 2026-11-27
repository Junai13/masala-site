export type SpiceKind = 'chilli' | 'turmeric' | 'coriander' | 'pepper' | 'cinnamon' | 'cardamom'

export interface Product {
  id: string
  name: string
  /** First line on the jar label (cream). */
  line1: string
  /** Second line on the jar label (gold). */
  line2: string
  /** Powder colour inside the jar. */
  powder: string
  /** Darker shade used for depth, dunes and shadows. */
  powderDeep: string
  description: string
  notes: [string, string, string]
  pairs: string[]
  /** Whole spices that float around the jar for this product. */
  garnish: SpiceKind[]
  netWeight: string
}

export const products: Product[] = [
  {
    id: 'turmeric',
    name: 'Turmeric Powder',
    line1: 'TURMERIC',
    line2: 'POWDER',
    powder: '#e3a21a',
    powderDeep: '#a8650a',
    description:
      'Golden, earthy and warm — the quiet foundation of countless Indian kitchens, giving every curry its sunlit colour.',
    notes: ['Earthy', 'Warm', 'Gently bitter'],
    pairs: ['Dals', 'Curries', 'Rice', 'Golden milk'],
    garnish: ['turmeric'],
    netWeight: '100 g',
  },
  {
    id: 'chilli',
    name: 'Chilli Powder',
    line1: 'CHILLI',
    line2: 'POWDER',
    powder: '#d8461c',
    powderDeep: '#8e1f0b',
    description:
      'Bold colour and a confident heat that wakes up every dish — from a simple tadka to a slow Sunday curry.',
    notes: ['Fiery', 'Vibrant', 'Smoky'],
    pairs: ['Curries', 'Marinades', 'Chutneys', 'Tadka'],
    garnish: ['chilli'],
    netWeight: '100 g',
  },
  {
    id: 'coriander',
    name: 'Coriander Powder',
    line1: 'CORIANDER',
    line2: 'POWDER',
    powder: '#a88d55',
    powderDeep: '#6a5530',
    description:
      'Citrusy, nutty and mellow — the balancing note that ties a masala together and rounds out every gravy.',
    notes: ['Citrus', 'Nutty', 'Mellow'],
    pairs: ['Gravies', 'Sabzis', 'Rasam', 'Spice rubs'],
    garnish: ['coriander'],
    netWeight: '100 g',
  },
  {
    id: 'garam-masala',
    name: 'Garam Masala',
    line1: 'GARAM',
    line2: 'MASALA',
    powder: '#7a4526',
    powderDeep: '#3f2010',
    description:
      'A warming finish of whole spices, roasted, ground and blended for depth — the final flourish of a great curry.',
    notes: ['Warm', 'Aromatic', 'Sweet-spiced'],
    pairs: ['Curries', 'Paneer', 'Kebabs', 'Gravies'],
    garnish: ['cinnamon', 'cardamom', 'pepper'],
    netWeight: '100 g',
  },
  {
    id: 'chicken-masala',
    name: 'Chicken Masala',
    line1: 'CHICKEN',
    line2: 'MASALA',
    powder: '#a9441f',
    powderDeep: '#5e200b',
    description:
      'A rich, layered blend made for slow-cooked chicken curries, roasts and fries with a deep, savoury warmth.',
    notes: ['Robust', 'Savoury', 'Layered'],
    pairs: ['Chicken curry', 'Roasts', 'Pepper fry', 'Gravies'],
    garnish: ['chilli', 'pepper', 'cinnamon'],
    netWeight: '100 g',
  },
  {
    id: 'biryani-masala',
    name: 'Biryani Masala',
    line1: 'BIRYANI',
    line2: 'MASALA',
    powder: '#93522a',
    powderDeep: '#4d2610',
    description:
      'Fragrant, festive and royal — a blend built for layered rice, long slow dum and celebrations around the table.',
    notes: ['Fragrant', 'Floral', 'Rich'],
    pairs: ['Biryani', 'Pulao', 'Korma', 'Marinades'],
    garnish: ['cardamom', 'cinnamon', 'pepper'],
    netWeight: '100 g',
  },
  {
    id: 'pepper',
    name: 'Pepper Powder',
    line1: 'PEPPER',
    line2: 'POWDER',
    powder: '#4a4038',
    powderDeep: '#1f1a15',
    description:
      'Sharp, woody heat from black pepper — the original king of spices, made for rasam, soups and pepper fry.',
    notes: ['Pungent', 'Woody', 'Bright'],
    pairs: ['Rasam', 'Soups', 'Pepper fry', 'Eggs'],
    garnish: ['pepper'],
    netWeight: '100 g',
  },
  {
    id: 'sambar',
    name: 'Sambar Powder',
    line1: 'SAMBAR',
    line2: 'POWDER',
    powder: '#bd5a26',
    powderDeep: '#6d2c0e',
    description:
      'Tangy, earthy and comforting — the soul of a South Indian meal, simmered with lentils, tamarind and vegetables.',
    notes: ['Tangy', 'Earthy', 'Comforting'],
    pairs: ['Sambar', 'Kootu', 'Vegetable stews', 'Idli & dosa'],
    garnish: ['chilli', 'coriander', 'pepper'],
    netWeight: '100 g',
  },
]

/** The reference jar is the Chilli Powder, so the experience opens on it. */
export const DEFAULT_PRODUCT_INDEX = 1
