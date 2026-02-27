import { nanoid } from "nanoid";
import { fetchMetadata } from "./metaService.js";

// TODO: Временное in-memory хранилище — заменть на Prisma
// Map<shortCode, Link>
const db = new Map();

/**
 * @typedef {Object} Link
 * @property {string} id
 * @property {string} shortCode
 * @property {string} originalUrl
 * @property {string|null} ogTitle
 * @property {string|null} ogDescription
 * @property {string|null} ogImage
 * @property {number} clicks
 * @property {Date} createdAt
 */

export async function createLink(originalUrl) {
  const existing = [...db.values()].find((l) => l.originalUrl === originalUrl);
  if (existing) return existing;

  const [metadata, shortCode] = await Promise.all([
    fetchMetadata(originalUrl),
    Promise.resolve(nanoid(7)),
  ]);

  const link = {
    id: nanoid(),
    shortCode,
    originalUrl,
    ogTitle: metadata.ogTitle ?? null,
    ogDescription: metadata.ogDescription ?? null,
    ogImage: metadata.ogImage ?? null,
    clicks: 0,
    createdAt: new Date(),
  };

  db.set(shortCode, link);
  return link;
}

export function findLinkByCode(shortCode) {
  const link = db.get(shortCode) ?? null;
  if (link) link.clicks += 1;
  return link;
}

export function getRecentLinks(limit = 20) {
  return [...db.values()]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, limit);
}
