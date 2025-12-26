const db = require('../config/db');

exports.metricasEquipe = (req,res) =>{
    
    const idEquipe = req.params.idEquipe;
  
    const sql = "SELECT metricasEquipe FROM equipe WHERE id_equipe = ?";
    db.query(sql, [idEquipe], (err, result) => {
        if (err) return res.status(500).json({ error: "Erro ao buscar métricas" });
        if (result.length === 0) return res.status(404).json({ error: "Equipe não encontrada" });
        res.json({ metricasEquipe: result[0].metricasEquipe });
    });
  
  

};