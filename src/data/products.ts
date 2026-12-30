export type Category = "teas" | "tinctures" | "supplements" | "balms";

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Category;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  sold: number;
  added: number; // days ago (lower = newer)
  isNew?: boolean;
  bestSeller?: boolean;
  images: string[];
  description: string;
  variants?: { label: string; options: string[] };
  highlights: { label: string; value: string }[]; // 3 quick facts
  benefits: string[];
  ingredients: string;
  usage: string;
  details: { label: string; value: string }[];
}

export const px = (id: number, w = 900, h = 1100) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;

export const CATEGORIES: { id: Category; title: string; subtitle: string; image: string; blurb: string; detailTitle: string }[] = [
  { id: "teas", title: "Herbal Teas", subtitle: "Loose Leaf & Blends", image: "images/cat-teas.jpg", blurb: "Hand-blended loose leaf infusions to calm, restore and gently support you, one cup at a time.", detailTitle: "Tea Details" },
  { id: "tinctures", title: "Tinctures", subtitle: "Extracts & Elixirs", image: "images/cat-tinctures.jpg", blurb: "Slow-macerated botanical extracts that are concentrated, easy to take and made in small batches.", detailTitle: "Extract Details" },
  { id: "supplements", title: "Supplements", subtitle: "Capsules & Powders", image: "images/cat-supplements.jpg", blurb: "Time-honoured herbs in capsules and powders, standardised for consistency and quality.", detailTitle: "Supplement Facts" },
  { id: "balms", title: "Balms & Oils", subtitle: "Salves & Essential Oils", image: px(6815653, 900, 1200), blurb: "Soothing salves, pure essential oils and botanical body care, made with beeswax and cold-pressed oils.", detailTitle: "Product Details" },
];

const TEA_SIZES = { label: "Size", options: ["50 g Pouch", "100 g Tin", "250 g Refill"] };
const TINCTURE_SIZES = { label: "Size", options: ["30 ml", "60 ml"] };
const SUPPLY = { label: "Supply", options: ["30 Day", "60 Day", "90 Day"] };

