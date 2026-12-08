#!/usr/bin/env bash
# Publish ./dist to the gh-pages branch. Root deploy keeps pr-* preview folders.
# Usage: deploy_gh_pages.sh [pr-<number>]
set -euo pipefail

TARGET_SUBDIR="${1:-}"
DIST_DIR="${DIST_DIR:-dist}"
BRANCH="gh-pages"
REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"

if [[ ! -d "$REPO_ROOT/$DIST_DIR" ]]; then
  echo "Missing build output: $REPO_ROOT/$DIST_DIR" >&2
  exit 1
fi

if [[ -n "$TARGET_SUBDIR" && ! "$TARGET_SUBDIR" =~ ^pr-[0-9]+$ ]]; then
  echo "Preview folder must match pr-<number>, got: $TARGET_SUBDIR" >&2
  exit 1
fi

WORKDIR="$(mktemp -d)"
trap 'rm -rf "$WORKDIR"' EXIT

clone_url="${GITHUB_SERVER_URL:-https://github.com}/${GITHUB_REPOSITORY}.git"
if [[ -n "${GITHUB_TOKEN:-}" ]]; then
  clone_url="https://x-access-token:${GITHUB_TOKEN}@github.com/${GITHUB_REPOSITORY}.git"
fi

if git ls-remote --heads "$clone_url" "$BRANCH" | grep -q "$BRANCH"; then
  git clone --depth=1 --branch="$BRANCH" "$clone_url" "$WORKDIR/site"
else
  mkdir -p "$WORKDIR/site"
  git -C "$WORKDIR/site" init -b "$BRANCH"
  git -C "$WORKDIR/site" remote add origin "$clone_url"
fi

cd "$WORKDIR/site"
touch .nojekyll

if [[ -z "$TARGET_SUBDIR" ]]; then
  for path in ./* ./.[!.]* ./..?*; do
    base="$(basename "$path")"
    [[ -e "$path" ]] || continue
    [[ "$base" == ".git" || "$base" == ".nojekyll" ]] && continue
    if [[ "$base" == pr-* ]]; then
      continue
    fi
    rm -rf "$path"
  done
  dest="."
else
  rm -rf "$TARGET_SUBDIR"
  mkdir -p "$TARGET_SUBDIR"
  touch "$TARGET_SUBDIR/.nojekyll"
  dest="$TARGET_SUBDIR"
fi

cp -a "$REPO_ROOT/$DIST_DIR"/. "$dest/"

git add -A
if git diff --staged --quiet; then
  echo "No gh-pages changes to publish."
  exit 0
fi

label="${TARGET_SUBDIR:-production}"
sha="${GITHUB_SHA:-unknown}"
git -c user.name="github-actions[bot]" \
  -c user.email="41898282+github-actions[bot]@users.noreply.github.com" \
  commit -m "Deploy ${label} (${sha:0:7})"

git push origin "HEAD:${BRANCH}"