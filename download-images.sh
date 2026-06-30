#!/usr/bin/env bash
# Download Jay Bird's Deli & Diner images into ./images
# Run on a machine with normal internet access (e.g. your Mac terminal):
#   cd jay-birds-deli-diner && bash download-images.sh
set -euo pipefail
DEST="$(cd "$(dirname "$0")" && pwd)/images"
mkdir -p "$DEST"

dl () { # url  outfile
  echo "Fetching $2"
  curl -fL --retry 3 -o "$DEST/$2" "$1" && file "$DEST/$2" | grep -qiE 'image|JPEG|PNG' \
    && echo "  OK" || { echo "  FAILED: $2"; rm -f "$DEST/$2"; }
}

dl "https://images.squarespace-cdn.com/content/v1/67e6c9d3646d185a2f3f6fd7/45e8801a-64ce-46ec-af5e-f4ff87b02a57/Jay+Bird%27s+Deli+%26+Diner+Online+Ordering+Logo.png?format=1500w" "logo.png"
dl "https://images.squarespace-cdn.com/content/v1/67e6c9d3646d185a2f3f6fd7/b6b01c5d-f2b2-4865-914d-d96f3570973b/Jay+Bird%27s+Deli+%26+Diner+Online+Ordering+Image.jpg" "hero-food.jpg"
dl "https://tb-static.uber.com/prod/image-proc/processed_images/80c52a0ad4bc5ab4584fdfbbc515d306/dfe73df3a8123af1971eabf3eeff9ac1.jpeg" "storefront.jpg"

echo "---- Done. Files in $DEST"
ls -la "$DEST"
