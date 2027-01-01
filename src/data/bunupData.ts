export type CategoryKey = "steaks" | "burgers" | "drinks";
export type TransitionStyle = "liquid" | "ember";

export interface SauceInfo {
  name: string;
  color: string;
  accent: string;
}

export interface HeroItem {
  id: string;
  number: string;
  category: CategoryKey;
  categoryLabel: string;
  name: string;
  bgWord: string;
  headline: string;
  description: string;
  image: string;
  ingredients: string[];
  sauce?: SauceInfo;
  price: string;
  calories: string;
  heatOrChill: string;
  transitionStyle: TransitionStyle;
  isDark: boolean;
  shaderColors: {
    base: [number, number, number];
    mid: [number, number, number];
    highlight: [number, number, number];
    accent: [number, number, number];
  };
  ui: {
    bgWordColor: string;
    accentColor: string;
    splashPrimary: string;
    splashSecondary: string;
    glowColor: string;
  };
  particles: {
    shape: "droplet" | "leaf" | "ice" | "ember" | "ring";
    color: string;
    count: number;
  };
}

export interface MenuItem {
  id: string;
  heroId?: string;
  category: CategoryKey;
  name: string;
  tagline: string;
  description: string;
  image?: string;
  ingredients: string[];
  sauce?: SauceInfo;
  price: string;
  badge?: string;
  accentBg: string;
}

export interface TourStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
  cameraMotion: "drone-descent" | "hall-push" | "stairs-up" | "drive-pan" | "exterior-stop";
}

export const BRAND = {
  name: "BUNUP",
  primaryTagline: "Stack It. Flame It. Bunup.",
  secondaryTagline: "Bold Buns, Fire-Kissed Steaks & Ice-Cold Sips.",
  altTagline: "Where Fast Cravings Meet Flame-Grilled Perfection.",
  ashGreen: "#7A8B7A",
  lightYellow: "#F7E9A0",
  contact: {
    name: "Nasir Ahmed",
    email: "nasirshigri789@gmail.com",
    role: "Founder & Brand Contact",
  },
  logos: {
    ash: "/assets/logo/bunup-logo-ash.png",
    cream: "/assets/logo/bunup-logo-cream.png",
    flame: "/assets/logo/bunup-logo-flame.png",
    original: "/assets/logo/Bunup_Logo_AshGreen_LightYellow.png",
  },
  menuCard: "/assets/Bunup_Menu_Card_Three_Column.jpg",
  grillBackdrop: "/assets/architecture/06_Ground_Floor_Dining_Hall_and_Kitchen.jpg",
};

/** Exact cinematic scroll-driven architectural sequence requested */
export const TOUR_STAGES: TourStage[] = [
  {
    id: "drone-view",
    step: "01",
    tag: "Aerial Drone Footage",
    title: "Descending Over Bunup",
    subtitle: "From the Sky Straight to the Flame",
    description:
      "Glide down over the illuminated two-story brick corner as warm smoke rises from the open pit.",
    image: "/assets/architecture/04_Aerial_Drone_View.jpg",
    cameraMotion: "drone-descent",
  },
  {
    id: "dining-kitchen",
    step: "02",
    tag: "Ground Floor · Open Kitchen",
    title: "Dining Hall & Flame Kitchen",
    subtitle: "Where Every Patty & Ribeye Meets Fire",
    description:
      "Step inside the buzzing ground-floor hall where pitmasters sear steaks and smash brioche burgers live.",
    image: "/assets/architecture/06_Ground_Floor_Dining_Hall_and_Kitchen.jpg",
    cameraMotion: "hall-push",
  },
  {
    id: "second-floor",
    step: "03",
    tag: "Up the Stairs · 2nd Floor",
    title: "Ascending to the Sky Terrace",
    subtitle: "Open-Air Rooftop Dining",
    description:
      "Climb the stairs onto the string-lit second-floor terrace — craft coolers in hand, city breeze overhead.",
    image: "/assets/architecture/03_Second_Floor_Terrace_Dining.jpg",
    cameraMotion: "stairs-up",
  },
  {
    id: "drive-through",
    step: "04",
    tag: "Aerial Sweep · Express Lane",
    title: "The Express Drive-Through",
    subtitle: "Crave Loud, Even on the Move",
    description:
      "Sweep across the glowing covered drive-through lane built for piping-hot burgers and ice-cold pours.",
    image: "/assets/architecture/05_Drive_Through_Lane.jpg",
    cameraMotion: "drive-pan",
  },
  {
    id: "exterior-stop",
    step: "05",
    tag: "Final Stop · Flagship Entrance",
    title: "Welcome to Bunup",
    subtitle: "Two-Story Flagship Exterior & Sign",
    description:
      "Settle in front of the iconic glowing Bunup entrance — scroll down to experience our BBQ, Burgers & Drinks.",
    image: "/assets/architecture/02_Two_Story_Exterior_Entrance_Sign.jpg",
    cameraMotion: "exterior-stop",
  },
];

