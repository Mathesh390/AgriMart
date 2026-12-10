import "dotenv/config";
import dns from "dns";
import { createServer } from "node:http";
import { Server } from "socket.io";
import app, { allowedOrigins } from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";
import { writeAuditLog, writeErrorLog } from "./config/logger.js";

dns.setDefaultResultOrder("ipv4first");

const PORT = process.env.PORT ;

const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: allowedOrigins,
    credentials: true,
  },
});

io.use(socketAuth);

io.on("connection", (socket) => {
  writeAuditLog("SOCKET_CONNECTED", {
    userId: socket.user.id,
    role: socket.user.role,
    socketId: socket.id,
  });

  socket.emit("activity:new", {
    id: Date.now(),
    text: `Connected to AgriMart live workspace (${socket.user.role || "user"})`,
    time: new Date().toLocaleTimeString(),
  });

  socket.on("chat:message", (msg) => {
    const cleanMsg = String(msg || "").trim();
    if (!cleanMsg) {
      return;
    }

    const payload = {
      id: Date.now() + Math.random(),
      senderId: socket.user.id,
      role: socket.user.role || "member",
      message: cleanMsg,
      time: new Date().toLocaleTimeString(),
    };

    writeAuditLog("CHAT_NOTIFICATION", {
      userId: socket.user.id,
      role: socket.user.role,
      message: cleanMsg,
    });

    io.emit("chat:message", payload);
    io.emit("activity:new", {
      id: Date.now() + Math.random(),
      text: `${socket.user.role || "User"} sent notification: "${cleanMsg}"`,
      time: payload.time,
    });
  });

  socket.on("disconnect", () => {
    writeAuditLog("SOCKET_DISCONNECTED", {
      userId: socket.user.id,
      socketId: socket.id,
    });
  });
});

app.set("io", io);

async function startServer() {
  try {
    await connectDB();

    httpServer.listen(PORT, "0.0.0.0", () => {
      console.log(`AgriMart backend running on port ${PORT}`);
      writeAuditLog("SERVER_STARTED", { port: PORT });
    });
  } catch (error) {
    console.log(error.message);
    writeErrorLog("SERVER_START_ERROR", { error: error.message });
  }
}

startServer();