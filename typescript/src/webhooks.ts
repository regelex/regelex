export const DEFAULT_WEBHOOK_TOLERANCE_SECONDS = 300;

function toBytes(input: string | Uint8Array): Uint8Array {
  return typeof input === "string" ? new TextEncoder().encode(input) : input;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function signWebhookPayload(
  rawBody: string | Uint8Array,
  secret: string,
  timestamp?: number,
): Promise<string> {
  const ts = timestamp ?? Math.floor(Date.now() / 1000);
  const bodyBytes = toBytes(rawBody);
  const prefix = new TextEncoder().encode(`${ts}.`);
  const payload = new Uint8Array(prefix.length + bodyBytes.length);
  payload.set(prefix, 0);
  payload.set(bodyBytes, prefix.length);

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sigBuffer = await crypto.subtle.sign("HMAC", key, payload);
  return `t=${ts},v1=${bytesToHex(new Uint8Array(sigBuffer))}`;
}

export async function verifyWebhookSignature(
  rawBody: string | Uint8Array,
  signatureHeader: string,
  secret: string,
  options?: { toleranceSeconds?: number; now?: number },
): Promise<boolean> {
  if (!signatureHeader || !secret) return false;
  let tsRaw: string | undefined;
  const signatures: string[] = [];
  for (const part of signatureHeader.split(",")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key === "t") tsRaw = val;
    if (key === "v1" && val) signatures.push(val.toLowerCase());
  }
  if (!tsRaw || signatures.length === 0) return false;
  const ts = Number.parseInt(tsRaw, 10);
  if (!Number.isFinite(ts) || String(ts) !== tsRaw) return false;

  const tolerance = options?.toleranceSeconds ?? DEFAULT_WEBHOOK_TOLERANCE_SECONDS;
  const now = options?.now ?? Math.floor(Date.now() / 1000);
  if (tolerance >= 0 && Math.abs(now - ts) > tolerance) return false;

  const expectedHeader = await signWebhookPayload(rawBody, secret, ts);
  const expectedSig = expectedHeader.split("v1=")[1] ?? "";
  return signatures.some((candidate) => timingSafeEqualHex(expectedSig, candidate));
}
