
const constellations = [
    {
        name: "Orion",
        symbol: "🏹",
        description: "The Hunter. Famous for the three stars forming Orion's Belt.",
        stars: [[80,80],[155,110],[230,80],[155,155],[100,205],[210,205],[155,240]],
        lines: [[0,1],[1,2],[1,3],[3,4],[3,5],[5,6]]
    },
    {
        name: "Ursa Major",
        symbol: "🐻",
        description: "The Great Bear. It contains the familiar Big Dipper pattern.",
        stars: [[70,70],[145,90],[215,80],[280,120],[290,205],[210,220],[135,180]],
        lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6]]
    },
    {
        name: "Ursa Minor",
        symbol: "⭐",
        description: "The Little Bear. Polaris, the North Star, is part of this constellation.",
        stars: [[80,70],[150,85],[220,100],[285,145],[300,215],[220,225],[155,190]],
        lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6]]
    },
    {
        name: "Cassiopeia",
        symbol: "👑",
        description: "Known for its distinctive W-shaped pattern.",
        stars: [[65,180],[130,90],[200,175],[270,85],[335,175]],
        lines: [[0,1],[1,2],[2,3],[3,4]]
    },
    {
        name: "Scorpius",
        symbol: "🦂",
        description: "The Scorpion. Its bright star Antares marks the heart.",
        stars: [[90,65],[145,90],[200,140],[250,190],[300,200],[330,155],[315,95]],
        lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6]]
    },
    {
        name: "Leo",
        symbol: "🦁",
        description: "The Lion. Its stars form a pattern often compared to a lion.",
        stars: [[90,100],[145,65],[200,100],[260,130],[280,200],[210,220],[145,180]],
        lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0]]
    },
    {
        name: "Taurus",
        symbol: "🐂",
        description: "The Bull. It contains the bright star Aldebaran.",
        stars: [[90,140],[145,75],[205,60],[260,100],[310,155],[205,185],[145,220]],
        lines: [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6]]
    },
    {
        name: "Gemini",
        symbol: "♊",
        description: "The Twins. Castor and Pollux are its best-known stars.",
        stars: [[100,65],[150,110],[100,165],[150,225],[250,65],[300,110],[250,165],[300,225]],
        lines: [[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[1,5]]
    },
    {
        name: "Cygnus",
        symbol: "🦢",
        description: "The Swan. Its cross-shaped pattern is also called the Northern Cross.",
        stars: [[200,35],[200,100],[200,170],[200,245],[95,125],[305,125]],
        lines: [[0,1],[1,2],[2,3],[1,4],[1,5]]
    },
    {
        name: "Crux",
        symbol: "✝️",
        description: "The Southern Cross. One of the smallest recognized constellations.",
        stars: [[200,35],[200,245],[90,135],[310,135],[200,135]],
        lines: [[0,4],[4,1],[2,4],[4,3]]
    },
    {
        name: "Pegasus",
        symbol: "🐎",
        description: "The Winged Horse. Its Great Square is a well-known star pattern.",
        stars: [[90,70],[280,70],[280,220],[90,220],[185,135],[185,35]],
        lines: [[0,1],[1,2],[2,3],[3,0],[0,4],[4,5]]
    },
    {
        name: "Andromeda",
        symbol: "🌌",
        description: "Named after a mythological princess. The Andromeda Galaxy lies within its boundaries.",
        stars: [[70,75],[140,110],[210,145],[280,180],[340,220]],
        lines: [[0,1],[1,2],[2,3],[3,4]]
    }
];

// Display constellation cards
const constellationList = document.getElementById("constellation-list");

constellations.forEach(item => {
    const card = document.createElement("article");
    card.className = "constellation-card";

    card.innerHTML = `
        <div class="symbol">${item.symbol}</div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
    `;

    constellationList.appendChild(card);
});

// Prepare the challenge dropdown
const choice = document.getElementById("constellation-choice");

constellations.forEach((item, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = item.name;
    choice.appendChild(option);
});

const svg = document.getElementById("star-canvas");
const result = document.getElementById("challenge-result");

let selectedStars = [];
let revealed = false;

function drawChallenge() {
    const item = constellations[Number(choice.value)];

    selectedStars = [];
    revealed = false;

    svg.innerHTML = "";

    // Draw the stars
    item.stars.forEach((point, index) => {
        const star = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "circle"
        );

        star.setAttribute("cx", point[0]);
        star.setAttribute("cy", point[1]);
        star.setAttribute("r", "6");
        star.setAttribute("class", "star-point");

        star.addEventListener("click", () => {
            if (revealed || selectedStars.includes(index)) return;

            selectedStars.push(index);
            drawUserLines();
        });

        svg.appendChild(star);

        const label = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "text"
        );

        label.setAttribute("x", point[0] + 9);
        label.setAttribute("y", point[1] - 9);
        label.setAttribute("class", "star-label");
        label.textContent = index + 1;

        svg.appendChild(label);
    });

    result.textContent =
        "Connect at least two stars to create your pattern.";
}

