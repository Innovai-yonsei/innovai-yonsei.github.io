#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CONDA_BIN="/home/ada6k4_02/miniconda/condabin/conda"
PORT="${1:-4000}"

cd "$REPO_DIR"

echo "Starting InnovAI local preview server on http://localhost:${PORT} (LiveReload enabled)..."
echo "Press Ctrl+C to stop."

exec "$CONDA_BIN" run --no-capture-output -n innovai-preview \
  bundle exec jekyll serve --host 0.0.0.0 --port "$PORT" --livereload
