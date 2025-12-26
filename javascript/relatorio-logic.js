


/*
document.addEventListener("DOMContentLoaded", () => {
    const btnGerar = document.getElementById("gerarRelatorio");

    btnGerar.addEventListener("click", () => {
        // -------------------------------
        // 🔹 Criação do overlay e modal
        // -------------------------------
        const overlay = document.createElement("div");
        overlay.classList.add("overlay-fun");

        const modal = document.createElement("div");
        modal.classList.add("modal-fun");
        modal.style.maxWidth = "600px";

        modal.innerHTML = `
            <button class="fechar-modal"><i class="bi bi-x-circle"></i></button>
            <h3>Gerar Relatório</h3>

            <label><strong>Nome do Relatório:</strong></label>
            <input type="text" id="nomeRelatorioModal" style="width:100%;padding:8px;margin-bottom:10px;border:1px solid #ccc;border-radius:6px;">

            <label><strong>Período de Referência:</strong></label>
            <div style="display:flex; gap:10px; margin-bottom:15px;">
                <input type="date" id="dataInicio" style="flex:1; padding:8px; border:1px solid #ccc; border-radius:6px;">
                <input type="date" id="dataFim" style="flex:1; padding:8px; border:1px solid #ccc; border-radius:6px;">
            </div>

            <label><strong>Enviar relatório por email:</strong></label>
            <input type="email" id="emailRelatorio" placeholder="email@exemplo.com" style="width:100%;padding:8px;margin-bottom:15px;border:1px solid #ccc;border-radius:6px;">

            <label><strong>Observações:</strong></label>
            <textarea id="observacoesRelatorio" style="width:100%;height:60px;padding:8px;margin-bottom:15px;border:1px solid #ccc;border-radius:6px;"></textarea>

            <div style="display:flex; justify-content:space-between; margin-top:20px;">
                <button id="gerarImprimir" style="background:#0d6efd;color:white;border:none;border-radius:6px;padding:8px 15px;cursor:pointer;">Gerar Relatório</button>
                <button id="fecharModalRelatorio" style="background:#999;color:white;border:none;border-radius:6px;padding:8px 15px;cursor:pointer;">Fechar</button>
            </div>

            <!-- Espaço para mensagem de carregamento -->
            <div id="statusProcesso" style="margin-top:20px; text-align:center; color:#555;"></div>
        `;

        overlay.appendChild(modal);
        document.body.appendChild(overlay);

        // -------------------------------
        // 🔹 Fechar modal
        // -------------------------------
        modal.querySelector(".fechar-modal").addEventListener("click", () => overlay.remove());
        modal.querySelector("#fecharModalRelatorio").addEventListener("click", () => overlay.remove());

        // -------------------------------
        // 🔹 Evento do botão "Gerar"
        // -------------------------------
        modal.querySelector("#gerarImprimir").addEventListener("click", async () => {
            const nome = document.getElementById("nomeRelatorioModal").value.trim();
            const inicio = document.getElementById("dataInicio").value;
            const fim = document.getElementById("dataFim").value;
            const email = document.getElementById("emailRelatorio").value.trim();
            const obs = document.getElementById("observacoesRelatorio").value.trim();
            const id = 27; // Exemplo fixo — depois você pode passar o ID real

            if (!nome || !inicio || !fim) {
                alert("Preencha o nome do relatório e o período de referência!");
                return;
            }

            const inicioFormatado = inicio.split("-").reverse().join("/");
            const fimFormatado = fim.split("-").reverse().join("/");

            const dados = { nome, inicio: inicioFormatado, fim: fimFormatado, email, obs };

            // Exibe mensagem de carregamento
            const statusDiv = document.getElementById("statusProcesso");
            statusDiv.innerHTML = `<div style="color:#0d6efd;"><i class="bi bi-arrow-repeat spin"></i> Gerando relatório, aguarde...</div>`;

            // Aplica estilo de animação simples
            const style = document.createElement("style");
            style.textContent = `
                .spin { display:inline-block; animation:spin 1s linear infinite; }
                @keyframes spin { from { transform:rotate(0deg);} to { transform:rotate(360deg);} }
            `;
            document.head.appendChild(style);

            try {
                // Faz a requisição POST
                const res = await fetch(`http://localhost:3000/gerarRelatorio/${id}`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(dados)
                });

                const resposta = await res.json();

                // Exibe a resposta da IA no modal
                statusDiv.innerHTML = `
                    <h4 style="margin-top:15px;">✅ Análise de Desempenho</h4>
                    <pre style="text-align:left; background:#f8f9fa; padding:10px; border-radius:8px; max-height:200px; overflow:auto;">
${resposta.analiseIA || "Não foi possível gerar a análise."}
                    </pre>
                `;
            } catch (erro) {
                console.error("Erro ao enviar dados:", erro);
                statusDiv.innerHTML = `<div style="color:red;">❌ Erro ao gerar relatório!</div>`;
            }
        });
    });
});

*/

