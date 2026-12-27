const FOOD_LIST = [
  {
    name: "Beef Lasagna (Pizza Hut / Canadian / ZAC)",
    store: "Pizza Hut / FairPrice",
    emoji: "🍝",
    image: "images/lasagna.png",
    price: "~S$7.34 – S$14.72",
    category: "meal",
    tags: ["celebration", "cheesy", "gravy", "shareable"],
    fried: false,
    cheese: true,
    gravy: true,
    desc: "Rich layered beef & melted mozzarella comfort food saved for big wins, awards, or finishing a tough task.",
    deal: "💡 FairPrice Halal ZAC Beef Lasagna (350g) is ~S$7.34 or Any 2 for S$13.90!",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=Pizza%20Hut"
  },
  {
    name: "Shredded Chicken Porridge + Fried Wontons",
    store: "Fitra Chicken Rice",
    emoji: "🥣",
    image: "images/porridge.png",
    price: "~S$6.50 – S$13.00",
    category: "meal",
    tags: ["sick", "gravy"],
    fried: false,
    cheese: false,
    gravy: true,
    desc: "Warm, soothing shredded chicken porridge paired with crispy fried chicken wontons—cheap and filling sick-day meal.",
    deal: "💡 Walk-in at Punggol Kopitiam is ~S$4.50; on GrabFood, hit S$12+ to skip small-order fees.",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=Fitra%20Chicken%20Rice"
  },
  {
    name: "Maggi Curry (Stir-Fry or Soup)",
    store: "Home Cooked",
    emoji: "🍜",
    image: "images/maggi.png",
    price: "~S$0.70 / pack",
    category: "meal",
    tags: ["gravy"],
    fried: false,
    cheese: false,
    gravy: true,
    desc: "Simple one-pan stir-fried Maggi curry or classic soupy curry noodles—quick home go-to.",
    deal: "💡 FairPrice 5-pack bundle (~S$3.10)—add an egg for extra protein.",
    grabUrl: "https://www.fairprice.com.sg/search?query=maggi%20curry"
  },
  {
    name: "Freezepak Crispy Chicken Nuggets",
    store: "Home Cooked",
    emoji: "🍗",
    image: "images/freezepak.png",
    price: "~S$9.95 / 1kg",
    category: "snack",
    tags: ["shareable"],
    fried: true,
    cheese: false,
    gravy: false,
    desc: "Air-fried golden nuggets that taste like McDonald's McNuggets on a budget.",
    deal: "💡 FairPrice 1kg bag promo is ~S$9.95 (~S$0.20 per nugget).",
    grabUrl: "https://www.fairprice.com.sg/search?query=freezepak%20nuggets"
  },
  {
    name: "Homemade 7-Eleven Style Egg Mayo",
    store: "Home Cooked",
    emoji: "🥚",
    image: "images/eggmayo.png",
    price: "~S$1.20 / serving",
    category: "snack",
    tags: [],
    fried: false,
    cheese: false,
    gravy: false,
    desc: "Hard-boiled eggs mashed with creamy mayo—rich, smooth, and easy to eat straight or as a dip.",
    deal: "💡 Way cheaper than S$4.80 store sandwiches—takes 10 mins to make.",
    grabUrl: "https://www.fairprice.com.sg/search?query=mayonnaise"
  },
  {
    name: "Cajun Fries & Mashed Potatoes",
    store: "Popeyes",
    emoji: "🍟",
    image: "images/popeyes.png",
    price: "~S$6.00 (Bundle)",
    category: "snack",
    tags: ["shareable", "gravy"],
    fried: true,
    cheese: false,
    gravy: true,
    desc: "Crispy seasoned Cajun fries paired with silky mashed potatoes smothered in Cajun gravy and spring onions.",
    deal: "💡 Pick '2 Sides for S$6.00' on GrabFood instead of buying separately (~S$9.95)!",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=Popeyes"
  },
  {
    name: "Wonton Noodles Set B",
    store: "Encik Tan",
    emoji: "🥢",
    image: "images/wonton.png",
    price: "~S$10.20",
    category: "meal",
    tags: ["gravy"],
    fried: true,
    cheese: false,
    gravy: true,
    desc: "Springy noodles with boiled wantons in rich soup and a side of crispy fried wantons.",
    deal: "💡 Add a drink or side on GrabFood to clear the S$15 small-order threshold.",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=Encik%20Tan"
  },
  {
    name: "Chicken Cutlet Curry Rice",
    store: "Encik Tan",
    emoji: "🍛",
    image: "images/curryrice.png",
    price: "~S$8.10 – S$8.70",
    category: "meal",
    tags: ["gravy"],
    fried: true,
    cheese: false,
    gravy: true,
    desc: "Crispy, tender chicken cutlet drenched in thick, savory curry gravy over steamed rice.",
    deal: "💡 The ~S$8.70 Value Meal Set includes a drink.",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=Encik%20Tan"
  },
  {
    name: "Butter Chicken Biryani + Egg Mayo Sandwich",
    store: "7-Eleven",
    emoji: "🥪",
    image: "images/7eleven.png",
    price: "~S$9.00 – S$10.30",
    category: "meal",
    tags: ["gravy"],
    fried: false,
    cheese: false,
    gravy: true,
    desc: "Tangy Butter Chicken Biryani paired with a soft Egg Mayo sandwich dipped straight into the curry.",
    deal: "💡 Walk down to Blk 195E 7-Eleven or order via GrabFood (7-Eleven Deli).",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=7-Eleven"
  },
  {
    name: "Triple Cheeseburger Meal",
    store: "McDonald's",
    emoji: "🍔",
    image: "images/triplecheese.png",
    price: "~S$9.55",
    category: "meal",
    tags: ["cheesy", "shareable"],
    fried: false,
    cheese: true,
    gravy: false,
    desc: "Three juicy beef patties stacked with melty cheese—very filling when you want a heavy burger.",
    deal: "💡 Check McDonald's App deals for S$2–S$3 off burger meals.",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=McDonald's"
  },
  {
    name: "Buttermilk Crispy Chicken (No Pineapple/Lettuce)",
    store: "McDonald's",
    emoji: "🍔",
    image: "images/buttermilk.png",
    price: "~S$11.05",
    category: "meal",
    tags: ["cheesy"],
    fried: true,
    cheese: true,
    gravy: false,
    desc: "Whole-muscle chicken thigh glazed in rich, silky buttermilk sauce—customize to drop pineapple & lettuce.",
    deal: "💡 Tap 'Customize' on GrabFood to untick pineapple & lettuce.",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=McDonald's"
  },
  {
    name: "McCrispy Fried Chicken Signature",
    store: "McDonald's",
    emoji: "🍗",
    image: "images/mccrispy.png",
    price: "From ~S$8.40",
    category: "meal",
    tags: [],
    fried: true,
    cheese: false,
    gravy: false,
    desc: "Crispy chicken paired with soft buns and signature sauce that hits just right.",
    deal: "💡 Watch for McCrispy 3pc/4pc delivery promos (up to 33% off).",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=McDonald's"
  },
  {
    name: "Breakfast Wrap Chicken Sausage",
    store: "McDonald's",
    emoji: "🌯",
    image: "images/breakfastwrap.png",
    price: "~S$6.65 – S$8.00",
    category: "meal",
    tags: ["breakfast", "cheesy"],
    fried: true,
    cheese: true,
    gravy: false,
    desc: "Sausage patty, cheese, scrambled eggs, ketchup, and crispy hashbrown in one explosive morning wrap.",
    deal: "💡 Check McDonald's App before 11am for breakfast wrap deals.",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=McDonald's"
  },
  {
    name: "Double Sausage McMuffin (w/ or w/o Egg)",
    store: "McDonald's",
    emoji: "🥯",
    image: "images/mcmuffin.png",
    price: "~S$7.40 – S$8.40",
    category: "meal",
    tags: ["breakfast", "cheesy"],
    fried: false,
    cheese: true,
    gravy: false,
    desc: "Sweet-savory muffin with double sausage patties—add egg for protein or skip for pure umami.",
    deal: "💡 Skipping egg saves ~S$1.00 on the Extra Value Meal.",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=McDonald's"
  },
  {
    name: "Golden Crispy Hashbrown",
    store: "McDonald's",
    emoji: "🥔",
    image: "images/hashbrown.png",
    price: "~S$3.00",
    category: "snack",
    tags: ["breakfast"],
    fried: true,
    cheese: false,
    gravy: false,
    desc: "Golden crispy outside with a fluffy white potato inside.",
    deal: "💡 Often S$1.50–S$2.00 on the McDonald's App.",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=McDonald's"
  },
  {
    name: "20pc Hot & Crispy Chicken Bites + 3 Dips",
    store: "KFC",
    emoji: "🍿",
    image: "images/kfcbites.png",
    price: "~S$13.80 – S$16.50",
    category: "snack",
    tags: ["shareable", "cheesy"],
    fried: true,
    cheese: true,
    gravy: false,
    desc: "Extra-crispy flour-battered chicken pops paired with 3 Cheesy Onion dips.",
    deal: "💡 Works out to ~S$0.69 per piece with 3 dips included.",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=KFC"
  },
  {
    name: "Original Recipe Stacker Box",
    store: "KFC",
    emoji: "🍔",
    image: "images/stackerbox.png",
    price: "~S$13.55 – S$16.75",
    category: "meal",
    tags: ["shareable", "gravy"],
    fried: true,
    cheese: true,
    gravy: true,
    desc: "Double non-spicy Original Recipe chicken fillets boxed with fried chicken, mash/fries, and drink.",
    deal: "💡 KFC App 'The Stacker Combo' goes for ~S$12.00.",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=KFC"
  },
  {
    name: "Famous Potato Bowl",
    store: "KFC",
    emoji: "🥔",
    image: "images/potatobowl.png",
    price: "~S$5.00",
    category: "meal",
    tags: ["sick", "gravy"],
    fried: true,
    cheese: false,
    gravy: true,
    desc: "Silky whipped potato smothered in gravy with 3 crispy chicken bites.",
    deal: "💡 Watch for KFC's 25% off Famous Bowl deal (~S$3.75).",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=KFC"
  },
  {
    name: "Croissan'wich w/ Egg (Chicken Sausage / Turkey Bacon)",
    store: "Burger King",
    emoji: "🥐",
    image: "images/croissanwich.png",
    price: "~S$7.55 – S$8.05",
    category: "meal",
    tags: ["breakfast", "cheesy"],
    fried: false,
    cheese: true,
    gravy: false,
    desc: "Flaky croissant stuffed with fluffy egg, melted cheese, and savory turkey bacon or chicken sausage.",
    deal: "💡 Available before 11am; bundle with hashbrowns for better value.",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=Burger%20King"
  },
  {
    name: "BBQ Turkey Bacon Beef Burger",
    store: "Burger King",
    emoji: "🍔",
    image: "images/bbqturkey.png",
    price: "~S$9.50 – S$12.90",
    category: "meal",
    tags: ["cheesy"],
    fried: false,
    cheese: true,
    gravy: false,
    desc: "Two juicy flame-grilled beef patties with turkey bacon, cheese, and smoky BBQ sauce.",
    deal: "💡 Kiosk code 'DK15' for Single BBQ Turkey Bacon + Onion Rings + Pie + Drink (~S$8.95)!",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=Burger%20King"
  },
  {
    name: "BK Onion Rings & Cheesy Fries",
    store: "Burger King",
    emoji: "🧅",
    image: "images/bksides.png",
    price: "~S$4.20 – S$6.45",
    category: "snack",
    tags: ["shareable", "cheesy"],
    fried: true,
    cheese: true,
    gravy: false,
    desc: "BK's signature crunchy onion rings and savory nacho cheesy fries.",
    deal: "💡 Kiosk code 'DK7' gets 2x Reg Cheesy Fries for ~S$5.00!",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=Burger%20King"
  },
  {
    name: "Grilled Peri-Peri Chicken w/ Paella Rice",
    store: "Fish & Co.",
    emoji: "🍗",
    image: "images/periperi.png",
    price: "~S$17.90 – S$22.95",
    category: "meal",
    tags: ["celebration"],
    fried: false,
    cheese: false,
    gravy: false,
    desc: "Lightly spicy, tangy grilled peri-peri chicken served with fluffy paella rice and bell peppers.",
    deal: "💡 Weekday Set Lunch (11am–5pm) starts from ~S$15.90++.",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=Fish%20%26%20Co"
  },
  {
    name: "New York Fish & Chips",
    store: "Fish & Co.",
    emoji: "🐟",
    image: "images/nyfish.png",
    price: "~S$14.11 – S$20.95",
    category: "meal",
    tags: ["celebration", "cheesy"],
    fried: true,
    cheese: true,
    gravy: false,
    desc: "Crispy battered fish stuffed with mozzarella and sundried tomato sauce with tartar sauce.",
    deal: "💡 GrabFood offers the Petite portion for ~S$14.11!",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=Fish%20%26%20Co"
  },
  {
    name: "3pc Chicken & Crazy Potatoes",
    store: "Long John Silver's",
    emoji: "🍟",
    image: "images/ljschicken.png",
    price: "~S$7.40 + S$3.80",
    category: "meal",
    tags: ["shareable", "cheesy"],
    fried: true,
    cheese: true,
    gravy: false,
    desc: "Crispy battered seasoned chicken paired with nacho-cheese Crazy Potatoes.",
    deal: "💡 The 3pc Chicken Golden Deal (~S$7.40) includes fries & drink!",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=Long%20John%20Silver's"
  },
  {
    name: "Grilled Cajun Chicken / Cajun Sub",
    store: "Long John Silver's",
    emoji: "🥖",
    image: "images/cajunsub.png",
    price: "~S$7.90 – S$9.30",
    category: "meal",
    tags: ["cheesy"],
    fried: false,
    cheese: true,
    gravy: false,
    desc: "Tangy grilled Cajun chicken over rice with carrots or in a sub with melted cheese & tomatoes.",
    deal: "💡 Cajun Chicken Sub a la carte is ~S$7.90; Grill Plate is ~S$9.30.",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=Long%20John%20Silver's"
  },
  {
    name: "Texas Chicken Breakfast Sandwich / Wrap",
    store: "Texas Chicken",
    emoji: "🍳",
    image: "images/texasbreakfast.png",
    price: "~S$6.50 – S$9.20",
    category: "meal",
    tags: ["breakfast"],
    fried: true,
    cheese: true,
    gravy: false,
    desc: "10/10 morning favorite—scrambled eggs and tender chicken with hashbrown & drink.",
    deal: "💡 Sausage & Egg Wrap Combo is ~S$6.50 (8am–11am).",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=Texas%20Chicken"
  },
  {
    name: "Dessert Treat (Period Craving Redirect)",
    store: "GrabFood Desserts / 7-Eleven",
    emoji: "🍰",
    image: "images/dessert.png",
    price: "~S$4.50 – S$10.00",
    category: "snack",
    tags: ["dessert", "period"],
    fried: false,
    cheese: false,
    gravy: false,
    desc: "Sweet dessert fix for period cravings—waffles, brownies, ice cream, or acai.",
    deal: "💡 Redirects straight to GrabFood Desserts around Punggol!",
    grabUrl: "https://food.grab.com/sg/en/restaurants?search=Dessert"
  }
];

