import { Router } from "express";
import { z } from "zod";
import { createLink, getRecentLinks } from "../services/linkService.js";
import { createError } from "../middleware/errorHandler.js";

const router = Router();

const createLinkSchema = z.object({
  url: z.string({ error: "URL is required" }).trim().url("Must be a valid URL"),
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
  const links = getRecentLinks(20);

  res.json(links.map((l) => serializeLink(l, baseUrl)));
});

function serializeLink(link, baseUrl) {
  return {
    id: link.id,
    shortCode: link.shortCode,
    shortUrl: `${baseUrl}/${link.shortCode}`,
    originalUrl: link.originalUrl,
    meta: {
      title: link.ogTitle,
      description: link.ogDescription,
      image: link.ogImage,
    },
    clicks: link.clicks,
    createdAt: link.createdAt,
  };
}

export default router;
