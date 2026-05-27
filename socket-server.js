const http = require("http");
const { Server } = require("socket.io");

const PORT = Number(process.env.SOCKET_PORT || 3001);
const APP_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found" }));
});

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {
  socket.on("join_trade_room", ({ tradeId, userId }) => {
    if (!tradeId || !userId) return;
    socket.join(tradeId);
    socket.to(tradeId).emit("presence_update", { userId, online: true, tradeId });
  });

  socket.on("leave_trade_room", ({ tradeId, userId }) => {
    if (!tradeId || !userId) return;
    socket.leave(tradeId);
    socket.to(tradeId).emit("presence_update", { userId, online: false, tradeId });
  });

  socket.on("chat_message", async (payload) => {
    if (!payload?.tradeId || !payload?.senderId || !payload?.body) return;

    let message = {
      id: `m_${Date.now()}`,
      tradeId: payload.tradeId,
      senderId: payload.senderId,
      body: payload.body,
      imageUrl: payload.imageUrl || undefined,
      sentAt: new Date().toISOString()
    };

    try {
      const response = await fetch(`${APP_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          tradeId: payload.tradeId,
          senderId: payload.senderId,
          body: payload.body,
          imageUrl: payload.imageUrl
        })
      });

      if (response.ok) {
        const result = await response.json();
        if (result?.data) {
          message = result.data;
        }
      }
    } catch {
      // Socket still emits transient messages if API persistence is unavailable.
    }

    io.to(payload.tradeId).emit("chat_message", message);
  });

  socket.on("typing_start", ({ tradeId, userId }) => {
    if (!tradeId || !userId) return;
    socket.to(tradeId).emit("typing_start", { tradeId, userId });
  });

  socket.on("typing_stop", ({ tradeId, userId }) => {
    if (!tradeId || !userId) return;
    socket.to(tradeId).emit("typing_stop", { tradeId, userId });
  });

  socket.on("message_read", async ({ tradeId, messageId, readerId }) => {
    if (!tradeId || !messageId || !readerId) return;

    let readAt = new Date().toISOString();

    try {
      const response = await fetch(`${APP_URL}/api/chat/read`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ messageId, readerId })
      });

      if (response.ok) {
        const result = await response.json();
        if (result?.data?.readAt) {
          readAt = result.data.readAt;
        }
      }
    } catch {
      // Keep read receipt broadcast best-effort if DB endpoint is unavailable.
    }

    socket.to(tradeId).emit("message_read", { tradeId, messageId, readerId, readAt });
  });

  socket.on("disconnecting", () => {
    // Keep room-based presence simple; clients re-sync on reconnect.
  });
});

server.listen(PORT, () => {
  console.log(`Socket server listening on http://localhost:${PORT}`);
});