// Branching Question State
const state = {
  company: null,        // "alone" | "together"
  restaurant: "any",    // specific store or "any"
  fried: null,          // true | false
  cheese: null,         // true | false
  gravy: null           // true | false
};

let historyStack = [];
let activePool = [];
let rerollPool = [];
let isSpinning = false;
let shellItems = [];
let isShellCovered = false;
let isShellAnimating = false;

// DOM Refs
const progressContainer = document.getElementById("progress-container");
const progressBar = document.getElementById("progress-bar");
const screenStart = document.getElementById("screen-start");
const screenCategory = document.getElementById("screen-category");
const screenQuestion = document.getElementById("screen-question");
const screenShell = document.getElementById("screen-shell");
const screenResult = document.getElementById("screen-result");

const qStep = document.getElementById("q-step");
const qTitle = document.getElementById("q-title");
const qSubtitle = document.getElementById("q-subtitle");
const qOptions = document.getElementById("q-options");
const btnBack = document.getElementById("btn-back");
const btnInstantRandom = document.getElementById("btn-instant-random");

const servingReveal = document.getElementById("serving-reveal");
const servingImg = document.getElementById("serving-img");
const servingEmoji = document.getElementById("serving-emoji");

const winnerCard = document.getElementById("winner-card");
const winnerBadge = document.getElementById("winner-badge");
const winnerPrice = document.getElementById("winner-price");
const winnerImg = document.getElementById("winner-img");
const winnerEmoji = document.getElementById("winner-emoji");
const winnerStore = document.getElementById("winner-store");
const winnerName = document.getElementById("winner-name");
const btnGrabLink = document.getElementById("btn-grab-link");
const winnerDesc = document.getElementById("winner-desc");
const winnerDeal = document.getElementById("winner-deal");

