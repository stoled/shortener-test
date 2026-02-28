import { Router } from "express";
import { z } from "zod";
import { createLink, getRecentLinks } from "../services/linkService.js";
import { serializeLink } from "../dto/linkDto.js";

const router = Router();

const createLinkSchema = z.object({
  url: z.url({ error: "Must be a valid URL" }),
});

const getBaseUrl = (req) =>
  process.env.BASE_URL ?? `${req.protocol}://${req.get("host")}`;

router.post("/", async (req, res) => {
  const { url } = createLinkSchema.parse(req.body);

  const link = await createLink(url);
  res.status(201).json(serializeLink(link, getBaseUrl(req)));
});

router.get("/", async (req, res) => {
  const links = await getRecentLinks(20);
  const baseUrl = getBaseUrl(req);

  res.json(links.map((l) => serializeLink(l, baseUrl)));
});

export default router;