/** Reshuffled Hero Order: 1st BBQ & Steaks -> 2nd Burgers -> 3rd Drinks */
export const HERO_ITEMS: HeroItem[] = [
  // 1. BBQ & STEAKS
  {
    id: "pitmasters-ribeye",
    number: "01",
    category: "steaks",
    categoryLabel: "Grill & BBQ Steaks",
    name: "The Pitmaster's Flame-Grilled Ribeye",
    bgWord: "RIBEYE",
    headline: "OPEN-FLAME SEARED PERFECTION",
    description:
      "Richly marbled boneless ribeye seared over open flames for a smoky crust, basted in roasted garlic-herb butter, served with charred corn, mashed potatoes, and black peppercorn sauce.",
    image: "/assets/steaks/01_The_Pitmasters_Flame_Grilled_Ribeye.png",
    ingredients: [
      "Marbled Ribeye",
      "Garlic-Herb Butter",
      "Charred Corn",
      "Mashed Potatoes",
      "Peppercorn Sauce",
    ],
    sauce: {
      name: "Cracked Black Peppercorn",
      color: "#3B281E",
      accent: "#F7E9A0",
    },
    price: "$32.00",
    calories: "960 kcal",
    heatOrChill: "Open Flame",
    transitionStyle: "ember",
    isDark: true,
    shaderColors: {
      base: [0.07, 0.09, 0.08],
      mid: [0.16, 0.21, 0.17],
      highlight: [0.36, 0.3, 0.2],
      accent: [0.97, 0.91, 0.63],
    },
    ui: {
      bgWordColor: "rgba(247, 233, 160, 0.20)",
      accentColor: "#F7E9A0",
      splashPrimary: "#4A5A4A",
      splashSecondary: "#F7E9A0",
      glowColor: "rgba(122, 139, 122, 0.35)",
    },
    particles: { shape: "ember", color: "#F7E9A0", count: 14 },
  },
  {
    id: "hickory-ny-strip",
    number: "02",
    category: "steaks",
    categoryLabel: "Grill & BBQ Steaks",
    name: "Hickory Smoked BBQ New York Strip",
    bgWord: "STRIP",
    headline: "BROWN-SUGAR RUBBED. HICKORY GLAZED.",
    description:
      "Thick, tender strip steak seasoned with smoky brown-sugar and paprika dry rub, glazed with house hickory BBQ sauce, paired with grilled veggies, steakhouse fries, and mushroom demi-glace.",
    image: "/assets/steaks/02_Hickory_Smoked_BBQ_New_York_Strip.png",
    ingredients: [
      "New York Strip",
      "Paprika Dry Rub",
      "Hickory BBQ Glaze",
      "Steakhouse Fries",
      "Mushroom Demi-Glace",
    ],
    sauce: {
      name: "Mushroom Demi-Glace",
      color: "#4E2A1A",
      accent: "#F59E0B",
    },
    price: "$30.50",
    calories: "910 kcal",
    heatOrChill: "Hickory Sear",
    transitionStyle: "ember",
    isDark: true,
    shaderColors: {
      base: [0.09, 0.07, 0.06],
      mid: [0.25, 0.15, 0.11],
      highlight: [0.46, 0.28, 0.17],
      accent: [0.97, 0.87, 0.56],
    },
    ui: {
      bgWordColor: "rgba(247, 233, 160, 0.20)",
      accentColor: "#F7E9A0",
      splashPrimary: "#7C2D12",
      splashSecondary: "#EA580C",
      glowColor: "rgba(234, 88, 12, 0.32)",
    },
    particles: { shape: "ember", color: "#FB923C", count: 14 },
  },

  // 2. BURGERS & FAST FOOD
  {
    id: "bunup-blaze-burger",
    number: "03",
    category: "burgers",
    categoryLabel: "Flame Burgers",
    name: "The Bunup Blaze Burger",
    bgWord: "BLAZE",
    headline: "STACK IT. FLAME IT. BUNUP.",
    description:
      "Crispy whole-muscle spicy chicken breast fillet topped with shredded iceberg lettuce, melted cheddar, and smoky black pepper mayo on a toasted sesame brioche bun.",
    image: "/assets/food/01_The_Bunup_Blaze_Burger.png",
    ingredients: [
      "Sesame Brioche Bun",
      "Shredded Iceberg",
      "Melted Cheddar",
      "Spicy Chicken Fillet",
      "Black Pepper Mayo",
    ],
    sauce: {
      name: "Smoky Black Pepper Mayo",
      color: "#EFE6D0",
      accent: "#78350F",
    },
    price: "$11.90",
    calories: "680 kcal",
    heatOrChill: "Signature Heat",
    transitionStyle: "ember",
    isDark: true,
    shaderColors: {
      base: [0.1, 0.07, 0.06],
      mid: [0.34, 0.14, 0.07],
      highlight: [0.68, 0.28, 0.1],
      accent: [0.97, 0.82, 0.38],
    },
    ui: {
      bgWordColor: "rgba(247, 233, 160, 0.22)",
      accentColor: "#F7E9A0",
      splashPrimary: "#EA580C",
      splashSecondary: "#FACC15",
      glowColor: "rgba(234, 88, 12, 0.38)",
    },
    particles: { shape: "ember", color: "#FB923C", count: 12 },
  },
  {
    id: "double-smash-melt",
    number: "04",
    category: "burgers",
    categoryLabel: "Flame Burgers",
    name: "Double Smash Melt",
    bgWord: "SMASH",
    headline: "CRISPY EDGES. DOUBLE MELT.",
    description:
      "Two thin, crispy-edged smashed beef patties layered with double American cheese, caramelized onions, dill pickles, and signature house burger sauce.",
    image: "/assets/food/02_Double_Smash_Melt.png",
    ingredients: [
      "Toasted Brioche",
      "Caramelized Onions",
      "Double American Cheese",
      "Double Smash Beef",
      "House Burger Sauce",
    ],
    sauce: {
      name: "Signature House Sauce",
      color: "#E07A38",
      accent: "#FFF3D6",
    },
    price: "$13.50",
    calories: "790 kcal",
    heatOrChill: "Seared Crust",
    transitionStyle: "ember",
    isDark: true,
    shaderColors: {
      base: [0.11, 0.09, 0.07],
      mid: [0.32, 0.22, 0.1],
      highlight: [0.62, 0.42, 0.14],
      accent: [0.97, 0.85, 0.44],
    },
    ui: {
      bgWordColor: "rgba(247, 233, 160, 0.24)",
      accentColor: "#F7E9A0",
      splashPrimary: "#D97706",
      splashSecondary: "#FDE047",
      glowColor: "rgba(217, 119, 6, 0.35)",
    },
    particles: { shape: "ember", color: "#FBBF24", count: 12 },
  },
  {
    id: "smoky-bbq-bacon-stack",
    number: "05",
    category: "burgers",
    categoryLabel: "Flame Burgers",
    name: "Smoky BBQ Bacon Stack",
    bgWord: "SMOKE",
    headline: "HICKORY GLAZED. CRUNCH LOADED.",
    description:
      "Flame-grilled beef patty piled with crispy turkey bacon strips, golden onion rings, sharp cheddar, and rich hickory barbecue glaze.",
    image: "/assets/food/03_Smoky_BBQ_Bacon_Stack.png",
    ingredients: [
      "Golden Onion Rings",
      "Crispy Turkey Bacon",
      "Sharp Cheddar",
      "Flame-Grilled Beef",
      "Hickory BBQ Glaze",
    ],
    sauce: {
      name: "Rich Hickory BBQ Glaze",
      color: "#5C1E10",
      accent: "#F59E0B",
    },
    price: "$14.20",
    calories: "840 kcal",
    heatOrChill: "Hickory Smoke",
    transitionStyle: "ember",
    isDark: true,
    shaderColors: {
      base: [0.09, 0.07, 0.07],
      mid: [0.27, 0.13, 0.1],
      highlight: [0.5, 0.22, 0.14],
      accent: [0.93, 0.65, 0.36],
    },
    ui: {
      bgWordColor: "rgba(247, 233, 160, 0.20)",
      accentColor: "#F7E9A0",
      splashPrimary: "#9A3412",
      splashSecondary: "#F59E0B",
      glowColor: "rgba(180, 83, 9, 0.35)",
    },
    particles: { shape: "ember", color: "#F97316", count: 12 },
  },

  // 3. SIGNATURE DRINKS
  {
    id: "mint-berry-fizz",
    number: "06",
    category: "drinks",
    categoryLabel: "Signature Drinks",
    name: "Mint Berry Fizz",
    bgWord: "BERRY",
    headline: "CRISP GARDEN MEETS CRIMSON CRUSH",
    description:
      "Muddled fresh strawberries and garden mint leaves shaken with zesty lime juice and topped with chilled sparkling lemon-lime soda.",
    image: "/assets/drinks/01_Mint_Berry_Fizz.png",
    ingredients: ["Fresh Strawberries", "Garden Mint", "Zesty Lime", "Sparkling Soda"],
    price: "$6.50",
    calories: "140 kcal",
    heatOrChill: "Ice-Cold Fizz",
    transitionStyle: "liquid",
    isDark: false,
    shaderColors: {
      base: [0.97, 0.87, 0.89],
      mid: [0.94, 0.72, 0.78],
      highlight: [1.0, 0.96, 0.97],
      accent: [0.85, 0.19, 0.32],
    },
    ui: {
      bgWordColor: "rgba(209, 36, 70, 0.88)",
      accentColor: "#C81E42",
      splashPrimary: "#E0244D",
      splashSecondary: "#F9B8C6",
      glowColor: "rgba(224, 36, 77, 0.25)",
    },
    particles: { shape: "droplet", color: "#E0244D", count: 9 },
  },
  {
    id: "tropical-sunset-cooler",
    number: "07",
    category: "drinks",
    categoryLabel: "Signature Drinks",
    name: "Tropical Sunset Cooler",
    bgWord: "SUNSET",
    headline: "SIP THE GOLDEN HOUR",
    description:
      "A layered blend of sweet pineapple juice, tangy orange juice, and a splash of pomegranate grenadine poured over crushed ice.",
    image: "/assets/drinks/02_Tropical_Sunset_Cooler.png",
    ingredients: ["Sweet Pineapple", "Tangy Orange", "Grenadine", "Crushed Ice"],
    price: "$6.90",
    calories: "165 kcal",
    heatOrChill: "Layered Chiller",
    transitionStyle: "liquid",
    isDark: false,
    shaderColors: {
      base: [0.99, 0.91, 0.76],
      mid: [0.98, 0.74, 0.38],
      highlight: [1.0, 0.97, 0.89],
      accent: [0.86, 0.26, 0.16],
    },
    ui: {
      bgWordColor: "rgba(217, 91, 22, 0.88)",
      accentColor: "#D95B16",
      splashPrimary: "#F59E0B",
      splashSecondary: "#DC2626",
      glowColor: "rgba(245, 158, 11, 0.30)",
    },
    particles: { shape: "droplet", color: "#F59E0B", count: 10 },
  },
  {
    id: "ginger-lime-sparkler",
    number: "08",
    category: "drinks",
    categoryLabel: "Signature Drinks",
    name: "Ginger Lime Sparkler",
    bgWord: "SPARK",
    headline: "SHARP GINGER. ELECTRIC LIME.",
    description:
      "Fiery house-made fresh ginger syrup balanced with squeezed lime juice, chilled soda water, and a candied ginger garnish.",
    image: "/assets/drinks/03_Ginger_Lime_Sparkler.png",
    ingredients: ["Fresh Ginger Syrup", "Squeezed Lime", "Chilled Soda", "Candied Ginger"],
    price: "$6.20",
    calories: "120 kcal",
    heatOrChill: "Zesty Sparkler",
    transitionStyle: "liquid",
    isDark: false,
    shaderColors: {
      base: [0.9, 0.94, 0.84],
      mid: [0.73, 0.84, 0.62],
      highlight: [0.97, 0.99, 0.93],
      accent: [0.42, 0.56, 0.31],
    },
    ui: {
      bgWordColor: "rgba(86, 122, 58, 0.88)",
      accentColor: "#4E6E35",
      splashPrimary: "#84B84A",
      splashSecondary: "#D9F0B8",
      glowColor: "rgba(132, 184, 74, 0.28)",
    },
    particles: { shape: "leaf", color: "#5E8B3D", count: 8 },
  },
  {
    id: "blue-lagoon-citrus-chill",
    number: "09",
    category: "drinks",
    categoryLabel: "Signature Drinks",
    name: "Blue Lagoon Citrus Chill",
    bgWord: "LAGOON",
    headline: "GLACIAL CITRUS REFRESHER",
    description:
      "Crisp lemonade swirled with vibrant blue curaçao syrup, fresh lemon wheels, and fizzy club soda over crystal ice.",
    image: "/assets/drinks/04_Blue_Lagoon_Citrus_Chill.png",
    ingredients: ["Crisp Lemonade", "Blue Curaçao", "Lemon Wheels", "Club Soda"],
    price: "$6.75",
    calories: "150 kcal",
    heatOrChill: "Glacial Chill",
    transitionStyle: "liquid",
    isDark: false,
    shaderColors: {
      base: [0.85, 0.95, 0.99],
      mid: [0.55, 0.84, 0.96],
      highlight: [0.95, 0.99, 1.0],
      accent: [0.02, 0.48, 0.78],
    },
    ui: {
      bgWordColor: "rgba(6, 118, 196, 0.85)",
      accentColor: "#0569B3",
      splashPrimary: "#0EA5E9",
      splashSecondary: "#BAE6FD",
      glowColor: "rgba(14, 165, 233, 0.28)",
    },
    particles: { shape: "ice", color: "#0284C7", count: 9 },
  },
  {
    id: "passion-peach-spritz",
    number: "10",
    category: "drinks",
    categoryLabel: "Signature Drinks",
    name: "Passion Peach Spritz",
    bgWord: "SPRITZ",
    headline: "VELVET PEACH. TROPICAL ZING.",
    description:
      "Juicy white peach nectar and tangy passion fruit purée topped with sparkling water and a fragrant sprig of fresh basil.",
    image: "/assets/drinks/05_Passion_Peach_Spritz.png",
    ingredients: ["White Peach Nectar", "Passion Fruit", "Sparkling Water", "Fresh Basil"],
    price: "$6.90",
    calories: "155 kcal",
    heatOrChill: "Botanical Spritz",
    transitionStyle: "liquid",
    isDark: false,
    shaderColors: {
      base: [0.99, 0.92, 0.85],
      mid: [0.98, 0.78, 0.62],
      highlight: [1.0, 0.97, 0.94],
      accent: [0.89, 0.42, 0.2],
    },
    ui: {
      bgWordColor: "rgba(222, 102, 46, 0.88)",
      accentColor: "#D65A24",
      splashPrimary: "#FB923C",
      splashSecondary: "#FED7AA",
      glowColor: "rgba(251, 146, 60, 0.28)",
    },
    particles: { shape: "droplet", color: "#EA580C", count: 8 },
  },
  {
    id: "spiced-tamarind-slush",
    number: "11",
    category: "drinks",
    categoryLabel: "Signature Drinks",
    name: "Spiced Tamarind Slush",
    bgWord: "SPICED",
    headline: "TANGY ROASTED STREET MAGIC",
    description:
      "Sweet-and-tangy roasted tamarind pulp blended with black salt, fresh lime, crushed ice, and a bright hint of ginger ale.",
    image: "/assets/drinks/06_Spiced_Tamarind_Slush.png",
    ingredients: ["Roasted Tamarind", "Black Salt", "Fresh Lime", "Ginger Ale"],
    price: "$6.50",
    calories: "160 kcal",
    heatOrChill: "Tangy Slush",
    transitionStyle: "liquid",
    isDark: true,
    shaderColors: {
      base: [0.16, 0.1, 0.07],
      mid: [0.36, 0.2, 0.11],
      highlight: [0.58, 0.34, 0.16],
      accent: [0.95, 0.68, 0.32],
    },
    ui: {
      bgWordColor: "rgba(247, 233, 160, 0.24)",
      accentColor: "#F7E9A0",
      splashPrimary: "#92400E",
      splashSecondary: "#D97706",
      glowColor: "rgba(217, 119, 6, 0.35)",
    },
    particles: { shape: "droplet", color: "#F59E0B", count: 9 },
  },
  {
    id: "creamy-espresso-chiller",
    number: "12",
    category: "drinks",
    categoryLabel: "Signature Drinks",
    name: "Creamy Espresso Chiller",
    bgWord: "CHILL",
    headline: "GIVE IN TO THE DARK ROAST",
    description:
      "Chilled cold-brew coffee blended with velvety milk, rich dark chocolate drizzle, and vanilla cream over ice.",
    image: "/assets/drinks/07_Creamy_Espresso_Chiller.png",
    ingredients: ["Cold-Brew Espresso", "Velvet Milk", "Dark Chocolate", "Vanilla Cream"],
    price: "$7.20",
    calories: "240 kcal",
    heatOrChill: "Velvet Cold Brew",
    transitionStyle: "liquid",
    isDark: true,
    shaderColors: {
      base: [0.1, 0.08, 0.07],
      mid: [0.24, 0.16, 0.12],
      highlight: [0.46, 0.31, 0.21],
      accent: [0.91, 0.77, 0.57],
    },
    ui: {
      bgWordColor: "rgba(247, 233, 160, 0.20)",
      accentColor: "#F7E9A0",
      splashPrimary: "#3E2723",
      splashSecondary: "#A1887F",
      glowColor: "rgba(186, 134, 88, 0.34)",
    },
    particles: { shape: "ice", color: "#D6B28D", count: 8 },
  },
];

