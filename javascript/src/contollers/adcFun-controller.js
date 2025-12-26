const db = require('../config/db');



exports.adcFun = (req,res) =>{
    const { nome, sobrenome, funcao, email, telefone, metricas } = req.body;
      const empresaID = req.session.empresa_id;
      const idEquipe = req.params.idEquipe;
    
      if (!empresaID) return res.status(401).json({ erro: "Não autorizado" });
    
      // Inserir colaborador
      const sqlColab = `
        INSERT INTO colaborador (nome, sobrenome, funcao, email, telefone, id_empresa)
        VALUES (?, ?, ?, ?, ?, ?)
      `;
      const valoresColab = [nome, sobrenome, funcao, email, telefone, empresaID];
    
      db.query(sqlColab, valoresColab, (err, result) => {
        if (err) {
          console.error("Erro ao inserir colaborador:", err);
          return res.status(500).json({ erro: "Erro ao criar colaborador" });
        }
    
        const idColaborador = result.insertId;
    
        // Vincular à equipe
        const sqlVinculo = `
          INSERT INTO equipecolaborador (id_equipe, id_colaborador)
          VALUES (?, ?)
        `;
        db.query(sqlVinculo, [idEquipe, idColaborador], (err2) => {
          if (err2) {
            console.error("Erro ao vincular colaborador à equipe:", err2);
            return res.status(500).json({ erro: "Erro ao vincular colaborador" });
          }
    
          // Inserir métricas direto usando placeholders
          const sqlMetrica = `
            INSERT INTO metricacolaborador (metricas, id_colaborador)
            VALUES (?, ?)
          `;
          db.query(sqlMetrica, [metricas, idColaborador], (err3) => {
            if (err3) {
              console.error("Erro ao inserir métricas do colaborador:", err3);
              return res.status(500).json({ erro: "Erro ao salvar métricas" });
            }
    
            console.log(`✅ Colaborador ${idColaborador} criado e métricas inseridas`);
            res.status(201).json({
              mensagem: "Colaborador criado, vinculado e métricas registradas com sucesso!",
              idColaborador
            });
          });
        });
      });

};