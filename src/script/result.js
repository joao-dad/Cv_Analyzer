// DADOS (simulação por enquanto)
const data = JSON.parse(localStorage.getItem("analysis"));

if (!data) {
  alert("Nenhum resultado encontrado");
  window.location.href = "index.html";
}

// SCORE
document.getElementById("score").textContent = (data.score || 0) + "%";

// KEYWORDS
const keywordsEl = document.getElementById("keywords");
keywordsEl.innerHTML = "";

(data.keywords || []).forEach(k => {
  const li = document.createElement("li");
  li.textContent = k;
  keywordsEl.appendChild(li);
});

// SUGESTÕES
const suggestionsEl = document.getElementById("suggestions");
suggestionsEl.innerHTML = "";

(data.suggestions || []).forEach(s => {
  const li = document.createElement("li");
  li.textContent = s;
  suggestionsEl.appendChild(li);
});

// FEEDBACK
document.getElementById("feedback").textContent = data.feedback || "";


//BARRA SCORE
const score = data.score || 0;

const scoreEl = document.getElementById("score");
const scoreFill = document.getElementById("scoreFill");

// anima número
let current = 0;

const interval = setInterval(() => {
  if (current >= score) {
    clearInterval(interval);
  } else {
    current++;
    scoreEl.textContent = current + "%";
  }
}, 15);

// anima barra
setTimeout(() => {
  scoreFill.style.width = score + "%";
}, 100);


//CORES DINÂMICAS
function getColor(score) {
  if (score < 40) return "#e74c3c"; // vermelho
  if (score < 70) return "#f39c12"; // laranja
  return "#2ecc71"; // verde
}

const color = getColor(score);

scoreEl.style.color = color;
scoreFill.style.background = color;

//Badge
const keywordsEl = document.getElementById("keywords");
keywordsEl.innerHTML = "";

(data.keywords || []).forEach(k => {
  const span = document.createElement("span");
  span.classList.add("badge");
  span.textContent = k;
  keywordsEl.appendChild(span);
});


