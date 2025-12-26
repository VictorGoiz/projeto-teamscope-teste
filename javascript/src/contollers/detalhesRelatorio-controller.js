const db = require('../config/db');


exports.detalhesRelatorio = (req,res) =>{
    const idRelatorio = req.params.id;

    // Busca dados do relatório principal
    const sqlRelatorio = `
        SELECT a.id_avaliacao, a.nome_relatorio, a.descricao, a.avaliacao_final, 
            c.nome AS nome_colaborador
        FROM avaliacao a
        JOIN colaborador c ON a.id_colaborador = c.id_colaborador
        WHERE a.id_avaliacao = ?
    `;

    db.query(sqlRelatorio, [idRelatorio], (err, relatorioResult) => {
        if (err || relatorioResult.length === 0)
        return res.status(500).json({ erro: "Erro ao buscar relatório" });

        const relatorio = relatorioResult[0];

        // Busca métricas associadas
        const sqlMetricas = `
        SELECT tipo, nome_metrica, nota
        FROM avaliacaometricas
        WHERE id_avaliacao = ?
        `;
        db.query(sqlMetricas, [idRelatorio], (err2, metricas) => {
        if (err2)
            return res.status(500).json({ erro: "Erro ao buscar métricas" });

        res.json({
            relatorio,
            metricas
        });
        });
    });
};