#!/bin/sh
# Runs every check. Exit code is non-zero if any fails. Safe to run from any folder.
cd "$(dirname "$0")/.." || exit 1
fail=0
node tests.mjs || fail=1
node tools/make_manifest.mjs --check || fail=1
# independent recomputation of the answers: P4 in tools/verify, other levels in tools/verify/<level>
for f in tools/verify/*.py tools/verify/p1/*.py tools/verify/p2/*.py tools/verify/p3/*.py tools/verify/p5/*.py tools/verify/p6/*.py tools/verify/s1/ch*.py; do
  [ -f "$f" ] || continue
  out=$(python3 "$f" 2>&1); rc=$?
  last=$(printf '%s\n' "$out" | tail -1)
  if [ $rc -ne 0 ] || printf '%s' "$out" | grep -Eq '\b(BAD|MISMATCH|FAIL|WRONG|DIFFER|Traceback)\b'; then echo "FAIL $f: $last"; fail=1; else echo "ok   $f: $last"; fi
done
python3 tests/test_server.py >/dev/null 2>&1 && echo "ok   tests/test_server.py" || { echo "FAIL tests/test_server.py"; fail=1; }
exit $fail
