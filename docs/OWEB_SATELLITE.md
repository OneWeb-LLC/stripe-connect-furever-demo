# Furever — OWeb satellite

Furever can run as an **OWeb constellation satellite** on Vercel (One Web LLC `oweb` team), sharing **One OS Supabase Auth** with `oweb.one` while keeping the Stripe demo’s MongoDB salon data.

## Production URL (target)

- **Vercel (OWeb team):** `https://furever-oweb.vercel.app` (or your chosen project name)
- **`app_id`:** `furever` (register in OWeb `ecosystem-apps.ts` before App Store launch)

## Canonical docs (OWeb repo)

- [SATELLITE_ONBOARDING_KIT.md](https://github.com/OneWeb-LLC/oweb/blob/main/docs/SATELLITE_ONBOARDING_KIT.md)
- [SATELLITE_AUTH_RETURN.md](https://github.com/OneWeb-LLC/oweb/blob/main/docs/SATELLITE_AUTH_RETURN.md)

## Environment

Copy from `.env.example`. For satellite mode you need:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Shared One OS project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon/publishable key |
| `NEXT_PUBLIC_OWEB_SATELLITE=on` | Enables Continue with OWeb + SSO |
| `NEXT_PUBLIC_OWEB_APP_URL` | Control plane origin (default `https://oweb.one`) |
| `NEXT_PUBLIC_FUREVER_PUBLIC_URL` | This app’s public URL (SSO redirects) |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for auth email redirects |
| `MONGO_URI` | **Required on Vercel** — use MongoDB Atlas (not `127.0.0.1`) |
| Stripe / `NEXTAUTH_*` | Existing Furever demo keys |

**Cookie name:** With `NEXT_PUBLIC_OWEB_SATELLITE=on`, the browser Supabase client uses storage key `ao-supabase-auth` (see `lib/supabase/client.ts`).

## Auth flows

1. **Native** — Existing Furever email/password (MongoDB `Salon` records).
2. **App Store / Continue with OWeb** — `oweb.one/login?launch=furever` → SSO mint → `{FUREVER_PUBLIC_URL}/sso?launch_token=…` → redeem via OWeb `POST /api/v1/ecosystem/redeem-launch-token` → NextAuth session for the same email.

SSO redeem runs **without** `SUPABASE_SERVICE_ROLE_KEY` on the satellite (per current OWeb contract).

## Deploy (Vercel)

1. Connect `OneWeb-LLC/stripe-connect-furever-demo` to a project on the **oweb** Vercel team (e.g. `furever-oweb`).
2. Framework: **Next.js**; production branch: `master`.
3. Set environment variables above for **Production** and **Preview**.
4. Add production domain / alias when ready.

## Demo note

Furever remains a **Stripe Connect sample**: salon accounts and Stripe onboarding are local to MongoDB. OWeb SSO maps the OneID email into an existing or new `Salon` row so embedded components keep working.