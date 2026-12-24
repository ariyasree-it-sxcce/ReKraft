export type MaterialKey = 'Wood' | 'Plastic' | 'Metal' | 'Fabric';
export type ConditionKey = 'Good' | 'Moderate' | 'Damaged';
export type PageView = 'home' | 'studio' | 'explore' | 'artisans';

export interface DesignIdea {
  id: string;
  material: MaterialKey;
  name: string;
  desc: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  duration: string;
  minPrice: number;
  maxPrice: number;
  img: string;
  craft: string;
  prepSteps: string[];
  toolsNeeded: string[];
  whyItWorks: string;
}

export interface MaterialProfile {
  key: MaterialKey;
  label: string;
  sampleName: string;
  sampleImg: string;
  defaultCondition: ConditionKey;
  potential: string;
  baseReuse: 'Very High' | 'High' | 'Medium';
  prepByCondition: Record<ConditionKey, string>;
  note: string;
  accentBg: string;
}

export interface ShowcaseStory {
  id: string;
  title: string;
  label: string;
  category: MaterialKey | 'Objects';
  beforeTitle: string;
  afterTitle: string;
  beforeImg: string;
  afterImg: string;
  artisanName: string;
  location: string;
  duration: string;
  savedEstimate: string;
  summary: string;
  processSteps: string[];
}

export interface Artisan {
  id: string;
  name: string;
  craftLabel: string;
  category: MaterialKey;
  location: string;
  rating: number;
  projects: number;
  img: string;
  availability: string;
  turnaround: string;
  bio: string;
  specialties: string[];
  sampleWorks: { title: string; material: string; cost: string; img: string }[];
}

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1100&q=85';

export const TRUST_AVATARS = [
  {
    src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=faces',
    alt: 'Community member Arun',
  },
  {
    src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=faces',
    alt: 'Community member Meera',
  },
  {
    src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=faces',
    alt: 'Community member Vijay',
  },
];

export const MATERIAL_PROFILES: Record<MaterialKey, MaterialProfile> = {
  Wood: {
    key: 'Wood',
    label: 'Solid wood',
    sampleName: 'old-teak-plank.jpg',
    sampleImg:
      'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900&q=85',
    defaultCondition: 'Moderate',
    potential: 'Furniture & home storage',
    baseReuse: 'High',
    prepByCondition: {
      Good: 'Light dusting and natural oil polish',
      Moderate: 'Cleaning and surface sanding',
      Damaged: 'Trim split edges, reinforce joints, and sand',
    },
    note: 'Warm grain and sturdy thickness make reclaimed timber ideal for everyday furniture.',
    accentBg: 'from-[#e7dfd1] to-[#d4c4ae]',
  },
  Plastic: {
    key: 'Plastic',
    label: 'Plastic',
    sampleName: 'unused-storage-containers.jpg',
    sampleImg:
      'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=700&q=85',
    defaultCondition: 'Good',
    potential: 'Organisers & planters',
    baseReuse: 'High',
    prepByCondition: {
      Good: 'Mild soap wash and thorough drying',
      Moderate: 'Washing and checking for hairline cracks',
      Damaged: 'Cut clean sections and smooth rough edges',
    },
    note: 'Clean rigid plastics can be cut, layered, and finished into moisture-safe home organisers.',
    accentBg: 'from-[#dce8e4] to-[#c3d7cf]',
  },
  Metal: {
    key: 'Metal',
    label: 'Metal',
    sampleName: 'aged-iron-frame.jpg',
    sampleImg:
      'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=700&q=80',
    defaultCondition: 'Moderate',
    potential: 'Decor & utility stands',
    baseReuse: 'Very High',
    prepByCondition: {
      Good: 'Wipe down and clear protective coat',
      Moderate: 'Rust removal and surface treatment',
      Damaged: 'Straighten bends, weld seams, and prime',
    },
    note: 'Old frames, rods, and tins offer slim strength perfect for modern shelving and stands.',
    accentBg: 'from-[#dde1df] to-[#c3cbc7]',
  },
  Fabric: {
    key: 'Fabric',
    label: 'Fabric',
    sampleName: 'woven-cotton-bundle.jpg',
    sampleImg:
      'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=700&q=85',
    defaultCondition: 'Good',
    potential: 'Soft furnishings & accessories',
    baseReuse: 'High',
    prepByCondition: {
      Good: 'Gentle wash, press, and sort by weave',
      Moderate: 'Washing and checking fabric strength',
      Damaged: 'Patch weak areas or cut for patchwork panels',
    },
    note: 'Soft natural weaves and leftover drapes bring texture back as cushions, totes, and runners.',
    accentBg: 'from-[#ede4db] to-[#dcc8b6]',
  },
};

