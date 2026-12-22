#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
GH_BIN="/home/ada6k4_02/.local/bin/gh"
export GH_CONFIG_DIR="/home/ada6k4_02/.config/gh-innovai"

cd "$REPO_DIR"

# 1. Verify branch and GitHub auth
BRANCH="$(git rev-parse --abbrev-ref HEAD)"
if [[ "$BRANCH" != "main" ]]; then
  echo "Error: current branch is '$BRANCH' (expected 'main')." >&2
  exit 1
fi

if ! "$GH_BIN" auth status >/dev/null 2>&1; then
  echo "Error: not logged in to Innovai-yonsei in $GH_CONFIG_DIR" >&2
  echo "Run: GH_CONFIG_DIR=$GH_CONFIG_DIR $GH_BIN auth login -h github.com -p https" >&2
  exit 1
fi

# 2. Commit local changes if any
if [[ -n "$(git status --porcelain)" ]]; then
  COMMIT_MSG="${1:-Update site ($(date '+%Y-%m-%d %H:%M'))}"
  git add -A
  git commit -m "$COMMIT_MSG"
fi

# 3. Push if ahead of origin/main
AHEAD="$(git rev-list --count origin/main..HEAD)"
if [[ "$AHEAD" -eq 0 ]]; then
  echo "No new commits to push. Triggering workflow_dispatch or exiting."
  echo "To force rebuild, run: GH_CONFIG_DIR=$GH_CONFIG_DIR $GH_BIN workflow run deploy.yml"
  exit 0
fi

echo "Pushing $AHEAD commit(s) to origin/main..."
git push origin main

# 4. Watch the Deploy site workflow
echo "Waiting for GitHub Actions 'Deploy site' workflow to start..."
sleep 4
REPO="Innovai-yonsei/innovai-yonsei.github.io"
RUN_ID="$("$GH_BIN" run list -R "$REPO" --workflow=deploy.yml --branch=main --limit=1 --json databaseId --jq '.[0].databaseId')"
if [[ -n "$RUN_ID" && "$RUN_ID" != "null" ]]; then
  echo "Watching workflow run $RUN_ID..."
  "$GH_BIN" run watch "$RUN_ID" -R "$REPO" --exit-status
else
  echo "Could not find workflow run ID automatically. Check with:"
  echo "  GH_CONFIG_DIR=$GH_CONFIG_DIR $GH_BIN run list -R $REPO --workflow=deploy.yml"
  exit 1
fi

echo "Deployment complete: https://innovai.yonsei.ac.kr/"
