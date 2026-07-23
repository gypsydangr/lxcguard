#!/usr/bin/env bash
# pve_storage_watchdog.sh - Storage Guard with Webhook Notification
set -euo pipefail

THRESHOLD=85
WEBHOOK_URL="${WEBHOOK_URL:-}" # Discord/Slack/Telegram webhook URL

check_storage() {
    df -H | grep -E '^/dev/' | while read -r line; do
        usage=$(echo "$line" | awk '{print $5}' | sed 's/%//')
        mount=$(echo "$line" | awk '{print $6}')
        
        if [ "$usage" -ge "$THRESHOLD" ]; then
            msg="⚠️ [PROXMOX STORAGE ALERT] Mount '$mount' reached ${usage}% capacity! Executing emergency journal vacuum..."
            echo "$msg"
            
            # Emergency vacuum host and LXCs
            journalctl --vacuum-size=100M || true
            for vmid in $(pct list | awk 'NR>1 {print $1}'); do
                if [ "$(pct status $vmid | awk '{print $2}')" = "running" ]; then
                    pct exec "$vmid" -- journalctl --vacuum-size=50M || true
                fi
            done
            
            if [ -n "$WEBHOOK_URL" ]; then
                curl -s -H "Content-Type: application/json" -X POST -d "{\"content\": \"$msg\"}" "$WEBHOOK_URL" || true
            fi
        fi
    done
}

check_storage
