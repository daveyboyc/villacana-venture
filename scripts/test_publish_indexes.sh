#!/usr/bin/env bash
# Simulate two merged source changes in an isolated local remote, with the real generators.
set -euo pipefail
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
publisher="$PWD/scripts/publish_indexes.sh"
git clone -q --bare --local . "$tmp/remote.git"
git clone -q --local "$tmp/remote.git" "$tmp/checkout"
cd "$tmp/checkout"
git config user.name Villacana
git config user.email villacana-bot@users.noreply.github.com

rebuild() {
  npm run prebuild
  bash "$publisher"
}

# Start with stale copies of every managed output and a retired issue page.
source scripts/shared_evidence.sh
git ls-files -z -- "${shared_evidence[@]}" | while IFS= read -r -d '' path; do
  printf '\n' >> "$path"
done
git rm -q -- "$(git ls-files refs/issues | sed -n '1p')"
echo obsolete > refs/issues/obsolete-test-task.md
git add -A -- "${shared_evidence[@]}"
git commit -qm 'Stale evidence before both PRs'

# The first merge changes a route label in both path-network and the graph.
sed -i '0,/"name": "/s//"name": "Test route A /' data/path_network.json
git commit -qm 'PR A' -- data/path_network.json
git push -q origin HEAD:refs/heads/main
# The second changes just the public reference entry before the bot pushes.
sed -i '0,/"shows":/s//"locationBasis": "Test photo B", "shows":/' data/reference_tags.json
git commit -qm 'PR B' -- data/reference_tags.json
git push -q origin HEAD:refs/heads/main
source=$(git rev-parse HEAD)
git switch -q --detach HEAD^
rebuild
test "$(git rev-parse origin/main)" = "$source"

git switch -q --detach origin/main
rebuild
test "$(git rev-parse origin/main^)" = "$source"
test "$(git log -1 --format=%an origin/main)" = "Villacana index bot"
# Every output must match the clean starting tree except the two edits' three effects.
test "$(git diff --name-only "$source~3" origin/main -- "${shared_evidence[@]}")" = $'public/path-network.json\npublic/reference-index.json\nrefs/graph.json'
git diff --exit-code "$source" origin/main -- . "${shared_evidence[@]/#/:(exclude)}"
test -z "$(git status --porcelain)"
git grep -q 'Test route A' origin/main -- public/path-network.json
git grep -q 'Test route A' origin/main -- refs/graph.json
git grep -q 'Test photo B' origin/main -- public/reference-index.json
published=$(git rev-parse origin/main)
rebuild
test "$(git rev-parse origin/main)" = "$published"
echo 'PASS: both changes published, stale push skipped, second rebuild clean'
