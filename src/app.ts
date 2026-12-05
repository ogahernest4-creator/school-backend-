import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import helmet from "helmet";

const app = express();

const allowedOrigins = (process.env.FRONTEND_URL ?? "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.disable("x-powered-by");
app.use(helmet());

app.use(
  cors({
    origin: (origin, callback) => {
      // Requests from curl and server-to-server clients may not include an Origin.
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("This origin is not allowed by the API."));
    },
    credentials: true
  })
);

app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_request: Request, response: Response) => {
  response.status(200).json({
    success: true,
    message: "SchoolDesk API is running"
  });
});

app.use((_request: Request, response: Response) => {
  response.status(404).json({
    success: false,
    message: "API route not found"
  });
});

app.use(
  (error: unknown, _request: Request, response: Response, _next: NextFunction) => {
    console.error("Unhandled API error:", error);

    response.status(500).json({
      success: false,
      message: "An unexpected server error occurred"
    });
  }
);

export { app };
