
// ============================================================================
// THESCAYWAY — CENTRAL CONTENT REPOSITORY
// Replace any sample adventures, recipes, photographs, or artworks below with
// your own personal entries, local image paths (/images/...), or URLs.
// ============================================================================

export const SITE_META = {
  brand: 'TheSCAYWay',
  tagline: 'Find Your Way. Follow the Wild.',
  subtitle: 'Field Notes on Ridgelines, Campfire Provisions, Light & Watercolor',
  author: 'TheSCAYWay Journal',
  socials: {
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    pinterest: 'https://pinterest.com',
  },
};

export const QUOTES = [
  {
    text: 'In every walk with nature one receives far more than he seeks.',
    author: 'John Muir',
  },
  {
    text: 'Look deep into nature, and then you will understand everything better.',
    author: 'Albert Einstein',
  },
  {
    text: 'The mountains are calling and I must go, to listen to the cedar wind and sketch the light.',
    author: 'TheSCAYWay Field Note',
  },
];

export const ADVENTURES = [
  {
    id: 'adv-1',
    title: 'Above the Cloudline: Traverse of Mount Pulag Ambangeg–Akiki',
    category: 'Hiking & Trekking',
    location: 'Benguet, Cordillera Central',
    elevation: '2,928 MASL',
    distance: '18.4 km',
    duration: '2 Days / 1 Night',
    difficulty: 'Challenging',
    season: 'Dry Season (Feb)',
    coverImage:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=1400&q=80',
    ],
    excerpt:
      'Ascending through mossy cloud forests into golden dwarf bamboo grasslands just as the first violet light broke over the sea of clouds.',
    story: [
      'We stepped onto the steep Akiki trail before dawn, headlamps cutting narrow tunnels through ancient, lichen-draped oak trees. Every switchback gained elevation rapidly, trading humid pine air for the crisp, mineral scent of high-altitude moss.',
      'By mid-afternoon, the canopy opened abruptly onto the golden savanna of the summit ridge. Pitching camp sheltered behind a windswept boulder, we brewed dark mountain coffee while watching cumulus waves roll silently through the valleys below.',
      'At 5:15 AM the following morning, the horizon ignited in amber and rose—a quiet reminder of why slow, deliberate steps uphill always repay the effort.',
    ],
    gearNotes: '3-season windproof tent, 0°C down quilt, trekking poles, micro-filter water bottle.',
  },
  {
    id: 'adv-2',
    title: 'Pine Needle Sanctuary: Solo Hammock Camp by Lake Danum',
    category: 'Camping & Backpacking',
    location: 'Sagada, Mountain Province',
    elevation: '1,650 MASL',
    distance: '6.2 km',
    duration: '2 Days / 1 Night',
    difficulty: 'Moderate',
    season: 'Cool Mist (Nov)',
    coverImage:
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1510312305653-8ed4962ae754?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1400&q=80',
    ],
    excerpt:
      'A minimalist overnight camp slung between Benguet pines, listening to evening rain tap on a silnylon tarp.',
    story: [
      'Sometimes the richest expeditions require fewer kilometers and more stillness. Setting camp along the western ridge of the pine basin, I strung a lightweight gathered-end hammock and an asymmetric tarp before the afternoon mist drifted in.',
      'With camp squared away by four, the rest of the evening belonged to splitting kindling, simmering smoked bacon stew over a small twig stove, and sketching the silhouette of distant limestone karst ridges.',
      'Waking up to sunbeams piercing through woodsmoke and morning fog felt like stepping inside a living oil painting.',
    ],
    gearNotes: 'Ripstop hammock + underquilt, 3x3m silnylon tarp, titanium wood-gas stove, Moleskine watercolor pad.',
  },
  {
    id: 'adv-3',
    title: 'Granite Spires & Glacial Tarns: High Sierra Ridge Loop',
    category: 'Mountain Exploration',
    location: 'Eastern Sierra, California',
    elevation: '3,410 MASL',
    distance: '24.0 km',
    duration: '3 Days / 2 Nights',
    difficulty: 'Challenging',
    season: 'Late Summer (Sep)',
    coverImage:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80',
    ],
    excerpt:
      'Navigating boulder-strewn passes and crystal alpine lakes beneath jagged granite peaks and mirror-still night skies.',
    story: [
      'Above timberline, the landscape strips itself down to essentials: pale granite, cobalt water, and endless sky. Crossing the scree saddle required steady footwork and unhurried breathing in the thin alpine air.',
      'We made camp beside a nameless tarn fed by lingering snowmelt. As twilight cooled the stone, the Milky Way arched cleanly from ridge to ridge, reflected without a ripple on the water.',
    ],
    gearNotes: 'Ultralight 45L pack, bear canister, 24mm f/1.4 prime lens, carbon tripod.',
  },
  {
    id: 'adv-4',
    title: 'Emerald Gorge & Hidden Cascades Trail',
    category: 'Hiking & Trekking',
    location: 'Visayas Highland Reserve',
    elevation: '980 MASL',
    distance: '11.5 km',
    duration: 'Full Day',
    difficulty: 'Easy – Moderate',
    season: 'Year-Round',
    coverImage:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1400&q=80',
    ],
    excerpt:
      'Following river boulders upstream through giant tree ferns to a secluded three-tiered turquoise waterfall.',
    story: [
      'River trails demand a different rhythm—stepping from basalt boulder to mossy root, guided by the growing roar of falling water.',
      'At the upper amphitheater, cool spray misted the surrounding ferns while afternoon sunlight filtered vertically through the canyon canopy.',
    ],
    gearNotes: 'Quick-dry trail shoes, dry bag, ND8 filter for long-exposure water shots.',
  },
];

