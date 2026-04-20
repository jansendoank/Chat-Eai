const API_KEY = "AIzaSyDA2TXu-PVxoKOmAbGmYj50zAhHj_0xa6c";
const chatBox = document.getElementById("chatBox");
const input = document.getElementById("userInput");

function addMessage(text, sender) {
  const div = document.createElement("div");
  div.classList.add("message", sender);
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
  const text = input.value;
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  addMessage("Typing...", "bot");

  try {
    const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + API_KEY, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text }] }]
      })
    });

    const data = await res.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response";

    chatBox.lastChild.remove();
    addMessage(reply, "bot");

  } catch (err) {
    chatBox.lastChild.remove();
    addMessage("Error: " + err.message, "bot");
  }
}

document.getElementById("sendBtn").onclick = sendMessage;
input.addEventListener("keypress", e => {
  if (e.key === "Enter") sendMessage();
});

document.getElementById("clearBtn").onclick = () => {
  chatBox.innerHTML = "";
};
