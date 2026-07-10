const chatBox = document.getElementById("chat-box");
const promptInput = document.getElementById("prompt-input");
const sendBtn = document.getElementById("send-btn");

let waitingForResponse = false;

function createMessage(text, sender) {
  const message = document.createElement("div");
  message.className = `message ${sender}`;

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  message.appendChild(bubble);

  chatBox.appendChild(message);

  chatBox.scrollTop = chatBox.scrollHeight;

  return message;
}

function createTypingIndicator() {
  const message = document.createElement("div");
  message.className = "message ai";
  message.id = "typing-message";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = "Thinking...";

  message.appendChild(bubble);

  chatBox.appendChild(message);

  chatBox.scrollTop = chatBox.scrollHeight;
}

function removeTypingIndicator() {
  const typing = document.getElementById("typing-message");

  if (typing) {
    typing.remove();
  }
}

async function sendMessage() {
  if (waitingForResponse) return;

  const prompt = promptInput.value.trim();

  if (prompt === "") {
    showError("Empty Message", "Please enter a question.");
    return;
  }

  createMessage(prompt, "user");

  promptInput.value = "";

  waitingForResponse = true;

  sendBtn.disabled = true;
  sendBtn.textContent = "Thinking...";

  createTypingIndicator();

  try {
    const response = await fetch("https://financz-backend.onrender.com/api/ai", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        prompt: prompt,

        transactions: getTransactions(),

        balance: getBalance(),

        income: getTotalIncome(),

        expenses: getTotalExpenses(),

        settings: getSettings(),
      }),
    });

    const raw = await response.text();
    console.log("Server Response:", raw);
    const data = raw ? JSON.parse(raw) : {};

    removeTypingIndicator();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    createMessage(data.text, "ai");
  } catch (error) {
    removeTypingIndicator();

    showError("AI Error", error.message);

    console.error(error);
  }

  waitingForResponse = false;

  sendBtn.disabled = false;
  sendBtn.textContent = "Send";
}

sendBtn.addEventListener("click", sendMessage);

promptInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();

    sendMessage();
  }
});

document.querySelectorAll(".prompt-card").forEach((button) => {
  button.addEventListener("click", function () {
    promptInput.value = this.textContent.trim();

    sendMessage();
  });
});