const rerollArena = document.getElementById("reroll-arena");
const slotCards = Array.from(document.querySelectorAll(".slot-card"));
const btnReroll = document.getElementById("btn-reroll");
const rerollLabel = document.getElementById("reroll-label");

function shuffle(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

function swapScreen(fromEl, toEl, cb) {
  fromEl.classList.remove("active");
  fromEl.classList.add("fading-out");
  setTimeout(() => {
    fromEl.classList.remove("fading-out");
    fromEl.classList.add("hidden");
    if (cb) cb();
    toEl.classList.remove("hidden");
    void toEl.offsetWidth;
    toEl.classList.add("active");
  }, 190);
}

function setProgress(pct) {
  progressContainer.classList.remove("hidden");
  progressBar.style.width = `${pct}%`;
}

// Start Screen: Cloche pans forward to enter Savor Your Picks
function enterCategories() {
  screenStart.classList.add("opening");
  setTimeout(() => {
    screenStart.classList.remove("opening");
    setProgress(10);
    swapScreen(screenStart, screenCategory);
  }, 420);
}
screenStart.addEventListener("click", enterCategories);
screenStart.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    enterCategories();
  }
});

// Category Buttons: Meal / Snacks / Drinks
document.querySelectorAll("[data-cat]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const cat = btn.dataset.cat;
    if (cat === "meal") {
      historyStack = [];
      state.company = null;
      state.restaurant = "any";
      state.fried = null;
      state.cheese = null;
      state.gravy = null;
      swapScreen(screenCategory, screenQuestion, () => renderStep("company"));
    } else if (cat === "snack") {
      activePool = shuffle(FOOD_LIST.filter((i) => i.category === "snack"));
      refreshRerollSlots(activePool[0]);
      serveWithClocheAnimation(activePool[0], "Snack Pick", screenCategory);
    } else {
      alert("Drinks menu is coming soon! Pick Meal or Snacks for now.");
    }
  });
});

