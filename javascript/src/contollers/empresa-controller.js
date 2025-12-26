const db = require('../config/db');


exports.empresa = (req,res) =>{
    const id_empresa = req.session.empresa_id;
    const dados = req.body;
    
      // Mapeamento dos campos enviados para os campos da tabela
      const camposValidos = {
        
        nome: "nomeEmpresa",
        cnpj: "cnpj",
        email: "emailCorporativo",
        telefone: "telefone",
        contexto: "contexto",
        login: "login",
        senha: "senha"
      };
    
      // Monta SET dinâmico
      const updates = [];
      const valores = [];
    
      for (const campo in dados) {
        if (camposValidos[campo]) {
          updates.push(`${camposValidos[campo]} = ?`);
          valores.push(dados[campo]);
        }
      }
    
      // Se nenhum campo válido foi enviado
      if (updates.length === 0) {
        return res.status(400).json({ error: "Nenhum campo válido enviado para atualização." });
      }
    
      // Adiciona o ID ao final
      valores.push(id_empresa);
    
      const sql = `
        UPDATE empresa
        SET ${updates.join(", ")}
        WHERE id_empresa = ?
      `;
    
      db.query(sql, valores, (err, result) => {
        if (err) {
          console.error("Erro ao atualizar empresa:", err);
          return res.status(500).json({ error: "Erro ao atualizar empresa" });
        }
    
        if (result.affectedRows === 0) {
          return res.status(404).json({ error: "Empresa não encontrada" });
        }
    
        res.json({ message: "Empresa atualizada com sucesso!" });
      });
};