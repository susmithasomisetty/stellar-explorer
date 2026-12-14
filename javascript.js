
// ========================================
// STELLAR EXPLORER - MAIN JAVASCRIPT
// ========================================

// ---------- SECTION NAVIGATION ----------

const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".page-section");

function showSection(sectionId) {
  sections.forEach(section => {
    section.classList.toggle("active-section", section.id === sectionId);
  });

  navLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.section === sectionId
    );
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    showSection(link.dataset.section);
  });
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    showSection(button.dataset.go);
  });
});


// ---------- INTRODUCTION REVEAL ----------

const revealIntro = document.getElementById("revealIntro");
const introAnswer = document.getElementById("introAnswer");

revealIntro.addEventListener("click", () => {
  introAnswer.classList.toggle("hidden");

  revealIntro.textContent = introAnswer.classList.contains("hidden")
    ? "Discover the answer →"
    : "Hide the answer ↑";
});


// ---------- CONSTELLATION DATA ----------

// These are simplified educational diagrams.
// They are not exact astronomical sky maps.

const constellations = [
  {
    name: "Orion",
    title: "The Hunter",
    description: "Orion is one of the best-known constellations. Its familiar shape resembles a hunter, with three bright stars forming Orion's Belt.",
    fact: "Betelgeuse is a red supergiant, while Rigel is a blue supergiant.",
    stars: [[90,75],[145,105],[200,110],[255,105],[310,75],[125,165],[200,150],[275,165],[155,220],[245,220]],
    lines: [[0,1],[1,2],[2,3],[3,4],[1,5],[5,6],[6,7],[7,3],[5,8],[7,9]]
  },
  {
    name: "Ursa Major",
    title: "The Great Bear",
    description: "Ursa Major is a large constellation in the northern sky. Its famous Big Dipper pattern is formed by seven bright stars.",
    fact: "The Big Dipper is an asterism, which means it is a recognizable star pattern within a constellation.",
    stars: [[80,85],[145,65],[205,85],[265,105],[315,155],[265,205],[205,195]],
    lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]
  },
  {
    name: "Ursa Minor",
    title: "The Little Bear",
    description: "Ursa Minor is a northern constellation famous for the Little Dipper pattern. It contains Polaris, the North Star.",
    fact: "Polaris appears close to the north celestial pole and has long been useful for navigation.",
    stars: [[100,85],[155,65],[210,85],[260,120],[310,170],[250,205],[190,190]],
    lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]
  },
  {
    name: "Cassiopeia",
    title: "The Queen",
    description: "Cassiopeia is known for its distinctive W-shaped pattern. It is visible in the northern sky.",
    fact: "Depending on its position in the sky, the W shape can also look like an M.",
    stars: [[65,160],[130,80],[200,170],[270,75],[340,155]],
    lines: [[0,1],[1,2],[2,3],[3,4]]
  },
  {
    name: "Scorpius",
    title: "The Scorpion",
    description: "Scorpius resembles a scorpion with a curved tail. It is especially recognizable by its bright reddish star Antares.",
    fact: "Antares is a red supergiant and is often called the heart of the Scorpion.",
    stars: [[75,85],[140,115],[205,95],[265,125],[300,185],[260,225],[195,210],[150,250]],
    lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]]
  },
  {
    name: "Leo",
    title: "The Lion",
    description: "Leo is a zodiac constellation whose stars form a pattern often imagined as a lion. Its distinctive front section resembles a backwards question mark.",
    fact: "Regulus is the brightest star in Leo.",
    stars: [[75,90],[130,55],[185,90],[210,155],[175,205],[250,115],[310,130],[350,190]],
    lines: [[0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[6,7]]
  },
  {
    name: "Taurus",
    title: "The Bull",
    description: "Taurus is a constellation that resembles a bull. Its bright star Aldebaran and the Pleiades star cluster are famous features of this region.",
    fact: "The Pleiades is an open star cluster that can be seen with the naked eye under dark skies.",
    stars: [[80,150],[145,100],[205,70],[260,110],[310,160],[215,180],[160,225]],
    lines: [[0,1],[1,2],[2,3],[3,4],[1,5],[5,6]]
  },
  {
    name: "Gemini",
    title: "The Twins",
    description: "Gemini represents the twins Castor and Pollux. Two roughly parallel lines of stars form its recognizable pattern.",
    fact: "Castor and Pollux are the two brightest stars associated with Gemini.",
    stars: [[100,65],[120,120],[145,175],[170,225],[260,65],[280,120],[300,175],[325,225]],
    lines: [[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[1,5],[2,6]]
  },
  {
    name: "Cygnus",
    title: "The Swan",
    description: "Cygnus is often imagined as a flying swan. Its stars also form a cross-shaped pattern known as the Northern Cross.",
    fact: "Deneb, one of the brightest stars in Cygnus, is part of the Summer Triangle asterism.",
    stars: [[200,40],[200,105],[200,170],[200,235],[95,105],[305,105]],
    lines: [[0,1],[1,2],[2,3],[4,1],[1,5]]
  },
  {
    name: "Crux",
    title: "The Southern Cross",
    description: "Crux is a small but recognizable constellation in the southern sky. Its four main stars form a cross-like pattern.",
    fact: "Crux is one of the smallest of the 88 officially recognized constellations.",
    stars: [[200,35],[200,115],[200,195],[105,115],[295,115]],
    lines: [[0,1],[1,2],[3,1],[1,4]]
  },
  {
    name: "Pegasus",
    title: "The Winged Horse",
    description: "Pegasus is a large constellation named after the winged horse in Greek mythology. Its Great Square is a well-known pattern.",
    fact: "The Great Square of Pegasus is a useful guide for finding other parts of the night sky.",
    stars: [[90,75],[280,75],[280,230],[90,230],[185,40],[350,135]],
    lines: [[0,1],[1,2],[2,3],[3,0],[1,4],[2,5]]
  },
  {
    name: "Andromeda",
    title: "The Princess",
    description: "Andromeda is a northern constellation named after a princess in Greek mythology. It is also the region of the sky where the Andromeda Galaxy is found.",
    fact: "The Andromeda Galaxy is a large galaxy beyond our Milky Way and can be seen with the naked eye under dark skies.",
    stars: [[65,190],[135,150],[205,110],[275,75],[340,45],[215,190],[290,220]],
    lines: [[0,1],[1,2],[2,3],[3,4],[2,5],[5,6]]
  }
];


// ---------- DRAW CONSTELLATION DIAGRAM ----------

function createConstellationSVG(data) {
  const lines = data.lines.map(([a, b]) => {
    const first = data.stars[a];
    const second = data.stars[b];

    return `
      <line
        x1="${first[0]}" y1="${first[1]}"
        x2="${second[0]}" y2="${second[1]}"
        stroke="#82b9ff"
        stroke-width="2"
        opacity="0.75"
      />
    `;
  }).join("");

  const stars = data.stars.map(([x, y], index) => `
    <circle cx="${x}" cy="${y}" r="${index === 0 ? 5 : 4}"
      fill="#f6c86a" />
    <circle cx="${x}" cy="${y}" r="9"
      fill="#f6c86a" opacity="0.12" />
  `).join("");

  return `
    <svg viewBox="0 0 400 280"
         role="img"
         aria-label="${data.name} simplified star pattern">
      ${lines}
      ${stars}
    </svg>
  `;
}


// ---------- CONSTELLATION DISPLAY ----------

const constellationButtons =
  document.getElementById("constellationButtons");

constellationButtons.innerHTML = constellations.map((item, index) => `
  <button class="constellation-choice ${index === 0 ? "selected" : ""}"
          data-index="${index}">
    ${String(index + 1).padStart(2, "0")}. ${item.name}
  </button>
`).join("");

function displayConstellation(index) {
  const item = constellations[index];

  document.getElementById("constellationName").textContent = item.name;
  document.getElementById("constellationNumber").textContent =
    `${String(index + 1).padStart(2, "0")} / 12`;

  document.getElementById("constellationTitle").textContent = item.title;
  document.getElementById("constellationDescription").textContent =
    item.description;

  document.getElementById("constellationFact").textContent = item.fact;

  document.getElementById("constellationDiagram").innerHTML =
    createConstellationSVG(item);

  document.querySelectorAll(".constellation-choice").forEach(button => {
    button.classList.toggle(
      "selected",
      Number(button.dataset.index) === index
    );
  });
}

constellationButtons.addEventListener("click", event => {
  const button = event.target.closest(".constellation-choice");

  if (!button) return;

  displayConstellation(Number(button.dataset.index));
});

displayConstellation(0);


// ---------- CREATE YOUR OWN PATTERN ----------

const activityStars = document.getElementById("activityStars");
const activityLines = document.getElementById("activityLines");
const activityMessage = document.getElementById("activityMessage");

const starPositions = [
  [10, 22], [25, 14], [43, 23], [65, 14],
  [85, 25], [18, 50], [38, 44], [58, 55],
  [78, 48], [12, 78], [32, 72], [52, 83],
  [73, 76], [90, 88], [47, 10], [7, 48]
];

let selectedStars = [];
let revealed = false;

starPositions.forEach(([x, y], index) => {
  const star = document.createElement("button");

  star.className = "activity-star";
  star.textContent = "✦";
  star.style.left = `${x}%`;
  star.style.top = `${y}%`;
  star.setAttribute("aria-label", `Star ${index + 1}`);
  star.dataset.index = index;

  star.addEventListener("click", () => {
    if (revealed || selectedStars.includes(index)) return;

    selectedStars.push(index);
    star.classList.add("selected");

    activityMessage.textContent =
      `${selectedStars.length} star(s) selected. Keep connecting!`;

    drawActivityLines();
  });

  activityStars.appendChild(star);
});

function drawActivityLines() {
  activityLines.innerHTML = "";

  for (let i = 0; i < selectedStars.length - 1; i++) {
    const first = starPositions[selectedStars[i]];
    const second = starPositions[selectedStars[i + 1]];

    const line = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "line"
    );

    line.setAttribute("x1", first[0] * 6);
    line.setAttribute("y1", first[1] * 3.6);
    line.setAttribute("x2", second[0] * 6);
    line.setAttribute("y2", second[1] * 3.6);
    line.setAttribute("class", "activity-line");

    activityLines.appendChild(line);
  }
}

