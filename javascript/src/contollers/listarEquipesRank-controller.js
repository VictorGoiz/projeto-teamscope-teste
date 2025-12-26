const db =  require('../config/db')


exports.listarEquipeRank = (req,res) =>{
    const idEmpresa = req.session.empresa_id;
      console.log(idEmpresa)
    
      const sql = `
        SELECT DISTINCT equipe.nomeEquipe, 
               SUM(avaliacao.qtd_tarefas) AS maxTarefas
        FROM equipe 
        INNER JOIN equipecolaborador USING(id_equipe)
        INNER JOIN colaborador USING(id_colaborador)
        INNER JOIN avaliacao USING (id_colaborador)
        WHERE equipe.id_empresa = ?
          AND MONTH(avaliacao.data) = MONTH(CURDATE())
          AND YEAR(avaliacao.data) = YEAR(CURDATE())
        GROUP BY equipe.nomeEquipe;
      `;
    
      db.query(sql,[idEmpresa],(err,results) => {
        if (err) return res.status(500).json({ error: "Erro no servidor" });
        res.json(results);
      });

};