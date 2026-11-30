import { Dish } from '../types';

export interface SampleMenu {
  id: string;
  name: string;
  cuisine: string;
  tagline: string;
  recommendedStyle: 'Rustic/Dark' | 'Bright/Modern' | 'Social Media';
  rawText: string;
  dishes: Omit<Dish, 'status'>[];
}

export const SAMPLE_MENUS: SampleMenu[] = [
  {
    id: 'italian-osteria',
    name: 'Osteria Del Chianti',
    cuisine: 'Tuscan Artisanal Trattoria',
    tagline: 'Hand-rolled pastas, dry-aged Fiorentina steaks, and rustic wood-fired recipes',
    recommendedStyle: 'Rustic/Dark',
    rawText: `OSTERIA DEL CHIANTI
-- ANTIPASTI --
Burrata Pugliese con Pomodorini: Creamy Pugliese burrata, heirloom confit cherry tomatoes, aged balsamic glaze, hand-torn wild basil, grilled sourdough - $19
Carpaccio di Manzo: Thinly sliced Piedmontese beef tenderloin, shaved Parmigiano-Reggiano, wild arugula, caper berries, white truffle oil - $22

-- PRIMI PIATTI --
Tagliolini al Tartufo Nero: Fresh egg tagliolini pasta, Normandy cultured butter emulsion, shaved Norcia black winter truffle, cracked black pepper - $34
Pappardelle al Cinghiale: Slow-braised Tuscan wild boar ragù, juniper berries, fresh rosemary, hand-cut ribbons of egg pappardelle - $31

-- SECONDI --
Bistecca alla Fiorentina: 38oz Prime dry-aged Porterhouse steak, grilled over Tuscan oak coals, finished with coarse Maldon sea salt, rosemary branches, and cold-pressed extra virgin olive oil - $88
Branzino al Forno: Whole Mediterranean sea bass baked with Meyer lemon wheels, capers, fresh thyme, and roasted fingerling potatoes - $42

-- DOLCI --
Tiramisù Tradizionale: Espresso-soaked Savoiardi ladyfingers, velvety mascarpone cream, Dutch cocoa powder dust, dark chocolate curls - $14`,
    dishes: [
      {
        id: 'sample-1',
        name: 'Burrata Pugliese con Pomodorini',
        category: 'Antipasti',
        description: 'Creamy Pugliese burrata, heirloom confit cherry tomatoes, aged balsamic glaze, hand-torn wild basil, grilled sourdough.',
        price: '$19',
        keyIngredients: ['Burrata cheese', 'Heirloom cherry tomatoes', 'Balsamic glaze', 'Wild basil', 'Charred sourdough'],
        suggestedGarnish: 'Torn basil leaves, coarse flake salt, extra virgin olive oil drizzle',
        platingAdvice: 'Rustic dark earthenware bowl with glossy tomatoes surrounding white burrata sphere',
      },
      {
        id: 'sample-2',
        name: 'Tagliolini al Tartufo Nero',
        category: 'Primi Piatti',
        description: 'Fresh egg tagliolini pasta, Normandy cultured butter emulsion, generous shavings of Norcia black winter truffle.',
        price: '$34',
        keyIngredients: ['Egg tagliolini pasta', 'Black winter truffle shavings', 'Cultured butter sauce', 'Parmigiano-Reggiano'],
        suggestedGarnish: 'Delicate paper-thin black truffle slices, cracked tellicherry pepper',
        platingAdvice: 'Tightly twirled pasta nest in center of warm charcoal ceramic bowl with butter sheen',
      },
      {
        id: 'sample-3',
        name: 'Bistecca alla Fiorentina',
        category: 'Secondi',
        description: '38oz Prime dry-aged Porterhouse steak grilled over oak embers, carved bone-in with coarse Maldon sea salt and rosemary oil.',
        price: '$88',
        keyIngredients: ['Dry-aged Porterhouse steak', 'Charred rosemary sprigs', 'Maldon sea salt crystals', 'Roasted garlic head'],
        suggestedGarnish: 'Singed rosemary branch, flaked finishing salt, extra virgin olive oil',
        platingAdvice: 'Presented on a scorched rustic wooden carving block with glistening pink interior cut',
      },
      {
        id: 'sample-4',
        name: 'Tiramisù Tradizionale',
        category: 'Dolci',
        description: 'Espresso-soaked Savoiardi ladyfingers layered with rich mascarpone mousse, bitter Dutch cocoa powder, and dark chocolate shaving.',
        price: '$14',
        keyIngredients: ['Mascarpone cream', 'Espresso ladyfingers', 'Dutch cocoa powder', 'Dark chocolate curls'],
        suggestedGarnish: 'Fine dusting of dark cocoa, whole roasted espresso bean, mint tip',
        platingAdvice: 'Square layered slice on vintage matte stoneware plate with clean cocoa dust silhouette',
      },
    ],
  },
  {
    id: 'french-bistro',
    name: "L'Atelier Lumière",
    cuisine: 'Contemporary French Haute Cuisine',
    tagline: 'Modern Parisian gastronomy with architectural plating and delicate reductions',
    recommendedStyle: 'Bright/Modern',
    rawText: `L'ATELIER LUMIÈRE
-- ENTRÉES --
Foie Gras Poêlé: Seared Hudson Valley foie gras, spiced brioche toast, caramelized mission figs, port wine reduction - $28
Saint-Jacques Rôties: Pan-seared Hokkaido sea scallops, sunchoke mousseline, crispy prosciutto crumb, Oscietra caviar - $32

-- PLATS PRINCIPAUX --
Magret de Canard Rôti: Pan-roasted Rohan duck breast with crisp honey-lavender skin, baby rainbow beets, blood orange reduction - $44
Flétan de Ligne au Beurre Blanc: Wild line-caught halibut, saffron butter emulsion, sea asparagus, confit fennel bulb - $48
Filet de Bœuf Rossini: Prime Angus tenderloin medallion, black winter truffle sauce, potato purée mousseline - $62

-- DESSERTS --
Soufflé au Grand Marnier: Fluffy warm Grand Marnier soufflé with Madagascar bourbon vanilla bean crème anglaise - $18
Tarte Tatin Déconstruite: Caramelized pink lady apples, cinnamon puff pastry crisps, fleur de sel caramel ice cream - $16`,
    dishes: [
      {
        id: 'sample-5',
        name: 'Saint-Jacques Rôties',
        category: 'Entrées',
        description: 'Pan-seared Hokkaido sea scallops, sunchoke mousseline, crispy prosciutto crumb, Oscietra caviar.',
        price: '$32',
        keyIngredients: ['Hokkaido scallops', 'Golden caramelized sear', 'Sunchoke purée', 'Oscietra caviar', 'Micro herbs'],
        suggestedGarnish: 'Spoonful of black caviar on each scallop, chive oil drops',
        platingAdvice: 'Pristine wide-rim white ceramic plate with artistic purée swoosh and negative space',
      },
      {
        id: 'sample-6',
        name: 'Magret de Canard Rôti',
        category: 'Plats Principaux',
        description: 'Pan-roasted Rohan duck breast with crisp honey-lavender scored skin, rainbow baby beets, and blood orange gastrique.',
        price: '$44',
        keyIngredients: ['Rohan duck breast slices', 'Crispy cross-hatch skin', 'Glazed baby beets', 'Blood orange reduction'],
        suggestedGarnish: 'Micro lavender flowers, glossy citrus sauce dots',
        platingAdvice: 'Fanned duck slices showing rosy medium-rare center on high-key white porcelain',
      },
      {
        id: 'sample-7',
        name: 'Soufflé au Grand Marnier',
        category: 'Desserts',
        description: 'Fluffy warm Grand Marnier soufflé rising high above the ramekin with Madagascar bourbon vanilla bean crème anglaise.',
        price: '$18',
        keyIngredients: ['Risen soufflé top', 'Powdered sugar dust', 'Vanilla crème anglaise pitcher', 'Porcelain ramekin'],
        suggestedGarnish: 'Snow-white confectioners sugar, delicate gold leaf flake',
        platingAdvice: 'Centered on pure marble coaster with tiny silver pitcher pouring vanilla cream',
      },
    ],
  },
  {
    id: 'tokyo-izakaya',
    name: 'Kuroshio Modern Izakaya',
    cuisine: 'Modern Japanese & Robata Grill',
    tagline: 'Charcoal-grilled yakitori, pristine sashimi platters, and vibrant craft cocktails',
    recommendedStyle: 'Social Media',
    rawText: `KUROSHIO ROBATA & SASHIMI
-- SASHIMI & RAW --
Truffle Salmon Carpaccio: Ora King salmon sashimi, yuzu soy vinaigrette, shaved fresh black truffle, edible micro flowers, ikura pearls - $24
A5 Wagyu Nigiri: Lightly torched Miyazaki A5 Wagyu beef, sweet unagi tare glaze, scallion relish, roasted white sesame - $28

-- ROBATAYAKI & MAINS --
Yakitori Trio Skewers: Tare-glazed chicken thigh with Tokyo scallion, grilled over binchotan charcoal with sansho pepper - $18
Miso Black Cod: 72-hour Saikyo white miso marinated black cod, pickled hajikami ginger shoot, charred lime cheek - $42
Chashu Tonkotsu Ramen: 18-hour pork bone broth, springy ramen noodles, braised pork belly roll, ajitsuke tamago egg, nori - $22

-- SWEET --
Matcha Basque Cheesecake: Uji ceremonial matcha burnt cheesecake with creamy molten center and black sesame tuile - $15`,
    dishes: [
      {
        id: 'sample-8',
        name: 'Truffle Salmon Carpaccio',
        category: 'Sashimi & Raw',
        description: 'Ora King salmon sashimi in yuzu ponzu, topped with shaved black truffle, glistening orange ikura pearls, and micro orchids.',
        price: '$24',
        keyIngredients: ['Ora King salmon slices', 'Shaved black truffle', 'Orange ikura salmon roe', 'Yuzu ponzu dressing'],
        suggestedGarnish: 'Micro purple edible flowers, delicate chive batons, gold leaf flake',
        platingAdvice: 'Radial pinwheel layout in a shallow handmade stoneware plate, 90-degree flat lay',
      },
      {
        id: 'sample-9',
        name: 'Chashu Tonkotsu Ramen',
        category: 'Robatayaki & Mains',
        description: 'Silky rich 18-hour tonkotsu broth, hand-crafted noodles, tender rolled chashu pork belly, ramen egg with jammy yolk, menma, and nori sheet.',
        price: '$22',
        keyIngredients: ['Rich milky pork broth', 'Braised chashu pork slices', 'Soft-boiled halved ramen egg', 'Nori sheet', 'Scallions'],
        suggestedGarnish: 'Toasted sesame seeds, finely sliced green scallion curls, chili threads',
        platingAdvice: 'Deep black ceramic ramen bowl, overhead flat lay with bamboo chopsticks and wooden soup spoon',
      },
      {
        id: 'sample-10',
        name: 'Miso Black Cod',
        category: 'Robatayaki & Mains',
        description: 'Saikyo miso glazed Alaskan black cod with caramelized charred edges, pickled pink ginger shoot, and charred lime cheek.',
        price: '$42',
        keyIngredients: ['Alaskan black cod fillet', 'Sweet Saikyo miso glaze', 'Caramelized sear', 'Pickled ginger stem'],
        suggestedGarnish: 'Charred lime half with grill marks, brushed miso glaze shimmer',
        platingAdvice: 'Long rectangular matte black slate dish with bamboo leaf underliner',
      },
    ],
  },
  {
    id: 'smokehouse-bistro',
    name: 'The Copper Kettle Smokehouse',
    cuisine: 'Artisan Smash Burgers & Texas BBQ',
    tagline: 'Craft burgers, 14-hour post oak smoked brisket, and gourmet loaded sides',
    recommendedStyle: 'Rustic/Dark',
    rawText: `THE COPPER KETTLE SMOKEHOUSE
-- BURGERS & CRAFT SANDWICHES --
The Double Copper Smash: Two 4oz Prime beef patties with lacy crispy edges, melted sharp aged cheddar, smoked bacon jam, house pickles, brioche bun - $18
Nashville Hot Crispy Chicken: Double-dredged buttermilk fried chicken thigh, cayenne brown sugar glaze, tangy southern slaw, dill pickles - $19

-- FROM THE SMOKER --
Texas Central Brisket Plate: Half-pound 14-hour post oak smoked beef brisket with peppery dark bark, pickled red onions, jalapenos, Texas toast - $29
Smoked St. Louis Ribs: Half rack slow-smoked pork ribs with bourbon apple glaze and toasted coriander rub - $26

-- SIDES & DESSERT --
Truffle Parmesan Duck Fat Fries: Hand-cut russet fries tossed in rosemary duck fat, white truffle oil, shaved pecorino - $12
Warm Bourbon Pecan Tart: Flaky butter crust, roasted Georgia pecans, Kentucky bourbon caramel, vanilla bean gelato - $14`,
    dishes: [
      {
        id: 'sample-11',
        name: 'The Double Copper Smash',
        category: 'Burgers',
        description: 'Two 4oz Prime beef patties with crispy lacy charred edges, melted aged cheddar draping over sides, smoked bacon jam, shiny toasted brioche bun.',
        price: '$18',
        keyIngredients: ['Double smash beef patties', 'Melted cheddar cascades', 'Smoked bacon jam', 'Toasted golden brioche bun'],
        suggestedGarnish: 'Crinkled house dill pickle spear on top secured with bamboo skewer',
        platingAdvice: 'Rustic blackened metal tray with craft butcher paper and hand-cut fries in background',
      },
      {
        id: 'sample-12',
        name: 'Texas Central Brisket Plate',
        category: 'From The Smoker',
        description: 'Thick slices of 14-hour post oak smoked brisket with deep peppery black bark, rosy pink smoke ring, and rendering glistening fat.',
        price: '$29',
        keyIngredients: ['Sliced beef brisket flat & point', 'Peppery dark bark crust', 'Pink smoke ring', 'Pickled red onions', 'Pickled jalapeno slices'],
        suggestedGarnish: 'Coarse black pepper rub, fresh sprig of flat parsley',
        platingAdvice: 'Vintage galvanized aluminum barbecue platter with brown butcher paper and smoke mist',
      },
    ],
  },
];
