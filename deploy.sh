#!/bin/bash
# ====================================================================
# G Waosia Studio - Deployment Script
# ====================================================================
# Pushes the local site to GitHub and enables Pages with custom domain
# and forced HTTPS. Run from the project root.
#
# Usage:
#   export GITHUB_TOKEN=<your_personal_access_token>
#   ./deploy.sh
#
# Requirements: git, curl, jq (for pretty API output)
# ====================================================================

set -e

REPO_URL="https://github.com/nguyenvanthuan9083-collab/gwaosia.git"
GITHUB_TOKEN="${GITHUB_TOKEN:-}"
BRANCH="main"
CUSTOM_DOMAIN="gwaosia.com"

# Go to the project directory
cd "$(dirname "$0")"

echo "================================================"
echo "  G Waosia Studio — Deploy Script"
echo "================================================"
echo "  Repo:        $REPO_URL"
echo "  Branch:      $BRANCH"
echo "  Domain:      $CUSTOM_DOMAIN"
echo "================================================"
echo ""

# Check prerequisites
for cmd in git curl; do
  if ! command -v "$cmd" >/dev/null 2>&1; then
    echo "❌ Missing required command: $cmd"
    exit 1
  fi
done

# Verify token is provided
if [ -z "$GITHUB_TOKEN" ]; then
  echo "❌ GITHUB_TOKEN env var not set. Set it and re-run:"
  echo "   export GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxx"
  echo "   ./deploy.sh"
  exit 1
fi

# Step 1: Initialize repo (if needed) and configure
echo "→ Step 1: Initializing Git repository..."
if [ ! -d .git ]; then
  git init -b "$BRANCH" 2>&1 || git init 2>&1
fi
git config user.email "dev@gwaosia.com"
git config user.name "G Waosia Studio"
echo "  ✓ Git initialized"
echo ""

# Step 2: Stage all files
echo "→ Step 2: Staging files..."
git add .
FILES_COUNT=$(git status --short | wc -l | tr -d ' ')
echo "  ✓ Staged $FILES_COUNT files"
echo ""

# Step 3: Commit
echo "→ Step 3: Creating commit..."
git commit -m "feat: initial G Waosia studio website

- Home, Services, Contact, Privacy, Terms, 404 pages
- SVG animal mascots (fox, bear, cat, rabbit, owl, dog, panda, penguin, hedgehog)
- Generated PNG hero illustrations
- CSS design system with BMW-inspired + cartoon animal theme
- Vanilla JS animations, scroll-reveal, parallax, counters
- Comprehensive privacy policy (GDPR, CCPA, COPPA, LGPD, PIPL, 14 ad networks)
- Comprehensive terms of service (app store, IAP, ad platforms, country-specific)
- SEO: meta tags, OG, Twitter Card, JSON-LD, sitemap.xml, robots.txt
- CNAME for gwaosia.com, app-ads.txt for 14 ad networks
- WCAG 2.2 AA accessibility" 2>&1 || echo "  (commit was a no-op or already done)"
echo ""

# Step 4: Push to GitHub
echo "→ Step 4: Pushing to GitHub..."
git remote remove origin 2>/dev/null || true
git remote add origin "https://${GITHUB_TOKEN}@${REPO_URL#https://}"
git push -u origin "$BRANCH:$BRANCH" --force 2>&1
echo "  ✓ Pushed"
echo ""

# Step 5: Enable GitHub Pages with custom domain
echo "→ Step 5: Enabling GitHub Pages..."
PAGES_RESPONSE=$(curl -sS -w "\nHTTP_STATUS:%{http_code}" \
  -H "Authorization: token $GITHUB_TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -X POST "https://api.github.com/repos/nguyenvanthuan9083-collab/gwaosia/pages" \
  -d "{\"source\":{\"branch\":\"$BRANCH\",\"path\":\"/\"},\"cname\":\"$CUSTOM_DOMAIN\",\"https_enforced\":true}")

HTTP_STATUS=$(echo "$PAGES_RESPONSE" | grep -oE 'HTTP_STATUS:[0-9]+' | cut -d: -f2)
echo "  Status: $HTTP_STATUS"
echo "  Response: $(echo "$PAGES_RESPONSE" | sed 's/HTTP_STATUS:.*//')"
echo ""

# Step 6: Check Pages status
echo "→ Step 6: Verifying Pages deployment..."
sleep 3
PAGES_CHECK=$(curl -sS \
  -H "Authorization: token $GITHUB_TOKEN" \
  "https://api.github.com/repos/nguyenvanthuan9083-collab/gwaosia/pages")
echo "$PAGES_CHECK"
echo ""

echo "================================================"
echo "  ✅ Deployment complete!"
echo "================================================"
echo "  Site URL:  https://$CUSTOM_DOMAIN"
echo "  Pages URL: https://nguyenvanthuan9083-collab.github.io/gwaosia/"
echo "================================================"
echo ""
echo "Note: DNS propagation and HTTPS provisioning may take up to 1 hour."
echo "Note: Ensure your DNS A records point to GitHub Pages IPs:"
echo "  185.199.108.153"
echo "  185.199.109.153"
echo "  185.199.110.153"
echo "  185.199.111.153"
echo "Or a CNAME to nguyenvanthuan9083-collab.github.io"
