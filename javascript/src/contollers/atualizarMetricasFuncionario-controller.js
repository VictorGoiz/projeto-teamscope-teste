const db = require('../config/db');


exports.atualizarMetricasFuncionario = (req,res) =>{

    const id = req.params.id;
    const { metricasFuncionario } = req.body;

    const sql = "UPDATE metricacolaborador SET metricas = ? WHERE id_colaborador = ?";
    db.query(sql, [metricasFuncionario, id], (err, result) => {
        if (err) {
        console.error("Erro ao atualizar métricas:", err);
        return res.status(500).json({ success: false });
        }
        res.json({ success: true });
    });
    
};