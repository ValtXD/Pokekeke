const consoleSlots = [
  {
    slotTitle: "SLOT-1 • NINTENDO 64",
    badge: "64-BIT • 3D",
    core: "n64",
    controls: "SETAS: Analógico | Z: A | X: B | A/S: C-Buttons | ENTER: Start",
    allowLocalRom: true,
    games: [
      {
        title: "Super Mario 64",
        region: "N64 • PLATAFORMA",
        rom: "roms-plataforma/super-mario-64.z64",
        color: "linear-gradient(135deg, #e52d27, #1e3c72)",
        sprite: "https://www.mariowiki.com/images/thumb/7/75/SM64_Mario_Artwork.png/120px-SM64_Mario_Artwork.png",
        desc: "Explore o castelo da Princesa Peach em 3D para recuperar as 120 estrelas."
      }
    ]
  },
  {
    slotTitle: "SLOT-2 • SUPER NINTENDO (SNES)",
    badge: "16-BIT • CLÁSSICOS",
    core: "snes",
    controls: "SETAS: D-Pad | Z: B | X: A | A: Y | S: X | ENTER: Start",
    allowLocalRom: false,
    games: [
      {
        title: "Super Mario World",
        region: "SNES • PLATAFORMA",
        rom: "roms-plataforma/super-mario-world.sfc",
        color: "linear-gradient(135deg, #11998e, #38ef7d)",
        sprite: "https://www.mariowiki.com/images/0/07/SMW_Mario_Sprite.png",
        desc: "Aventura clássica na Terra dos Dinossauros ao lado de Yoshi."
      }
    ]
  }
];

function renderSlots(slotsData) {
  const container = document.getElementById("slots-container");
  if (!container) return;

  container.innerHTML = slotsData
    .map((slot, sIndex) => {
      const rightHeaderItem = slot.allowLocalRom
        ? `<label class="pixel-btn btn-cyan">
             + ABRIR ROM DO PC
             <input type="file" id="local-rom-input" accept=".z64,.n64,.v64,.sfc,.smc,.gba,.nds,.zip" hidden>
           </label>`
        : `<span class="slot-tag">${slot.badge}</span>`;

      const cardsHtml = slot.games
        .map(
          (game, gIndex) => `
          <article class="pk-game-card">
            <div class="pk-card-banner" style="background: ${game.color};">
              <img src="${game.sprite}" alt="${game.title}">
              <span class="pk-card-tag">${game.region}</span>
            </div>
            <h3 class="pk-card-title">${game.title}</h3>
            <p class="pk-card-desc">${game.desc}</p>
            <button class="pk-play-btn" data-slot="${sIndex}" data-game="${gIndex}">
              ▶ JOGAR AGORA
            </button>
          </article>
        `
        )
        .join("");

      return `
        <section class="ds-slot-bay" style="margin-bottom: 24px;">
          <div class="bay-header">
            <h2>${slot.slotTitle}</h2>
            ${rightHeaderItem}
          </div>
          <div class="games-grid">
            ${cardsHtml}
          </div>
        </section>
      `;
    })
    .join("");

  container.querySelectorAll(".pk-play-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const slot = slotsData[btn.dataset.slot];
      const game = slot.games[btn.dataset.game];
      startConsoleGame({
        title: game.title,
        rom: game.rom,
        core: game.core || slot.core,
        controls: game.controls || slot.controls
      });
    });
  });

  const localInput = document.getElementById("local-rom-input");
  if (localInput) {
    localInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const ext = file.name.split(".").pop().toLowerCase();
      const coreMap = { z64: "n64", n64: "n64", v64: "n64", sfc: "snes", smc: "snes", gba: "gba", nds: "nds" };
      const detectedCore = coreMap[ext] || "snes";
      const blobUrl = URL.createObjectURL(file);

      startConsoleGame({
        title: file.name,
        rom: blobUrl,
        core: detectedCore,
        controls: "SETAS: Mover | Z: A | X: B | ENTER: Start | SHIFT: Select"
      });
    });
  }
}

function startConsoleGame({ title, rom, core, controls }) {
  const screenSection = document.getElementById("emulator-screen");
  const gameBox = document.getElementById("game");
  const titleLabel = document.getElementById("active-game-name");
  const controlsHint = document.getElementById("controls-hint");

  document.getElementById("bg-music")?.pause();

  titleLabel.textContent = `${title.toUpperCase()} [${core.toUpperCase()}]`;
  if (controlsHint && controls) controlsHint.textContent = controls;

  screenSection.classList.remove("hidden");
  screenSection.classList.toggle("single-screen", core !== "nds");
  screenSection.scrollIntoView({ behavior: "smooth" });
  gameBox.innerHTML = "";

  window.EJS_player = "#game";
  window.EJS_core = core;
  window.EJS_gameUrl = rom;
  window.EJS_pathtodata = "https://cdn.emulatorjs.org/stable/data/";
  window.EJS_startOnLoaded = true;

  const oldScript = document.getElementById("ejs-loader");
  if (oldScript) oldScript.remove();

  const script = document.createElement("script");
  script.id = "ejs-loader";
  script.src = "https://cdn.emulatorjs.org/stable/data/loader.js";
  document.body.appendChild(script);
}

document.getElementById("eject-btn")?.addEventListener("click", () => {
  const screenSection = document.getElementById("emulator-screen");
  const gameBox = document.getElementById("game");
  screenSection.classList.add("hidden");
  gameBox.innerHTML = "";

  if (sessionStorage.getItem("pokekeke_music_muted") !== "true") {
    document.getElementById("bg-music")?.play().catch(() => {});
  }
});

renderSlots(consoleSlots);