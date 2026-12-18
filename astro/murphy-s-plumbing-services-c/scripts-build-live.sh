#!/bin/bash
# Build Option C for the client's live domain and deploy to Cloudflare Pages.
#   bash scripts-build-live.sh            (build + deploy)
#   bash scripts-build-live.sh --no-deploy
# Staging stays on astro.config.mjs (site staging.tideloc.com.au, base /cold/.../v3).
set -euo pipefail
cd "$(dirname "$0")"
SITE=https://murphysplumbingservices.com.au
PROJECT=murphys-plumbing-services
PUBLIC_LIVE=1 npx astro build --site "$SITE" --base /
# robots.txt is shared with staging; point its sitemap at the live domain.
sed -i '' "s#^Sitemap: .*#Sitemap: $SITE/sitemap-index.xml#" dist/robots.txt
if [ "${1:-}" != "--no-deploy" ]; then
  set +u; source ~/.nvm/nvm.sh; nvm use 24 >/dev/null; set -u  # wrangler needs Node 22+; nvm.sh trips set -u
  export CLOUDFLARE_ACCOUNT_ID=92ace353bdf27fc1335449186dc25f5e
  export CLOUDFLARE_API_TOKEN=$(cat ~/.config/tideloc/cloudflare-pages-token)
  npx wrangler pages deploy dist --project-name "$PROJECT" --branch main --commit-dirty=true
  # Prove the deploy landed: the live form must target the client endpoint, never the demo one.
  sleep 8
  curl -s "https://$PROJECT.pages.dev/contact/" | grep -q "api/portal/site/" || { echo "DEPLOY CHECK FAILED: live contact form is not on the client endpoint" >&2; exit 1; }
  echo "deploy check ok"
fi