function resetActivity() {
  selectedStars = [];
  revealed = false;

  document.querySelectorAll(".activity-star").forEach(star => {
    star.classList.remove("selected");
  });

  activityLines.innerHTML = "";
  document.getElementById("orionReveal").classList.add("hidden");
  document.getElementById("revealPattern").disabled = false;

  activityMessage.textContent = "Select your first star to begin!";
}

document.getElementById("resetPattern").addEventListener("click", resetActivity);

document.getElementById("undoPattern").addEventListener("click", () => {
  if (revealed || selectedStars.length === 0) return;

  const removed = selectedStars.pop();

  document.querySelector(
    `.activity-star[data-index="${removed}"]`
  ).classList.remove("selected");

  drawActivityLines();

  activityMessage.textContent = selectedStars.length
    ? `${selectedStars.length} star(s) selected.`
    : "Select your first star to begin!";
});

document.getElementById("revealPattern").addEventListener("click", () => {
  revealed = true;

  const revealBox = document.getElementById("orionReveal");
  revealBox.classList.remove("hidden");

  document.getElementById("orionComparison").innerHTML =
    createConstellationSVG(constellations[0]);

  activityMessage.textContent =
    "Your pattern is complete! Now compare it with Orion.";

  document.getElementById("revealPattern").disabled = true;
});


