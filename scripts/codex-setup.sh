#!/usr/bin/env bash
# Setup for a Codex cloud environment. Safe to rerun; also usable as a maintenance script.
set -euo pipefail

cd "$(dirname "$0")/.."

as_root() {
  if [ "$(id -u)" -eq 0 ]; then
    "$@"
  elif command -v sudo >/dev/null && sudo -n true 2>/dev/null; then
    sudo -n "$@"
  else
    echo "Need root or passwordless sudo to run: $*" >&2
    return 1
  fi
}

for cmd in git node npm python3; do
  if ! command -v "$cmd" >/dev/null; then
    echo "Missing required command: $cmd" >&2
    exit 1
  fi
done

node -e '
if (Number(process.versions.node.split(".")[0]) < 20) {
  console.error("Node.js 20 or newer is required; CI uses Node.js 22.");
  process.exit(1);
}
'

# System tools needed by the pre-submit checks.
if [ "$(uname -s)" = "Linux" ]; then
  missing=()
  command -v ps >/dev/null || missing+=(procps)
  python3 -m pip --version >/dev/null 2>&1 || missing+=(python3-pip)
  if [ ${#missing[@]} -gt 0 ]; then
    as_root apt-get update
    as_root env DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends "${missing[@]}"
  fi
fi

# Reinstall only when the lockfile, manifest or Node version changed.
stamp=node_modules/.villacana-setup
fingerprint=$(node -e '
const fs = require("fs"), h = require("crypto").createHash("sha256");
h.update(process.version).update(fs.readFileSync("package.json")).update(fs.readFileSync("package-lock.json"));
process.stdout.write(h.digest("hex"));
')
if [ -f "$stamp" ] && [ "$(cat "$stamp")" = "$fingerprint" ] && [ -x node_modules/.bin/playwright ] && [ -x node_modules/.bin/tsc ]; then
  echo "Node dependencies are up to date."
else
  npm ci
  printf '%s\n' "$fingerprint" > "$stamp"
fi

# Pillow is used by the build; the other packages support survey and score checks.
py_packages=()
while IFS= read -r pkg; do
  py_packages+=("$pkg")
done < <(python3 - <<'PY'
from importlib.metadata import version, PackageNotFoundError

def installed(name):
    try:
        return version(name)
    except PackageNotFoundError:
        return None

if installed("Pillow") != "11.3.0":
    print("Pillow==11.3.0")
for name in ["numpy", "matplotlib", "pyproj", "rasterio", "scipy"]:
    if installed(name) is None:
        print(name)
PY
)
if [ ${#py_packages[@]} -gt 0 ]; then
  pip_args=(--disable-pip-version-check)
  if python3 -c '
import os, sys, sysconfig
managed = os.path.exists(os.path.join(sysconfig.get_path("stdlib"), "EXTERNALLY-MANAGED"))
sys.exit(0 if managed and sys.prefix == sys.base_prefix else 1)
'; then
    pip_args+=(--break-system-packages)
    if [ "$(id -u)" -ne 0 ]; then
      pip_args+=(--user)
    fi
  fi
  python3 -m pip install "${pip_args[@]}" "${py_packages[@]}"
fi
python3 -c 'import PIL, numpy, matplotlib, pyproj, rasterio, scipy'

# Chromium and its system libraries, as installed by CI.
browser=$(node -e 'process.stdout.write(require("playwright").chromium.executablePath())')
launch='(async () => { const b = await require("playwright").chromium.launch(); await b.close(); })().catch(e => { console.error(e); process.exit(1); })'
if [ "$(uname -s)" = "Linux" ]; then
  if [ ! -x "$browser" ] || ! node -e "$launch" >/dev/null 2>&1; then
    ./node_modules/.bin/playwright install --with-deps chromium
  fi

  # Several scripts default to these paths, and setup-shell exports do not
  # persist into the agent phase. Update only links to Playwright browsers.
  for target in /usr/bin/chromium /usr/bin/google-chrome; do
    if [ ! -e "$target" ]; then
      as_root ln -sfn "$browser" "$target"
    elif [ -L "$target" ]; then
      previous=$(readlink "$target")
      case "$previous" in
        */ms-playwright/*)
          if [ "$previous" != "$browser" ]; then
            as_root ln -sfn "$browser" "$target"
          fi
          ;;
      esac
    fi
  done
else
  ./node_modules/.bin/playwright install chromium
fi

node -e "$launch"
echo "Villacana setup complete."
