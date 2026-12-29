// POST /api/_site/contact — the site's contact form. Stores the message in D1 (DB binding,
// table shipsite_contact_messages, read by the owner in Studio). Rate limit: 5 per IP per hour.
const SUBJECTS = new Set(["wrong-price", "missing-service", "bad-result", "broken-page", "data"]);

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

async function ipHash(request, env) {
  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const key = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${ip}:${env.CONTACT_RATE_SALT ?? "shipsite-contact"}`));
  return Array.from(new Uint8Array(key)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function handleContact(request, env) {
  const url = new URL(request.url);
  if (url.pathname !== "/api/_site/contact") return null;
  if (request.method !== "POST") {
    return json(405, { error: "method_not_allowed", detail: "POST only" });
  }
  if (!env.DB) return json(503, { error: "store_unavailable", detail: "The message store is not connected." });

  let body;
  try {
    body = await request.json();
  } catch {
    return json(422, { error: "validation_error", detail: "subject or message missing/invalid" });
  }
  const subject = typeof body?.subject === "string" ? body.subject.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim().slice(0, 200) : "";
  if (!SUBJECTS.has(subject) || !message || message.length > 5000 || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return json(422, { error: "validation_error", detail: "subject or message missing/invalid" });
  }

  const hash = await ipHash(request, env);
  const hourKey = new Date().toISOString().slice(0, 13);
  const recent = await env.DB.prepare("SELECT count FROM shipsite_contact_rate WHERE ip_hash = ?").bind(hash).first();
  const count = recent && recent.hour_key === hourKey ? Number(recent.count) : 0;
  if (count >= 5) return json(429, { error: "rate_limited", detail: "too many messages, try later" });
  await env.DB.prepare(
    "INSERT INTO shipsite_contact_rate (ip_hash, hour_key, count) VALUES (?, ?, 1) ON CONFLICT(ip_hash) DO UPDATE SET hour_key = excluded.hour_key, count = excluded.count",
  ).bind(hash, hourKey).run();

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  await env.DB.prepare(
    "INSERT INTO shipsite_contact_messages (id, subject, message, email, created_at) VALUES (?, ?, ?, ?, ?)",
  ).bind(id, subject, message, email || null, createdAt).run();
  return json(200, { ok: true });
}
