#!/bin/sh
# Vercel Ignored Build Step. Exit 0 skips the build; exit 1 proceeds with it.
#
# Skip only when the latest commit message contains [skip deploy] AND that
# commit is less than 2 hours old. That lets batched file pushes skip the
# build, while a deploy-hook rebuild the next morning still runs even if
# main's tip still carries [skip deploy].
#
# Fail open (build) if git or a commit timestamp is unavailable. git log -1
# works with a shallow clone because it only needs the commit being built.
set +e
msg=$(git log -1 --pretty=%B 2>/dev/null) || exit 1
ts=$(git log -1 --format=%ct 2>/dev/null) || exit 1
case "$ts" in
  ''|*[!0-9]*) exit 1 ;;
esac
now=$(date +%s 2>/dev/null) || exit 1
if printf '%s' "$msg" | grep -q '\[skip deploy\]'; then
  age=$((now - ts))
  if [ "$age" -ge 0 ] && [ "$age" -lt 7200 ]; then
    exit 0
  fi
fi
exit 1
