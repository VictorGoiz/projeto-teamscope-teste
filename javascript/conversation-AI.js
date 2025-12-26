const chatArea = document.getElementById("chat-area");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");

function addMessage(text, sender) {
    const msg = document.createElement("div");
    msg.textContent = text;

    msg.style.padding = "10px";
    msg.style.borderRadius = "8px";
    msg.style.maxWidth = "75%";

    if (sender === "user") {
        msg.style.alignSelf = "flex-end";
        msg.style.background = "var(--primary-color)";
        msg.style.color = "white";
    } else {
        msg.style.alignSelf = "flex-start";
        msg.style.background = "#e9ecef";
    }

    chatArea.appendChild(msg);
    chatArea.scrollTop = chatArea.scrollHeight;
}

chatSend.addEventListener("click", () => {
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, "user");
    chatInput.value = "";

    // Aqui entra o fetch() futuramente
    setTimeout(() => {
        addMessage("Exemplo de resposta automática!", "bot");
    }, 600);
});