document.getElementById("btn-cat-random").addEventListener("click", () => {
  activePool = shuffle(FOOD_LIST);
  refreshRerollSlots(activePool[0]);
  serveWithClocheAnimation(activePool[0], "Pure Random Roll", screenCategory);
});

document.getElementById("btn-cat-shell").addEventListener("click", () => {
  dealShellGame();
  swapScreen(screenCategory, screenShell);
});

// Separate Question Steps
const STEPS = {
  company: {
    progress: 18,
    stepLabel: "First Things First",
    title: "Ordering alone or with someone?",
    subtitle: "Helps narrow down solo meals vs. shareable picks.",
    type: "grid",
    options: [
      { label: "Just Me", emoji: "🙋‍♀️", action: () => { state.company = "alone"; goStep("restaurant"); } },
      { label: "With Someone", emoji: "👯‍♀️", action: () => { state.company = "together"; goStep("restaurant"); } }
    ]
  },
  restaurant: {
    progress: 28,
    stepLabel: "Pick a Spot",
    title: "Any specific restaurant in mind?",
    subtitle: "Choose one first, or let the quiz decide across all spots.",
    type: "grid",
    options: [
      { label: "Any / Surprise Me", emoji: "✨", action: () => { state.restaurant = "any"; goStep("period"); } },
      { label: "McDonald's", emoji: "🍔", action: () => pickRestaurant("McDonald's") },
      { label: "KFC", emoji: "🍗", action: () => pickRestaurant("KFC") },
      { label: "Burger King", emoji: "👑", action: () => pickRestaurant("Burger King") },
      { label: "Encik Tan", emoji: "🍛", action: () => pickRestaurant("Encik Tan") },
      { label: "Popeyes", emoji: "🍟", action: () => pickRestaurant("Popeyes") },
      { label: "Long John Silver's", emoji: "🐟", action: () => pickRestaurant("Long John Silver's") },
      { label: "Fish & Co.", emoji: "🍽️", action: () => pickRestaurant("Fish & Co.") },
      { label: "Home Cooked", emoji: "🏠", action: () => pickRestaurant("Home Cooked") }
    ]
  },
  period: {
    progress: 40,
    stepLabel: "What vibe are we feeling right now?",
    title: "Period Craving?",
    subtitle: "If yes, we'll redirect you to sweet dessert options!",
    type: "yesno",
    onYes: () => {
      const dessert = FOOD_LIST.find((i) => i.tags.includes("dessert"));
      activePool = shuffle(FOOD_LIST.filter((i) => i.category === "snack" || i.tags.includes("dessert")));
      refreshRerollSlots(dessert);
      serveWithClocheAnimation(dessert, "Dessert Redirect", screenQuestion);
    },
    onNo: () => goStep("sick")
  },
  sick: {
    progress: 52,
    stepLabel: "What vibe are we feeling right now?",
    title: "Is it time to be gentle, are you sick?",
    subtitle: "Warm porridge & soothing bowls if yes—or keep exploring.",
    type: "yesno",
    onYes: () => {
      activePool = shuffle(FOOD_LIST.filter((i) => i.tags.includes("sick")));
      refreshRerollSlots(activePool[0]);
      serveWithClocheAnimation(activePool[0], "Gentle Sick-Day Meal", screenQuestion);
    },
    onNo: () => goStep("breakfast")
  },
  breakfast: {
    progress: 64,
    stepLabel: "What vibe are we feeling right now?",
    title: "Is it too late for breakfast?",
    subtitle: "No = breakfast menu picks • Yes = skip to main meal quiz.",
    type: "yesno",
    onYes: () => goStep("accomplished"),
    onNo: () => {
      activePool = shuffle(FOOD_LIST.filter((i) => i.tags.includes("breakfast")));
      refreshRerollSlots(activePool[0]);
      serveWithClocheAnimation(activePool[0], "Breakfast Pick", screenQuestion);
    }
  },
  accomplished: {
    progress: 74,
    stepLabel: "What vibe are we feeling right now?",
    title: "Have you recently accomplished something big?",
    subtitle: "Time to treat yourself with comfort food?",
    type: "yesno",
    onYes: () => {
      activePool = shuffle(FOOD_LIST.filter((i) => i.tags.includes("celebration")));
      refreshRerollSlots(activePool[0]);
      serveWithClocheAnimation(activePool[0], "Big Win Treat", screenQuestion);
    },
    onNo: () => goStep("fryer")
  },
  fryer: {
    progress: 83,
    stepLabel: "What vibe are we feeling right now?",
    title: "Turn up the heat for the fryers?",
    subtitle: "No = non-oily / grilled options.",
    type: "yesno",
    onYes: () => { state.fried = true; goStep("cheese"); },
    onNo: () => { state.fried = false; goStep("cheese"); }
  },
  cheese: {
    progress: 91,
    stepLabel: "What vibe are we feeling right now?",
    title: "Cheesy Disaster?",
    subtitle: "Yes = bring on the cheese • No = cheese-free items.",
    type: "yesno",
    onYes: () => { state.cheese = true; goStep("gravy"); },
    onNo: () => { state.cheese = false; goStep("gravy"); }
  },
  gravy: {
    progress: 98,
    stepLabel: "Final Question",
    title: "Gravy or soupy?",
    subtitle: "Includes curry cutlet, porridge, noodles, and creamy gravy dishes.",
    type: "yesno",
    onYes: () => { state.gravy = true; finalizeQuiz(); },
    onNo: () => { state.gravy = false; finalizeQuiz(); }
  }
};

