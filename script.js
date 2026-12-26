// 1. Replace or expand this list with her documented meals & Grab spots
const FOOD_LIST = [
  {
    name: "Mala Xiang Guo",
    emoji: "🌶️",
    source: "grab",
    cravings: ["spicy", "period", "salty"],
    sistersOk: true,
    note: "Extra lotus root & enoki, mild spice if needed."
  },
  {
    name: "McDonald's McSpicy Meal",
    emoji: "🍔",
    source: "grab",
    cravings: ["salty", "spicy", "period"],
    sistersOk: true,
    note: "Safe crowd-pleaser when nobody wants to compromise."
  },
  {
    name: "Hotpot / Soup Noodles",
    emoji: "🍜",
    source: "home",
    cravings: ["period", "warm", "comfort"],
    sistersOk: true,
    note: "Warm broth, minimal effort, peak comfort."
  },
  {
    name: "Brown Sugar Boba & Waffles",
    emoji: "🧋",
    source: "grab",
    cravings: ["period", "sweet", "comfort"],
    sistersOk: true,
    note: "Pure period-craving therapy."
  },
  {
    name: "Japanese Chicken Katsu Curry",
    emoji: "🍛",
    source: "grab",
    cravings: ["warm", "comfort", "salty"],
    sistersOk: true,
    note: "Hearty, cozy, and super easy to order."
  },
  {
    name: "Egg & Tomato Rice",
    emoji: "🍳",
    source: "home",
    cravings: ["warm", "comfort", "period"],
    sistersOk: true,
    note: "10-minute home-cooked classic."
  },
  {
    name: "Acai Bowl / Cold Dessert",
    emoji: "🍓",
    source: "grab",
    cravings: ["sweet", "fresh", "period"],
    sistersOk: false,
    note: "Light, refreshing, and hits the sweet spot."
  },
  {
    name: "Garlic Butter Pasta",
    emoji: "🍝",
    source: "home",
    cravings: ["salty", "comfort", "warm"],
    sistersOk: true,
    note: "Quick pantry meal with extra parmesan."
  },
  {
    name: "Korean Fried Chicken",
    emoji: "🍗",
    source: "grab",
    cravings: ["salty", "spicy", "comfort"],
    sistersOk: true,
    note: "Crispy, sweet-spicy glaze—great for sharing."
  },
  {
    name: "Salmon Poke Bowl",
    emoji: "🥗",
    source: "grab",
    cravings: ["fresh", "salty"],
    sistersOk: false,
    note: "Clean and filling when heavy food sounds like too much."
  }
];

// 2. Quiz Questions
const QUESTIONS = [
  {
    key: "craving",
    title: "What kind of vibe are we chasing?",
    options: [
      { value: "period", label: "Period Craving", emoji: "🫶" },
      { value: "salty", label: "Salty & Crispy", emoji: "🍟" },
      { value: "spicy", label: "Spicy Kick", emoji: "🔥" },
      { value: "sweet", label: "Sweet Treat", emoji: "🍰" },
      { value: "warm", label: "Warm & Cozy", emoji: "🍲" },
      { value: "fresh", label: "Light & Fresh", emoji: "🥗" }
    ]
  },
  {
    key: "company",
    title: "Who's eating?",
    options: [
      { value: "solo", label: "Just Me", emoji: "🙋‍♀️" },
      { value: "sisters", label: "With the Sisters", emoji: "👯‍♀️" }
    ]
  },
  {
    key: "source",
    title: "Cook or Grab?",
    options: [
      { value: "grab", label: "GrabFood", emoji: "🛵" },
      { value: "home", label: "Home Cooked", emoji: "🍳" },
      { value: "any", label: "Surprise Me", emoji: "✨" }
    ]
  }
];

// State
let currentStep = 0;
let answers = {};
let rankedMeals = [];
let rerollPool = []; // 2nd, 3rd, and 4th options
let isSpinning = false;

// DOM Elements
const progressContainer = document.getElementById("progress-container");
const progressBar = document.getElementById("progress-bar");
const screenStart = document.getElementById("screen-start");
const screenQuestion = document.getElementById("screen-question");
const screenResult = document.getElementById("screen-result");
const qStep = document.getElementById("q-step");
const qTitle = document.getElementById("q-title");
const qOptions = document.getElementById("q-options");
const btnBack = document.getElementById("btn-back");

const winnerCard = document.getElementById("winner-card");
const winnerBadge = document.getElementById("winner-badge");
const winnerEmoji = document.getElementById("winner-emoji");
const winnerName = document.getElementById("winner-name");
const winnerMeta = document.getElementById("winner-meta");
const winnerNote = document.getElementById("winner-note");

const rerollArena = document.getElementById("reroll-arena");
const slotCards = Array.from(document.querySelectorAll(".slot-card"));
const btnReroll = document.getElementById("btn-reroll");
const rerollLabel = document.getElementById("reroll-label");
const btnRestart = document.getElementById("btn-restart");

// Smooth, quick screen fade helper
function swapScreen(fromEl, toEl, callback) {
  fromEl.classList.remove("active");
  fromEl.classList.add("fading-out");

  setTimeout(() => {
    fromEl.classList.remove("fading-out");
    fromEl.classList.add("hidden");

    if (callback) callback();

    toEl.classList.remove("hidden");
    // Force reflow so transition plays smoothly
    void toEl.offsetWidth;
    toEl.classList.add("active");
  }, 200);
}

