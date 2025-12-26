
        async function carregarRendimentoSemanal(idEquipe) {
        const ctx1 = document.getElementById('graficoRendimento').getContext('2d');

        const res = await fetch(`http://localhost:3000/tarefasSemana/${idEquipe}`);
        const data = await res.json();

        // Dias da semana em ordem fixa
        const dias = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];

        // Monta os valores de acordo com os dias
        const valores = dias.map(dia => {
            const registro = data.find(r => r.dia_semana === dia);
            return registro ? registro.total_tarefas : 0;
        });

        new Chart(ctx1, {
            type: 'line',
            data: {
            labels: dias.map(d => d.slice(0, 3)), 
            datasets: [{
                label: 'Tarefas concluídas',
                data: valores,
                borderColor: 'rgba(0, 102, 255, 0.8)',
                backgroundColor: 'rgba(0, 102, 255, 0.1)',
                fill: true,
                tension: 0.3
            }]
            },
            options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true }
            }
            }
        });
        }

        // Exemplo de chamada
        carregarRendimentoSemanal(idEquipe);





       
    async function carregarTop5Equipe(idEquipe) {
        const ctx = document.getElementById('graficoEquipe').getContext('2d');

        const res = await fetch(`http://localhost:3000/top5Equipe/${idEquipe}`);
        const data = await res.json();

        const nomes = data.topFuncionarios.map(f => f.nomeFuncionario);
        const medias = data.topFuncionarios.map(f => f.mediaNota);
     

        new Chart(ctx, {
            type: 'bar',
            data: {
            labels: nomes,
            datasets: [{
                label: 'Índice de Produtividade',
                data: medias,
                backgroundColor: [
                'rgba(0, 123, 255, 0.6)',
                'rgba(0, 180, 255, 0.6)',
                'rgba(100, 149, 237, 0.6)',
                'rgba(30, 144, 255, 0.6)',
                'rgba(70, 130, 180, 0.6)'
                ],
                borderRadius: 8
            }]
            },
            options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, max: 100 }
            }
            }
        });
        
        }

        // exemplo de chamada
        carregarTop5Equipe(idEquipe);
        