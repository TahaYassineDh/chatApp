const socket = new WebSocket("ws://localhost:8080");

const chatBox = document.getElementById("chatBox");
const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");

socket.onopen = () => {
  console.log("Connected to server");
};

socket.onmessage = (event) => {
  console.log(`Received message: ${event.data}`);
  const msgDiv = document.createElement("div");
  msgDiv.className = "message receiver";
  msgDiv.innerText = event.data;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
};

socket.onerror = (error) => {
  console.error("WebSocket error:", error);
};

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = messageInput.value.trim();
  if (msg) {
    const msgDiv = document.createElement("div");
    msgDiv.className = "message sender ms-auto";
    msgDiv.innerText = msg;
    socket.send(msg);
    console.log("Message sent");
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    messageInput.value = "";
  }
});
