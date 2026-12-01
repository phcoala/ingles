/* ===========================================================
   Sherlock Holmes — The Dying Detective · Capítulo 6
   Dados + navegação do deck
   =========================================================== */

const WORDS = [
  { en: "Angrily",    pt: "Bravo / com raiva" },
  { en: "Food",       pt: "Comida" },
  { en: "Drink",      pt: "Bebida / beber" },
  { en: "Better",     pt: "Melhor" },
  { en: "Friend",     pt: "Amigo" },
  { en: "Door",       pt: "Porta" },
  { en: "Murder",     pt: "Assassinato" },
  { en: "Proof",      pt: "Prova" },
  { en: "Actor",      pt: "Ator" },
  { en: "Make-up",    pt: "Maquiagem" },
  { en: "Truth",      pt: "Verdade" },
  { en: "Contagious", pt: "Contagioso" },
  { en: "Money",      pt: "Dinheiro" },
  { en: "Family",     pt: "Família" },
  { en: "Carefully",  pt: "Cuidadosamente" }
];

const SENTENCES = [
  { en: "Culverton Smith asks angrily.",
    pt: "Culverton Smith pergunta com raiva." },
  { en: "After three days without food or drink, I’m not very well.",
    pt: "Depois de três dias sem comida ou bebida, não estou muito bem." },
  { en: "After three days without food or drink, I’m not very well.",
    pt: "Depois de três dias sem comida ou bebida, não estou muito bem." },
  { en: "“But I’m much better than you think,” Holmes says.",
    pt: "Mas estou muito melhor do que você pensa." },
  { en: "“Ah, a friend is coming, I think,” Holmes says.",
    pt: "Ah, acho que um amigo está chegando." },
  { en: "The door opens and Inspector Morton comes in.",
    pt: "A porta se abre e o Inspetor Morton entra." },
  { en: "“I arrest you for the murder of Victor Savage.”",
    pt: "Eu prendo você pelo assassinato de Victor Savage." },
  { en: "The proof is in the box in his coat.",
    pt: "A prova está na caixa do seu casaco." },
  { en: "“I’m a good actor, Watson.”",
    pt: "Eu sou um bom ator, Watson." },
  { en: "This yellow face is only make-up.",
    pt: "Este rosto amarelo é apenas maquiagem." },
  { en: "You can’t come near me and not see the truth.",
    pt: "Você não pode chegar perto de mim sem perceber a verdade." },
  { en: "So my illness is contagious.",
    pt: "Então minha “doença” é contagiosa." },
  { en: "Victor Savage’s murder is all about money.",
    pt: "O assassinato de Victor Savage tem tudo a ver com dinheiro." },
  { en: "Money is more important than family to Culverton Smith.",
    pt: "O dinheiro é mais importante que a família para Culverton Smith." },
  { en: "Happily, I always open them very carefully.",
    pt: "Felizmente, eu sempre os abro com muito cuidado!" }
];

const NAMES = ["Danilo", "Igor", "Laysla", "Mariana", "Pedro H."];
const pad = n => String(n).padStart(2, "0");

/* cada palavra vem seguida da frase em que ela aparece */
const PAIRS = WORDS.map((word, i) => ({ word, sentence: SENTENCES[i] }));

/* destaca, na frase, a palavra que está sendo apresentada */
function highlightWord(text, word) {
  const safe = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp("\\b(" + safe + ")\\b", "i");
  return text.replace(re, '<span class="hl">$1</span>');
}

/* ---------------- montagem dos slides ---------------- */
const stage = document.getElementById("stage");
let slides = [];
let current = 0;

function addSlide(html, meta = {}) {
  const el = document.createElement("section");
  el.className = "slide " + (meta.cls || "");
  el.innerHTML = html;
  stage.appendChild(el);
  slides.push({ el, ...meta });
  return el;
}

/* capa */
addSlide(`
  <div class="cover-grid">
    <div class="cover-text">
      <p class="eyebrow">Trabalho de Língua Inglesa · Turma 301</p>
      <h1>Sherlock Holmes<span>The Dying Detective</span></h1>
      <p class="chapter">Capítulo 6 — <em>“The truth”</em></p>
      <div class="rule"></div>
      <ul class="names">${NAMES.map(n => `<li>${n}</li>`).join("")}</ul>
    </div>
    <figure class="cover-art">
      <img src="assets/cover.jpg" alt="Capa do livro Sherlock Holmes: The Dying Detective" width="300">
    </figure>
  </div>
`, { cls: "cover", label: "Capa" });

