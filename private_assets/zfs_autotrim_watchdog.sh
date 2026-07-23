#!/usr/bin/env bash
# zfs_autotrim_watchdog.sh - Proxmox VE ZFS TRIM & Fragmentation Guard
set -euo pipefail

# Scans all ZFS pools on the host
zpool list -H -o name,frag,cap | while read -r name frag cap; do
    frag_num=$(echo "$frag" | sed 's/%//')
    cap_num=$(echo "$cap" | sed 's/%//')
    
    echo "[+] ZFS Pool: $name | Capacity: ${cap}% | Fragmentation: ${frag}%"
    
    if [ "$frag_num" -ge 40 ]; then
        echo "[!] High fragmentation detected on $name (${frag}%). Initiating ZFS TRIM..."
        zpool trim "$name" || true
    fi
done
