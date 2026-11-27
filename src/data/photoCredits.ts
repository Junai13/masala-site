import type { PhotoKey } from './photos'

export interface PhotoCredit {
  title: string
  artist: string
  license: string
  licenseUrl: string
  source: string
}

/** Photo credits (Wikimedia Commons). CC BY / CC BY-SA licences require this attribution. */
export const photoCredits: Record<PhotoKey, PhotoCredit> = {
  'turmeric': {"title":"Kunyit Bubuk.jpg","artist":"Herusutimbul","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Kunyit_Bubuk.jpg"},
  'chilli': {"title":"Dried Capsicum annuum-Red Chilli Pepper on Nanglo.jpg","artist":"Sabina Bajracharya","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Dried_Capsicum_annuum-Red_Chilli_Pepper_on_Nanglo.jpg"},
  'chilli-powder': {"title":"Red Chili Powder (Lall Mirch) (49695826571).jpg","artist":"Ajay Suresh from New York, NY, USA","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Red_Chili_Powder_(Lall_Mirch)_(49695826571).jpg"},
  'coriander': {"title":"Coriander Seeds.jpg","artist":"Sanjay Acharya","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Coriander_Seeds.jpg"},
  'pepper': {"title":"Tellicherry Black Peppercorns.jpg","artist":"Misterneedlemouse","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Tellicherry_Black_Peppercorns.jpg"},
  'cumin': {"title":"Dried cumin seeds.jpg","artist":"Fumikas Sagisavas","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Dried_cumin_seeds.jpg"},
  'mustard': {"title":"Mustard seeds 02.jpg","artist":"Rajani Gairshail","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Mustard_seeds_02.jpg"},
  'cardamom': {"title":"Green Cardamom Pods.jpg","artist":"Misterneedlemouse","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Green_Cardamom_Pods.jpg"},
  'cinnamon': {"title":"Ground Cinnamon Powder and a Cinnamon Stick.jpg","artist":"formulatehealth","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Ground_Cinnamon_Powder_and_a_Cinnamon_Stick.jpg"},
  'cloves': {"title":"Cloves from india.jpg","artist":"Challiyan","license":"CC0","licenseUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","source":"https://commons.wikimedia.org/wiki/File:Cloves_from_india.jpg"},
  'fennel': {"title":"Fennel seed.jpg","artist":"Holly Cheng","license":"CC BY-SA 3.0","licenseUrl":"http://creativecommons.org/licenses/by-sa/3.0/","source":"https://commons.wikimedia.org/wiki/File:Fennel_seed.jpg"},
  'fenugreek': {"title":"Fenugreek seeds(মেথি).JPG","artist":"Atudu","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Fenugreek_seeds(%E0%A6%AE%E0%A7%87%E0%A6%A5%E0%A6%BF).JPG"},
  'ginger': {"title":"Dry Ginger 1.jpg","artist":"Piyush Kothari","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Dry_Ginger_1.jpg"},
  'garam-masala': {"title":"Garam Masala new 2008.JPG","artist":"Holger Casselmann","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Garam_Masala_new_2008.JPG"},
  'whole-spices': {"title":"Garam Masala.JPG","artist":"Miansari66","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:Garam_Masala.JPG"},
  'mutton-curry': {"title":"Odia Mutton Curry (Mansha Tarkari).jpg","artist":"Satwik Cuttack","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Odia_Mutton_Curry_(Mansha_Tarkari).jpg"},
  'biryani': {"title":"Shrimp Biriyani.JPG","artist":"Jyothis","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Shrimp_Biriyani.JPG"},
  'rasam': {"title":"Rasam Hot.JPG","artist":"Miansari66","license":"Public domain","licenseUrl":"","source":"https://commons.wikimedia.org/wiki/File:Rasam_Hot.JPG"},
  'spice-trays': {"title":"Darjeeling, India, Indian spices, seeds and nuts.jpg","artist":"Vyacheslav Argenberg","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0","source":"https://commons.wikimedia.org/wiki/File:Darjeeling,_India,_Indian_spices,_seeds_and_nuts.jpg"},
  'spice-market': {"title":"Spice market-India.jpg","artist":"Marc Shandro","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:Spice_market-India.jpg"},
  'chilli-drying': {"title":"Drying Guntur Chilli.jpg","artist":"Dr. Chinchu C.","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0","source":"https://commons.wikimedia.org/wiki/File:Drying_Guntur_Chilli.jpg"},
  'spice-jars': {"title":"New Market spice shops.jpg","artist":"McKay Savage from London, UK","license":"CC BY 2.0","licenseUrl":"https://creativecommons.org/licenses/by/2.0","source":"https://commons.wikimedia.org/wiki/File:New_Market_spice_shops.jpg"},
  'sambar': {"title":"Sambar,Kerala cuisine.jpg","artist":"Samphotography","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Sambar,Kerala_cuisine.jpg"},
  'grinding': {"title":"Thai mortar (stone) and pestle.jpg","artist":"Takeaway","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Thai_mortar_(stone)_and_pestle.jpg"},
  'chicken-curry': {"title":"Homemade chicken tikka masala.jpg","artist":"Rezwalker","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0","source":"https://commons.wikimedia.org/wiki/File:Homemade_chicken_tikka_masala.jpg"},
  'sorting': {"title":"Women sorting dried garlic pods to be ground into garlic powder which is used as spice in Africa 03.jpg","artist":"Chukwukah","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0","source":"https://commons.wikimedia.org/wiki/File:Women_sorting_dried_garlic_pods_to_be_ground_into_garlic_powder_which_is_used_as_spice_in_Africa_03.jpg"},
}
