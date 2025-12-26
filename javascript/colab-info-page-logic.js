
const params = new URLSearchParams(window.location.search);
const id = params.get('id');
const idEquipe = params.get('idEquipe');// ID da equipe





// PARA DELETAR A EMPRESA

document.addEventListener("DOMContentLoaded", () => {
  const btnDeletar = document.getElementById("deletarFun");
  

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
        const resposta = await fetch(`http://localhost:3000/deletarcolab/${id}`, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ senha }),
          credentials: "include"
        });

        const dados = await resposta.json();

        if (resposta.ok) {
          alert("Integrante deletado com sucesso!");
          window.location.href = "team.html"; // redireciona de volta
        } else {
          alert(dados.erro || "Erro ao deletar Integrante.");
        }
      } catch (err) {
        console.error("Erro ao deletar:", err);
        alert("Erro de conexão com o servidor.");
      }
    });
  });
});



/*
// Seleciona o botão “Dados do Integrante”
const btnDados = document.querySelector('.button-fun button:nth-child(1n+3)'); 

// Cria a caixa/modal
const modal = document.createElement('div');
modal.style.position = 'fixed';
modal.style.top = '0';
modal.style.left = '0';
modal.style.width = '100vw';
modal.style.height = '100vh';
modal.style.backgroundColor = 'rgba(0, 0, 0, 0.4)';
modal.style.display = 'none';
modal.style.justifyContent = 'center';
modal.style.alignItems = 'center';
modal.style.zIndex = '1000';

// Conteúdo interno
modal.innerHTML = `
  <div style="
    background: white;
    width: 550px;
    max-height: 80vh;
    overflow-y: auto;
    border-radius: 12px;
    padding: 25px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    position: relative;
  ">
    <h2 style="text-align:center; color:#084298;">Informações do Colaborador</h2>
    <hr style="margin: 10px 0 20px 0;">
    
    <p><strong>Nome:</strong> Eliemy</p>
    <p><strong>Sobrenome:</strong> Elidim</p>
    <p><strong>Função:</strong> Auxiliar Eletricista</p>
    <p><strong>Email:</strong> victor.gois@harmonicgroup.com</p>
    <p><strong>Telefone:</strong> (11) 99999-9999</p>

    <hr style="margin: 15px 0;">

    <h3 style="color:#0d6efd;">Alinhamento com as Métricas da Equipe</h3>
    <p>➡ <strong>Comprometimento:</strong> 92% — Excelente engajamento com os objetivos coletivos.</p>
    <p>➡ <strong>Comunicação:</strong> 88% — Boa interação e clareza ao colaborar com o time.</p>
    <p>➡ <strong>Pontualidade:</strong> 94% — Entregas dentro do prazo e presença regular.</p>

    <hr style="margin: 15px 0;">

    <h3 style="color:#0d6efd;">Alinhamento com as Métricas Pessoais</h3>
    <p>➡ <strong>Metas de desempenho:</strong> 90% — Cumprindo bem os indicadores individuais.</p>
    <p>➡ <strong>Autoaperfeiçoamento:</strong> 85% — Mostra dedicação em aprender e evoluir.</p>
    <p>➡ <strong>Produtividade:</strong> 93% — Alta entrega e consistência de resultados.</p>

    <button id="fecharModal" style="
      background-color:#0d6efd;
      color:white;
      border:none;
      border-radius:8px;
      padding:10px 20px;
      cursor:pointer;
      margin-top:20px;
      display:block;
      margin-left:auto;
      margin-right:auto;
    ">Fechar</button>
  </div>
`;
document.body.appendChild(modal);

// Evento para abrir o modal
const btnInfo = document.querySelectorAll('.button-fun button')[2];
btnInfo.addEventListener('click', () => {
  modal.style.display = 'flex';
});

// Evento para fechar o modal
modal.addEventListener('click', (event) => {
  if (event.target.id === 'fecharModal' || event.target === modal) {
    modal.style.display = 'none';
  }
});
*/

