const db = require('../config/db');


exports.atualizarMetricasEquipe = (req,res) =>{

    const idEquipe = req.params.idEquipe;
    const { metricasEquipe } = req.body;
    console.log(metricasEquipe)
    const sql = "UPDATE equipe SET metricasEquipe = ? WHERE id_equipe = ?";
    db.query(sql, [metricasEquipe, idEquipe], (err, result) => {
        if (err) {
        console.error("Erro ao atualizar métricas da equipe:", err);
        return res.status(500).json({ success: false });
        }
        res.json({ success: true });
    });

};