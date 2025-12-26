const db = require('../config/db');



exports.relatoriosFuncionario = (req,res) =>{
    const id = req.params.id;
    const sql = `
        SELECT nome,id_avaliacao, nome_relatorio, descricao, avaliacao_final, DATE_FORMAT(data, '%d/%m/%Y') as data_avaliacao
            FROM avaliacao inner join colaborador using(id_colaborador)
            WHERE id_colaborador = ?
            ORDER BY data DESC
    `;

    db.query(sql, [id], (err, results) => {
        if (err) {
        console.error("Erro ao buscar relatórios:", err);
        res.status(500).json({ erro: "Erro ao buscar relatórios" });
        } else {
        res.json(results);
        }
    });
};