function pickRestaurant(name) {
  state.restaurant = name;
  const matches = FOOD_LIST.filter((i) => i.store.includes(name));
  activePool = shuffle(matches.length ? matches : FOOD_LIST);
  refreshRerollSlots(activePool[0]);
  serveWithClocheAnimation(activePool[0], name, screenQuestion);
}

function goStep(stepKey) {
  swapScreen(screenQuestion, screenQuestion, () => renderStep(stepKey));
}

function renderStep(stepKey) {
  if (historyStack[historyStack.length - 1] !== stepKey) {
    historyStack.push(stepKey);
  }
  const s = STEPS[stepKey];
  setProgress(s.progress);
  qStep.textContent = s.stepLabel;
  qTitle.textContent = s.title;
  qSubtitle.textContent = s.subtitle || "";
  qOptions.innerHTML = "";
  qOptions.classList.toggle("yesno-grid", s.type === "yesno");

  if (s.type === "yesno") {
    const yesBtn = document.createElement("button");
    yesBtn.type = "button";
    yesBtn.className = "option-btn";
    yesBtn.innerHTML = `<span class="option-emoji">✅</span><span>Yes</span>`;
    yesBtn.addEventListener("click", s.onYes);

    const noBtn = document.createElement("button");
    noBtn.type = "button";
    noBtn.className = "option-btn";
    noBtn.innerHTML = `<span class="option-emoji">❌</span><span>No</span>`;
    noBtn.addEventListener("click", s.onNo);

    qOptions.append(yesBtn, noBtn);
  } else {
    s.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.innerHTML = `<span class="option-emoji">${opt.emoji}</span><span>${opt.label}</span>`;
      btn.addEventListener("click", opt.action);
      qOptions.appendChild(btn);
    });
  }
}

