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

const kofSlots = [
  {
    slotTitle: "SLOT-1 • SAGA OROCHI (ARCADE / NEO GEO)",
    badge: "KOF '94 AO '98",
    core: "fbneo",
    games: [
      {
        title: "The King of Fighters '94",
        region: "ARCADE • INÍCIO DO TORNEIO",
        rom: "roms-kof/kof94.zip",
        core: "fbneo",
        color: "linear-gradient(135deg, #232526, #414345)",
        sprite: "capas-kof/kof94.jpg",
        desc: "O primeiro torneio de trios reunindo lutadores de Fatal Fury, Art of Fighting e Ikari."
      },
      {
        title: "The King of Fighters '95",
        region: "ARCADE • RIVALIDADE IORI",
        rom: "roms-kof/kof95.zip",
        color: "linear-gradient(135deg, #4b1248, #f0c27b)",
        sprite: "capas-kof/kof95.jpg",
        desc: "Estreia de Iori Yagami e a possibilidade de montar times editáveis."
      },
      {
        title: "The King of Fighters '96",
        region: "ARCADE • SAGA OROCHI",
        rom: "roms-kof/kof96.zip",
        color: "linear-gradient(135deg, #1e3c72, #2a5298)",
        sprite: "capas-kof/kof96.png",
        desc: "Jogabilidade reformulada com corrida, rolamento e a chegada de Goenitz."
      },
      {
        title: "The King of Fighters '97",
        region: "ARCADE • CLÍMAX OROCHI",
        rom: "roms-kof/kof97.zip",
        color: "linear-gradient(135deg, #8e0e00, #1f1c18)",
        sprite: "capas-kof/kof97.png",
        desc: "O desfecho épico contra Orochi com modos Extra e Advanced."
      },
      {
        title: "The King of Fighters '98",
        region: "ARCADE • DREAM MATCH",
        rom: "roms-kof/kof98.zip",
        color: "linear-gradient(135deg, #0f2027, #2c5364)",
        sprite: "capas-kof/kof98.png",
        desc: "Considerado um dos mais equilibrados da franquia, reunindo todo o elenco clássico."
      }
    ]
  },
  {
    slotTitle: "SLOT-2 • SAGA NESTS & ASH (ARCADE / NEO GEO)",
    badge: "KOF '99 AO 2003",
    core: "fbneo",
    games: [
      {
        title: "The King of Fighters '99",
        region: "ARCADE • CRÔNICAS NESTS",
        rom: "roms-kof/kof99.zip",
        color: "linear-gradient(135deg, #134e5e, #71b280)",
        sprite: "capas-kof/kof99.png",
        desc: "Estreia de K' e do sistema de batalhas 4 contra 4 com Strikers."
      },
      {
        title: "The King of Fighters 2000",
        region: "ARCADE • STRIKER SYSTEM",
        rom: "roms-kof/kof2000.zip",
        color: "linear-gradient(135deg, #2b1055, #7597de)",
        sprite: "capas-kof/kof2000.png",
        desc: "Combos avançados com Active Strikers e dezenas de personagens secretos."
      },
      {
        title: "The King of Fighters 2001",
        region: "ARCADE • FIM DA NESTS",
        rom: "roms-kof/kof2001.zip",
        color: "linear-gradient(135deg, #3a1c71, #d76d77)",
        sprite: "capas-kof/kof2001.png",
        desc: "Sistema tático livre de 1 a 4 lutadores ativos contra Igniz."
      },
      {
        title: "The King of Fighters 2002",
        region: "ARCADE • CHALLENGE TO ULTIMATE BATTLE",
        rom: "roms-kof/kof2002.zip",
        color: "linear-gradient(135deg, #c31432, #240b36)",
        sprite: "capas-kof/kof2002.png",
        desc: "Retorno ao formato clássico 3x3 com cancelamentos rápidos e Max Mode."
      },
      {
        title: "The King of Fighters 2003",
        region: "ARCADE • CONTOS DE ASH",
        rom: "roms-kof/kof2003.zip",
        color: "linear-gradient(135deg, #1d4350, #a43931)",
        sprite: "capas-kof/kof2003.png",
        desc: "Estreia de Ash Crimson com troca de lutadores em tempo real (Multi-Shift)."
      }
    ]
  }
];

(function initKof() {
  const container = document.getElementById("slots-container");
  if (!container) return;

  container.innerHTML = kofSlots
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
      const slot = kofSlots[btn.dataset.slot];
      const game = slot.games[btn.dataset.game];
      const screenSection = document.getElementById("emulator-screen");
      const gameBox = document.getElementById("game");
      const titleLabel = document.getElementById("active-game-name");

      const bgMusic = document.getElementById("bg-music");
      if (bgMusic) bgMusic.pause();
      stopEmulatorCompletely();

      titleLabel.textContent = `${game.title.toUpperCase()} [ARCADE 2P]`;

      screenSection.classList.remove("hidden");
      screenSection.classList.add("single-screen");
      screenSection.scrollIntoView({ behavior: "smooth" });
      gameBox.innerHTML = '<div id="game"></div>';

      window.EJS_player = "#game";
      window.EJS_core = "fbneo";
      window.EJS_gameName = game.title;
      window.EJS_gameUrl = game.rom;
      window.EJS_pathtodata = "https://cdn.emulatorjs.org/stable/data/";
      window.EJS_startOnLoaded = true;

      // Configuração pré-definida para 2 jogadores simultâneos no mesmo teclado + suporte a controles
      // KeyCodes: W=87, S=83, A=65, D=68 | J=74(A), K=75(B), U=85(C), I=73(D) | 1=49(Start), 5=53(Coin)
      /*// Setas: Cima=38, Baixo=40, Esq=37, Dir=39 | Z=90(A), X=88(B), C=67(C), V=86(D) | 2=50(Start), 6=54(Coin)
      window.EJS_defaultControls = {
        0: {
          0: { value: "75", value2: "BUTTON_2" }, // B (Chute Fraco)
          1: { value: "73", value2: "BUTTON_4" }, // D (Chute Forte)
          2: { value: "53", value2: "SELECT" },   // Ficha P1 (Tecla 5)
          3: { value: "49", value2: "START" },    // Start P1 (Tecla 1)
          4: { value: "87", value2: "DPAD_UP" },
          5: { value: "83", value2: "DPAD_DOWN" },
          6: { value: "65", value2: "DPAD_LEFT" },
          7: { value: "68", value2: "DPAD_RIGHT" },
          8: { value: "74", value2: "BUTTON_1" }, // A (Soco Fraco)
          9: { value: "85", value2: "BUTTON_3" }  // C (Soco Forte)
        },
        1: {
          0: { value: "88", value2: "BUTTON_2" }, // B (Tecla X)
          1: { value: "86", value2: "BUTTON_4" }, // D (Tecla V)
          2: { value: "54", value2: "SELECT" },   // Ficha P2 (Tecla 6)
          3: { value: "50", value2: "START" },    // Start P2 (Tecla 2)
          4: { value: "38", value2: "DPAD_UP" },
          5: { value: "40", value2: "DPAD_DOWN" },
          6: { value: "37", value2: "DPAD_LEFT" },
          7: { value: "39", value2: "DPAD_RIGHT" },
          8: { value: "90", value2: "BUTTON_1" }, // A (Tecla Z)
          9: { value: "67", value2: "BUTTON_3" }  // C (Tecla C)
        }
      };
*/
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