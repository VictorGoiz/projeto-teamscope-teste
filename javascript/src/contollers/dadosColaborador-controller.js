const db = require('../config/db');


exports.dadosColaborador = (req,res) =>{
   const id = req.params.id;

  const sql = "SELECT * FROM colaborador WHERE id_colaborador = ?";

  db.query(sql, [id], (erro, resultados) => {
    if (erro) {
      console.log("Erro no servidor:", erro);
      return res.status(500).json({ erro: "Erro no servidor." });
    }

    if (resultados.length === 0) {
      return res.status(404).json({ erro: "Colaborador não encontrado." });
    }

    res.json(resultados[0]); // retorna um único colaborador
  });


};