(function () {
  // --- 1. BLOQUEIOS BÁSICOS DE INSPEÇÃO NO NAVEGADOR ---
  document.addEventListener("contextmenu", (e) => e.preventDefault());

  document.addEventListener("keydown", (e) => {
    if (
      e.key === "F12" ||
      (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(e.key.toUpperCase())) ||
      (e.ctrlKey && ["U", "S"].includes(e.key.toUpperCase()))
    ) {
      e.preventDefault();
    }
  });

  // --- 2. VERIFICAÇÃO DE CAPTCHA DO POKEKEKE (1 VEZ POR SESSÃO) ---
  if (sessionStorage.getItem("pokekeke_human_verified") === "true") {
    return;
  }

  const challenges = [
    {
      question: "QUAL É O TIPO PRINCIPAL DO PIKACHU?",
      options: ["FOGO", "ELÉTRICO", "ÁGUA"],
      answer: "ELÉTRICO",
      sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png"
    },
    {
      question: "QUAL DESSES É UM INICIAL DE KANTO?",
      options: ["CHARMANDER", "MUDKIP", "PIPLUP"],
      answer: "CHARMANDER",
      sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png"
    },
    {
      question: "QUAL POKÉBOLA CAPTURA SEM FALHAR?",
      options: ["GREAT BALL", "ULTRA BALL", "MASTER BALL"],
      answer: "MASTER BALL",
      sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/master-ball.png"
    }
  ];

  const chosen = challenges[Math.floor(Math.random() * challenges.length)];

  const gateOverlay = document.createElement("div");
  gateOverlay.id = "captcha-gate";
  Object.assign(gateOverlay.style, {
    position: "fixed",
    inset: "0",
    backgroundColor: "#111318",
    backgroundImage: "radial-gradient(#232834 2px, transparent 2px)",
    backgroundSize: "24px 24px",
    zIndex: "99999",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "16px",
    fontFamily: "'Press Start 2P', monospace",
    color: "#ffffff"
  });

  gateOverlay.innerHTML = `
    <div style="
      width: 100%;
      max-width: 480px;
      background-color: #dc0a2d;
      border: 6px solid #000000;
      box-shadow: 10px 10px 0px #000000;
      padding: 24px;
      text-align: center;
    ">
      <div style="background: #111; border: 4px solid #000; padding: 18px;">
        <h2 style="font-size: 1.1rem; color: #ffcb05; text-shadow: 2px 2px 0px #3b4cca; margin-bottom: 10px;">
          POKEKEKE
        </h2>
        <span style="font-size: 0.52rem; color: #52ff8b; display: block; margin-bottom: 14px;">
          VERIFICAÇÃO DE SEGURANÇA
        </span>

        <img src="${chosen.sprite}" alt="Desafio" style="width: 72px; height: 72px; image-rendering: pixelated; margin-bottom: 10px;">

        <p style="font-size: 0.68rem; line-height: 1.6; color: #ffcb05; margin-bottom: 18px;">
          ${chosen.question}
        </p>

        <!-- Honeypot anti-bot -->
        <input type="text" id="bot-trap-field" autocomplete="off" tabindex="-1" style="position:absolute; left:-9999px;">

        <div id="captcha-options" style="display: flex; flex-direction: column; gap: 10px;">
          ${chosen.options
            .map(
              (opt) => `
            <button type="button" class="cap-opt-btn" data-val="${opt}" style="
              padding: 12px;
              background: #2b323d;
              color: #ffffff;
              border: 4px solid #000000;
              box-shadow: 4px 4px 0px #000000;
              font-family: inherit;
              font-size: 0.65rem;
              cursor: pointer;
            ">${opt}</button>
          `
            )
            .join("")}
        </div>

        <p id="captcha-msg" style="margin-top: 12px; font-size: 0.55rem; color: #ff4757; min-height: 14px;"></p>

        <!-- Aviso sobre Save State -->
        <div style="
          background: #1a1f29;
          border: 3px solid #ffcb05;
          padding: 12px;
          margin-top: 10px;
          font-size: 0.48rem;
          line-height: 1.65;
          color: #e2e8f0;
          text-align: left;
        ">
          <strong style="color: #52ff8b; display: block; margin-bottom: 6px; font-size: 0.54rem;">
          AVISO SOBRE SALVAMENTO:
          </strong>
          O emulador salva automaticamente no navegador a cada <span style="color:#ffcb05;">30 min</span>, mas para <strong>garantir seu progresso</strong> ao fechar o site, clique sempre em <strong style="color:#ffcb05;">"Armazenar Save State"</strong> na barra abaixo do jogo!
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(gateOverlay);

  const msgEl = document.getElementById("captcha-msg");
  const trapField = document.getElementById("bot-trap-field");

  document.querySelectorAll(".cap-opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (trapField && trapField.value !== "") {
        msgEl.textContent = "ACESSO NEGADO (BOT DETECTADO).";
        return;
      }

      if (btn.dataset.val === chosen.answer) {
        sessionStorage.setItem("pokekeke_human_verified", "true");
        gateOverlay.style.transition = "opacity 0.3s ease";
        gateOverlay.style.opacity = "0";
        setTimeout(() => gateOverlay.remove(), 300);
      } else {
        msgEl.textContent = "RESPOSTA ERRADA! TENTE NOVAMENTE.";
      }
    });
  });
})();