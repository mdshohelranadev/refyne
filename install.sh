#!/usr/bin/env sh
# Installs Refyne into the skills folder of each agent it finds.
# Usage: sh install.sh            (auto-detect)
#        sh install.sh /path/to/skills   (one folder you choose)
set -eu

SRC="$(cd "$(dirname "$0")" && pwd)"

install_to() {
  dest="$1/refyne"
  mkdir -p "$1"
  rm -rf "$dest"
  mkdir -p "$dest"
  (cd "$SRC" && tar --exclude=.git --exclude=node_modules -cf - .) | (cd "$dest" && tar -xf -)
  echo "Installed to $dest"
}

if [ "$#" -gt 0 ]; then
  install_to "$1"
  exit 0
fi

found=0
for skills in "$HOME/.claude/skills" "$HOME/.agents/skills" "$HOME/.gemini/config/skills"; do
  if [ -d "$(dirname "$skills")" ]; then
    install_to "$skills"
    found=1
  fi
done

if [ "$found" -eq 0 ]; then
  echo "No known agent folder found. Run: sh install.sh /path/to/your/skills"
  exit 1
fi