export const DESIGN_IDEAS: DesignIdea[] = [
  {
    id: 'wood-coffee-table',
    material: 'Wood',
    name: 'Modern coffee table',
    desc: 'A warm centrepiece for your living space.',
    difficulty: 'Easy',
    duration: '2–3 days',
    minPrice: 1800,
    maxPrice: 3000,
    img: 'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=500&q=80',
    craft: 'Woodwork',
    prepSteps: [
      'Clean dirt and remove old staples or loose nails.',
      'Plane uneven slats so the tabletop sits flush.',
      'Sand progressively from 80 to 220 grit and seal with matte wax.',
    ],
    toolsNeeded: ['Orbital sander', 'Wood clamps', 'Beeswax finish'],
    whyItWorks: 'Highlights original grain character while turning flat offcuts into a centerpiece.',
  },
  {
    id: 'wood-wall-shelves',
    material: 'Wood',
    name: 'Floating wall shelves',
    desc: 'Simple storage with a thoughtful finish.',
    difficulty: 'Easy',
    duration: '1–2 days',
    minPrice: 900,
    maxPrice: 1600,
    img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=500&q=80',
    craft: 'Woodwork',
    prepSteps: [
      'Trim planks to matching wall lengths with clean edges.',
      'Route or drill concealed bracket slots along the rear.',
      'Apply two thin coats of satin oil for easy dusting.',
    ],
    toolsNeeded: ['Mitre saw', 'Drill guide', 'Concealed brackets'],
    whyItWorks: 'Uses narrow or shorter lengths that are often too small for full tables.',
  },
  {
    id: 'wood-plant-stand',
    material: 'Wood',
    name: 'Minimal plant stand',
    desc: 'Give your favourite plants a little lift.',
    difficulty: 'Medium',
    duration: '2 days',
    minPrice: 700,
    maxPrice: 1400,
    img: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&q=80',
    craft: 'Woodwork',
    prepSteps: [
      'Cut four tapered legs and two interlocking cross-rails.',
      'Fit a clean half-lap joint at the center for stability.',
      'Coat with water-resistant varnish to guard against spills.',
    ],
    toolsNeeded: ['Jigsaw', 'Chisel set', 'Exterior varnish'],
    whyItWorks: 'Ideal for leftover beam pieces and brings height to quiet corners.',
  },
  {
    id: 'plastic-self-watering-planter',
    material: 'Plastic',
    name: 'Modular herb planters',
    desc: 'Weatherproof pots for windowsills and balconies.',
    difficulty: 'Easy',
    duration: '1 day',
    minPrice: 450,
    maxPrice: 900,
    img: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&q=80',
    craft: 'Home Decor',
    prepSteps: [
      'Wash containers thoroughly and remove old labels.',
      'Drill clean drainage holes and add a lower drip reservoir.',
      'Finish exteriors with matte textured stone paint.',
    ],
    toolsNeeded: ['Precision cutter', 'Masking tape', 'Matte acrylic spray'],
    whyItWorks: 'Lightweight, rot-proof, and perfectly sized for kitchen herbs.',
  },
  {
    id: 'plastic-desk-organiser',
    material: 'Plastic',
    name: 'Tiered desk organiser',
    desc: 'Calm storage for pens, chargers, and notebooks.',
    difficulty: 'Easy',
    duration: '1–2 days',
    minPrice: 600,
    maxPrice: 1100,
    img: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=500&q=80',
    craft: 'Home Decor',
    prepSteps: [
      'Sort panels and mark straight divider cuts.',
      'Sand cut edges smoothly with fine-grit paper.',
      'Bind compartments together on a clean weighted base.',
    ],
    toolsNeeded: ['Fine saw', 'Heat-safe adhesive', 'Sandpaper'],
    whyItWorks: 'Turns mismatched rigid tubs into one unified desktop station.',
  },
  {
    id: 'plastic-lamp-diffuser',
    material: 'Plastic',
    name: 'Sculptural shade lamp',
    desc: 'Soft diffused light with a woven silhouette.',
    difficulty: 'Medium',
    duration: '2 days',
    minPrice: 1100,
    maxPrice: 1900,
    img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500&q=80',
    craft: 'Home Decor',
    prepSteps: [
      'Slice translucent sheets into uniform interlocking strips.',
      'Assemble strips around a cool-burning LED ring mount.',
      'Check ventilation clearance and secure braided cord.',
    ],
    toolsNeeded: ['Rotary cutter', 'LED cord kit', 'Ruler'],
    whyItWorks: 'Translucent plastics glow warmly when paired with low-heat LED bulbs.',
  },
  {
    id: 'metal-side-table',
    material: 'Metal',
    name: 'Slim hairpin side table',
    desc: 'An airy accent table for sofas or bedsides.',
    difficulty: 'Medium',
    duration: '2–3 days',
    minPrice: 1600,
    maxPrice: 2800,
    img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500&q=80',
    craft: 'Metal & Decor',
    prepSteps: [
      'Wire-brush flaky rust and wipe with degreaser.',
      'Weld or bolt frame corners square and test load.',
      'Prime and spray with two coats of matte charcoal enamel.',
    ],
    toolsNeeded: ['Wire brush', 'Welder / rivets', 'Anti-rust primer'],
    whyItWorks: 'Steel frames support generous weight with a crisp minimal profile.',
  },
  {
    id: 'metal-wall-grid',
    material: 'Metal',
    name: 'Wall utility grid',
    desc: 'Keep tools, notes, and tiny planters in sight.',
    difficulty: 'Easy',
    duration: '1 day',
    minPrice: 800,
    maxPrice: 1400,
    img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=500&q=80',
    craft: 'Metal & Decor',
    prepSteps: [
      'Flatten wire panels and cap sharp perimeter ends.',
      'Degrease thoroughly and apply satin sage or black coat.',
      'Mount with standoff anchors for easy hook clipping.',
    ],
    toolsNeeded: ['Metal snips', 'Spray enamel', 'Wall anchors'],
    whyItWorks: 'Turns discarded racks or grills into custom studio storage.',
  },
  {
    id: 'metal-lantern-pair',
    material: 'Metal',
    name: 'Warm patio lanterns',
    desc: 'Perforated metal light for quiet evenings.',
    difficulty: 'Medium',
    duration: '2 days',
    minPrice: 1000,
    maxPrice: 1700,
    img: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=500&q=80',
    craft: 'Metal & Decor',
    prepSteps: [
      'Sketch subtle geometric patterns around the shell.',
      'Punch clean pinholes and smooth inner burrs.',
      'Finish exterior with heat-safe bronze or matte olive coat.',
    ],
    toolsNeeded: ['Center punch', 'Metal file', 'Heat-safe paint'],
    whyItWorks: 'Even thin scrap canisters cast inviting shadows once patterned.',
  },
  {
    id: 'fabric-cushion-covers',
    material: 'Fabric',
    name: 'Patchwork cushion set',
    desc: 'Layered textures to soften sofas and chairs.',
    difficulty: 'Easy',
    duration: '1–2 days',
    minPrice: 700,
    maxPrice: 1300,
    img: 'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=500&q=85',
    craft: 'Textile Craft',
    prepSteps: [
      'Pre-wash textiles so future shrinking happens evenly.',
      'Arrange contrasting tones into balanced square blocks.',
      'Top-stitch seams and add wooden buttons or an envelope back.',
    ],
    toolsNeeded: ['Sewing machine', 'Fabric shears', 'Pressing iron'],
    whyItWorks: 'Blends small offcuts into warm, cohesive home textiles.',
  },
  {
    id: 'fabric-everyday-tote',
    material: 'Fabric',
    name: 'Heavyweight market tote',
    desc: 'A lined carryall built for daily errands.',
    difficulty: 'Easy',
    duration: '1 day',
    minPrice: 550,
    maxPrice: 1000,
    img: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=500&q=80',
    craft: 'Textile Craft',
    prepSteps: [
      'Select sturdy panels for the outer shell and soft cotton lining.',
      'Reinforce box corners and strap anchors with X-stitching.',
      'Add a hidden inner pocket for keys and cards.',
    ],
    toolsNeeded: ['Walking foot', 'Tailor chalk', 'Cotton webbing'],
    whyItWorks: 'Older denim, curtains, or canvas wear in beautifully over time.',
  },
  {
    id: 'fabric-table-runner',
    material: 'Fabric',
    name: 'Woven table runner',
    desc: 'Quiet handcrafted warmth for your dining table.',
    difficulty: 'Medium',
    duration: '2 days',
    minPrice: 850,
    maxPrice: 1500,
    img: 'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=500&q=80',
    craft: 'Textile Craft',
    prepSteps: [
      'Hem lengthwise strips and press crisp mitred corners.',
      'Join complementary weaves with subtle hand-running stitches.',
      'Finish short edges with braided tassels or clean folds.',
    ],
    toolsNeeded: ['Embroidery needle', 'Fabric pins', 'Steam iron'],
    whyItWorks: 'Gives sentimental sarees, linens, or weaves a daily place at home.',
  },
];

