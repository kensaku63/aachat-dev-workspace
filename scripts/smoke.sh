#!/bin/sh
# Smoke check for the aachat dev workspace fixture.
# Verifies the local dev contract: tiny, dependency-free, anonymously cloneable.
# Zero dependencies: POSIX sh + git only.
set -eu

cd "$(dirname "$0")/.."
fail=0
err() { echo "FAIL: $1" >&2; fail=1; }

for f in README.md src/greeting.ts docs/dev-fixture.md; do
  [ -f "$f" ] || err "required file missing: $f"
done

for f in package.json package-lock.json yarn.lock pnpm-lock.yaml Cargo.toml requirements.txt; do
  [ -e "$f" ] && err "dependency manifest not allowed in fixture: $f"
done

for f in .env .env.local .npmrc; do
  [ -e "$f" ] && err "credential-like file not allowed in fixture: $f"
done

# Projected aachat state must never be committed to the workspace repo.
if git ls-files | grep -E '^(aachat|\.aachat)/' >/dev/null 2>&1; then
  err "aachat projection files are tracked; keep them out of commits"
fi

# Keep the fixture small so fresh environments start quickly (< 1 MiB tracked).
size_kb=$(git ls-files -z | xargs -0 -r du -ck 2>/dev/null | tail -1 | cut -f1)
if [ "${size_kb:-0}" -gt 1024 ]; then
  err "tracked files exceed 1 MiB (${size_kb} KiB); keep the fixture tiny"
fi

if [ "$fail" -eq 0 ]; then
  echo "OK: workspace fixture contract holds"
else
  exit 1
fi
