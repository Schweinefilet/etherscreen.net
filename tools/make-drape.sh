#!/bin/sh
# Makes the cloth in the header again: img/drape.webp and js/drape.json. Takes about five minutes on a Mac with a graphics card.
# Needs Node, Blender 5 or newer, and Python with numpy and pillow. Nothing here is drawn by hand or by an AI. It is a simulation and a path tracer.
#   sh tools/make-drape.sh [work-folder]
set -e
cd "$(dirname "$0")/.."
work=${1:-$(mktemp -d)}
node tools/drape-sim.mjs "$work"
blender -b --factory-startup -P tools/drape-render.py -- "$work" 512
python3 tools/drape-pack.py "$work"
