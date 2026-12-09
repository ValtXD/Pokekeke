// Intercepta e rastreia AudioContexts do emulador para corte limpo de som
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
    if (audioEl.id === "bgm-audio") return;
    audioEl.pause();
    audioEl.src = "";
  });

  window.EJS_emulator = null;
}

// Catálogo com os 5 jogos de Nintendo DS
const ndsGames = [
  {
    title: "Pokémon Platinum",
    region: "NDS • SINNOH",
    rom: "roms-nds/platinum.zip",
    color: "linear-gradient(135deg, #434343, #1c1c1c)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10007.png", // Giratina Origin
    desc: "Explore o Mundo Distorcido e enfrente Giratina na edição definitiva de Sinnoh."
  },
  {
    title: "Pokémon HeartGold",
    region: "NDS • JOHTO",
    rom: "roms-nds/heartgold.zip",
    color: "linear-gradient(135deg, #d4af37, #b83227)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/250.png", // Ho-Oh
    desc: "Remake clássico de Johto e Kanto com seu Pokémon te seguindo fora da Pokébola."
  },
  {
    title: "Pokémon SoulSilver",
    region: "NDS • JOHTO",
    rom: "roms-nds/soulsilver.zip",
    color: "linear-gradient(135deg, #8e9eab, #2c3e50)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/249.png", // Lugia
    desc: "Aventura pelas regiões de Johto e Kanto com o lendário guardião dos mares Lugia."
  },
  {
    title: "Pokémon White",
    region: "NDS • UNOVA",
    rom: "https://huggingface.co/datasets/ChikuVI/pokekeke-roms/resolve/main/white.zip",
    color: "linear-gradient(135deg, #232526, #414345)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/644.png", // Zekrom
    desc: "Descubra Unova, enfrente a Equipe Plasma e desperte o lendário Zekrom."
  },
  {
    title: "Pokémon White 2",
    region: "NDS • UNOVA",
    rom: "roms-nds/white2.zip",
    color: "linear-gradient(135deg, #1e3c72, #83a4d4)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10023.png", // White Kyurem
    desc: "Sequência direta 2 anos depois, com novos ginásios e o poderoso White Kyurem."
  },
  {
    title: "Pokémon Black 2",
    region: "NDS • UNOVA",
    rom: "https://huggingface.co/datasets/ChikuVI/pokekeke-roms/resolve/main/black2.zip",
    color: "linear-gradient(135deg, #141e30, #243b55)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10022.png", // Black Kyurem
    desc: "Sequência direta 2 anos depois em Unova, com o lendário Black Kyurem na capa."
  },
  {
    title: "Pokémon Diamond",
    region: "NDS • SINNOH",
    rom: "roms-nds/diamond.zip",
    color: "linear-gradient(135deg, #1a2980, #26d0ce)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/483.png", // Dialga
    desc: "Explore a região de Sinnoh e enfrente o lendário guardião do tempo, Dialga."
  },
  {
    title: "Pokémon Pearl",
    region: "NDS • SINNOH",
    rom: "roms-nds/pearl.zip",
    color: "linear-gradient(135deg, #834d9b, #d04ed6)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/484.png", // Palkia
    desc: "Aventura em Sinnoh para impedir a Equipe Galáctica e encontrar Palkia."
  },
];

// Catálogo de jogos variados de Nintendo DS
const varietyDsGames = [
  {
    title: "New Super Mario Bros.",
    region: "NDS • PLATAFORMA",
    rom: "roms-var-nds/new-super-mario.zip",
    color: "linear-gradient(135deg, #e52d27, #b31217)",
    sprite: "img/mario.png",
    desc: "Aventura clássica 2D do Mario com power-ups inéditos e 8 mundos."
  },
  {
    title: "Mario Kart DS",
    region: "NDS • CORRIDA",
    rom: "roms-var-nds/mario-kart-ds.zip",
    color: "linear-gradient(135deg, #0072ff, #00c6ff)",
    sprite: "img/mariok.png",
    desc: "Corridas frenéticas com pistas clássicas, missões e batalhas de balões."
  },
  {
    title: "Zelda: Phantom Hourglass",
    region: "NDS • AVENTURA",
    rom: "roms-var-nds/zelda-phantom.zip",
    color: "linear-gradient(135deg, #11998e, #38ef7d)",
    sprite: "img/zelda1.png",
    desc: "Navegue pelos mares com Link usando comandos na tela de toque."
  },
  {
    title: "Chrono Trigger DS",
    region: "NDS • RPG",
    rom: "roms-var-nds/chrono-trigger.zip",
    color: "linear-gradient(135deg, #4b1248, #f0c27b)",
    sprite: "img/chrono.png",
    desc: "Um dos maiores RPGs de viagem no tempo com masmorras extras no DS."
  }
];