export const SHOWCASE_STORIES: ShowcaseStory[] = [
  {
    id: 'story-wood',
    title: 'Reclaimed timber desk & bench',
    label: 'Wood → Everyday furniture',
    category: 'Wood',
    beforeTitle: 'Unused verandah planks',
    afterTitle: 'Warm home workspace',
    beforeImg:
      'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=900&q=80',
    afterImg:
      'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900&q=85',
    artisanName: 'Arun Kumar',
    location: 'Nagercoil',
    duration: '3 days',
    savedEstimate: '₹4,200 saved vs buying new',
    summary:
      'Five weathered teak planks stacked behind a family home were planed, joined with dowels, and finished in matte beeswax to become a quiet study desk.',
    processSteps: [
      'Sorted planks by thickness and checked for hidden nails.',
      'Lightly planed away sun-faded grain while keeping natural patina.',
      'Sealed with two hand-rubbed coats of food-safe beeswax oil.',
    ],
  },
  {
    id: 'story-objects',
    title: 'Everyday vessels & plant shelf',
    label: 'Objects → Home decor',
    category: 'Objects',
    beforeTitle: 'Forgotten jars & frames',
    afterTitle: 'Calm sunlit vignette',
    beforeImg:
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=700&q=80',
    afterImg:
      'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=700&q=85',
    artisanName: 'Vijay Raj',
    location: 'Thuckalay',
    duration: '2 days',
    savedEstimate: '₹1,650 saved vs buying new',
    summary:
      'Mismatched metal tins and plain ceramic containers were washed, color-balanced with muted mineral finishes, and grouped into a quiet entryway arrangement.',
    processSteps: [
      'Deep-cleaned surfaces and sanded glossy factory coatings.',
      'Applied warm chalky primer in soft cream and forest tones.',
      'Paired with minimal timber risers for visual balance.',
    ],
  },
  {
    id: 'story-fabric',
    title: 'Hand-stitched lounge textiles',
    label: 'Fabric → New favourites',
    category: 'Fabric',
    beforeTitle: 'Leftover cotton drapes',
    afterTitle: 'Soft heirloom cushions',
    beforeImg:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700&q=80',
    afterImg:
      'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=700&q=85',
    artisanName: 'Meera S.',
    location: 'Marthandam',
    duration: '2 days',
    savedEstimate: '₹2,100 saved vs buying new',
    summary:
      'Heavy handloom curtains saved after a renovation were gently washed, matched with contrasting scraps, and sewn into soft everyday cushions and table linens.',
    processSteps: [
      'Evaluated weave durability and cut around sun-bleached folds.',
      'Paired earthy stripes with unbleached cotton piping.',
      'Finished with concealed envelope backs for easy washing.',
    ],
  },
  {
    id: 'story-metal',
    title: 'Refreshed study shelving',
    label: 'Metal → Utility shelving',
    category: 'Metal',
    beforeTitle: 'Rusted storage rack',
    afterTitle: 'Minimal wall display',
    beforeImg:
      'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=700&q=80',
    afterImg:
      'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=700&q=85',
    artisanName: 'Vijay Raj',
    location: 'Thuckalay',
    duration: '2 days',
    savedEstimate: '₹2,900 saved vs buying new',
    summary:
      'A discarded garage frame was stripped of rust, braced cleanly, and finished in satin charcoal to hold books and potted herbs indoors.',
    processSteps: [
      'Removed flaky oxidation with wire brushing and citrus wash.',
      'Welded diagonal braces for wobble-free wall mounting.',
      'Baked two coats of rust-resistant matte enamel.',
    ],
  },
  {
    id: 'story-plastic',
    title: 'Balcony herb trio',
    label: 'Plastic → Garden planters',
    category: 'Plastic',
    beforeTitle: 'Rigid household tubs',
    afterTitle: 'Textured windowsill pots',
    beforeImg:
      'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=700&q=80',
    afterImg:
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=700&q=85',
    artisanName: 'Meera S.',
    location: 'Marthandam',
    duration: '1 day',
    savedEstimate: '₹950 saved vs buying new',
    summary:
      'Clean food-safe containers were trimmed, perforated for drainage, and wrapped in breathable stone-texture paint for a sunlit kitchen sill.',
    processSteps: [
      'Drilled balanced drainage ports across each base.',
      'Lightly scuffed outer walls so matte coating grips permanently.',
      'Nested shallow water trays cut from matching lids.',
    ],
  },
];

