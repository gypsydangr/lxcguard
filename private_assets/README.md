# PROXMOX LXC PANIC SHIELD (LXC GUARD)
## Quick Start Implementation Guide

Thank you for purchasing **LXC Guard / Proxmox Panic Shield**!

### Installation Instructions (5 Minutes)

1. **Audit Your LXC Containers**:
   ```bash
   chmod +x audit_lxc_journals.sh
   ./audit_lxc_journals.sh
   ```

2. **Enforce 100M Journal Limit Across All LXCs**:
   ```bash
   chmod +x apply_journald_limits.sh
   ./apply_journald_limits.sh
   ```
   *(Or specify a single VMID: `./apply_journald_limits.sh 105`)*

3. **Install Host Storage Watchdog**:
   ```bash
   chmod +x pve_storage_watchdog.sh
   cp pve_storage_watchdog.sh /usr/local/bin/
   cp pve-watchdog.service pve-watchdog.timer /etc/systemd/system/
   
   systemctl daemon-reload
   systemctl enable --now pve-watchdog.timer
   ```

4. **Verify Watchdog Timer**:
   ```bash
   systemctl status pve-watchdog.timer
   ```

Your Proxmox VE node is now protected against thin-provisioning storage panics and un-capped LXC systemd logs!
