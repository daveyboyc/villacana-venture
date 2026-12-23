# Play Notes on Cloudflare Workers Free

Open the private link once on each browser. The pairing secret is in the notesKey
fragment and is removed before analytics starts. Keep it private. Anyone who has
it can publish notes. The public [agent inbox](https://github.com/daveyboyc/villacana-venture/tree/play-notes/feedback/play-notes)
is on the play-notes branch. No agent, browser or desktop process needs to be
running once Cloudflare has accepted an upload.

1. Save writes IndexedDB and posts the capture to the Worker. The Worker stores
   the request in KV and creates a D1 row keyed by note ID. HTTP 202 means queued.
2. The same request starts the GitHub upload via waitUntil. The private GitHub
   App mints a short-lived installation token restricted to villacana-venture.
   The relay creates the four blobs and advances play-notes without force.
3. D1 stores the commit receipt before the KV payload is deleted. Only a GitHub
   receipt counts as synced. A minute cron reclaims one stalled upload after
   its two-minute lease expires. Duplicate IDs return the original receipt.
   Replaying identical content after a lost acknowledgement creates no new commit.
4. If a device is offline before the Worker receives a note, reopen Play online
   to retry. Local deletion does not retract an upload. Requests are capped at
   24 MB total and 9 MB per PNG. Free service quotas apply.

## Deployment and recovery

- Bundle from the repo root with
  `node_modules/.bin/esbuild integrations/play-notes-relay/queue.js --bundle --format=esm --minify --outfile=/tmp/villacana-worker.mjs`.
  Deploy as the module Worker villacana-play-notes. Preserve existing secrets,
  the DB D1 binding (schema.sql), the PAYLOADS KV binding and the minute cron.
- Install the private Villacana Play Notes DC GitHub App on this repository only
  with Contents read/write. Store APP_ID and APP_KEY (base64 PKCS#8 DER) as
  Worker secrets. Rotate via GitHub App settings and update the Worker before
  retiring the previous key. Never put either key in Vite or source control.
- PAIRING is an independent random 32-byte lowercase hex Worker secret.
  Rotating it requires a new private pairing link for each browser.
  PLAY_NOTES_RELAY_URL is the public repository variable used in Pages builds.
- The paired Auto-Sync connection test verifies App access and reads the branch
  head. Check D1 for rows with NULL receipt and Worker logs for errors. Leave
  pending payloads intact during incident recovery. No Mac service is needed.
