import "dotenv/config";
import { app } from "./app.js";

const port = Number(process.env.PORT ?? 4000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be a valid TCP port number.");
}

const server = app.listen(port, "0.0.0.0", () => {
  console.log(`SchoolDesk API listening on http://localhost:${port}`);
});

const shutdown = (signal: string) => {
  console.log(`${signal} received. Closing the API server...`);

  server.close((error) => {
    if (error) {
      console.error("Error while closing the server:", error);
      process.exit(1);
    }

    process.exit(0);
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
