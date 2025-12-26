const db = require('../config/db');
const openai = require('../config/openai');


exports.ia = (req,res) =>{

    const pergunta = req.query.q;
    console.log(pergunta)
    const id_empresa = req.session.empresa_id;

    if (!pergunta) {
        return res.status(400).json({ erro: "Pergunta não informada." });
    }

    // SELECT único — Situação geral da empresa
    const query = `
        SELECT *
        FROM empresa
        LEFT JOIN equipe ON equipe.id_empresa = empresa.id_empresa
        LEFT JOIN equipecolaborador ON equipecolaborador.id_equipe = equipe.id_equipe
        LEFT JOIN colaborador ON colaborador.id_colaborador = equipecolaborador.id_colaborador
        LEFT JOIN avaliacao ON avaliacao.id_colaborador = colaborador.id_colaborador
        LEFT JOIN avaliacaometricas ON avaliacaometricas.id_avaliacao = avaliacao.id_avaliacao
        WHERE empresa.id_empresa = ?;
    `;

    db.query(query,[id_empresa], (err, dados) => {
        if (err) {
        console.error("Erro ao buscar dados:", err);
        return res.status(500).json({ erro: "Erro ao buscar dados da empresa." });
        }

        // Monta um contexto simples para IA
        const contexto = `
        Você é um assistente de análise empresarial.

        O usuário perguntou: "${pergunta}"

        Aqui estão os dados brutos da empresa:
        ${JSON.stringify(dados, null, 2)}

        Com base nesses dados:
        - Analise o rendimento das equipes, colaboradores e métricas.
        - Identifique se há queda ou melhora no desempenho.
        - Responda APENAS o que o usuário perguntou.
        - Dê respostas bem curtas, simples e objetivas.
        - Ao ser perguntado de forma especifa, responder somente as avaliacoes atuais(ultimo registro)
        `;

        // Chamada para IA
        openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            { role: "system", content: "Você é um analisador de desempenho empresarial." },
            { role: "user", content: contexto }
        ],
        temperature: 0.5
        })
        .then((respostaIA) => {
        const respostaTexto = respostaIA.choices[0].message.content;

        res.json({
            resposta: respostaTexto
        });
        })
        .catch((err2) => {
        console.error("Erro IA:", err2);
        res.status(500).json({ erro: "Erro ao processar IA." });
        });
    });

};