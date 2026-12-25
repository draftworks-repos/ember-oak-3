import type { AssetName } from './assets';

export type MenuCategory =
  | 'Starters'
  | 'Mains'
  | 'Burger Pizza & Pasta'
  | 'Salads'
  | 'Desserts'
  | 'Drinks';

export type DietType = 'veg' | 'non-veg';
export type SpiceLevel = 'Mild' | 'Medium' | 'Spicy';
export type RecipeDifficulty = 'Easy' | 'Medium' | 'Hard';
export type GalleryCategory = 'Food' | 'Interior' | 'People';

export interface MenuItem {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  diet: DietType;
  spice: SpiceLevel;
  asset: AssetName;
  signature?: boolean;
  guestFavourite?: boolean;
  favouriteDescription?: string;
}

export interface RecipeItem {
  id: string;
  slug: string;
  shortTitle: string;
  title: string;
  excerpt: string;
  description: string;
  asset: AssetName;
  diet: DietType;
  cookTimeMinutes: number;
  cookTimeLabel: string;
  difficulty: RecipeDifficulty;
  servings: number;
  prepTime: string;
  featuredOnHome?: boolean;
  ingredients: string[];
  steps: string[];
  chefNote: string;
}

export interface GalleryItem {
  id: string;
  asset: AssetName;
  title: string;
  caption: string;
  category: GalleryCategory;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Mains',
  'Burger Pizza & Pasta',
  'Salads',
  'Desserts',
  'Drinks',
];

