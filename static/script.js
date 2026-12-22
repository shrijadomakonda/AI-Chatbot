
async function sendMessage() {
    const input = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");

    const message = input.value.trim();

    if (message === "") return;

    // Display user message
    const userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.textContent = message;
    chatBox.appendChild(userMessage);

    input.value = "";

    // Display loading message
    const loading = document.createElement("div");
    loading.className = "bot-message";
    loading.textContent = "Thinking...";
    chatBox.appendChild(loading);

    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        loading.textContent =
            data.reply || data.error || "No response received.";

    } catch (error) {
        loading.textContent =
            "Something went wrong. Please try again.";

        console.error(error);
    }

    chatBox.scrollTop = chatBox.scrollHeight;
}


// Send message when Enter is pressed
document.getElementById("user-input").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});
