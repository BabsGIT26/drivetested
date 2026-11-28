#!/bin/sh
# Vercel Ignored Build Step. Exit 0 skips the build; exit 1 proceeds with it.
#
# Skip only when the latest commit message contains the skip-deploy marker
# AND that commit is less than 2 hours old. Batched file pushes can still skip
# the build, but a deploy-hook rebuild the next morning will run even if
# main's tip still carries that marker.
#
# Fail open (build) if git or a commit timestamp is unavailable. git log -1
# works with a shallow clone because it only needs the commit being built.
MARKER='[skip deploy]'
set +e
msg=$(git log -1 --pretty=%B 2>/dev/null) || exit 1
ts=$(git log -1 --format=%ct 2>/dev/null) || exit 1
case "$ts" in
  ''|*[!0-9]*) exit 1 ;;
esac
now=$(date +%s 2>/dev/null) || exit 1
if printf '%s' "$msg" | grep -Fq "$MARKER"; then
  age=$((now - ts))
  if [ "$age" -ge 0 ] && [ "$age" -lt 7200 ]; then
    exit 0
  fi
fi
exit 1
