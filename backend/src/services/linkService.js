import { nanoid } from "nanoid";
import { linkRepository } from "../repositories/linkRepository.js";
import { fetchMetadata } from "./metaService.js";

export async function createLink(originalUrl) {
  const existing = await linkRepository.findByUrl(originalUrl);
  if (existing) return existing;

  const metadata = await fetchMetadata(originalUrl);

  return linkRepository.save({
    shortCode: nanoid(7),
    originalUrl,
    ogTitle: metadata.ogTitle ?? null,
    ogDescription: metadata.ogDescription ?? null,
    ogImage: metadata.ogImage ?? null,
  });
}

export async function findLinkByCode(shortCode) {
  const link = await linkRepository.findByCode(shortCode);
  if (!link) return null;

  linkRepository.incrementClicks(shortCode).catch((err) => {
    console.error(`Failed to increment clicks for ${shortCode}:`, err);
  });

  return link;
}

export function getRecentLinks(limit = 20) {
  return linkRepository.findRecent(limit);
}
