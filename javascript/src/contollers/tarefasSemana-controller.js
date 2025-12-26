const db = require('../config/db');


exports.tarefasSemana = (req,res) =>{
  const idEquipe = req.params.idEquipe;

  const sql = `
    SELECT 
      CASE DAYOFWEEK(a.data)
        WHEN 1 THEN 'Domingo'
        WHEN 2 THEN 'Segunda'
        WHEN 3 THEN 'Terça'
        WHEN 4 THEN 'Quarta'
        WHEN 5 THEN 'Quinta'
        WHEN 6 THEN 'Sexta'
        WHEN 7 THEN 'Sábado'
      END AS dia_semana,
      SUM(a.qtd_tarefas) AS total_tarefas
    FROM equipe e
    INNER JOIN equipecolaborador ec USING(id_equipe)
    INNER JOIN colaborador c USING(id_colaborador)
    INNER JOIN avaliacao a USING(id_colaborador)
    WHERE e.id_equipe = ?
      AND YEARWEEK(a.data, 1) = YEARWEEK(CURDATE(), 1)
    GROUP BY dia_semana
    ORDER BY FIELD(dia_semana, 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo');
  `;

  db.query(sql, [idEquipe], (err, results) => {
    if (err) {
      console.error("Erro ao buscar tarefas da semana:", err);
      return res.status(500).json({ erro: "Erro ao buscar dados" });
    }

    res.json(results);
  });


};