#!/usr/bin/env sh
# =============================================================
# deploy.sh — generic deployment script used by both
#             deploy_dev and deploy_prod GitLab CI jobs.
#
# Environment variables expected (set as CI/CD variables in
# GitLab Settings → CI/CD → Variables):
#
#   DEPLOY_ENV   : "development" | "production"
#   SERVER       : resolved automatically from DEV_SERVER or
#                  PROD_SERVER by .gitlab-ci.yml
#   API_KEY      : secret API key for the target server
#   CI_COMMIT_SHORT_SHA : provided automatically by GitLab
# =============================================================

set -euo pipefail

# ---- Validate required variables ----
: "${DEPLOY_ENV:?ERROR: DEPLOY_ENV is not set}"
: "${SERVER:?ERROR: SERVER is not set}"
: "${API_KEY:?ERROR: API_KEY is not set}"

ARTIFACT_DIR="dist"
RELEASE_TAG="${CI_COMMIT_SHORT_SHA:-local}"
TIMESTAMP=$(date +"%Y-%m-%dT%H:%M:%SZ" 2>/dev/null || echo "unknown")

echo "======================================================="
echo "  DEPLOYMENT SCRIPT"
echo "======================================================="
echo "  Environment : $DEPLOY_ENV"
echo "  Server      : $SERVER"
echo "  Release tag : $RELEASE_TAG"
echo "  Timestamp   : $TIMESTAMP"
echo "  Artifact    : $ARTIFACT_DIR/"
echo "======================================================="

# ---- Step 1: Verify build artefact exists ----
echo ""
echo "▶ Step 1/4 — Verifying build artefact..."
if [ ! -d "$ARTIFACT_DIR" ]; then
  echo "  ERROR: '$ARTIFACT_DIR' directory not found. Run 'npm run build' first."
  exit 1
fi
echo "  ✓ Build artefact found."

# ---- Step 2: Authenticate with target server ----
echo ""
echo "▶ Step 2/4 — Authenticating with $DEPLOY_ENV server..."
# In a real pipeline you would use SSH keys, kubectl, a deploy token, etc.
# Here we simulate auth by validating the API_KEY is non-empty (already done above).
echo "  ✓ API_KEY present (length=${#API_KEY}). Authentication passed."

# ---- Step 3: Transfer artefact ----
echo ""
echo "▶ Step 3/4 — Transferring artefact to $SERVER..."
# Real command would be something like:
#   rsync -avz --delete dist/ deploy@$SERVER:/var/www/app/
#   — or —
#   kubectl set image deployment/app app=$IMAGE_TAG (for k8s)
echo "  [SIMULATED] rsync -avz dist/ deploy@$SERVER:/var/www/app/"
echo "  ✓ Transfer complete."

# ---- Step 4: Restart / reload service ----
echo ""
echo "▶ Step 4/4 — Restarting application service..."
# Real command:
#   ssh deploy@$SERVER "pm2 reload app --update-env"
echo "  [SIMULATED] ssh deploy@$SERVER 'pm2 reload app --update-env'"
echo "  ✓ Service reloaded."

echo ""
echo "======================================================="
echo "  ✅ Deployment to '$DEPLOY_ENV' SUCCEEDED"
echo "  Release : $RELEASE_TAG"
echo "======================================================="
