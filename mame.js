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

const mameSlots = [
  {
    slotTitle: "SLOT-1 • BEAT 'EM UP & AÇÃO DE FLIPERAMA",
    badge: "MAME • COOPERATIVO",
    games: [
      {
        title: "Cadillacs and Dinosaurs",
        region: "CPS-1 • 1993",
        core: "fbneo",
        rom: "roms-mame/dino.zip",
        color: "linear-gradient(135deg, #134e5e, #71b280)",
        sprite: "capas-mame/dino.png",
        desc: "Enfrente caçadores e dinossauros em um dos maiores clássicos de pancadaria dos fliperamas."
      },
      {
        title: "Captain Commando",
        region: "CPS-1 • 1991",
        core: "fbneo",
        rom: "roms-mame/captcomm.zip",
        color: "linear-gradient(135deg, #1e3c72, #2a5298)",
        sprite: "capas-mame/captcomm.png",
        desc: "Comande o esquadrão futurista em Metro City contra mutantes e super-vilões."
      },
      {
        title: "Sunset Riders",
        region: "KONAMI • 1991",
        core: "mame2003_plus",
        rom: "roms-mame/ssriders.zip",
        color: "linear-gradient(135deg, #b31217, #e52d27)",
        sprite: "capas-mame/ssriders.png",
        desc: "Ação frenética no Velho Oeste caçando fora-da-lei e desviando de balas."
      },
      {
        title: "The Simpsons",
        region: "KONAMI • 1991",
        core: "mame2003_plus",
        rom: "roms-mame/simpsons.zip",
        color: "linear-gradient(135deg, #f7971e, #ffd200)",
        sprite: "capas-mame/simpsons.png",
        desc: "Controle Homer, Marge, Bart ou Lisa para resgatar a pequena Maggie em Springfield."
      },
      {
        title: "Tekken 3",
        region: "NAMCO • 1997",
        core: "mame2003_plus",
        rom: "roms-mame/tekken3.zip",
        color: "linear-gradient(135deg, #b31217, #1f1c18)",
        sprite: "capas-mame/tekken3.png",
        desc: "Clássico da luta 3D nos fliperamas com Jin Kazama, Eddy Gordo, Hwoarang e King."
      },
      {
        title: "X-Men (1992)",
        region: "KONAMI • BEAT 'EM UP",
        core: "mame2003_plus",
        rom: "roms-mame/xmen.zip",
        color: "linear-gradient(135deg, #f7971e, #1e3c72)",
        sprite: "capas-mame/xmen.png",
        desc: "Clássico arcade de pancadaria com Ciclope, Wolverine, Tempestade, Colossus, Noturno e Cristal."
      },
      {
        title: "Capcom vs. SNK: Millennium Fight 2000 Pro",
        region: "CAPCOM / SNK • 2000",
        core: "psx",
        rom: "roms-mame/capsnk.zip",
        color: "linear-gradient(135deg, #1e3c72, #b31217)",
        sprite: "capas-mame/cvs2000.png",
        desc: "O encontro histórico entre os lutadores de Street Fighter e The King of Fighters com sistema Ratio."
      },
    ]
  },
  /*{
    slotTitle: "SLOT-2 • CLÁSSICOS RETRÔ & SHOOTERS",
    badge: "MAME • ARCADE",
    games: [
      {
        title: "Snow Bros. - Nick & Tom",
        region: "TOAPLAN • 1990",
        core: "mame2003_plus",
        rom: "roms-mame/snowbros.zip",
        color: "linear-gradient(135deg, #004e92, #000428)",
        sprite: "capas-mame/snowbros.png",
        desc: "Transforme inimigos em bolas de neve e limpe cada andar do castelo."
      },
      {
        title: "1942",
        region: "CAPCOM • 1984",
        core: "mame2003_plus",
        rom: "roms-mame/1942.zip",
        color: "linear-gradient(135deg, #373b44, #4286f4)",
        sprite: "capas-mame/1942.png",
        desc: "Clássico jogo de navinha vertical com manobras evasivas de loop aéreo."
      }
    ]
  }*/
];

(function initMame() {
  const container = document.getElementById("slots-container");
  if (!container) return;

  container.innerHTML = mameSlots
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
      const slot = mameSlots[btn.dataset.slot];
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
      window.EJS_core = game.core || "mame2003_plus";
      window.EJS_gameName = game.title;
      window.EJS_gameUrl = game.rom;
      if (game.bios) {
        window.EJS_biosUrl = game.bios;
      } else {
        delete window.EJS_biosUrl;
      }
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