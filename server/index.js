const WebSocket = require("ws");
const server = new WebSocket.Server({ port: 8080 });

const connectedClients = new Map();
let clientIdCounter = 1;

server.on("connection", (socket) => {
  const clientId = clientIdCounter++;
  connectedClients.set(clientId, socket);
  console.log("New connection with ID:", clientId);

  socket.on("message", (message) => {
    console.log(`Received message from client ${clientId}: ${message}`);
    text = message.toString();
    for (const [otherId, otherSocket] of connectedClients.entries()) {
      if (otherId !== clientId) {
        otherSocket.send(text);
      }
    }
  });

  socket.on("close", () => {
    connectedClients.delete(clientId);
    console.log(`Client ${clientId} disconnected`);
  });

  socket.on("error", (error) => {
    console.error(`Error from client ${clientId}:`, error);
  });
});