/* palavra → frase, na ordem do trabalho */
PAIRS.forEach((pair, i) => {
  addSlide(`
    <span class="ghost" aria-hidden="true">${pad(i + 1)}</span>
    <p class="kicker">Palavra ${pad(i + 1)} · 15</p>
    <h2 class="big">${pair.word.en}</h2>
    <div class="rule small"></div>
    <p class="translation">${pair.word.pt}</p>
  `, { cls: "word", label: pair.word.en, sub: pair.sentence.en, group: "pair" });

  addSlide(`
    <p class="kicker">Frase ${pad(i + 1)} · 15</p>
    <blockquote>${highlightWord(pair.sentence.en, pair.word.en)}</blockquote>
    <div class="rule small"></div>
    <p class="pt">${pair.sentence.pt}</p>
  `, { cls: "sentence", label: pair.sentence.en, group: "pair" });
});

/* encerramento */
addSlide(`
  <p class="eyebrow">Fim</p>
  <h2>Obrigado!</h2>
  <p>Perguntas?</p>
  <div class="rule"></div>
  <p>${NAMES.join(" · ")} — Turma 301</p>
`, { cls: "end", label: "Fim" });

/* ---------------- navegação ---------------- */
const progressBar = document.getElementById("progressBar");
const currentEl = document.getElementById("current");
const totalEl = document.getElementById("total");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

totalEl.textContent = slides.length;

function show(index) {
  current = Math.max(0, Math.min(slides.length - 1, index));
  slides.forEach((s, i) => s.el.classList.toggle("active", i === current));
  slides[current].el.scrollTop = 0;
  currentEl.textContent = current + 1;
  progressBar.style.width = ((current + 1) / slides.length) * 100 + "%";
  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === slides.length - 1;
}

const next = () => show(current + 1);
const prev = () => show(current - 1);

prevBtn.addEventListener("click", prev);
nextBtn.addEventListener("click", next);

/* atalhos */
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); next(); }
  if (e.key === "ArrowLeft"  || e.key === "PageUp")  { e.preventDefault(); prev(); }
  if (e.key === "Home") { show(0); }
  if (e.key === "End")  { show(slides.length - 1); }
  if (e.key.toLowerCase() === "m") { toggleMenu(); }
  if (e.key.toLowerCase() === "f") { toggleFullscreen(); }
  if (e.key.toLowerCase() === "t") { toggleTheme(); }
  if (e.key === "Escape") { closeMenu(); }
});

/* toque */
let touchX = null;
stage.addEventListener("touchstart", e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
stage.addEventListener("touchend", e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 55) (dx < 0 ? next : prev)();
  touchX = null;
}, { passive: true });

/* ---------------- índice ---------------- */
const menu = document.getElementById("menu");
const menuGrid = document.getElementById("menuGrid");
const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeMenu");

function buildMenu() {
  const words = slides.map((s, i) => ({ s, i })).filter(x => x.s.cls.includes("word"));

  const item = ({ s, i }, n) => `
    <button class="menu-item" data-index="${i}">
      <span class="num">${pad(n)}</span>
      <span class="label">${s.label}</span>
      <small>${s.sub}</small>
    </button>`;

  menuGrid.innerHTML = words.map((w, n) => item(w, n + 1)).join("");

  menuGrid.querySelectorAll(".menu-item").forEach(btn => {
    btn.addEventListener("click", () => {
      show(Number(btn.dataset.index));
      closeMenu();
    });
  });
}

function openMenu() { menu.hidden = false; }
function closeMenu() { menu.hidden = true; }
function toggleMenu() { menu.hidden ? openMenu() : closeMenu(); }

menuBtn.addEventListener("click", toggleMenu);
closeBtn.addEventListener("click", closeMenu);
menu.addEventListener("click", e => { if (e.target === menu) closeMenu(); });

/* ---------------- tela cheia ---------------- */
const fsBtn = document.getElementById("fsBtn");
function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
}
fsBtn.addEventListener("click", toggleFullscreen);

/* ---------------- tema claro / escuro ---------------- */
const themeBtn = document.getElementById("themeBtn");
const root = document.documentElement;

function currentTheme() {
  return root.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeBtn.setAttribute("aria-pressed", theme === "light");
  themeBtn.title = theme === "light" ? "Tema escuro (T)" : "Tema claro (T)";
  try { localStorage.setItem("theme", theme); } catch (e) {}
}

function toggleTheme() {
  applyTheme(currentTheme() === "light" ? "dark" : "light");
}

themeBtn.addEventListener("click", toggleTheme);
applyTheme(currentTheme());

/* ---------------- início ---------------- */
buildMenu();
show(0);
