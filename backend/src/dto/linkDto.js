export function serializeLink(link, baseUrl) {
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
