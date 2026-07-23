'use client';

import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  CheckCircle2, 
  Terminal, 
  Download, 
  Zap, 
  HardDrive, 
  AlertTriangle, 
  ArrowRight,
  Clock,
  Layers,
  Server,
  ShieldCheck
} from 'lucide-react';

export default function LandingPage() {
  const [loadingTier, setLoadingTier] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === 'true') {
      setSuccess(true);
      setSessionId(urlParams.get('session_id') || 'mock_session');
    }
  }, []);

  const handleCheckout = async (tier: 'single' | 'cluster' | 'enterprise') => {
    try {
      setLoadingTier(tier);
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Checkout error: ' + (data.error || 'Failed to initiate checkout'));
      }
    } catch (err) {
      console.error(err);
      alert('Network or server error during checkout initiation.');
    } finally {
      setLoadingTier(null);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0B0F17]">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-amber-500/10 via-orange-500/5 to-transparent blur-[120px] rounded-full" />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0B0F17]/85 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-orange-500 to-amber-400 p-[1px] flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.3)]">
              <div className="w-full h-full bg-[#0B0F17] rounded-[7px] flex items-center justify-center">
                <ShieldAlert className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <span className="font-mono text-lg font-bold tracking-tight text-white">
              LXC<span className="text-amber-400">GUARD.DEV</span>
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <a href="#pricing" className="text-xs font-mono text-slate-300 hover:text-amber-400 transition-colors">
              Pricing Tiers
            </a>
            <button
              onClick={() => handleCheckout('single')}
              disabled={loadingTier !== null}
              className="px-4 py-2 text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 rounded-lg transition-all shadow-[0_0_15px_rgba(245,158,11,0.4)]"
            >
              Get Panic Shield ($14.99)
            </button>
          </div>
        </div>
      </nav>

      {/* SUCCESS DOWNLOAD BANNER */}
      {success && (
        <div className="w-full bg-emerald-950/90 border-b border-emerald-500/40 p-6 text-center">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3 text-left">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-white text-base">Payment Complete! Order Verified.</h3>
                <p className="text-emerald-300 text-xs font-mono">Your Proxmox Panic Shield asset zip is ready for immediate download.</p>
              </div>
            </div>
            <a
              href={`/api/download?session_id=${sessionId}`}
              className="px-6 py-3 bg-emerald-400 text-black font-extrabold text-sm rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:bg-emerald-300 transition-all flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download ZIP Package</span>
            </a>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-16 text-center">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-mono mb-6">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>ZERO-FULFILLMENT PROXMOX DEFENSE SUITE</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
          Stop Proxmox Storage Panics Before They<br />
          <span className="text-gradient-orange">Freeze Your Entire Cluster</span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
          A plug-and-play <strong className="text-white">5-minute defense kit</strong> for Proxmox VE. Automatically audit and cap LXC systemd journal logs, monitor thin-provisioned storage pools, and auto-heal disks before host lockups happen.
        </p>

        <div className="mt-8 flex items-center justify-center space-x-4">
          <a
            href="#pricing"
            className="px-8 py-4 text-base font-extrabold text-black bg-amber-400 hover:bg-amber-300 rounded-xl transition-all shadow-[0_0_25px_rgba(245,158,11,0.4)] hover:scale-105 flex items-center space-x-2"
          >
            <span>View Pricing Tiers</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* PRICING TIERS SECTION */}
      <section id="pricing" className="py-16 max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono text-amber-400 uppercase tracking-widest">MONETIZATION TIERS</span>
          <h2 className="text-3xl font-extrabold text-white mt-2">Select Your Defense License</h2>
          <p className="text-slate-400 text-sm mt-2">Instant digital delivery with zero human fulfillment delay.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Tier 1: Single Node */}
          <div className="glass-card p-8 rounded-2xl border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-slate-400 uppercase mb-2">SINGLE NODE LICENSE</div>
              <div className="text-4xl font-extrabold text-white mb-2">$14.99 <span className="text-xs text-slate-400 font-normal">/ one-time</span></div>
              <p className="text-xs text-slate-400 mb-6">Ideal for single Proxmox VE homelabs & standalone nodes.</p>

              <ul className="space-y-3 text-xs text-slate-300 mb-8">
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-amber-400 mr-2" /> `audit_lxc_journals.sh`</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-amber-400 mr-2" /> `apply_journald_limits.sh`</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-amber-400 mr-2" /> `pve_storage_watchdog.sh`</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-amber-400 mr-2" /> Systemd timer unit files</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-amber-400 mr-2" /> 5-minute setup guide</li>
              </ul>
            </div>

            <button
              onClick={() => handleCheckout('single')}
              disabled={loadingTier !== null}
              className="w-full py-3 font-bold text-sm text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-xl transition-all"
            >
              {loadingTier === 'single' ? 'Connecting...' : 'Get Single Node ($14.99)'}
            </button>
          </div>

          {/* Tier 2: Multi-Node MSP Cluster Pack (Featured) */}
          <div className="glass-card-amber p-8 rounded-2xl border-2 border-amber-400 relative flex flex-col justify-between transform md:-translate-y-3">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-amber-400 text-black font-mono text-[10px] font-bold uppercase rounded-full">
              MOST POPULAR FOR CLUSTERS
            </div>

            <div>
              <div className="text-xs font-mono text-amber-400 uppercase mb-2 mt-2">MSP CLUSTER PACK</div>
              <div className="text-4xl font-extrabold text-white mb-2">$39.99 <span className="text-xs text-slate-400 font-normal">/ unlimited nodes</span></div>
              <p className="text-xs text-slate-400 mb-6">Designed for multi-node Proxmox HA clusters & MSP environments.</p>

              <ul className="space-y-3 text-xs text-slate-200 mb-8">
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-amber-400 mr-2" /> Everything in Single Node</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-amber-400 mr-2" /> **Ansible Cluster Playbook**</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-amber-400 mr-2" /> **ZFS Auto-TRIM Watchdog**</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-amber-400 mr-2" /> Multi-webhook alert integration</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-amber-400 mr-2" /> Priority script updates</li>
              </ul>
            </div>

            <button
              onClick={() => handleCheckout('cluster')}
              disabled={loadingTier !== null}
              className="w-full py-3.5 font-extrabold text-sm text-black bg-amber-400 hover:bg-amber-300 rounded-xl transition-all shadow-[0_0_20px_rgba(245,158,11,0.4)]"
            >
              {loadingTier === 'cluster' ? 'Connecting...' : 'Get MSP Cluster Pack ($39.99)'}
            </button>
          </div>

          {/* Tier 3: Enterprise Bundle */}
          <div className="glass-card p-8 rounded-2xl border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-emerald-400 uppercase mb-2">ENTERPRISE BUNDLE</div>
              <div className="text-4xl font-extrabold text-white mb-2">$79.99 <span className="text-xs text-slate-400 font-normal">/ lifetime</span></div>
              <p className="text-xs text-slate-400 mb-6">Complete storage defense + Zero-Trust security blueprint.</p>

              <ul className="space-y-3 text-xs text-slate-300 mb-8">
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2" /> Everything in MSP Cluster Pack</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2" /> Authentik Zero-Trust Hardening Guide</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2" /> HAProxy Ingress Hardening Templates</li>
                <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2" /> Commercial Redistribution License</li>
              </ul>
            </div>

            <button
              onClick={() => handleCheckout('enterprise')}
              disabled={loadingTier !== null}
              className="w-full py-3 font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-all"
            >
              {loadingTier === 'enterprise' ? 'Connecting...' : 'Get Enterprise Bundle ($79.99)'}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0B0F17] py-8 text-center text-xs text-slate-500 font-mono">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>LXC GUARD © 2026 — Built for Proxmox VE Sysadmins</span>
          <span>Domain Verified: lxcguard.dev</span>
        </div>
      </footer>
    </div>
  );
}
