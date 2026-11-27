/**
 * Real spice photography (Wikimedia Commons, free licences — see
 * photoCredits.ts and the /credits page). Optimised to WebP in two sizes:
 *   /images/photos/<key>.webp      ~1280px wide
 *   /images/photos/<key>-sm.webp   ~640px wide
 *
 * To use your own product photography, drop files with the same names into
 * public/images/photos/ (or add new keys here).
 */
export const photoKeys = [
  'turmeric',
  'chilli',
  'chilli-powder',
  'coriander',
  'pepper',
  'cumin',
  'mustard',
  'cardamom',
  'cinnamon',
  'cloves',
  'fennel',
  'fenugreek',
  'ginger',
  'garam-masala',
  'whole-spices',
  'chicken-curry',
  'mutton-curry',
  'biryani',
  'sambar',
  'rasam',
  'spice-trays',
  'spice-market',
  'chilli-drying',
  'spice-jars',
  'grinding',
  'sorting',
] as const

export type PhotoKey = (typeof photoKeys)[number]

export const photoAlt: Record<PhotoKey, string> = {
  turmeric: 'Turmeric powder in a bowl with whole turmeric roots',
  chilli: 'A heap of sun-dried red chillies',
  'chilli-powder': 'Close-up of red chilli powder',
  coriander: 'Macro photograph of coriander seeds',
  pepper: 'Black peppercorns in a brass bowl',
  cumin: 'Macro photograph of cumin seeds',
  mustard: 'Mustard seeds held in cupped hands',
  cardamom: 'Green cardamom pods in a brass bowl',
  cinnamon: 'Cinnamon sticks with ground cinnamon',
  cloves: 'Macro photograph of whole cloves',
  fennel: 'Fennel seeds spilling from a jar',
  fenugreek: 'Fenugreek seeds on a plate',
  ginger: 'Pieces of sun-dried ginger',
  'garam-masala': 'Ground spices with cinnamon, cardamom and bay leaf',
  'whole-spices': 'Whole spices used in garam masala',
  'chicken-curry': 'A rich chicken curry garnished with coriander',
  'mutton-curry': 'A bowl of mutton curry',
  biryani: 'A plate of fragrant biryani',
  sambar: 'A bowl of sambar with vegetables',
  rasam: 'A bowl of rasam',
  'spice-trays': 'Trays of whole spices and seeds',
  'spice-market': 'A spice stall in an Indian market',
  'chilli-drying': 'Red chillies drying in the sun',
  'spice-jars': 'Jars of spices on a shelf',
  grinding: 'A stone mortar and pestle for grinding spices',
  sorting: 'Dried produce being cleaned and sorted by hand',
}

export const photoSrc = (key: PhotoKey, size: 'lg' | 'sm' = 'lg') => `/images/photos/${key}${size === 'sm' ? '-sm' : ''}.webp`

/** Which photograph represents each product. */
export const productPhoto: Record<string, PhotoKey> = {
  turmeric: 'turmeric',
  chilli: 'chilli',
  coriander: 'coriander',
  pepper: 'pepper',
  cumin: 'cumin',
  mustard: 'mustard',
  cardamom: 'cardamom',
  cinnamon: 'cinnamon',
  cloves: 'cloves',
  fennel: 'fennel',
  fenugreek: 'fenugreek',
  'dry-ginger': 'ginger',
  'garam-masala': 'garam-masala',
  'chicken-masala': 'chicken-curry',
  'mutton-masala': 'mutton-curry',
  'biryani-masala': 'biryani',
  'sambar-masala': 'sambar',
  'rasam-powder': 'rasam',
}
