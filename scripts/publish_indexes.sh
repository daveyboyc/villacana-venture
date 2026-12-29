#!/usr/bin/env bash
# Run only in the clean main checkout after regeneration.
set -euo pipefail

git add -- public/path-network.json public/reference-index.json refs/graph.json
if git diff --cached --quiet; then
  echo "Shared indexes are current."
  exit 0
fi

base=$(git rev-parse HEAD)
git config user.name "Villacana index bot"
git config user.email "villacana-bot@users.noreply.github.com"
title="Rebuild shared indexes"
git commit -m "$title [skip ci]"
if git push origin HEAD:refs/heads/main; then
  exit 0
fi

# Never replay generated files on newer source. The queued run will build that revision.
latest=$(git ls-remote --exit-code origin refs/heads/main)
if [[ ${latest%%[[:space:]]*} != "$base" ]]; then
  echo "Main advanced during generation. Leaving the rebuild to the next run."
  exit 0
fi

# A protected branch may require a PR. Remove the skip marker before publishing it.
branch="bot/shared-indexes-$GITHUB_RUN_ID-$GITHUB_RUN_ATTEMPT"
echo "::warning::Direct push to main rejected. Opening an index PR from $branch."
git commit --amend -m "$title"
git push origin "HEAD:refs/heads/$branch"
gh pr create --base main --head "$branch" --title "$title" \
  --body "Direct push to main was rejected. Generated from $base. Verify this is still current before merging."
