// Every dish on the site lives here, in the order they appear on the menu.
// Dishes are grouped by `section` (Soups, Mains...). A new section appears automatically.
//
// blurb:   the one-line description shown in the menu list
// photo:   a web address, or a file in /public (e.g. "/images/chicken-gnocchi-soup.jpg").
//          If it's empty or fails to load, a camera placeholder shows instead.
// flags:   see src/components/Flags.jsx (it, fr, us, mx, vn, cn, jp, gr)
// Ingredient tastes: any of umami, salty, sour, sweet, bitter.

const publicImage = (filename) => `${import.meta.env.BASE_URL}images/${filename}`

export const dishes = [
  // ───────── Soups ─────────
  {
    id: 'chicken-gnocchi-soup',
    name: 'Chicken Gnocchi Soup',
    section: 'Soups',
    cuisine: 'Italian-American',
    flags: ['it', 'us'],
    photo: publicImage('chicken-gnocchi-soup.jpg'),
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
    photo: publicImage('italian-pork-chops-and-vegetables.jpg'),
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
  {
    id: 'crispy-skin-on-chicken-thighs-and-roast-baby-potatoes',
    name: 'Crispy Skin-On Chicken Thighs + Roast Baby Potatoes',
    section: 'Mains',
    cuisine: 'French technique · Northern/Eastern European flavours · modern home cooking',
    flags: ['fr'],
    photo: publicImage('crispy-skin-on-chicken-thighs-and-roast-baby-potatoes.jpg'),
    blurb: 'Cold-pan crisped chicken thighs with golden roast potatoes and fresh dill.',
    description:
      'French-style cold-pan rendering meets Northern and Eastern European flavors, finished with fresh dill.',
    recipe: {
      time: '35 min',
      ingredients: [
        { text: 'Skin-on, bone-in chicken thighs, patted dry and salted', tastes: ['umami'] },
        { text: 'Baby potatoes, halved', tastes: ['sweet'] },
        { text: 'Fresh dill, chopped', tastes: ['bitter'] },
        { text: 'Salt and pepper', tastes: ['salty'] },
      ],
      steps: [
        'Pat the thighs dry and salt them. Place skin-side down in a cold pan with no oil. Heat to medium and cook undisturbed for 20–25 minutes, until the fat renders and the skin is deep golden and crisp. Flip for the last few minutes, until cooked through.',
        'Meanwhile, heat the oven to 425°F. Roast the halved potatoes cut-side down on a sheet pan for about 30 minutes, until the cut faces are crisp.',
        'Toss the chopped dill over the potatoes after roasting; it burns if added before they go in the oven.',
      ],
      notes:
        'Save the bones in a freezer bag for stock, re-crisp leftover skin in the oven, and save the rendered fat for your next cook. Cook chicken to at least 165°F.',
    },
  },
  {
    id: 'french-green-lentil-stew-with-tofu-and-feta',
    name: 'French Green Lentil Stew with Tofu & Feta',
    section: 'Mains',
    cuisine:
      'French (the lentils) · Mediterranean/Middle Eastern (the spice paste) · Greek (the feta) — a modern fusion',
    flags: ['fr', 'gr'],
    photo: publicImage('french-green-lentil-stew-with-tofu-and-feta.jpg'),
    blurb: 'Puy-style lentils in a warm spice paste, topped with golden tofu and tangy feta.',
    description:
      'French green lentils hold their shape in a fragrant spice paste, with tofu for body and Greek feta for salt and tang.',
    recipe: {
      time: '40 min',
      ingredients: [
        { text: 'About 1 cup French green lentils, rinsed', tastes: ['umami'] },
        { text: 'Potatoes, diced; bell peppers, chopped; 1 can crushed tomatoes', tastes: ['sweet'] },
        {
          text: 'Spice paste: coriander, fennel, anise, white pepper, chili, garlic, lemon zest',
          tastes: [],
        },
        { text: 'Oil, for blooming the spice paste', tastes: [] },
        { text: 'Water or stock, enough to cover', tastes: [] },
        { text: 'Firm tofu, cubed; feta, crumbled', tastes: ['salty'] },
        { text: 'Smoked paprika and lemon juice, to finish', tastes: ['sour'] },
      ],
      steps: [
        'Grind the coriander, fennel, anise, white pepper, chili, garlic, and lemon zest into a spice paste. Bloom it in oil until fragrant.',
        'Add the potatoes, bell peppers, tomatoes, and lentils. Pour in enough water or stock to cover and simmer for 25–30 minutes, until the lentils are tender but still hold their shape.',
        'While the stew simmers, sear the tofu until golden at the edges.',
        'Finish the stew with smoked paprika and a squeeze of lemon. Serve topped with the tofu and crumbled feta.',
      ],
    },
  },
]