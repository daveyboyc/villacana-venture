#!/bin/bash
# Install from a trusted checkout. Pass the Worker consumer key over stdin.
set -eu
umask 077
cd "$(dirname "$0")"
label=io.github.daveyboyc.villacana-play-notes
dest="$HOME/Library/Application Support/VillacanaPlayNotes"
plist="$HOME/Library/LaunchAgents/$label.plist"
mkdir -p "$dest" "$HOME/Library/LaunchAgents"
read -r key
[[ "$key" =~ ^[a-f0-9]{64}$ ]] || exit 1
gh auth status --active >/dev/null
node -e 'require("node:module").stripTypeScriptTypes("const v: number = 1")'
printf '%s\n' "$key" > "$dest/consumer.key"
install -m 600 consume.mjs relay.ts "$dest/"
python3 - "$label" "$dest" "$plist" "$(command -v node)" "$(dirname "$(command -v gh)")" <<'PY'
import sys,plistlib
label,dest,plist,node,gh=sys.argv[1:]
with open(plist,'wb') as f:
    plistlib.dump(dict(Label=label,ProgramArguments=[node,dest+'/consume.mjs'],
        EnvironmentVariables=dict(PATH=gh+':/usr/bin:/bin'),KeepAlive=True,
        StandardOutPath=dest+'/commits.log',StandardErrorPath=dest+'/errors.log',
        ThrottleInterval=30),f)
PY
launchctl bootout "gui/$UID/$label" 2>/dev/null || true
launchctl bootstrap "gui/$UID" "$plist"
