#!/bin/sh
# Collects only the files that belong on the website.
set -e
rm -rf _site
mkdir _site
cp -r *.html *.svg *.jpg *.webp fonts felagar lang _site/