const gamesGrid = document.getElementById("games-grid");
const varietyGamesGrid = document.getElementById("variety-games-grid");
const emulatorScreen = document.getElementById("emulator-screen");
const activeGameName = document.getElementById("active-game-name");
const ejectBtn = document.getElementById("eject-btn");
const localRomInput = document.getElementById("local-rom-input");

function renderGameCards(gamesList, targetGrid) {
  if (!targetGrid) return;
  targetGrid.innerHTML = "";

  gamesList.forEach((game) => {
    const card = document.createElement("article");
    card.className = "ds-card";

    const visualContent = game.sprite
      ? `<img src="${game.sprite}" alt="${game.title}">`
      : `<span class="ds-sticker-icon">${game.icon && game.icon !== "i" ? game.icon : "🎮"}</span>`;

    card.innerHTML = `
      <div class="ds-sticker" style="background: ${game.color};">
        <div class="ds-sticker-header">
          <span>NINTENDO DS</span>
          <span>${game.region}</span>
        </div>
        ${visualContent}
      </div>
      <h3 class="game-title">${game.title}</h3>
      <p class="game-info">${game.desc}</p>
      <button class="pixel-btn btn-play">▶ INICIAR DS</button>
    `;

    card.querySelector(".btn-play").addEventListener("click", () => {
      launchGame(game.title, game.rom);
    });

    targetGrid.appendChild(card);
  });
}

function renderLibrary() {
  renderGameCards(ndsGames, gamesGrid);
  renderGameCards(varietyDsGames, varietyGamesGrid);
}

function launchGame(title, romUrl) {
  isGameRunning = true;
  if (bgmAudio) bgmAudio.pause();

  stopEmulatorCompletely();

  emulatorScreen.classList.remove("hidden");
  activeGameName.textContent = `NDS ATIVO: ${title.toUpperCase()}`;
  emulatorScreen.scrollIntoView({ behavior: "smooth" });

  const screenBox = document.querySelector(".screen-box");
  screenBox.innerHTML = '<div id="game"></div>';

  const oldScript = document.getElementById("ejs-loader");
  if (oldScript) oldScript.remove();

  window.EJS_player = "#game";
  window.EJS_core = "nds";
  window.EJS_gameName = title;
  window.EJS_gameUrl = romUrl;
  window.EJS_pathtodata = "https://cdn.emulatorjs.org/stable/data/";
  window.EJS_startOnLoaded = true;
  window.EJS_color = "#00e5ff";

  const script = document.createElement("script");
  script.id = "ejs-loader";
  script.src = "https://cdn.emulatorjs.org/stable/data/loader.js";
  document.body.appendChild(script);
}

ejectBtn.addEventListener("click", () => {
  stopEmulatorCompletely();
  emulatorScreen.classList.add("hidden");
  document.querySelector(".screen-box").innerHTML = '<div id="game"></div>';
  const oldScript = document.getElementById("ejs-loader");
  if (oldScript) oldScript.remove();

  isGameRunning = false;
  tryPlayBgm();
});

localRomInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;
  const blobUrl = URL.createObjectURL(file);
  const cleanName = file.name.replace(/\.(nds|zip)$/i, "");
  launchGame(cleanName, blobUrl);
});

renderLibrary();

// --- CONTROLE DA MÚSICA DE FUNDO (MP3) ---
const bgmAudio = document.getElementById("bgm-audio");
const bgmToggleBtn = document.getElementById("bgm-toggle-btn");
const bgmVolume = document.getElementById("bgm-volume");

let isBgmMutedByUser = false;
let isGameRunning = false;

bgmAudio.volume = parseFloat(bgmVolume.value);

function tryPlayBgm() {
  if (!isBgmMutedByUser && !isGameRunning && bgmAudio.paused) {
    bgmAudio.play().catch(() => {});
  }
}

document.addEventListener("click", tryPlayBgm, { once: true });

bgmToggleBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  isBgmMutedByUser = !isBgmMutedByUser;

  if (isBgmMutedByUser) {
    bgmAudio.pause();
    bgmToggleBtn.textContent = "🔇 MÚSICA: OFF";
    bgmToggleBtn.classList.add("muted");
  } else {
    bgmToggleBtn.textContent = "🔊 MÚSICA: ON";
    bgmToggleBtn.classList.remove("muted");
    if (!isGameRunning) bgmAudio.play().catch(() => {});
  }
});

bgmVolume.addEventListener("input", () => {
  bgmAudio.volume = parseFloat(bgmVolume.value);
  if (bgmAudio.volume === 0) {
    bgmToggleBtn.textContent = "🔇 MÚSICA: OFF";
    bgmToggleBtn.classList.add("muted");
  } else if (!isBgmMutedByUser) {
    bgmToggleBtn.textContent = "🔊 MÚSICA: ON";
    bgmToggleBtn.classList.remove("muted");
  }
});