import { Router } from "express";
import { findLinkByCode } from "../services/linkService.js";
import { createError } from "../middleware/errorHandler.js";

const router = Router();

router.get("/:code", (req, res) => {
  const link = findLinkByCode(req.params.code);

  if (!link) throw createError(404, "Link not found");

  res.redirect(301, link.originalUrl);
});

export default router;
