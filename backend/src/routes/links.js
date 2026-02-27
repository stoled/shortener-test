import { Router } from "express";
import { z } from "zod";
import { createLink, getRecentLinks } from "../services/linkService.js";
import { serializeLink } from "../dto/linkDto.js";

const router = Router();

const createLinkSchema = z.object({
  url: z.url({ error: "Must be a valid URL" }),
});

router.post("/", async (req, res) => {
  const { url } = createLinkSchema.parse(req.body);

  const link = await createLink(url);
  const baseUrl =
    process.env.BASE_URL ?? `${req.protocol}://${req.get("host")}`;

  res.status(201).json(serializeLink(link, baseUrl));
});

router.get("/", async (req, res) => {
  const baseUrl =
    process.env.BASE_URL ?? `${req.protocol}://${req.get("host")}`;
  const links = await getRecentLinks(20);

  res.json(links.map((l) => serializeLink(l, baseUrl)));
});

export default router;
