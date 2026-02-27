export function errorHandler(err, req, res, next) {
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

export function createError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}
