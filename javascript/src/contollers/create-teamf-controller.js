const db = require('../config/db');


exports.createTeamf = (req,res) =>{
    const { nomeEquipe, nomeLider, metricas, descricao } = req.body;
      const empresaId = req.session.empresa_id;
      console.log('oi to aqui')
    
      if (!nomeEquipe || !nomeLider) {
        return res.status(400).json({ erro: 'Campos obrigatórios faltando' });
      }
    
      const sql = 'INSERT INTO equipe (nomeEquipe, nomeLider, metricasEquipe, descricao, id_empresa) VALUES (?, ?, ?, ?, ?)';
      const valores = [nomeEquipe, nomeLider, metricas, descricao, empresaId];
    
      db.query(sql, valores, (err, result) => {
        if (err) {
          console.error('Erro ao inserir equipe:', err);
          return res.status(500).json({ erro: 'Erro ao criar equipe' });
        }
    
        console.log('Equipe criada com sucesso:', result.insertId);
        res.status(201).json({ mensagem: 'Equipe criada com sucesso!', id: result.insertId });
      });

};