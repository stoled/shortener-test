import prisma from "../lib/prisma.js";

export const linkRepository = {
  findByUrl(originalUrl) {
    return prisma.link.findUnique({ where: { originalUrl } });
  },

  findByCode(shortCode) {
    return prisma.link.findUnique({ where: { shortCode } });
  },

  save(data) {
    return prisma.link.create({ data });
  },

  incrementClicks(shortCode) {
    return prisma.link.update({
      where: { shortCode },
      data: { clicks: { increment: 1 } },
    });
  },

  findRecent(limit) {
    return prisma.link.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
    });
  },
};
