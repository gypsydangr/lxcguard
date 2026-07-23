#!/usr/bin/env bash
# apply_journald_limits.sh - Enforce 100M journal cap on LXCs
set -euo pipefail

MAX_USE="100M"
MAX_FILE="25M"
RETENTION="7d"

apply_limit() {
    local vmid="$1"
    echo "[+] Injecting systemd-journald limits into LXC $vmid..."
    
    pct exec "$vmid" -- sh -c "
        sed -i 's/^#\?SystemMaxUse=.*/SystemMaxUse=${MAX_USE}/' /etc/systemd/journald.conf
        sed -i 's/^#\?SystemMaxFileSize=.*/SystemMaxFileSize=${MAX_FILE}/' /etc/systemd/journald.conf
        sed -i 's/^#\?MaxRetentionSec=.*/MaxRetentionSec=${RETENTION}/' /etc/systemd/journald.conf
        systemctl restart systemd-journald
    "
    echo "[✔] LXC $vmid journal capped to ${MAX_USE} & restarted."
}

if [ "$#" -eq 1 ]; then
    apply_limit "$1"
else
    echo "[*] No VMID specified. Applying journal cap to ALL running LXC containers..."
    for vmid in $(pct list | awk 'NR>1 {print $1}'); do
        status=$(pct status "$vmid" | awk '{print $2}')
        if [ "$status" = "running" ]; then
            apply_limit "$vmid"
        fi
    done
fi
