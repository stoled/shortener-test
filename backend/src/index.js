import express from "express";
import cors from "cors";

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL ?? "http://localhost:5173",
}));

app.use(express.json());


app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// TODO: подключить роуты
// app.use("/api/links", linksRouter);
// app.use("/", redirectRouter);

const PORT = process.env.PORT ?? 3001;

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