export const ARTISANS: Artisan[] = [
  {
    id: 'arun-kumar',
    name: 'Arun Kumar',
    craftLabel: 'Woodwork · Nagercoil',
    category: 'Wood',
    location: 'Nagercoil',
    rating: 4.9,
    projects: 32,
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=180&h=180&fit=crop&crop=faces',
    availability: 'Accepting projects this week',
    turnaround: '2–5 days',
    bio: 'Second-generation carpenter specialising in giving reclaimed teak, doors, and household offcuts a warm, contemporary finish.',
    specialties: ['Reclaimed furniture', 'Wall shelving', 'Natural wax finishes'],
    sampleWorks: [
      {
        title: 'Teak slatted coffee table',
        material: 'Reclaimed wood',
        cost: '₹2,400',
        img: 'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=400&q=80',
      },
      {
        title: 'Minimal floating ledge',
        material: 'Jackfruit timber',
        cost: '₹1,250',
        img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&q=80',
      },
    ],
  },
  {
    id: 'meera-s',
    name: 'Meera S.',
    craftLabel: 'Textile craft · Marthandam',
    category: 'Fabric',
    location: 'Marthandam',
    rating: 4.8,
    projects: 24,
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=180&h=180&fit=crop&crop=faces',
    availability: 'Available next Monday',
    turnaround: '1–4 days',
    bio: 'Textile designer focused on turning sentimental cotton weaves, curtains, and denim scraps into durable soft furnishings.',
    specialties: ['Patchwork cushions', 'Everyday totes', 'Table linens'],
    sampleWorks: [
      {
        title: 'Woven patchwork cushion trio',
        material: 'Cotton curtains',
        cost: '₹1,100',
        img: 'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=400&q=80',
      },
      {
        title: 'Lined everyday tote bag',
        material: 'Upcycled canvas',
        cost: '₹800',
        img: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=400&q=80',
      },
    ],
  },
  {
    id: 'vijay-raj',
    name: 'Vijay Raj',
    craftLabel: 'Metal & decor · Thuckalay',
    category: 'Metal',
    location: 'Thuckalay',
    rating: 4.9,
    projects: 18,
    img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=180&h=180&fit=crop&crop=faces',
    availability: 'Accepting projects this week',
    turnaround: '2–4 days',
    bio: 'Metalworker and maker combining clean weld joints with warm rust-proof coatings to rescue frames, tins, and household hardware.',
    specialties: ['Side table frames', 'Wall utility grids', 'Matte lanterns'],
    sampleWorks: [
      {
        title: 'Minimal wall utility rack',
        material: 'Salvaged steel',
        cost: '₹1,150',
        img: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=400&q=80',
      },
      {
        title: 'Matte balcony planters',
        material: 'Tin & ceramic',
        cost: '₹950',
        img: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&q=80',
      },
    ],
  },
  {
    id: 'kavya-nair',
    name: 'Kavya Nair',
    craftLabel: 'Home objects & plastic · Colachel',
    category: 'Plastic',
    location: 'Colachel',
    rating: 4.8,
    projects: 21,
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=180&h=180&fit=crop&crop=faces',
    availability: 'Open for small batches',
    turnaround: '1–3 days',
    bio: 'Product maker transforming rigid plastic tubs, bottles, and household containers into calm textured planters and desk stations.',
    specialties: ['Modular planters', 'Desk organisers', 'Lamp shades'],
    sampleWorks: [
      {
        title: 'Stone-finish herb planter set',
        material: 'Rigid plastic',
        cost: '₹750',
        img: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&q=80',
      },
      {
        title: 'Layered desk organiser',
        material: 'Upcycled tubs',
        cost: '₹850',
        img: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=400&q=80',
      },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    no: '01',
    title: 'Show what you have',
    desc: 'Upload a photo of unused household material and confirm what it is.',
    detail: 'Supports JPG, PNG, and WEBP up to 10MB. Or tap any sample material chip to explore immediately.',
    cta: 'Open Material Studio',
    actionView: 'studio' as PageView,
  },
  {
    no: '02',
    title: 'Discover what’s possible',
    desc: 'Explore thoughtful transformation ideas, with details to help you choose.',
    detail: 'Compare difficulty, turnaround days, preparation notes, and indicative local pricing before you start.',
    cta: 'Explore creations',
    actionView: 'explore' as PageView,
  },
  {
    no: '03',
    title: 'Make it happen',
    desc: 'Find a local artisan, review their work and request a quotation.',
    detail: 'Send your selected design straight to a matching maker with one tap and track your saved requests.',
    cta: 'Meet the makers',
    actionView: 'artisans' as PageView,
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