export const SPICE_LEVELS: SpiceLevel[] = ['Mild', 'Medium', 'Spicy'];
export const RECIPE_DIFFICULTIES: RecipeDifficulty[] = ['Easy', 'Medium', 'Hard'];
export const GALLERY_CATEGORIES: GalleryCategory[] = ['Food', 'Interior', 'People'];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'dish-1',
    slug: 'grilled-herb-chicken-platter',
    name: 'Grilled Herb Chicken Platter',
    description:
      'Tender free-range chicken marinated in rosemary, garlic, and citrus zest, chargrilled over live oak embers and served with roasted zucchini.',
    price: 560,
    category: 'Mains',
    diet: 'non-veg',
    spice: 'Medium',
    asset: 'dish_grilled_chicken',
    signature: true,
    guestFavourite: true,
    favouriteDescription:
      'Tender chicken marinated in fresh herbs, chargrilled to smoky perfection.',
  },
  {
    id: 'dish-2',
    slug: 'roasted-vegetable-medley',
    name: 'Roasted Vegetable Medley',
    description:
      'Seasonal bell peppers, heirloom squash, baby eggplant, and cherry tomatoes blistered in the wood oven with olive oil and thyme.',
    price: 410,
    category: 'Mains',
    diet: 'veg',
    spice: 'Mild',
    asset: 'dish_roasted_veg',
    signature: true,
    guestFavourite: true,
    favouriteDescription:
      'A vibrant medley of seasonal vegetables, roasted over an open flame.',
  },
  {
    id: 'dish-3',
    slug: 'smoked-paneer-delight',
    name: 'Smoked Paneer Delight',
    description:
      'House-cut cottage cheese skewers glazed with Kashmiri chili, hung curd, and crushed fenugreek, finished over glowing coals.',
    price: 390,
    category: 'Starters',
    diet: 'veg',
    spice: 'Medium',
    asset: 'dish_paneer',
    signature: true,
    guestFavourite: true,
    favouriteDescription:
      'Soft paneer cubes infused with smoky spice and finished with fresh herbs.',
  },
  {
    id: 'dish-4',
    slug: 'charred-lamb-skewers',
    name: 'Charred Lamb Skewers',
    description:
      'Succulent boneless lamb rested in crushed coriander, black pepper, and ginger, seared fast over hot charcoal with mint chutney.',
    price: 680,
    category: 'Starters',
    diet: 'non-veg',
    spice: 'Spicy',
    asset: 'dish_lamb_skewers',
    signature: true,
  },
  {
    id: 'dish-5',
    slug: 'garden-fresh-salad-bowl',
    name: 'Garden Fresh Salad Bowl',
    description:
      'Crisp greens, cucumber ribbons, heirloom tomatoes, toasted seeds, and avocado tossed in a bright lemon-herb dressing.',
    price: 340,
    category: 'Salads',
    diet: 'veg',
    spice: 'Mild',
    asset: 'dish_salad',
    signature: true,
  },
  {
    id: 'dish-6',
    slug: 'spiced-seafood-platter',
    name: 'Spiced Seafood Platter',
    description:
      'Fire-roasted prawns, mussels, and coastal fish brushed with smoked paprika butter, garlic, and fresh lemon wedges.',
    price: 890,
    category: 'Mains',
    diet: 'non-veg',
    spice: 'Spicy',
    asset: 'dish_seafood',
    signature: true,
  },
  {
    id: 'dish-7',
    slug: 'wood-fired-vegetable-pizza',
    name: 'Wood-Fired Vegetable Pizza',
    description:
      'Hand-stretched sourdough crust blistered at high heat with San Marzano tomato sauce, mozzarella, charred peppers, and basil.',
    price: 520,
    category: 'Burger Pizza & Pasta',
    diet: 'veg',
    spice: 'Mild',
    asset: 'dish_veg_pizza',
    signature: true,
  },
  {
    id: 'dish-8',
    slug: 'classic-butter-chicken',
    name: 'Classic Butter Chicken',
    description:
      'Tandoor-roasted chicken simmered slowly in a velvety tomato, cashew, and kasuri methi gravy finished with cultured butter.',
    price: 580,
    category: 'Mains',
    diet: 'non-veg',
    spice: 'Medium',
    asset: 'dish_butter_chicken',
    signature: true,
    guestFavourite: true,
    favouriteDescription:
      'Velvety spiced tomato gravy folded with smoky tandoor-roasted chicken.',
  },
  {
    id: 'dish-9',
    slug: 'spiced-seafood-skewers',
    name: 'Spiced Seafood Skewers',
    description:
      'Coastal tiger prawns and tender squid threaded with shallots and peppers, flame-seared with house spice rub and lime.',
    price: 640,
    category: 'Starters',
    diet: 'non-veg',
    spice: 'Spicy',
    asset: 'dish_seafood_skewers',
    guestFavourite: true,
    favouriteDescription:
      'Fresh seafood grilled with a bold blend of house spices and citrus.',
  },
  {
    id: 'dish-10',
    slug: 'roasted-tomato-ember-soup',
    name: 'Roasted Tomato Ember Soup',
    description:
      'Slow-charred vine tomatoes blended with roasted garlic, sweet basil, and cracked black pepper, served with toasted sourdough.',
    price: 260,
    category: 'Starters',
    diet: 'veg',
    spice: 'Mild',
    asset: 'menu_soup',
  },
  {
    id: 'dish-11',
    slug: 'tandoori-veg-tikka-platter',
    name: 'Tandoori Veg Tikka Platter',
    description:
      'Assorted florets, bell peppers, baby potatoes, and mushrooms marinated in warm yogurt spices and blistered in the clay oven.',
    price: 370,
    category: 'Starters',
    diet: 'veg',
    spice: 'Medium',
    asset: 'menu_veg_tikka',
  },
  {
    id: 'dish-12',
    slug: 'warm-dark-chocolate-brownie',
    name: 'Warm Dark Chocolate Brownie',
    description:
      'Rich 70% dark chocolate brownie baked to a crisp edge and fudgy center, served warm with toasted walnuts and vanilla cream.',
    price: 290,
    category: 'Desserts',
    diet: 'veg',
    spice: 'Mild',
    asset: 'menu_brownie',
  },
  {
    id: 'dish-13',
    slug: 'cardamom-gulab-jamun',
    name: 'Cardamom Gulab Jamun',
    description:
      'Golden milk-solid dumplings steeped in warm saffron, rosewater, and crushed green cardamom syrup with pistachio slivers.',
    price: 240,
    category: 'Desserts',
    diet: 'veg',
    spice: 'Mild',
    asset: 'menu_gulab_jamun',
  },
  {
    id: 'dish-14',
    slug: 'smoked-citrus-mocktail',
    name: 'Smoked Citrus Mocktail',
    description:
      'Fresh blood orange, pressed lime, ginger reduction, and rosemary sprig topped with crisp sparkling water over hand-cut ice.',
    price: 220,
    category: 'Drinks',
    diet: 'veg',
    spice: 'Mild',
    asset: 'menu_mocktail',
  },
  {
    id: 'dish-15',
    slug: 'kesar-mango-lassi',
    name: 'Kesar Mango Lassi',
    description:
      'Thick house-set yogurt churned with ripe Alphonso mango pulp, a pinch of saffron, and lightly roasted cardamom.',
    price: 190,
    category: 'Drinks',
    diet: 'veg',
    spice: 'Mild',
    asset: 'menu_lassi',
  },
  {
    id: 'dish-16',
    slug: 'ember-grilled-house-burger',
    name: 'Ember-Grilled House Burger',
    description:
      'Juicy flame-grilled patty layered with aged cheddar, caramelized onions, crisp lettuce, and smoky house aioli in a brioche bun.',
    price: 460,
    category: 'Burger Pizza & Pasta',
    diet: 'non-veg',
    spice: 'Medium',
    asset: 'recipe_burger',
  },
  {
    id: 'dish-17',
    slug: 'margherita-hearth-pizza',
    name: 'Margherita Hearth Pizza',
    description:
      'Classic wood-fired flatbread topped with crushed tomatoes, fresh buffalo mozzarella, extra-virgin olive oil, and torn basil.',
    price: 480,
    category: 'Burger Pizza & Pasta',
    diet: 'veg',
    spice: 'Mild',
    asset: 'recipe_pizza',
  },
  {
    id: 'dish-18',
    slug: 'roasted-garlic-cream-pasta',
    name: 'Roasted Garlic Cream Pasta',
    description:
      'Al dente ribbon pasta tossed in slow-roasted garlic cream, aged parmesan, cracked pepper, and fresh garden parsley.',
    price: 440,
    category: 'Burger Pizza & Pasta',
    diet: 'veg',
    spice: 'Mild',
    asset: 'recipe_pasta',
  },
];

