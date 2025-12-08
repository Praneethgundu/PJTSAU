// data.js — single source of truth for units & products
const UNITS = [
  { id: 'hort', title: 'Horticulture Unit', email: 'majjiharika98@gmail.com', phone: '8639494518' },
  { id: 'mush', title: 'Mushroom Unit', email: 'avinashgoud565@gmail.com', phone: '9492390433' },
  { id: 'vermi', title: 'Vermi Compost Unit', email: 'gbhrasagna@gmail.com', phone: ' 94913 71218' },
  { id: 'bio', title: 'Bio Fertilizers Unit', email: 'kumarjarupati@gmail.com', phone: '9182949194' },
  { id: 'corn', title: 'Sweet Corn Unit', email: '-ammupranitha40@gmail.com', phone: '63045 48167' },
  { id: 'med', title: 'Medicinal & Aroma Plants', email: 'akashsahaemailid@gmail.com' , phone: '98498 57995'},
  { id: 'soil', title: 'Soil Health Management', email: 'yeshwanth3851@gmail.com', phone: '+918341024507' },
];
const PRODUCTS = [
  { id: 1, unit: 'hort', name: 'Fresh Tomatoes', price: 40, unitLabel: 'kg' , image: './asssets/Tomato.jpeg', short: 'Bright vine tomatoes' },
  { id: 2, unit: 'hort', name: 'Green Chillies', price: 80, unitLabel: 'kg', image: 'asssets/Green chilli.jpeg', short: 'Spicy and fresh' },
  { id: 3, unit: 'hort', name: 'Seasonal Flowers', price: 60, unitLabel: 'kg', image: 'asssets/Local orange marigold.jpeg', short: 'Decorative seasonal blooms' },
  { id: 4, unit: 'corn', name: 'Sweet Corn (Bunch)', price: 60, unitLabel: 'pc', image: 'asssets/Sweetcorn Desi.jpeg', short: 'Sweet & juicy' },
  { id: 5, unit: 'bio', name: 'Azospirillum biofertilize Pack', price: 50, unitLabel: 'pack', image: 'asssets/Azospirillum biofertilize.jpeg', short: 'Soil enriching' },
  { id: 6, unit: 'bio', name: 'Azotobacter biofertilizer Pack', price: 50, unitLabel: 'pack', image: 'asssets/Azotobacter biofertilizers.jpeg', short: 'Soil enriching' },
  { id: 7, unit: 'bio', name: 'Phosphorus solubilizing biofertilizer Pack', price: 50, unitLabel: 'pack', image: 'asssets/Phosphorus solubilizing biofertilizers.jpeg', short: 'Soil enriching' },
  { id: 8, unit: 'bio', name: 'Potassium releasing biofertilizere Pack', price: 50, unitLabel: 'pack', image: 'asssets/Potassium releasing biofertilizeres.jpeg', short: 'Soil enriching' },
  { id: 9, unit: 'bio', name: 'Rhizobium biofertilizer Pack', price: 50, unitLabel: 'pack', image: 'asssets/Rhizobium biofertilizers.jpeg', short: 'Soil enriching' },
  { id: 10, unit: 'bio', name: 'Zinc solubilizing biofertilizer Pack', price: 50, unitLabel: 'pack', image: 'asssets/Zinc solubilizing biofertilizers.jpeg', short: 'Soil enriching' },
  { id: 11, unit: 'vermi', name: 'Vermi Compost (10kg)', price: 350, unitLabel: 'bag', image: 'asssets/Vermi compost.jpeg', short: 'Organic compost' },
  //{ id: 12, unit: 'mush', name: 'Milky Mushroom', price: 400, unitLabel: 'kg', image: './asssets/Milky Mushroom.jpg', short: 'Mushrooms' },
  { id: 13, unit: 'mush', name: 'Button Mushroom', price: 400, unitLabel: 'kg', image: 'asssets/Button Mushroom.jpeg', short: 'Mushrooms' },
  { 
    id: 14, 
    unit: 'med', 
    name: 'Aloe Vera', 
    price: 250, 
    unitLabel: 'plant', 
    image: 'asssets/Aloe Vera.jpg', 
    short: 'Promotes skin healing and soothes burns.' 
  },

  { 
    id: 15, 
    unit: 'med', 
    name: 'Bryophyllum (Leaf of Life)', 
    price: 250, 
    unitLabel: 'plant', 
    image: 'asssets/Bryophyllum (Leaf of Life).jpg', 
    short: 'Useful for kidney stones and wound healing.' 
  },

  { 
    id: 16, 
    unit: 'med', 
    name: 'Ajwain Plant (Carom Herb)', 
    price: 250, 
    unitLabel: 'plant', 
    image: 'asssets/Ajwain Plant (Carom Herb).jpg', 
    short: 'Relieves indigestion and flatulence.' 
  },

  { 
    id: 17, 
    unit: 'med', 
    name: 'Mint (Maachipatri / Pudina)', 
    price: 250, 
    unitLabel: 'plant', 
    image: 'asssets/Mint (Maachipatri..jpg', 
    short: 'Improves digestion and supports hair growth.' 
  },

  { 
    id: 18, 
    unit: 'med', 
    name: 'Nallaru (Hadjod / Bone Setter Plant)', 
    price: 250, 
    unitLabel: 'plant', 
    image: 'asssets/Nallaru (Hadjod.jpg', 
    short: 'Aids in bone healing and strengthens bones.' 
  },

  { 
    id: 19, 
    unit: 'med', 
    name: 'Rosemary', 
    price: 250, 
    unitLabel: 'plant', 
    image: 'asssets/Rosemary.jpg', 
    short: 'Enhances memory, concentration and hair growth.' 
  },

  { 
    id: 20, 
    unit: 'med', 
    name: 'Brahmi (Saraswathi Plant)', 
    price: 250, 
    unitLabel: 'plant', 
    image: 'asssets/Brahmi (Saraswathi Plant).jpg', 
    short: 'Enhances brain function and reduces anxiety.' 
  },
  { 
    id: 21, 
    unit: 'med', 
    name: 'Tulsi (Holy Basil)', 
    price: 250, 
    unitLabel: 'plant', 
    image: 'asssets/Tulsi (Holy Basil).jpg', 
    short: 'Strengthens respiratory health and boosts immunity.' 
  },
  { 
    id: 22, 
    unit: 'med', 
    name: 'Insulin Plant (Costus igneus)', 
    price: 250, 
    unitLabel: 'plant', 
    image: 'asssets/Insulin Plant (Costus igneus).jpg', 
    short: 'Helps in reducing blood sugar levels naturally.' 
  },
  { 
    id: 23, 
    unit: 'med', 
    name: 'Curry Leaf Plant (Multivitamin Plant)', 
    price: 250, 
    unitLabel: 'plant', 
    image: 'asssets/Curry Leaf Plant (Multivitamin Plant).jpg', 
    short: 'Boosts immunity and improves digestion.' 
  },
  { id: 24, unit: 'soil', name: 'Soil Testing Service', price: 400, unitLabel: 'service', image: 'asssets/Soil Health Management.jpeg', short: 'Complete soil analysis' },
  { id: 25, unit: 'bio', name: 'Phosphate Solubilizing Fungi (TRICHODERMA)', price: 150, unitLabel: '500ml', image: 'asssets/Phosphate Solubilizing Fungi (TRICHODERMA).jpeg', short: 'Soil enriching' },
  { id: 26, unit: 'bio', name: 'RHIZOBIUM', price: 150, unitLabel: '500ml', image: 'asssets/RHIZOBIUM.jpeg', short: 'Soil enriching' },
  { id: 27, unit: 'bio', name: 'AZOSPIRILLUM', price: 150, unitLabel: '500ml', image: 'asssets/AZOSPIRILLUM.jpeg', short: 'Soil enriching' },
  { id: 28, unit: 'bio', name: 'Azotobacter', price: 150, unitLabel: '500ml', image: 'asssets/Azotobacter.jpeg', short: 'Soil enriching' },
  { id: 29, unit: 'bio', name: 'PHOSPHATE SOLUBILIZING BACTERIA (PSB)', price: 150, unitLabel: '500ml', image: 'asssets/PHOSPHATE SOLUBILIZING BACTERIA (PSB).jpeg', short: 'Soil enriching' },
];