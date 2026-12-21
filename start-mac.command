#!/bin/bash
# Double-click this file on a Mac to play. (If macOS blocks it: right-click > Open.)
cd "$(dirname "$0")"
PORT=8642
if [ ! -f "dist/index.html" ]; then
  echo "The game files are missing. Please make sure the 'dist' folder is next to this file."
  read -n 1 -s -r -p "Press any key to close"
  exit 1
fi
echo ""
echo "  Ek Din Kathmandu Ma - starting..."
echo "  Your browser will open in a moment. Keep this window open while you play."
echo "  Close this window to stop the game."
echo ""
(sleep 1.5; open "http://localhost:$PORT/") &
if command -v node >/dev/null 2>&1; then
  node scripts/serve.mjs $PORT
elif xcode-select -p >/dev/null 2>&1 && command -v python3 >/dev/null 2>&1; then
  python3 -m http.server $PORT --directory dist
else
  # No local server available: the game also works opened directly from disk.
  open "dist/index.html"
fi
