import React, { useState } from 'react';
import { X, Copy, Check, Cloud } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sections = [
  {
    title: 'Terraform Core & State Rescue',
    items: [
      { cmd: 'terraform fmt -check -recursive && terraform validate', desc: 'Pre-flight syntax & formatting check' },
      { cmd: 'terraform plan -generate-config-out=imported.tf', desc: 'Auto-generate HCL from `import {}` blocks' },
      { cmd: 'terraform force-unlock <LOCK_ID>', desc: 'Release stale Azure Blob lease after crashed runner' },
      { cmd: 'ARM_USE_OIDC=true', desc: 'Authenticate azurerm provider & backend passwordless' }
    ]
  },
  {
    title: 'Azure Networking & Private Link',
    items: [
      { cmd: '2^(32 - prefix) - 5', desc: 'Usable IPs in an Azure subnet (5 reserved!)' },
      { cmd: 'privatelink.vaultcore.azure.net', desc: 'Private DNS Zone for Azure Key Vault' },
      { cmd: 'privatelink.database.windows.net', desc: 'Private DNS Zone for Azure SQL' },
      { cmd: 'az network watcher test-ip-flow', desc: 'Verify which NSG rule allowed/denied a packet' }
    ]
  },
  {
    title: 'AKS, Container Apps & ACR',
    items: [
      { cmd: 'az aks get-credentials -g rg-prod -n aks-prod', desc: 'Fetch kubeconfig for AKS cluster' },
      { cmd: 'admin_enabled = false', desc: 'Disable static ACR password; grant AcrPull RBAC' },
      { cmd: 'system:serviceaccount:<ns>:<sa>', desc: 'Federated Workload Identity subject format' },
      { cmd: 'network_plugin_mode = "overlay"', desc: 'Prevent AKS VNet IP exhaustion with CNI Overlay' }
    ]
  },
  {
    title: 'Entra ID, Key Vault & FinOps',
    items: [
      { cmd: 'enable_rbac_authorization = true', desc: 'Use Azure RBAC instead of legacy KV Access Policies' },
      { cmd: 'lock_level = "CanNotDelete"', desc: 'Block accidental RG/DB deletion even by Owners' },
      { cmd: 'az disk list --query "[?managedBy==null]"', desc: 'Find orphaned unattached Managed Disks costing $$$' },
      { cmd: 'DefaultAzureCredential', desc: 'Passwordless Azure SDK auth locally & in prod' }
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
      <div className="w-full max-w-4xl max-h-[85vh] bg-[#070d1c] border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
          <div className="flex items-center gap-2.5">
            <Cloud className="w-5 h-5 text-sky-400" />
            <div>
              <h2 className="text-base font-bold text-white">Azure &amp; Terraform Field Cheat Sheet</h2>
              <p className="text-xs text-slate-400">Click any snippet to copy directly to clipboard</p>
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
              <h3 className="text-xs font-bold uppercase tracking-wider text-sky-400">
                {sec.title}
              </h3>
              <div className="space-y-2.5">
                {sec.items.map((item) => (
                  <button
                    key={item.cmd}
                    onClick={() => copy(item.cmd)}
                    className="w-full text-left group p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80 hover:border-sky-500/40 transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-xs font-mono text-cyan-300 break-all">
                        {item.cmd}
                      </code>
                      {copiedCmd === item.cmd ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-600 group-hover:text-sky-400 shrink-0" />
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
