'use strict';

const COMMUNITY_STATS = {
  totalSwaps: 3247,
  waterSaved: 9400000,
  co2Avoided: 18600,
  itemsInCirculation: 12800
};

const ENV_SAVINGS = {
  'Tops':        { water: 2700, co2: 4,  waterCtx: '~42 showers',     co2Ctx: 'driving ~20 km' },
  'Bottoms':     { water: 7600, co2: 8,  waterCtx: '~117 showers',    co2Ctx: 'driving ~40 km' },
  'Outerwear':   { water: 4200, co2: 7,  waterCtx: '~65 showers',     co2Ctx: 'driving ~35 km' },
  'Dresses':     { water: 3500, co2: 5,  waterCtx: '~54 showers',     co2Ctx: 'driving ~25 km' },
  'Shoes':       { water: 1200, co2: 3,  waterCtx: '~18 showers',     co2Ctx: 'driving ~15 km' },
  'Accessories': { water:  500, co2: 1,  waterCtx: '~8 showers',      co2Ctx: 'driving ~5 km'  },
};

const CONDITIONS = ['Like New', 'Excellent', 'Good', 'Fair', 'Worn'];

const LISTINGS_DATA = [
  {
    id: 1, name: "Vintage Levi's Denim Jacket", brand: "Levi's",
    category: "Outerwear", size: "M", condition: "Excellent", conditionIndex: 1,
    lister: "maya.j", listerName: "Maya J.", swapScore: 4.8, reputation: 4.9, swapCount: 23,
    styleTags: ["Vintage","Casual","Denim"],
    swapNote: "Looking for cozy knits — sweaters or hoodies preferred",
    added: "2026-05-28"
  },
  {
    id: 2, name: "Beige Ribbed Knit Sweater", brand: "COS",
    category: "Tops", size: "S", condition: "Like New", conditionIndex: 0,
    lister: "thriftedbyeli", listerName: "Eli R.", swapScore: 4.5, reputation: 4.6, swapCount: 14,
    styleTags: ["Minimal","Cozy","Neutral"],
    swapNote: "Open to dresses or trousers",
    added: "2026-06-01"
  },
  {
    id: 3, name: "Black Wide Leg Trousers", brand: "Arket",
    category: "Bottoms", size: "28", condition: "Good", conditionIndex: 2,
    lister: "closetclean", listerName: "Alex C.", swapScore: 4.2, reputation: 4.3, swapCount: 9,
    styleTags: ["Editorial","Work","Minimal"],
    swapNote: "Prefer tops or outerwear in return",
    added: "2026-05-30"
  },
  {
    id: 4, name: "Floral Wrap Dress", brand: "& Other Stories",
    category: "Dresses", size: "M", condition: "Like New", conditionIndex: 0,
    lister: "sam.rewear", listerName: "Sam W.", swapScore: 5.0, reputation: 5.0, swapCount: 31,
    styleTags: ["Floral","Summer","Feminine"],
    swapNote: "Looking for casual tops or quality denim",
    added: "2026-06-02"
  },
  {
    id: 5, name: "Oversized Graphic Hoodie", brand: "Carhartt WIP",
    category: "Tops", size: "L", condition: "Good", conditionIndex: 2,
    lister: "loopwardrobe", listerName: "Jordan L.", swapScore: 3.9, reputation: 4.0, swapCount: 7,
    styleTags: ["Streetwear","Oversized","Casual"],
    swapNote: "Anything goes — open to all offers",
    added: "2026-05-25"
  },
  {
    id: 6, name: "White Button Down Oxford", brand: "Uniqlo",
    category: "Tops", size: "S", condition: "Excellent", conditionIndex: 1,
    lister: "cleancloset", listerName: "Priya M.", swapScore: 4.7, reputation: 4.8, swapCount: 19,
    styleTags: ["Classic","Work","Crisp"],
    swapNote: "Swap for quality trousers or a nice knit",
    added: "2026-06-03"
  },
  {
    id: 7, name: "Brown Leather Look Boots", brand: "Vagabond",
    category: "Shoes", size: "7", condition: "Good", conditionIndex: 2,
    lister: "stepup.swap", listerName: "Nour K.", swapScore: 4.4, reputation: 4.5, swapCount: 12,
    styleTags: ["Autumn","Boots","Leather"],
    swapNote: "Looking for sneakers or sandals",
    added: "2026-05-27"
  },
  {
    id: 8, name: "Puffer Vest", brand: "Columbia",
    category: "Outerwear", size: "M", condition: "Like New", conditionIndex: 0,
    lister: "northlook", listerName: "Chris T.", swapScore: 4.6, reputation: 4.7, swapCount: 17,
    styleTags: ["Outdoors","Winter","Practical"],
    swapNote: "Swap for a denim jacket or cozy knitwear",
    added: "2026-06-04"
  }
];

