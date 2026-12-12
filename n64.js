// Intercepta todos os canais de áudio criados pelo emulador
const activeAudioContexts = [];
const NativeAudioContext = window.AudioContext || window.webkitAudioContext;

if (NativeAudioContext) {
  window.AudioContext = function (...args) {
    const ctx = new NativeAudioContext(...args);
    activeAudioContexts.push(ctx);
    return ctx;
  };
  window.AudioContext.prototype = NativeAudioContext.prototype;
  if (window.webkitAudioContext) {
    window.webkitAudioContext = window.AudioContext;
  }
}

function stopEmulatorCompletely() {
  try {
    if (window.EJS_emulator) {
      if (typeof window.EJS_emulator.pause === "function") {
        window.EJS_emulator.pause();
      }
      if (window.EJS_emulator.Module && typeof window.EJS_emulator.Module.pauseMainLoop === "function") {
        window.EJS_emulator.Module.pauseMainLoop();
      }
    }
  } catch (e) {}

  while (activeAudioContexts.length > 0) {
    const ctx = activeAudioContexts.pop();
    if (ctx && ctx.state !== "closed") {
      ctx.close().catch(() => {});
    }
  }

  document.querySelectorAll("audio").forEach((audioEl) => {
    if (audioEl.id === "bg-music") return;
    audioEl.pause();
    audioEl.src = "";
  });

  window.EJS_emulator = null;
}

const n64Slots = [
  {
    slotTitle: "SLOT-1 • AVENTURA & PLATAFORMA 3D",
    badge: "N64 • CLÁSSICOS",
    core: "n64",
    games: [
      {
        title: "Super Mario 64",
        region: "N64 • USA",
        rom: "roms-64/SM64.zip",
        color: "linear-gradient(135deg, #c31432, #240b36)",
        sprite: "capas-64/mario64.jpg",
        desc: "Explore o castelo da Princesa Peach em 3D para recuperar as 120 Power Stars."
      },
      {
        title: "The Legend of Zelda: Ocarina of Time",
        region: "N64 • USA",
        rom: "roms-64/LOZ64.zip",
        color: "linear-gradient(135deg, #134e5e, #71b280)",
        sprite: "capas-64/zelda-oot.png",
        desc: "Viaje entre a infância e a fase adulta de Link para impedir Ganondorf em Hyrule."
      }
    ]
  },
  {
    slotTitle: "SLOT-2 • MULTIPLAYER & ARENA",
    badge: "N64 • 1P A 4P",
    core: "n64",
    games: [
      {
        title: "Mario Kart 64",
        region: "N64 • CORRIDA",
        rom: "roms-64/MK64.zip",
        color: "linear-gradient(135deg, #1e3c72, #2a5298)",
        sprite: "capas-64/mariokart64.jpg",
        desc: "Corridas clássicas nas 16 pistas de 4 copas e batalhas de balões."
      },
      {
        title: "Super Smash Bros.",
        region: "N64 • LUTA",
        rom: "roms-64/SSMB64",
        color: "linear-gradient(135deg, #0f2027, #2c5364)",
        sprite: "capas-64/smash64.jpg",
        desc: "Batalhas entre Mario, Link, Pikachu, Samus, Fox e Kirby nas arenas da Nintendo."
      }
      
    ]
  }
];

(function initN64() {
  const container = document.getElementById("slots-container");
  if (!container) return;

  container.innerHTML = n64Slots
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
      const slot = n64Slots[btn.dataset.slot];
      const game = slot.games[btn.dataset.game];
      const screenSection = document.getElementById("emulator-screen");
      const gameBox = document.getElementById("game");
      const titleLabel = document.getElementById("active-game-name");

      const bgMusic = document.getElementById("bg-music");
      if (bgMusic) bgMusic.pause();
      stopEmulatorCompletely();

      titleLabel.textContent = `${game.title.toUpperCase()} [N64]`;

      screenSection.classList.remove("hidden");
      screenSection.classList.add("single-screen");
      screenSection.scrollIntoView({ behavior: "smooth" });
      gameBox.innerHTML = '<div id="game"></div>';

      window.EJS_player = "#game";
      window.EJS_core = "n64";
      window.EJS_gameName = game.title;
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
    stopEmulatorCompletely();
    document.getElementById("emulator-screen").classList.add("hidden");
    document.getElementById("game").innerHTML = "";
    const oldScript = document.getElementById("ejs-loader");
    if (oldScript) oldScript.remove();

    if (sessionStorage.getItem("pokekeke_music_muted") !== "true") {
      document.getElementById("bg-music")?.play().catch(() => {});
    }
  });
})();