export const RECIPES_AND_CAMP = [
  {
    id: 'camp-1',
    title: 'Cast-Iron Ember Garlic Herb Flatbread & Charred Steak',
    type: 'Campfire Recipes',
    prepTime: '25 mins',
    cookTime: '15 mins',
    servings: '2 Campers',
    heatSource: 'Hardwood Coals / Cast Iron',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80',
    description:
      'Blistered rosemary flatbread brushed with wildflower honey and garlic butter, paired with ember-seared ribeye strips.',
    ingredients: [
      '250g ribeye or sirloin steak, patted dry and seasoned with coarse sea salt',
      '1.5 cups self-rising flour + pinch of salt',
      '1/2 cup warm water + 1 tbsp olive oil',
      '3 cloves crushed garlic & fresh rosemary sprigs',
      '2 tbsp salted butter for basting',
    ],
    steps: [
      'Rake glowing hardwood coals to one side of the fire ring to create a steady medium-high cooking bed.',
      'Knead flour, water, salt, and olive oil into a supple dough; rest 10 minutes covered in a clean camp towel.',
      'Sear the steak in a preheated cast-iron skillet with butter, garlic, and rosemary for 3 minutes per side. Rest on a wooden board.',
      'Roll dough into thin rounds and blister directly in the dry skillet for 90 seconds per side until puffed and golden.',
    ],
  },
  {
    id: 'camp-2',
    title: 'Miso Shiitake & Smoked Tofu Trail Ramen',
    type: 'Backpacking Meals',
    prepTime: '5 mins',
    cookTime: '8 mins',
    servings: '1–2 Hikers',
    heatSource: 'Ultralight Isobutane Stove',
    image:
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=80',
    description:
      'Lightweight, umami-rich trail dinner that packs under 190 grams dry and restores electrolytes after steep ascents.',
    ingredients: [
      '1 brick air-dried ramen noodles',
      '2 tbsp white & red miso paste (packed in a mini squeeze tube)',
      'Handful of dried shiitake mushroom slices & wakame seaweed',
      '100g vacuum-sealed smoked tofu, cubed',
      '1 tsp toasted sesame oil & chili flakes',
    ],
    steps: [
      'Bring 500ml filtered stream water to a boil with the dried shiitake mushrooms so they rehydrate fully.',
      'Add noodles and smoked tofu; simmer for 3 minutes until tender.',
      'Remove pot from flame before stirring in miso paste (preserves probiotics and aroma), then finish with sesame oil.',
    ],
  },
  {
    id: 'camp-3',
    title: 'Spiced Cardamom Pour-Over & Campfire Skillet Dutch Baby',
    type: 'Outdoor Cooking',
    prepTime: '10 mins',
    cookTime: '18 mins',
    servings: '2 Campers',
    heatSource: 'Camp Stove + Covered Skillet',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    description:
      'Crisp-edged skillet pancake topped with caramelized mountain apples, brewed alongside freshly ground cardamom coffee.',
    ingredients: [
      '3 large eggs (carried in a protective camp egg holder)',
      '1/2 cup whole milk & 1/2 cup all-purpose flour',
      '1 sliced crisp apple + 1 tbsp brown sugar & cinnamon',
      '30g medium-roast coffee beans + 2 crushed green cardamom pods',
    ],
    steps: [
      'Whisk eggs, milk, flour, and a pinch of salt until smooth.',
      'Melt butter in a warm 8-inch skillet, sauté apple slices with brown sugar, then pour batter over top and cover with a lid over low heat for 15 minutes.',
      'Meanwhile, bloom freshly ground coffee and crushed cardamom at 93°C for a fragrant morning pour-over.',
    ],
  },
  {
    id: 'camp-4',
    title: 'Minimalist Rain-Proof Kitchen & Basecamp Setup',
    type: 'Campsite Setups',
    prepTime: '15 mins setup',
    cookTime: 'All-Weather',
    servings: 'Basecamp System',
    heatSource: 'Modular Camp Kitchen',
    image:
      'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=1200&q=80',
    description:
      'How I organize a dry, ergonomic backcountry kitchen triangle: ridgeline tarp, folding aluminum table, and nested cookware.',
    ingredients: [
      '3m x 3m waterproof ripstop tarp pitched in A-frame porch mode',
      'Collapsible aluminum roll-top camp table (680g)',
      'Nested anodized pot set + 8-inch seasoned carbon steel pan',
      '10L gravity water bladder hung at shoulder height',
      'Biodegradable wilderness soap & mesh strainer',
    ],
    steps: [
      'Orient the tarp ridgeline perpendicular to prevailing valley winds for calm burner efficiency.',
      'Keep food prep, water filtration, and stove station within arm’s reach while storing scented items 50m downwind at night.',
      'Leave zero trace: pack out every crumb, cool all fire coals with water until cold to the touch, and scatter cold ash.',
    ],
  },
];

