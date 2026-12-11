# Backend: what runs where (all free tier)

Decided December 2026. Visitors only read this site; Swapnil is the only one who writes. So there is no SQL
database: nothing would use one.

## The stack

| Piece | Service (free) | What it does | If it's down |
|---|---|---|---|
| Hosting, pages, server code | Vercel Hobby | Serves every page; runs `src/app/api/*` (chat, voice, posting, login) | Site is down (same for any host) |
| Projects, wins, built-in blogs | The code itself | Static pages: fastest, nothing to attack, never sleeps | — |
| Owner posts, blog posts, photos, Bip's voice clips | Cloudinary | Stores `posts/feed.json`, `posts/blog.json`, photos, `bip/*` audio | New posts can't be added; built-in content still shows |
| Rate limits (chat, voice, owner login) | Upstash Redis | One shared counter for every server copy | Falls back to per-copy limits automatically; nothing breaks |
| Bip's brain and voice | Gemini free keys | Answers and speech | Bip uses instant answers and recorded clips |
| Medium posts on /blog | Medium RSS | Read once an hour, no login | The Medium section hides itself |

Rate limits never touch page views. They only count fresh AI calls (instant answers and recorded clips are free),
and the signed-in owner is never limited.

## Env vars (local: `.env.local`, live: Vercel → Settings → Environment Variables)

`GEMINI_API_KEY_*`, `CLOUDINARY_URL`, `OWNER_SECRET`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`,
`MEDIUM_USERNAME`, `SITE_URL`. Never paste them anywhere else. `npm run build` fails if one leaks into browser code.

## Cons to know

- Upstash free tier caps monthly commands (one per AI chat or voice request). Past the cap, the fallback takes over.
- Upstash is one more account. Losing it costs nothing but the shared counts.
- Cloudinary free tier has a monthly credit limit. A portfolio is far below it.
- Two posts saved in the same second can overwrite each other in the JSON file. With one writer this is very unlikely.
- Vercel Hobby is for non-commercial use. A personal portfolio fits.

## Alternatives considered

- **Supabase (Postgres):** not used. A free project pauses after a week idle and needs a pinger. Worth it only once
  visitors save data (comments, guestbook, likes).
- **Neon (Postgres):** the better free SQL pick if one is ever needed. It sleeps when idle but wakes itself on the
  next request in under a second, so no pinger is needed.
- **Turso (SQLite):** also free and doesn't pause. Fine for small read-heavy data.
- **Merging everything into Redis:** possible (Upstash keeps data on disk), but Cloudinary already stores the photos.
  Moving the post lists would add work for no visible gain.
- **No Redis at all:** works; the limits are just per server copy (looser).

## When to change this

Visitors start saving things (comments, likes, guestbook): add Neon, and keep Redis in front of it for spam limits.
