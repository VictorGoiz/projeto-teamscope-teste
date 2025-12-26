const db = require('../config/db');


exports.alterarCargo = (req,res) =>{
    const id = req.params.id;
    const { funcao } = req.body;

    db.query(`
        UPDATE colaborador SET funcao = ? WHERE id_colaborador = ?
    `, [funcao, id], (err) => {
        if (err) return res.status(500).json({ erro: err });
        res.json({ msg: "Cargo atualizado!" });
    });

}