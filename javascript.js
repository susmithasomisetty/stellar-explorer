document.addEventListener("DOMContentLoaded", () => {

  // Mobile navigation
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Constellation explorer
  const constellations = [
    {
      id:"orion",
      name:"Orion",
      symbol:"✦",
      kind:"The Hunter",
      story:"Orion is one of the best-known constellations. Its three bright stars in a short row form Orion's Belt, making the pattern easy to recognize.",
      fact:"Orion is especially easy to spot in many places during the Northern Hemisphere winter.",
      stars:"Betelgeuse • Rigel • Bellatrix"
    },
    {
      id:"ursa-major",
      name:"Ursa Major",
      symbol:"✧",
      kind:"The Great Bear",
      story:"Ursa Major represents a great bear in several traditions. A familiar group of seven bright stars within it forms the Big Dipper, also called the Plough.",
      fact:"The two stars at the edge of the Big Dipper's bowl can help point toward Polaris.",
      stars:"Dubhe • Merak • Alioth"
    },
    {
      id:"ursa-minor",
      name:"Ursa Minor",
      symbol:"✦",
      kind:"The Little Bear",
      story:"Ursa Minor is known for the Little Dipper pattern. Its most famous star is Polaris, which appears close to the north celestial pole.",
      fact:"Polaris is often called the North Star because it helps people find north in the sky.",
      stars:"Polaris • Kochab • Pherkad"
    },
    {
      id:"cassiopeia",
      name:"Cassiopeia",
      symbol:"✧",
      kind:"The Queen",
      story:"Cassiopeia is often recognized by its five bright stars making a W or M shape, depending on where it is in the sky.",
      fact:"Its distinctive zigzag shape makes it a useful constellation to learn.",
      stars:"Schedar • Caph • Gamma Cassiopeiae"
    },
    {
      id:"scorpius",
      name:"Scorpius",
      symbol:"✦",
      kind:"The Scorpion",
      story:"Scorpius curves across the sky like a scorpion, with a long body and a curled tail. Its bright reddish star Antares marks the heart area.",
      fact:"Antares is a red supergiant star and one of the brightest stars in Scorpius.",
      stars:"Antares • Shaula • Sargas"
    },
    {
      id:"leo",
      name:"Leo",
      symbol:"✧",
      kind:"The Lion",
      story:"Leo is commonly imagined as a lion. A backward question-mark shape called the Sickle outlines its head and mane.",
      fact:"Regulus is the brightest star in Leo and is sometimes called the Lion's Heart.",
      stars:"Regulus • Denebola • Algieba"
    },
    {
      id:"taurus",
      name:"Taurus",
      symbol:"✦",
      kind:"The Bull",
      story:"Taurus is an ancient constellation often pictured as a bull. The V-shaped Hyades star cluster marks its face, while the Pleiades cluster lies nearby.",
      fact:"The bright star Aldebaran appears in the same region as the Hyades but is not a member of that cluster.",
      stars:"Aldebaran • Elnath • Alcyone"
    },
    {
      id:"gemini",
      name:"Gemini",
      symbol:"✧",
      kind:"The Twins",
      story:"Gemini represents twins in Greek mythology. Two bright stars, Castor and Pollux, are often described as the twins' heads.",
      fact:"Pollux is the brighter of the two main stars, despite Castor being listed first in the constellation's name pair.",
      stars:"Castor • Pollux • Alhena"
    },
    {
      id:"cygnus",
      name:"Cygnus",
      symbol:"✦",
      kind:"The Swan",
      story:"Cygnus is usually pictured as a swan flying along the Milky Way. Its brightest star, Deneb, forms one corner of the Summer Triangle.",
      fact:"The Northern Cross is a familiar star pattern found within Cygnus.",
      stars:"Deneb • Sadr • Albireo"
    },
    {
      id:"crux",
      name:"Crux",
      symbol:"✧",
      kind:"The Southern Cross",
      story:"Crux is a small but recognizable constellation in the southern sky. Its four main stars form a cross-like shape.",
      fact:"Crux is useful for finding the general direction of the south celestial pole.",
      stars:"Acrux • Mimosa • Gacrux"
    },
    {
      id:"pegasus",
      name:"Pegasus",
      symbol:"✦",
      kind:"The Winged Horse",
      story:"Pegasus is named after the winged horse of Greek mythology. The Great Square of Pegasus is a large, easy-to-notice pattern of four stars.",
      fact:"The Great Square is a useful guide for locating other objects in the autumn sky.",
      stars:"Markab • Scheat • Algenib"
    },
    {
      id:"andromeda",
      name:"Andromeda",
      symbol:"✧",
      kind:"The Princess",
      story:"Andromeda is named after a princess in Greek mythology. The constellation is famous for containing the Andromeda Galaxy, a neighbouring large galaxy.",
      fact:"Under dark skies, the Andromeda Galaxy can be seen with the unaided eye as a faint fuzzy patch.",
      stars:"Alpheratz • Mirach • Almach"
    }
  ];

  const grid = document.getElementById("constellation-grid");
  const detailPanel = document.getElementById("constellation-detail");
  const detailContent = document.getElementById("detail-content");
  const closeDetail = document.getElementById("close-detail");

  if (grid && detailPanel && detailContent) {
    grid.innerHTML = "";

    constellations.forEach((item) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "constellation-card";

      card.innerHTML = `
        <span class="constellation-icon">${item.symbol}</span>
        <h3>${item.name}</h3>
        <p>${item.kind}</p>
      `;

      card.addEventListener("click", () => {
        detailContent.innerHTML = `
          <p class="eyebrow">CONSTELLATION PROFILE</p>
          <h2>${item.name} — ${item.kind}</h2>
          <p>${item.story}</p>
          <p><strong>Interesting fact:</strong> ${item.fact}</p>
          <p><strong>Notable stars:</strong> ${item.stars}</p>
          <span class="fact-pill">Explore the night sky</span>
        `;

        detailPanel.hidden = false;
        grid.hidden = true;

        detailPanel.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      });

      grid.appendChild(card);
    });

    if (closeDetail) {
      closeDetail.addEventListener("click", () => {
        detailPanel.hidden = true;
        grid.hidden = false;

        grid.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      });
    }
  }

  // Create-your-own-pattern activity
  const board = document.getElementById("sky-board");
  const starsContainer = document.getElementById("pattern-stars");
  const linesSvg = document.getElementById("pattern-lines");

  if (board && starsContainer && linesSvg) {

    const starPositions = [
      [12,22],[28,16],[43,29],[61,14],[79,25],
      [19,48],[37,52],[55,43],[75,52],
      [10,76],[30,82],[49,70],[68,82],[88,73],[46,93]
    ];

    const customLines = [];
    let selectedStar = null;
    let revealed = false;

    const message = document.getElementById("pattern-message");
    const result = document.getElementById("reveal-result");
    const choice = document.getElementById("pattern-choice");

    starPositions.forEach((pos, index) => {
      const star = document.createElement("button");

      star.type = "button";
      star.className = "pattern-star";
      star.textContent = "✦";
      star.style.left = pos[0] + "%";
      star.style.top = pos[1] + "%";
      star.setAttribute("aria-label", "Star " + (index + 1));

      star.addEventListener("click", () => {
        if (revealed) return;

        if (selectedStar === null) {
          selectedStar = index;
          star.classList.add("selected");
          message.textContent = "Great! Now choose another star to connect.";
        }

        else if (selectedStar === index) {
          star.classList.remove("selected");
          selectedStar = null;
          message.textContent = "Selection cleared. Choose a star to begin.";
        }

        else {
          const pair = [selectedStar, index].sort((a,b) => a-b);

          if (!customLines.some(line =>
            line[0] === pair[0] && line[1] === pair[1]
          )) {
            customLines.push(pair);
          }

          selectedStar = null;

          document.querySelectorAll(".pattern-star").forEach(el =>
            el.classList.remove("selected")
          );

          drawCustomLines();

          message.textContent = "Nice connection! Keep adding lines to make your pattern.";
        }
      });

      starsContainer.appendChild(star);
    });

    function drawCustomLines() {
      linesSvg.innerHTML = "";

      customLines.forEach(pair => {
        const a = starPositions[pair[0]];
        const b = starPositions[pair[1]];

        const line = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "line"
        );

        line.setAttribute("x1", a[0] * 6);
        line.setAttribute("y1", a[1] * 3.6);
        line.setAttribute("x2", b[0] * 6);
        line.setAttribute("y2", b[1] * 3.6);

        linesSvg.appendChild(line);
      });
    }

    function resetActivity() {
      customLines.length = 0;
      selectedStar = null;
      revealed = false;

      document.querySelectorAll(".pattern-star").forEach(el =>
        el.classList.remove("selected")
      );

      drawCustomLines();

      result.hidden = true;
      result.innerHTML = "";

      message.textContent = "Select at least two stars to connect them. Your pattern is up to you!";

      starsContainer.querySelectorAll(".pattern-star").forEach(el =>
        el.disabled = false
      );
    }

    const undo = document.getElementById("undo-line");
    const reset = document.getElementById("reset-pattern");
    const reveal = document.getElementById("reveal-pattern");

    if (undo) {
      undo.addEventListener("click", () => {
        if (revealed) return;

        customLines.pop();
        drawCustomLines();

        message.textContent = customLines.length
          ? "Last line removed. Keep creating!"
          : "Your lines are cleared. Choose a star to begin.";
      });
    }

    if (reset) {
      reset.addEventListener("click", resetActivity);
    }

    if (reveal) {
      reveal.addEventListener("click", () => {

        const patterns = {
          orion: {
            name: "Orion",
            desc: "Orion is famous for the three stars of Orion's Belt. The real constellation has a larger pattern of bright stars around it.",
            lines: [[0,2],[2,4],[4,8],[8,12],[12,10],[10,5],[5,0],[2,6],[6,11],[11,8]]
          },

          cassiopeia: {
            name: "Cassiopeia",
            desc: "Cassiopeia is often recognized by its five-star W shape.",
            lines: [[1,3],[3,6],[6,8],[8,12]]
          },

          "ursa-major": {
            name: "Ursa Major",
            desc: "The Big Dipper is a well-known seven-star pattern within the larger constellation Ursa Major.",
            lines: [[1,3],[3,6],[6,8],[8,12],[12,10],[10,5]]
          }
        };

        const chosen = patterns[choice.value];

        linesSvg.innerHTML = "";

        chosen.lines.forEach(pair => {
          const a = starPositions[pair[0]];
          const b = starPositions[pair[1]];

          const line = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line"
          );

          line.setAttribute("x1", a[0] * 6);
          line.setAttribute("y1", a[1] * 3.6);
          line.setAttribute("x2", b[0] * 6);
          line.setAttribute("y2", b[1] * 3.6);

          linesSvg.appendChild(line);
        });

        revealed = true;

        starsContainer.querySelectorAll(".pattern-star").forEach(el =>
          el.disabled = true
        );

        result.innerHTML = `
          <h3>✦ ${chosen.name} revealed!</h3>
          <p>${chosen.desc}</p>
          <p>Your pattern was your own creation. Now compare it with this star arrangement!</p>
        `;

        result.hidden = false;
        message.textContent = "The real constellation pattern is now revealed.";
      });
    }
  }

  // Star quiz
  const quizQuestions = [
    {
      q: "Where do stars usually begin their lives?",
      options: ["Inside nebulae", "Inside planets", "In oceans", "On the Moon"],
      answer: 0,
      why: "Stars form inside large clouds of gas and dust called nebulae."
    },
    {
      q: "What process makes a star shine?",
      options: ["Evaporation", "Nuclear fusion", "Reflection of sunlight", "Freezing"],
      answer: 1,
      why: "Nuclear fusion in a star's core releases energy, which eventually travels outward as light and heat."
    },
    {
      q: "What does a star's colour mainly tell us?",
      options: ["Its age only", "Its distance from Earth", "Its surface temperature", "Its shape"],
      answer: 2,
      why: "A star's colour is related to its surface temperature. Blue stars are hotter than red stars."
    },
    {
      q: "Which star is commonly known as the North Star?",
      options: ["Sirius", "Polaris", "Betelgeuse", "Rigel"],
      answer: 1,
      why: "Polaris lies close to the north celestial pole, so it appears nearly fixed in the northern sky."
    },
    {
      q: "How many officially recognized constellations are there?",
      options: ["12", "50", "88", "100"],
      answer: 2,
      why: "The International Astronomical Union recognizes 88 constellations covering the entire sky."
    },
    {
      q: "Which constellation is known for the three stars of Orion's Belt?",
      options: ["Orion", "Leo", "Crux", "Cygnus"],
      answer: 0,
      why: "The three stars in a short line form Orion's Belt, one of the easiest parts of Orion to recognize."
    }
  ];

  const questionText = document.getElementById("question-text");
  const optionsBox = document.getElementById("answer-options");

  if (questionText && optionsBox) {

    let current = 0;
    let score = 0;
    let answered = false;

    const count = document.getElementById("question-count");
    const scoreCount = document.getElementById("score-count");
    const number = document.getElementById("question-number");
    const progress = document.getElementById("quiz-progress");
    const feedback = document.getElementById("answer-feedback");
    const next = document.getElementById("next-question");
    const finish = document.getElementById("quiz-finish");

    function showQuestion() {
      answered = false;

      const item = quizQuestions[current];

      count.textContent = `Question ${current + 1} of ${quizQuestions.length}`;
      number.textContent = String(current + 1).padStart(2, "0");
      questionText.textContent = item.q;

      progress.style.width =
        (current / quizQuestions.length * 100) + "%";

      feedback.textContent = "";
      next.disabled = true;

      next.textContent =
        current === quizQuestions.length - 1
          ? "See my result ✦"
          : "Next question →";

      optionsBox.innerHTML = "";

      item.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "answer-option";
        button.textContent = option;

        button.addEventListener("click", () => chooseAnswer(index));

        optionsBox.appendChild(button);
      });
    }

    function chooseAnswer(index) {
      if (answered) return;

      answered = true;

      const item = quizQuestions[current];

      const buttons = [
        ...optionsBox.querySelectorAll("button")
      ];

      buttons.forEach((button, i) => {
        button.disabled = true;

        if (i === item.answer) {
          button.classList.add("correct");
        }

        else if (i === index) {
          button.classList.add("incorrect");
        }
      });

      if (index === item.answer) {
        score++;

        scoreCount.textContent =
          `✦ ${score} ${score === 1 ? "star" : "stars"}`;

        feedback.innerHTML =
          `<strong>✦ Brilliant! That's correct.</strong><br>${item.why}`;
      }

      else {
        feedback.innerHTML =
          `<strong>✧ Keep exploring! The correct answer is ${item.options[item.answer]}.</strong><br>${item.why}`;
      }

      next.disabled = false;

      progress.style.width =
        ((current + 1) / quizQuestions.length * 100) + "%";
    }

    next.addEventListener("click", () => {
      if (!answered) return;

      if (current < quizQuestions.length - 1) {
        current++;
        showQuestion();
      }

      else {
        document.querySelector(".quiz-card").hidden = true;
        finish.hidden = false;

        const message =
          score === quizQuestions.length
            ? "Perfect! You are a star explorer!"
            : score >= 4
              ? "Great work! You know your way around the stars."
              : "Nice effort! Every new fact brings you closer to the stars.";

        finish.innerHTML = `
          <p class="eyebrow">YOUR QUIZ RESULT</p>
          <h2>✦ ${score} / ${quizQuestions.length} stars</h2>
          <p>${message}</p>
          <button id="retry-quiz" class="button" type="button">Try again</button>
        `;

        document.getElementById("retry-quiz").addEventListener("click", () => {
          current = 0;
          score = 0;

          scoreCount.textContent = "✦ 0 stars";
          finish.hidden = true;
          document.querySelector(".quiz-card").hidden = false;

          showQuestion();
        });
      }
    });

    showQuestion();
  }
});
