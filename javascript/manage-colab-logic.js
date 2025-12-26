
async function carregarColaboradores() {
    const resp = await fetch("http://localhost:3000/colaboradores", { credentials: "include" });
    const lista = await resp.json();

    const tabela = document.getElementById("listaColaboradores");
    tabela.innerHTML = "";

    lista.forEach(col => {
        tabela.innerHTML += `
            <tr style="border-bottom:1px solid #ddd;">
                <td style="padding:12px;">${col.nome}</td>
                <td style="padding:12px;">${col.sobrenome}</td>
                <td style="padding:12px;">${col.funcao}</td>
                <td style="padding:12px;">${col.nomeEquipe}</td>
                <td style="padding:12px;">
                    <button onclick="abrirModal(${col.id_colaborador})"
                        style="background:var(--primary-color); padding:6px 15px; color:white; border:none; border-radius:6px; cursor:pointer;">
                        Ver mais
                    </button>
                </td>
            </tr>
        `;
    });
}

carregarColaboradores();


/* ========================
   MODAL DO COLABORADOR
======================== */

async function abrirModal(id) {

    const resp = await fetch(`http://localhost:3000/dadosColaborador/${id}`, { credentials: "include" });
    const col = await resp.json();

    const modal = document.createElement("div");
    modal.style = `
        position: fixed;
        top:0; left:0;
        width:100vw; height:100vh;
        background: rgba(0,0,0,0.4);
        display:flex;
        justify-content:center;
        align-items:center;
        z-index:2000;
    `;

    modal.innerHTML = `
        <div style="
            background:white;
            width:500px;
            padding:25px;
            border-radius:12px;
            box-shadow:0 4px 20px rgba(0,0,0,0.3);
            position:relative;
        ">

            <h2 style="text-align:center; color:#084298;">${col.nome} ${col.sobrenome}</h2>
            <hr style="margin: 15px 0;">

            <p><strong>Função:</strong> ${col.funcao}</p>
            <p><strong>Setor:</strong> ${col.funcao}</p>
            <p><strong>Email:</strong> ${col.email}</p>
            <p><strong>Telefone:</strong> ${col.telefone}</p>

            <hr style="margin: 15px 0;">

            <label><strong>Alterar Cargo:</strong></label>
            <select id="novoCargo" style="width:100%; padding:10px; border-radius:8px; margin-top:10px; border:1px solid #ccc;">
                <option value="">Selecione</option>
                <option value="Auxiliar Eletricista">Auxiliar Eletricista</option>
                <option value="Eletricista">Eletricista</option>
                <option value="Supervisor">Supervisor</option>
                <option value="Coordenador">Coordenador</option>
            </select>

            <div style="display:flex; justify-content:end; gap:10px; margin-top:25px;">
                <button id="saveBtn" style="padding:10px 20px; border:none; border-radius:8px; background:var(--primary-color); color:white; cursor:pointer;">Salvar</button>
                <button id="closeBtn" style="padding:10px 20px; border:none; border-radius:8px; background:#6c757d; color:white; cursor:pointer;">Fechar</button>
            </div>

        </div>
    `;

    document.body.appendChild(modal);

    // FECHAR MODAL
    modal.addEventListener("click", e => {
        if (e.target.id === "closeBtn" || e.target === modal)
            modal.remove();
    });

    // SALVAR ALTERAÇÃO
    document.getElementById("saveBtn").onclick = async () => {
        const novoCargo = document.getElementById("novoCargo").value;
        if (!novoCargo) return alert("Selecione um cargo!");

        await fetch(`http://localhost:3000/alterarCargo/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ funcao: novoCargo })
        });

        modal.remove();
        carregarColaboradores(); // Atualiza a lista

        alert("Cargo atualizado com sucesso!");
    };
}

