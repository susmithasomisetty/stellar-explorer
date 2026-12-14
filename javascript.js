const $ = id => document.getElementById(id);

// name, star points [x,y] on a 100x100 grid, lines between points, brightest star, story
const data = [
 ["Aries",[[10,35],[55,45],[75,60],[80,72]],"0-1 1-2 2-3","Hamal","The ram with the golden fleece from Greek myth."],
 ["Taurus",[[10,15],[45,50],[55,65],[70,70],[60,52],[25,5]],"0-1 1-2 2-3 2-4 4-5","Aldebaran","The bull, linked to Zeus who took a bull's form."],
 ["Gemini",[[20,10],[25,40],[20,65],[10,90],[45,8],[55,38],[65,62],[75,85]],"0-1 1-2 2-3 4-5 5-6 6-7 0-4","Pollux","The twins Castor and Pollux."],
 ["Cancer",[[50,10],[48,42],[52,55],[20,85],[80,80]],"0-1 1-2 2-3 2-4","Tarf","The crab sent to distract Heracles."],
 ["Leo",[[10,65],[30,45],[30,65],[70,62],[68,45],[78,30],[72,15],[88,12]],"0-1 0-2 1-4 2-3 3-4 4-5 5-6 6-7","Regulus","The Nemean lion defeated by Heracles."],
 ["Virgo",[[10,30],[35,42],[50,45],[65,30],[55,65],[40,85],[80,60],[90,80]],"0-1 1-2 2-3 2-4 4-5 4-6 6-7","Spica","A maiden linked to harvest and justice."],
 ["Libra",[[50,10],[20,40],[80,40],[30,75],[70,85]],"0-1 0-2 1-2 1-3 2-4","Zubeneschamali","The scales of justice."],
 ["Scorpius",[[85,10],[88,28],[78,20],[62,35],[52,50],[45,70],[35,85],[18,85],[10,70]],"0-2 1-2 2-3 3-4 4-5 5-6 6-7 7-8","Antares","The scorpion that fought the hunter Orion."],
 ["Sagittarius",[[20,55],[35,40],[55,35],[72,45],[65,70],[35,72],[50,15]],"0-1 1-2 2-3 3-4 4-5 5-0 5-1 2-6 1-6","Kaus Australis","An archer, often shown as a centaur. Its shape looks like a teapot."],
 ["Capricornus",[[10,25],[35,35],[90,20],[75,55],[55,80],[40,70]],"0-1 1-2 2-3 3-4 4-5 5-0","Deneb Algedi","The sea goat, half goat and half fish."],
 ["Aquarius",[[10,45],[35,30],[55,20],[65,35],[60,55],[75,70],[85,90],[40,70]],"0-1 1-2 2-3 3-4 4-5 5-6 4-7","Sadalsuud","The water bearer pouring from a jar."],
 ["Pisces",[[10,15],[20,10],[25,25],[35,50],[50,85],[65,70],[78,65],[90,55],[92,70]],"0-1 1-2 2-0 2-3 3-4 4-5 5-6 6-7 7-8 8-6","Alpherg","Two fish joined by a cord."]
].map(([name,pts,lines,star,story]) => ({name,pts,star,story,lines:lines.split(" ").map(l => l.split("-").map(Number))}));

const lineTag = (p,[a,b],cls="") => `<line class="${cls}" x1="${p[a][0]}" y1="${p[a][1]}" x2="${p[b][0]}" y2="${p[b][1]}"/>`;
const picture = c => `<svg viewBox="-5 -5 110 110" role="img" aria-label="${c.name}">${c.lines.map(l => lineTag(c.pts,l)).join("")}${c.pts.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join("")}</svg>`;

// Twinkling background
const sky = $("sky"), ctx = sky.getContext("2d");
const dots = Array.from({length:150}, () => [Math.random(), Math.random(), Math.random()*6]);
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
function twinkle(t) {
  sky.width = sky.clientWidth; sky.height = sky.clientHeight;
  dots.forEach(([x,y,p]) => {
    ctx.fillStyle = `rgba(255,255,255,${.5 + .4*Math.sin(t/700 + p)})`;
    ctx.fillRect(x*sky.width, y*sky.height, 2, 2);
  });
  if (!still) requestAnimationFrame(twinkle);
}
twinkle(0);

