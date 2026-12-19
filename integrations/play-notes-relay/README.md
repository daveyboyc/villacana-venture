# Play Notes GitHub Relay (Deno Deploy — Free, No Billing)

This zero-dependency Web Fetch relay lets Villacana's **Play → Notes** mode push every saved screenshot and note directly into `feedback/play-notes/<note-id>/` on GitHub without ever putting a GitHub token in your browser or phone.

## 60-second setup on Deno Deploy (free, no credit card)

1. Go to **[dash.deno.com](https://dash.deno.com)** and sign in with your **GitHub** account.
2. Click **New Project** → select **`daveyboyc/villacana-venture`**.
3. Set the entrypoint to **`integrations/play-notes-relay/relay.ts`**.
4. Under **Environment Variables**, add:
   - `GITHUB_TOKEN`: a fine-grained GitHub PAT scoped **only** to `daveyboyc/villacana-venture` with **Contents: Read and write** ([create one here](https://github.com/settings/personal-access-tokens/new)).
   - `PLAY_NOTES_PASSCODE` *(optional, recommended)*: any short PIN or passphrase you choose so only you can post notes to your repo.
   - *(Optional overrides)*: `GITHUB_OWNER` (`daveyboyc`), `GITHUB_REPO` (`villacana-venture`), `GITHUB_BRANCH` (`main`), `GITHUB_FOLDER` (`feedback/play-notes`).
5. Click **Deploy Project** and copy your live URL (e.g. `https://villacana-play-notes.deno.dev`).

## Connect Villacana to your relay (once, for all devices)

Choose either:

- **Automatic for every device (recommended):** Set the GitHub repository variable `PLAY_NOTES_RELAY_URL` to your Deno URL (Settings → Secrets and variables → Actions → Variables, or `gh variable set PLAY_NOTES_RELAY_URL --body "https://your-project.deno.dev"`). Both production GitHub Pages and PR preview builds bake it in automatically.
- **Instant per-device link:** Open `https://daveyboyc.github.io/villacana-venture/?view=fps&mode=notes&relay=https://your-project.deno.dev` (or paste the URL once in **Notes → Auto-Sync**). Any notes already saved locally in that browser will immediately push to GitHub.

## API

- `GET /health` — returns `{ ok, configured, requiresPasscode, owner, repo, branch, folder }`. Pass `?check=1` (with `X-Play-Notes-Passcode` if set) to also verify GitHub branch access.
- `POST /api/notes` — validates payload and commits `annotated.png`, `clean.png`, `note.json`, and `README.md` atomically in one GitHub commit into `<folder>/<id>/`.
