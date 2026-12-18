
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const chatBox = document.getElementById("chatBox");

// Display a message in the chat area
function displayMessage(sender, message) {

    const messageElement = document.createElement("p");

    messageElement.style.margin = "12px 0";
    messageElement.style.padding = "10px";
    messageElement.style.borderRadius = "8px";

    messageElement.textContent = sender + ": " + message;

    chatBox.appendChild(messageElement);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Send message to backend
async function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") {
        alert("Please enter a message!");
        return;
    }

    displayMessage("You", message);

    userInput.value = "";

    try {

        const response = await fetch("http://127.0.0.1:8000/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        displayMessage("Dizzy", data.reply);

    } catch (error) {

        displayMessage("Dizzy", "Unable to connect to the backend.");

        console.error(error);
    }
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
