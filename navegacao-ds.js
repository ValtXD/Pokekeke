(function () {
  // COLOQUE SEU E-MAIL AQUI PARA RECEBER OS FEEDBACKS:
  const DESTINO_EMAIL = "chikuwise406@gmail.com";

  const isNdsPage = window.location.pathname.toLowerCase().includes("nds.html");

  // 1. Sincroniza e continua a música de fundo entre as telas GBA e DS
  const bgmAudio = document.getElementById("bgm-audio");
  const bgmToggleBtn = document.getElementById("bgm-toggle-btn");
  const bgmVolume = document.getElementById("bgm-volume");

  if (bgmAudio) {
    const savedTime = sessionStorage.getItem("bgm_time");
    const savedVolume = sessionStorage.getItem("bgm_volume");
    const savedMuted = sessionStorage.getItem("bgm_muted");
    const wasPlaying = sessionStorage.getItem("bgm_playing");

    if (savedVolume !== null && bgmVolume) {
      bgmVolume.value = savedVolume;
      bgmAudio.volume = parseFloat(savedVolume);
    }

    if (savedMuted === "true" && bgmToggleBtn) {
      bgmToggleBtn.click();
    } else if (wasPlaying === "true") {
      const resumeAudio = () => {
        if (savedTime) bgmAudio.currentTime = parseFloat(savedTime);
        bgmAudio.play().catch(() => {});
      };
      if (bgmAudio.readyState >= 1) resumeAudio();
      else bgmAudio.addEventListener("loadedmetadata", resumeAudio, { once: true });
    }
  }

  // 2. Animação de entrada ao deslizar da outra tela
  const slideDir = sessionStorage.getItem("consoleSlideDir");
  if (slideDir) {
    sessionStorage.removeItem("consoleSlideDir");
    document.body.style.overflowX = "hidden";
    document.body.style.transform = slideDir === "to-ds" ? "translateX(100vw)" : "translateX(-100vw)";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.body.style.transition = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)";
        document.body.style.transform = "translateX(0)";
      });
    });
  }

  // 3. Barra Superior Fixa (Contador de Visitantes + Botão de Feedback)
  const topCornerBar = document.createElement("div");
  Object.assign(topCornerBar.style, {
    position: "fixed",
    top: "12px",
    left: "12px",
    zIndex: "9998",
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    alignItems: "center"
  });

  // Badge de Visitantes
  const visitorBadge = document.createElement("div");
  visitorBadge.innerHTML = `👁 VISITANTES: <span id="visitor-count">...</span>`;
  Object.assign(visitorBadge.style, {
    fontFamily: "'Press Start 2P', monospace",
    fontSize: "0.55rem",
    backgroundColor: "#111111",
    color: "#52ff8b",
    border: "3px solid #000000",
    boxShadow: "3px 3px 0px #000000",
    padding: "8px 10px"
  });

  // Botão de Feedback
  const feedbackOpenBtn = document.createElement("button");
  feedbackOpenBtn.textContent = "💬 FEEDBACK";
  Object.assign(feedbackOpenBtn.style, {
    fontFamily: "'Press Start 2P', monospace",
    fontSize: "0.55rem",
    backgroundColor: "#ffcb05",
    color: "#111111",
    border: "3px solid #000000",
    boxShadow: "3px 3px 0px #000000",
    padding: "8px 10px",
    cursor: "pointer"
  });

  topCornerBar.appendChild(visitorBadge);
  topCornerBar.appendChild(feedbackOpenBtn);
  document.body.appendChild(topCornerBar);

  // Consulta e incrementa contador (conta 1 visita por sessão para não inflar ao trocar GBA <-> DS)
  const countEl = document.getElementById("visitor-count");
  const alreadyCounted = sessionStorage.getItem("visit_counted");
  const counterEndpoint = alreadyCounted
    ? "https://api.counterapi.dev/v1/pokehub-chicolas/visitas/"
    : "https://api.counterapi.dev/v1/pokehub-chicolas/visitas/up";

  fetch(counterEndpoint)
    .then((res) => res.json())
    .then((data) => {
      if (data && typeof data.count === "number") {
        countEl.textContent = String(data.count).padStart(4, "0");
        sessionStorage.setItem("visit_counted", "true");
      } else {
        countEl.textContent = "ONLINE";
      }
    })
    .catch(() => {
      countEl.textContent = "LOCAL";
    });

  // 4. Janela (Modal) de Feedback Pixelada
  const modalOverlay = document.createElement("div");
  Object.assign(modalOverlay.style, {
    position: "fixed",
    inset: "0",
    backgroundColor: "rgba(0, 0, 0, 0.82)",
    zIndex: "10000",
    display: "none",
    alignItems: "center",
    justifyContent: "center",
    padding: "16px"
  });

  modalOverlay.innerHTML = `
    <div style="
      width: 100%;
      max-width: 480px;
      background-color: #1e232a;
      border: 6px solid #000000;
      box-shadow: 8px 8px 0px #000000;
      padding: 20px;
      color: #ffffff;
      font-family: 'Press Start 2P', monospace;
    ">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; border-bottom: 4px solid #111; padding-bottom: 12px;">
        <span style="font-size: 0.78rem; color: #ffcb05;">CENTRAL DE FEEDBACK</span>
        <button id="fb-close-btn" style="
          background: #ff4757; color: #fff; border: 3px solid #000;
          padding: 6px 10px; font-family: inherit; font-size: 0.65rem; cursor: pointer;
        ">X</button>
      </div>

      <form id="fb-form" style="display: flex; flex-direction: column; gap: 12px; font-size: 0.6rem;">
        <label style="display: flex; flex-direction: column; gap: 6px;">
          <span>ASSUNTO:</span>
          <select id="fb-category" required style="
            padding: 10px; background: #111; color: #52ff8b; border: 3px solid #000;
            font-family: inherit; font-size: 0.58rem;
          ">
            <option value="Sugestão de Jogo">Sugestão de Jogo / Hack</option>
            <option value="Novo Console">Sugestão de Console (SNES, N64, GBC...)</option>
            <option value="Reportar Bug">Reportar Defeito / Bug</option>
            <option value="Outro">Elogio / Outro</option>
          </select>
        </label>

        <label style="display: flex; flex-direction: column; gap: 6px;">
          <span>SEU NOME / NICK (OPCIONAL):</span>
          <input type="text" id="fb-name" placeholder="Ex: Red" style="
            padding: 10px; background: #111; color: #fff; border: 3px solid #000;
            font-family: inherit; font-size: 0.58rem;
          ">
        </label>

        <label style="display: flex; flex-direction: column; gap: 6px;">
          <span>MENSAGEM:</span>
          <textarea id="fb-message" rows="4" required placeholder="Escreva aqui sua sugestão ou problema..." style="
            padding: 10px; background: #111; color: #fff; border: 3px solid #000;
            font-family: inherit; font-size: 0.58rem; resize: vertical; line-height: 1.5;
          "></textarea>
        </label>

        <button type="submit" id="fb-submit-btn" style="
          margin-top: 6px; padding: 12px; background: #2ed573; color: #111;
          border: 4px solid #000; box-shadow: 4px 4px 0px #000;
          font-family: inherit; font-size: 0.68rem; cursor: pointer;
        ">▶ ENVIAR MENSAGEM</button>

        <p id="fb-status" style="font-size: 0.55rem; color: #00e5ff; text-align: center; min-height: 14px;"></p>
      </form>
    </div>
  `;

  document.body.appendChild(modalOverlay);

  const fbCloseBtn = document.getElementById("fb-close-btn");
  const fbForm = document.getElementById("fb-form");
  const fbStatus = document.getElementById("fb-status");
  const fbSubmitBtn = document.getElementById("fb-submit-btn");

  feedbackOpenBtn.addEventListener("click", () => {
    modalOverlay.style.display = "flex";
  });

  fbCloseBtn.addEventListener("click", () => {
    modalOverlay.style.display = "none";
  });

  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) modalOverlay.style.display = "none";
  });

  fbForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    fbSubmitBtn.disabled = true;
    fbSubmitBtn.textContent = "ENVIANDO...";
    fbStatus.textContent = "";

    const payload = {
      _subject: `[PokéHub] ${document.getElementById("fb-category").value}`,
      Categoria: document.getElementById("fb-category").value,
      Visitante: document.getElementById("fb-name").value || "Anônimo",
      Tela_Atual: isNdsPage ? "Nintendo DS" : "Game Boy Advance",
      Mensagem: document.getElementById("fb-message").value
    };

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${DESTINO_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        fbStatus.style.color = "#52ff8b";
        fbStatus.textContent = "ENVIADO COM SUCESSO! OBRIGADO!";
        fbForm.reset();
        setTimeout(() => {
          modalOverlay.style.display = "none";
          fbStatus.textContent = "";
        }, 1800);
      } else {
        throw new Error("Erro no envio");
      }
    } catch (err) {
      fbStatus.style.color = "#ff4757";
      fbStatus.textContent = "ERRO AO ENVIAR. TENTE NOVAMENTE.";
    } finally {
      fbSubmitBtn.disabled = false;
      fbSubmitBtn.textContent = "▶ ENVIAR MENSAGEM";
    }
  });

  // 5. Botão Lateral Maior para Alternar entre GBA e DS
  const navBtn = document.createElement("button");
  navBtn.innerHTML = isNdsPage ? "◀<br><span>GBA</span>" : "▶<br><span>DS</span>";
  navBtn.title = isNdsPage ? "Ir para Game Boy Advance" : "Ir para Nintendo DS";

  Object.assign(navBtn.style, {
    position: "fixed",
    top: "50%",
    [isNdsPage ? "left" : "right"]: "12px",
    transform: "translateY(-50%)",
    zIndex: "9999",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    minHeight: "120px",
    padding: "24px 12px",
    fontFamily: "'Press Start 2P', monospace",
    fontSize: "0.75rem",
    lineHeight: "1.4",
    cursor: "pointer",
    border: "4px solid #111111",
    boxShadow: "4px 4px 0px #111111",
    backgroundColor: isNdsPage ? "#dc0a2d" : "#1c2841",
    color: isNdsPage ? "#ffcb05" : "#00e5ff",
    transition: "transform 0.15s ease"
  });

  navBtn.addEventListener("mouseenter", () => {
    navBtn.style.transform = "translateY(-50%) scale(1.06)";
  });
  navBtn.addEventListener("mouseleave", () => {
    navBtn.style.transform = "translateY(-50%) scale(1)";
  });

  navBtn.addEventListener("click", () => {
    if (bgmAudio) {
      sessionStorage.setItem("bgm_time", bgmAudio.currentTime);
      sessionStorage.setItem("bgm_volume", bgmAudio.volume);
      sessionStorage.setItem("bgm_muted", bgmToggleBtn ? bgmToggleBtn.classList.contains("muted") : "false");
      sessionStorage.setItem("bgm_playing", !bgmAudio.paused);
    }

    document.body.style.overflowX = "hidden";
    document.body.style.transition = "transform 0.4s cubic-bezier(0.55, 0.05, 0.67, 0.19)";

    if (isNdsPage) {
      sessionStorage.setItem("consoleSlideDir", "to-gba");
      document.body.style.transform = "translateX(100vw)";
      setTimeout(() => { window.location.href = "index.html"; }, 380);
    } else {
      sessionStorage.setItem("consoleSlideDir", "to-ds");
      document.body.style.transform = "translateX(-100vw)";
      setTimeout(() => { window.location.href = "nds.html"; }, 380);
    }
  });

  document.body.appendChild(navBtn);
})();