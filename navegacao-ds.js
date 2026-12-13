(function initNavigation() {
  const routes = [
    { label: "POKÉMON GBA", file: "index.html" },
    { label: "POKÉMON NDS", file: "nds.html" },
    {
      label: "PLATAFORMA ▼",
      dropdown: [
        { label: "CLÁSSICOS / OUTROS", file: "plataforma.html" },
        { label: "NINTENDO 64", file: "n64.html" },
        { label: "PLAYSTATION PORTABLE", file: "psp.html" },
        { label: "ARCADE (MAME)", file: "mame.html" }
      ]
    },
    {
      label: "FRANQUIAS ▼",
      dropdown: [
        { label: "FINAL FANTASY", file: "franquias.html" },
        { label: "METAL SLUG", file: "metal-slug.html" },
        { label: "THE KING OF FIGHTERS", file: "kof.html" },
        { label: "YU-GI-OH! TAG FORCE", file: "tag-force.html" },
        { label: "STREET FIGHTER (ARCADE)", file: "street-fighter.html" },
      ]
    }
  ];

  const currentPath = window.location.pathname.split("/").pop() || "index.html";

  // Cria o cabeçalho no topo do <body>
  const header = document.createElement("header");
  header.className = "pk-topbar";

  const tabsHtml = routes
    .map((r) => {
      if (r.dropdown) {
        const isAnySubActive = r.dropdown.some((sub) => sub.file === currentPath);
        const subItemsHtml = r.dropdown
          .map((sub) => {
            const isSubCurrent = sub.file === currentPath ? "current" : "";
            return `<a href="${sub.file}" class="pk-dropdown-item ${isSubCurrent}" data-target="${sub.file}">${sub.label}</a>`;
          })
          .join("");

        return `
          <div class="pk-dropdown">
            <button type="button" class="pk-tab ${isAnySubActive ? "active" : ""}" id="pk-franchises-btn">
              ${r.label}
            </button>
            <div class="pk-dropdown-menu">
              ${subItemsHtml}
            </div>
          </div>
        `;
      }

      const isActive = currentPath === r.file ? "active" : "";
      return `<a href="${r.file}" class="pk-tab ${isActive}" data-target="${r.file}">${r.label}</a>`;
    })
    .join("");

  header.innerHTML = `
    <div class="pk-status-group">
      <div class="pk-badge" title="Total de visitas no Pokekeke">
        👁️ <span id="pk-visitor-count">...</span>
      </div>
      <button type="button" id="pk-music-toggle" class="pk-btn-util">
        MÚSICA: ON
      </button>
      <button type="button" id="pk-feedback-open" class="pk-btn-util pk-btn-feedback">
        FEEDBACK
      </button>
    </div>

    <nav class="pk-nav-tabs" aria-label="Navegação de Consoles">
      ${tabsHtml}
    </nav>
  `;

  document.body.insertBefore(header, document.body.firstChild);

  // Abre/fecha qualquer dropdown com clique (útil no celular) e fecha os demais
  const allDropdowns = document.querySelectorAll(".pk-dropdown");
  allDropdowns.forEach((dropdown) => {
    const btn = dropdown.querySelector(".pk-tab");
    if (!btn) return;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      allDropdowns.forEach((other) => {
        if (other !== dropdown) other.classList.remove("open");
      });
      dropdown.classList.toggle("open");
    });
  });

  document.addEventListener("click", () => {
    allDropdowns.forEach((d) => d.classList.remove("open"));
  });

  // Abre/fecha o dropdown com clique (útil no celular)
  /*const dropdownWrapper = document.querySelector(".pk-dropdown");
  const franchisesBtn = document.getElementById("pk-franchises-btn");
  if (dropdownWrapper && franchisesBtn) {
    franchisesBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdownWrapper.classList.toggle("open");
    });
    document.addEventListener("click", () => dropdownWrapper.classList.remove("open"));
  }*/

  // --- MODAL DE FEEDBACK (FORMSUBMIT) ---
  const modal = document.createElement("div");
  modal.className = "pk-feedback-overlay";
  modal.id = "pk-feedback-modal";
  modal.innerHTML = `
    <div class="pk-feedback-box">
      <div class="pk-feedback-header">
        <span>ENVIAR FEEDBACK</span>
        <button type="button" class="pk-feedback-close" id="pk-feedback-close">X</button>
      </div>
      <form class="pk-feedback-form" action="https://formsubmit.co/chikuwise406@gmail.com" method="POST">
        <input type="hidden" name="_subject" value="Novo Feedback - Pokekeke!">
        <input type="hidden" name="_captcha" value="false">
        <input type="hidden" name="_template" value="table">
        <input type="hidden" name="Pagina" value="${currentPath}">

        <input type="text" name="Nome" placeholder="Seu nome ou apelido" required>
        <select name="Tipo">
          <option value="Pedido de Jogo">Pedir um jogo novo</option>
          <option value="Relatar Bug">Relatar um erro / ROM</option>
          <option value="Sugestao">Sugestão para o site</option>
        </select>
        <textarea name="Mensagem" rows="4" placeholder="Escreva sua mensagem..." required></textarea>
        <button type="submit" class="pk-feedback-submit">▶ ENVIAR MENSAGEM</button>
      </form>
    </div>
  `;
  document.body.appendChild(modal);

  document.getElementById("pk-feedback-open")?.addEventListener("click", () => {
    modal.classList.add("open");
  });

  document.getElementById("pk-feedback-close")?.addEventListener("click", () => {
    modal.classList.remove("open");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });

  // --- CONTROLE DE MÚSICA PERSISTENTE ---
  let bgMusic = document.getElementById("bg-music");
  if (!bgMusic) {
    bgMusic = document.createElement("audio");
    bgMusic.id = "bg-music";
    bgMusic.src = "musica.mp3";
    bgMusic.loop = true;
    bgMusic.volume = 0.25;
    document.body.appendChild(bgMusic);
  }

  const musicBtn = document.getElementById("pk-music-toggle");
  let isMuted = sessionStorage.getItem("pokekeke_music_muted") === "true";

  function syncMusicUI() {
    if (isMuted) {
      bgMusic.pause();
      musicBtn.textContent = "MÚSICA: OFF";
      musicBtn.classList.add("muted");
    } else {
      bgMusic.play().catch(() => {});
      musicBtn.textContent = "MÚSICA: ON";
      musicBtn.classList.remove("muted");
    }
  }

  const savedTime = parseFloat(sessionStorage.getItem("pokekeke_music_time") || "0");
  if (!isNaN(savedTime) && savedTime > 0) {
    bgMusic.currentTime = savedTime;
  }
  syncMusicUI();

  document.addEventListener(
    "click",
    () => {
      const emuScreen = document.getElementById("emulator-screen");
      const isPlaying = emuScreen && !emuScreen.classList.contains("hidden");
      if (!isMuted && !isPlaying && bgMusic.paused) {
        bgMusic.play().catch(() => {});
      }
    },
    { once: true }
  );

  musicBtn?.addEventListener("click", () => {
    isMuted = !isMuted;
    sessionStorage.setItem("pokekeke_music_muted", String(isMuted));
    syncMusicUI();
  });

  // --- TRANSIÇÃO DESLIZANTE ENTRE AS TELAS E DROPDOWN ---
  document.querySelectorAll(".pk-tab[data-target], .pk-dropdown-item[data-target]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = link.getAttribute("data-target");
      if (!target || target === currentPath) {
        e.preventDefault();
        return;
      }
      e.preventDefault();
      sessionStorage.setItem("pokekeke_music_time", String(bgMusic.currentTime));
      document.body.classList.add("page-slide-out");
      setTimeout(() => {
        window.location.href = target;
      }, 210);
    });
  });

  // --- CONTADOR DE VISITANTES ---
  const countEl = document.getElementById("pk-visitor-count");
  if (countEl) {
    let visitas = Number(localStorage.getItem("pokekeke_visitas_local") || 148);
    if (!sessionStorage.getItem("pokekeke_counted")) {
      visitas += 1;
      localStorage.setItem("pokekeke_visitas_local", String(visitas));
      sessionStorage.setItem("pokekeke_counted", "true");
    }
    countEl.textContent = visitas.toLocaleString("pt-BR");
  }

  // --- 1. TRAVA AS SETAS E ESPAÇO PARA NÃO ROLAR A PÁGINA ENQUANTO JOGA ---
  window.addEventListener(
    "keydown",
    function (e) {
      const emuScreen = document.getElementById("emulator-screen");
      const feedbackModal = document.getElementById("pk-feedback-modal");
      const isPlaying = emuScreen && !emuScreen.classList.contains("hidden");
      const isTyping =
        ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName) ||
        feedbackModal?.classList.contains("open");

      if (isPlaying && !isTyping) {
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
          e.preventDefault();
        }
      }
    },
    { passive: false }
  );

  // --- 2. AVISO NA TELA INICIAL + AUTO-SAVE A CADA 30 MINUTOS ---
  const saveToast = document.createElement("div");
  saveToast.className = "pk-save-toast";
  saveToast.innerHTML = `
    <strong id="pk-toast-title">DICA DE SAVE</strong>
    <span id="pk-toast-msg">Para não perder seu progresso ao fechar o site, clique sempre em "Armazenar Save State" na barra abaixo do jogo.</span>
    <br>
    <button type="button" id="pk-toast-close">ENTENDI [X]</button>
  `;
  document.body.appendChild(saveToast);

  let toastHideTimeout = null;
  function showSaveToast(title, message, duration = 15000) {
    document.getElementById("pk-toast-title").textContent = title;
    document.getElementById("pk-toast-msg").textContent = message;
    saveToast.classList.add("show");
    clearTimeout(toastHideTimeout);
    if (duration > 0) {
      toastHideTimeout = setTimeout(() => {
        saveToast.classList.remove("show");
      }, duration);
    }
  }

  document.getElementById("pk-toast-close")?.addEventListener("click", () => {
    saveToast.classList.remove("show");
  });

  if (!sessionStorage.getItem("pokekeke_save_tip_seen")) {
    showSaveToast(
      "💾 COMO SALVAR SEU JOGO",
      'Ao jogar, use a opção "Armazenar Save State" na barra do emulador para guardar seu progresso no PC/celular.',
      16000
    );
    sessionStorage.setItem("pokekeke_save_tip_seen", "true");
  }

  // Auto-Save exclusivo a cada 30 minutos de jogo ativo
  let autoSaveTimer = null;

  function startAutoSaveTimer() {
    clearInterval(autoSaveTimer);
    autoSaveTimer = setInterval(() => {
      try {
        if (window.EJS_emulator && window.EJS_emulator.gameManager) {
          window.EJS_emulator.gameManager.saveState();
          showSaveToast(
            "✅ AUTO-SAVE (30 MIN)",
            'Save State automático concluído! Lembre-se de também clicar em "Armazenar Save State" como backup.',
            12000
          );
        }
      } catch (err) {}
    }, 30 * 60 * 1000);
  }

  function stopAutoSaveTimer() {
    clearInterval(autoSaveTimer);
  }

  const emuTarget = document.getElementById("emulator-screen");
  if (emuTarget) {
    const observer = new MutationObserver(() => {
      if (!emuTarget.classList.contains("hidden")) {
        saveToast.classList.remove("show");
        startAutoSaveTimer();
      } else {
        stopAutoSaveTimer();
      }
    });
    observer.observe(emuTarget, { attributes: true, attributeFilter: ["class"] });
  }
})();