btnBack.addEventListener("click", () => {
  if (historyStack.length > 1) {
    historyStack.pop();
    const prev = historyStack[historyStack.length - 1];
    swapScreen(screenQuestion, screenQuestion, () => renderStep(prev));
  } else {
    swapScreen(screenQuestion, screenCategory);
  }
});

btnInstantRandom.addEventListener("click", () => {
  activePool = shuffle(FOOD_LIST);
  refreshRerollSlots(activePool[0]);
  serveWithClocheAnimation(activePool[0], "Pure Random Roll", screenQuestion);
});

function finalizeQuiz() {
  setProgress(100);
  let pool = FOOD_LIST.filter((item) => {
    if (state.restaurant !== "any" && !item.store.includes(state.restaurant)) return false;
    if (state.fried !== null && item.fried !== state.fried) return false;
    if (state.cheese !== null && item.cheese !== state.cheese) return false;
    if (state.gravy !== null && item.gravy !== state.gravy) return false;
    return true;
  });

  // Soft fallback if filters are super tight
  if (pool.length === 0) {
    pool = FOOD_LIST.filter((item) => item.cheese === state.cheese || item.fried === state.fried);
  }
  if (pool.length === 0) pool = FOOD_LIST;

  activePool = shuffle(pool);
  refreshRerollSlots(activePool[0]);
  serveWithClocheAnimation(activePool[0], "Grand Reveal", screenQuestion);
}

