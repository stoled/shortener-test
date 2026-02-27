import { parse } from "node-html-parser";

export async function fetchMetadata(url) {
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; URLShortenerBot/1.0)",
        Accept: "text/html",
      },
      signal: AbortSignal.timeout(8_000),
      redirect: "follow",
    });

    if (!response.ok) return {};

    const html = await response.text();
    const root = parse(html);

    const getMeta = (ogProp, fallbackName) =>
      root
        .querySelector(`meta[property="og:${ogProp}"]`)
        ?.getAttribute("content") ??
      root
        .querySelector(`meta[name="${fallbackName ?? ogProp}"]`)
        ?.getAttribute("content") ??
      null;

    return {
      ogTitle:
        getMeta("title") ?? root.querySelector("title")?.text?.trim() ?? null,
      ogDescription: getMeta("description", "description"),
      ogImage: getMeta("image"),
    };
  } catch {
    return {};
  }
}
