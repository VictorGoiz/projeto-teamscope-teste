const db = require('../config/db')

exports.avaliacoesEmpresa = (req,res) =>{
const id_empresa = req.session.empresa_id;

  console.log("ID da empresa:", id_empresa); // debug

  const sql = `
    SELECT 
      SUM(avaliacao_final = 'Boa') AS bom,
      SUM(avaliacao_final = 'Regular') AS regular,
      SUM(avaliacao_final = 'A melhorar') AS ruim
    FROM avaliacao
    INNER JOIN colaborador ON avaliacao.id_colaborador = colaborador.id_colaborador
    INNER JOIN empresa ON colaborador.id_empresa = empresa.id_empresa
    inner join equipecolaborador on colaborador.id_colaborador = equipecolaborador.id_colaborador
    inner join equipe on equipecolaborador.id_equipe = equipe.id_equipe
    WHERE empresa.id_empresa = ?;
  `;

  db.query(sql, [id_empresa], (err, results) => {
    if (err) {
      console.error("Erro ao buscar dados das avaliações:", err);
      return res.status(500).json({ erro: "Erro ao buscar dados das avaliações" });
    }

    res.json(results[0]);
  });



}