export const SIGNATURE_ITEMS = MENU_ITEMS.filter((item) => item.signature).slice(0, 8);
export const GUEST_FAVOURITES = MENU_ITEMS.filter((item) => item.guestFavourite);

export const RECIPES: RecipeItem[] = [
  {
    id: 'rec-1',
    slug: 'burger',
    shortTitle: 'Burger',
    title: 'Ember-Grilled House Burger',
    excerpt: 'A juicy, flame-grilled classic layered with fresh herbs and smoky aioli.',
    description:
      'Our kitchen burger balances crisp charring over high heat with a tender center, balanced by tangy caramelized onions and bright pickles.',
    asset: 'recipe_burger',
    diet: 'non-veg',
    cookTimeMinutes: 35,
    cookTimeLabel: '35 mins',
    difficulty: 'Medium',
    servings: 2,
    prepTime: '15 mins',
    featuredOnHome: true,
    ingredients: [
      '300 g freshly ground lamb or chicken mince',
      '2 soft brioche burger buns, halved',
      '2 slices aged cheddar cheese',
      '1 large red onion, thinly sliced',
      '1 tbsp butter & 1 tsp brown sugar',
      '2 tbsp mayonnaise mixed with ½ tsp smoked paprika and minced garlic',
      'Crisp lettuce leaves, sliced tomato, and dill pickles',
      'Sea salt and freshly cracked black pepper',
    ],
    steps: [
      'Caramelize sliced onions gently in butter with a pinch of salt and brown sugar for 15 minutes until deep golden.',
      'Stir the mayonnaise, smoked paprika, garlic, and a squeeze of lemon together to make the house smoky aioli.',
      'Divide the mince into two loose patties wider than the buns, press a shallow dimple in the center, and season well just before grilling.',
      'Sear the patties over a hot cast-iron pan or grill for 3–4 minutes per side. Top with cheese during the final minute and cover briefly to melt.',
      'Toast the cut sides of the brioche buns until lightly crisp.',
      'Spread aioli on both buns, layer lettuce, tomato, cheesy patty, warm caramelized onions, and pickles. Serve right away.',
    ],
    chefNote:
      'Avoid pressing down on the patties with a spatula while they cook — keeping the juices inside makes all the difference.',
  },
  {
    id: 'rec-2',
    slug: 'pizza',
    shortTitle: 'Pizza',
    title: 'Wood-Fired Margherita Pizza',
    excerpt: "Wood-fired style and topped with Ember & Oak's bright tomato sauce.",
    description:
      'Crisp, airy edges and a soft center achieved at home by preheating a baking stone or cast-iron skillet until screaming hot.',
    asset: 'recipe_pizza',
    diet: 'veg',
    cookTimeMinutes: 45,
    cookTimeLabel: '45 mins',
    difficulty: 'Medium',
    servings: 2,
    prepTime: '25 mins',
    featuredOnHome: true,
    ingredients: [
      '250 g fermented pizza dough ball at room temperature',
      '½ cup crushed San Marzano tomatoes',
      '1 clove garlic, finely grated',
      '150 g fresh mozzarella, torn and patted dry',
      '8–10 fresh basil leaves',
      '1 tbsp extra-virgin olive oil',
      'Pinch of flaky sea salt',
    ],
    steps: [
      'Place a baking steel, pizza stone, or inverted heavy baking sheet in the oven and preheat to the highest setting (250°C+) for 30 minutes.',
      'Combine crushed tomatoes, grated garlic, a pinch of salt, and half the olive oil. Leave uncooked so it stays bright.',
      'Dust a board lightly with semolina or flour and stretch the dough gently from the center outward, leaving a plump outer rim.',
      'Spread a thin layer of tomato sauce over the dough, scatter dried mozzarella evenly, and drizzle with the remaining olive oil.',
      'Transfer to the hot oven surface and bake 7–9 minutes until the crust blisters and the cheese bubbles golden.',
      'Remove immediately, scatter fresh basil leaves over the hot surface, slice, and serve.',
    ],
    chefNote:
      'Patting fresh mozzarella dry on kitchen paper for 10 minutes stops the center of the pizza from turning watery.',
  },
  {
    id: 'rec-3',
    slug: 'pasta',
    shortTitle: 'Pasta',
    title: 'Roasted Garlic Cream Pasta',
    excerpt: 'A rich, comforting favorite made fresh in-house with sweet garlic.',
    description:
      'Slow-roasted garlic mellows into a nutty, buttery paste that coats silky ribbons of pasta with parmesan and bright parsley.',
    asset: 'recipe_pasta',
    diet: 'veg',
    cookTimeMinutes: 25,
    cookTimeLabel: '25 mins',
    difficulty: 'Easy',
    servings: 2,
    prepTime: '10 mins',
    featuredOnHome: true,
    ingredients: [
      '200 g tagliatelle or fettuccine pasta',
      '1 whole head garlic, cloves peeled and lightly crushed',
      '2 tbsp olive oil & 1 tbsp butter',
      '½ cup heavy cream or light cooking cream',
      '60 g grated parmesan cheese',
      '¼ cup starchy pasta cooking water',
      'Freshly cracked black pepper and chopped parsley',
    ],
    steps: [
      'Bring a large pot of generously salted water to a rolling boil and cook the pasta until just shy of al dente.',
      'Meanwhile, warm olive oil and butter in a wide skillet over low heat. Gently cook crushed garlic cloves for 6–8 minutes until soft and fragrant without browning hard.',
      'Pour in the cream and let it simmer softly for 2 minutes, stirring occasionally.',
      'Reserve a cup of pasta cooking water, then lift the pasta straight into the skillet with tongs.',
      'Add grated parmesan and splashes of pasta water, tossing vigorously until the sauce turns glossy and clings to every strand.',
      'Finish with cracked black pepper, fresh parsley, and extra parmesan.',
    ],
    chefNote:
      'Keep the skillet off the direct flame while folding in parmesan so the cheese emulsifies smoothly instead of clumping.',
  },
  {
    id: 'rec-4',
    slug: 'smoked-paneer-tikka',
    shortTitle: 'Paneer Tikka',
    title: 'Smoked Paneer Delight',
    excerpt: 'Charred cottage cheese cubes infused with warm tandoori spices and herb smoke.',
    description:
      'Thick-cut paneer coated in thick spiced yogurt, roasted until edges blister, then scented gently with hot charcoal.',
    asset: 'dish_paneer',
    diet: 'veg',
    cookTimeMinutes: 40,
    cookTimeLabel: '40 mins',
    difficulty: 'Medium',
    servings: 3,
    prepTime: '20 mins',
    ingredients: [
      '300 g firm paneer, cut into large cubes',
      '½ cup thick hung curd (Greek yogurt)',
      '1 tbsp mustard oil or neutral oil',
      '1 tsp Kashmiri red chili powder',
      '½ tsp roasted cumin & ½ tsp garam masala',
      '1 tsp ginger-garlic paste',
      '1 tsp crushed kasuri methi (dried fenugreek)',
      '1 bell pepper & 1 onion cut into squares, lemon wedges',
    ],
    steps: [
      'Whisk hung curd with mustard oil, Kashmiri chili, cumin, garam masala, ginger-garlic paste, kasuri methi, and salt into a thick marinade.',
      'Gently fold in the paneer cubes, bell pepper, and onion so every piece is coated evenly without breaking the paneer. Rest 20 minutes.',
      'Thread alternately onto soaked wooden or metal skewers.',
      'Cook under a hot grill or in a lightly oiled cast-iron pan, turning occasionally until dark charred spots appear on all sides (10–12 minutes).',
      'Optional dhungar smoke: place a tiny glowing charcoal in a steel bowl beside the cooked tikka, drip ½ tsp ghee on top, and cover for 2 minutes.',
      'Brush with melted butter, squeeze fresh lemon, and serve with mint chutney.',
    ],
    chefNote:
      'Using thick hung curd prevents the marinade from dripping off the paneer before it gets a chance to char.',
  },
  {
    id: 'rec-5',
    slug: 'classic-butter-chicken',
    shortTitle: 'Butter Chicken',
    title: 'Classic Butter Chicken',
    excerpt: 'Silky roasted tomato and cashew gravy enveloping smoky grilled chicken.',
    description:
      'Our signature slow-simmered north Indian classic balances subtle acidity from ripe tomatoes with toasted spices and cultured butter.',
    asset: 'dish_butter_chicken',
    diet: 'non-veg',
    cookTimeMinutes: 55,
    cookTimeLabel: '55 mins',
    difficulty: 'Hard',
    servings: 4,
    prepTime: '25 mins',
    ingredients: [
      '500 g boneless chicken thighs, cut into chunks',
      '4 large ripe tomatoes, roughly chopped',
      '15 raw cashews, soaked in warm water',
      '2 tbsp butter & 1 tbsp oil',
      '1 tbsp ginger-garlic paste & 1 tsp Kashmiri chili powder',
      '3 green cardamom pods & 1 bay leaf',
      '¼ cup fresh cream & 1 tsp crushed kasuri methi',
      '1 tsp honey or sugar to balance tomato acidity',
    ],
    steps: [
      'Marinate chicken in yogurt, salt, turmeric, and half the chili powder for 20 minutes, then sear on high heat until lightly charred. Set aside.',
      'In a deep pot, melt half the butter with oil and bloom cardamom pods and bay leaf for 30 seconds.',
      'Add ginger-garlic paste, tomatoes, soaked cashews, remaining chili powder, and a splash of water. Simmer covered 20 minutes until soft.',
      'Remove the bay leaf, cool slightly, and blend until completely silky. Pass through a fine mesh strainer back into the pot.',
      'Bring the strained gravy to a low simmer, stir in remaining butter, honey, kasuri methi, and the seared chicken.',
      'Cook gently for 8–10 minutes, swirl in fresh cream just before serving, and pair with warm naan or jeera rice.',
    ],
    chefNote:
      'Straining the blended tomato-cashew base is the single step that gives restaurant-grade velvet texture.',
  },
  {
    id: 'rec-6',
    slug: 'cardamom-gulab-jamun',
    shortTitle: 'Gulab Jamun',
    title: 'Cardamom Gulab Jamun',
    excerpt: 'Warm milk dumplings soaked in saffron, rosewater, and green cardamom syrup.',
    description:
      'Soft, melt-in-mouth dumplings fried gently on low heat so they cook evenly through to the center before drinking up warm aromatic syrup.',
    asset: 'menu_gulab_jamun',
    diet: 'veg',
    cookTimeMinutes: 30,
    cookTimeLabel: '30 mins',
    difficulty: 'Easy',
    servings: 4,
    prepTime: '15 mins',
    ingredients: [
      '1 cup full-cream milk powder',
      '¼ cup all-purpose flour & pinch of baking soda',
      '2 tbsp ghee, melted',
      '3–4 tbsp warm milk (to bind gently)',
      '1½ cups sugar & 1½ cups water for syrup',
      '4 crushed green cardamom pods, saffron pinch, ½ tsp rosewater',
      'Neutral oil or ghee for frying',
    ],
    steps: [
      'Simmer sugar, water, cardamom pods, and saffron for 8 minutes until slightly sticky (not thick string consistency). Turn off heat and stir in rosewater.',
      'Mix milk powder, flour, and baking soda in a bowl. Rub in melted ghee until crumbly.',
      'Add warm milk a spoonful at a time to bring together a soft, slightly sticky dough without kneading hard.',
      'Rest 5 minutes, grease palms lightly, and roll into smooth crack-free small balls.',
      'Heat frying oil to low-medium and fry balls patiently, swirling the oil constantly so they puff and color evenly to deep amber.',
      'Drain briefly and drop directly into the warm syrup. Let soak at least 30 minutes before serving warm.',
    ],
    chefNote:
      'If oil is too hot, the outside turns dark while the middle stays dense — keep the flame gentle and steady.',
  },
];

