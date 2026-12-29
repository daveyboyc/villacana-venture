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
  python3 scripts/assign_photo_map.py
  python3 scripts/build_references.py --check
  bash "$publisher"
}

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
test "$(git diff --name-only "$source" origin/main)" = $'public/path-network.json\npublic/reference-index.json\nrefs/graph.json'
git grep -q 'Test route A' origin/main -- public/path-network.json
git grep -q 'Test route A' origin/main -- refs/graph.json
git grep -q 'Test photo B' origin/main -- public/reference-index.json
published=$(git rev-parse origin/main)
rebuild
test "$(git rev-parse origin/main)" = "$published"
echo 'PASS: both changes published, stale push skipped, second rebuild clean'
