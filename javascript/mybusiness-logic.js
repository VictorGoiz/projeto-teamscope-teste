document.addEventListener("DOMContentLoaded", async () => {
  const id_empresa = 1; // depois substitua pelo ID real da empresa logada
  const btnSalvar = document.getElementById("btnSalvar");

  // Animação de clique
  btnSalvar.addEventListener("mousedown", () => btnSalvar.style.transform = "scale(0.95)");
  btnSalvar.addEventListener("mouseup", () => btnSalvar.style.transform = "scale(1)");

  try {
    // === Buscar dados da empresa ===
    const res = await fetch(`http://localhost:3000/empresa/${id_empresa}`);
    if (!res.ok) throw new Error("Falha ao buscar empresa");
    const empresa = await res.json();

    document.getElementById("id_empresa").value = empresa.id_empresa;
    document.getElementById("cnpj").value = empresa.cnpj || "";
    document.getElementById("nome").value = empresa.nome || "";
    document.getElementById("contexto").value = empresa.contexto || "";
    document.getElementById("email").value = empresa.email || "";
    document.getElementById("telefone").value = empresa.telefone || "";
    document.getElementById("login").value = empresa.login || "";
    document.getElementById("senha").value = empresa.senha || "";

    // === Buscar setores ===
    const resSetores = await fetch(`http://localhost:3000/setores/${id_empresa}`);
    const setores = await resSetores.json();
    const selectSetor = document.getElementById("id_setor");
    setores.forEach(s => {
      const opt = document.createElement("option");
      opt.value = s.id_setor;
      opt.textContent = s.nome;
      selectSetor.appendChild(opt);
    });

    // === Buscar cargos ===
    const resCargos = await fetch(`http://localhost:3000/cargos/${id_empresa}`);
    const cargos = await resCargos.json();
    const selectCargo = document.getElementById("id_cargo");
    cargos.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c.id_cargo;
      opt.textContent = c.nome;
      selectCargo.appendChild(opt);
    });

  } catch (err) {
    console.error("Erro ao carregar dados:", err);
  }

  // === Salvar Alterações ===
  btnSalvar.addEventListener("click", async () => {
    const dados = {
      id_empresa: document.getElementById("id_empresa").value,
      cnpj: document.getElementById("cnpj").value,
      nome: document.getElementById("nome").value,
      contexto: document.getElementById("contexto").value,
      email: document.getElementById("email").value,
      telefone: document.getElementById("telefone").value,
      login: document.getElementById("login").value,
      senha: document.getElementById("senha").value,
      id_setor: document.getElementById("id_setor").value,
      id_cargo: document.getElementById("id_cargo").value
    };

    try {
      const res = await fetch(`http://localhost:3000/empresa`, {
        method: "PUT",
        credentials: 'include',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
      });

      if (res.ok) {
        alert("✅ Informações atualizadas com sucesso!");
      } else {
        alert("⚠️ Erro ao atualizar informações.");
      }
    } catch (err) {
      console.error("Erro ao salvar empresa:", err);
    }
  });
});


