<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project rules

- Company details, contact channels and nav links live in `src/lib/site.ts`, page sections in `src/components/site/`; why: later phases add contact details and pages without rebuilding.
- No runtime code may need the service role key or `LOVABLE_API_KEY` to work: public reads and enquiry inserts use the publishable key under RLS, admin screens use the signed-in session; why: the site must also run on Vercel, where those secrets do not exist.
- Images the site ships are real files in `src/assets/`, not CDN asset pointers; uploaded images go in the private `site-media` bucket; why: pointer URLs only resolve on Lovable hosting and the workspace blocks public buckets.
- Sign-up stays enabled in auth settings, but triggers on `auth.users` accept only emails in `admin_invites` and grant admin on email confirmation; why: the owner registers without public registration or the service role key.
- Admin list-style content (services, blog, FAQs and the like) is configured in `src/lib/admin-collections.ts` and served by one screen; editable public wording is declared in `src/lib/site-content.ts`; why: a new content type or text box is added without a new screen.
