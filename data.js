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
  { id: 1, unit: 'hort', name: 'Fresh Tomatoes', price: 40, unitLabel: 'kg' , image: 'https://picsum.photos/seed/tomato/600/400', short: 'Bright vine tomatoes' },
  { id: 9, unit: 'mush', name: 'Milky Mushroom', price: 400, unitLabel: 'kg', image: './asssets/Milky Mushroom.jpg', short: 'Mushrooms' },
  { id: 10, unit: 'mush', name: 'Oyster Mushroom', price: 400, unitLabel: 'kg', image: './asssets/oyster-mushroom.jpg', short: 'Mushrooms' },
  { id: 2, unit: 'hort', name: 'Green Chillies', price: 40, unitLabel: 'kg', image: 'https://picsum.photos/seed/chilli/600/400', short: 'Spicy and fresh' },
  { id: 3, unit: 'hort', name: 'Seasonal Flowers', price: 60, unitLabel: 'kg', image: 'https://picsum.photos/seed/flower/600/400', short: 'Decorative seasonal blooms' },
  { id: 4, unit: 'corn', name: 'Sweet Corn (Bunch)', price: 60, unitLabel: 'pc', image: 'https://picsum.photos/seed/corn/600/400', short: 'Sweet & juicy' },
  { id: 5, unit: 'bio', name: 'Bio Fertilizer Pack', price: 250, unitLabel: 'pack', image: 'https://picsum.photos/seed/bio/600/400', short: 'Soil enriching' },
  { id: 6, unit: 'vermi', name: 'Vermi Compost (10kg)', price: 350, unitLabel: 'bag', image: 'https://picsum.photos/seed/vermi/600/400', short: 'Organic compost' },
  { id: 7, unit: 'med', name: 'Aromatic Herb Bundle', price: 120, unitLabel: 'bundle', image: 'https://picsum.photos/seed/herb/600/400', short: 'Medicinal herbs' },
  { id: 8, unit: 'soil', name: 'Soil Testing Service', price: 400, unitLabel: 'service', image: 'https://picsum.photos/seed/soil/600/400', short: 'Complete soil analysis' },
];
