
document.querySelectorAll(".uploadForm").forEach(form => {
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const endpoint = form.dataset.endpoint; // colaboradores | setores | cargos
        const fileInput = form.querySelector('input[type="file"]');
        const mensagem = form.parentElement.querySelector(".mensagem");

        if (!fileInput.files.length) {
            mensagem.textContent = "Selecione um arquivo.";
            mensagem.style.color = "red";
            return;
        }

        const formData = new FormData();
        formData.append("file", fileInput.files[0]);

        mensagem.textContent = "Enviando...";
        mensagem.style.color = "#333";

        try {
            const response = await fetch(
                `http://localhost:5000/planilha/${endpoint}`,
                {
                    method: "POST",
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.erro || "Erro ao importar");
            }

            mensagem.textContent = data.mensagem;
            mensagem.style.color = "green";
            form.reset();

        } catch (error) {
            mensagem.textContent = error.message;
            mensagem.style.color = "red";
        }
    });
});
