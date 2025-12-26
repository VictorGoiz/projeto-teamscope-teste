
async function carregarGraficoFun() {
  const ctxRadar = document.getElementById('radarFuncionario');

  try {
    const res = await fetch(`http://localhost:3000/metricasFuncionarioNotas/${id}`);
    const dados = await res.json();
    console.log("Dados recebidos:", dados);

    if (!Array.isArray(dados) || dados.length === 0) {
      console.warn("Nenhum dado de métrica encontrado para este funcionário.");
      return;
    }

    // Extrai os nomes e notas
    const metricas = dados.map(item => item.nome_metrica);
    const notas = dados.map(item => item.nota);


    new Chart(ctxRadar, {
      type: 'radar',
      data: {
        labels: metricas,
        datasets: [{
          label: 'Desempenho atual do Funcionário',
          data: notas,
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

  } catch (error) {
    console.error("Erro ao carregar gráfico:", error);
  }
}

carregarGraficoFun();

async function carregarRendimentoFuncionario(id) {
        const ctx1 = document.getElementById('graficoProdutividade');

        const res = await fetch(`http://localhost:3000/tarefasColaborador/${id}`);
        const data = await res.json();
      
        // Dias da semana em ordem fixa
        const dias = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
        
      
        // Monta os valores de acordo com os dias
        const valores = dias.map(dia => {
            const registro = data.find(r => r.dia_semana === dia);
            return registro ? registro.total_tarefas : 0;
        });



        new Chart(ctx1, {
          type: 'bar',
          data: {
            labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'],
            datasets: [{
              label: 'Tarefas Concluídas',
              data: valores,
              backgroundColor: '#007bff', // azul uniforme
              borderColor: '#004085',
              borderWidth: 1.5,
              borderRadius: 6
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              title: {
                display: true,
                text: 'Produtividade Diária',
                color: '#333',
                font: { size: 14, weight: 'bold' }
              },
              legend: { display: false }
            },
            scales: {
              y: { beginAtZero: true, title: { display: true, text: 'Tarefas' } },
              x: { title: { display: true, text: 'Dia da Semana' } }
            }
          }
        });
        }

        // Exemplo de chamada
        carregarRendimentoFuncionario(id);
