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

const tagForceSlots = [
  {
    slotTitle: "SLOT-1 • ACADEMIA DE DUELOS (SAGA GX)",
    badge: "TAG FORCE 1 AO 3",
    core: "psp",
    games: [
      {
        title: "Yu-Gi-Oh! GX Tag Force",
        region: "PSP • GX 1",
        rom: "https://huggingface.co/datasets/ChikuVI/pokekeke-roms/resolve/main/Yu-Gi-Oh!GX-Tag%20Force.iso",
        color: "linear-gradient(135deg, #b31217, #e52d27)",
        sprite: "capas-tagforce/yu1.jpg",
        desc: "Entre na Academia de Duelos e faça dupla com Jaden, Chazz, Alexis ou Zane no torneio Tag."
      },
      {
        title: "Yu-Gi-Oh! GX Tag Force 2",
        region: "PSP • GX 2",
        rom: "https://huggingface.co/datasets/ChikuVI/pokekeke-roms/resolve/main/Yu-Gi-Oh!%20GX-TagForce2.iso",
        color: "linear-gradient(135deg, #1e3c72, #2a5298)",
        sprite: "capas-tagforce/yu2.jpg",
        desc: "Novos duelistas transferidos, cartas Elemental HERO e duelos em equipe expandidos."
      },
      {
        title: "Yu-Gi-Oh! GX Tag Force 3",
        region: "PSP • GX 3",
        rom: "https://huggingface.co/datasets/ChikuVI/pokekeke-roms/resolve/main/Yu-Gi-Oh!GX-TagForce3.iso",
        color: "linear-gradient(135deg, #2b1055, #7597de)",
        sprite: "capas-tagforce/yu3.jpg",
        desc: "O desfecho da era GX com mais de 3.500 cartas, incluindo os primeiros monstros Synchro."
      }
    ]
  },
  {
    slotTitle: "SLOT-2 • NEW DOMINO CITY & MULTI-UNIVERSO (5D'S & ARC-V)",
    badge: "TAG FORCE 4 AO SPECIAL",
    core: "psp",
    games: [
      {
        title: "Yu-Gi-Oh! 5D's Tag Force 4",
        region: "PSP • 5D'S 1",
        rom: "https://huggingface.co/datasets/ChikuVI/pokekeke-roms/resolve/main/Yu-Gi-Oh!5D's-TagForce4.iso",
        color: "linear-gradient(135deg, #0f2027, #2c5364)",
        sprite: "capas-tagforce/yu4.jpg",
        desc: "Duelos contra os Dark Signers ao lado de Yusei Fudo, Jack Atlas e Akiza."
      },
      {
        title: "Yu-Gi-Oh! 5D's Tag Force 5",
        region: "PSP • 5D'S 2",
        rom: "https://huggingface.co/datasets/ChikuVI/pokekeke-roms/resolve/main/Yu-Gi-Oh!5D's-TagForce%205.iso",
        color: "linear-gradient(135deg, #8e0e00, #1f1c18)",
        sprite: "capas-tagforce/yu5.jpg",
        desc: "Enfrente a equipe Iliaster no torneio WRGP com mais de 4.700 cartas."
      },
      {
        title: "Yu-Gi-Oh! 5D's Tag Force 6",
        region: "PSP • 5D'S 3",
        rom: "https://huggingface.co/datasets/ChikuVI/pokekeke-roms/resolve/main/Yu-Gi-Oh!5D'sTagForce%206.iso",
        color: "linear-gradient(135deg, #134e5e, #71b280)",
        sprite: "capas-tagforce/yu6.jpg",
        desc: "O capítulo final de 5D's com mais de 5.300 cartas e suporte aos primeiros Xyz."
      },
      {
        title: "Yu-Gi-Oh! ARC-V Tag Force Special",
        region: "PSP • ESPECIAL",
        rom: "https://huggingface.co/datasets/ChikuVI/pokekeke-roms/resolve/main/Yu-Gi-Oh%20ARC-V-TagForceSPECIAL.iso",
        color: "linear-gradient(135deg, #c31432, #240b36)",
        sprite: "capas-tagforce/yus.jpg",
        desc: "Reúne protagonistas de DM, GX, 5D's, ZEXAL e ARC-V com mais de 7.000 cartas e invocação Pendulum."
      }
    ]
  }
];

(function initTagForce() {
  const container = document.getElementById("slots-container");
  if (!container) return;

  container.innerHTML = tagForceSlots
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
      const slot = tagForceSlots[btn.dataset.slot];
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
      /*gameBox.innerHTML = '<div id="game"></div>';*/
      gameBox.innerHTML = "";

      window.EJS_player = "#game";
      window.EJS_core = "psp";
      window.EJS_gameName = game.title;
      window.EJS_gameUrl = game.rom;
      window.EJS_pathtodata = "https://cdn.emulatorjs.org/stable/data/";
      window.EJS_startOnLoaded = true;
      window.EJS_threads = true;

      // Perfil otimizado para PSP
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