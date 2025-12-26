
const params = new URLSearchParams(window.location.search);
const idEquipe = params.get('id');
console.log(idEquipe)
async function carregarUsuarios() {
      // AQUI muda a porta (3000, que é padrão no Express)
    const resposta = await fetch(`http://localhost:3000/listarFuncionarios/${idEquipe}`, {
    credentials: 'include'
    });

    if (!resposta.ok) {
    const texto = await resposta.text();
    console.error('Erro do servidor:', texto);
    return;
    }

    const usuarios = await resposta.json();

      usuarios.forEach(u => {
        const div = document.createElement('lista');
        div.innerHTML = `
            <div class="itm-fun">
                <h4>${u.nome}</h4>
                <div class="itm-desc">
                    <h4>${u.funcao}</h4>
                </div>
                <div class="btn-open-fun">
                    <button onclick="acessarFun(${u.id_colaborador},${idEquipe})">Acessar</button>
                </div>     
            </div>
       `;
        lista.appendChild(div);
      });
    }

    carregarUsuarios();

function acessarFun(id, idequipe) {
  window.location.href = `colab-info.html?id=${id}&idEquipe=${idequipe}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const btnAdicionar = document.getElementById("adc-fun-team");
  let metricasString = "";

  // Função para adicionar métricas
  function adicionarMetrica() {
    const input = document.getElementById("novaMetrica");
    const valor = input.value.trim();
    if (!valor) return;

    if (metricasString.length > 0) {
      metricasString += " - " + valor;
    } else {
      metricasString = valor;
    }

    input.value = "";

    const divMetricas = document.getElementById("metricas");
    divMetricas.innerHTML = `<div>${metricasString}</div>`;
  }

  // Quando clicar no botão "Adicionar"
  btnAdicionar.addEventListener("click", () => {
    // Cria overlay e caixa de formulário
    const overlay = document.createElement("div");
    const formBox = document.createElement("div");

    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.background = "rgba(0,0,0,0.4)";
    overlay.style.zIndex = "999";

    formBox.style.position = "fixed";
    formBox.style.top = "50%";
    formBox.style.left = "50%";
    formBox.style.transform = "translate(-50%, -50%)";
    formBox.style.background = "#fff";
    formBox.style.padding = "20px";
    formBox.style.borderRadius = "10px";
    formBox.style.boxShadow = "0 0 15px rgba(0,0,0,0.3)";
    formBox.style.width = "320px";
    formBox.style.zIndex = "1000";

    formBox.innerHTML = `
      <h3 style="text-align:center;margin-bottom:10px;">Novo Integrante</h3>
      <label>Nome:</label>
      <input type="text" id="nome" style="width:100%;padding:5px;margin-bottom:5px;">
      
      <label>Sobrenome:</label>
      <input type="text" id="sobrenome" style="width:100%;padding:5px;margin-bottom:5px;">
      
      <label>Função:</label>
      <input type="text" id="funcao" style="width:100%;padding:5px;margin-bottom:5px;">
      
      <label>Email:</label>
      <input type="email" id="email" style="width:100%;padding:5px;margin-bottom:5px;">
      
      <label>Telefone:</label>
      <input type="text" id="telefone" style="width:100%;padding:5px;margin-bottom:10px;">

      <label>Métricas pessoais:</label>
      <div style="display:flex;gap:5px;margin-bottom:5px;">
        <input type="text" id="novaMetrica" style="flex:1;padding:5px;">
        <button id="btnAddMetrica" style="background:#198754;color:#fff;border:none;border-radius:6px;padding:6px 10px;cursor:pointer;">+</button>
      </div>
      <div id="metricas" style="font-size:14px;color:#333;margin-bottom:10px;min-height:20px;border:1px solid #ddd;padding:5px;border-radius:5px;"></div>

      <div style="display:flex;justify-content:space-between;">
        <button id="salvarFun" style="background:#0d6efd;color:#fff;border:none;border-radius:6px;padding:6px 10px;cursor:pointer;">Salvar</button>
        <button id="fecharFun" style="background:#999;color:#fff;border:none;border-radius:6px;padding:6px 10px;cursor:pointer;">Fechar</button>
      </div>
    `;

    document.body.appendChild(overlay);
    document.body.appendChild(formBox);

    // Botão de adicionar métrica
    document.getElementById("btnAddMetrica").addEventListener("click", adicionarMetrica);

    // Fechar formulário
    document.getElementById("fecharFun").addEventListener("click", () => {
      overlay.remove();
      formBox.remove();
      metricasString = ""; // limpa métricas para o próximo uso
    });

    // Salvar funcionário
    document.getElementById("salvarFun").addEventListener("click", async () => {
      const funcionario = {
        nome: document.getElementById("nome").value.trim(),
        sobrenome: document.getElementById("sobrenome").value.trim(),
        funcao: document.getElementById("funcao").value.trim(),
        email: document.getElementById("email").value.trim(),
        telefone: document.getElementById("telefone").value.trim(),
        metricas: metricasString
      };

      if (!funcionario.nome || !funcionario.email) {
        alert("Por favor, preencha pelo menos o nome e o email!");
        return;
      }

      try {
        const resposta = await fetch(`http://localhost:3000/adcFun/${idEquipe}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(funcionario),
          credentials: 'include'
        });

        if (resposta.ok) {
          alert("Funcionário adicionado com sucesso!");
          overlay.remove();
          formBox.remove();
          window.location.reload();
        } else {
          alert("Erro ao adicionar funcionário.");
        }
      } catch (erro) {
        console.error(erro);
        alert("Erro de conexão com o servidor.");
      }
    });
  });
  
});