export const PRODUCTS: Product[] = [
  // ——— HERBAL TEAS ———
  {
    id: "chamomile-calm", name: "Chamomile Calm", subtitle: "Relaxing Loose Leaf Blend", category: "teas",
    price: 18, rating: 4.9, reviews: 612, sold: 3420, added: 40, bestSeller: true,
    images: [px(1793034), px(6694217), px(1793035)],
    description: "Whole Egyptian chamomile flowers with lemon balm and a hint of lavender. A golden, honey-sweet cup that helps you unwind after a long day.",
    variants: TEA_SIZES,
    highlights: [{ label: "Flavour", value: "Floral, honeyed, soft" }, { label: "Brew", value: "95°C · 5–7 min" }, { label: "Caffeine", value: "Caffeine-free" }],
    benefits: ["Promotes relaxation and calm", "Supports restful sleep", "Gentle on digestion"],
    ingredients: "Organic chamomile flowers*, organic lemon balm*, organic lavender buds*. (*Certified organic)",
    usage: "Steep 1 heaped teaspoon (2 g) in 250 ml freshly boiled water for 5–7 minutes. Enjoy 1–3 cups daily, especially in the evening.",
    details: [{ label: "Origin", value: "Egypt & Bulgaria" }, { label: "Cups per 100 g", value: "~50 cups" }, { label: "Certification", value: "USDA Organic" }, { label: "Packaging", value: "Compostable pouch / recyclable tin" }],
  },
  {
    id: "peppermint-digest", name: "Peppermint Digest", subtitle: "After-Meal Herbal Tea", category: "teas",
    price: 16, originalPrice: 20, rating: 4.8, reviews: 438, sold: 2870, added: 62, bestSeller: true,
    images: [px(36228280), px(4390014), px(34759393)],
    description: "Cool, crisp peppermint with fennel seed and ginger root. A bright, refreshing infusion made to soothe your stomach after a meal.",
    variants: TEA_SIZES,
    highlights: [{ label: "Flavour", value: "Cool, minty, warming" }, { label: "Brew", value: "100°C · 5 min" }, { label: "Caffeine", value: "Caffeine-free" }],
    benefits: ["Eases occasional bloating", "Supports healthy digestion", "Freshens breath naturally"],
    ingredients: "Organic peppermint leaf*, organic fennel seed*, organic ginger root*.",
    usage: "Steep 1 teaspoon in 250 ml boiling water for 5 minutes. Enjoy after meals, hot or iced.",
    details: [{ label: "Origin", value: "Oregon, USA" }, { label: "Cups per 100 g", value: "~45 cups" }, { label: "Certification", value: "USDA Organic" }, { label: "Packaging", value: "Compostable pouch / recyclable tin" }],
  },
  {
    id: "hibiscus-glow", name: "Hibiscus Rosehip Glow", subtitle: "Antioxidant Herbal Tea", category: "teas",
    price: 19, rating: 4.7, reviews: 254, sold: 1490, added: 85,
    images: [px(3641659), px(5389613), px(7734747)],
    description: "Tart hibiscus petals, vitamin C-rich rosehips and sweet orange peel make a ruby-red infusion that's just as good iced as it is hot.",
    variants: TEA_SIZES,
    highlights: [{ label: "Flavour", value: "Tart, fruity, bright" }, { label: "Brew", value: "100°C · 6–8 min" }, { label: "Caffeine", value: "Caffeine-free" }],
    benefits: ["Rich in natural antioxidants", "Source of vitamin C", "Supports healthy circulation"],
    ingredients: "Organic hibiscus petals*, organic rosehips*, organic orange peel*, organic apple pieces*.",
    usage: "Steep 2 teaspoons in 250 ml boiling water for 6–8 minutes. For iced tea, double the herbs and pour over ice.",
    details: [{ label: "Origin", value: "Nigeria & Chile" }, { label: "Cups per 100 g", value: "~40 cups" }, { label: "Certification", value: "USDA Organic" }, { label: "Packaging", value: "Compostable pouch / recyclable tin" }],
  },
  {
    id: "turmeric-ginger-tea", name: "Golden Turmeric Ginger", subtitle: "Warming Wellness Tea", category: "teas",
    price: 21, rating: 4.8, reviews: 327, sold: 1980, added: 30, bestSeller: true,
    images: [px(18705173), px(6220708), px(4563758)],
    description: "Earthy turmeric root, spicy ginger, cinnamon and black pepper. A warming, golden brew made for cold mornings and achy days.",
    variants: TEA_SIZES,
    highlights: [{ label: "Flavour", value: "Spicy, earthy, warm" }, { label: "Brew", value: "100°C · 7–10 min" }, { label: "Caffeine", value: "Caffeine-free" }],
    benefits: ["Supports a healthy inflammatory response", "Warms and comforts", "Aids digestion"],
    ingredients: "Organic turmeric root*, organic ginger root*, organic cinnamon*, organic black pepper*, organic lemongrass*.",
    usage: "Steep 1 heaped teaspoon in 250 ml boiling water for 7–10 minutes. Delicious with warm oat milk and honey.",
    details: [{ label: "Origin", value: "Kerala, India" }, { label: "Cups per 100 g", value: "~45 cups" }, { label: "Certification", value: "USDA Organic" }, { label: "Packaging", value: "Compostable pouch / recyclable tin" }],
  },
  {
    id: "lavender-dream", name: "Lavender Dream", subtitle: "Bedtime Sleep Tea", category: "teas",
    price: 20, rating: 4.9, reviews: 189, sold: 960, added: 5, isNew: true,
    images: [px(36326976), px(6694160), px(8329336)],
    description: "Passionflower, lavender, lemon balm and oat straw make a soft floral blend that helps you slow down before sleep.",
    variants: TEA_SIZES,
    highlights: [{ label: "Flavour", value: "Floral, herbaceous" }, { label: "Brew", value: "95°C · 6 min" }, { label: "Caffeine", value: "Caffeine-free" }],
    benefits: ["Encourages deep, restful sleep", "Quiets a busy mind", "Non-habit forming"],
    ingredients: "Organic passionflower*, organic lavender*, organic lemon balm*, organic oat straw*, organic rose petals*.",
    usage: "Steep 1 teaspoon in 250 ml hot water for 6 minutes. Enjoy 30–60 minutes before bed.",
    details: [{ label: "Origin", value: "Provence, France" }, { label: "Cups per 100 g", value: "~50 cups" }, { label: "Certification", value: "USDA Organic" }, { label: "Packaging", value: "Compostable pouch / recyclable tin" }],
  },
  {
    id: "matcha-moringa", name: "Matcha Moringa Vitality", subtitle: "Energising Green Blend", category: "teas",
    price: 28, rating: 4.7, reviews: 96, sold: 540, added: 3, isNew: true,
    images: [px(8474107), px(33037261), px(6833682)],
    description: "Ceremonial-grade Japanese matcha with nutrient-dense moringa leaf, for calm, focused energy without the coffee jitters.",
    variants: { label: "Size", options: ["30 g Tin", "80 g Tin"] },
    highlights: [{ label: "Flavour", value: "Grassy, umami, smooth" }, { label: "Prepare", value: "80°C · whisk 30 sec" }, { label: "Caffeine", value: "Low (≈35 mg)" }],
    benefits: ["Calm, sustained energy", "Rich in antioxidants & L-theanine", "Packed with plant nutrients"],
    ingredients: "Organic ceremonial matcha*, organic moringa leaf powder*.",
    usage: "Sift ½ teaspoon into a bowl, add 70 ml water at 80°C and whisk until frothy. Top up with water or milk.",
    details: [{ label: "Origin", value: "Uji, Japan & India" }, { label: "Servings", value: "~30 per 30 g" }, { label: "Certification", value: "USDA Organic" }, { label: "Packaging", value: "Airtight recyclable tin" }],
  },

  // ——— TINCTURES ———
  {
    id: "echinacea-defense", name: "Echinacea Defense", subtitle: "Immune Support Tincture", category: "tinctures",
    price: 26, rating: 4.8, reviews: 521, sold: 2640, added: 45, bestSeller: true,
    images: [px(7526013), px(7526067), px(6694212)],
    description: "A whole-plant echinacea extract with elderberry and astragalus, for when the seasons change or you feel run down.",
    variants: TINCTURE_SIZES,
    highlights: [{ label: "Key Herb", value: "Echinacea purpurea" }, { label: "Ratio", value: "1:3 whole plant" }, { label: "Serving", value: "1 ml (≈30 drops)" }],
    benefits: ["Supports natural immune function", "Seasonal wellness support", "Fast-absorbing liquid extract"],
    ingredients: "Organic echinacea purpurea (root, flower, seed)*, organic elderberry*, organic astragalus root*, organic cane alcohol (45%), purified water.",
    usage: "Take 1 ml (about 30 drops) in a little water 2–3 times daily. Shake well before use.",
    details: [{ label: "Extraction", value: "Slow maceration, 6 weeks" }, { label: "Servings", value: "30 per 30 ml" }, { label: "Base", value: "Organic cane alcohol" }, { label: "Bottle", value: "Amber glass with dropper" }],
  },
  {
    id: "ashwagandha-calm-drops", name: "Ashwagandha Calm", subtitle: "Stress Balance Tincture", category: "tinctures",
    price: 32, originalPrice: 38, rating: 4.9, reviews: 403, sold: 2210, added: 55, bestSeller: true,
    images: [px(7019497), px(6694190), px(7526062)],
    description: "An adaptogenic blend of ashwagandha root, holy basil and lemon balm that helps your body adapt to everyday stress and stay steady.",
    variants: TINCTURE_SIZES,
    highlights: [{ label: "Key Herb", value: "Ashwagandha root" }, { label: "Ratio", value: "1:4" }, { label: "Serving", value: "1 ml (≈30 drops)" }],
    benefits: ["Helps the body adapt to stress", "Supports balanced mood", "Promotes steady energy"],
    ingredients: "Organic ashwagandha root*, organic holy basil (tulsi)*, organic lemon balm*, organic vegetable glycerin, purified water.",
    usage: "Take 1 ml directly or in water once or twice daily. Best taken consistently for 4–8 weeks.",
    details: [{ label: "Extraction", value: "Alcohol-free glycerite" }, { label: "Servings", value: "30 per 30 ml" }, { label: "Base", value: "Vegetable glycerin" }, { label: "Bottle", value: "Amber glass with dropper" }],
  },
  {
    id: "valerian-sleep-drops", name: "Valerian Night Drops", subtitle: "Restful Sleep Tincture", category: "tinctures",
    price: 28, rating: 4.7, reviews: 288, sold: 1530, added: 70,
    images: [px(6694216), px(6694134), px(6694212)],
    description: "Valerian root, passionflower and California poppy make a gentle, non-habit-forming formula for falling asleep and staying asleep.",
    variants: TINCTURE_SIZES,
    highlights: [{ label: "Key Herb", value: "Valerian root" }, { label: "Ratio", value: "1:3" }, { label: "Serving", value: "1–2 ml at bedtime" }],
    benefits: ["Helps you fall asleep naturally", "Supports sleep quality", "Wake without grogginess"],
    ingredients: "Organic valerian root*, organic passionflower*, organic California poppy*, organic cane alcohol (40%), purified water.",
    usage: "Take 1–2 ml in water 30 minutes before bed.",
    details: [{ label: "Extraction", value: "Slow maceration, 6 weeks" }, { label: "Servings", value: "15–30 per 30 ml" }, { label: "Base", value: "Organic cane alcohol" }, { label: "Bottle", value: "Amber glass with dropper" }],
  },
  {
    id: "milk-thistle-detox", name: "Milk Thistle Renew", subtitle: "Liver Support Tincture", category: "tinctures",
    price: 27, rating: 4.6, reviews: 174, sold: 880, added: 95,
    images: [px(6694190), px(7526062), px(6694216)],
    description: "Milk thistle seed with dandelion and burdock root: a classic herbal formula that supports your body's own cleansing.",
    variants: TINCTURE_SIZES,
    highlights: [{ label: "Key Herb", value: "Milk thistle seed" }, { label: "Ratio", value: "1:3" }, { label: "Serving", value: "1 ml (≈30 drops)" }],
    benefits: ["Supports healthy liver function", "Aids natural detoxification", "Supports digestion"],
    ingredients: "Organic milk thistle seed*, organic dandelion root*, organic burdock root*, organic cane alcohol (45%), purified water.",
    usage: "Take 1 ml in water twice daily, ideally before meals.",
    details: [{ label: "Extraction", value: "Slow maceration, 6 weeks" }, { label: "Servings", value: "30 per 30 ml" }, { label: "Base", value: "Organic cane alcohol" }, { label: "Bottle", value: "Amber glass with dropper" }],
  },
  {
    id: "elderberry-syrup", name: "Elderberry Honey Syrup", subtitle: "Family Immune Elixir", category: "tinctures",
    price: 24, rating: 4.9, reviews: 356, sold: 1910, added: 6, isNew: true,
    images: [px(3273989), px(20689436), px(6208146)],
    description: "Black elderberries simmered with raw honey, ginger, cinnamon and clove. Rich, delicious and suitable for the whole family (ages 1+).",
    variants: { label: "Size", options: ["120 ml", "240 ml"] },
    highlights: [{ label: "Key Herb", value: "Black elderberry" }, { label: "Base", value: "Raw wildflower honey" }, { label: "Serving", value: "1 tsp adults · ½ tsp kids" }],
    benefits: ["Immune support all season", "Kid-friendly taste", "Made with raw local honey"],
    ingredients: "Organic black elderberries*, raw wildflower honey, organic ginger*, organic cinnamon*, organic clove*, filtered water.",
    usage: "Adults: 1 teaspoon daily, or up to 3 times daily when needed. Children 1+: ½ teaspoon. Refrigerate after opening.",
    details: [{ label: "Batch", value: "Small-batch, slow simmered" }, { label: "Shelf life", value: "8 weeks refrigerated" }, { label: "Allergens", value: "Contains honey. Not for under 1 year." }, { label: "Bottle", value: "Amber glass" }],
  },
  {
    id: "lions-mane-focus", name: "Lion's Mane Focus", subtitle: "Cognitive Clarity Extract", category: "tinctures",
    price: 38, rating: 4.8, reviews: 112, sold: 610, added: 2, isNew: true,
    images: [px(5496630), px(7038206), px(7019497)],
    description: "A dual-extracted lion's mane mushroom tincture with gotu kola and rosemary to support memory, focus and mental clarity.",
    variants: TINCTURE_SIZES,
    highlights: [{ label: "Key Herb", value: "Lion's mane fruiting body" }, { label: "Ratio", value: "Dual extract 1:2" }, { label: "Serving", value: "1 ml daily" }],
    benefits: ["Supports focus and memory", "Promotes mental clarity", "Long-term brain support"],
    ingredients: "Organic lion's mane mushroom*, organic gotu kola*, organic rosemary*, organic cane alcohol (30%), purified water.",
    usage: "Take 1 ml in water or coffee each morning.",
    details: [{ label: "Extraction", value: "Hot water + alcohol dual" }, { label: "Servings", value: "30 per 30 ml" }, { label: "Base", value: "Organic cane alcohol" }, { label: "Bottle", value: "Amber glass with dropper" }],
  },

  // ——— SUPPLEMENTS ———
  {
    id: "turmeric-curcumin", name: "Turmeric Curcumin Complex", subtitle: "Joint & Inflammation Support", category: "supplements",
    price: 34, rating: 4.8, reviews: 742, sold: 4120, added: 35, bestSeller: true,
    images: [px(7615608), px(6220710), px(27097318)],
    description: "Standardised 95% curcuminoids with black pepper extract for better absorption, plus ginger and boswellia for full-spectrum joint comfort.",
    variants: SUPPLY,
    highlights: [{ label: "Dose", value: "2 capsules daily" }, { label: "Count", value: "60 capsules" }, { label: "Form", value: "Vegan capsules" }],
    benefits: ["Supports joint comfort and mobility", "Healthy inflammatory response", "Enhanced absorption with BioPerine®"],
    ingredients: "Turmeric root extract (95% curcuminoids) 1000 mg, organic ginger root 200 mg, boswellia serrata 150 mg, black pepper extract 10 mg. Capsule: pullulan.",
    usage: "Take 2 capsules daily with food and water.",
    details: [{ label: "Servings", value: "30 per bottle (30 day)" }, { label: "Dietary", value: "Vegan, gluten-free, non-GMO" }, { label: "Testing", value: "Third-party lab tested" }, { label: "Made in", value: "GMP-certified facility, USA" }],
  },
  {
    id: "ashwagandha-ksm", name: "Ashwagandha Root", subtitle: "Adaptogen Capsules", category: "supplements",
    price: 29, originalPrice: 36, rating: 4.9, reviews: 568, sold: 3360, added: 50, bestSeller: true,
    images: [px(7615558), px(7615577), px(7615614)],
    description: "Full-spectrum ashwagandha root extract to support stress resilience, calm energy and restful sleep: an Ayurvedic staple for modern life.",
    variants: SUPPLY,
    highlights: [{ label: "Dose", value: "1 capsule daily" }, { label: "Count", value: "30 capsules" }, { label: "Form", value: "Vegan capsules" }],
    benefits: ["Reduces feelings of stress", "Supports energy and stamina", "Promotes restful sleep"],
    ingredients: "Organic ashwagandha root extract (5% withanolides) 600 mg. Capsule: pullulan.",
    usage: "Take 1 capsule daily with food, morning or evening.",
    details: [{ label: "Servings", value: "30 per bottle" }, { label: "Dietary", value: "Vegan, gluten-free, non-GMO" }, { label: "Testing", value: "Heavy-metal & purity tested" }, { label: "Made in", value: "GMP-certified facility, USA" }],
  },
  {
    id: "ginkgo-focus", name: "Ginkgo Biloba Focus", subtitle: "Memory & Circulation", category: "supplements",
    price: 26, rating: 4.6, reviews: 231, sold: 1240, added: 80,
    images: [px(7615616), px(7615614), px(17820718)],
    description: "Standardised ginkgo leaf extract with bacopa to support memory, concentration and healthy blood flow to the brain.",
    variants: SUPPLY,
    highlights: [{ label: "Dose", value: "1 capsule daily" }, { label: "Count", value: "60 capsules" }, { label: "Form", value: "Vegan capsules" }],
    benefits: ["Supports memory and recall", "Promotes healthy circulation", "Sharpens concentration"],
    ingredients: "Ginkgo biloba leaf extract (24% flavone glycosides) 120 mg, bacopa monnieri extract 300 mg. Capsule: pullulan.",
    usage: "Take 1 capsule daily with a meal.",
    details: [{ label: "Servings", value: "60 per bottle" }, { label: "Dietary", value: "Vegan, gluten-free" }, { label: "Testing", value: "Third-party lab tested" }, { label: "Caution", value: "Consult a doctor if on blood thinners" }],
  },
  {
    id: "moringa-powder", name: "Moringa Leaf Powder", subtitle: "Superfood Greens", category: "supplements",
    price: 24, rating: 4.7, reviews: 198, sold: 1080, added: 8, isNew: true,
    images: [px(6833682), px(8474133), px(17820709)],
    description: "Shade-dried, stone-milled moringa leaves, with more than 90 nutrients in every spoonful. Blend into smoothies, juices or soups.",
    variants: { label: "Size", options: ["150 g", "300 g"] },
    highlights: [{ label: "Dose", value: "1 tsp (3 g) daily" }, { label: "Servings", value: "50 per 150 g" }, { label: "Form", value: "Fine powder" }],
    benefits: ["Natural source of iron & vitamins", "Supports natural energy", "Rich in plant protein"],
    ingredients: "100% organic moringa oleifera leaf powder*.",
    usage: "Stir 1 teaspoon into smoothies, juice, yoghurt or soup daily.",
    details: [{ label: "Origin", value: "Tamil Nadu, India" }, { label: "Dietary", value: "Vegan, raw, gluten-free" }, { label: "Certification", value: "USDA Organic" }, { label: "Packaging", value: "Resealable kraft pouch" }],
  },
  {
    id: "womens-balance", name: "Women's Herbal Balance", subtitle: "Hormone Support Formula", category: "supplements",
    price: 36, rating: 4.8, reviews: 164, sold: 790, added: 20,
    images: [px(17820720), px(7615558), px(7615577)],
    description: "Vitex, dong quai, maca and red clover: a traditional formula for monthly comfort and hormonal balance through every cycle.",
    variants: SUPPLY,
    highlights: [{ label: "Dose", value: "2 capsules daily" }, { label: "Count", value: "60 capsules" }, { label: "Form", value: "Vegan capsules" }],
    benefits: ["Supports hormonal balance", "Eases monthly discomfort", "Supports mood & energy"],
    ingredients: "Vitex (chasteberry) 400 mg, maca root 300 mg, dong quai 200 mg, red clover 100 mg. Capsule: pullulan.",
    usage: "Take 2 capsules daily with breakfast. Best results after 2–3 cycles.",
    details: [{ label: "Servings", value: "30 per bottle" }, { label: "Dietary", value: "Vegan, gluten-free" }, { label: "Testing", value: "Third-party lab tested" }, { label: "Caution", value: "Not for use during pregnancy" }],
  },
  {
    id: "triphala-digest", name: "Triphala Gentle Cleanse", subtitle: "Digestive Capsules", category: "supplements",
    price: 22, rating: 4.6, reviews: 207, sold: 1150, added: 110,
    images: [px(7615577), px(17820709), px(7615608)],
    description: "The classic Ayurvedic blend of amla, haritaki and bibhitaki fruit. It supports regularity and gut health without harsh stimulants.",
    variants: SUPPLY,
    highlights: [{ label: "Dose", value: "2 capsules at night" }, { label: "Count", value: "90 capsules" }, { label: "Form", value: "Vegan capsules" }],
    benefits: ["Supports regularity", "Gentle daily cleanse", "Rich in antioxidants"],
    ingredients: "Organic amla fruit*, organic haritaki fruit*, organic bibhitaki fruit* (equal parts) 1000 mg. Capsule: pullulan.",
    usage: "Take 2 capsules with warm water before bed.",
    details: [{ label: "Servings", value: "45 per bottle" }, { label: "Dietary", value: "Vegan, gluten-free" }, { label: "Certification", value: "USDA Organic" }, { label: "Made in", value: "GMP-certified facility" }],
  },

  // ——— BALMS & OILS ———
  {
    id: "arnica-muscle-balm", name: "Arnica Muscle Rescue", subtitle: "Warming Recovery Balm", category: "balms",
    price: 24, rating: 4.9, reviews: 489, sold: 2780, added: 32, bestSeller: true,
    images: [px(23511158), px(6815653), px(10305529)],
    description: "Arnica, St. John's wort and cayenne-infused oils whipped with beeswax and camphor. Massage into sore muscles and stiff joints for warming relief.",
    variants: { label: "Size", options: ["50 ml Jar", "100 ml Jar"] },
    highlights: [{ label: "Scent", value: "Camphor, eucalyptus" }, { label: "Texture", value: "Rich, fast-absorbing" }, { label: "Use", value: "Topical, as needed" }],
    benefits: ["Soothes sore muscles", "Eases joint stiffness", "Warming, comforting feel"],
    ingredients: "Organic olive oil infused with arnica*, St. John's wort* & cayenne*, beeswax, shea butter*, camphor, eucalyptus essential oil, vitamin E.",
    usage: "Massage a small amount into affected area up to 3 times daily. Avoid broken skin, eyes and mucous membranes. Wash hands after use.",
    details: [{ label: "Skin type", value: "All skin types" }, { label: "Free from", value: "Parabens, petroleum, synthetic fragrance" }, { label: "Shelf life", value: "12 months after opening" }, { label: "Packaging", value: "Amber glass jar, aluminium lid" }],
  },
  {
    id: "calendula-salve", name: "Calendula Healing Salve", subtitle: "Soothing Skin Balm", category: "balms",
    price: 18, rating: 4.8, reviews: 362, sold: 2140, added: 60, bestSeller: true,
    images: [px(6815653), px(6815658), px(34939745)],
    description: "Calendula, comfrey and plantain in a nourishing beeswax base. One gentle jar for dry patches, minor scrapes, chapped lips and cuticles.",
    variants: { label: "Size", options: ["30 ml Tin", "60 ml Jar"] },
    highlights: [{ label: "Scent", value: "Lightly herbal" }, { label: "Texture", value: "Smooth balm" }, { label: "Use", value: "Topical, as needed" }],
    benefits: ["Soothes dry, irritated skin", "Supports natural skin repair", "Gentle enough for the whole family"],
    ingredients: "Organic sunflower oil infused with calendula*, comfrey* & plantain*, beeswax, organic shea butter*, lavender essential oil, vitamin E.",
    usage: "Apply a thin layer to clean skin as often as needed.",
    details: [{ label: "Skin type", value: "Sensitive & dry skin" }, { label: "Free from", value: "Parabens, petroleum, synthetic fragrance" }, { label: "Shelf life", value: "12 months after opening" }, { label: "Packaging", value: "Recyclable tin / amber jar" }],
  },
  {
    id: "lavender-oil", name: "Pure Lavender Essential Oil", subtitle: "Steam-Distilled · 100% Pure", category: "balms",
    price: 16, originalPrice: 20, rating: 4.9, reviews: 611, sold: 3540, added: 75,
    images: [px(6694212), px(6693901), px(6694160)],
    description: "High-altitude French lavender, steam distilled for a sweet, floral aroma that calms the senses. Diffuse, add to baths or blend into massage oil.",
    variants: { label: "Size", options: ["10 ml", "30 ml"] },
    highlights: [{ label: "Botanical", value: "Lavandula angustifolia" }, { label: "Method", value: "Steam distillation" }, { label: "Purity", value: "100% pure, undiluted" }],
    benefits: ["Promotes calm and relaxation", "Supports restful sleep", "Soothes the skin when diluted"],
    ingredients: "100% pure Lavandula angustifolia (lavender) flower oil.",
    usage: "Diffuse 3–5 drops, add 5–10 drops to a warm bath, or dilute 2% in a carrier oil for massage. For external use only.",
    details: [{ label: "Origin", value: "Haute Provence, France" }, { label: "Testing", value: "GC/MS purity tested" }, { label: "Shelf life", value: "36 months" }, { label: "Bottle", value: "Amber glass, euro dropper" }],
  },
  {
    id: "eucalyptus-breathe", name: "Eucalyptus Breathe Balm", subtitle: "Chest & Sinus Rub", category: "balms",
    price: 19, rating: 4.7, reviews: 248, sold: 1360, added: 15,
    images: [px(10305529), px(6694141), px(23511158)],
    description: "A cooling, plant-based vapour rub with eucalyptus, peppermint and pine that helps you breathe easy on stuffy nights.",
    variants: { label: "Size", options: ["50 ml Jar"] },
    highlights: [{ label: "Scent", value: "Eucalyptus, mint, pine" }, { label: "Texture", value: "Soft, cooling balm" }, { label: "Use", value: "Chest, neck & back" }],
    benefits: ["Helps clear airways", "Cooling, soothing vapours", "Petroleum-free alternative"],
    ingredients: "Organic coconut oil*, beeswax, eucalyptus essential oil, peppermint essential oil, pine needle oil, rosemary extract.",
    usage: "Rub a small amount onto chest, throat and back. Suitable for ages 6+.",
    details: [{ label: "Skin type", value: "All skin types" }, { label: "Free from", value: "Petroleum, parabens, synthetic menthol" }, { label: "Shelf life", value: "12 months after opening" }, { label: "Packaging", value: "Amber glass jar" }],
  },
  {
    id: "rosemary-hair-oil", name: "Rosemary Root Hair Oil", subtitle: "Scalp & Growth Serum", category: "balms",
    price: 26, rating: 4.8, reviews: 143, sold: 720, added: 4, isNew: true,
    images: [px(6694134), px(6693945), px(18948352)],
    description: "Rosemary, peppermint and nettle in lightweight jojoba and castor oil. It nourishes the scalp and strengthens hair from the root.",
    variants: { label: "Size", options: ["50 ml", "100 ml"] },
    highlights: [{ label: "Key Herb", value: "Rosemary leaf" }, { label: "Texture", value: "Lightweight oil" }, { label: "Use", value: "2–3× weekly" }],
    benefits: ["Supports healthy hair growth", "Nourishes a dry scalp", "Adds shine and strength"],
    ingredients: "Organic jojoba oil*, cold-pressed castor oil, rosemary-infused oil, nettle extract, rosemary essential oil, peppermint essential oil, vitamin E.",
    usage: "Massage 5–10 drops into scalp, leave at least 1 hour or overnight, then shampoo.",
    details: [{ label: "Hair type", value: "All hair types" }, { label: "Free from", value: "Silicones, sulphates, mineral oil" }, { label: "Shelf life", value: "12 months after opening" }, { label: "Bottle", value: "Amber glass with dropper" }],
  },
  {
    id: "peppermint-rollon", name: "Peppermint Head Ease", subtitle: "Aromatherapy Roll-On", category: "balms",
    price: 14, rating: 4.6, reviews: 296, sold: 1680, added: 100,
    images: [px(6694141), px(6693901), px(6694161)],
    description: "A pocket-sized blend of peppermint, lavender and frankincense in fractionated coconut oil. Roll onto your temples for instant cooling comfort.",
    variants: { label: "Size", options: ["10 ml Roll-On"] },
    highlights: [{ label: "Scent", value: "Minty, fresh, calming" }, { label: "Format", value: "Ready-to-use roll-on" }, { label: "Use", value: "Temples, neck, wrists" }],
    benefits: ["Cooling relief for tension", "Refreshes and clears the mind", "Travel-friendly size"],
    ingredients: "Fractionated coconut oil, peppermint essential oil, lavender essential oil, frankincense essential oil.",
    usage: "Roll onto temples, back of neck and wrists as needed. Avoid eyes.",
    details: [{ label: "Dilution", value: "Pre-diluted 5%" }, { label: "Free from", value: "Synthetic fragrance" }, { label: "Shelf life", value: "24 months" }, { label: "Bottle", value: "Amber glass, steel roller" }],
  },
];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
export const money = (n: number) => `$${n.toFixed(2)}`;
export const FREE_SHIP = 50;