function drawUserLines() {
    svg.querySelectorAll(".user-line").forEach(line => line.remove());

    for (let i = 0; i < selectedStars.length - 1; i++) {
        const first = constellations[Number(choice.value)]
            .stars[selectedStars[i]];

        const second = constellations[Number(choice.value)]
            .stars[selectedStars[i + 1]];

        const line = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line"
        );

        line.setAttribute("x1", first[0]);
        line.setAttribute("y1", first[1]);
        line.setAttribute("x2", second[0]);
        line.setAttribute("y2", second[1]);
        line.setAttribute("class", "user-line");

        svg.insertBefore(line, svg.firstChild);
    }

    result.textContent =
        `${selectedStars.length} stars selected. Keep connecting!`;
}

// Reveal the original constellation
document.getElementById("reveal-stars").addEventListener("click", () => {
    const item = constellations[Number(choice.value)];

    item.lines.forEach(connection => {
        const first = item.stars[connection[0]];
        const second = item.stars[connection[1]];

        const line = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "line"
        );

        line.setAttribute("x1", first[0]);
        line.setAttribute("y1", first[1]);
        line.setAttribute("x2", second[0]);
        line.setAttribute("y2", second[1]);
        line.setAttribute("class", "original-line");

        svg.insertBefore(line, svg.firstChild);
    });

    revealed = true;

    result.textContent =
        `Here is the traditional simplified pattern of ${item.name}! ${item.description}`;
});

// Reset challenge
document.getElementById("reset-stars").addEventListener("click", drawChallenge);

choice.addEventListener("change", drawChallenge);

drawChallenge();

// Astronomy quiz
const questions = [
    {
        question: "Where are stars generally born?",
        options: ["Oceans", "Nebulae", "Mountains", "Planets"],
        answer: 1,
        explanation: "Stars generally form inside large clouds of gas and dust called nebulae."
    },
    {
        question: "How many officially recognized constellations are there?",
        options: ["12", "50", "88", "100"],
        answer: 2,
        explanation: "The International Astronomical Union recognizes 88 constellations."
    },
    {
        question: "Which star is closest to Earth?",
        options: ["Sirius", "Polaris", "The Sun", "Vega"],
        answer: 2,
        explanation: "The Sun is the closest star to Earth."
    },
    {
        question: "Which constellation is famous for its W shape?",
        options: ["Orion", "Cassiopeia", "Leo", "Crux"],
        answer: 1,
        explanation: "Cassiopeia is known for its distinctive W-shaped pattern."
    },
    {
        question: "What is a group of stars forming an apparent pattern called?",
        options: ["Galaxy", "Nebula", "Constellation", "Solar system"],
        answer: 2,
        explanation: "A constellation is a named region of the sky associated with a star pattern."
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("answer-options");
const feedback = document.getElementById("quiz-feedback");
const nextButton = document.getElementById("next-question");

function showQuestion() {
    answered = false;

    const item = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("score-display").textContent =
        `Score: ${score}`;

    questionText.textContent = item.question;
    optionsContainer.innerHTML = "";
    feedback.textContent = "";

    nextButton.disabled = true;
    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "See Results"
            : "Next Question →";

    item.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "answer-option";
        button.textContent = option;

        button.addEventListener("click", () => checkAnswer(index));

        optionsContainer.appendChild(button);
    });
}

function checkAnswer(selected) {
    if (answered) return;

    answered = true;

    const item = questions[currentQuestion];
    const buttons = optionsContainer.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === item.answer) {
            button.classList.add("correct");
        } else if (index === selected) {
            button.classList.add("wrong");
        }
    });

    if (selected === item.answer) {
        score++;
        feedback.textContent = "Correct! " + item.explanation;
    } else {
        feedback.textContent = "Not quite. " + item.explanation;
    }

    document.getElementById("score-display").textContent =
        `Score: ${score}`;

    nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    questionText.textContent = "Your astronomy journey is complete! 🌟";

    optionsContainer.innerHTML = `
        <h2>${score} / ${questions.length}</h2>
        <p>You answered ${score} questions correctly.</p>
        <p>${score === questions.length
            ? "Excellent work! You are a star explorer!"
            : "Great effort! Keep exploring the universe."}</p>
    `;

    document.getElementById("question-number").textContent = "Quiz completed";
    document.getElementById("score-display").textContent = `Final score: ${score}`;

    feedback.textContent = "Thank you for exploring with us!";
    nextButton.textContent = "Try Again";

    nextButton.onclick = () => {
        currentQuestion = 0;
        score = 0;
        nextButton.onclick = null;
        showQuestion();
    };
}

showQuestion();