// Start: Whole landing screen listens for click/tap or Enter/Space
function startQuiz() {
  currentStep = 0;
  answers = {};
  progressContainer.classList.remove("hidden");
  updateProgress();
  swapScreen(screenStart, screenQuestion, renderQuestion);
}

screenStart.addEventListener("click", startQuiz);
screenStart.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    startQuiz();
  }
});

function updateProgress(forceFull = false) {
  if (forceFull) {
    progressBar.style.width = "100%";
    return;
  }
  const pct = ((currentStep + 1) / QUESTIONS.length) * 100;
  progressBar.style.width = `${pct}%`;
}

function renderQuestion() {
  const q = QUESTIONS[currentStep];
  qStep.textContent = `Question ${currentStep + 1} of ${QUESTIONS.length}`;
  qTitle.textContent = q.title;
  qOptions.innerHTML = "";

  q.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.innerHTML = `<span class="option-emoji">${opt.emoji}</span><span>${opt.label}</span>`;
    btn.addEventListener("click", () => handleAnswer(q.key, opt.value));
    qOptions.appendChild(btn);
  });

  btnBack.classList.toggle("hidden", currentStep === 0);
}

function handleAnswer(key, value) {
  answers[key] = value;

  if (currentStep < QUESTIONS.length - 1) {
    currentStep++;
    updateProgress();
    // Quick fade between individual question pages
    swapScreen(screenQuestion, screenQuestion, renderQuestion);
  } else {
    updateProgress(true);
    computeResults();
    swapScreen(screenQuestion, screenResult, () => {
      rerollArena.classList.add("hidden");
      showWinner(rankedMeals[0], "Top Match");
    });
  }
}

btnBack.addEventListener("click", () => {
  if (currentStep > 0) {
    currentStep--;
    updateProgress();
    swapScreen(screenQuestion, screenQuestion, renderQuestion);
  }
});

// Scoring engine
function computeResults() {
  const scored = FOOD_LIST.map((item) => {
    let score = 0;

    if (item.cravings.includes(answers.craving)) score += 3;
    if (answers.company === "sisters" && item.sistersOk) score += 2;
    if (answers.company === "sisters" && !item.sistersOk) score -= 3;
    if (answers.source === "any" || item.source === answers.source) score += 2;

    // Slight tie-breaker jitter so lists feel fresh
    score += Math.random() * 0.4;
    return { ...item, score };
  });

  scored.sort((a, b) => b.score - a.score);
  rankedMeals = scored;
  // Pull 2nd, 3rd, and 4th options (leaving out #1)
  rerollPool = scored.slice(1, 4);

  // Populate the 3 side-by-side slot cards
  rerollPool.forEach((meal, idx) => {
    const card = slotCards[idx];
    card.querySelector(".slot-emoji").textContent = meal.emoji;
    card.querySelector(".slot-name").textContent = meal.name;
    card.querySelector(".slot-tag").textContent = meal.source === "grab" ? "GrabFood" : "Home Cooked";
    card.classList.remove("lit", "locked");
  });
}

function showWinner(meal, badgeText) {
  winnerBadge.textContent = badgeText;
  winnerEmoji.textContent = meal.emoji;
  winnerName.textContent = meal.name;
  winnerMeta.textContent = meal.source === "grab" ? "🛵 Order on GrabFood" : "🍳 Home Cooked";
  winnerNote.textContent = meal.note || "";

  winnerCard.classList.remove("hidden", "slide-down-out");
  void winnerCard.offsetWidth;
  winnerCard.classList.add("slide-up-in");
}

// Dice Reroll: Slide winner down -> Light show across 3 cards -> Slide new winner up
btnReroll.addEventListener("click", () => {
  if (isSpinning || rerollPool.length < 3) return;
  isSpinning = true;
  btnReroll.disabled = true;
  btnReroll.classList.add("spinning");
  rerollLabel.textContent = "Rolling...";

  // 1. Slide current winner card down
  winnerCard.classList.remove("slide-up-in");
  winnerCard.classList.add("slide-down-out");

  setTimeout(() => {
    winnerCard.classList.add("hidden");
    rerollArena.classList.remove("hidden");
    slotCards.forEach((c) => c.classList.remove("lit", "locked"));

    // 2. Left-to-right light show roulette
    const winningIdx = Math.floor(Math.random() * 3);
    const totalSteps = 12 + winningIdx; // lands cleanly on winningIdx
    let step = 0;

    function tick() {
      slotCards.forEach((c) => c.classList.remove("lit"));
      const activeIdx = step % 3;
      slotCards[activeIdx].classList.add("lit");

      if (step < totalSteps) {
        step++;
        // Gradually slow down the spotlight
        const delay = 75 + Math.pow(step, 1.55) * 4;
        setTimeout(tick, delay);
      } else {
        // Lock onto winner
        slotCards[activeIdx].classList.remove("lit");
        slotCards[activeIdx].classList.add("locked");

        // 3. Pause briefly so she sees the spotlight hit, then slide the winner up full space
        setTimeout(() => {
          rerollArena.classList.add("hidden");
          showWinner(rerollPool[winningIdx], "Lucky Roll");
          btnReroll.disabled = false;
          btnReroll.classList.remove("spinning");
          rerollLabel.textContent = "Roll Again";
          isSpinning = false;
        }, 650);
      }
    }

    tick();
  }, 300);
});

btnRestart.addEventListener("click", () => {
  progressContainer.classList.add("hidden");
  progressBar.style.width = "0%";
  rerollLabel.textContent = "Reroll (2nd–4th)";
  swapScreen(screenResult, screenStart);
});