export const HOME_FEATURES = [
  {
    id: 'fresh',
    title: 'Fresh Ingredients',
    description: 'Ember & Oak sources fresh, seasonal ingredients.',
    icon: 'leaf' as const,
  },
  {
    id: 'cozy',
    title: 'Cozy Seating',
    description: 'Ember & Oak offers a warm, inviting space designed for comfort.',
    icon: 'armchair' as const,
  },
  {
    id: 'fast',
    title: 'Fast Service',
    description: 'Ember & Oak ensures prompt, attentive table service.',
    icon: 'clock' as const,
  },
  {
    id: 'takeaway',
    title: 'Easy Takeaway',
    description: 'Ember & Oak makes ordering and pickup effortless.',
    icon: 'shopping-bag' as const,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    asset: 'gallery_01',
    title: 'Evening Table Spread',
    caption: 'Warm amber lighting meets freshly plated wood-fired dishes.',
    category: 'Food',
  },
  {
    id: 'gal-2',
    asset: 'gallery_02',
    title: 'Signature Plated Entree',
    caption: 'Slow-cooked flavors presented simply with fresh herbs.',
    category: 'Food',
  },
  {
    id: 'gal-3',
    asset: 'gallery_03',
    title: 'Dining Room Atmosphere',
    caption: 'Comfortable wooden booths dressed for unhurried dinners.',
    category: 'Interior',
  },
  {
    id: 'gal-4',
    asset: 'gallery_04',
    title: 'Shared Plates & Gatherings',
    caption: 'Friends gathered over starters and refreshing pours.',
    category: 'People',
  },
  {
    id: 'gal-5',
    asset: 'gallery_05',
    title: 'Crafted Drink Service',
    caption: 'House mocktails poured crisp over clear ice.',
    category: 'Food',
  },
  {
    id: 'gal-6',
    asset: 'gallery_06',
    title: 'Friends Around the Table',
    caption: 'Evenings filled with conversation and shared favorites.',
    category: 'People',
  },
  {
    id: 'gal-7',
    asset: 'gallery_07',
    title: 'Charcoal & Timber Details',
    caption: 'Natural textures, warm brass glows, and calm geometry.',
    category: 'Interior',
  },
  {
    id: 'gal-8',
    asset: 'gallery_08',
    title: 'Warm Kitchen Hospitality',
    caption: 'Attentive service bringing each course directly from the pass.',
    category: 'People',
  },
  {
    id: 'gal-9',
    asset: 'experience_interior',
    title: 'Main Dining Hall',
    caption: 'High timber beams and crisp table linens set the mood.',
    category: 'Interior',
  },
  {
    id: 'gal-10',
    asset: 'about_dining',
    title: 'Candlelit Booths',
    caption: 'An intimate corner made for celebratory dinners.',
    category: 'Interior',
  },
  {
    id: 'gal-11',
    asset: 'dish_lamb_skewers',
    title: 'Live-Fire Lamb Skewers',
    caption: 'Straight off the charcoal grill with toasted spice crust.',
    category: 'Food',
  },
  {
    id: 'gal-12',
    asset: 'about_chef',
    title: 'Behind the Pass',
    caption: 'Careful plating and final checks before every plate leaves the kitchen.',
    category: 'People',
  },
];

