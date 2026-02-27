export function errorHandler(err, _req, res, _next) {
  console.error(err);

  if (err.name === "ZodError") {
    return res.status(400).json({
      error: err.issues[0].message,
    });
  }

  const status = err.status ?? err.statusCode ?? 500;
  const message = err.message ?? "Internal server error";

  res.status(status).json({ error: message });
}