function refreshRerollSlots(excludeItem) {
  const candidates = shuffle(FOOD_LIST.filter((i) => i.name !== excludeItem.name));
  rerollPool = candidates.slice(0, 3);
  rerollPool.forEach((meal, idx) => {
    const card = slotCards[idx];
    card.querySelector(".slot-emoji").textContent = meal.emoji;
    card.querySelector(".slot-name").textContent = meal.name;
    card.querySelector(".slot-tag").textContent = meal.price;
    card.classList.remove("lit", "locked");
  });
}

// Helper to show image if available, otherwise fall back cleanly to emoji
function applyMealMedia(meal, imgEl, emojiEl) {
  if (meal.image) {
    imgEl.src = meal.image;
    imgEl.classList.remove("hidden");
    emojiEl.classList.add("hidden");
    imgEl.onerror = () => {
      imgEl.classList.add("hidden");
      emojiEl.classList.remove("hidden");
    };
  } else {
    imgEl.classList.add("hidden");
    emojiEl.classList.remove("hidden");
  }
  emojiEl.textContent = meal.emoji;
}

function serveWithClocheAnimation(meal, badgeText, fromScreen) {
  swapScreen(fromScreen, screenResult, () => {
    rerollArena.classList.add("hidden");
    winnerCard.classList.add("hidden");
    applyMealMedia(meal, servingImg, servingEmoji);
    servingReveal.classList.remove("hidden");

    setTimeout(() => {
      servingReveal.classList.add("hidden");
      showWinner(meal, badgeText);
    }, 1150);
  });
}

function showWinner(meal, badgeText) {
  winnerBadge.textContent = badgeText;
  winnerPrice.textContent = meal.price;
  winnerStore.textContent = meal.store;
  winnerName.textContent = meal.name;
  winnerDesc.textContent = meal.desc;
  winnerDeal.textContent = meal.deal;
  btnGrabLink.href = meal.grabUrl;
  btnGrabLink.textContent = meal.store === "Home Cooked" ? "FairPrice" : "Grab";
  applyMealMedia(meal, winnerImg, winnerEmoji);

  winnerCard.classList.remove("hidden", "slide-down-out");
  void winnerCard.offsetWidth;
  winnerCard.classList.add("slide-up-in");
}

