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

const metalSlugSlots = [
  {
    slotTitle: "SLOT-1 • SÉRIE CLÁSSICA (ARCADE / NEO GEO)",
    badge: "METAL SLUG 1 AO 5",
    core: "fbneo",
    controls: "CONTROLE USB/BT SUPORTADO | TECLADO: Setas + Z (Atirar) + X (Pular) + A (Granada) + Shift (Ficha) + Enter (Start)",
    games: [
      {
        title: "Metal Slug",
        region: "NEO GEO • CAPÍTULO 1",
        core: "fbneo",
        rom: "roms-franquias/mslug.zip",
        color: "linear-gradient(135deg, #3e5151, #decba4)",
        sprite: "capas-metalslug/m1.jpg",
        desc: "Marco Rossi e Tarma Roving enfrentam o exército rebelde do General Morden."
      },
      {
        title: "Metal Slug 2",
        region: "NEO GEO • CAPÍTULO 2",
        core: "fbneo",
        rom: "roms-franquias/mslug2.zip",
        color: "linear-gradient(135deg, #b79891, #94716b)",
        sprite: "capas-metalslug/m2.jpg",
        desc: "Eri e Fio se juntam ao esquadrão em missões pelo deserto, trem e pirâmides."
      },
      {
        title: "Metal Slug 3",
        region: "NEO GEO • CAPÍTULO 3",
        core: "fbneo",
        rom: "roms-franquias/mslug3.zip",
        color: "linear-gradient(135deg, #134e5e, #71b280)",
        sprite: "capas-metalslug/m3.jpg",
        desc: "Rotas alternativas, novos veículos e uma invasão alienígena épica."
      },
      {
        title: "Metal Slug 4",
        region: "NEO GEO • CAPÍTULO 4",
        core: "fbneo",
        rom: "roms-franquias/mslug4.zip",
        color: "linear-gradient(135deg, #2c3e50, #4ca1af)",
        sprite: "capas-metalslug/m4.png",
        desc: "Combata o sindicato cibernético Amadeus com Trevor e Nadia no time."
      },
      {
        title: "Metal Slug 5",
        region: "NEO GEO • CAPÍTULO 5",
        core: "fbneo",
        rom: "roms-franquias/mslug5.zip",
        color: "linear-gradient(135deg, #4b1248, #f0c27b)",
        sprite: "capas-metalslug/m5.jpg",
        desc: "Recupere o disco secreto da organização Ptolemaic com o novo movimento de deslize."
      },
      {
        title: "Metal Slug 6",
        region: "NEO GEO • CAPÍTULO 6",
        core: "fbneo",
        rom: "roms-franquias/mslug6.zip",
        color: "linear-gradient(135deg, #b0399a, #f0c27b)",
        sprite: "capas-metalslug/m6.png",
        desc: "Organização Ptolemaic."
      }
    ]
  },
  {
    slotTitle: "SLOT-2 • EDIÇÕES ESPECIAIS & PORTÁTEIS (PS1, NDS & PSP)",
    badge: "X • 7 • XX",
    core: "psx",
    controls: "CONTROLE USB/BT SUPORTADO | TECLADO: Setas + Z/X/A/S + Enter (Start)",
    games: [
      {
        title: "Metal Slug X",
        region: "PS1 • VERSÃO EXPANDIDA",
        core: "psx",
        rom: "COLE_AQUI_O_LINK_DO_HUGGINGFACE_MSX",
        color: "linear-gradient(135deg, #1e3c72, #2a5298)",
        sprite: "capas-metalslug/msx.png",
        desc: "Remake turbinado de Metal Slug 2 com novas armas, chefes e modo Combat School."
      },
      {
        title: "Metal Slug 7",
        region: "NDS • CAPÍTULO 7",
        core: "nds",
        rom: "roms-franquias/mslug7.nds",
        color: "linear-gradient(135deg, #005c97, #363795)",
        sprite: "capas-metalslug/m7.jpg",
        desc: "Aventura exclusiva de Nintendo DS com 7 fases inéditas e radar na tela inferior."
      },
      {
        title: "Metal Slug XX",
        region: "PSP • EDIÇÃO DEFINITIVA",
        core: "psp",
        rom: "COLE_AQUI_O_LINK_DO_HUGGINGFACE_MSXX",
        color: "linear-gradient(135deg, #8e0e00, #1f1c18)",
        sprite: "capas-metalslug/msxx.png",
        desc: "Versão aprimorada com Leona Heidern jogável e mais de 70 desafios."
      }
    ]
  }
];

(function initMetalSlug() {
  const container = document.getElementById("slots-container");
  if (!container) return;

  container.innerHTML = metalSlugSlots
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
      const slot = metalSlugSlots[btn.dataset.slot];
      const game = slot.games[btn.dataset.game];
      const activeCore = game.core || slot.core;
      const screenSection = document.getElementById("emulator-screen");
      const gameBox = document.getElementById("game");
      const titleLabel = document.getElementById("active-game-name");
      const controlsHint = document.getElementById("controls-hint");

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
      window.EJS_biosUrl = activeCore === "fbneo" ? "roms-franquias/neogeo.zip" : "";
      window.EJS_gameName = game.title;
      window.EJS_gameUrl = game.rom;
      window.EJS_pathtodata = "https://cdn.emulatorjs.org/stable/data/";
      window.EJS_startOnLoaded = true;
      window.EJS_defaultOptions
      /**/ 
      window.EJS_player = "#game";
      window.EJS_core = activeCore;
      window.EJS_gameName = game.title;
      window.EJS_gameUrl = game.rom;
      window.EJS_pathtodata = "https://cdn.emulatorjs.org/stable/data/";
      window.EJS_startOnLoaded = true;

      // Overclock do Neo Geo (elimina o lag de muitos tiros no Metal Slug 2 e 3)
      if (activeCore === "fbneo") {
        window.EJS_defaultOptions = {
          "fbneo-cpu-speed-adjust": "150%",
          "fbneo-frameskip": "0"
        };
      } else {
        window.EJS_defaultOptions = {};
      }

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