export const ABOUT_VALUES = [
  {
    number: '01',
    title: 'Open-Fire Craft',
    description:
      'Every marinade, dough, and spice rub is built from scratch daily and kissed by real charcoal and seasoned oak wood.',
  },
  {
    number: '02',
    title: 'Honest Produce',
    description:
      'We partner with local growers and trusted markets so vegetables, herbs, and dairy arrive fresh every morning.',
  },
  {
    number: '03',
    title: 'Calm Hospitality',
    description:
      'No rushed tables or noisy gimmicks — just warm lighting, attentive care, and space to savor your company.',
  },
  {
    number: '04',
    title: 'Balanced Spice',
    description:
      'From gentle comforting plates to bold coastal heat, every recipe is tuned so ingredients always stay distinct.',
  },
];

export interface LegalPageContent {
  title: string;
  scriptSubline: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}

export const LEGAL_CONTENT: Record<'privacy' | 'terms' | 'refund-delivery', LegalPageContent> = {
  privacy: {
    title: 'Privacy Policy',
    scriptSubline: 'How We Respect Your Information.',
    updated: 'Last updated: December 2026',
    intro:
      'Ember & Oak values your trust. This policy explains what information is shared when you browse our website, contact us, or request a table booking.',
    sections: [
      {
        heading: 'Information You Choose to Share',
        body: [
          'Our website does not store personal accounts or process online card payments directly. When you submit a reservation request or contact inquiry, the details you enter (name, phone number, preferred date, or message) are prepared to open inside WhatsApp or your own email application.',
          'You remain in full control before sending any message.',
        ],
      },
      {
        heading: 'Basic Technical Data',
        body: [
          'Like most websites, our hosting provider may record anonymous technical logs such as browser type or page requests to keep the site fast and reliable.',
        ],
      },
      {
        heading: 'Questions or Data Requests',
        body: [
          'If you have shared contact information with our team for a booking or catering inquiry and would like it updated or removed, reach out using the email address listed on our Contact page.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    scriptSubline: 'Simple Guidelines for Dining & Orders.',
    updated: 'Last updated: December 2026',
    intro:
      'By using the Ember & Oak website to browse our menu, recipes, or submit a booking request, you agree to the straightforward terms below.',
    sections: [
      {
        heading: 'Menu Availability & Pricing',
        body: [
          'Prices shown on our menu are listed in INR (₹) and may change seasonally or without advance notice. Taxes and packaging charges, where applicable, are confirmed before your order is finalized on WhatsApp or in person.',
        ],
      },
      {
        heading: 'Table Reservations',
        body: [
          'Submitting the booking form prepares a reservation request via WhatsApp. Your table is confirmed once our host replies with confirmation.',
          'We kindly hold confirmed tables for 15 minutes past the reserved time before releasing them to waiting guests.',
        ],
      },
      {
        heading: 'Allergens & Dietary Requests',
        body: [
          'Our kitchen handles dairy, nuts, gluten, and seafood. Please inform our staff clearly about any allergies when placing your order.',
        ],
      },
    ],
  },
  'refund-delivery': {
    title: 'Refund & Delivery Policy',
    scriptSubline: 'Takeaway, Orders & Care.',
    updated: 'Last updated: December 2026',
    intro:
      'We prepare every dish fresh to order. If something arrives incorrect or below our standard, we will work quickly to make it right.',
    sections: [
      {
        heading: 'Takeaway & Local Delivery',
        body: [
          'Orders placed via WhatsApp or phone are confirmed with an estimated preparation time based on kitchen load. Pickup is available during regular opening hours from our main counter.',
          'Where local delivery is arranged, delivery fees and serviceable areas are shared before confirmation.',
        ],
      },
      {
        heading: 'Cancellations',
        body: [
          'Takeaway or delivery orders may be cancelled without charge before the kitchen starts preparation. Once cooking has begun, cancellations may not be eligible for a refund.',
        ],
      },
      {
        heading: 'Issues With Your Order',
        body: [
          'If an item is missing or damaged upon pickup or delivery, please contact us on phone or WhatsApp within 2 hours of receiving your order with a brief note or photo so we can replace the dish or arrange a fair refund.',
        ],
      },
    ],
  },
};