// PARA DELETAR A EMPRESA

document.addEventListener("DOMContentLoaded", () => {
  const btnDeletar = document.getElementById("deletarEquipe");
  

  btnDeletar.addEventListener("click", () => {
    // Cria overlay e modal
    const overlay = document.createElement("div");
    const box = document.createElement("div");

    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.background = "rgba(0, 0, 0, 0.5)";
    overlay.style.zIndex = "999";

    box.style.position = "fixed";
    box.style.top = "50%";
    box.style.left = "50%";
    box.style.transform = "translate(-50%, -50%)";
    box.style.background = "#fff";
    box.style.padding = "25px";
    box.style.borderRadius = "10px";
    box.style.width = "320px";
    box.style.boxShadow = "0 0 15px rgba(0,0,0,0.3)";
    box.style.zIndex = "1000";

    box.innerHTML = `
      <h3 style="text-align:center;margin-bottom:10px;">Confirmar exclusão</h3>
      <p>Digite a senha da empresa para confirmar:</p>
      <input type="password" id="senhaEmpresa" style="width:100%;padding:5px;margin:10px 0;border:1px solid #ccc;border-radius:6px;">
      <div style="display:flex;justify-content:space-between;">
        <button id="confirmarDeletar" style="background:#dc3545;color:#fff;border:none;border-radius:6px;padding:6px 10px;cursor:pointer;">Deletar</button>
        <button id="cancelarDeletar" style="background:#6c757d;color:#fff;border:none;border-radius:6px;padding:6px 10px;cursor:pointer;">Cancelar</button>
      </div>
    `;

    document.body.appendChild(overlay);
    document.body.appendChild(box);

    // Cancelar
    document.getElementById("cancelarDeletar").addEventListener("click", () => {
      overlay.remove();
      box.remove();
    });

    // Confirmar exclusão
    document.getElementById("confirmarDeletar").addEventListener("click", async () => {
      const senha = document.getElementById("senhaEmpresa").value.trim();
      if (!senha) {
        alert("Digite a senha para confirmar!");
        return;
      }

      try {
        const resposta = await fetch(`http://localhost:3000/deletarEquipe/${idEquipe}`, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ senha }),
          credentials: "include"
        });

        const dados = await resposta.json();

        if (resposta.ok) {
          alert("Equipe deletada com sucesso!");
          window.location.href = "team.html"; // redireciona de volta
        } else {
          alert(dados.erro || "Erro ao deletar equipe.");
        }
      } catch (err) {
        console.error("Erro ao deletar:", err);
        alert("Erro de conexão com o servidor.");
      }
    });
  });
});

// gerenciar metricas da equipe