const REVIEWS_DATA = {
  "maya.j": [
    { reviewer: "Eli R.", text: "Quick responder, item exactly as described", rating: 5, anon: false },
    { reviewer: "Anonymous", text: "Smooth swap, would trade again", rating: 5, anon: true },
    { reviewer: "Sam W.", text: "Packaged carefully, great communicator", rating: 5, anon: false }
  ],
  "thriftedbyeli": [
    { reviewer: "Alex C.", text: "Lovely swap, item was pristine", rating: 5, anon: false },
    { reviewer: "Anonymous", text: "Reliable and kind", rating: 4, anon: true }
  ],
  "closetclean": [
    { reviewer: "Jordan L.", text: "Easy going, quick replies", rating: 4, anon: false },
    { reviewer: "Anonymous", text: "Item as described", rating: 4, anon: true }
  ],
  "sam.rewear": [
    { reviewer: "Priya M.", text: "Best swap experience yet. Item immaculate.", rating: 5, anon: false },
    { reviewer: "Chris T.", text: "Super fast response, 10/10", rating: 5, anon: false },
    { reviewer: "Anonymous", text: "Exactly as described. Very responsive.", rating: 5, anon: true }
  ],
  "loopwardrobe": [
    { reviewer: "Nour K.", text: "Chill to deal with, fair trade", rating: 4, anon: false }
  ],
  "cleancloset": [
    { reviewer: "Maya J.", text: "Fast replies, gorgeous item", rating: 5, anon: false },
    { reviewer: "Anonymous", text: "Item described perfectly", rating: 5, anon: true }
  ],
  "stepup.swap": [
    { reviewer: "Eli R.", text: "Reliable, well packaged", rating: 4, anon: false },
    { reviewer: "Anonymous", text: "Good communicator", rating: 5, anon: true }
  ],
  "northlook": [
    { reviewer: "Sam W.", text: "Prompt and professional", rating: 5, anon: false },
    { reviewer: "Alex C.", text: "Great swap! Would trade again.", rating: 5, anon: false }
  ]
};

const CONVERSATIONS_DATA = [
  {
    id: "conv1", withUser: "sam.rewear", withName: "Sam W.",
    withBio: "Sustainable fashion lover · 31 swaps completed",
    aboutItemId: 1, state: "inquiry", unread: 2,
    lastMessage: "Hey! Is the jacket still available? 👀", time: "2m ago",
    messages: [
      { from: "them", text: "Hey! Is the Levi's jacket still available? 👀", time: "2m ago" },
      { from: "them", text: "I have a Floral Wrap Dress in M if you'd be up for a swap?", time: "1m ago" }
    ]
  },
  {
    id: "conv2", withUser: "thriftedbyeli", withName: "Eli R.",
    withBio: "Slow fashion advocate · 14 swaps completed",
    aboutItemId: 4, state: "offer", unread: 1,
    lastMessage: "I can do the ribbed sweater for your dress!", time: "18m ago",
    messages: [
      { from: "me", text: "Hi! I love your ribbed knit sweater. Would you swap for my Floral Wrap Dress?", time: "25m ago" },
      { from: "them", text: "Oh, I love that dress! What condition is it in?", time: "22m ago" },
      { from: "me", text: "Like new — worn once to a friend's birthday. Photos available!", time: "20m ago" },
      { from: "them", text: "That looks perfect. I can do the ribbed sweater for your dress! Sound good?", time: "18m ago" }
    ]
  },
  {
    id: "conv3", withUser: "cleancloset", withName: "Priya M.",
    withBio: "Curated closet · Nepean, ON · 19 swaps completed",
    aboutItemId: 6, state: "completed", unread: 0,
    lastMessage: "Swap complete! Enjoy the Oxford 🌿", time: "3d ago",
    messages: [
      { from: "them", text: "Hi! Interested in your Oversized Hoodie for my Oxford shirt. Open to a swap?", time: "3d ago" },
      { from: "me", text: "Yes! Love the Oxford. My hoodie is size L, good condition, barely worn.", time: "3d ago" },
      { from: "them", text: "Sounds perfect. Want to meet at Nepean Sportsplex on Thursday?", time: "3d ago" },
      { from: "me", text: "Thursday works great — say 4pm?", time: "3d ago" },
      { from: "them", text: "Swap confirmed! See you then 🤝", time: "3d ago" },
      { from: "them", text: "Swap complete! Enjoy the Oxford 🌿", time: "3d ago", type: "completed" }
    ]
  }
];

const QUICK_REPLIES = [
  "Is this still available?",
  "What condition is it in?",
  "I'm interested — let's swap!",
  "Can we meet in Nepean?",
  "Sounds good to me!",
  "Swap confirmed 🤝"
];

const ONBOARDING_DATA = [
  {
    stat: "100B",
    label: "garments produced every year",
    context: "Most end up in landfill within 12 months of production. The system is designed to discard.",
    source: "UNEP"
  },
  {
    stat: "10%",
    label: "of global carbon emissions",
    context: "Fashion outpollutes international aviation and shipping combined. Fast fashion keeps pushing that number up.",
    source: "UNEP, 2022"
  },
  {
    stat: "7×",
    label: "average wears before disposal",
    context: "We wear a garment less than once a month before discarding it. Re:Wear is built to change that habit.",
    source: "Ellen MacArthur Foundation"
  }
];

const WHY_SWAP = [
  { icon: "🌍", title: "Diverts from landfill", text: "Each swap keeps a garment circulating and out of the 92 million tonnes of textile waste produced annually." },
  { icon: "💧", title: "Saves real resources", text: "One pair of jeans takes 7,600 L to produce. Swapping instead of buying cuts that footprint to zero." },
  { icon: "🔁", title: "Breaks the fast fashion loop", text: "Re:Wear replaces the impulse to buy new with a reuse habit — reshaping how students relate to clothing." }
];

const DEMO_PROFILE = {
  name: "Your Name", username: "you", location: "Nepean, ON",
  swapScore: 0, reputation: 0, swapsMade: 0,
  waterSaved: 0, co2Avoided: 0, savedItems: [],
  activeListings: [], completedSwaps: [],
  monthlyGoal: 4, monthlyProgress: 0, joinDate: "June 2026"
};
