#!/usr/bin/env bash
# build-bundle.sh — Concatenates all wiki data files into a single JS bundle.
# This replaces the individual data-file HTTP requests with a single file load.
# Run this script whenever data files are added or changed.

set -e

WIKI_DIR="$(cd "$(dirname "$0")" && pwd)"
OUT="$WIKI_DIR/js/data-bundle.js"

echo "Building data bundle..."
echo "/* AUTO-GENERATED — do not edit directly. Run ./build-bundle.sh to regenerate. */" > "$OUT"
echo "" >> "$OUT"

DATA_DIR="$WIKI_DIR/js/data"

# Normalize and format data before bundle generation so every build uses the final organized hierarchy.
echo "Normalizing and validating data organization..."
node "$WIKI_DIR/scripts/validate-data-folders.js"
node "$WIKI_DIR/scripts/normalize-weapons.js"
node "$WIKI_DIR/scripts/format-data-files.js"
node "$WIKI_DIR/scripts/validate-data-hierarchy.js"

# Concatenate all JS data files in consistent order
find "$DATA_DIR" -type f -name "*.js" | sort | while IFS= read -r f; do
    rel="${f#$WIKI_DIR/}"
    echo "/* --- $rel --- */" >> "$OUT"
    cat "$f" >> "$OUT"
    echo "" >> "$OUT"
done

# Sentinel flag: tells registry scripts that all data is pre-loaded, skip loadScripts()
echo "" >> "$OUT"
echo "/* Sentinel: data bundle fully loaded */" >> "$OUT"
echo "window.__WANTED_DATA_BUNDLED = true;" >> "$OUT"

# Optimize static HTML images for lazy loading.
if [ -f "$WIKI_DIR/scripts/optimize-html-images.js" ]; then
    node "$WIKI_DIR/scripts/optimize-html-images.js"
fi

# Generate route-specific data bundles.
if [ -f "$WIKI_DIR/scripts/build-data-bundles.js" ]; then
    node "$WIKI_DIR/scripts/build-data-bundles.js"
fi

# Keep the homepage's raw HTML useful before client-side scripts run.
if [ -f "$WIKI_DIR/scripts/build-home-data-index.js" ]; then
    node "$WIKI_DIR/scripts/build-home-data-index.js"
fi

# Build Discord item embed pages
if [ -f "$WIKI_DIR/scripts/build-item-embeds.js" ]; then
    node "$WIKI_DIR/scripts/build-item-embeds.js"
fi

# Keep the crawler sitemap in sync with the item catalog used by the embed worker.
if [ -f "$WIKI_DIR/scripts/build-sitemap.js" ]; then
    node "$WIKI_DIR/scripts/build-sitemap.js"
fi

# Update all registry manifests to match current data files
if [ -f "$WIKI_DIR/scripts/build-manifests.js" ]; then
    echo "Updating registry manifests..."
    node "$WIKI_DIR/scripts/build-manifests.js"
fi

LINES=$(wc -l < "$OUT")
SIZE=$(du -sh "$OUT" | cut -f1)
COUNT=$(find "$DATA_DIR" -type f -name "*.js" | wc -l)

echo "Done! Bundle: $OUT"
echo "  Files merged: $COUNT"
echo "  Total lines:  $LINES"
echo "  File size:    $SIZE"

# Emit real directory-index pages before stamping versions, so all routes receive the new version metadata.
if [ -f "$WIKI_DIR/scripts/build-static-routes.js" ]; then
    echo ""
    echo "Generating static category routes..."
    node "$WIKI_DIR/scripts/build-static-routes.js"
fi

# Generate standalone data-backed guide pages.
if [ -f "$WIKI_DIR/scripts/build-guides.js" ]; then
    echo ""
    echo "Generating static guide pages..."
    node "$WIKI_DIR/scripts/build-guides.js"
fi

# Update site version and sync cache-busting version tags across assets and version.json
if [ -f "$WIKI_DIR/scripts/update-version.js" ]; then
    echo ""
    echo "Updating site version and cache-busting asset tags..."
    node "$WIKI_DIR/scripts/update-version.js"
fi
