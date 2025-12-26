/*

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const input = document.getElementById("search");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const pergunta = input.value.trim();
    if (!pergunta) return;

    // Remove qualquer robô anterior
    const anterior = document.getElementById("robotArea");
    if (anterior) anterior.remove();

    // =============== FETCH PARA BACK-END =================
    let respostaIA = "Erro ao processar a análise.";

    try {
      const resp = await fetch(`http://localhost:3000/ia?q=${encodeURIComponent(pergunta)}`, {
        method: "GET",
        credentials: "include"
      });

      const dados = await resp.json();
      respostaIA = dados.resposta || "Sem resposta disponível.";
    } catch (err) {
      respostaIA = "Erro ao conectar com o sistema de análise.";
    }

    // === Criar caixa robô ===
    const robotArea = document.createElement("div");
    robotArea.classList.add("robot-area");
    robotArea.id = "robotArea";

    // Botão fechar
    const fechar = document.createElement("span");
    fechar.textContent = "×";
    fechar.style.position = "absolute";
    fechar.style.top = "5px";
    fechar.style.right = "10px";
    fechar.style.cursor = "pointer";
    fechar.style.fontWeight = "bold";
    fechar.style.fontSize = "18px";
    fechar.style.color = "#333";

    // Cabeçalho
    const robotImg = document.createElement("div");
    robotImg.classList.add("robot-img");
    robotImg.innerHTML = `<i class="bi bi-robot"></i> AIV`;

    // Corpo de fala
    const robotTalk = document.createElement("div");
    robotTalk.classList.add("robot-talk");

    const p = document.createElement("p");
    p.textContent = respostaIA;

    robotTalk.appendChild(p);

    robotArea.appendChild(fechar);
    robotArea.appendChild(robotImg);
    robotArea.appendChild(robotTalk);

    document.querySelector("header").appendChild(robotArea);

    // Animação
    robotArea.style.opacity = "0";
    robotArea.style.transform = "translateY(-15px)";
    setTimeout(() => {
      robotArea.style.transition = "all 0.6s ease";
      robotArea.style.opacity = "1";
      robotArea.style.transform = "translateY(0)";
    }, 10);

    // botão fechar
    fechar.addEventListener("click", () => {
      robotArea.style.opacity = "0";
      robotArea.style.transform = "translateY(-20px)";
      setTimeout(() => robotArea.remove(), 600);
    });

    input.value = "";
  });
});
*/

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const input = document.getElementById("search");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const pergunta = input.value.trim();
    if (!pergunta) return;

    // Remove robô anterior
    const anterior = document.getElementById("robotArea");
    if (anterior) anterior.remove();

    // === Criar caixa robô imediatamente ===
    const robotArea = document.createElement("div");
    robotArea.classList.add("robot-area");
    robotArea.id = "robotArea";
    robotArea.innerHTML = `
      <span class="robot-close">×</span>
      <div class="robot-img"><i class="bi bi-robot"></i> AIV</div>
      <div class="robot-talk">
        <p class="typing">Digitando <span class="dots">...</span></p>
      </div>
    `;

    document.querySelector("header").appendChild(robotArea);

    // Animação inicial
    requestAnimationFrame(() => {
      robotArea.classList.add("show");
    });

    const robotTalk = robotArea.querySelector(".robot-talk");

    // =============== FETCH PARA BACK-END =================
    let respostaIA = "Erro ao processar a análise.";

    try {
      const resp = await fetch(`http://localhost:3000/ia?q=${pergunta}`, {
        method: "GET",
        credentials: "include"
      });

      const dados = await resp.json();
      respostaIA = dados.resposta || "Sem resposta disponível.";
    } catch (err) {
      respostaIA = "Erro ao conectar com o sistema de análise.";
    }

    // Substituir texto de loading pela resposta digitando
    robotTalk.innerHTML = `<p class="msg"></p>`;
    const msg = robotTalk.querySelector(".msg");

    // Efeito de digitação
    let i = 0;
    function typeWriter() {
      if (i < respostaIA.length) {
        msg.textContent += respostaIA.charAt(i);
        i++;
        setTimeout(typeWriter, 12);
      }
    }
    typeWriter();

    // Botão fechar
    robotArea.querySelector(".robot-close").addEventListener("click", () => {
      robotArea.classList.remove("show");
      setTimeout(() => robotArea.remove(), 300);
    });

    input.value = "";
  });
});