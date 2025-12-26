
// Logica da adiçao de metrica
let metricasString = "";

function adicionarMetrica() {
  const input = document.getElementById("novaMetrica");
  const valor = input.value.trim();
  if (!valor) return;

  // Se já existir alguma métrica, adiciona com separador
  if (metricasString.length > 0) {
    metricasString += " - " + valor;
  } else {
    metricasString = valor;
  }

  input.value = "";

  // Atualiza a lista visual
  const divMetricas = document.getElementById("metricas");
  divMetricas.innerHTML = `<div>${metricasString}</div>`;
}

const btnCriarEquipe = document.getElementById('CriarEquipe');

btnCriarEquipe.addEventListener('click', function(event) {
  document.getElementById("criacaoForm-adcFun").innerHTML = "";
  const newForm = document.getElementById('criacaoForm');

  newForm.innerHTML = `
    <div id="formContainer" class="form-wrapper">
      <button id="fecharForm" class="btn-fechar" title="Fechar formulário">×</button>
      <form id="formEquipe" action="create-teamf" class="form-create-team">
        <h2 style="margin-bottom: 5px;">Nova equipe</h2>

        <input type="text" id="name-team" placeholder="Insira o nome da Equipe" required>
        <input type="text" id="name-leader" placeholder="Insira o nome do Líder" required>

        <div>
          <h3 style="margin: 5px 0px;">Adicionar métricas:</h3>
          <div id="metricas" class="metricas-list"></div>
          <input type="text" id="novaMetrica" placeholder="Inserir métrica">
          <button type="button" id="btnAddMetrica" class="btn-metric">Adicionar Métrica</button>
        </div>

        <div>
          <h3 style="margin: 5px 0px;">Descrição:</h3>
          <textarea id="descricao-team" class="descricao-team"></textarea>
        </div>

        <div class="btns">
          <button type="submit">Criar Equipe</button>
          <button type="reset" id="clear-list-metric">Limpar</button>
        </div>
      </form>
    </div>
  `;

  // Função de adicionar métrica
  document.getElementById("btnAddMetrica").addEventListener("click", adicionarMetrica);

  // Fechar formulário
  const btnFechar = document.getElementById("fecharForm");
  btnFechar.addEventListener("click", () => {
    newForm.innerHTML = "";
  });
});










async function carregarEquipes() {

    try {
        const resposta = await fetch('http://localhost:3000/listarEquipes', {
            credentials: 'include'
        });

       

        const equipes = await resposta.json();

        
        const div = document.getElementById('c-eq');
        if (!div) {
            console.error('Div c-eq não encontrada!');
            return;
        }

        div.innerHTML = ''; // limpa o container antes de adicionar
        equipes.forEach(e => {
        div.innerHTML += `
            <div class="box-team">
                <span>${e.nomeEquipe}</span>
                <button onclick="acessarTeam(${e.id_equipe})" class="btn-acess-team">Acessar</button>
            </div>
        `;
    });

    } catch (err) {
        console.error('Erro ao carregar equipes:', err);
    }
}

// garante que o DOM já carregou antes de rodar
document.addEventListener('DOMContentLoaded', () => {
    carregarEquipes();
});

function acessarTeam(id) {
  // Redireciona para outra página com o ID na URL
  window.location.href = `team-info.html?id=${id}`;
}

document.addEventListener('submit', async function (event) {
  event.preventDefault();

  if (event.target.id === 'formEquipe') {
    const nomeEquipe = document.getElementById('name-team').value;
    const nomeLider = document.getElementById('name-leader').value;
    const descricao = document.getElementById('descricao-team').value;

    const dados = {
      nomeEquipe,
      nomeLider,
      metricas: metricasString, // 👈 já vem tudo junto aqui
      descricao
    };

    try {
      const resposta = await fetch('http://localhost:3000/create-teamf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
        credentials:'include'
      });

      const resultado = await resposta.json();

      if (resposta.ok) {
        alert('Equipe criada com sucesso!');
        console.log('✅ Equipe criada:', resultado);
        carregarEquipes();
      } else {
        alert('Erro: ' + resultado.erro);
      }
    } catch (err) {
      console.error('Erro ao enviar equipe:', err);
    }
  }
});



