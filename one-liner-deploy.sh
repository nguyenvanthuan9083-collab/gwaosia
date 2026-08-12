#!/bin/bash
# One-liner style deploy (concise version)
# Run from the project root after: export GITHUB_TOKEN=<your_pat>
set -e
: "${GITHUB_TOKEN:?Set GITHUB_TOKEN env var first: export GITHUB_TOKEN=ghp_...}"
git init -b main 2>/dev/null || git init
git config user.email "dev@gwaosia.com"
git config user.name "G Waosia Studio"
git add .
git commit -m "feat: initial G Waosia studio website" || echo "no changes"
git remote remove origin 2>/dev/null || true
git remote add origin "https://${GITHUB_TOKEN}@github.com/nguyenvanthuan9083-collab/gwaosia.git"
git push -u origin main:main --force
echo "--- enabling pages ---"
curl -sS -H "Authorization: token $GITHUB_TOKEN" -H "Accept: application/vnd.github+json" \
  -X POST "https://api.github.com/repos/nguyenvanthuan9083-collab/gwaosia/pages" \
  -d '{"source":{"branch":"main","path":"/"},"cname":"gwaosia.com","https_enforced":true}'
echo ""
echo "--- check pages ---"
sleep 3
curl -sS -H "Authorization: token $GITHUB_TOKEN" \
  "https://api.github.com/repos/nguyenvanthuan9083-collab/gwaosia/pages"
