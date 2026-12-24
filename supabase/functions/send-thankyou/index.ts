import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const json = (status: number, body: Record<string, unknown>, origin: string | null) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": origin || "null",
      "access-control-allow-methods": "POST, OPTIONS",
      "access-control-allow-headers": "authorization, apikey, content-type, x-client-info",
      "vary": "origin",
    },
  });

async function digestPhone(phone: string, secret: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(phone));
  return Array.from(new Uint8Array(signature), (b) => b.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (request) => {
  const origin = request.headers.get("origin");
  const allowedOrigins = (Deno.env.get("THANKYOU_ALLOWED_ORIGINS") || "").split(",").map((value) => value.trim()).filter(Boolean);
  if (!origin || !allowedOrigins.includes(origin)) return json(403, { status: "unavailable" }, null);
  if (request.method === "OPTIONS") return json(200, {}, origin);
  if (request.method !== "POST") return json(405, { status: "unavailable" }, origin);
  let parsed: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 2048) return json(413, { status: "unavailable" }, origin);
    parsed = JSON.parse(raw);
  } catch { return json(400, { status: "unavailable" }, origin); }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return json(400, { status: "unavailable" }, origin);
  const body = parsed as { phone?: unknown; language?: unknown; consent?: unknown };
  if (typeof body.phone !== "string" || body.phone.length > 20 || body.consent !== true || !["en", "sw", "es", "la"].includes(String(body.language))) {
    return json(400, { status: "unavailable" }, origin);
  }
  const rawPhone = body.phone.replace(/[^\d]/g, "").replace(/^00/, "");
  const phone = rawPhone.startsWith("2550") ? `255${rawPhone.slice(4)}` : rawPhone.startsWith("0") && rawPhone.length <= 11 ? `255${rawPhone.slice(1)}` : rawPhone;
  if (!/^[1-9]\d{7,14}$/.test(phone)) return json(400, { status: "unavailable" }, origin);

  const accessToken = Deno.env.get("WHATSAPP_ACCESS_TOKEN");
  const phoneNumberId = Deno.env.get("WHATSAPP_PHONE_NUMBER_ID");
  const graphVersion = Deno.env.get("WHATSAPP_GRAPH_API_VERSION");
  const hashSecret = Deno.env.get("THANKYOU_HASH_SECRET");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const language = String(body.language).toUpperCase();
  const templateName = Deno.env.get(`WHATSAPP_TEMPLATE_${language}`);
  const templateLanguage = Deno.env.get(`WHATSAPP_TEMPLATE_LANGUAGE_${language}`);
  if (!accessToken || !phoneNumberId || !graphVersion || !hashSecret || hashSecret.length < 32 || !supabaseUrl || !serviceKey || !templateName || !templateLanguage) {
    return json(503, { status: "unavailable" }, origin);
  }
  if (!/^v\d+\.\d+$/.test(graphVersion) || !/^[a-z0-9_]{1,100}$/.test(templateName) || !/^[a-z]{2,3}(?:_[A-Z]{2})?$/.test(templateLanguage)) {
    return json(503, { status: "unavailable" }, origin);
  }

  const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const source = (request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown").slice(0, 128);
  const sourceDigest = await digestPhone(`source:${source}`, hashSecret);
  const { data: allowed, error: rateError } = await admin.rpc("consume_recipient_thankyou_rate", { p_source_digest: sourceDigest });
  if (rateError) return json(503, { status: "unavailable" }, origin);
  if (!allowed) return json(429, { status: "rate_limited" }, origin);
  const now = new Date();
  const digest = await digestPhone(phone, hashSecret);
  const { error: cleanupError } = await admin.from("recipient_thankyou_guard").delete().lt("expires_at", now.toISOString());
  if (cleanupError) return json(503, { status: "unavailable" }, origin);
  const { error: insertError } = await admin.from("recipient_thankyou_guard").insert({
    phone_digest: digest,
    expires_at: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  });
  if (insertError?.code === "23505") return json(200, { status: "duplicate" }, origin);
  if (insertError) return json(503, { status: "unavailable" }, origin);

  try {
    const response = await fetch(`https://graph.facebook.com/${graphVersion}/${encodeURIComponent(phoneNumberId)}/messages`, {
      method: "POST",
      headers: { authorization: `Bearer ${accessToken}`, "content-type": "application/json" },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: phone,
        type: "template",
        template: { name: templateName, language: { code: templateLanguage } },
      }),
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) return json(502, { status: "unavailable" }, origin);
    return json(200, { status: "sent" }, origin);
  } catch {
    // Keep the digest on uncertain delivery to prevent accidental duplicate sends.
    return json(502, { status: "unavailable" }, origin);
  }
});
