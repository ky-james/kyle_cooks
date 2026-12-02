// Every dish on the site lives here, in the order they appear on the menu.
// Dishes are grouped by `section` (Soups, Mains...). A new section appears automatically.
//
// blurb:   the one-line description shown in the menu list
// photo:   a web address, or a file in /public (e.g. "/images/chicken-gnocchi-soup.jpg").
//          If it's empty or fails to load, a camera placeholder shows instead.
// flags:   see src/components/Flags.jsx (it, us, mx, vn, cn, jp, gr)
// Ingredient tastes: any of umami, salty, sour, sweet, bitter.

export const dishes = [
  // ───────── Soups ─────────
  {
    id: 'chicken-gnocchi-soup',
    name: 'Chicken Gnocchi Soup',
    section: 'Soups',
    cuisine: 'Italian-American',
    flags: ['it', 'us'],
    photo: '/images/chicken-gnocchi-soup.jpg',
    blurb: 'Creamy potato gnocchi, shredded chicken & wilted spinach.',
    description:
      'Creamy, cozy weeknight soup with pillowy potato gnocchi, shredded chicken, and wilted spinach.',
    recipe: {
      serves: '4',
      time: '40 min',
      ingredients: [
        { text: '1 lb shelf-stable potato gnocchi', tastes: [] },
        { text: '1 lb boneless chicken thighs, diced', tastes: ['umami'] },
        { text: '4 cups chicken stock + 1 cup half-and-half', tastes: ['salty'] },
        { text: '2 stalks celery, 2 carrots, 1 yellow onion', tastes: ['sweet'] },
        { text: '1 parmesan rind + 1/3 cup grated parmesan', tastes: ['umami', 'salty'] },
        { text: '2 big handfuls baby spinach', tastes: ['bitter'] },
        { text: 'Squeeze of fresh lemon juice', tastes: ['sour'] },
      ],
      steps: [
        'Brown diced chicken thighs in olive oil with salt and pepper, then set aside.',
        'Sweat onion, carrots, and celery in the same pot until soft; add garlic and thyme.',
        'Pour in chicken stock, drop in the parmesan rind, and simmer 15 minutes.',
        'Add gnocchi and chicken; simmer 5 minutes until gnocchi float.',
        'Stir in half-and-half, spinach, parmesan, and a squeeze of lemon.',
      ],
      notes:
        'Keeps well for 3 days, though the gnocchi soak up broth—add a splash of stock when reheating.',
    },
  },
  // ───────── Mains ─────────
  {
    id: 'italian-pork-chops-and-vegetables',
    name: 'Italian Pork Chops & Vegetables',
    section: 'Mains',
    cuisine: 'Italian-American',
    flags: ['it', 'us'],
    photo: '/images/italian-pork-chops-and-vegetables.jpg',
    blurb: 'Italian-seasoned pork chops with sweet potato, mushrooms, onion & spinach.',
    description:
      'Herb-seasoned pork chops served with roasted sweet potato and sautéed mushrooms, onion, and spinach.',
    recipe: {
      serves: '2',
      time: '40 min',
      ingredients: [
        { text: '2 pork chops, about 1 inch thick', tastes: ['umami'] },
        { text: '1 medium sweet potato, cut into 1-inch cubes', tastes: ['sweet'] },
        { text: '8 oz mushrooms, sliced', tastes: ['umami'] },
        { text: '1 small yellow onion, thinly sliced', tastes: ['sweet'] },
        { text: '2 cups baby spinach', tastes: ['bitter'] },
        { text: '2 tbsp olive oil + 1 tbsp Italian seasoning', tastes: [] },
        { text: 'Salt and black pepper', tastes: ['salty'] },
      ],
      steps: [
        'Heat the oven to 425°F. Toss sweet potato with 1 tbsp olive oil, 1 tsp Italian seasoning, salt, and pepper; roast for 20–25 minutes until tender.',
        'Season pork chops with the remaining Italian seasoning, salt, and pepper. Sear in a hot skillet with a little oil for 3–4 minutes per side, until they reach 145°F; rest for 3 minutes.',
        'In the same skillet, sauté onion and mushrooms until tender, 5–7 minutes. Stir in spinach until just wilted.',
        'Serve the pork chops with the roasted sweet potato and sautéed vegetables.',
      ],
      notes: 'Use a thermometer to check the pork at its thickest point.',
    },
  },

]