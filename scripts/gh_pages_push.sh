# Shared by deploy_gh_pages.sh and remove_gh_pages_preview.sh (sourced, not run).
#
# Every deploy, preview and preview removal writes to the one gh-pages branch, and they often overlap:
# merging a PR deploys the site and removes its preview at the same moment. When another run has pushed
# first, take its version of the site, make this run's change again on top of that, and push again.
# Never force-pushes, so no run can wipe out another's.
#
# Each push also cancels the publish in progress, so gh_pages_wait.py first lets a live-site update finish.
#
# Usage, inside the gh-pages checkout: publish_gh_pages <branch> "<commit message>" <function making the change>
publish_gh_pages() {
  local branch="$1" message="$2" change="$3"
  local attempts="${GH_PAGES_ATTEMPTS:-10}" attempt
  local scripts
  scripts="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
  for ((attempt = 1; ; attempt++)); do
    python3 "$scripts/gh_pages_wait.py" "$branch"
    "$change"
    git add -A
    if git diff --staged --quiet; then
      echo "No ${branch} changes to publish."
      return 0
    fi
    git -c user.name="github-actions[bot]" \
      -c user.email="41898282+github-actions[bot]@users.noreply.github.com" \
      commit --quiet -m "$message"
    if git push origin "HEAD:${branch}"; then
      return 0
    fi
    if ((attempt >= attempts)); then
      echo "Could not publish to ${branch} after ${attempts} attempts." >&2
      return 1
    fi
    echo "Push to ${branch} failed (attempt ${attempt}); trying again on the latest version."
    sleep "$((RANDOM % 4 + 1))"
    git fetch --quiet --depth=1 origin "$branch"
    git reset --quiet --hard FETCH_HEAD
    git clean --quiet -ffdx
  done
}