// ---------- STAR QUIZ ----------

const quizQuestions = [
  {
    question: "Where are stars usually born?",
    options: ["Inside nebulae", "Inside oceans", "On planets", "Inside comets"],
    answer: 0,
    explanation: "Stars form inside huge clouds of gas and dust called nebulae."
  },
  {
    question: "What makes a star shine?",
    options: ["Reflected sunlight", "Nuclear fusion", "Moonlight", "Electricity"],
    answer: 1,
    explanation: "Nuclear fusion in a star's core releases the energy that makes it shine."
  },
  {
    question: "Which colour generally indicates the hottest stars?",
    options: ["Red", "Orange", "Blue", "Yellow"],
    answer: 2,
    explanation: "Blue stars generally have higher surface temperatures than red stars."
  },
  {
    question: "How many constellations are officially recognized?",
    options: ["12", "50", "88", "100"],
    answer: 2,
    explanation: "The International Astronomical Union recognizes 88 constellations."
  },
  {
    question: "Which constellation contains Orion's Belt?",
    options: ["Leo", "Orion", "Cygnus", "Pegasus"],
    answer: 1,
    explanation: "Orion's Belt is made up of three bright stars in the constellation Orion."
  },
  {
    question: "Which star is known as the North Star?",
    options: ["Sirius", "Betelgeuse", "Polaris", "Rigel"],
    answer: 2,
    explanation: "Polaris is located close to the north celestial pole."
  },
  {
    question: "Which constellation is known for its W-shaped pattern?",
    options: ["Cassiopeia", "Crux", "Taurus", "Gemini"],
    answer: 0,
    explanation: "Cassiopeia is famous for its five-star W-shaped pattern."
  },
  {
    question: "What is the Andromeda Galaxy?",
    options: [
      "A planet",
      "A star",
      "A galaxy beyond the Milky Way",
      "A constellation's brightest star"
    ],
    answer: 2,
    explanation: "The Andromeda Galaxy is a large galaxy beyond our own Milky Way."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestion = document.getElementById("nextQuestion");

function loadQuestion() {
  answered = false;

  const question = quizQuestions[currentQuestion];

  document.getElementById("questionCount").textContent =
    `QUESTION ${currentQuestion + 1} / ${quizQuestions.length}`;

  document.getElementById("scoreLabel").textContent = `SCORE: ${score}`;

  document.getElementById("quizProgress").style.width =
    `${(currentQuestion / quizQuestions.length) * 100}%`;

  questionText.textContent = question.question;
  answerOptions.innerHTML = "";
  quizFeedback.classList.add("hidden");
  nextQuestion.classList.add("hidden");

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "quiz-option";
    button.textContent = option;

    button.addEventListener("click", () => selectAnswer(index));

    answerOptions.appendChild(button);
  });
}

