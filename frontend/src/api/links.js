const BASE_URL = import.meta.env.VITE_API_URL ?? "/api";

export async function createLink(url) {
  const res = await fetch(`${BASE_URL}/links`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });

  const data = await res.json();

  if (!res.ok) throw new Error(data.error ?? "Something went wrong");

  return data;
}

export async function getRecentLinks() {
  const res = await fetch(`${BASE_URL}/links`);

  const data = await res.json();

  if (!res.ok) throw new Error(data.error ?? "Something went wrong");

  return data;
}
