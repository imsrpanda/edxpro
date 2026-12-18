import React, { useState } from 'react';
import { X, Copy, Check, Terminal } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sections = [
  {
    title: 'Filesystem, Inodes & Disk Rescue',
    items: [
      { cmd: 'df -ih', desc: 'Check inode exhaustion (100% IUse%)' },
      { cmd: 'lsof +L1 | grep deleted', desc: 'Find unlinked files still held open by PIDs' },
      { cmd: 'truncate -s 0 /var/log/app.log', desc: 'Zero active log without breaking FD' },
      { cmd: 'chmod 2770 /srv/team', desc: 'Owner/group rwx + SGID group inheritance' },
      { cmd: 'lvextend -r -L +20G /dev/vg/lv', desc: 'Grow LVM volume + filesystem online' }
    ]
  },
  {
    title: 'Processes, systemd & Syscalls',
    items: [
      { cmd: 'ps -eo pid,ppid,stat,comm | awk \'$3~/[DZ]/\'', desc: 'Find D-state I/O stalls & Z zombies' },
      { cmd: 'systemctl daemon-reload && systemctl restart app', desc: 'Reload unit edits safely' },
      { cmd: 'journalctl -u app -b -1 -p err', desc: 'Errors from previous boot crash' },
      { cmd: 'strace -f -T -e trace=openat,connect ./app', desc: 'Trace missing files & network hangs' }
    ]
  },
  {
    title: 'Networking, Sockets & Firewalls',
    items: [
      { cmd: 'ip route get 10.0.5.12', desc: 'Ask kernel exact route & source IP' },
      { cmd: 'sudo ss -tulpn', desc: 'All listening TCP/UDP ports & owning PIDs' },
      { cmd: 'ss -tan | awk \'NR>1{print $1}\' | sort | uniq -c', desc: 'Count CLOSE_WAIT / TIME_WAIT sockets' },
      { cmd: 'sudo tcpdump -nn -i any port 443 -c 20', desc: 'Capture wire packets without slow DNS' },
      { cmd: 'sudo ufw allow 22/tcp && sudo ufw enable', desc: 'Always allow SSH before enabling UFW' }
    ]
  },
  {
    title: 'sysctl, OOM, Bash & Text Pipelines',
    items: [
      { cmd: 'cat /proc/$(pgrep -n nginx)/limits', desc: 'Verify live LimitNOFILE of running PID' },
      { cmd: 'sudo dmesg -T | grep -i "killed process"', desc: 'Confirm OOM Killer assassinations' },
      { cmd: 'set -euo pipefail', desc: 'Crash-safe Bash strict mode' },
      { cmd: 'openssl s_client -connect host:443 -servername host', desc: 'Inspect SNI cert chain & expiry' },
      { cmd: 'awk \'$9>=500{print $1}\' access.log | sort | uniq -c | sort -rn', desc: 'Top IPs triggering 5xx errors' }
    ]
  }
];

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  if (!isOpen) return null;

  const copy = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    sounds.playSuccess();
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-4xl max-h-[85vh] bg-[#0b100e] border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
          <div className="flex items-center gap-2.5">
            <Terminal className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="text-base font-bold text-white">Linux 3 AM On-Call Cheat Sheet</h2>
              <p className="text-xs text-slate-400">Click any command to copy directly to clipboard</p>
            </div>
          </div>
          <button
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {sections.map((sec) => (
            <div
              key={sec.title}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-3"
            >
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                {sec.title}
              </h3>
              <div className="space-y-2.5">
                {sec.items.map((item) => (
                  <button
                    key={item.cmd}
                    onClick={() => copy(item.cmd)}
                    className="w-full text-left group p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80 hover:border-amber-500/40 transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-xs font-mono text-emerald-300 break-all">
                        {item.cmd}
                      </code>
                      {copiedCmd === item.cmd ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-600 group-hover:text-amber-400 shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
