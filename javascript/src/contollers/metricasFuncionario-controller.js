const db = require('../config/db');


exports.metricasFuncionario = (req,res) =>{
    const idColaborador = req.params.id;
    console.log(idColaborador)
    const sql = "SELECT metricas FROM metricacolaborador WHERE id_colaborador = ?";
    db.query(sql, [idColaborador], (err, result) => {
        if (err) return res.status(500).json({ error: "Erro ao buscar métricas" });
        if (result.length === 0) return res.status(404).json({ error: "Funcionário não encontrado" });
        res.json({ metricasFuncionario: result[0].metricas});
    });
};