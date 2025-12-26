const db = require('../config/db');

exports.login = (req,res) => {
     const { login, senha } = req.body;
    
      if (!login || !senha) {
        return res.status(400).json({ message: 'Login e senha são obrigatórios' });
      }
    
      const sql = 'SELECT * FROM empresa WHERE login = ? AND senha = ?';
      db.query(sql, [login, senha], (err, results) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ message: 'Erro no servidor' });
        }
    
        if (results.length === 0) {
          return res.status(401).json({ message: 'Credenciais inválidas' });
        }
    
        const empresa = results[0];
    
        // 🔹 Salva o ID da empresa na sessão
        req.session.empresa_id = empresa.id_empresa;
        console.log('🔐 Sessão criada:', req.sessionID, '-> Empresa ID:', req.session.empresa_id);
    
        res.json({
          message: 'Login bem-sucedido',
          empresa_id: empresa.id_empresa
        });
      });
}
