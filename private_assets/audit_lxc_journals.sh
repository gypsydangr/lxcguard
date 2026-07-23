#!/usr/bin/env bash
# audit_lxc_journals.sh - Proxmox VE LXC Journal Audit Tool
set -euo pipefail

printf "%-10s %-20s %-15s %-15s\n" "VMID" "CONTAINER NAME" "STATUS" "JOURNAL SIZE"
printf "=================================================================\n"

for vmid in $(pct list | awk 'NR>1 {print $1}'); do
    status=$(pct status "$vmid" | awk '{print $2}')
    name=$(pct config "$vmid" | grep -i '^hostname:' | awk '{print $2}' || echo "N/A")
    
    if [ "$status" = "running" ]; then
        size=$(pct exec "$vmid" -- journalctl --disk-usage 2>/dev/null | awk '{print $7, $8}' || echo "Error / No systemd")
    else
        size="[STOPPED]"
    fi
    
    printf "%-10s %-20s %-15s %-15s\n" "$vmid" "$name" "$status" "$size"
done
