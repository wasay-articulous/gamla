// The starting catalogue. Prices are in Pakistani rupees.
// scripts/setup-db.mjs reads this file and puts it in the database.

export const categories = [
  ["low-light-plants", "Low light plants", "For rooms that never get direct sun."],
  ["bright-light-plants", "Bright light plants", "For balconies and sunny windows."],
  ["pots", "Pots", "Ceramic, terracotta, hanging and self-watering."],
  ["soil-and-care", "Soil and care", "Potting mix, plant food and neem oil."],
];

// Every plant comes in three sizes: sizes([price, stock], [price, stock], [price, stock])
const sizes = (small, medium, large) => [
  { size: "Small", price: small[0], stock: small[1] },
  { size: "Medium", price: medium[0], stock: medium[1] },
  { size: "Large", price: large[0], stock: large[1] },
];

// Pots repeat each size in every colour.
const pots = (colours, rows) =>
  rows.flatMap(([size, price, stocks]) =>
    colours.map((colour, i) => ({ size, colour, price, stock: stocks[i] })),
  );

export const products = [
  // Low light plants
  {
    category: "low-light-plants",
    slug: "snake-plant",
    name: "Snake plant",
    also_known_as: "Sansevieria, mother-in-law's tongue",
    summary: "Tall, stiff leaves and almost no work. A good first plant for a dark lounge or bedroom.",
    description:
      "The snake plant stores water in its thick leaves, so it copes with missed waterings and weekends away. It grows in low light and grows faster near a window. The usual way to lose one is too much water, so let the soil dry out fully first.",
    light: "low",
    watering: "rarely",
    pet_safe: false,
    variants: sizes([900, 14], [1800, 10], [3200, 4]),
  },
  {
    category: "low-light-plants",
    slug: "zz-plant",
    name: "ZZ plant",
    also_known_as: "Zamioculcas",
    summary: "Glossy dark leaves that stay neat in a corner most plants would hate.",
    description:
      "The ZZ plant grows from potato-like roots that hold water for weeks. It handles low light, air conditioning and forgetful owners. New stems come up pale green and darken as they age. Wipe the leaves with a damp cloth when Karachi dust settles on them.",
    light: "low",
    watering: "rarely",
    pet_safe: false,
    variants: sizes([1200, 8], [2200, 6], [3800, 0]),
  },
  {
    category: "low-light-plants",
    slug: "money-plant",
    name: "Money plant",
    also_known_as: "Pothos, Epipremnum",
    summary: "The trailing vine everyone's nani keeps alive. Let it hang from a shelf or climb a pole.",
    description:
      "The money plant grows fast and tells you when it is thirsty: the leaves go soft, then recover after a drink. Cut a stem below a leaf joint, stand it in water, and you will have a second plant in a few weeks. Leaves show more yellow in brighter rooms.",
    light: "low",
    watering: "weekly",
    pet_safe: false,
    variants: sizes([450, 25], [850, 18], [1600, 7]),
  },
  {
    category: "low-light-plants",
    slug: "aglaonema",
    name: "Aglaonema",
    also_known_as: "Chinese evergreen",
    summary: "Silver and green patterned leaves that brighten a dim corner.",
    description:
      "Aglaonema keeps its pattern in low light, which few patterned plants do. It likes warm rooms and steady watering, and it dislikes cold air blowing straight from an AC. Water when the top of the soil feels dry to your finger.",
    light: "low",
    watering: "weekly",
    pet_safe: false,
    variants: sizes([750, 12], [1400, 9], [2500, 3]),
  },
  {
    category: "low-light-plants",
    slug: "parlour-palm",
    name: "Parlour palm",
    also_known_as: "Chamaedorea elegans",
    summary: "A small, soft palm for low light. Safe to keep around cats and dogs.",
    description:
      "The parlour palm stays compact, so it suits a side table or a narrow hallway. It grows slowly and does not need repotting often. Brown tips usually mean dry air or a missed watering. Trim them with scissors and carry on.",
    light: "low",
    watering: "weekly",
    pet_safe: true,
    variants: sizes([800, 11], [1500, 8], [2700, 3]),
  },
  {
    category: "low-light-plants",
    slug: "cast-iron-plant",
    name: "Cast iron plant",
    also_known_as: "Aspidistra",
    summary: "Broad green leaves, slow growth and a very long life. Safe for pets.",
    description:
      "The cast iron plant earned its name by surviving dark, draughty houses. It puts up with low light, heat and uneven watering. It grows slowly, so buy the size you want to live with. Keep it out of direct sun, which burns the leaves.",
    light: "low",
    watering: "weekly",
    pet_safe: true,
    variants: sizes([950, 7], [1700, 5], [3000, 1]),
  },

  // Bright light plants
  {
    category: "bright-light-plants",
    slug: "areca-palm",
    name: "Areca palm",
    also_known_as: "Butterfly palm, Dypsis lutescens",
    summary: "A full, feathery palm that fills an empty corner by the window. Safe for pets.",
    description:
      "The areca palm likes bright shade and regular water. In a Karachi summer, check the soil twice a week. It is the largest plant we sell, and a large one will reach most people's shoulders. Turn the pot every few weeks so it grows evenly.",
    light: "shade",
    watering: "often",
    pet_safe: true,
    variants: sizes([1100, 10], [2400, 7], [4500, 2]),
  },
  {
    category: "bright-light-plants",
    slug: "rubber-plant",
    name: "Rubber plant",
    also_known_as: "Ficus elastica",
    summary: "Thick, shiny leaves on an upright stem. Grows into a small indoor tree.",
    description:
      "The rubber plant wants a bright spot near a window and hates being moved around, so pick a place and leave it there. Cut the top to make it branch. The white sap can irritate skin, so wash your hands after pruning.",
    light: "shade",
    watering: "weekly",
    pet_safe: false,
    variants: sizes([800, 13], [1600, 9], [3400, 4]),
  },
  {
    category: "bright-light-plants",
    slug: "spider-plant",
    name: "Spider plant",
    also_known_as: "Chlorophytum comosum",
    summary: "Arching striped leaves and baby plants you can pot up and give away. Safe for pets.",
    description:
      "The spider plant sends out long stems with small plants on the end. Press one into damp soil and it will root. It suits a hanging pot or a high shelf in a bright room. Cats like to bat the leaves, and that is fine.",
    light: "shade",
    watering: "weekly",
    pet_safe: true,
    variants: sizes([400, 22], [750, 16], [1300, 6]),
  },
  {
    category: "bright-light-plants",
    slug: "aloe-vera",
    name: "Aloe vera",
    also_known_as: "Gheekwar, kunwar gandal",
    summary: "A sun-loving succulent for the balcony or a south-facing window.",
    description:
      "Aloe vera needs more sun than anything else we sell, so give it a balcony or your brightest window. Water it well, then leave it alone until the soil is dry all the way down. If the leaves turn thin and curl inwards, it is thirsty.",
    light: "sun",
    watering: "rarely",
    pet_safe: false,
    variants: sizes([350, 20], [650, 15], [1200, 0]),
  },

  // Pots
  {
    category: "pots",
    slug: "ceramic-pot",
    name: "Ceramic pot",
    summary: "A glazed pot with a matching saucer. Holds moisture longer than bare clay.",
    description:
      "The glaze stops water escaping through the sides, so soil stays damp for longer. That suits plants you water about once a week. It has a drainage hole and a saucer to protect your floor. Small is 15 cm wide, medium 20 cm and large 28 cm.",
    image_note: "Photo shows Cream",
    variants: pots(["Cream", "Blue"], [
      ["Small", 850, [12, 9]],
      ["Medium", 1450, [10, 6]],
      ["Large", 2600, [4, 3]],
    ]),
  },
  {
    category: "pots",
    slug: "terracotta-pot",
    name: "Terracotta pot",
    also_known_as: "Clay pot, mitti ka gamla",
    summary: "The classic clay gamla. Soil dries quickly, which suits plants that hate wet roots.",
    description:
      "Bare clay lets water pass through the sides, so roots get air and soil dries faster. That makes it the right pot for snake plants, ZZ plants and aloe vera. White marks on the outside are salts from the water and brush off. Small is 15 cm wide, medium 20 cm and large 28 cm.",
    image: "/products/terracotta-clay-pot.jpg",
    image_note: "Photo shows Plain clay",
    variants: pots(["Plain clay", "White band"], [
      ["Small", 250, [30, 18]],
      ["Medium", 450, [24, 12]],
      ["Large", 900, [8, 5]],
    ]),
  },
  {
    category: "pots",
    slug: "hanging-pot",
    name: "Hanging pot",
    summary: "A light pot with hangers, for trailing plants on a balcony or by a window.",
    description:
      "Hang it from a ceiling hook or balcony rail and let a money plant or spider plant spill over the side. It is made of plastic, so it stays light even after watering. Use a hook rated for at least 5 kg. Small is 15 cm wide and medium is 20 cm.",
    image_note: "Photo shows Clay red",
    variants: pots(["Clay red", "White"], [
      ["Small", 550, [15, 11]],
      ["Medium", 950, [9, 7]],
    ]),
  },
  {
    category: "pots",
    slug: "self-watering-pot",
    name: "Self-watering pot",
    summary: "Fill the tank at the bottom and the plant drinks as it needs. Good for thirsty plants.",
    description:
      "A wick pulls water up from a tank under the soil, so the plant is never flooded and rarely dry. It helps with thirsty plants in summer and when you travel for a few days. Do not use it for succulents, which need to dry out. Small is 15 cm wide, medium 20 cm and large 28 cm.",
    image: "/products/self-watering-white-pot.jpg",
    image_note: "Photo shows White (a similar pot)",
    variants: pots(["White", "Green"], [
      ["Small", 950, [10, 8]],
      ["Medium", 1650, [8, 5]],
      ["Large", 2900, [3, 2]],
    ]),
  },

  // Soil and care
  {
    category: "soil-and-care",
    slug: "indoor-potting-mix",
    name: "Indoor potting mix",
    summary: "A light everyday mix for leafy houseplants. Drains well but holds some moisture.",
    description:
      "Made with coco peat, compost and perlite. Use it for money plants, palms, aglaonema and most other leafy plants. A 2 kg bag fills a small pot, 5 kg a medium pot and 10 kg a large pot.",
    variants: [
      { size: "2 kg", price: 300, stock: 30 },
      { size: "5 kg", price: 650, stock: 20 },
      { size: "10 kg", price: 1150, stock: 9 },
    ],
  },
  {
    category: "soil-and-care",
    slug: "succulent-mix",
    name: "Succulent mix",
    summary: "A gritty mix that dries fast, for aloe vera, snake plants and ZZ plants.",
    description:
      "Made with coarse sand, perlite and a little compost. Water runs straight through, so thick roots do not sit wet and rot. A 2 kg bag fills a small pot, 5 kg a medium pot and 10 kg a large pot.",
    variants: [
      { size: "2 kg", price: 380, stock: 22 },
      { size: "5 kg", price: 800, stock: 14 },
      { size: "10 kg", price: 1400, stock: 6 },
    ],
  },
  {
    category: "soil-and-care",
    slug: "liquid-plant-food",
    name: "Liquid plant food",
    also_known_as: "Fertiliser",
    summary: "Mix a capful into your watering can every two weeks while plants are growing.",
    description:
      "A balanced feed for leafy houseplants. Use one capful in 2 litres of water every two weeks from March to October, and stop in winter. More is not better, because too much feed burns the roots. Keep the bottle away from children and pets.",
    variants: [
      { size: "250 ml", price: 450, stock: 18 },
      { size: "500 ml", price: 800, stock: 10 },
    ],
  },
  {
    category: "soil-and-care",
    slug: "neem-oil-spray",
    name: "Neem oil spray",
    summary: "A ready-to-use spray for mealybugs, aphids and other small pests.",
    description:
      "Spray the tops and undersides of the leaves in the evening, once a week until the pests are gone. Test one leaf first and wait a day. It has a strong smell that fades overnight, so spray on the balcony if you can. Keep pets away until the leaves are dry.",
    variants: [
      { size: "250 ml", price: 400, stock: 16 },
      { size: "500 ml", price: 700, stock: 8 },
    ],
  },
];
