import { sameOrigin } from "../ask/guard";
import { createSharedLimiter } from "../ask/shared-limit";
import { COOKIE, MAX_AGE, ownerKeys, passwordOk, token } from "../posts/owner";

// Guessing the password: 5 tries a minute and 20 a day per IP, 100 a day in all.
const limit = createSharedLimiter("owner", { perMinute: 5, perDay: 20, globalPerDay: 100 });
const reply = (status: number, body: unknown, cookie?: string) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...(cookie && { "Set-Cookie": cookie }) } });
const cookie = (value: string, maxAge: number) => `${COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;

/** Owner sign-in: {password}. Sets the signed owner cookie. */
export async function POST(req: Request) {
  const h = req.headers;
  if (!sameOrigin(h.get("origin"), h.get("x-forwarded-host") ?? h.get("host"))) return reply(403, { error: "Not allowed." });
  const keys = ownerKeys(process.env);
  if (!keys) return reply(503, { error: "Owner sign-in isn't set up (OWNER_SECRET)." });
  const ip = (h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0] ?? "unknown").trim();
  const wait = await limit(ip);
  if (wait) return reply(429, { error: `Too many tries. Wait ${Math.ceil(wait / 60)} min.` });
  const raw = await req.text();
  let password: unknown;
  try {
    password = raw.length < 1024 ? JSON.parse(raw)?.password : null;
  } catch {}
  if (!passwordOk(keys.password, password)) return reply(401, { error: "Wrong password." });
  return reply(200, { ok: true }, cookie(token(keys.signing, Math.floor(Date.now() / 1000) + MAX_AGE), MAX_AGE));
}

/** Sign out. */
export async function DELETE(req: Request) {
  const h = req.headers;
  if (!sameOrigin(h.get("origin"), h.get("x-forwarded-host") ?? h.get("host"))) return reply(403, { error: "Not allowed." });
  return reply(200, { ok: true }, cookie("", 0));
}
