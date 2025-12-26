const db = require('../config/db');


exports.top5Equipe = (req,res) =>{

const idEquipe  = req.params.idEquipe;

  const sql = `
    SELECT 
      colaborador.nome AS nomeFuncionario,
      ROUND((AVG(avaliacaometricas.nota) * 10), 2) AS mediaNota  
    FROM equipe
    INNER JOIN equipecolaborador USING(id_equipe)
    INNER JOIN colaborador USING(id_colaborador)
    INNER JOIN avaliacao USING(id_colaborador)
    INNER JOIN avaliacaometricas USING(id_avaliacao)
    WHERE id_equipe = ?
    GROUP BY colaborador.nome
    ORDER BY AVG(avaliacaometricas.nota) DESC
    LIMIT 5;
  `

  db.query(sql, [idEquipe], (err, results) => {
    if (err) {
      console.error("Erro ao buscar top 5 funcionários:", err);
      return res.status(500).json({ erro: "Erro ao buscar dados" });
    }

    res.json({ topFuncionarios: results });
  });

};