#!/bin/zsh
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$PROJECT_DIR"

if [[ ! -f "build/icon.icns" ]]; then
  echo "→ Generiere minimalistisches macOS App-Icon..."
  chmod +x scripts/generate-icon.sh
  ./scripts/generate-icon.sh
fi

echo "→ Baue React/Vite Frontend (TypeScript + Production Bundle)..."
npm run build

echo "→ Baue installierbare macOS Desktop-App (.app & .dmg) via electron-builder..."
CSC_IDENTITY_AUTO_DISCOVERY=false npx electron-builder --mac

BUILT_APP=""
if [[ -d "release/mac-arm64/Yuno 2.0.app" ]]; then
  BUILT_APP="release/mac-arm64/Yuno 2.0.app"
elif [[ -d "release/mac/Yuno 2.0.app" ]]; then
  BUILT_APP="release/mac/Yuno 2.0.app"
fi

if [[ -n "$BUILT_APP" ]]; then
  mkdir -p "$HOME/Applications"
  rm -rf "$HOME/Applications/Yuno 2.0.app"
  cp -R "$BUILT_APP" "$HOME/Applications/Yuno 2.0.app"
  echo "✓ Yuno 2.0.app aktualisiert unter: $HOME/Applications/Yuno 2.0.app"
fi

echo "✓ Fertig! Installer (.dmg) und App-Bundle liegen in: $PROJECT_DIR/release/"
