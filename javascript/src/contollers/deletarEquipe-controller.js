const db = require('../config/db');

exports.deletarEquipe = (req,res) =>{
    const idEquipe = req.params.idEquipe;

    // Primeiro, remove vínculos da tabela N:N
    const sqlVinculos = "DELETE FROM equipecolaborador WHERE id_equipe = ?";
    db.query(sqlVinculos, [idEquipe], (err, result1) => {
        if (err) {
        console.error("Erro ao remover vínculos:", err);
        return res.status(500).json({ erro: "Erro ao remover vínculos" });
        }

        console.log("Vínculos removidos:", result1.affectedRows);

        // Depois, remove a equipe
        const sqlEquipe = "DELETE FROM equipe WHERE id_equipe = ?";
        db.query(sqlEquipe, [idEquipe], (err2, result2) => {
        if (err2) {
            console.error("Erro ao remover equipe:", err2);
            return res.status(500).json({ erro: "Erro ao remover equipe" });
        }

        console.log("Equipe removida:", result2.affectedRows);
        res.json({ mensagem: "Equipe e vínculos removidos com sucesso!" });
        });
    });
};