// Star formation
const stages = [
 ["Nebula","A huge, cold cloud of gas (mostly hydrogen) and dust floats in space.","#ff8fab55",1.4],
 ["Collapse","Gravity pulls denser parts of the cloud together. They shrink and heat up.","#ff8fab",1],
 ["Protostar","A hot, glowing core forms and keeps pulling in more material.","#ff9f5a",.8],
 ["Star is born","The core reaches about 10 million °C. Hydrogen fuses into helium and the star shines.","#ffd166",1],
 ["Old age","When hydrogen runs low, a star swells. Small stars end as white dwarfs; massive ones can explode as supernovae.","#ff6b4a",1.3]
];
function showStage(i) {
  const [,text,color,size] = stages[i];
  $("stageText").textContent = text;
  Object.assign($("orb").style, {background:color, boxShadow:`0 0 60px ${color}`, transform:`scale(${size})`});
  [...$("stages").children].forEach((b,j) => b.classList.toggle("on", i===j));
}
stages.forEach(([name], i) => {
  const b = document.createElement("button");
  b.textContent = `${i+1}. ${name}`;
  b.onclick = () => showStage(i);
  $("stages").append(b);
});
showStage(0);

// Constellation cards
data.forEach(c => {
  const b = document.createElement("button");
  b.className = "card";
  b.innerHTML = picture(c) + c.name;
  b.onclick = () => {
    $("infoPic").innerHTML = picture(c);
    $("infoName").textContent = c.name;
    $("infoStar").textContent = "Brightest star: " + c.star;
    $("infoStory").textContent = c.story;
    $("info").showModal();
  };
  $("grid").append(b);
});

// Connect-the-stars game
let current = -1, mine = [], selected = null, revealed = false;
function drawBoard() {
  const c = data[current];
  $("board").innerHTML =
    mine.map(l => lineTag(c.pts,l)).join("") +
    (revealed ? c.lines.map(l => lineTag(c.pts,l,"answer")).join("") : "") +
    c.pts.map(([x,y],i) => `<circle class="${i===selected?"sel":""}" cx="${x}" cy="${y}" r="2.5"/><circle class="hit" data-i="${i}" cx="${x}" cy="${y}" r="6"/>`).join("");
}
function newBoard() {
  let n;
  do n = Math.floor(Math.random()*data.length); while (n === current);
  current = n; mine = []; selected = null; revealed = false;
  $("result").textContent = "";
  drawBoard();
}
$("board").onclick = e => {
  const i = e.target.dataset.i;
  if (i === undefined || revealed) return;
  const n = Number(i);
  if (selected === null) selected = n;
  else {
    if (selected !== n) mine.push([selected,n]);
    selected = null;
  }
  drawBoard();
};
$("undo").onclick = () => { if (!revealed) { mine.pop(); selected = null; drawBoard(); } };
$("next").onclick = newBoard;
$("reveal").onclick = () => {
  revealed = true; selected = null;
  const c = data[current], key = ([a,b]) => [a,b].sort().join("-");
  const real = new Set(c.lines.map(key));
  const hits = new Set(mine.map(key).filter(k => real.has(k))).size;
  $("result").textContent = `It is ${c.name}! You matched ${hits} of ${real.size} lines. The dashed lines show the real shape.`;
  drawBoard();
};
newBoard();

// Quiz: question, options, index of the correct one
const quiz = [
 ["What force starts a gas cloud collapsing into a star?",["Magnetism","Gravity","Friction"],1],
 ["What process makes a star shine?",["Burning oxygen","Nuclear fusion","Reflecting sunlight"],1],
 ["How many constellations are officially recognised?",["12","50","88"],2],
 ["Which constellation has the star Antares?",["Scorpius","Leo","Aries"],0],
 ["Are the stars in a constellation always close together?",["Yes","No"],1]
];
let q = 0, score = 0;
function ask() {
  const box = $("quizBox");
  if (q === quiz.length) {
    const msg = score === 5 ? "Stellar!" : score >= 3 ? "Good work!" : "Scroll up and explore again.";
    box.innerHTML = `<h3>You scored ${score} / ${quiz.length}</h3><p>${msg}</p><button class="btn">Try again</button>`;
    box.querySelector("button").onclick = () => { q = score = 0; ask(); };
    return;
  }
  const [text,options,answer] = quiz[q];
  box.innerHTML = `<p>Question ${q+1} of ${quiz.length}</p><h3>${text}</h3>`;
  options.forEach((o,i) => {
    const b = document.createElement("button");
    b.className = "option";
    b.textContent = o;
    b.onclick = () => {
      const all = box.querySelectorAll(".option");
      all.forEach(x => x.disabled = true);
      all[answer].classList.add("right");
      if (i === answer) score++; else b.classList.add("wrong");
      setTimeout(() => { q++; ask(); }, 1200);
    };
    box.append(b);
  });
}
ask();
