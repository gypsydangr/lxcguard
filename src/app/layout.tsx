import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'LXC Guard | Proxmox VE Storage Panic & Journal Shield Kit',
  description: 'Plug-and-play defense kit for Proxmox VE sysadmins. Cap LXC journal logs, audit cluster storage, and prevent thin-provisioning host lockups in 5 minutes.',
  keywords: ['Proxmox VE', 'LXC Storage Panic', 'systemd-journald', 'Homelab Security', 'ZFS Thin Provisioning', 'Proxmox Watchdog'],
  openGraph: {
    title: 'LXC Guard | Proxmox LXC Storage Panic Shield',
    description: 'Stop Proxmox storage panics before they freeze your homelab or cluster. 5-minute turnkey defense kit.',
    url: 'https://lxcguard.dev',
    siteName: 'LXC Guard',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0B0F17] text-slate-100 antialiased selection:bg-amber-500/30 selection:text-amber-400">
        {children}
      </body>
    </html>
  );
}
