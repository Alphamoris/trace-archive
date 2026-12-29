# Guestbook

The Next.js route at `/api/feedback` reads and writes one Supabase table, `public.feedback`.

## Setup

1. Run [the table and privacy SQL](../supabase/migrations/202612280001_feedback_privacy.sql) in the Supabase SQL editor before collecting real visitor details. It preserves existing rows and restricts direct access by browser clients. Any older site that reads the table directly will need to use the API instead.
2. Set `NEXT_PUBLIC_SUPABASE_URL` and the server-only `SUPABASE_SECRET_KEY` or legacy `SUPABASE_SERVICE_ROLE_KEY` in the host settings. Locally, use the ignored `.env.local`. The guestbook needs no anonymous key.
3. Review notes in the Supabase Table Editor. Set `published` to true to display a note. Use `featured` and `priority` to pin or reorder it.

## Data

- The form requires name, email and message. Role is optional. The illustrated stamp is a local path in `avatar_url`. The form leaves `submitted_ip` empty. Supabase assigns the ID and timestamp.
- `POST /api/feedback` always sets `published=false`, `featured=false` and `priority=0`. It returns HTTP 201 after saving. A basic check limits a sender to three notes in the preceding hour. Simultaneous submissions can race.
- `GET /api/feedback?limit=20&offset=0` returns published notes and `hasMore`. The public response excludes email, IP and moderation fields.
- The optional saved draft stays in the visitor’s browser without the email address. A failed submission keeps the form available for retry or email.
- After HTTP 201 the page displays a private copy marked as awaiting review. It stays in memory until the page reloads. The browser generates its downloadable PNG from the chosen print, date, message, name and optional role. This requires no image upload or additional database fields.
