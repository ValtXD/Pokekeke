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

const sfSlots = [
  {
    slotTitle: "SLOT-1 • ERA CLÁSSICA & STREET FIGHTER II (CPS-1 / CPS-2)",
    badge: "WORLD WARRIORS",
    games: [
      {
        title: "Street Fighter (1987)",
        region: "ARCADE • ORIGEM",
        core: "fbneo",
        rom: "roms-sf/sf.zip",
        color: "linear-gradient(135deg, #4b1248, #f0c27b)",
        sprite: "capas-sf/sf.jpg",
        desc: "Onde tudo começou: controle Ryu em torneios mundiais até enfrentar Sagat."
      },
      {
        title: "Street Fighter II: The World Warrior",
        region: "CPS-1 • 1991",
        core: "fbneo",
        rom: "roms-sf/sf2.zip",
        color: "linear-gradient(135deg, #1e3c72, #2a5298)",
        sprite: "capas-sf/sf2.png",
        desc: "O clássico definitivo dos fliperamas com os 8 World Warriors originais."
      },
      {
        title: "Street Fighter II': Champion Edition",
        region: "CPS-1 • 1992",
        core: "fbneo",
        rom: "roms-sf/sf2ce.zip",
        color: "linear-gradient(135deg, #8e0e00, #1f1c18)",
        sprite: "capas-sf/sf2ce.png",
        desc: "Permite jogar com os 4 chefes da Shadaloo (Balrog, Vega, Sagat e M. Bison) e lutas espelhadas."
      },
      {
        title: "Street Fighter II' Turbo: Hyper Fighting",
        region: "CPS-1 • 1992",
        core: "fbneo",
        rom: "roms-sf/sf2hf.zip",
        color: "linear-gradient(135deg, #2b1055, #7597de)",
        sprite: "capas-sf/ssf2hf.jpg",
        desc: "Velocidade aumentada e novos golpes especiais como o Kikoken da Chun-Li."
      },
      {
        title: "Super Street Fighter II Turbo",
        region: "CPS-2 • 1994",
        core: "fbneo",
        rom: "roms-sf/ssf2t.zip",
        color: "linear-gradient(135deg, #b31217, #e52d27)",
        sprite: "capas-sf/ssf2t.jpg",
        desc: "Introduz as barras de Super Combo, air combos e a estreia secreta de Akuma."
      }
    ]
  },
  {
    slotTitle: "SLOT-2 • SAGA STREET FIGHTER ALPHA / ZERO (CPS-2)",
    badge: "CPS-2 • ANIME STYLE",
    games: [
      {
        title: "Street Fighter Alpha: Warriors' Dreams",
        region: "CPS-2 • ALPHA 1",
        core: "fbneo",
        rom: "roms-sf/sfa.zip",
        color: "linear-gradient(135deg, #004e92, #000428)",
        sprite: "capas-sf/sfa.jpg",
        desc: "Visual inspirado em anime, Alpha Counters e Super Combos de 3 níveis."
      },
      {
        title: "Street Fighter Alpha 2",
        region: "CPS-2 • ALPHA 2",
        core: "fbneo",
        rom: "roms-sf/sfa2.zip",
        color: "linear-gradient(135deg, #c31432, #240b36)",
        sprite: "capas-sf/sfa2.jpg",
        desc: "Adiciona o sistema Custom Combo, cenários icônicos e a estreia de Sakura."
      },
      {
        title: "Street Fighter Alpha 3",
        region: "CPS-2 • ALPHA 3",
        core: "fbneo",
        rom: "roms-sf/sfa3b.zip",
        color: "linear-gradient(135deg, #134e5e, #71b280)",
        sprite: "capas-sf/sfa3.jpg",
        desc: "Escolha entre os estilos X-ISM, A-ISM e V-ISM com mais de 30 lutadores."
      }
    ]
  },
  {
    slotTitle: "SLOT-3 • SAGA STREET FIGHTER III (CPS-3)",
    badge: "CPS-3 • PARRY SYSTEM",
    games: [
      {
        title: "Street Fighter III: New Generation",
        region: "CPS-3 • 1997",
        core: "fbneo",
        rom: "roms-sf/sfiiina.zip",
        color: "linear-gradient(135deg, #0f2027, #2c5364)",
        sprite: "capas-sf/sfiii.png",
        desc: "Animações ultrafluidas em CPS-3, sistema de Parry e uma nova geração de lutadores."
      },
      {
        title: "Street Fighter III 2nd Impact: Giant Attack",
        region: "CPS-3 • 1997",
        core: "fbneo",
        rom: "roms-sf/sfiii2n.zip",
        color: "linear-gradient(135deg, #373b44, #4286f4)",
        sprite: "capas-sf/sfiii2.jpg",
        desc: "Traz Hugo, Urien, golpes EX e suporte a tela widescreen opcional."
      },
      {
        title: "Street Fighter III 3rd Strike: Fight for the Future",
        region: "CPS-3 • 1999",
        core: "fbneo",
        rom: "roms-sf/sfiii3nr1.zip",
        color: "linear-gradient(135deg, #8e0e00, #1f1c18)",
        sprite: "capas-sf/sfiii3.png",
        desc: "O auge técnico da série 2D com Chun-Li, Makoto, Remy, Q e trilha sonora hip-hop."
      }
    ]
  }
];

(function initStreetFighter() {
  const container = document.getElementById("slots-container");
  if (!container) return;

  container.innerHTML = sfSlots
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
      const slot = sfSlots[btn.dataset.slot];
      const game = slot.games[btn.dataset.game];
      const screenSection = document.getElementById("emulator-screen");
      const gameBox = document.getElementById("game");
      const titleLabel = document.getElementById("active-game-name");

      const bgMusic = document.getElementById("bg-music");
      if (bgMusic) bgMusic.pause();
      stopEmulatorCompletely();

      titleLabel.textContent = `${game.title.toUpperCase()} [ARCADE]`;

      screenSection.classList.remove("hidden");
      screenSection.classList.add("single-screen");
      screenSection.scrollIntoView({ behavior: "smooth" });
      gameBox.innerHTML = "";

      window.EJS_player = "#game";
      window.EJS_core = game.core || "fbneo";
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