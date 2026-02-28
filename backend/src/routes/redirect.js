import { Router } from "express";
import { findLinkByCode } from "../services/linkService.js";
import { createError } from "../lib/createError.js";

const router = Router();

router.get("/:code", async (req, res) => {
  const link = await findLinkByCode(req.params.code);

  if (!link) throw createError(404, "Link not found");

  res.redirect(302, link.originalUrl);
});

export default router;
