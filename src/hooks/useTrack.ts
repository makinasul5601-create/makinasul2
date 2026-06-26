const API_BASE = "/api";

export function track(
  type: string,
  data?: {
    source?: string;
    productId?: string;
    productName?: string;
    [key: string]: unknown;
  },
) {
  const { source, productId, productName, ...rest } = data ?? {};
  fetch(`${API_BASE}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, source, productId, productName, metadata: Object.keys(rest).length ? rest : undefined }),
  }).catch(() => {});
}
