# Play Notes sync

The deployed Cloudflare Worker accepts paired uploads from Pages. Each browser opens
a private link once with a random 32-byte hex key in the notesKey URL fragment.
The app removes the fragment before starting analytics. Keep this link private.
Anyone who has it can submit screenshots and text for publication. No GitHub
credential goes to Cloudflare or the paired browser.

Save writes IndexedDB, then sends the note to the Worker. A 202 response means
queued. KV holds the body while D1 indexes the ID. The logged-in Mac polls every
10 seconds, leases a job for two minutes and uses its local gh login to create
one atomic commit on play-notes. The Worker deletes the KV copy after confirmation.
A GitHub receipt is required before Play displays success. If the Mac sleeps,
success can take longer. Reopening Play retries interrupted and failed saves.
Clearing local data before upload can lose unsent notes. Removing a local note
does not retract an upload.

## Reinstall

1. Deploy queue.js as a module Worker with D1 binding DB initialized from
   schema.sql and KV binding PAYLOADS. Set independent random hex secrets
   PAIRING and CONSUMER (32 bytes each). Keep secrets out of Git and build variables.
2. Set the public PLAY_NOTES_RELAY_URL repository variable before building.
   The consumer pins the Worker URL. Keep it in sync when moving deployments.
3. Create the play-notes branch from main once. With Node 22.18+ and gh
   signed into GitHub, run bash install-mac.sh with the CONSUMER key on stdin
   from a protected file. Rerun after changing relay.ts or consume.mjs.
4. Inspect commits.log and errors.log under ~/Library/Application Support/VillacanaPlayNotes.
   To stop, run `launchctl bootout gui/$UID/io.github.daveyboyc.villacana-play-notes`
   and remove the corresponding LaunchAgents plist to disable login startup.

Hosted requests are capped at 24 MB total and 9 MB per PNG. Quota or connectivity
errors retain the local copy. Keep the Mac signed in to drain pending uploads.
