const db = require('../config/db');


exports.listarInfoGeral = (req,res) =>{
    const idEmpresa = req.session.empresa_id;
      const sql = `
        SELECT 
        COUNT(DISTINCT colaborador.id_colaborador) AS qtdColab,
        COUNT(DISTINCT equipe.id_equipe) AS qtdEquipe,
        COUNT(avaliacao.id_avaliacao) AS qtdAvaliacao
        FROM empresa
        LEFT JOIN equipe ON equipe.id_empresa = empresa.id_empresa
        LEFT JOIN equipecolaborador ON equipecolaborador.id_equipe = equipe.id_equipe
        LEFT JOIN colaborador ON colaborador.id_colaborador = equipecolaborador.id_colaborador
        LEFT JOIN avaliacao ON avaliacao.id_colaborador = colaborador.id_colaborador
        WHERE empresa.id_empresa = ?;
      `;
    
      db.query(sql,[idEmpresa],(err,results) => {
        if (err) return res.status(500).json({ error: "Erro no servidor" });
        res.json(results);
      });

};