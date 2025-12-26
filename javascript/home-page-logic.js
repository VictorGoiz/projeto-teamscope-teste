// Graficos Chartjs pagina inicio




const date = new Date()
const meses = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];
const mesAtual = meses[date.getMonth()]

async function carregarGraficoAvaliacoes() {
  try {
    const resposta = await fetch('http://localhost:3000/avaliacoesEmpresa', {
      credentials: 'include'
    });

    const dados = await resposta.json();

    const bom = dados.bom || 0;
    const regular = dados.regular || 0;
    const ruim = dados.ruim || 0;

    const ctx2 = document.getElementById('meuGrafico2').getContext('2d');

    new Chart(ctx2, {
      type: 'pie',
      data: {
        labels: ['Bom', 'Regular', 'Ruim'],
        datasets: [{
          label: 'Avaliações dos colaboradores',
          data: [bom, regular, ruim],
          backgroundColor: [
            'rgba(54, 162, 235, 0.7)',
            'rgba(255, 159, 64, 0.7)',
            'rgba(255, 99, 132, 0.7)'
          ],
          borderColor: [
            'rgba(54, 162, 235, 1)',
            'rgba(255, 159, 64, 1)',
            'rgba(255, 99, 132, 1)'
          ],
          borderWidth: 2
        }]
      },
      options: { responsive: true }
    });

  } catch (erro) {
    console.error("Erro ao carregar dados do gráfico:", erro);
  }
}

carregarGraficoAvaliacoes()


document.getElementById('Gerar').addEventListener('click', () => {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();

      doc.setFontSize(16);
      doc.text("Relatório das Equipes", 10, 20);
      doc.setFontSize(12);
      doc.text("Descrição Geral:", 10, 35);
  
      doc.setFontSize(11);
      doc.text([
        "Este relatório apresenta o desempenho e as atividades das equipes ao longo do período analisado.",
        "Foram avaliados pontos fortes, oportunidades de melhoria e resultados alcançados em cada área.",
        "As informações aqui descritas auxiliam na tomada de decisões e no planejamento estratégico futuro.",
        "Cada equipe contribuiu com dados relevantes que reforçam a importância do trabalho colaborativo."
      ], 10, 45);

 
      const canvas = document.getElementById('meuGrafico');
      const imgData = canvas.toDataURL('image/png');

      doc.addImage(imgData, 'PNG', 10, 90, 180, 100);
      doc.save(`relatorio-equipes-${mesAtual}.pdf`);
      
});


async function carregarGraficoEquipes() {
    try {
      // Nome do mês atual em português
      const mesAtual = new Date().toLocaleString('pt-BR', { month: 'long' });

      // Faz a requisição ao backend
      const resposta = await fetch('http://localhost:3000/listarEquipesRank', {
        credentials: 'include'
      });
      const dados = await resposta.json();

      // Vetores para os dados do gráfico
      const nomesEquipes = [];
      const maxTarefas = [];

      dados.forEach(item => {
        nomesEquipes.push(item.nomeEquipe);
        maxTarefas.push(item.maxTarefas);
      });

      // Cria o gráfico com Chart.js
      const ctx = document.getElementById('meuGrafico').getContext('2d');
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: nomesEquipes,
          datasets: [{
            label: `Rank rendimento de equipes no mês de ${mesAtual}`,
            data: maxTarefas,
            backgroundColor: 'rgba(54, 162, 235, 0.6)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true
            }
          }
        }
      });

    } catch (erro) {
      console.error('Erro ao carregar gráfico:', erro);
    }
  }
  


  // Chama a função ao carregar a página
  carregarGraficoEquipes();

  async function carregarInfoGeral() {
  const area1 = document.getElementById('qtdColab');
  const area2 = document.getElementById('qtdEquipe')
  const area3 = document.getElementById('qtdAvaliacao')

  try {
    const resposta = await fetch('http://localhost:3000/listarInfoGeral', {
      credentials: 'include'
    });

    const dados = await resposta.json();
    console.log(dados[0].qtdColab)

    // Backend retorna array → pegar posição 0
    area1.innerText = `${dados[0].qtdColab}`;
    area2.innerText = `${dados[0].qtdEquipe}`;
    area3.innerText = `${dados[0].qtdAvaliacao}`;

  } catch (erro) {
    console.error(`Erro ao carregar dados gerais: ${erro}`);
  }
}

  carregarInfoGeral();