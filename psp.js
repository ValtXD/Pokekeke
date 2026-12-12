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

const pspSlots = [
  {
    slotTitle: "SLOT-1 • RPG & LUTA ARCADE (PSP)",
    badge: "UMD • PORTÁTIL",
    core: "psp",
    games: [
      {
        title: "Persona 3 Portable",
        region: "PSP • RPG",
        rom: "https://huggingface.co/datasets/ChikuVI/pokekeke-roms/resolve/main/Persona3.iso",
        color: "linear-gradient(135deg, #004e92, #000428)",
        sprite: "capas-psp/p3.jpg",
        desc: "Viva a rotina escolar de dia e explore a torre Tartarus durante a Dark Hour."
      },
      {
        title: "Street Fighter Zero 3 Double Upper",
        region: "PSP • LUTA",
        rom: "https://huggingface.co/datasets/ChikuVI/pokekeke-roms/resolve/main/StreetFighter3.iso",
        color: "linear-gradient(135deg, #8e0e00, #1f1c18)",
        sprite: "capas-psp/stf3.jpg",
        desc: "Edição definitiva com mais de 35 lutadores, modos World Tour e Dramatic Battle."
      }
    ]
  }
];

(function initPsp() {
  const container = document.getElementById("slots-container");
  if (!container) return;

  container.innerHTML = pspSlots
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
      const slot = pspSlots[btn.dataset.slot];
      const game = slot.games[btn.dataset.game];
      const screenSection = document.getElementById("emulator-screen");
      const gameBox = document.getElementById("game");
      const titleLabel = document.getElementById("active-game-name");

      const bgMusic = document.getElementById("bg-music");
      if (bgMusic) bgMusic.pause();
      stopEmulatorCompletely();

      titleLabel.textContent = `${game.title.toUpperCase()} [PSP]`;

      screenSection.classList.remove("hidden");
      screenSection.classList.add("single-screen");
      screenSection.scrollIntoView({ behavior: "smooth" });
      gameBox.innerHTML = "";
      

      window.EJS_player = "#game";
      window.EJS_core = "psp";
      window.EJS_gameName = game.title;
      window.EJS_gameUrl = game.rom;
      window.EJS_pathtodata = "https://cdn.emulatorjs.org/stable/data/";
      window.EJS_startOnLoaded = true;
      window.EJS_threads = true;

      // Perfil de desempenho máximo para PSP (PPSSPP)
      window.EJS_defaultOptions = {
        "ppsspp_cpu_core": "jit",
        "ppsspp_locked_cpu_speed": "222MHz",
        "ppsspp_internal_resolution": "480x272",
        "ppsspp_auto_frameskip": "enabled",
        "ppsspp_frameskip": "1",
        "ppsspp_frameskiptype": "1",
        "ppsspp_texture_scaling_level": "1",
        "ppsspp_spline_quality": "low",
        "ppsspp_fast_memory": "enabled",
        "ppsspp_software_skinning": "enabled",
        "ppsspp_lazy_texture_caching": "enabled"
      };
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