const db = require('../config/db');


exports.metricasFuncionarioNotas = (req, res) =>{
    const { id } = req.params;

    const sql = `
        SELECT nome_metrica, (nota * 10) AS nota
        FROM avaliacaometricas 
        INNER JOIN avaliacao USING (id_avaliacao)
        WHERE id_colaborador = ? AND avaliacaometricas.tipo = 'pessoal'
        AND id_avaliacao = (
            SELECT MAX(id_avaliacao)
            FROM avaliacao
            WHERE id_colaborador = ?
        );
    `;

    db.query(sql, [id, id], (err, results) => {
        if (err) {
        console.error('Erro ao buscar métricas:', err);
        return res.status(500).json({ error: 'Erro ao buscar métricas' });
        }
    
        res.json(results); // retorna array de { nome_metrica, nota }
    });

};