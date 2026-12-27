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

- The fixed 3D backdrop (`src/components/site/Scene.tsx`) is built on three.js with React Three Fiber, lazy-loaded behind `ClientOnly` from the root layout. Before changing it, read the `3d-game` skill when it is in your skill list. Why: flicker, freezes and lag in a three.js scene have causes the obvious fix misses.
- Mount the WebGL backdrop only after the opening curtain's exit callback, not the hero-ready callback. Why: first-draw initialization blocks the main thread and interrupts the loading reel.
- Page sections are opaque (`Band`) except page heroes and the footer call to action, which stay transparent so the 3D letter shows through. Why: text must never sit on top of the chrome letter.
- Site copy, services and projects live in `src/lib/content.ts`. Why: one place to change what the studio says and shows.
- Contact form submissions are stored in `contact_submissions` by the server function in `src/lib/contact.functions.ts`, which then notifies the project owner. Why: a lead must never exist only in the browser.
