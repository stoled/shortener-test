const db = new Map()

export const linkRepository = {
  findByUrl(originalUrl) {
    return [...db.values()].find((l) => l.originalUrl === originalUrl);
  },

  findByCode(shortCode) {
    return db.get(shortCode);
  },

  save(link) {
    db.set(link.shortCode, link);
    return link;
  },

  incrementClicks(shortCode) {
    const link = db.get(shortCode);
    if (link) link.clicks += 1;
    return link;
  },

  findRecent(limit) {
    return [...db.values()]
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, limit);
  },
};
