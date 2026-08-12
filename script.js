const screen = document.querySelector("#screen");

let step = 0;
let noCount = 0;
const answers = { food: "", experience: "", movies: [] };

const escapeHtml = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

const food = [
  ["🍝", "Itálie", "Pizza nebo pasta nebo tak něco.", "Tohle se dalo čekat. 🍝"],
  ["🍜", "Asie", "Nudle, sushi, nebo něco co nevím jak se vyslovuje.", "Dobře. Budu předstírat, že vím, co objednávám."],
  ["🍔", "Burger", "To je asi jasný ne.", "Velmi sofistikované rozhodnutí. Respektuju."],
  ["✨", "Překvap mě", "Nemyslím si, že je to dobrej nápad.", "Tak jo. Byla jsi varována."],
];

const experiences = [
  ["🏛️", "Vary pěší túra", "Prameny, oplatky a kolonáda.", "Klasika. Oplatky jsou povinné."],
  ["🖼️", "Kultura", "Galerie, nic víc tu podle mě není.", "Dobře. Najdeme i tu jednu galerii."],
  ["🥾", "Procházka mimo Vary", "Vylezeme na kopec nebo tak něco.", "Takže kopec. Dobrovolně. Zajímavé."],
  ["🎲", "Freestyle", "A.K.A. vymyslíme to na místě.", "Plán nemáme. Sebevědomí ano."],
];

const optionButtons = (items, key) => items.map(([icon, title, text, reaction]) => `
  <button class="option" data-answer="${title}" data-key="${key}" data-reaction="${escapeHtml(reaction)}">
    <span class="option-icon">${icon}</span>
    <span><b>${title}</b><small>${text}</small></span>
  </button>`).join("");

const scenes = [
  () => `
    <div class="scene">
      <h1>NEDĚLE<br><span class="accent">VE VARECH</span></h1>
      <img class="train" src="assets/pixel-bus.png" alt="Žlutý pixelový autobus se srdíčky">
      <button class="pixel-btn" data-next>LETSGOOOO &gt;</button>
    </div>`,
  () => `
    <div class="scene">
      <h2>TĚŠÍŠ SE?</h2>
      <div class="button-row">
        <button class="pixel-btn yes-button" data-next>ANO, TĚŠÍM &lt;3</button>
        <button class="pixel-btn no ${noCount >= 2 ? "mini" : ""}" data-no>NE</button>
      </div>
      <div id="no-message"></div>
    </div>`,
  () => `
    <div class="scene">
      <h2>NA CO MÁŠ CHUŤ?</h2>
      <div class="option-grid">${optionButtons(food, "food")}</div>
    </div>`,
  () => `
    <div class="scene">
      <h2>KAM PŮJDEME?</h2>
      <div class="option-grid">${optionButtons(experiences, "experience")}</div>
    </div>`,
  () => `
    <div class="scene">
      <h2>VYBER 5 FILMŮ</h2>
      <form class="movie-form" id="movie-form" autocomplete="off">
        ${Array.from({ length: 5 }, (_, index) => `
          <label class="movie-field">
            <span>${index + 1}</span>
            <input name="movie" type="text" required maxlength="80" placeholder="Název filmu..." aria-label="Film číslo ${index + 1}">
          </label>`).join("")}
        <button class="pixel-btn" type="submit">MÁM VYBRÁNO &gt;</button>
      </form>
    </div>`,
  () => `
    <div class="scene">
      <div class="heart-rain" aria-hidden="true">
        ${Array.from({ length: 16 }, (_, index) => `<i style="--x:${(index * 19) % 97}%;--delay:${(index % 8) * -.43}s;--duration:${2.7 + (index % 5) * .35}s;--size:${18 + (index % 4) * 7}px"></i>`).join("")}
      </div>
      <div class="final-card">
          <div class="big-heart"></div>
          <h2>VIDÍME SE V NEDĚLI.</h2>
          <p class="intro">Trošku manipulativní.</p>
          <div class="summary">
            <div><small>DESTINACE</small><b>Karlovy Vary</b></div>
            <div><small>JÍDLO</small><b>${answers.food}</b></div>
            <div><small>ZÁŽITEK</small><b>${answers.experience}</b></div>
          </div>
          <div class="movie-summary">
            <small>5 FILMŮ</small>
            <ol>${answers.movies.map((movie) => `<li>${escapeHtml(movie)}</li>`).join("")}</ol>
          </div>
          <div class="final-actions">
            <button class="pixel-btn" data-share>POSLAT VÝSLEDKY ♥</button>
            <button class="pixel-btn alt" data-restart>ZNOVU</button>
          </div>
      </div>
    </div>`,
];

function render() {
  screen.innerHTML = scenes[step]();
}

screen.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.matches("[data-next]")) {
    step += 1;
    render();
  }

  if (button.matches("[data-no]")) {
    const messages = [
      "Špatná odpověď. Zkus to znovu.",
      "Cmooon... tlačítko ANO je doslova hned vedle 🙄",
      "Tohle tě hodně baví co?",
    ];
    if (noCount < messages.length) {
      document.querySelector("#no-message").innerHTML = `<div class="message-box">${messages[noCount]}</div>`;
    }
    noCount += 1;
    const yesButton = document.querySelector(".yes-button");
    yesButton.style.setProperty("--yes-scale", String(1 + noCount * 0.18));
    if (noCount >= 2) button.classList.add("mini");
    if (noCount >= 4) button.remove();
  }

  if (button.matches("[data-answer]")) {
    answers[button.dataset.key] = button.dataset.answer;
    screen.querySelectorAll("button").forEach((item) => { item.disabled = true; });
    screen.insertAdjacentHTML("beforeend", `<div class="choice-feedback">${button.dataset.reaction}</div>`);
    setTimeout(() => {
      step += 1;
      render();
    }, 1050);
  }

  if (button.matches("[data-share]")) {
    const text = [
      "NEDĚLE VE VARECH ♥",
      `Jídlo: ${answers.food}`,
      `Kam půjdeme: ${answers.experience}`,
      "",
      "5 filmů:",
      ...answers.movies.map((movie, index) => `${index + 1}. ${movie}`),
    ].join("\n");

    if (navigator.share) {
      navigator.share({ title: "Neděle ve Varech", text }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text).then(() => {
        button.textContent = "ZKOPÍROVÁNO ✓";
      });
    }
  }

  if (button.matches("[data-restart]")) {
    step = 0; noCount = 0; answers.food = ""; answers.experience = ""; answers.movies = []; render();
  }
});

screen.addEventListener("submit", (event) => {
  if (!event.target.matches("#movie-form")) return;
  event.preventDefault();
  answers.movies = [...event.target.querySelectorAll('input[name="movie"]')]
    .map((input) => input.value.trim());
  step += 1;
  render();
});

render();