document.addEventListener("DOMContentLoaded", () => {
    const btnGerar = document.getElementById("gerarRelatorio");

    btnGerar.addEventListener("click", () => {
        const overlay = document.createElement("div");
        overlay.classList.add("overlay-fun");

        const modal = document.createElement("div");
        modal.classList.add("modal-fun");
        modal.style.maxWidth = "600px";

        modal.innerHTML = `
            <button class="fechar-modal"><i class="bi bi-x-circle"></i></button>
            <h3>Gerar Relatório</h3>

            <label><strong>Nome do Relatório:</strong></label>
            <input type="text" id="nomeRelatorioModal" style="width:100%;padding:8px;margin-bottom:10px;border:1px solid #ccc;border-radius:6px;">

            <label><strong>Período de Referência:</strong></label>
            <div style="display:flex; gap:10px; margin-bottom:15px;">
                <input type="date" id="dataInicio" style="flex:1; padding:8px; border:1px solid #ccc; border-radius:6px;">
                <input type="date" id="dataFim" style="flex:1; padding:8px; border:1px solid #ccc; border-radius:6px;">
            </div>

            <label><strong>Enviar relatório por email:</strong></label>
            <input type="email" id="emailRelatorio" placeholder="email@exemplo.com" style="width:100%;padding:8px;margin-bottom:15px;border:1px solid #ccc;border-radius:6px;">

            <label><strong>Observações:</strong></label>
            <textarea id="observacoesRelatorio" style="width:100%;height:60px;padding:8px;margin-bottom:15px;border:1px solid #ccc;border-radius:6px;"></textarea>

            <div style="display:flex; justify-content:space-between; margin-top:20px;">
                <button id="gerarImprimir" style="background:#0d6efd;color:white;border:none;border-radius:6px;padding:8px 15px;cursor:pointer;">Gerar Relatório</button>
                <button id="fecharModalRelatorio" style="background:#999;color:white;border:none;border-radius:6px;padding:8px 15px;cursor:pointer;">Fechar</button>
            </div>

            <div id="statusProcesso" style="margin-top:20px; text-align:center; color:#555;"></div>
        `;

        overlay.appendChild(modal);
        document.body.appendChild(overlay);

        modal.querySelector(".fechar-modal").addEventListener("click", () => overlay.remove());
        modal.querySelector("#fecharModalRelatorio").addEventListener("click", () => overlay.remove());

        modal.querySelector("#gerarImprimir").addEventListener("click", async () => {
            const nome = document.getElementById("nomeRelatorioModal").value.trim();
            const inicio = document.getElementById("dataInicio").value;
            const fim = document.getElementById("dataFim").value;
            const email = document.getElementById("emailRelatorio").value.trim();
            const obs = document.getElementById("observacoesRelatorio").value.trim();
          

            if (!nome || !inicio || !fim) {
                alert("Preencha o nome do relatório e o período de referência!");
                return;
            }

            const inicioFormatado = inicio.split("-").reverse().join("/");
            const fimFormatado = fim.split("-").reverse().join("/");

            const dados = { nome, inicio: inicioFormatado, fim: fimFormatado, email, obs };

            const statusDiv = document.getElementById("statusProcesso");
            statusDiv.innerHTML = `<div style="color:#0d6efd;"><i class="bi bi-arrow-repeat spin"></i> Gerando relatório, aguarde...</div>`;

            const style = document.createElement("style");
            style.textContent = `
                .spin { display:inline-block; animation:spin 1s linear infinite; }
                @keyframes spin { from { transform:rotate(0deg);} to { transform:rotate(360deg);} }
            `;
            document.head.appendChild(style);

            try {
                const res = await fetch(`http://localhost:3000/gerarRelatorio/${id}`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(dados)
                });

                const resposta = await res.json();

                const textoRelatorio = resposta.analiseIA || "Não foi possível gerar a análise.";

                // Exibe o nome do relatório e o botão de download do PDF
                statusDiv.innerHTML = `
                    <h4 style="margin-top:15px;">✅ Relatório Gerado com Sucesso</h4>
                    <p><strong>Nome:</strong> ${nome}</p>
                    <button id="baixarPDF" style="background:#198754;color:white;border:none;border-radius:6px;padding:8px 15px;cursor:pointer;">
                        📄 Baixar PDF
                    </button>
                `;

                // Evento do botão de gerar PDF
                // Evento do botão de gerar PDF
                document.getElementById("baixarPDF").addEventListener("click", () => {
                    const { jsPDF } = window.jspdf;
                    const doc = new jsPDF("p", "mm", "a4"); // formato padrão A4
                    const titulo = `Relatório: ${nome}`;
                    const periodo = `Período: ${inicioFormatado} até ${fimFormatado}`;
                    const observacoes = `Observações: ${obs || "Nenhuma"}`;
                    const analise = textoRelatorio;

                    const margemEsq = 10;
                    let y = 20;
                    const alturaMax = 270; // Altura útil da página A4
                    const alturaLinha = 7; // Espaço entre linhas

                    doc.setFont("helvetica", "bold");
                    doc.setFontSize(16);
                    doc.text(titulo, margemEsq, y);

                    y += 10;
                    doc.setFontSize(12);
                    doc.setFont("helvetica", "normal");
                    doc.text(periodo, margemEsq, y);

                    y += 10;
                    doc.text(observacoes, margemEsq, y);

                    y += 15;
                    doc.setFont("helvetica", "bold");
                    doc.text("Análise de Desempenho:", margemEsq, y);

                    y += 10;
                    doc.setFont("helvetica", "normal");

                    // 🔹 Quebra o texto em linhas automáticas
                    const linhas = doc.splitTextToSize(analise, 180);

                    // 🔹 Percorre linha por linha e quebra página quando precisar
                    linhas.forEach((linha) => {
                        if (y + alturaLinha > alturaMax) {
                            doc.addPage();
                            y = 20; // reinicia o Y no topo da nova página
                        }
                        doc.text(linha, margemEsq, y);
                        y += alturaLinha;
                    });

                    // 🔹 Adiciona rodapé com número da página
                    const totalPages = doc.internal.getNumberOfPages();
                    for (let i = 1; i <= totalPages; i++) {
                        doc.setPage(i);
                        doc.setFontSize(10);
                        doc.text(`Página ${i} de ${totalPages}`, 180, 290);
                    }

                    // 🔹 Salva o arquivo
                    doc.save(`${nome}.pdf`);
                });


            } catch (erro) {
                console.error("Erro ao enviar dados:", erro);
                statusDiv.innerHTML = `<div style="color:red;">❌ Erro ao gerar relatório!</div>`;
            }
        });
    });
});
