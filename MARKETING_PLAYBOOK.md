# LXC Guard (`lxcguard.dev`) Organic Growth & Monetization Playbook

## 1. Product Positioning & Value Proposition
- **Product**: LXC Guard / Proxmox LXC Panic Shield
- **Target Audience**: Homelab owners, DevOps engineers, MSP sysadmins running Proxmox VE.
- **Price Point**: 
  - Single Node License: **$14.99**
  - MSP Cluster Pack: **$39.99**
  - Enterprise Security & Storage Bundle: **$79.99**
- **Fulfillment Cost**: **$0.00** (Instant ZIP download).

---

## 2. Reddit Growth Sequence (High-Intent Technical Outlets)

### Channel 1: `r/proxmox` & `r/homelab`
**Title**: *PSA: How an uncapped LXC journal file can freeze your entire Proxmox ZFS pool overnight (and the 5-minute fix)*

**Body Copy**:
> Hey everyone,
>
> If you run Docker, Frigate, Plex, or Sonarr inside unprivileged/privileged LXC containers on Proxmox VE, you might have an unnoticed hazard sitting on your host.
>
> **The Issue**:
> By default, standard Debian/Ubuntu LXC templates do NOT enforce log caps on `systemd-journald`. If a service goes into a crash loop, journald will happily write 30GB+ of logs to `/var/log/journal`.
>
> On thin-provisioned ZFS or LVM-thin pools, once pool utilization hits 100%, Proxmox instantly revokes storage writes across ALL virtual machines on that pool. Your Web GUI drops offline, SSH stops responding, and VM disks corrupt.
>
> **Quick Audit CLI Snippet**:
> Run this on your PVE host to check log consumption across all LXCs:
> ```bash
> for vmid in $(pct list | awk 'NR>1 {print $1}'); do
>   echo "VMID $vmid: $(pct exec $vmid -- journalctl --disk-usage 2>/dev/null || echo 'N/A')"
> done
> ```
>
> **The Fix**:
> Inject `SystemMaxUse=100M` and `MaxRetentionSec=7d` into `/etc/systemd/journald.conf` inside your LXCs.
>
> I packaged a turnkey, zero-dependency script pack (includes cluster auditor, 1-click enforcer, host watchdog daemon, and Ansible cluster playbook):
> 👉 **Check out LXC Guard**: https://lxcguard.dev

---

## 3. X / Twitter Organic Launch Thread

**Tweet 1**:
> 🚨 The silent killer of Proxmox clusters: How a single un-capped LXC journal file can freeze your entire ZFS storage pool overnight.
>
> Here is why it happens and how to fix it in 5 minutes. 🧵👇

**Tweet 2**:
> By default, LXC container templates on Proxmox VE don't set a hard limit on `systemd-journald`.
>
> An error loop inside a container can write 20GB+ of logs into `/var/log/journal` in under two hours.

**Tweet 3**:
> On thin-provisioned ZFS or LVM-thin storage, when the pool hits 100% capacity, Proxmox freezes I/O across ALL VMs and LXCs on that storage.
>
> Total node lockup. Corrupted root filesystems.

**Tweet 4**:
> To fix it manually:
> 1. Edit `/etc/systemd/journald.conf` inside your LXC.
> 2. Set `SystemMaxUse=100M` and `MaxRetentionSec=7d`.
> 3. Run `systemctl restart systemd-journald`.

**Tweet 5**:
> Running 10+ LXCs across multiple nodes?
>
> I built LXC Guard: a plug-and-play script kit & Ansible playbook that audits, caps, and sets up host storage watchdogs automatically.
>
> 🔒 Protect your cluster today for $14.99: https://lxcguard.dev

---

## 4. HackerNews / Show HN Pitch
**Title**: *Show HN: LXC Guard – Prevent Proxmox storage pool panics from uncapped container logs*
**Link**: `https://lxcguard.dev`
