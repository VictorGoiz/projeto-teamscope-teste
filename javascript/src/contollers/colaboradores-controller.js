const db = require('../config/db')

exports.colaboradores = (req,res) =>{

const empresaID = req.session.empresa_id; // credential include
    
  console.log(empresaID);

    db.query(`
        SELECT 
            colaborador.id_colaborador, 
            colaborador.nome, 
            colaborador.sobrenome, 
            colaborador.email, 
            colaborador.funcao,
            equipe.nomeEquipe 
        FROM colaborador 
        INNER JOIN equipecolaborador USING(id_colaborador)
        INNER JOIN equipe USING(id_equipe)
        WHERE colaborador.id_empresa = ?;
    `, [empresaID], (err, rows) => {
        if (err) return res.status(500).json({ erro: err });
        res.json(rows);
    });






};