export const PHOTOGRAPHS = [
  {
    id: 'photo-1',
    title: 'First Light Over the Sea of Clouds',
    category: 'Sunrises & Sunsets',
    location: 'Cordillera Summit Ridge',
    camera: '35mm f/1.8 • ISO 100 • 1/250s',
    aspect: 'tall',
    url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=85',
    caption: 'Golden hour spilling across low-lying valley fog minutes after sunrise.',
  },
  {
    id: 'photo-2',
    title: 'Granite Cathedral',
    category: 'Mountains & Landscapes',
    location: 'Alpine Pass',
    camera: '24mm f/4 • ISO 100 • 1/160s',
    aspect: 'wide',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85',
    caption: 'Sharp ridgelines catching the final amber rays of late afternoon.',
  },
  {
    id: 'photo-3',
    title: 'Cathedral of Moss & Cedar',
    category: 'Forests & Trails',
    location: 'Old-Growth Cloud Forest',
    camera: '50mm f/2.0 • ISO 400 • 1/80s',
    aspect: 'tall',
    url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85',
    caption: 'Sunbeams cutting through morning humidity along a quiet forest footpath.',
  },
  {
    id: 'photo-4',
    title: 'Lantern Glow Beneath the Pines',
    category: 'Camping Moments',
    location: 'Pine Basin Camp',
    camera: '35mm f/1.8 • ISO 1600 • 1/15s',
    aspect: 'square',
    url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=85',
    caption: 'Blue hour stillness just after lighting the camp lantern.',
  },
  {
    id: 'photo-5',
    title: 'Veil of the Canyon Falls',
    category: 'Rivers & Waterfalls',
    location: 'Emerald Gorge',
    camera: '24mm f/8 • ISO 64 • 1.5s',
    aspect: 'tall',
    url: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=85',
    caption: 'Silky cascade framed by wet volcanic rock and wild ferns.',
  },
  {
    id: 'photo-6',
    title: 'Watchful Stag in Morning Mist',
    category: 'Wildlife & Nature',
    location: 'Highland Meadow',
    camera: '135mm f/2.8 • ISO 500 • 1/500s',
    aspect: 'wide',
    url: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=1200&q=85',
    caption: 'A quiet encounter at dawn before the meadow fog burned off.',
  },
  {
    id: 'photo-7',
    title: 'Mirror Tarn at Dusk',
    category: 'Mountains & Landscapes',
    location: 'High Sierra Basin',
    camera: '24mm f/5.6 • ISO 100 • 1/30s',
    aspect: 'wide',
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=85',
    caption: 'Zero wind at twilight turning the alpine lake into liquid glass.',
  },
  {
    id: 'photo-8',
    title: 'Embers & Starlight',
    category: 'Camping Moments',
    location: 'Timberline Ridge',
    camera: '24mm f/1.8 • ISO 3200 • 15s',
    aspect: 'tall',
    url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85',
    caption: 'A million stars wheeling slowly above a quiet backcountry camp.',
  },
  {
    id: 'photo-9',
    title: 'Glacial Creek Bend',
    category: 'Rivers & Waterfalls',
    location: 'North Valley Trail',
    camera: '35mm f/4 • ISO 100 • 1/60s',
    aspect: 'square',
    url: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1200&q=85',
    caption: 'Emerald snowmelt winding through mossy river stones.',
  },
];

