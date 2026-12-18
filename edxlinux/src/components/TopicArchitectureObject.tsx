import React from 'react';
import { motion } from 'framer-motion';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  const isFs =
    topicId.includes('fhs') ||
    topicId.includes('inode') ||
    topicId.includes('chmod') ||
    topicId.includes('acl') ||
    topicId.includes('lvm');
  const isProc =
    topicId.includes('fork') ||
    topicId.includes('signal') ||
    topicId.includes('systemd') ||
    topicId.includes('journal') ||
    topicId.includes('strace');
  const isNet =
    topicId.includes('ip-routes') ||
    topicId.includes('ss-') ||
    topicId.includes('ufw') ||
    topicId.includes('tcpdump') ||
    topicId.includes('nginx');
  const isSysctl =
    topicId.includes('descriptor') ||
    topicId.includes('tcp-sysctl') ||
    topicId.includes('oom') ||
    topicId.includes('dirty') ||
    topicId.includes('ebpf');

  const labelLeft = isFs
    ? 'User Path (/var/log)'
    : isProc
    ? 'PID 1 (systemd)'
    : isNet
    ? 'NIC / Packet Wire'
    : isSysctl
    ? 'App / Socket Queue'
    : 'SSH / Bash Script';

  const labelMid = isFs
    ? 'VFS & Inode Table'
    : isProc
    ? 'Kernel Task / Signals'
    : isNet
    ? 'nftables + Socket Buffer'
    : isSysctl
    ? 'sysctl / Kernel VM'
    : 'OpenSSL / strict mode';

  const labelRight = isFs
    ? 'Block Storage (ext4/LVM)'
    : isProc
    ? 'journald / cgroups v2'
    : isNet
    ? 'App Listen (127.0.0.1)'
    : isSysctl
    ? 'NVMe / eBPF Telemetry'
    : 'Hardened Production';

  return (
    <div className="rounded-xl border border-slate-800 bg-[#050807] p-4">
      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">
        Live Kernel Architecture Flow
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-amber-400">LAYER 01</div>
          <div className="text-xs font-semibold text-white mt-0.5">{labelLeft}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-emerald-400">KERNEL BOUNDARY</div>
          <div className="text-xs font-semibold text-white mt-0.5">{labelMid}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-lg border border-sky-500/30 bg-sky-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-sky-400">OUTCOME</div>
          <div className="text-xs font-semibold text-white mt-0.5">{labelRight}</div>
        </motion.div>
      </div>
    </div>
  );
};
