#!/usr/bin/env bash
set -euo pipefail

CONF_FILE="/etc/sysctl.d/99-inotify.conf"
VALUE="fs.inotify.max_user_watches=524288"

echo "This script will write ${CONF_FILE} and reload sysctl settings. Requires sudo."

if [ "$EUID" -ne 0 ]; then
  echo "Run with sudo: sudo bash $0"
  exit 1
fi

echo "Writing ${CONF_FILE}..."
echo "${VALUE}" > "${CONF_FILE}"

echo "Reloading sysctl..."
sysctl --system

echo "Current value:"
cat /proc/sys/fs/inotify/max_user_watches

echo "Done. Now run: npm run dev"