export const ARTWORKS = [
  {
    id: 'art-1',
    title: 'Morning Mist Over Pine Valley',
    category: 'Landscape Art',
    medium: 'Watercolor & Gouache on 300gsm Cold-Press Cotton',
    dimensions: '11 × 15 in',
    year: '2026',
    image:
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=85',
    inspiration:
      'Painted en plein air from a mossy log at 7:30 AM while fog drifted between three layered pine ridges.',
    behindTheScenes:
      'Started with a wet-on-wet wash of Payne’s gray and yellow ochre to capture atmospheric depth, layering sap green and burnt umber once the paper reached a damp sheen.',
  },
  {
    id: 'art-2',
    title: 'Botanical Study: Highland Ferns & Lichen',
    category: 'Nature Sketches',
    medium: 'Fountain Pen (Waterproof Sepia Ink) & Field Watercolor',
    dimensions: '8 × 10 in (Moleskine Journal)',
    year: '2026',
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=85',
    inspiration:
      'Trailside rest stop study documenting the unfurling fiddleheads and crusty golden lichen growing on trail boulders.',
    behindTheScenes:
      'Sketched directly in ink without pencil underdrawing to preserve spontaneous contour lines, followed by a 6-pan pocket watercolor palette.',
  },
  {
    id: 'art-3',
    title: 'Amber Dusk on Granite Crags',
    category: 'Paintings',
    medium: 'Oil on Linen Panel',
    dimensions: '16 × 20 in',
    year: '2025',
    image:
      'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=1200&q=85',
    inspiration:
      'Studio interpretation of alpenglow hitting granite cliffs twenty minutes after sunset.',
    behindTheScenes:
      'Built up impasto highlights using a palette knife with cadmium orange and titanium white over a warm burnt sienna underpainting.',
  },
  {
    id: 'art-4',
    title: 'The Trail Journal Map & Illustrated Field Guide',
    category: 'Creative Projects',
    medium: 'Hand-Lettered Ink, Watercolor & Archival Print',
    dimensions: '12 × 18 in Fold-Out Map',
    year: '2026',
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85',
    inspiration:
      'Combining cartography, elevation profiles, edible plant notes, and miniature camp vignettes into a single illustrated keepsake.',
    behindTheScenes:
      'Drafted elevation contours from GPS track logs, then hand-inked tiny campsite icons, compass roses, and border flora.',
  },
];
