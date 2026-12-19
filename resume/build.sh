#!/bin/sh
# Print resume/resume.html to public/resume.pdf with headless Chrome (macOS).
set -e
cd "$(dirname "$0")/.."
PROFILE=$(mktemp -d)
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --user-data-dir="$PROFILE" --no-pdf-header-footer \
  --print-to-pdf="$PWD/public/resume.pdf" "file://$(printf %s "$PWD" | sed 's/ /%20/g')/resume/resume.html"
