import express from "express";
import cors from "cors";
import linksRouter from "./routes/links.js";
import redirectRouter from "./routes/redirect.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL ?? "http://localhost:5173",
  }),
);

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/links", linksRouter);
app.use("/", redirectRouter);

app.use(errorHandler);

const PORT = process.env.PORT ?? 3001;

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
