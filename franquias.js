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

// Encerra completamente o emulador e corta 100% do áudio ao ejetar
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

const franchiseSlots = [
  {
    slotTitle: "SLOT-1 • SAGA FINAL FANTASY (ERA CLÁSSICA • I AO VI)",
    badge: "FF I AO VI • GBA & DS",
    core: "gba",
    controls: "CONTROLE USB/BT SUPORTADO | TECLADO: Setas + Z (A) + X (B) + Enter (Start)",
    games: [
      {
        title: "Final Fantasy I & II: Dawn of Souls",
        region: "GBA • CAPÍTULOS I & II",
        core: "gba",
        rom: "roms-franquias/ff1-2-dawn-of-souls.gba",
        color: "linear-gradient(135deg, #1e3c72, #2a5298)",
        sprite: "img/ff1.png",
        desc: "Os dois primeiros capítulos da franquia reunidos com masmorras bônus inéditas."
      },
      {
        title: "Final Fantasy III",
        region: "NDS • CAPÍTULO III",
        core: "nds",
        rom: "COLE_AQUI_O_LINK_DO_HUGGINGFACE_FF3",
        color: "linear-gradient(135deg, #005c97, #363795)",
        sprite: "img/ff3.png",
        desc: "Quatro órfãos escolhidos pelo Cristal embarcam para restaurar o equilíbrio da Luz."
      },
      {
        title: "Final Fantasy IV Advance",
        region: "GBA • CAPÍTULO IV",
        core: "gba",
        rom: "roms-franquias/ff4-advance.gba",
        color: "linear-gradient(135deg, #2b1055, #7597de)",
        sprite: "img/ff4.jpg",
        desc: "A jornada de redenção do Cavaleiro Negro Cecil entre a Terra e a Lua."
      },
      {
        title: "Final Fantasy V Advance",
        region: "GBA • CAPÍTULO V",
        core: "gba",
        rom: "roms-franquias/ff5-advance.gba",
        color: "linear-gradient(135deg, #134e5e, #71b280)",
        sprite: "img/ff5.jpg",
        desc: "Famoso pelo sistema profundo de Jobs (classes) para proteger os quatro Cristais."
      },
      {
        title: "Final Fantasy VI Advance",
        region: "GBA • CAPÍTULO VI",
        core: "gba",
        rom: "roms-franquias/ff6-advance.gba",
        color: "linear-gradient(135deg, #4b1248, #f0c27b)",
        sprite: "img/ff6.png",
        desc: "Acompanhe Terra e os Returners na luta contra o Império Gestahl e Kefka."
      }
    ]
  },
  {
    slotTitle: "SLOT-2 • SAGA FINAL FANTASY (ERA 3D • PS1)",
    badge: "FF VII AO IX • PS1",
    core: "psx",
    controls: "CONTROLE USB/BT SUPORTADO | TECLADO: Setas + X (O) + Z (X) + A (□) + S (△) + Enter (Start)",
    games: [
      {
        title: "Final Fantasy VII",
        region: "PS1 • CAPÍTULO VII",
        core: "psx",
        rom: "https://huggingface.co/datasets/ChikuVI/pokekeke-roms/resolve/main/ff7-disc1.zip",
        color: "linear-gradient(135deg, #0f2027, #2c5364)",
        sprite: "img/ff7.jpg",
        desc: "Cloud Strife e a Avalanche enfrentam a corporação Shinra e Sephiroth em Midgar."
      },
      {
        title: "Final Fantasy VIII",
        region: "PS1 • CAPÍTULO VIII",
        core: "psx",
        rom: "https://huggingface.co/datasets/ChikuVI/pokekeke-roms/resolve/main/ff8.zip",
        color: "linear-gradient(135deg, #3a1c71, #d76d77)",
        sprite: "img/ff8.jpg",
        desc: "Squall Leonhart e os cadetes da SeeD encaram a feiticeira Edea e a compressão temporal."
      },
      {
        title: "Final Fantasy IX",
        region: "PS1 • CAPÍTULO IX",
        core: "psx",
        rom: "https://huggingface.co/datasets/ChikuVI/pokekeke-roms/resolve/main/ff9.zip",
        color: "linear-gradient(135deg, #1d4350, #a43931)",
        sprite: "img/ff9.png",
        desc: "O retorno às raízes medievais da série com Zidane, Vivi e a Princesa Garnet."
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
      const activeCore = game.core || slot.core;
      const screenSection = document.getElementById("emulator-screen");
      const gameBox = document.getElementById("game");
      const titleLabel = document.getElementById("active-game-name");
      const controlsHint = document.getElementById("controls-hint");

      // Pausa a música do site e limpa qualquer instância anterior
      const bgMusic = document.getElementById("bg-music");
      if (bgMusic) bgMusic.pause();
      stopEmulatorCompletely();

      titleLabel.textContent = `${game.title.toUpperCase()} [${activeCore.toUpperCase()}]`;
      if (controlsHint) controlsHint.textContent = game.controls || slot.controls;

      screenSection.classList.remove("hidden");
      screenSection.classList.toggle("single-screen", activeCore !== "nds");
      screenSection.scrollIntoView({ behavior: "smooth" });
      gameBox.innerHTML = '<div id="game"></div>';

      window.EJS_player = "#game";
      window.EJS_core = activeCore;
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