async function abrirModalColaborador(idColaborador) {
  try {
    // Faz o fetch dos dados
    const resposta = await fetch(`http://localhost:3000/dadosColaborador/${id}`, {
      credentials: 'include'
    });
    const dados = await resposta.json();

    // Cria a caixa/modal
    const modal = document.createElement('div');
    modal.style.position = 'fixed';
    modal.style.top = '0';
    modal.style.left = '0';
    modal.style.width = '100vw';
    modal.style.height = '100vh';
    modal.style.backgroundColor = 'rgba(0, 0, 0, 0.4)';
    modal.style.display = 'flex';
    modal.style.justifyContent = 'center';
    modal.style.alignItems = 'center';
    modal.style.zIndex = '1000';

    // Insere conteúdo dinâmico no modal
    modal.innerHTML = `
      <div style="
        background: white;
        width: 550px;
        max-height: 80vh;
        overflow-y: auto;
        border-radius: 12px;
        padding: 25px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        position: relative;
      ">
        <h2 style="text-align:center; color:#084298;">Informações do Colaborador</h2>
        <hr style="margin: 10px 0 20px 0;">
        
        <p><strong>Nome:</strong> ${dados.nome}</p>
        <p><strong>Sobrenome:</strong> ${dados.sobrenome}</p>
        <p><strong>Função:</strong> ${dados.funcao}</p>
        <p><strong>Email:</strong> ${dados.email}</p>
        <p><strong>Telefone:</strong> ${dados.telefone}</p>

        <hr style="margin: 15px 0;">

        

        <button id="fecharModal" style="
          background-color:#0d6efd;
          color:white;
          border:none;
          border-radius:8px;
          padding:10px 20px;
          cursor:pointer;
          margin-top:20px;
          display:block;
          margin-left:auto;
          margin-right:auto;
        ">Fechar</button>
      </div>
    `;

    document.body.appendChild(modal);

    // Evento para fechar
    modal.addEventListener('click', (event) => {
      if (event.target.id === 'fecharModal' || event.target === modal) {
        modal.remove();
      }
    });

  } catch (erro) {
    console.error("Erro ao abrir modal:", erro);
  }
}

const btnInfo = document.querySelectorAll('.button-fun button')[2];
btnInfo.addEventListener('click', () => {
    abrirModalColaborador(3); // coloque o ID real do colaborador
});








// logica da avaliaçao

