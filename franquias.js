const franchiseSlots = [
  {
    slotTitle: "SLOT-1 • SAGA FINAL FANTASY",
    badge: "CRÔNICAS • RPG",
    core: "gba",
    controls: "SETAS: Mover | Z: Confirmar (A) | X: Voltar (B) | ENTER: Menu/Start",
    games: [
      {
        title: "Final Fantasy I & II: Dawn of Souls",
        region: "GBA • CAPÍTULOS I & II",
        core: "gba",
        rom: "roms-franquias/ff1-2-dawn-of-souls.gba",
        color: "linear-gradient(135deg, #1e3c72, #2a5298)",
        sprite: "https://static.wikia.nocookie.net/finalfantasy/images/6/63/Warrior-ff1-gba.png",
        desc: "Os dois primeiros capítulos da lendária franquia RPG reunidos com masmorras extras."
      },
      {
        title: "Final Fantasy VI Advance",
        region: "GBA • CAPÍTULO VI",
        core: "gba",
        rom: "roms-franquias/ff6-advance.gba",
        color: "linear-gradient(135deg, #4b1248, #f0c27b)",
        sprite: "https://static.wikia.nocookie.net/finalfantasy/images/4/45/Terra-ff6-gba.png",
        desc: "Acompanhe Terra e os Returners na luta contra o Império Gestahl."
      },
      {
        title: "Final Fantasy Tactics Advance",
        region: "GBA • IVALICE",
        core: "gba",
        rom: "roms-franquias/ff-tactics-advance.gba",
        color: "linear-gradient(135deg, #134e5e, #71b280)",
        sprite: "https://static.wikia.nocookie.net/finalfantasy/images/8/87/Marche-ffta-sprite.png",
        desc: "Batalhas táticas por turnos no mundo mágico de Ivalice."
      }
    ]
  }
];

(function initFranchises() {
  const container = document.getElementById("slots-container");
  if (!container) return;

  container.innerHTML = franchiseSlots
    .map((slot, sIndex) => {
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
            <span class="slot-tag">${slot.badge}</span>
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
      const slot = franchiseSlots[btn.dataset.slot];
      const game = slot.games[btn.dataset.game];
      const screenSection = document.getElementById("emulator-screen");
      const gameBox = document.getElementById("game");
      const titleLabel = document.getElementById("active-game-name");
      const controlsHint = document.getElementById("controls-hint");

      document.getElementById("bg-music")?.pause();
      titleLabel.textContent = `${game.title.toUpperCase()} [${(game.core || slot.core).toUpperCase()}]`;
      if (controlsHint) controlsHint.textContent = game.controls || slot.controls;

      screenSection.classList.remove("hidden");
      screenSection.scrollIntoView({ behavior: "smooth" });
      gameBox.innerHTML = "";

      window.EJS_player = "#game";
      window.EJS_core = game.core || slot.core;
      window.EJS_gameUrl = game.rom;
      window.EJS_pathtodata = "https://cdn.emulatorjs.org/stable/data/";
      window.EJS_startOnLoaded = true;

      const oldScript = document.getElementById("ejs-loader");
      if (oldScript) oldScript.remove();

      const script = document.createElement("script");
      script.id = "ejs-loader";
      script.src = "https://cdn.emulatorjs.org/stable/data/loader.js";
      document.body.appendChild(script);
    });
  });

  document.getElementById("eject-btn")?.addEventListener("click", () => {
    document.getElementById("emulator-screen").classList.add("hidden");
    document.getElementById("game").innerHTML = "";
    if (sessionStorage.getItem("pokekeke_music_muted") !== "true") {
      document.getElementById("bg-music")?.play().catch(() => {});
    }
  });
})();