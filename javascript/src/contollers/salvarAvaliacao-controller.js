const db = require('../config/db');


exports.salvarAvaliacao = (req,res) =>{
    const { nomeRelatorio, descricao, avaliacaoFinal, metricasPessoais, metricasEquipe, quantidadeTarefas } = req.body;
    const idColaborador = req.params.id;
    const empresaID = req.session.empresa_id;

    // Inserir ou atualizar a avaliação principal
    const sqlAvaliacao = `
        INSERT INTO avaliacao (nome_relatorio, descricao, avaliacao_final, qtd_tarefas, id_empresa, id_colaborador)
        VALUES (?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
        nome_relatorio = VALUES(nome_relatorio),
        descricao = VALUES(descricao),
        avaliacao_final = VALUES(avaliacao_final),
        qtd_tarefas = VALUES(qtd_tarefas)
    `;
    const valuesAvaliacao = [nomeRelatorio, descricao, avaliacaoFinal, quantidadeTarefas || null, empresaID, idColaborador];

    db.query(sqlAvaliacao, valuesAvaliacao, (err, result) => {
        if (err) {
        console.error("Erro ao salvar avaliação principal:", err);
        return res.status(500).json({ success: false, message: "Erro ao salvar avaliação" });
        }

        const avaliacaoId = result.insertId || /* aqui você precisa buscar o id existente se for update */ null;

        const metricasPessoaisEntries = Object.entries(metricasPessoais || {});
        const metricasEquipeEntries = Object.entries(metricasEquipe || {});

        const sqlUpdateOrInsertMetrica = `
        INSERT INTO avaliacaometricas (id_avaliacao, tipo, nome_metrica, nota)
        VALUES (?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE nota = VALUES(nota)
        `;

        function salvarMetricas(lista, tipo, callback) {
        if (lista.length === 0) return callback();
        const [nome, nota] = lista.shift();
        db.query(sqlUpdateOrInsertMetrica, [avaliacaoId, tipo, nome, nota], (err) => {
            if (err) console.error(`Erro ao salvar métrica ${tipo}:`, err);
            salvarMetricas(lista, tipo, callback);
        });
        }

        salvarMetricas(metricasPessoaisEntries, "pessoal", () => {
        salvarMetricas(metricasEquipeEntries, "equipe", () => {
            res.json({ success: true, message: "Avaliação e métricas atualizadas com sucesso!"});
        });
        });
    });

};