document.addEventListener("DOMContentLoaded", () => {
  const btnIniciar = document.querySelector("button[onclick='']"); // botão "Iniciar Avaliação"

  btnIniciar.addEventListener("click", async () => {
    try {
      // Puxa métricas da equipe
      const resEquipe = await fetch(`http://localhost:3000/metricasEquipe/${idEquipe}`);
      const dataEquipe = await resEquipe.json();
      const metricasEquipe = dataEquipe.metricasEquipe
        .split("-")
        .map(m => m.trim())
        .filter(m => m.length > 0);

      // Puxa métricas do funcionário
      const resFuncionario = await fetch(`http://localhost:3000/metricasFuncionario/${id}`);
      const dataFuncionario = await resFuncionario.json();
      const metricasFuncionario = dataFuncionario.metricasFuncionario
        .split("-")
        .map(m => m.trim())
        .filter(m => m.length > 0);

      // Cria o modal
      const overlay = document.createElement("div");
      overlay.classList.add("overlay-fun");

      const modal = document.createElement("div");
      modal.classList.add("modal-fun");
      modal.style.maxWidth = "800px";

      modal.innerHTML = `
        <button class="fechar-modal"><i class="bi bi-x-circle"></i></button>
        <h3>Avaliação de Desempenho</h3>

        <label><strong>Nome do Relatório:</strong></label>
        <input type="text" id="nomeRelatorio" style="width:100%;padding:8px;margin-bottom:10px;border:1px solid #ccc;border-radius:6px;">

        <label><strong>Descrição:</strong></label>
        <textarea id="descricaoRelatorio" style="width:100%;height:70px;padding:8px;margin-bottom:15px;border:1px solid #ccc;border-radius:6px;"></textarea>

        <label><strong>Quantidade de Tarefas Realizadas:</strong></label>
        <input type="number" id="quantidadeTarefas" min="0" style="width:100%;padding:8px;margin-bottom:15px;border:1px solid #ccc;border-radius:6px;" value="0">

        <h4 style="color:#0d6efd;">Alinhamento com métricas Pessoais</h4>
        <div id="metricasPessoais" style="margin-bottom:20px;"></div>

        <h4 style="color:#0d6efd;">Alinhamento com métricas da Equipe</h4>
        <div id="metricasEquipe" style="margin-bottom:20px;"></div>

        <label><strong>Avaliação Final:</strong></label>
        <select id="avaliacaoFinal" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:6px;margin-bottom:20px;">
          <option value="">Selecione...</option>
          <option value="Boa">Boa</option>
          <option value="Regular">Regular</option>
          <option value="A melhorar">A melhorar</option>
        </select>

        <div style="display:flex;justify-content:space-between;">
          <button id="salvarAvaliacao" style="background:#0d6efd;color:white;border:none;border-radius:6px;padding:8px 15px;cursor:pointer;">Salvar</button>
          <button id="fecharAvaliacao" style="background:#999;color:white;border:none;border-radius:6px;padding:8px 15px;cursor:pointer;">Fechar</button>
        </div>
      `;

      overlay.appendChild(modal);
      document.body.appendChild(overlay);

      // Função para criar um slider
      const criarSlider = (nome, idPrefixo) => {
        const div = document.createElement("div");
        div.style.marginBottom = "10px";
        div.innerHTML = `
          <label><strong>${nome}:</strong></label><br>
          <input type="range" id="${idPrefixo}-${nome}" min="0" max="10" value="5" step="1" style="width:80%;">
          <span id="${idPrefixo}-valor-${nome}" style="margin-left:10px;">5</span>
        `;
        const range = div.querySelector("input");
        const span = div.querySelector("span");
        range.addEventListener("input", () => {
          span.textContent = range.value;
        });
        return div;
      };

      // Adiciona sliders pessoais
      const divPessoais = modal.querySelector("#metricasPessoais");
      metricasFuncionario.forEach(m => {
        divPessoais.appendChild(criarSlider(m, "pessoal"));
      });

      // Adiciona sliders da equipe
      const divEquipe = modal.querySelector("#metricasEquipe");
      metricasEquipe.forEach(m => {
        divEquipe.appendChild(criarSlider(m, "equipe"));
      });

      // Fechar modal
      modal.querySelector(".fechar-modal").addEventListener("click", () => overlay.remove());
      modal.querySelector("#fecharAvaliacao").addEventListener("click", () => overlay.remove());

      // Salvar avaliação
      modal.querySelector("#salvarAvaliacao").addEventListener("click", () => {
        const nome = document.getElementById("nomeRelatorio").value.trim();
        const descricao = document.getElementById("descricaoRelatorio").value.trim();
        const avaliacao = document.getElementById("avaliacaoFinal").value;
        const quantidadeTarefas = parseInt(document.getElementById("quantidadeTarefas").value, 10);

        if (!nome || !avaliacao) {
          alert("Preencha o nome do relatório e a avaliação final!");
          return;
        }

        const resultados = {
          nomeRelatorio: nome,
          descricao,
          avaliacaoFinal: avaliacao,
          quantidadeTarefas, // novo campo
          metricasPessoais: {},
          metricasEquipe: {}
        };

        metricasFuncionario.forEach(m => {
          resultados.metricasPessoais[m] = document.getElementById(`pessoal-${m}`).value;
        });

        metricasEquipe.forEach(m => {
          resultados.metricasEquipe[m] = document.getElementById(`equipe-${m}`).value;
        });

        // Envia para o servidor
        fetch(`http://localhost:3000/salvarAvaliacao/${id}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(resultados),
          credentials: 'include'
        })
        .then(res => res.json())
        .then(data => {
          alert("Avaliação salva com sucesso!");
          console.log("Retorno do servidor:", data);
          overlay.remove();
          window.location.reload();
        })
        .catch(err => {
          console.error("Erro ao salvar:", err);
          alert("Erro ao salvar avaliação.");
        });
      });

    } catch (error) {
      console.error("Erro ao carregar métricas:", error);
      alert("Erro ao carregar métricas da equipe ou do funcionário.");
    }
  });
});

// encerrar logica do envio da avaliacao


// logica de carregar relatorios
async function carregarRelatorios() {
  try {
    const res = await fetch(`http://localhost:3000/relatoriosFuncionario/${id}`);
    if (!res.ok) throw new Error("Erro ao buscar relatórios");

    const relatorios = await res.json();
    console.log("Relatórios do funcionário:", relatorios);

    const tbody = document.getElementById("corpo-relatorio");
    tbody.innerHTML = ""; // limpa o corpo da tabela
    
    if (relatorios.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;">Nenhum relatório encontrado</td></tr>`;
      return;
    }

    relatorios.forEach(rel => {
      const tr = document.createElement("tr");
      tr.classList.add("dado-table");

      tr.innerHTML = `
        <td>${rel.nome || "—"}</td>
        <td>${rel.nome_relatorio || "Sem título"}</td>
        <td>${rel.data_avaliacao}</td>
        <td>${rel.avaliacao_final || "—"}</td>
        <td><button onclick="abrirRelatorio(${rel.id_avaliacao})">Abrir</button></td>
      `;
      tbody.appendChild(tr);
    });

  } catch (err) {
    console.error("Erro ao carregar relatórios:", err);
  }
}



// Chama a função automaticamente ao carregar a página
carregarRelatorios();

async function abrirRelatorio(idRelatorio) {
  try {
    const res = await fetch(`http://localhost:3000/detalhesRelatorio/${idRelatorio}`);
    if (!res.ok) throw new Error("Erro ao buscar relatório");
    const dados = await res.json();
    const { relatorio, metricas } = dados;

    // Cria overlay e modal
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = 0;
    overlay.style.left = 0;
    overlay.style.width = "100vw";
    overlay.style.height = "100vh";
    overlay.style.background = "rgba(0,0,0,0.5)";
    overlay.style.display = "flex";
    overlay.style.justifyContent = "center";
    overlay.style.alignItems = "center";
    overlay.style.zIndex = "2000";

    const box = document.createElement("div");
    box.style.background = "#fff";
    box.style.borderRadius = "10px";
    box.style.padding = "25px";
    box.style.width = "600px";
    box.style.maxHeight = "80vh";
    box.style.overflowY = "auto";
    box.style.position = "relative";
    box.style.boxShadow = "0 0 15px rgba(0,0,0,0.3)";

    // Monta HTML do modal
    let html = `
      <h2 style="color:#084298;text-align:center;">${relatorio.nome_colaborador}</h2>
      <hr style="margin:10px 0 15px 0;">
      <h3>${relatorio.nome_relatorio}</h3>
      <p style="margin-bottom:10px;"><strong>Avaliação Final:</strong> ${relatorio.avaliacao_final}</p>
      <p style="margin-bottom:15px;"><strong>Descrição:</strong> ${relatorio.descricao || "Sem descrição"}</p>
      <hr style="margin:15px 0;">
    `;

    const metricasPessoais = metricas.filter(m => m.tipo === "pessoal");
    const metricasEquipe = metricas.filter(m => m.tipo === "equipe");

    html += `<h4 style="color:#0d6efd;">Métricas Pessoais</h4>`;
    metricasPessoais.forEach(m => {
      html += `
        <p><strong>${m.nome_metrica}:</strong> <span>${m.nota}/10</span></p>
      `;
    });

    html += `<hr style="margin:15px 0;"><h4 style="color:#0d6efd;">Métricas da Equipe</h4>`;
    metricasEquipe.forEach(m => {
      html += `
        <p><strong>${m.nome_metrica}:</strong> <span>${m.nota}/10</span></p>
      `;
    });

    html += `
      <button id="fecharRelatorio" style="
        background:#0d6efd;
        color:white;
        border:none;
        border-radius:8px;
        padding:10px 20px;
        cursor:pointer;
        margin-top:20px;
        display:block;
        margin-left:auto;
        margin-right:auto;
      ">Fechar</button>
    `;

    box.innerHTML = html;
    overlay.appendChild(box);
    document.body.appendChild(overlay);

    document.getElementById("fecharRelatorio").addEventListener("click", () => {
      overlay.remove();
    });

  } catch (err) {
    console.error("Erro ao abrir relatório:", err);
    alert("Erro ao abrir o relatório.");
  }
}


// Gerenciar as metricas

document.getElementById("gerenciarMetricas").addEventListener("click", async () => {

  try {
    // 1️⃣ Busca métricas atuais no servidor
    const res = await fetch(`http://localhost:3000/metricasFuncionario/${id}`);
    if (!res.ok) throw new Error("Erro ao buscar métricas");
    const dados = await res.json();

    const metricas = dados.metricasFuncionario
      ? dados.metricasFuncionario.split("-").map(m => m.trim()).filter(m => m)
      : [];

    // 2️⃣ Cria overlay e modal
    const overlay = document.createElement("div");
    overlay.classList.add("overlay-fun");

    const modal = document.createElement("div");
    modal.classList.add("modal-fun");
    modal.innerHTML = `
      <button class="fechar-modal">&times;</button>
      <h3>Gerenciar Métricas</h3>

      <div id="listaMetricas">
        ${metricas.length > 0 
          ? metricas.map((m, i) => `
              <div class="item-metrica" style="margin-bottom:8px;display:flex;gap:8px;">
                <input type="text" class="input-metrica" value="${m}" style="flex:1;padding:6px;border:1px solid #ccc;border-radius:6px;">
                <button class="removerMetrica" style="background:red;color:white;border:none;border-radius:6px;padding:6px 10px;cursor:pointer;">X</button>
              </div>
            `).join("")
          : `<p style="color:#888;">Nenhuma métrica cadastrada.</p>`}
      </div>

      <button id="addMetrica" style="
        margin-top:10px;background:#0d6efd;color:white;
        border:none;border-radius:6px;padding:8px 12px;cursor:pointer;">
        + Adicionar Métrica
      </button>

      <button id="salvarMetricas" style="
        margin-top:20px;display:block;width:100%;
        background:#0d6efd;color:white;border:none;
        border-radius:8px;padding:10px;font-weight:500;
        cursor:pointer;">Salvar Alterações</button>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // 3️⃣ Lógica dos botões
    document.querySelector(".fechar-modal").onclick = () => overlay.remove();

    document.getElementById("addMetrica").onclick = () => {
      const lista = document.getElementById("listaMetricas");
      const div = document.createElement("div");
      div.classList.add("item-metrica");
      div.style.cssText = "margin-bottom:8px;display:flex;gap:8px;";
      div.innerHTML = `
        <input type="text" class="input-metrica" placeholder="Nova métrica" style="flex:1;padding:6px;border:1px solid #ccc;border-radius:6px;">
        <button class="removerMetrica" style="background:red;color:white;border:none;border-radius:6px;padding:6px 10px;cursor:pointer;">X</button>
      `;
      lista.appendChild(div);
      div.querySelector(".removerMetrica").onclick = () => div.remove();
    };

    document.querySelectorAll(".removerMetrica").forEach(btn => {
      btn.onclick = () => btn.parentElement.remove();
    });

    // 4️⃣ Salvar alterações
    document.getElementById("salvarMetricas").onclick = async () => {
      const novasMetricas = Array.from(document.querySelectorAll(".input-metrica"))
        .map(inp => inp.value.trim())
        .filter(v => v.length > 0);

      if (novasMetricas.length === 0) {
        alert("Adicione pelo menos uma métrica!");
        return;
      }

      const metricasString = novasMetricas.join(" - ");

      const salvar = await fetch(`http://localhost:3000/atualizarMetricasFuncionario/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ metricasFuncionario: metricasString })
      });

      const resp = await salvar.json();
      if (resp.success) {
        alert("Métricas atualizadas com sucesso!");
        window.location.reload()
        overlay.remove();
      } else {
        alert("Erro ao salvar métricas!");
      }
    };

  } catch (err) {
    console.error("Erro ao abrir modal de métricas:", err);
    alert("Erro ao carregar métricas do colaborador.");
  }
});


 

  
  












    const ctx2 = document.getElementById('graficoPontualidade');
    new Chart(ctx2, {
      type: 'line',
      data: {
        labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'],
        datasets: [{
          label: 'Pontualidade (%)',
          data: [95, 92, 97, 90, 94],
          borderColor: '#007bff', // azul uniforme
          backgroundColor: '#007bff55', // azul transparente
          fill: true,
          tension: 0.4,
          pointRadius: 5,
          pointBackgroundColor: '#007bff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Pontualidade Semanal',
            color: '#333',
            font: { size: 14, weight: 'bold' }
          },
          legend: { display: false }
        },
        scales: {
          y: { beginAtZero: false, title: { display: true, text: 'Percentual (%)' } },
          x: { title: { display: true, text: 'Dia da Semana' } }
        }
      }
    });


/*
async function carregarGrafico() {
  const ctxRadar = document.getElementById('radarFuncionario');
  const resFuncionario = await fetch(`http://localhost:3000/metricasFuncionario/${id}`);
  const numMetricas = await fetch(`http://localhost:3000/metricasFuncionarionum/${id}`)
  const dataFuncionario = await resFuncionario.json();

  const metricasFuncionario = dataFuncionario.metricasFuncionario
    .split("-")
    .map(m => m.trim())
    .filter(m => m.length > 0);

  new Chart(ctxRadar, {
    type: 'radar',
    data: {
      labels: metricasFuncionario,
      datasets: [{
        label: 'Desempenho atual do Funcionário',
        data: [85, 90, 75, 95, 100], // valores de exemplo
        backgroundColor: 'rgba(0,123,255,0.3)',
        borderColor: '#007bff',
        borderWidth: 2,
        pointBackgroundColor: '#007bff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          min: 0,
          max: 100,
          ticks: { stepSize: 20 }
        }
      },
      plugins: {
        legend: { position: 'top' },
        title: {
          display: true,
          text: 'Desenvolvimento do Funcionário',
          color: 'black',
          font: { size: 14, weight: 'bold' }
        }
      }
    }
  });
}

carregarGrafico();
*/
