// Intercepta e rastreia todos os AudioContexts criados pelo emulador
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

// Encerra todo áudio e instância ativa do EmulatorJS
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
  } catch (e) {
    // Ignora erros internos caso o núcleo ainda esteja carregando
  }

  // Fecha todos os canais de som da Web Audio API
  while (activeAudioContexts.length > 0) {
    const ctx = activeAudioContexts.pop();
    if (ctx && ctx.state !== "closed") {
      ctx.close().catch(() => {});
    }
  }

// Pausa qualquer tag <audio> residual do emulador (ignorando a música de fundo)
  document.querySelectorAll("audio").forEach((audioEl) => {
    if (audioEl.id === "bgm-audio") return;
    audioEl.pause();
    audioEl.src = "";
  });

  window.EJS_emulator = null;
}

// Catálogo de jogos GBA
const pokemonGames = [
  {
    title: "Pokémon FireRed",
    version: "GBA • KANTO",
    rom: "roms/firered.gba",
    color: "linear-gradient(135deg, #ff512f, #dd2476)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/6.png",
    desc: "Remake clássico de Kanto com Charizard na capa."
  },
  {
    title: "Pokémon LeafGreen",
    version: "GBA • KANTO",
    rom: "roms/leafgreen.gba",
    color: "linear-gradient(135deg, #11998e, #38ef7d)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/3.png",
    desc: "Aventura em Kanto com Pokémon exclusivos da versão."
  },
  {
    title: "Pokémon Emerald",
    version: "GBA • HOENN",
    rom: "roms/emerald.gba",
    color: "linear-gradient(135deg, #00b09b, #96c93d)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/384.png",
    desc: "Edição definitiva de Hoenn com Battle Frontier e Rayquaza."
  },
  {
    title: "Pokémon Ruby",
    version: "GBA • HOENN",
    rom: "roms/ruby.gba",
    color: "linear-gradient(135deg, #cb2d3e, #ef473a)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/383.png",
    desc: "Enfrente a Equipe Magma e desperte o lendário Groudon."
  },
  {
    title: "Pokémon Sapphire",
    version: "GBA • HOENN",
    rom: "roms/sapphire.gba",
    color: "linear-gradient(135deg, #1e3c72, #2a5298)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/382.png",
    desc: "Enfrente a Equipe Aqua e desperte o lendário Kyogre."
  },
  {
    title: "Mystery Dungeon: Red",
    version: "GBA • SPIN-OFF",
    rom: "roms/mystery-dungeon.gba",
    color: "linear-gradient(135deg, #f7971e, #ffd200)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/25.png",
    desc: "Acorde transformado em um Pokémon e explore masmorras."
  },
  {
    title: "Pokémon Ultra Violet",
    version: "ROM HACK • KANTO",
    rom: "roms/ultraviolet.gba",
    color: "linear-gradient(135deg, #6a11cb, #2575fc)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/150.png",
    desc: "Hack de FireRed onde é possível capturar todos os Pokémon sem trocas."
  },
  {
    title: "Pokémon Jupiter",
    version: "ROM HACK • HOENN",
    rom: "roms/jupiter.gba",
    color: "linear-gradient(135deg, #b24592, #f15f79)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/386.png",
    desc: "Hack modificada de Ruby com nova história, mapas e Pokémon alterados."
  },
  {
    title: "Adventure Red Chapter",
    version: "ROM HACK • MANGÁ",
    rom: "roms/red-chapter.gba",
    color: "linear-gradient(135deg, #c31432, #240b36)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/25.png",
    desc: "Baseado fielmente na história do mangá Pokémon Adventures."
  },
  {
    title: "Emerald Rogue EX",
    version: "ROM HACK • ROGUELIKE",
    rom: "roms/emerald-rogue.gba",
    color: "linear-gradient(135deg, #134e5e, #71b280)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/254.png",
    desc: "Modo Roguelike com rotas aleatórias, permadeath e gerações até Paldea."
  },
  {
    title: "Pokémon Fuligin",
    version: "ROM HACK • ROCKET",
    rom: "roms/fuligin.gba",
    color: "linear-gradient(135deg, #232526, #414345)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/52.png",
    desc: "Jogue como um membro da Equipe Rocket em uma nova região."
  },
 {
    title: "Pokémon Gaia",
    version: "ROM HACK • ORBTUS",
    rom: "roms/gaia.gba",
    color: "linear-gradient(135deg, #d38312, #a83279)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/486.png", // Regigigas
    desc: "Região de Orbtus com Mega Evolução, golpes modernos e história própria."
  },
  {
    title: "Mega Light Platinum",
    version: "ROM HACK • ZHURY",
    rom: "roms/mega-light-platinum.gba",
    color: "linear-gradient(135deg, #3a7bd5, #00d2ff)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/493.png", // Arceus
    desc: "Duas regiões completas, ginásios extras e Mega Evoluções."
  },
  {
    title: "Pokémon Radical Red 4.1",
    version: "ROM HACK • DIFICULDADE",
    rom: "roms/radical-red.gba",
    color: "linear-gradient(135deg, #8e0e00, #1f1c18)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/6.png",
    desc: "FireRed competitivo com todos os Pokémon até a 9ª geração e chefes difíceis."
  },
  {
    title: "Pokémon Resolute",
    version: "ROM HACK • SYLON",
    rom: "roms/resolute.gba",
    color: "linear-gradient(135deg, #1d976c, #93f9b9)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10059.png", // Mega Lucario
    desc: "Sequência de Victory Fire com 3 regiões e Mega Evolução."
  },
  {
    title: "Too Many Types 2",
    version: "ROM HACK • CAOS",
    rom: "roms/too-many-types-2.gba",
    color: "linear-gradient(135deg, #fc466b, #3f5efb)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-iii/emerald/133.png",
    desc: "Hack caótica com dezenas de novos tipos bizarros adicionados ao jogo."
  },
  {
    title: "Pokémon Unbound",
    version: "ROM HACK • BORRIUS",
    rom: "roms/unbound.gba",
    color: "linear-gradient(135deg, #4b1248, #f0c27b)",
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10086.png", // Hoopa Unbound (use 720.png para a forma normal)
    desc: "Uma das hacks mais completas de GBA, com missões, puzzles e motor próprio."
  },
];

