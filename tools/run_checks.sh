#!/bin/sh
# Runs every check. Exit code is non-zero if any fails.
cd "$(dirname "$0")/.." || exit 1
fail=0
node tests.mjs || fail=1
node tools/make_manifest.mjs --check || fail=1
for f in tools/verify/*.py; do
  out=$(python3 "$f" 2>&1); rc=$?
  last=$(printf '%s\n' "$out" | tail -1)
  if [ $rc -ne 0 ] || printf '%s' "$out" | grep -Eq '\b(BAD|MISMATCH|FAIL|WRONG|DIFFER)\b'; then echo "FAIL $f: $last"; fail=1; else echo "ok   $f: $last"; fi
done
python3 tests/test_server.py >/dev/null 2>&1 && echo "ok   tests/test_server.py" || { echo "FAIL tests/test_server.py"; fail=1; }
exit $fail