export const FULL_MENU_ITEMS: MenuItem[] = [
  // 1. GRILL & BBQ STEAKS
  {
    id: "st-01",
    heroId: "pitmasters-ribeye",
    category: "steaks",
    name: "The Pitmaster's Flame-Grilled Ribeye",
    tagline: "Garlic-Herb Butter & Peppercorn",
    description:
      "A richly marbled, juicy boneless ribeye cut seared over open flames for a smoky crust, basted in roasted garlic-herb butter, and served with charred corn, mashed potatoes, and cracked black peppercorn sauce.",
    image: "/assets/steaks/01_The_Pitmasters_Flame_Grilled_Ribeye.png",
    ingredients: [
      "Boneless Ribeye",
      "Garlic-Herb Butter",
      "Charred Corn",
      "Mashed Potatoes",
      "Peppercorn Sauce",
    ],
    sauce: {
      name: "Black Peppercorn Sauce",
      color: "#3B281E",
      accent: "#F7E9A0",
    },
    price: "$32.00",
    badge: "Signature Cut",
    accentBg: "#1A1E1B",
  },
  {
    id: "st-02",
    heroId: "hickory-ny-strip",
    category: "steaks",
    name: "Hickory Smoked BBQ New York Strip",
    tagline: "Dry-Rubbed & Hickory Glazed",
    description:
      "A thick, tender strip steak seasoned with a smoky brown-sugar and paprika dry rub, grilled to order, glazed with house hickory BBQ sauce, and paired with grilled seasonal vegetables, steakhouse fries, and mushroom demi-glace.",
    image: "/assets/steaks/02_Hickory_Smoked_BBQ_New_York_Strip.png",
    ingredients: [
      "New York Strip",
      "Paprika Dry Rub",
      "Hickory BBQ Glaze",
      "Steakhouse Fries",
      "Mushroom Demi-Glace",
    ],
    sauce: {
      name: "Mushroom Demi-Glace",
      color: "#4E2A1A",
      accent: "#F59E0B",
    },
    price: "$30.50",
    badge: "Pitmaster's Choice",
    accentBg: "#1F1916",
  },

  // 2. FAST FOOD SELECTION (with signature lower-left sauce for every item)
  {
    id: "ff-01",
    heroId: "bunup-blaze-burger",
    category: "burgers",
    name: "The Bunup Blaze Burger",
    tagline: "Signature Spicy Crunch",
    description:
      "Crispy whole-muscle spicy chicken breast fillet topped with shredded iceberg lettuce, melted cheddar, and smoky black pepper mayo on a toasted sesame brioche bun.",
    image: "/assets/food/01_The_Bunup_Blaze_Burger.png",
    ingredients: [
      "Sesame Brioche Bun",
      "Shredded Iceberg",
      "Melted Cheddar",
      "Spicy Chicken Fillet",
    ],
    sauce: {
      name: "Smoky Black Pepper Mayo",
      color: "#EFE5CE",
      accent: "#443627",
    },
    price: "$11.90",
    badge: "Bestseller",
    accentBg: "#F4F2EA",
  },
  {
    id: "ff-02",
    heroId: "double-smash-melt",
    category: "burgers",
    name: "Double Smash Melt",
    tagline: "Lacy Crispy Beef Crust",
    description:
      "Two thin, crispy-edged smashed beef patties layered with double American cheese, caramelized onions, dill pickles, and signature house burger sauce.",
    image: "/assets/food/02_Double_Smash_Melt.png",
    ingredients: [
      "Toasted Brioche",
      "Caramelized Onions",
      "Double American Cheese",
      "Double Smash Beef",
    ],
    sauce: {
      name: "House Burger Sauce",
      color: "#DF7832",
      accent: "#FFF3D6",
    },
    price: "$13.50",
    badge: "Chef's Pick",
    accentBg: "#F5F0E6",
  },
  {
    id: "ff-03",
    heroId: "smoky-bbq-bacon-stack",
    category: "burgers",
    name: "Smoky BBQ Bacon Stack",
    tagline: "Hickory Glaze & Crunch",
    description:
      "Flame-grilled beef patty piled with crispy turkey bacon strips, golden onion rings, sharp cheddar, and rich hickory barbecue glaze.",
    image: "/assets/food/03_Smoky_BBQ_Bacon_Stack.png",
    ingredients: [
      "Golden Onion Rings",
      "Crispy Turkey Bacon",
      "Sharp Cheddar",
      "Flame Beef Patty",
    ],
    sauce: {
      name: "Hickory BBQ Glaze",
      color: "#5C1E10",
      accent: "#F7E9A0",
    },
    price: "$14.20",
    accentBg: "#F3EFE8",
  },
  {
    id: "ff-04",
    category: "burgers",
    name: "Jalapeño Firecracker",
    tagline: "Fiery Chipotle Kick",
    description:
      "Crispy fried chicken fillet loaded with pickled jalapeños, pepper jack cheese, fiery chipotle aioli, and crunchy slaw.",
    image: "/assets/food/04_Jalapeno_Firecracker.png",
    ingredients: [
      "Pickled Jalapeños",
      "Pepper Jack Cheese",
      "Crunchy Slaw",
      "Crispy Chicken Fillet",
    ],
    sauce: {
      name: "Fiery Chipotle Aioli",
      color: "#C94A29",
      accent: "#FFF4E6",
    },
    price: "$12.40",
    badge: "Spicy",
    accentBg: "#F4F1E8",
  },
  {
    id: "ff-05",
    category: "burgers",
    name: "Mushroom Swiss Melt",
    tagline: "Savory Garlic Herb",
    description:
      "Juicy seared beef patty smothered in sautéed garlic button mushrooms, melted Swiss cheese, and creamy herb mayo.",
    image: "/assets/food/05_Mushroom_Swiss_Melt.png",
    ingredients: [
      "Garlic Mushrooms",
      "Melted Swiss Cheese",
      "Juicy Seared Beef",
      "Toasted Bun",
    ],
    sauce: {
      name: "Creamy Herb Mayo",
      color: "#E4EAD9",
      accent: "#3E4E3E",
    },
    price: "$13.20",
    accentBg: "#F2F1EC",
  },
  {
    id: "ff-06",
    category: "burgers",
    name: "Classic Krunch Slider",
    tagline: "Pocket-Friendly Crunch",
    description:
      "Pocket-friendly golden crispy chicken patty dressed with tangy house mayo and crisp lettuce inside a soft toasted bun.",
    image: "/assets/food/06_Classic_Krunch_Slider.png",
    ingredients: ["Soft Toasted Bun", "Crisp Lettuce", "Golden Crispy Chicken"],
    sauce: {
      name: "Tangy House Mayo",
      color: "#F7E7B7",
      accent: "#5C4718",
    },
    price: "$6.50",
    accentBg: "#F5F4EC",
  },
  {
    id: "ff-07",
    category: "burgers",
    name: "The Crispy Twister Wrap",
    tagline: "Toasted Peppercorn Roll",
    description:
      "Warm toasted tortilla rolled around crunchy boneless chicken strips, diced tomatoes, crisp lettuce, and zesty peppercorn dressing.",
    image: "/assets/food/07_The_Crispy_Twister_Wrap.png",
    ingredients: [
      "Toasted Tortilla",
      "Boneless Chicken Strips",
      "Diced Tomatoes",
      "Crisp Lettuce",
    ],
    sauce: {
      name: "Zesty Peppercorn Dressing",
      color: "#EBE4D2",
      accent: "#3B342B",
    },
    price: "$9.80",
    accentBg: "#F3F4ED",
  },
  {
    id: "ff-08",
    category: "burgers",
    name: "Desi Zingeratha Roll",
    tagline: "Flaky Golden Paratha",
    description:
      "Flaky, golden-fried paratha wrapped around spicy crispy chicken tenders, mint chutney mayo, and thinly sliced red onions.",
    image: "/assets/food/08_Desi_Zingeratha_Roll.png",
    ingredients: [
      "Golden Flaky Paratha",
      "Spicy Chicken Tenders",
      "Sliced Red Onions",
    ],
    sauce: {
      name: "Mint Chutney Mayo",
      color: "#76A874",
      accent: "#FFFFFF",
    },
    price: "$10.50",
    badge: "Fan Favorite",
    accentBg: "#F5F2E9",
  },
  {
    id: "ff-09",
    category: "burgers",
    name: "Nashville Hot Tenders (4 Pcs)",
    tagline: "Cayenne-Spiced Glaze",
    description:
      "Extra-crispy chicken breast strips brushed with cayenne-spiced glaze, served over toasted garlic bread with dill pickles and ranch dip.",
    image: "/assets/food/09_Nashville_Hot_Tenders_4pcs.png",
    ingredients: [
      "4 Crispy Tenders",
      "Cayenne Glaze",
      "Toasted Garlic Bread",
      "Dill Pickles",
    ],
    sauce: {
      name: "Cool House Ranch",
      color: "#F3F2EC",
      accent: "#374137",
    },
    price: "$11.20",
    badge: "Hot",
    accentBg: "#F5EFE9",
  },
  {
    id: "ff-10",
    category: "burgers",
    name: "Volcano Buffalo Wings (6 Pcs)",
    tagline: "Buttery Cayenne Heat",
    description:
      "Bone-in crispy wings tossed in tangy, buttery cayenne hot sauce, served with cool blue cheese or garlic ranch dip.",
    image: "/assets/food/10_Volcano_Buffalo_Wings_6pcs.png",
    ingredients: ["6 Bone-In Wings", "Cayenne Buffalo Glaze", "Fresh Herbs"],
    sauce: {
      name: "Blue Cheese & Garlic Ranch",
      color: "#EDF0E8",
      accent: "#2C3A2C",
    },
    price: "$12.50",
    accentBg: "#F4EEEA",
  },
  {
    id: "ff-11",
    category: "burgers",
    name: "Honey Garlic Glazed Wings (6 Pcs)",
    tagline: "Sweet & Savory Crunch",
    description:
      "Crunchy fried wings coated in a sticky sweet-and-savory roasted garlic and honey soy glaze, finished with toasted sesame seeds.",
    ingredients: ["6 Fried Wings", "Roasted Garlic", "Sesame Seeds"],
    sauce: {
      name: "Honey Soy Garlic Glaze",
      color: "#8A4A1C",
      accent: "#F7E9A0",
    },
    price: "$12.50",
    accentBg: "#F4F2EA",
  },
  {
    id: "ff-12",
    category: "burgers",
    name: "Loaded Cheesy Masala Fries",
    tagline: "Chaat Masala & Cheddar",
    description:
      "Golden skin-on fries dusted with tangy chaat masala and smothered in warm cheddar cheese sauce, jalapeños, and crispy chicken bits.",
    ingredients: ["Skin-On Fries", "Chaat Masala", "Jalapeños", "Crispy Chicken"],
    sauce: {
      name: "Warm Cheddar Cheese Sauce",
      color: "#F2B632",
      accent: "#3B2806",
    },
    price: "$8.90",
    badge: "Shareable",
    accentBg: "#F5F3E8",
  },
  {
    id: "ff-13",
    category: "burgers",
    name: "Golden Popcorn Bites",
    tagline: "Double-Breaded Morsels",
    description:
      "Bite-sized, double-breaded spicy chicken morsels seasoned with signature herbs and served with smoky honey mustard dip.",
    ingredients: ["Spicy Chicken Bites", "Signature Herbs"],
    sauce: {
      name: "Smoky Honey Mustard",
      color: "#E0A42B",
      accent: "#3A2606",
    },
    price: "$7.90",
    accentBg: "#F5F3EC",
  },
  {
    id: "ff-14",
    category: "burgers",
    name: "Crispy Fish Fillet Burger",
    tagline: "Panko-Crusted Catch",
    description:
      "Flaky, panko-crusted white fish fillet topped with zesty house tartar sauce and a slice of melted cheddar on a steamed bun.",
    ingredients: ["Panko White Fish", "Melted Cheddar", "Steamed Bun"],
    sauce: {
      name: "Zesty House Tartar",
      color: "#EFECE0",
      accent: "#3E4A3E",
    },
    price: "$11.40",
    accentBg: "#EEF3F1",
  },

  // 3. SIGNATURE DRINKS (7 Blends)
  {
    id: "dr-01",
    heroId: "mint-berry-fizz",
    category: "drinks",
    name: "Mint Berry Fizz",
    tagline: "Strawberry · Mint · Lime",
    description:
      "Muddled fresh strawberries and garden mint leaves shaken with zesty lime juice and topped with chilled sparkling lemon-lime soda.",
    image: "/assets/drinks/01_Mint_Berry_Fizz.png",
    ingredients: ["Strawberries", "Garden Mint", "Lime Juice", "Lemon-Lime Soda"],
    price: "$6.50",
    badge: "Most Loved",
    accentBg: "#FBECEF",
  },
  {
    id: "dr-02",
    heroId: "tropical-sunset-cooler",
    category: "drinks",
    name: "Tropical Sunset Cooler",
    tagline: "Pineapple · Orange · Grenadine",
    description:
      "A layered blend of sweet pineapple juice, tangy orange juice, and a splash of pomegranate grenadine over crushed ice.",
    image: "/assets/drinks/02_Tropical_Sunset_Cooler.png",
    ingredients: ["Pineapple Juice", "Orange Juice", "Grenadine", "Crushed Ice"],
    price: "$6.90",
    accentBg: "#FDF2E3",
  },
  {
    id: "dr-03",
    heroId: "ginger-lime-sparkler",
    category: "drinks",
    name: "Ginger Lime Sparkler",
    tagline: "Fresh Ginger · Lime · Soda",
    description:
      "Fiery house-made fresh ginger syrup balanced with squeezed lime juice, chilled soda water, and a candied ginger garnish.",
    image: "/assets/drinks/03_Ginger_Lime_Sparkler.png",
    ingredients: ["Fresh Ginger", "Squeezed Lime", "Soda Water", "Candied Ginger"],
    price: "$6.20",
    accentBg: "#EFF5E8",
  },
  {
    id: "dr-04",
    heroId: "blue-lagoon-citrus-chill",
    category: "drinks",
    name: "Blue Lagoon Citrus Chill",
    tagline: "Lemonade · Blue Curaçao",
    description:
      "Crisp lemonade swirled with vibrant blue curaçao syrup, fresh lemon wheels, and fizzy club soda.",
    image: "/assets/drinks/04_Blue_Lagoon_Citrus_Chill.png",
    ingredients: ["Lemonade", "Blue Curaçao", "Lemon Wheels", "Club Soda"],
    price: "$6.75",
    accentBg: "#E8F5FC",
  },
  {
    id: "dr-05",
    heroId: "passion-peach-spritz",
    category: "drinks",
    name: "Passion Peach Spritz",
    tagline: "White Peach · Passion Fruit",
    description:
      "Juicy white peach nectar and tangy passion fruit purée topped with sparkling water and a sprig of fresh basil.",
    image: "/assets/drinks/05_Passion_Peach_Spritz.png",
    ingredients: ["White Peach", "Passion Fruit", "Sparkling Water", "Fresh Basil"],
    price: "$6.90",
    accentBg: "#FDF1E8",
  },
  {
    id: "dr-06",
    heroId: "spiced-tamarind-slush",
    category: "drinks",
    name: "Spiced Tamarind Slush",
    tagline: "Roasted Tamarind · Black Salt",
    description:
      "Sweet-and-tangy roasted tamarind pulp blended with black salt, fresh lime, crushed ice, and a hint of ginger ale.",
    image: "/assets/drinks/06_Spiced_Tamarind_Slush.png",
    ingredients: ["Tamarind Pulp", "Black Salt", "Fresh Lime", "Ginger Ale"],
    price: "$6.50",
    badge: "House Special",
    accentBg: "#F3ECE6",
  },
  {
    id: "dr-07",
    heroId: "creamy-espresso-chiller",
    category: "drinks",
    name: "Creamy Espresso Chiller",
    tagline: "Cold Brew · Dark Chocolate",
    description:
      "Chilled cold-brew coffee blended with velvety milk, rich dark chocolate drizzle, and vanilla cream over ice.",
    image: "/assets/drinks/07_Creamy_Espresso_Chiller.png",
    ingredients: ["Cold-Brew Coffee", "Velvet Milk", "Dark Chocolate", "Vanilla Cream"],
    price: "$7.20",
    accentBg: "#EFEAE6",
  },
];
