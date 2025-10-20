// server.ts — Next.js + Socket.IO (polished, Windows-friendly, prod-ready)
import { createServer } from "http";
import next from "next";
import { Server as IOServer } from "socket.io";
import { setupSocket } from "@/lib/socket"; // pastikan file ini ada

// ===== Runtime config =====
const isDev = process.env.NODE_ENV !== "production";
const HOST = process.env.HOST ?? "127.0.0.1";
const PORT = Number(process.env.PORT ?? 3000);
const SOCKET_PATH = "/api/socketio";

// ===== Small helpers =====
const ts = () => new Date().toISOString();
const log = (...args: any[]) => console.log(`[${ts()}]`, ...args);

// ===== Bootstrap =====
async function createCustomServer() {
  try {
    // 1) Prepare Next App
    const nextApp = next({
      dev: isDev,
      dir: process.cwd(),
      // In prod, ensure distDir resolves correctly when using standalone/tsx
      conf: isDev ? undefined : { distDir: ".next" },
      hostname: HOST,
      port: PORT,
    });
    await nextApp.prepare();
    const handle = nextApp.getRequestHandler();

    // 2) Create HTTP server (serve Next + health endpoints)
    const server = createServer((req, res) => {
      // Health endpoints (lightweight, no Next overhead)
      if (req.url === "/healthz" || req.url === "/readyz") {
        const body = JSON.stringify({
          status: "ok",
          env: isDev ? "development" : "production",
          uptime: process.uptime().toFixed(1),
          timestamp: ts(),
        });
        res.writeHead(200, {
          "Content-Type": "application/json",
          "Cache-Control": "no-store",
        });
        res.end(body);
        return;
      }

      // IMPORTANT:
      // Biarkan Socket.IO memproses request EIO sendiri.
      // Kita cukup TIDAK meneruskan ke Next untuk path socket.io.
      if (req.url?.startsWith(SOCKET_PATH)) {
        // Jangan respond di sini—Socket.IO akan menangani.
        return;
      }

      // Default: serahkan ke Next
      handle(req, res);
    });

    // 3) Bind Socket.IO ke server HTTP
    const io = new IOServer(server, {
      path: SOCKET_PATH,
      // Untuk prod, pertimbangkan batasi origin spesifik
      cors: {
        origin: "*",
        methods: ["GET", "POST"],
      },
      transports: ["websocket", "polling"],
      pingInterval: 25000,
      pingTimeout: 20000,
      serveClient: isDev, // di prod biasanya false untuk menghemat
    });

    // Hook your channels / events
    setupSocket(io);

    // 4) Start server
    server.listen(PORT, HOST, () => {
      log(`🚀 Next ready at http://${HOST}:${PORT} (${isDev ? "dev" : "prod"})`);
      log(`🔌 Socket.IO on ws://${HOST}:${PORT}${SOCKET_PATH}`);
    });

    // 5) Graceful shutdown
    const shutdown = async (signal: string) => {
      try {
        log(`🛑 Received ${signal}, shutting down gracefully...`);
        // Stop accepting new connections
        server.close((err) => {
          if (err) {
            console.error(err);
          }
        });
        // Close Socket.IO
        await new Promise<void>((resolve) => {
          try {
            io.close(() => resolve());
          } catch {
            resolve();
          }
        });
        log("✅ Server closed. Bye!");
        process.exit(0);
      } catch (e) {
        console.error("❌ Error during shutdown:", e);
        process.exit(1);
      }
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("uncaughtException", (err) => {
      console.error("❌ Uncaught exception:", err);
      shutdown("uncaughtException");
    });
    process.on("unhandledRejection", (reason) => {
      console.error("❌ Unhandled rejection:", reason);
      shutdown("unhandledRejection");
    });
  } catch (err) {
    console.error("❌ Server startup error:", err);
    process.exit(1);
  }
}

// Start!
createCustomServer();
