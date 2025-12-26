const db = require('../config/db')



exports.listarFuncionarios = (req,res) =>{
    const idEquipe = req.params.idEquipe; // ✅ importante
    const empresaId = req.session.empresa_id;
    console.log('equipe:'+idEquipe);
    console.log('empresa'+empresaId);

    if (!empresaId) return res.status(401).send('Não autorizado');

    const sql = `
        SELECT c.* 
        FROM colaborador c
        INNER JOIN equipecolaborador ec USING(id_colaborador)
        INNER JOIN equipe e USING(id_equipe)
        WHERE c.id_empresa = ? AND e.id_equipe = ?
    `;

    db.query(sql, [empresaId, idEquipe], (err, results) => {
        if (err) return res.status(500).json({ error: 'Erro no servidor' });
        if (results.length === 0) return res.status(404).json({ error: 'Funcionários não encontrados' });

        res.json(results); // ✅ retorna array JSON
    });

};