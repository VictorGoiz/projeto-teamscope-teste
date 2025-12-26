const db = require('../config/db');
const openai = require('../config/openai');


exports.gerarRelatorio = (req,res) =>{

const { nome, inicio, fim, email, obs } = req.body;
  const idcolab = req.params.id;

  const iniciof = inicio.split("/").reverse().join("-");
  const fimf = fim.split("/").reverse().join("-");
  console.log(idcolab)
  console.log(idcolab)

  // 1️⃣ Primeira Query — Dados gerais
  const query1 = `
    SELECT colaborador.nome, colaborador.sobrenome, nome_relatorio, descricao, avaliacao_final, qtd_tarefas
    FROM colaborador
    INNER JOIN avaliacao USING(id_colaborador)
    WHERE DATE(data) BETWEEN ? AND ?
      AND id_colaborador = ?;
  `;

  db.query(query1, [iniciof, fimf, idcolab], (err1, dadosGerais) => {
    if (err1) {
      console.error("Erro ao buscar dados gerais:", err1);
      return res.status(500).json({ erro: "Erro ao buscar dados gerais." });
    }

    // 2️⃣ Segunda Query — Métricas detalhadas
    const query2 = `
      SELECT tipo, nome_metrica, nota, DATE(data) AS data
      FROM avaliacaometricas
      INNER JOIN avaliacao USING(id_avaliacao)
      WHERE id_colaborador = ?
        AND DATE(data) BETWEEN ? AND ?;
    `;

    db.query(query2, [idcolab, iniciof, fimf], (err2, metricas) => {
      if (err2) {
        console.error("Erro ao buscar métricas:", err2);
        return res.status(500).json({ erro: "Erro ao buscar métricas." });
      }

      // 3️⃣ Terceira Query — Dados da equipe do colaborador
      const query3 = `
        SELECT e.nomeEquipe, e.metricasEquipe, e.descricao
        FROM equipe e
        INNER JOIN equipecolaborador ec USING(id_equipe)
        INNER JOIN colaborador c USING(id_colaborador)
        WHERE c.id_colaborador = ?;
      `;

      db.query(query3, [idcolab], (err3, equipeDados) => {
        if (err3) {
          console.error("Erro ao buscar dados da equipe:", err3);
          return res.status(500).json({ erro: "Erro ao buscar dados da equipe." });
        }
        

        // 4️⃣ Monta o contexto para a IA
        const contexto = `
          Gere um texto de análise personalizada do desempenho de um colaborador.

          🔹 Nome do relatório: ${nome}
          🔹 Período avaliado: ${inicio} até ${fim}
          🔹 Observações gerais: ${obs || "Nenhuma"}

          🔸 Dados gerais:
          ${JSON.stringify(dadosGerais, null, 2)}

          🔸 Métricas detalhadas:
          ${JSON.stringify(metricas, null, 2)}

          🔸 Dados da equipe do colaborador:
          ${JSON.stringify(equipeDados, null, 2)}

          Com base nesses dados:
          - Descreva brevemente a situação geral do colaborador e de sua equipe.
          - Destaque pontos fortes e resultados notáveis.
          - Aponte áreas que podem ser aprimoradas.
          - Faça recomendações práticas e construtivas.
        `;

        // 5️⃣ Chamada à IA
        openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: "Você é um assistente de RH ou líder de equipe que analisa desempenhos." },
            { role: "user", content: contexto }
          ],
          temperature: 0.7
        })
        .then((respostaIA) => {
          const textoAnalise = respostaIA.choices[0].message.content;

          // 6️⃣ Retorna tudo ao front
          res.json({
            status: "sucesso",
            mensagem: "Relatório gerado com sucesso!",
            dadosGerais,
            metricas,
            equipeDados,
            analiseIA: textoAnalise
          });
        })
        .catch((err4) => {
          console.error("Erro ao gerar análise da IA:", err4);
          res.status(500).json({ erro: "Erro ao gerar análise da IA." });
        });
      });
    });
  });


}
