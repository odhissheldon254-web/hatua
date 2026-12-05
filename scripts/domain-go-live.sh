#!/usr/bin/env bash
# Switch Hatua to https://hatua.odhis.co.ke — run ONLY after Truehost's record exists.
# Order matters (learned on vintage/sosick): DNS first, then the Pages custom
# domain, then the certificate, then Enforce HTTPS.
set -euo pipefail
cd "$(dirname "$0")/.."
DOMAIN=hatua.odhis.co.ke
TARGET=odhissheldon254-web.github.io.
REPO=odhissheldon254-web/hatua

echo "1/5 Checking DNS on two public resolvers…"
for r in 1.1.1.1 8.8.8.8; do
  got=$(dig +short CNAME "$DOMAIN" @"$r" | head -1)
  if [ "$got" != "$TARGET" ]; then echo "   $r says '${got:-nothing}', not $TARGET. Not ready yet — stopping, nothing changed."; exit 1; fi
  echo "   $r: $DOMAIN -> $got ✓"
done

echo "2/5 Adding the CNAME file (committed with the repo's no-reply email)…"
case "$(git config user.email)" in *noreply.github.com) ;; *) echo "   git email is not a noreply address — stopping."; exit 1;; esac
if [ "$(cat CNAME 2>/dev/null)" != "$DOMAIN" ]; then
  printf '%s\n' "$DOMAIN" > CNAME
  git add CNAME
  git commit -q -m "Serve Hatua at $DOMAIN"
fi
git push -q origin main
echo "   pushed ✓"

echo "3/5 Telling GitHub Pages about the domain…"
gh api -X PUT "repos/$REPO/pages" -f cname="$DOMAIN" >/dev/null
echo "   set ✓"

echo "4/5 Waiting for the HTTPS certificate (can take up to ~15 minutes)…"
for i in $(seq 1 60); do
  st=$(gh api "repos/$REPO/pages" --jq '.https_certificate.state // "none"')
  [ "$st" = "approved" ] && break
  printf '   %s… ' "$st"; sleep 20
done
echo
[ "$st" = "approved" ] || { echo "   Certificate not ready yet ($st). Run this script again later; it is safe to repeat."; exit 1; }
gh api -X PUT "repos/$REPO/pages" -F https_enforced=true >/dev/null
echo "   certificate approved, HTTPS enforced ✓"

echo "5/5 Checking the live site…"
code=$(curl -s -o /dev/null -w '%{http_code}' "https://$DOMAIN/")
redir=$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "http://$DOMAIN/")
old=$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "https://odhissheldon254-web.github.io/hatua/")
echo "   https://$DOMAIN/ -> $code"
echo "   http  -> $redir"
echo "   old github.io address -> $old"
[ "$code" = "200" ] && echo "LIVE at https://$DOMAIN/" || { echo "Site not answering 200 yet; try again in a few minutes."; exit 1; }
