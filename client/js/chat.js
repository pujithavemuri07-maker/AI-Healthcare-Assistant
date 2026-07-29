const sendBtn = document.getElementById("sendBtn");
const micBtn = document.getElementById("micBtn");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");
const historyList = document.getElementById("historyList");
const newChatBtn = document.getElementById("newChatBtn");
const downloadBtn = document.getElementById("downloadBtn");

sendBtn.addEventListener("click", async () => {

    const message = userInput.value.trim();

    if (message === "") return;

    // User Message
    const userDiv = document.createElement("div");
    userDiv.className = "user-message";
    userDiv.innerHTML = message;
    chatBox.appendChild(userDiv);
    saveChat();
    saveHistory(message);

    userInput.value = "";

    // Temporary bot message
    const botDiv = document.createElement("div");
    botDiv.className = "bot-message";
    botDiv.innerHTML = `
<div class="spinner"></div>
<p>AI is thinking...</p>
`;
    chatBox.appendChild(botDiv);

    chatBox.scrollTop = chatBox.scrollHeight;

    try {

        const response = await fetch("http://localhost:5000/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });

        const data = await response.json();
        console.log("Frontend received:", data);

        typeEffect(botDiv, data.reply);
        setTimeout(saveChat, 500);
        speak(data.reply);
        let chats = Number(localStorage.getItem("chatCount")) || 0;
localStorage.setItem("chatCount", chats + 1);

const copyBtn = document.createElement("button");

copyBtn.innerHTML = "📋 Copy";

copyBtn.className = "copy-btn";

copyBtn.onclick = () => {

    navigator.clipboard.writeText(data.reply);

    copyBtn.innerHTML = "✅ Copied";

    setTimeout(() => {

        copyBtn.innerHTML = "📋 Copy";

    }, 2000);

};

chatBox.appendChild(copyBtn);

    } catch (error) {

        botDiv.innerHTML = "❌ Unable to connect to AI.";

        console.error(error);

    }

});
// Send message when Enter is pressed
userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        sendBtn.click();
    }
});
// New Chat Button
newChatBtn.addEventListener("click", () => {

    chatBox.innerHTML = `
        <div class="bot-message">
            Hello 👋<br><br>
            I am your AI Health Assistant.
            <br>
            How can I help you today?
        </div>
    `;

    userInput.value = "";
    localStorage.removeItem("chatHistory");
});
// Voice Input

const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

recognition.lang = "en-US";

micBtn.addEventListener("click", () => {

    recognition.start();

});

recognition.onresult = (event) => {

    userInput.value = event.results[0][0].transcript;

};
function saveHistory(message){

    const li = document.createElement("li");

    li.textContent = message;

    historyList.prepend(li);

}
function typeEffect(element, text) {

    element.innerHTML = "";

    let index = 0;

    const timer = setInterval(() => {

        element.innerHTML += text.charAt(index);

        index++;

        chatBox.scrollTop = chatBox.scrollHeight;

        if (index >= text.length) {
            clearInterval(timer);
        }

    }, 20);

}
function speak(text) {

    speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";

    speech.rate = 1;

    speech.pitch = 1;

    speech.volume = 1;

    speechSynthesis.speak(speech);

}
function saveChat(){

    localStorage.setItem("chatHistory", chatBox.innerHTML);

}
async function loadHistory() {

    const response = await fetch("http://localhost:5000/history");

    const chats = await response.json();

    historyList.innerHTML = "";

    chats.forEach(chat => {

        const li = document.createElement("li");

        li.textContent = chat.user_message;

        historyList.appendChild(li);

    });

}
window.onload = async () => {

    const saved = localStorage.getItem("chatHistory");

    if (saved) {

        chatBox.innerHTML = saved;

    }

    await loadHistory();

}
downloadBtn.addEventListener("click", () => {

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.setFont("helvetica");

    doc.setFontSize(14);

    doc.text("AI HealthCare Assistant Chat", 10, 15);

    const chatText = chatBox.innerText;

    const lines = doc.splitTextToSize(chatText, 180);

    doc.text(lines, 10, 30);

    doc.save("AI_Healthcare_Chat.pdf");

});