document.getElementById("gerenciarMetricasEquipe").addEventListener("click", async () => {
  try {
    // 🟦 1️⃣ Busca as métricas atuais da equipe
    const res = await fetch(`http://localhost:3000/metricasEquipe/${idEquipe}`);
    if (!res.ok) throw new Error("Erro ao buscar métricas da equipe");
    const dados = await res.json();

    const metricas = dados.metricasEquipe
      ? dados.metricasEquipe.split("-").map(m => m.trim()).filter(m => m)
      : [];

    // 🟩 2️⃣ Cria overlay e modal no mesmo estilo do colab-info
    const overlay = document.createElement("div");
    overlay.classList.add("overlay-fun");
    Object.assign(overlay.style, {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "rgba(0,0,0,0.6)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: "9999",
    });

    const modal = document.createElement("div");
    modal.classList.add("modal-fun");
    Object.assign(modal.style, {
      background: "white",
      borderRadius: "10px",
      padding: "20px",
      width: "400px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
      position: "relative",
    });

    modal.innerHTML = `
      <button class="fechar-modal" style="
        position:absolute;top:8px;right:10px;
        background:none;border:none;font-size:20px;cursor:pointer;">&times;</button>
      <h3 style="text-align:center;margin-bottom:15px;">Gerenciar Métricas da Equipe</h3>

      <div id="listaMetricasEquipe" style="max-height:250px;overflow-y:auto;margin-bottom:10px;">
        ${
          metricas.length > 0
            ? metricas
                .map(
                  (m) => `
              <div class="item-metrica" style="margin-bottom:8px;display:flex;gap:8px;">
                <input type="text" class="input-metrica-equipe" value="${m}" 
                  style="flex:1;padding:6px;border:1px solid #ccc;border-radius:6px;">
                <button class="removerMetricaEquipe" 
                  style="background:red;color:white;border:none;border-radius:6px;padding:6px 10px;cursor:pointer;">X</button>
              </div>`
                )
                .join("")
            : `<p style="color:#888;">Nenhuma métrica cadastrada.</p>`
        }
      </div>

      <button id="addMetricaEquipe" style="
        margin-top:10px;background:#0d6efd;color:white;
        border:none;border-radius:6px;padding:8px 12px;cursor:pointer;">
        + Adicionar Métrica
      </button>

      <button id="salvarMetricasEquipe" style="
        margin-top:20px;display:block;width:100%;
        background:#0d6efd;color:white;border:none;
        border-radius:8px;padding:10px;font-weight:500;
        cursor:pointer;">Salvar Alterações</button>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // 🟥 3️⃣ Fechar modal
    document.querySelector(".fechar-modal").onclick = () => overlay.remove();

    // 🟨 4️⃣ Adicionar novas métricas dinamicamente
    document.getElementById("addMetricaEquipe").onclick = () => {
      const lista = document.getElementById("listaMetricasEquipe");
      const div = document.createElement("div");
      div.classList.add("item-metrica");
      div.style.cssText = "margin-bottom:8px;display:flex;gap:8px;";
      div.innerHTML = `
        <input type="text" class="input-metrica-equipe" placeholder="Nova métrica" 
          style="flex:1;padding:6px;border:1px solid #ccc;border-radius:6px;">
        <button class="removerMetricaEquipe" 
          style="background:red;color:white;border:none;border-radius:6px;padding:6px 10px;cursor:pointer;">X</button>
      `;
      lista.appendChild(div);
      div.querySelector(".removerMetricaEquipe").onclick = () => div.remove();
    };

    document.querySelectorAll(".removerMetricaEquipe").forEach((btn) => {
      btn.onclick = () => btn.parentElement.remove();
    });

    // 🟦 5️⃣ Salvar alterações
    document.getElementById("salvarMetricasEquipe").onclick = async () => {
      const novasMetricas = Array.from(
        document.querySelectorAll(".input-metrica-equipe")
      )
        .map((inp) => inp.value.trim())
        .filter((v) => v.length > 0);

      if (novasMetricas.length === 0) {
        alert("Adicione pelo menos uma métrica!");
        return;
      }

      const metricasString = novasMetricas.join(" - ");

      const salvar = await fetch(
        `http://localhost:3000/atualizarMetricasEquipe/${idEquipe}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ metricasEquipe: metricasString }),
        }
      );

      const resp = await salvar.json();
      if (resp.success) {
        alert("✅ Métricas da equipe atualizadas com sucesso!");
        overlay.remove();
      } else {
        alert("⚠️ Erro ao salvar métricas da equipe!");
      }
    };
  } catch (err) {
    console.error("Erro ao abrir modal de métricas da equipe:", err);
    alert("Erro ao carregar métricas da equipe.");
  }
});









