const db = require('../config/db');
const { param } = require('../routes/login');



exports.listarEquipes = (req,res) =>{
    const empresaId = req.session.empresa_id;
    
      if (!empresaId) {
        return res.status(401).json({ message: 'Não autorizado: sessão vazia' });
      }
    
      const sql = 'SELECT * FROM equipe WHERE id_empresa = ?';
      db.query(sql, [empresaId], (err, results) => {
        if (err) return res.status(500).json({ error: 'Erro ao buscar equipes' });
        res.json(results);
      });

};