function selectAnswer(selectedIndex) {
  if (answered) return;

  answered = true;

  const question = quizQuestions[currentQuestion];
  const buttons = answerOptions.querySelectorAll(".quiz-option");
  const isCorrect = selectedIndex === question.answer;

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.answer) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && !isCorrect) {
      button.classList.add("wrong");
    }
  });

  if (isCorrect) {
    score++;
    quizFeedback.innerHTML = `
      <strong>✦ A star for you! Correct answer!</strong>
      ${question.explanation}
    `;
  } else {
    quizFeedback.innerHTML = `
      <strong>☆ Keep exploring! Not quite this time.</strong>
      ${question.explanation}
    `;
  }

  document.getElementById("scoreLabel").textContent = `SCORE: ${score}`;

  quizFeedback.classList.remove("hidden");
  nextQuestion.classList.remove("hidden");

  nextQuestion.textContent =
    currentQuestion === quizQuestions.length - 1
      ? "See my result ✦"
      : "Next question →";
}

function showQuizResult() {
  document.getElementById("quizCard").classList.add("hidden");

  const result = document.getElementById("quizResult");
  result.classList.remove("hidden");

  document.getElementById("quizProgress").style.width = "100%";

  document.getElementById("finalScore").textContent =
    `You scored ${score} out of ${quizQuestions.length}!`;

  let message;

  if (score === quizQuestions.length) {
    message = "Amazing! You are a true star explorer!";
  } else if (score >= 5) {
    message = "Wonderful work! You have discovered quite a lot.";
  } else if (score >= 3) {
    message = "Good effort! Keep exploring and learning.";
  } else {
    message = "Every great explorer starts somewhere. Try again!";
  }

  document.getElementById("finalMessage").textContent = message;
}

nextQuestion.addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion < quizQuestions.length) {
    loadQuestion();
  } else {
    showQuizResult();
  }
});

function restartQuiz() {
  currentQuestion = 0;
  score = 0;

  document.getElementById("quizCard").classList.remove("hidden");
  document.getElementById("quizResult").classList.add("hidden");

  loadQuestion();
}

document.getElementById("restartQuiz").addEventListener("click", restartQuiz);

// Start the quiz with its first question.
loadQuestion();
