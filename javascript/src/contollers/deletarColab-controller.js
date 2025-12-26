const db = require('../config/db');


exports.deletarColab = (req,res) =>{

    const id_colab = req.params.id;

    // 1️⃣ Remove vínculos da tabela resultado (que tem FK para colaborador)
    const sqlResultado = "DELETE FROM avaliacao WHERE id_colaborador = ?";
    db.query(sqlResultado, [id_colab], (err, resultRes) => {
        if (err) {
        console.error("Erro ao remover resultados:", err);
        return res.status(500).json({ erro: "Erro ao remover resultados" });
        }
    
        console.log("Resultados removidos:", resultRes.affectedRows);

        // 2️⃣ Remove vínculos da tabela N:N (equipecolaborador)
        const sqlVinculos = "DELETE FROM equipecolaborador WHERE id_colaborador = ?";
        db.query(sqlVinculos, [id_colab], (err2, result1) => {
        if (err2) {
            console.error("Erro ao remover vínculos:", err2);
            return res.status(500).json({ erro: "Erro ao remover vínculos" });
        }

        console.log("Vínculos removidos:", result1.affectedRows);

        // 3️⃣ Finalmente, remove o colaborador
        const sqlColab = "DELETE FROM colaborador WHERE id_colaborador = ?";
        db.query(sqlColab, [id_colab], (err3, result2) => {
            if (err3) {
            console.error("Erro ao remover Integrante:", err3);
            return res.status(500).json({ erro: "Erro ao remover Integrante" });
            }

            console.log("Colaborador removido:", result2.affectedRows);
            res.json({ mensagem: "Colaborador e vínculos removidos com sucesso!" });
        });
        });
    });

};