const gamesGrid = document.getElementById("games-grid");
const emulatorScreen = document.getElementById("emulator-screen");
const activeGameName = document.getElementById("active-game-name");
const ejectBtn = document.getElementById("eject-btn");
const localRomInput = document.getElementById("local-rom-input");

// Renderiza os cartuchos na tela
function renderLibrary() {
  gamesGrid.innerHTML = "";
  pokemonGames.forEach((game) => {
    const card = document.createElement("article");
    card.className = "cartridge-card";
    card.innerHTML = `
      <div class="cartridge-label" style="background: ${game.color};">
        <img src="${game.sprite}" alt="${game.title}">
        <span class="version-tag">${game.version}</span>
      </div>
      <h3 class="game-title">${game.title}</h3>
      <p class="game-info">${game.desc}</p>
      <button class="pixel-btn btn-play">▶ JOGAR AGORA</button>
    `;

    card.querySelector(".btn-play").addEventListener("click", () => {
      launchGame(game.title, game.rom);
    });

    gamesGrid.appendChild(card);
  });
}

// Inicia o EmulatorJS com a ROM escolhida
function launchGame(title, romUrl) {
    isGameRunning = true;
    bgmAudio.pause(); // Para o MP3 imediatamente
  stopEmulatorCompletely();

  emulatorScreen.classList.remove("hidden");
  activeGameName.textContent = `JOGANDO: ${title.toUpperCase()}`;
  emulatorScreen.scrollIntoView({ behavior: "smooth" });

  const screenBox = document.querySelector(".screen-box");
  screenBox.innerHTML = '<div id="game"></div>';

  const oldScript = document.getElementById("ejs-loader");
  if (oldScript) oldScript.remove();

  window.EJS_player = "#game";
  window.EJS_core = "gba";
  window.EJS_gameName = title;
  window.EJS_gameUrl = romUrl;
  window.EJS_pathtodata = "https://cdn.emulatorjs.org/stable/data/";
  window.EJS_startOnLoaded = true;
  window.EJS_color = "#dc0a2d";

  const script = document.createElement("script");
  script.id = "ejs-loader";
  script.src = "https://cdn.emulatorjs.org/stable/data/loader.js";
  document.body.appendChild(script);
}

// Fechar / Ejetar o jogo atual e cortar o áudio
ejectBtn.addEventListener("click", () => {
  stopEmulatorCompletely();
  emulatorScreen.classList.add("hidden");
  document.querySelector(".screen-box").innerHTML = '<div id="game"></div>';
  const oldScript = document.getElementById("ejs-loader");
  if (oldScript) oldScript.remove();

  isGameRunning = false;
  tryPlayBgm(); // Volta a tocar o MP3 ao ejetar (se não estiver mutado)
});

// Permitir jogar ROMs locais do computador do usuário
localRomInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;
  const blobUrl = URL.createObjectURL(file);
  const cleanName = file.name.replace(/\.(gba|zip)$/i, "");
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