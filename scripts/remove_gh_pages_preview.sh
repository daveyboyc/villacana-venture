#!/usr/bin/env bash
# Remove a PR preview folder from gh-pages. Usage: remove_gh_pages_preview.sh pr-<number>
set -euo pipefail

TARGET_SUBDIR="${1:-}"
if [[ ! "$TARGET_SUBDIR" =~ ^pr-[0-9]+$ ]]; then
  echo "Expected pr-<number>, got: $TARGET_SUBDIR" >&2
  exit 1
fi

BRANCH="gh-pages"
WORKDIR="$(mktemp -d)"
trap 'rm -rf "$WORKDIR"' EXIT

clone_url="${GITHUB_SERVER_URL:-https://github.com}/${GITHUB_REPOSITORY}.git"
if [[ -n "${GITHUB_TOKEN:-}" ]]; then
  clone_url="https://x-access-token:${GITHUB_TOKEN}@github.com/${GITHUB_REPOSITORY}.git"
fi

if ! git ls-remote --heads "$clone_url" "$BRANCH" | grep -q "$BRANCH"; then
  echo "No ${BRANCH} branch; nothing to remove."
  exit 0
fi

git clone --depth=1 --branch="$BRANCH" "$clone_url" "$WORKDIR/site"
cd "$WORKDIR/site"

if [[ ! -d "$TARGET_SUBDIR" ]]; then
  echo "Preview folder ${TARGET_SUBDIR} not present; nothing to remove."
  exit 0
fi

rm -rf "$TARGET_SUBDIR"
git add -A
if git diff --staged --quiet; then
  exit 0
fi

git -c user.name="github-actions[bot]" \
  -c user.email="41898282+github-actions[bot]@users.noreply.github.com" \
  commit -m "Remove preview ${TARGET_SUBDIR}"

git push origin "HEAD:${BRANCH}"