// 3-Card Left-to-Right Light Show Reroll
btnReroll.addEventListener("click", () => {
  if (isSpinning || rerollPool.length < 3) return;
  isSpinning = true;
  btnReroll.disabled = true;
  btnReroll.classList.add("spinning");
  rerollLabel.textContent = "Rolling...";

  winnerCard.classList.remove("slide-up-in");
  winnerCard.classList.add("slide-down-out");

  setTimeout(() => {
    winnerCard.classList.add("hidden");
    rerollArena.classList.remove("hidden");
    slotCards.forEach((c) => c.classList.remove("lit", "locked"));

    const winningIdx = Math.floor(Math.random() * 3);
    const totalSteps = 12 + winningIdx;
    let step = 0;

    function tick() {
      slotCards.forEach((c) => c.classList.remove("lit"));
      const activeIdx = step % 3;
      slotCards[activeIdx].classList.add("lit");

      if (step < totalSteps) {
        step++;
        setTimeout(tick, 70 + Math.pow(step, 1.55) * 4);
      } else {
        slotCards[activeIdx].classList.remove("lit");
        slotCards[activeIdx].classList.add("locked");

        setTimeout(() => {
          const chosen = rerollPool[winningIdx];
          rerollArena.classList.add("hidden");
          refreshRerollSlots(chosen);
          showWinner(chosen, "Lucky Roll");
          btnReroll.disabled = false;
          btnReroll.classList.remove("spinning");
          rerollLabel.textContent = "Roll Again";
          isSpinning = false;
        }, 620);
      }
    }
    tick();
  }, 280);
});

/* CLOCHE SHUFFLE GAME */
const shellCups = Array.from(document.querySelectorAll(".shell-cup"));
const shellStatus = document.getElementById("shell-status");
const shellHeading = document.getElementById("shell-heading");
const btnShellShuffle = document.getElementById("btn-shell-shuffle");

function dealShellGame() {
  isShellCovered = false;
  isShellAnimating = false;
  shellItems = shuffle(FOOD_LIST).slice(0, 3);
  shellStatus.textContent = "Step 1: Memorize the 3 dishes";
  shellHeading.textContent = "Remember your favorite, then cover & shuffle!";
  btnShellShuffle.disabled = false;
  renderShellCups();
}

function renderShellCups() {
  shellCups.forEach((cup, idx) => {
    const meal = shellItems[idx];
    cup.querySelector(".cup-emoji").textContent = meal.emoji;
    cup.querySelector(".cup-name").textContent = meal.name;
    cup.querySelector(".cup-price").textContent = meal.price;
    cup.classList.toggle("covered", isShellCovered);
    cup.classList.toggle("pickable", isShellCovered && !isShellAnimating);
    cup.style.transform = "";
  });
}

btnShellShuffle.addEventListener("click", () => {
  if (isShellAnimating) return;
  isShellAnimating = true;
  isShellCovered = true;
  btnShellShuffle.disabled = true;
  shellStatus.textContent = "Shuffling...";
  shellHeading.textContent = "Follow the cloche!";
  renderShellCups();

  let swaps = 0;
  const interval = setInterval(() => {
    const i = Math.floor(Math.random() * 3);
    let j = Math.floor(Math.random() * 3);
    while (j === i) j = Math.floor(Math.random() * 3);
    [shellItems[i], shellItems[j]] = [shellItems[j], shellItems[i]];
    const dir = i < j ? 1 : -1;
    shellCups[i].style.transform = `translateX(${dir * 22}px) translateY(-10px)`;
    shellCups[j].style.transform = `translateX(${-dir * 22}px) translateY(10px)`;
    setTimeout(renderShellCups, 170);
    swaps++;
    if (swaps >= 6) {
      clearInterval(interval);
      setTimeout(() => {
        isShellAnimating = false;
        shellStatus.textContent = "Pick a Cloche!";
        shellHeading.textContent = "Tap the cloche you tracked!";
        renderShellCups();
      }, 220);
    }
  }, 340);
});

shellCups.forEach((cup, idx) => {
  cup.addEventListener("click", () => {
    if (!isShellCovered || isShellAnimating) return;
    isShellCovered = false;
    renderShellCups();
    const picked = shellItems[idx];
    shellStatus.textContent = "Revealed!";
    shellHeading.textContent = `You uncovered: ${picked.name}!`;
    setTimeout(() => {
      refreshRerollSlots(picked);
      serveWithClocheAnimation(picked, "Cloche Trick Pick", screenShell);
    }, 700);
  });
});

document.getElementById("btn-shell-new").addEventListener("click", () => {
  if (!isShellAnimating) dealShellGame();
});
document.getElementById("btn-shell-back").addEventListener("click", () => {
  swapScreen(screenShell, screenCategory);
});
document.getElementById("btn-to-shell").addEventListener("click", () => {
  dealShellGame();
  swapScreen(screenResult, screenShell);
});
document.getElementById("btn-restart").addEventListener("click", () => {
  progressContainer.classList.add("hidden");
  progressBar.style.width = "0%";
  rerollLabel.textContent = "Reroll (3 Options)";
  swapScreen(screenResult, screenStart);
});
