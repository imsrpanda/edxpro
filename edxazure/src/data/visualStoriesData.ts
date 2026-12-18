import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  // ==================== CHAPTER 1: TERRAFORM BASICS ====================
  'iac-vs-clickops-hcl': {
    title: 'The "I Clicked One Checkbox in the Portal" Mystery 🖱️',
    emoji: '🖱️',
    tagline: 'Why ClickOps creates unrepeatable snowflake clouds, and how declarative HCL fixes it.',
    storyScenario: 'An engineer provisions Staging by clicking 47 buttons in the Azure Portal. Two months later, Production crashes and nobody remembers which TLS checkbox or subnet flag was clicked in Staging!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ CLICKOPS IN AZURE PORTAL:
# 47 manual clicks, zero Git diff, zero peer review,
# impossible to recreate in Disaster Recovery.`,
      description: 'Manual portal clicks leave no code history, no PR review, and diverge between dev, staging, and prod.'
    },
    theSolution: {
      codeSnippet: `resource "azurerm_resource_group" "prod" {
  name     = "rg-orders-prod"
  location = "eastus2"
}`,
      description: 'Terraform HCL is declarative: you describe the *desired end state*, and Terraform computes the exact API calls to converge Azure to match.'
    },
    visualSteps: [
      { label: 'Write HCL', sublabel: 'Versioned in Git with PR review', accent: 'cyan' },
      { label: 'terraform plan', sublabel: 'Dry-run diff before touching Azure', accent: 'amber' },
      { label: 'terraform apply', sublabel: 'Idempotent convergence to desired state', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔄', title: 'Disaster Recovery', desc: 'Rebuild an entire Azure region in 10 minutes from Git.' },
      { icon: '👀', title: 'PR Infra Review', desc: 'Catch an accidental public IP or oversized VM in a PR before apply.' }
    ],
    teachingTakeaway: 'Describe *what* you want in HCL, never *how* to click it; let Terraform compute the diff.'
  },
  'providers-resources-data': {
    title: 'Reading Existing Infra Without Owning It (`data` vs `resource`) 🔍',
    emoji: '🔍',
    tagline: 'Why `resource` creates/destroys things, while `data` only looks politely.',
    storyScenario: 'A team puts `resource "azurerm_virtual_network"` for a shared Hub VNet created by Networking. When they run `terraform destroy` on their test app, Terraform tries to delete the entire company’s Hub VNet!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Declaring shared infra as a managed resource:
resource "azurerm_virtual_network" "shared_hub" { ... }`,
      description: 'Using `resource` tells Terraform your state owns that object’s lifecycle — including `destroy`!'
    },
    theSolution: {
      codeSnippet: `# ✅ Read-only lookup with data source:
data "azurerm_virtual_network" "shared_hub" {
  name                = "vnet-hub-prod"
  resource_group_name = "rg-network-core"
}`,
      description: '`data` blocks query existing Azure resources read-only (`data.azurerm_virtual_network.shared_hub.id`) without managing or destroying them.'
    },
    visualSteps: [
      { label: 'provider "azurerm"', sublabel: 'Plugin translating HCL -> Azure ARM REST API', accent: 'purple' },
      { label: 'resource { ... }', sublabel: 'Owned CRUD lifecycle (Create/Update/Delete)', accent: 'amber' },
      { label: 'data { ... }', sublabel: 'Read-only lookup of external Azure IDs', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🌐', title: 'Shared Hub VNet', desc: 'App teams read `data.azurerm_subnet.app` without owning the VNet.' },
      { icon: '📌', title: 'Pin Provider Version', desc: 'Lock `azurerm ~> 4.0` in `required_providers` so upgrades never surprise CI.' }
    ],
    teachingTakeaway: 'Use `resource` for infra you own, `data` for infra owned by another team, and pin `~>` provider versions.'
  },
  'variables-locals-outputs': {
    title: 'Hardcoding `"eastus"` 94 Times Across 12 Files 🍝',
    emoji: '🍝',
    tagline: 'Clean parameterization with `variable` validation, `locals` naming, and `output` contracts.',
    storyScenario: 'Compliance asks to deploy into `uksouth` instead of `eastus`, with `env = "prod"` tags. Because strings were hardcoded in 94 places, half the resources land in `eastus` and half in `uksouth`!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Copy-pasted magic strings everywhere:
location = "eastus"
name     = "stordersprodeastus01"`,
      description: 'Hardcoded names & regions make multi-environment reuse impossible and invite typos.'
    },
    theSolution: {
      codeSnippet: `locals {
  prefix = "\${var.app}-\${var.env}"
}
variable "env" {
  type = string
  validation {
    condition     = contains(["dev", "staging", "prod"], var.env)
    error_message = "Must be dev, staging, or prod."
  }
}`,
      description: 'Use `variable` with `validation` blocks for inputs, `locals` for computed naming/tags, and `output` (`sensitive = true` for secrets) to expose values.'
    },
    visualSteps: [
      { label: 'variable + validation', sublabel: 'Reject bad inputs at plan time', accent: 'cyan' },
      { label: 'locals { ... }', sublabel: 'DRY naming conventions & common tags', accent: 'purple' },
      { label: 'output { sensitive }', sublabel: 'Expose endpoints, mask keys', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏷️', title: 'Mandatory Tags', desc: 'Merge `local.common_tags` onto every Azure resource.' },
      { icon: '🙈', title: 'Sensitive Outputs', desc: 'Set `sensitive = true` on connection strings so logs stay clean.' }
    ],
    teachingTakeaway: 'Validate inputs at `variable`, compute DRY names in `locals`, and mark secret outputs `sensitive = true`.'
  },
  'count-for-each-conditionals': {
    title: 'The `count` Index-Shift That Deleted the Wrong Production Subnet 😱',
    emoji: '😱',
    tagline: 'Why `for_each` over a map/set is infinitely safer than `count` over a list.',
    storyScenario: 'Subnets are created with `count = length(var.subnets)` for `["web", "app", "db"]`. Someone removes `"web"` from index `0`. Terraform shifts `"app"` to index `0` and `"db"` to index `1` — destroying and recreating live databases!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ FRAGILE LIST INDEXING:
resource "azurerm_subnet" "s" {
  count = length(var.subnets) # Removing item [0] shifts ALL items!
}`,
      description: '`count` keys state by integer index `[0], [1], [2]` — deleting an earlier element cascades updates/destroys down the entire list.'
    },
    theSolution: {
      codeSnippet: `# ✅ STABLE MAP/SET KEYS WITH for_each:
resource "azurerm_subnet" "s" {
  for_each         = var.subnets_map # Keys: ["app"], ["db"]
  name             = each.key
  address_prefixes = [each.value.cidr]
}`,
      description: '`for_each` keys state by stable string (`["app"]`, `["db"]`), so removing `"web"` ONLY touches `"web"`!'
    },
    visualSteps: [
      { label: 'count = [0, 1, 2]', sublabel: 'Removing [0] shifts [1]->[0], [2]->[1]!', accent: 'rose' },
      { label: 'for_each = map/set', sublabel: 'Keys by stable name ("db", "app")', accent: 'emerald' },
      { label: 'count = var.enable ? 1 : 0', sublabel: 'count is great ONLY for 0/1 feature toggles', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🎛️', title: 'Feature Toggle', desc: '`count = var.enable_waf ? 1 : 0` is the clean use case for `count`.' },
      { icon: '🗺️', title: 'Multi-Subnet Map', desc: 'Always use `for_each` for subnets, role assignments, and storage containers.' }
    ],
    teachingTakeaway: 'Use `count` only for `0`/`1` toggles; use `for_each` for collections so removing one item never shifts neighbors.'
  },
  'plan-apply-lifecycle-drift': {
    title: 'Zero-Downtime Replacement with `create_before_destroy` 🔄',
    emoji: '🔄',
    tagline: 'Reading `-/+` destroy-and-recreate plans and guarding stateful databases with `prevent_destroy`.',
    storyScenario: 'Changing an Azure resource’s immutable property (like `location` or VM disk name) triggers `-/+` (destroy old, then create new). On an App Gateway or DB, destroying *first* causes a 15-minute outage!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Default destroy-before-create:
# Terraform deletes the live resource BEFORE building its replacement!`,
      description: 'Without lifecycle guards, immutable changes cause downtime or accidental deletion of stateful databases.'
    },
    theSolution: {
      codeSnippet: `lifecycle {
  create_before_destroy = true
  prevent_destroy       = true # Blocks accidental terraform destroy on prod DB!
}`,
      description: '`create_before_destroy` provisions the replacement before deleting the old one, and `prevent_destroy` errors out if a plan tries to drop a critical DB.'
    },
    visualSteps: [
      { label: 'Inspect ~ vs -/+', sublabel: '~ in-place update vs -/+ replacement', accent: 'amber' },
      { label: 'create_before_destroy', sublabel: 'Zero-downtime swap for stateless infra', accent: 'cyan' },
      { label: 'prevent_destroy = true', sublabel: 'Seatbelt for Azure SQL & Storage Accounts', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🗄️', title: 'Database Guard', desc: '`prevent_destroy = true` stops `terraform destroy` from wiping prod data.' },
      { icon: '🏷️', title: 'ignore_changes', desc: '`ignore_changes = [tags["LastPatched"]]` ignores external taggers.' }
    ],
    teachingTakeaway: 'Always read `-/+` lines in `terraform plan` and put `prevent_destroy = true` on stateful storage and databases.'
  },

  // ==================== CHAPTER 2: REMOTE STATE & MODULES ====================
  'azure-blob-remote-state': {
    title: 'The `terraform.tfstate` Stored on One Laptop 💻',
    emoji: '💻',
    tagline: 'Why local state files cause split-brain clouds, and how `azurerm` Blob backend fixes it.',
    storyScenario: 'Alice runs `terraform apply` from her laptop and goes on vacation. Bob pulls Git, has no `terraform.tfstate`, runs `terraform apply`, and duplicates or conflicts with every Azure resource!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Local terraform.tfstate on Alice's SSD:
# 1. Contains plaintext secrets!
# 2. Teammates & CI have zero visibility into live state!`,
      description: 'Local state breaks team collaboration, leaks sensitive attributes if committed to Git, and causes duplicate resource errors.'
    },
    theSolution: {
      codeSnippet: `terraform {
  backend "azurerm" {
    resource_group_name  = "rg-tfstate"
    storage_account_name = "sttfstateprod01"
    container_name       = "tfstate"
    key                  = "orders/prod.tfstate"
    use_oidc             = true
  }
}`,
      description: 'Store state encrypted at rest in an Azure Storage Blob container with versioning enabled — NEVER commit `.tfstate` to Git!'
    },
    visualSteps: [
      { label: 'azurerm Backend', sublabel: 'Encrypted Blob Storage + Soft Delete', accent: 'cyan' },
      { label: 'Blob Versioning', sublabel: 'Rollback corrupted state in seconds', accent: 'purple' },
      { label: '.gitignore *.tfstate', sublabel: 'State never touches Git history', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛡️', title: 'State Encryption', desc: 'Azure Storage encrypts `.tfstate` with AES-256 + RBAC access.' },
      { icon: '⏪', title: 'Blob Versioning', desc: 'Recover from a botched state edit by restoring the previous blob version.' }
    ],
    teachingTakeaway: 'Store Terraform state in an Azure Storage `azurerm` backend with blob versioning enabled, never in Git or on laptops.'
  },
  'state-locking-lease-recovery': {
    title: 'Two Engineers Running `apply` at the Exact Same Second 💥',
    emoji: '💥',
    tagline: 'How Azure Blob Leases lock state automatically — and when to safely `force-unlock`.',
    storyScenario: 'CI and a developer both run `terraform apply` simultaneously. Without state locking, both write conflicting state snapshots and corrupt the state file.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Concurrent writes without locking:
# Last writer overwrites first writer's newly created Azure IDs!`,
      description: 'Unserialized applies orphan real Azure resources and corrupt `.tfstate`.'
    },
    theSolution: {
      codeSnippet: `# ✅ Azure Blob Storage natively acquires a Lease Lock!
# If a runner crashes mid-apply leaving a stale lock:
terraform force-unlock <LOCK_ID>`,
      description: 'The `azurerm` backend automatically acquires an Azure Blob Lease during `plan`/`apply`. Only use `force-unlock` after confirming no apply is actually running!'
    },
    visualSteps: [
      { label: 'Acquire Blob Lease', sublabel: 'Blocks concurrent plan/apply runs', accent: 'amber' },
      { label: 'Apply & Write State', sublabel: 'Atomic state update to Blob', accent: 'cyan' },
      { label: 'Release Lease', sublabel: 'Safe force-unlock only if runner died', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔒', title: 'Native Azure Lock', desc: 'Unlike S3 (which needed DynamoDB), Azure Blob has built-in lease locking!' },
      { icon: '⚠️', title: 'Never Force-Unlock Blindly', desc: 'Verify in CI/Azure Activity Log that no apply is still executing first.' }
    ],
    teachingTakeaway: 'Azure Blob Storage provides native lease locking for Terraform state; only run `force-unlock` when a crashed runner leaves a dead lock.'
  },
  'terraform-modules-composition': {
    title: 'DRY Infrastructure with Versioned Terraform Modules 🧩',
    emoji: '🧩',
    tagline: 'Building reusable, opinionated building blocks (`modules/aks-cluster`) instead of 1,000-line `main.tf` files.',
    storyScenario: 'Every team copies a 600-line AKS + Key Vault + VNet `main.tf`. When security updates a diagnostic setting, 14 teams have to manually patch 14 repos.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ 1,500-line monolithic main.tf copied across 10 repos`,
      description: 'Monolithic copy-pasted HCL is unreadable, untestable, and impossible to keep compliant.'
    },
    theSolution: {
      codeSnippet: `module "orders_aks" {
  source  = "git::https://github.com/org/tf-modules.git//aks?ref=v2.1.0"
  env     = "prod"
  vnet_id = module.network.vnet_id
}`,
      description: 'Modules encapsulate resources, sensible defaults, and outputs behind a clean versioned interface (`?ref=v2.1.0`).'
    },
    visualSteps: [
      { label: 'inputs (variables.tf)', sublabel: 'Clean typed contract for callers', accent: 'cyan' },
      { label: 'resources (main.tf)', sublabel: 'Opinionated security & tagging baked in', accent: 'purple' },
      { label: 'outputs.tf', sublabel: 'Pass IDs cleanly between modules', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏗️', title: 'Landing Zone Modules', desc: 'Standardize VNet + NSG + Private DNS in one module.' },
      { icon: '📌', title: 'Pin Module Refs', desc: 'Always pin `?ref=v2.1.0` so module updates never break prod unannounced.' }
    ],
    teachingTakeaway: 'Keep root modules thin and compose versioned child modules (`?ref=vX.Y.Z`) for repeatable standards.'
  },
  'workspaces-vs-directory-envs': {
    title: 'Directory Environments vs Terraform Workspaces 📁',
    emoji: '📁',
    tagline: 'Why separate `envs/dev` and `envs/prod` folders beat single-workspace guesswork in production.',
    storyScenario: 'A dev thinks they are in the `dev` workspace, runs `terraform destroy`, and realizes their terminal was actually set to `prod`!',
    theProblemWithoutIt: {
      codeSnippet: `$ terraform workspace show
prod   # 😱 Thought it was dev!`,
      description: 'CLI workspaces share the exact same HCL code and make it too easy to run commands against the wrong environment.'
    },
    theSolution: {
      codeSnippet: `infra/
├── modules/app-stack/
└── envs/
    ├── dev/     (backend key: dev.tfstate)
    ├── staging/ (backend key: staging.tfstate)
    └── prod/    (backend key: prod.tfstate, separate SPN/subscription!)`,
      description: 'Directory-per-environment isolates state files, subscriptions, RBAC blast radius, and allows gradual promotion across `dev` -> `staging` -> `prod`.'
    },
    visualSteps: [
      { label: 'envs/dev', sublabel: 'Small SKUs, dev subscription', accent: 'cyan' },
      { label: 'envs/staging', sublabel: 'Pre-prod validation', accent: 'amber' },
      { label: 'envs/prod', sublabel: 'Isolated state + strict OIDC approval', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧱', title: 'Blast Radius', desc: 'A mistake in `envs/dev` physically cannot touch `envs/prod` state.' },
      { icon: '🧪', title: 'Ephemeral PRs', desc: 'CLI workspaces are fine for temporary PR preview environments.' }
    ],
    teachingTakeaway: 'Use separate environment directories (`envs/dev`, `envs/prod`) with isolated backends & subscriptions for production safety.'
  },
  'import-moved-removed-blocks': {
    title: 'Refactoring State Without Destroying Prod (`import`, `moved`, `removed`) 🚚',
    emoji: '🚚',
    tagline: 'Renaming a Terraform resource or adopting ClickOps infra without downtime.',
    storyScenario: 'You rename `azurerm_storage_account.st` to `azurerm_storage_account.orders_data` in HCL. `terraform plan` says: **Destroy `st` (wiping 2TB of data!) and Create `orders_data`**. Adding a `moved` block prevents disaster!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Renaming a resource block in HCL without moved {}:
# Plan: 1 to add, 1 to destroy! (Deletes live prod data!)`,
      description: 'Terraform identifies resources by HCL address; renaming an address looks like delete + create.'
    },
    theSolution: {
      codeSnippet: `moved {
  from = azurerm_storage_account.st
  to   = azurerm_storage_account.orders_data
}
import {
  to = azurerm_resource_group.legacy
  id = "/subscriptions/.../resourceGroups/rg-legacy"
}`,
      description: 'Use `moved {}` for zero-downtime refactors, `import {}` (TF 1.5+) to adopt portal-created infra, and `removed {}` to drop from state without deleting in Azure.'
    },
    visualSteps: [
      { label: 'moved { from, to }', sublabel: 'Re-points state address with 0 downtime', accent: 'cyan' },
      { label: 'import { to, id }', sublabel: 'Brings ClickOps resources under IaC', accent: 'purple' },
      { label: 'removed { lifecycle }', sublabel: 'Forgets resource without Azure delete', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧹', title: 'Module Extraction', desc: 'Move top-level resources into `module.net` cleanly with `moved {}`.' },
      { icon: '🏗️', title: 'Adopt ClickOps', desc: 'Use `import {}` + `terraform plan -generate-config-out=gen.tf`.' }
    ],
    teachingTakeaway: 'Use declarative `moved {}`, `import {}`, and `removed {}` blocks in Git instead of risky manual `terraform state` CLI surgery.'
  },
  'ci-plan-apply-oidc-azure': {
    title: 'Automated Terraform PR Plans & OIDC Apply Pipelines 🤖',
    emoji: '🤖',
    tagline: 'Commenting `terraform plan` on every PR and applying via Azure Federated OIDC on merge.',
    storyScenario: 'Engineers run `terraform apply` from laptops with stale local branches, overwriting each other’s changes and bypassing code review.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Laptop applies with static ARM_CLIENT_SECRET`,
      description: 'Laptop applies lack audit trails and static Service Principal secrets expire or leak.'
    },
    theSolution: {
      codeSnippet: `# ✅ PR: terraform plan -> comment diff on PR
# ✅ Merge to main: Protected Environment approval -> OIDC ARM_USE_OIDC=true -> terraform apply`,
      description: 'GitHub Actions authenticates to Azure Entra ID via OIDC (`ARM_USE_OIDC=true`) — zero client secrets — and applies only reviewed plans.'
    },
    visualSteps: [
      { label: 'PR Opened', sublabel: 'fmt, validate, tflint, plan posted to PR', accent: 'cyan' },
      { label: 'Reviewer Approves', sublabel: 'Merge to main triggers prod gate', accent: 'amber' },
      { label: 'OIDC Apply', sublabel: 'Short-lived Entra token runs apply', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🪪', title: 'ARM_USE_OIDC=true', desc: 'Terraform `azurerm` provider natively supports GitHub OIDC!' },
      { icon: '🔍', title: 'tfsec / checkov', desc: 'Block insecure NSGs or public storage accounts right in the PR.' }
    ],
    teachingTakeaway: 'Run `terraform plan` on PRs, gate `terraform apply` on Protected Environments, and authenticate via `ARM_USE_OIDC=true`.'
  },

  // ==================== CHAPTER 3: AZURE NETWORKING ====================
  'vnets-subnets-cidr-math': {
    title: 'The `/29` Subnet That Ran Out of IPs on Day 2 🔢',
    emoji: '🔢',
    tagline: 'Azure’s 5 reserved IPs per subnet, CIDR sizing, and planning non-overlapping VNets.',
    storyScenario: 'An engineer creates a `/29` subnet (8 IPs) expecting 8 VMs. Azure reserves **5 IPs** in every subnet (`.0`, `.1`, `.2`, `.3`, `.255`), leaving only 3 usable IPs — AKS pods immediately fail to schedule!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Overlapping CIDRs (both VNets use 10.0.0.0/16)
# or tiny /29 subnets (only 3 usable IPs in Azure!)`,
      description: 'Overlapping VNets can NEVER be peered, and undersized subnets block AKS/App Service scaling.'
    },
    theSolution: {
      codeSnippet: `# ✅ Plan non-overlapping blocks:
# Hub VNet:  10.0.0.0/16
# Prod VNet: 10.10.0.0/16 (AKS /22 = 1,019 usable IPs, DB /26 = 59 IPs)`,
      description: 'Remember Azure reserves 5 IPs per subnet (not 3 like AWS? Wait: Azure reserves first 4 + last 1 = 5 IPs!), and size AKS/PE subnets generously.'
    },
    visualSteps: [
      { label: '5 Reserved IPs', sublabel: '.0 net, .1 gw, .2/.3 DNS, broadcast', accent: 'amber' },
      { label: 'Non-Overlapping CIDRs', sublabel: '10.10.0.0/16 vs 10.20.0.0/16', accent: 'cyan' },
      { label: 'Dedicated Subnets', sublabel: 'App, DB, AzureBastionSubnet, GatewaySubnet', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⚓', title: 'AzureBastionSubnet', desc: 'Must be named `AzureBastionSubnet` and at least `/26`.' },
      { icon: '☸️', title: 'AKS CNI Overlay', desc: 'Use Azure CNI Overlay so pods don’t exhaust VNet IPs.' }
    ],
    teachingTakeaway: 'Azure reserves 5 IPs in every subnet, and VNets that will ever peer or VPN-connect must have non-overlapping CIDRs.'
  },
  'nsg-asg-priority-rules': {
    title: 'NSG Priority 100 vs 200 & Application Security Groups 🛡️',
    emoji: '🛡️',
    tagline: 'How Azure evaluates NSG rules (lowest number wins) and replaces brittle IP lists with ASGs.',
    storyScenario: 'Someone adds an `Allow HTTPS` rule at priority `500`, wondering why traffic is still blocked — a `DenyAll` rule at priority `200` already matched and stopped evaluation!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Hardcoding VM IPs in NSG rules & forgetting priority order`,
      description: 'IP-based NSG rules break when VMs autoscale, and higher-number allow rules lose to lower-number deny rules.'
    },
    theSolution: {
      codeSnippet: `# ✅ Lower priority number wins (100 beats 200)!
# Group NICs logically using Application Security Groups (ASGs):
# Allow tcp/5432 FROM asg-app-tier TO asg-db-tier`,
      description: 'NSGs are stateful and process priorities `100`–`4096` from lowest to highest; ASGs let you write rules by role instead of IP.'
    },
    visualSteps: [
      { label: 'Priority 100 -> 4096', sublabel: 'First matching rule wins (lower = higher)', accent: 'amber' },
      { label: 'Stateful Return', sublabel: 'Allowed inbound auto-allows return packet', accent: 'cyan' },
      { label: 'ASG Grouping', sublabel: 'asg-web -> asg-api -> asg-db', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚫', title: 'Default 65500 DenyAll', desc: 'Azure blocks external inbound by default at priority 65500.' },
      { icon: '🔍', title: 'IP Flow Verify', desc: 'Use Azure Network Watcher IP Flow Verify to test which NSG rule blocked a packet.' }
    ],
    teachingTakeaway: 'Lower NSG priority numbers win first; use Application Security Groups (ASGs) instead of hardcoded IPs.'
  },
  'vnet-peering-hub-spoke': {
    title: 'Hub-and-Spoke VNets & Why Peering Is Non-Transitive 🕸️',
    emoji: '🕸️',
    tagline: 'Connecting Spokes through a Hub Firewall without paying for a full mesh.',
    storyScenario: 'Spoke A peers with Hub, and Spoke B peers with Hub. The team assumes Spoke A can now talk to Spoke B — and packets drop! VNet peering is **non-transitive** unless routed through a Hub NVA/Azure Firewall.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Expecting Spoke A <-> Hub <-> Spoke B to route automatically`,
      description: 'By default, peering only connects directly peered pairs; Spoke-to-Spoke traffic needs a UDR (`Route Table`) via Hub Firewall.'
    },
    theSolution: {
      codeSnippet: `# ✅ Hub-and-Spoke with User-Defined Routes (UDR):
# Spoke Route Table: 0.0.0.0/0 -> Next Hop: VirtualAppliance (Hub Azure Firewall)`,
      description: 'Hub hosts shared Bastion, Firewall, and VPN Gateway (`allow_gateway_transit = true`); Spokes peer to Hub and inspect traffic centrally.'
    },
    visualSteps: [
      { label: 'Hub VNet', sublabel: 'Azure Firewall, Bastion, VPN Gateway', accent: 'purple' },
      { label: 'VNet Peering', sublabel: 'Low-latency Azure backbone (non-transitive)', accent: 'cyan' },
      { label: 'UDR Route Table', sublabel: 'Steers Spoke-to-Spoke via Hub Firewall', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛡️', title: 'Central Egress', desc: 'Route all Spoke internet egress through Hub Azure Firewall for FQDN filtering.' },
      { icon: '🔗', title: 'Gateway Transit', desc: 'Set `allow_gateway_transit` on Hub and `use_remote_gateways` on Spokes.' }
    ],
    teachingTakeaway: 'Azure VNet peering is non-transitive; use a Hub-and-Spoke topology with UDRs via Azure Firewall for inspection.'
  },
  'private-endpoints-private-dns': {
    title: 'Private Endpoints & The `privatelink` DNS Trap 🔒',
    emoji: '🔒',
    tagline: 'Keeping Azure SQL, Key Vault, and Storage 100% off the public internet.',
    storyScenario: 'You deploy a Private Endpoint for Azure SQL (`10.10.3.5`), disable public access, and expect it to work — yet your app still fails trying to reach a public IP! Why? Missing `privatelink.database.windows.net` Private DNS Zone!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Private Endpoint without Private DNS Zone link:
# nslookup mydb.database.windows.net -> still resolves to PUBLIC IP!`,
      description: 'Without a Private DNS Zone linked to your VNet, DNS resolves to the public gateway IP, which rejects your request.'
    },
    theSolution: {
      codeSnippet: `# ✅ Private Endpoint + Private DNS Zone + VNet Link:
# mydb.database.windows.net -> CNAME mydb.privatelink.database.windows.net -> 10.10.3.5`,
      description: 'Link the `privatelink.*` Private DNS Zone to your VNet (or Hub DNS Resolver) and set `public_network_access_enabled = false`.'
    },
    visualSteps: [
      { label: 'App DNS Query', sublabel: 'mydb.database.windows.net', accent: 'cyan' },
      { label: 'Private DNS Zone', sublabel: 'privatelink.database.windows.net -> 10.10.3.5', accent: 'purple' },
      { label: 'Private NIC', sublabel: 'Traffic never leaves Azure VNet backbone', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🗄️', title: 'Private Storage/KV', desc: '`privatelink.blob.core.windows.net` & `privatelink.vaultcore.azure.net`.' },
      { icon: '🚫', title: 'Zero Public Access', desc: 'Disable public network access on PaaS services once Private Endpoints are verified.' }
    ],
    teachingTakeaway: 'Every Private Endpoint needs a linked `privatelink.*` Private DNS Zone so VNet clients resolve to the private IP.'
  },
  'app-gateway-waf-frontdoor': {
    title: 'Regional App Gateway + WAF vs Global Azure Front Door 🌍',
    emoji: '🌍',
    tagline: 'Picking the right L7 load balancer, SSL termination, and OWASP WAF.',
    storyScenario: 'A team puts a regional Application Gateway in `eastus` for global users in Europe and Asia, suffering 250ms TLS handshakes — or confuses L4 Azure Load Balancer with L7 WAF.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Using L4 Load Balancer when you need URL path routing & WAF,
# or regional App Gateway for multi-region global failover.`,
      description: 'L4 Load Balancers cannot inspect HTTP paths or block SQLi/XSS; regional App Gateways cannot route users globally across regions.'
    },
    theSolution: {
      codeSnippet: `# ✅ Global Anycast Edge: Azure Front Door + WAF (multi-region + CDN)
# ✅ Regional VNet L7:   Application Gateway v2 + WAF_v2 (internal/AKS/VNet)`,
      description: 'Use **Azure Front Door** for global Anycast edge routing + caching + WAF, and **App Gateway v2** for regional VNet-integrated L7 routing.'
    },
    visualSteps: [
      { label: 'Azure Front Door', sublabel: 'Global Anycast L7 + CDN + multi-region failover', accent: 'cyan' },
      { label: 'App Gateway v2', sublabel: 'Regional VNet L7 + OWASP WAF + AGIC', accent: 'purple' },
      { label: 'Azure Load Balancer', sublabel: 'Ultra-fast L4 TCP/UDP pass-through', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🛡️', title: 'WAF Prevention Mode', desc: 'Start WAF in `Detection` mode, tune false positives, then switch to `Prevention`.' },
      { icon: '⚡', title: 'End-to-End TLS', desc: 'Front Door terminates TLS at the edge closest to the user (30ms vs 250ms).' }
    ],
    teachingTakeaway: 'Use Front Door for global multi-region L7 + WAF, App Gateway for regional VNet L7, and Load Balancer for L4 TCP/UDP.'
  },

  // ==================== CHAPTER 4: CONTAINER APPS & AKS ====================
  'acr-private-registry-tasks': {
    title: 'Azure Container Registry (ACR), Geo-Replication & Pull via Identity 📦',
    emoji: '📦',
    tagline: 'Ditching ACR Admin User passwords for `AcrPull` Managed Identity.',
    storyScenario: 'Someone enables ACR `admin_enabled = true` and pastes the shared ACR password into 12 Kubernetes secrets. Rotating it breaks every cluster!',
    theProblemWithoutIt: {
      codeSnippet: `admin_enabled = true # ❌ Shared static superuser password!`,
      description: 'ACR admin credentials are static, overly broad, and painful to rotate.'
    },
    theSolution: {
      codeSnippet: `admin_enabled = false # ✅ Zero passwords!
# Grant AKS / Container App Managed Identity the "AcrPull" RBAC role!`,
      description: 'Disable ACR admin user, attach `AcrPull` RBAC to AKS/ACA Managed Identities, and enable Premium Private Endpoints + Geo-Replication for multi-region.'
    },
    visualSteps: [
      { label: 'admin_enabled = false', sublabel: 'Disable static registry passwords', accent: 'amber' },
      { label: 'AcrPull RBAC', sublabel: 'Managed Identity pulls images passwordless', accent: 'cyan' },
      { label: 'Geo-Replication', sublabel: 'Local image pulls in every Azure region', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔒', title: 'Private ACR', desc: 'Premium SKU supports Private Link (`privatelink.azurecr.io`).' },
      { icon: '🧹', title: 'Retention Policy', desc: 'Auto-purge untagged manifests so registry storage costs don’t balloon.' }
    ],
    teachingTakeaway: 'Keep `admin_enabled = false` on ACR and grant `AcrPull` to Managed Identities.'
  },
  'container-apps-serverless': {
    title: 'Azure Container Apps (ACA): Serverless Containers Without K8s Ops 🚀',
    emoji: '🚀',
    tagline: 'Scale-to-zero, traffic revisions, and built-in Envoy ingress without managing control planes.',
    storyScenario: 'A 4-person startup spins up a full AKS cluster for 3 microservices and spends 40% of their week upgrading Kubernetes versions and Ingress controllers.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Over-engineering AKS for 3 stateless APIs`,
      description: 'Full Kubernetes adds node upgrades, CNI planning, and ingress maintenance overhead you may not need.'
    },
    theSolution: {
      codeSnippet: `# ✅ Azure Container Apps:
# Managed K8s + Envoy + KEDA + Dapr under the hood,
# Scale to 0 replicas ($0 idle!) + blue/green revisions!`,
      description: 'ACA gives you Kubernetes-powered microservices, revisions, traffic splitting, and scale-to-zero with zero cluster ops.'
    },
    visualSteps: [
      { label: 'Managed Environment', sublabel: 'VNet-integrated Envoy & log analytics', accent: 'cyan' },
      { label: 'Revisions & Splits', sublabel: '80% v1 / 20% v2 traffic in 1 click', accent: 'purple' },
      { label: 'Scale to Zero', sublabel: 'Pay $0 when HTTP/queue idle', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '💸', title: 'Dev/Staging Savings', desc: 'Scale non-prod microservices to 0 overnight automatically.' },
      { icon: '🔌', title: 'Workload Profiles', desc: 'Use Dedicated Workload Profiles when you need GPU or static egress IPs.' }
    ],
    teachingTakeaway: 'Choose Azure Container Apps for stateless APIs/workers that want scale-to-zero and revisions without K8s cluster ops.'
  },
  'keda-event-autoscaling': {
    title: 'KEDA Event-Driven Autoscaling (Queues, Not Just CPU!) 📈',
    emoji: '📈',
    tagline: 'Scaling from 0 to 50 workers when Azure Service Bus has 10,000 messages.',
    storyScenario: 'Your invoice worker sits at 5% CPU waiting on external PDF APIs while 25,000 messages pile up in Azure Service Bus. CPU-based HPA never scales because CPU isn’t the bottleneck!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Scaling queue workers by CPU > 80%:
# Queue hits 50,000 messages while CPU stays at 12%!`,
      description: 'I/O-bound workers rarely spike CPU, so CPU autoscaling reacts too late or never.'
    },
    theSolution: {
      codeSnippet: `# ✅ KEDA Service Bus Scaler:
# Scale 1 replica per 50 queued messages (min: 0, max: 40)!`,
      description: 'KEDA (built into ACA and available as an AKS add-on) scales pods directly on Service Bus, Event Hubs, Kafka, or Prometheus metrics — even down to `0`!'
    },
    visualSteps: [
      { label: 'Service Bus Depth', sublabel: '5,000 messages waiting in queue', accent: 'amber' },
      { label: 'KEDA ScaledObject', sublabel: 'Target: 50 msgs/pod -> requests 40 pods', accent: 'cyan' },
      { label: 'Zero on Idle', sublabel: 'Scales back to 0 when queue empties', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📨', title: 'Service Bus / Kafka', desc: 'Scale consumers by exact lag/message count.' },
      { icon: '🪪', title: 'Passwordless KEDA', desc: 'Authenticate KEDA scalers to Service Bus using Workload Identity!' }
    ],
    teachingTakeaway: 'Scale async workers by queue depth/lag with KEDA instead of waiting for CPU thresholds.'
  },
  'dapr-sidecars-microservices': {
    title: 'Dapr Sidecars: Pub/Sub, State & Service Invocation Without SDK Lock-In 🔌',
    emoji: '🔌',
    tagline: 'Talking to localhost:3500 so your app swaps Redis for Service Bus via YAML.',
    storyScenario: 'Every microservice imports heavy Azure Service Bus, Redis, and Key Vault SDKs with custom retry logic. Switching brokers or testing locally requires rewriting app code.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Tightly coupling app code to vendor SDKs & connection strings`,
      description: 'Vendor SDK boilerplate spreads across every service and complicates local dev.'
    },
    theSolution: {
      codeSnippet: `# ✅ App calls local Dapr sidecar HTTP/gRPC:
POST http://localhost:3500/v1.0/publish/orders-pubsub/order-created
# Dapr Component YAML swaps Redis (local) -> Service Bus (prod)!`,
      description: 'Dapr runs a lightweight sidecar alongside your container providing Pub/Sub, State, mTLS service-to-service calls, and Secrets via standard HTTP/gRPC.'
    },
    visualSteps: [
      { label: 'App -> localhost:3500', sublabel: 'Zero vendor broker SDKs in app code', accent: 'cyan' },
      { label: 'Dapr Sidecar', sublabel: 'Handles retries, mTLS, tracing, dead-letter', accent: 'purple' },
      { label: 'Component YAML', sublabel: 'Redis locally, Azure Service Bus in prod', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔄', title: 'Cloud Portability', desc: 'Swap state stores or brokers without touching Python/Go/Node code.' },
      { icon: '🔐', title: 'Built-In mTLS', desc: 'Automatic service-to-service mTLS & retries out of the box.' }
    ],
    teachingTakeaway: 'Dapr abstracts Pub/Sub, State, and mTLS into a sidecar API so infra swaps happen in YAML, not app code.'
  },
  'aks-architecture-nodepools': {
    title: 'AKS Architecture: System vs User Node Pools & CNI Overlay ☸️',
    emoji: '☸️',
    tagline: 'Why putting heavy app pods on the System node pool can crash CoreDNS.',
    storyScenario: 'An app memory-leaks on a single-pool AKS cluster, OOM-killing `coredns` and `metrics-server`, taking down DNS for the entire cluster!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Single default node pool running both kube-system & memory-hungry apps`,
      description: 'Noisy app pods starve critical Kubernetes system components of CPU and RAM.'
    },
    theSolution: {
      codeSnippet: `# ✅ Separate Node Pools:
# 1. System Pool (CriticalAddonsOnly=true:NoSchedule taint) -> CoreDNS, metrics
# 2. User Pool (autoscaling 2..20, Spot or Standard) -> App workloads`,
      description: 'Isolate `kube-system` on a dedicated System pool with `CriticalAddonsOnly` taint, and run apps on autoscaling User pools with Azure CNI Overlay.'
    },
    visualSteps: [
      { label: 'Managed Control Plane', sublabel: 'Free/Standard SLA API server managed by Azure', accent: 'purple' },
      { label: 'System Node Pool', sublabel: 'Tainted for CoreDNS, konnectivity, metrics', accent: 'amber' },
      { label: 'User Node Pools', sublabel: 'Autoscale + Spot pools for app pods', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '💰', title: 'Spot User Pools', desc: 'Run fault-tolerant batch/stateless workers on Spot VMs at 70% discount.' },
      { icon: '🌐', title: 'CNI Overlay', desc: 'Avoids VNet IP exhaustion while keeping fast Azure networking.' }
    ],
    teachingTakeaway: 'Always separate System and User node pools in AKS, taint System pools for critical addons, and use Azure CNI Overlay.'
  },
  'aks-ingress-workload-id': {
    title: 'AKS Workload Identity & Managed NGINX / Gateway Ingress 🪪',
    emoji: '🪪',
    tagline: 'Giving each Kubernetes ServiceAccount its own Entra ID identity (no shared node identity!).',
    storyScenario: 'Years ago, pods inherited the AKS VMSS node’s Managed Identity — meaning *every* pod in the cluster (even a frontend blog) could read the billing database’s Key Vault!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Node-level Managed Identity shared by ALL pods on the VM`,
      description: 'Any compromised pod on a node could call IMDS and steal permissions meant for other services.'
    },
    theSolution: {
      codeSnippet: `# ✅ AKS Workload Identity (OIDC Federation):
# K8s ServiceAccount (orders-sa) <-> Entra User-Assigned Managed Identity
# Only pods using orders-sa can access orders Key Vault!`,
      description: 'AKS Workload Identity federates Kubernetes OIDC tokens directly with Entra ID per `ServiceAccount`, enforcing true pod-level least privilege.'
    },
    visualSteps: [
      { label: 'ServiceAccount Token', sublabel: 'Projected short-lived K8s OIDC JWT', accent: 'cyan' },
      { label: 'Entra Federated Cred', sublabel: 'Maps namespace + SA -> Managed Identity', accent: 'purple' },
      { label: 'Pod Least Privilege', sublabel: 'Frontend pod cannot read Billing Key Vault', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚪', title: 'App Routing Add-on', desc: 'Managed NGINX Ingress add-on integrates cleanly with Azure DNS & Key Vault certs.' },
      { icon: '🔐', title: 'Zero Client Secrets', desc: 'Replaces legacy `aad-pod-identity` completely.' }
    ],
    teachingTakeaway: 'Use AKS Workload Identity to bind Entra Managed Identities per Kubernetes `ServiceAccount`, never per node.'
  },

  // ==================== CHAPTER 5: IDENTITY & GOVERNANCE ====================
  'entra-id-subscriptions-mg': {
    title: 'Entra ID, Management Groups & Landing Zone Hierarchy 🏢',
    emoji: '🏢',
    tagline: 'Organizing Subscriptions into Platform vs Landing Zones so governance scales.',
    storyScenario: 'A company puts Dev, Prod, Shared DNS, and Billing all inside one giant Azure Subscription. One test script hits the subscription quota and throttles Production!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Everything jammed into 1 Subscription:
# Shared API rate limits, messy IAM, zero blast-radius isolation.`,
      description: 'Single-subscription clouds hit ARM API/vCPU quotas together and blur prod vs non-prod permissions.'
    },
    theSolution: {
      codeSnippet: `# ✅ Enterprise Management Group Hierarchy:
# Tenant Root -> Platform (Identity, Connectivity) & LandingZones (Prod, NonProd)`,
      description: 'Use **Management Groups** to cascade Azure Policy & RBAC down to dedicated **Subscriptions** (Connectivity, Prod, NonProd).'
    },
    visualSteps: [
      { label: 'Entra ID Tenant', sublabel: 'Users, Groups, Workload Identities', accent: 'purple' },
      { label: 'Management Groups', sublabel: 'Inheritance tree for Policies & RBAC', accent: 'cyan' },
      { label: 'Subscriptions & RGs', sublabel: 'Hard billing & quota isolation boundaries', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '💥', title: 'Blast Radius', desc: 'NonProd subscription experiments can never starve Prod API limits.' },
      { icon: '📜', title: 'Policy Inheritance', desc: 'Apply "Allowed Regions" once at the Management Group level.' }
    ],
    teachingTakeaway: 'Use Subscriptions as hard billing/quota/env boundaries and Management Groups to inherit Policy and RBAC.'
  },
  'rbac-least-privilege-custom': {
    title: 'Stop Granting `Owner` to Every CI Pipeline (`Reader` vs `Contributor` vs Data Plane) 🔑',
    emoji: '🔑',
    tagline: 'Why `Contributor` cannot read Key Vault secrets or Storage blobs anymore (and that’s good!).',
    storyScenario: 'An admin grants a service principal `Owner` on the subscription just so it can read a Storage blob. Now that CI token can also grant *itself* access to every database in the company!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Granting Subscription Owner/Contributor to runtime apps!`,
      description: '`Owner` includes `User Access Administrator`, letting a compromised app rewrite its own permissions.'
    },
    theSolution: {
      codeSnippet: `# ✅ Separate Control Plane vs Data Plane RBAC:
# App needs blobs? -> "Storage Blob Data Reader" on THAT Storage Account!
# App needs secrets? -> "Key Vault Secrets User" on THAT Key Vault!`,
      description: 'Control-plane roles (`Contributor`) manage Azure resources; Data-plane roles (`Storage Blob Data Reader`, `Key Vault Secrets User`) access actual data.'
    },
    visualSteps: [
      { label: 'Control Plane', sublabel: 'Contributor creates/modifies Azure resources', accent: 'amber' },
      { label: 'Data Plane', sublabel: 'Blob Data Reader / KV Secrets User', accent: 'cyan' },
      { label: 'Tight Scope', sublabel: 'Assign at Resource/RG level, not Subscription', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⏱️', title: 'Entra PIM', desc: 'Use Privileged Identity Management for Just-In-Time (JIT) 2-hour `Owner` elevation.' },
      { icon: '🚫', title: 'Deny Assignment', desc: 'Never give runtime app identities `Owner` or `User Access Administrator`.' }
    ],
    teachingTakeaway: 'Use specific Data-Plane RBAC roles scoped to the exact resource, and use Entra PIM for JIT human admin access.'
  },
  'managed-identities-zero-secrets': {
    title: 'Managed Identities: Connecting Apps to SQL & Key Vault With Zero Passwords 🪪',
    emoji: '🪪',
    tagline: 'System-Assigned vs User-Assigned Managed Identities (`DefaultAzureCredential`).',
    storyScenario: 'A connection string with a SQL password sits in App Settings. When the password expires or leaks, the app goes down. With Managed Identity, Azure rotates tokens automatically behind the scenes.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Password in env var:
DATABASE_URL="Server=...;Password=SuperSecret123!"`,
      description: 'Static DB/Storage passwords require manual rotation and risk exposure.'
    },
    theSolution: {
      codeSnippet: `# ✅ Passwordless Azure SDK:
const cred = new DefaultAzureCredential();
// Locally uses \`az login\`; in Azure uses Managed Identity IMDS/Workload ID!`,
      description: 'Use **User-Assigned Managed Identity** when Terraform needs to pre-grant RBAC roles *before* the VM/Container App is created (breaking circular dependencies!).'
    },
    visualSteps: [
      { label: 'System-Assigned', sublabel: 'Tied 1:1 to resource lifecycle (auto-deleted)', accent: 'cyan' },
      { label: 'User-Assigned', sublabel: 'Standalone resource; shareable & zero circular deps', accent: 'purple' },
      { label: 'DefaultAzureCredential', sublabel: 'Same code works locally & in prod', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔁', title: 'Terraform Tip', desc: 'User-Assigned Identity lets AKS/ACA pull from ACR on its very first boot!' },
      { icon: '🗄️', title: 'Entra Auth for SQL/PG', desc: 'PostgreSQL Flexible Server supports Entra Managed Identity auth!' }
    ],
    teachingTakeaway: 'Prefer User-Assigned Managed Identities in Terraform to avoid circular dependency errors and eliminate static passwords.'
  },
  'key-vault-csi-rotation': {
    title: 'Azure Key Vault, RBAC Mode & AKS CSI Secret Driver 🔐',
    emoji: '🔐',
    tagline: 'Replacing legacy Access Policies with Azure RBAC and mounting secrets into pods without K8s Secret sprawl.',
    storyScenario: 'Someone rotates an API key in Key Vault, but the AKS Deployment still has the old key baked into a static `kubectl create secret` from 6 months ago.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Legacy Access Policies + manual kubectl create secret`,
      description: 'Legacy Key Vault Access Policies lack granular per-secret RBAC, and manual K8s secrets go stale.'
    },
    theSolution: {
      codeSnippet: `# ✅ enable_rbac_authorization = true on Key Vault
# ✅ Secrets Store CSI Driver syncs & auto-rotates secrets into pods!`,
      description: 'Always create Key Vaults with `enable_rbac_authorization = true` + `purge_protection_enabled = true`, and mount secrets via CSI Driver or Container Apps Key Vault references.'
    },
    visualSteps: [
      { label: 'RBAC Mode', sublabel: 'Granular Key Vault Secrets User per secret', accent: 'cyan' },
      { label: 'Soft Delete + Purge Prot', sublabel: 'Prevents catastrophic secret wipe', accent: 'amber' },
      { label: 'CSI Auto-Rotation', sublabel: 'Pods pick up rotated secrets cleanly', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛡️', title: 'Purge Protection', desc: 'Mandatory in prod so nobody can permanently destroy encryption keys.' },
      { icon: '🔗', title: 'ACA KV Refs', desc: 'Container Apps natively resolve `@Microsoft.KeyVault(...)` via Managed Identity.' }
    ],
    teachingTakeaway: 'Enable Key Vault RBAC authorization + Purge Protection, and sync secrets dynamically via CSI Driver or Managed Identity.'
  },
  'azure-policy-tags-locks': {
    title: 'Azure Policy Guardrails & Resource Locks (`CanNotDelete`) 🚧',
    emoji: '🚧',
    tagline: 'Blocking public Storage Accounts and accidental RG deletions at the ARM API layer.',
    storyScenario: 'A dev accidentally runs `az group delete -n rg-prod` instead of `rg-dev`. Without a `CanNotDelete` Resource Lock, Azure immediately begins deleting the entire production database!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ No Resource Locks on prod RGs + no Azure Policy:
# One wrong CLI flag deletes prod, or someone creates a public Blob container!`,
      description: 'RBAC controls *who* can act, not *what* configurations are compliant or protected from accidental `DELETE`.'
    },
    theSolution: {
      codeSnippet: `# ✅ Defense in depth:
# 1. Azure Policy: Deny public blob access & require CostCenter tag
# 2. Management Lock: CanNotDelete on prod Resource Groups / Key Vaults`,
      description: 'Azure Policy evaluates every ARM write (`Audit`, `Deny`, `Modify`), while `CanNotDelete` locks stop even `Owner`s from deleting prod until explicitly unlocked.'
    },
    visualSteps: [
      { label: 'Azure Policy (Deny)', sublabel: 'Blocks non-compliant SKUs/regions/public IPs', accent: 'purple' },
      { label: 'CanNotDelete Lock', sublabel: 'Requires explicit unlock before deletion', accent: 'amber' },
      { label: 'Mandatory Tags', sublabel: 'Auto-inherit Owner & CostCenter tags', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🌍', title: 'Region Lock', desc: 'Policy restricts deployments to approved GDPR/compliance regions.' },
      { icon: '🔒', title: 'Prod DB Lock', desc: 'Put `CanNotDelete` on prod SQL, Storage, and Hub VNets.' }
    ],
    teachingTakeaway: 'Combine Azure Policy (`Deny` non-compliant infra) with `CanNotDelete` locks on stateful production resources.'
  },
  'finops-budgets-cost-alerts': {
    title: 'Azure FinOps: Budgets, Anomaly Alerts & Stopping Zombie Bills 💸',
    emoji: '💸',
    tagline: 'Catching the forgotten $4,000/month NAT Gateway or unattached Premium SSD.',
    storyScenario: 'A team deletes a test AKS cluster in the portal, forgetting that unattached Managed Disks and Public IPs survive — quietly racking up $1,800/month until Finance calls!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Zero budgets, orphaned Managed Disks, oversized dev VMs running 24/7`,
      description: 'Cloud waste comes from forgotten idle resources, unattached disks, and oversized SKUs in non-prod.'
    },
    theSolution: {
      codeSnippet: `# ✅ FinOps Automation:
# 1. azurerm_consumption_budget_subscription (50%, 80%, 100% alerts)
# 2. Azure Advisor + Cost Anomaly Detection
# 3. Auto-shutdown dev VMs & scale-to-zero non-prod containers`,
      description: 'Enforce CostCenter tags, set Terraform-managed Budgets with forecasted alerts, use Reservations/Savings Plans for steady prod loads, and purge orphaned disks.'
    },
    visualSteps: [
      { label: 'Tag Allocation', sublabel: 'Every resource tagged Env + CostCenter', accent: 'cyan' },
      { label: 'Budget Alerts', sublabel: 'Forecasted 80% / 100% Slack/email webhooks', accent: 'amber' },
      { label: 'Right-Size & Purge', sublabel: 'Delete orphaned disks, Spot/Savings Plans', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '👻', title: 'Orphaned Disks', desc: 'Query `az disk list --query "[?managedBy==null]"` weekly.' },
      { icon: '📉', title: 'Savings Plans', desc: '1-year/3-year Compute Savings Plans cut AKS/VM bills by 30–65%.' }
    ],
    teachingTakeaway: 'Codify Budgets & CostCenter tags in Terraform, audit orphaned disks/IPs, and scale non-prod down after hours.'
  },

  // ==================== CHAPTER 6: DATA, MESSAGING & OBSERVABILITY ====================
  'azure-managed-databases-storage': {
    title: 'Single-AZ Outage & The 40TB Hot Blob Bill 🔥',
    emoji: '🔥',
    tagline: 'Zone-redundant Postgres/SQL, Entra-only DB auth, LRS vs ZRS vs GRS, and Storage lifecycle tiering.',
    storyScenario: 'A team provisions PostgreSQL Flexible Server in 1 zone (`LRS` only) and leaves 40TB of 2-year-old audit logs in `Hot` Blob Storage. An AZ hiccup takes the DB offline and Finance flags the bloated Storage invoice.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Single-AZ DB + Static DB Password + All Blobs in Hot Tier`,
      description: 'Without ZoneRedundant HA and lifecycle rules, zonal outages cause downtime and cold logs burn Hot storage rates.'
    },
    theSolution: {
      codeSnippet: `high_availability { mode = "ZoneRedundant" }
authentication { active_directory_auth_enabled = true, password_auth_enabled = false }`,
      description: 'Enable `ZoneRedundant` HA, Entra-only DB auth, `ZRS`/`GRS` redundancy, and `Hot -> Cool -> Archive` lifecycle policies.'
    },
    visualSteps: [
      { label: 'LRS vs ZRS vs GRS', sublabel: '1 building vs 3 AZs vs cross-region', accent: 'cyan' },
      { label: 'ZoneRedundant HA', sublabel: 'Automatic sub-minute DB failover', accent: 'purple' },
      { label: 'Lifecycle Policy', sublabel: 'Hot -> Cool (30d) -> Archive (180d)', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔐', title: 'Entra-Only DB', desc: 'Zero static SQL/Postgres passwords to rotate.' },
      { icon: '⚡', title: 'Managed Redis', desc: 'Cache hot reads over Private Endpoint.' }
    ],
    teachingTakeaway: 'Use `ZoneRedundant` HA + Entra auth for prod databases, and automate Blob lifecycle tiering in Terraform.'
  },
  'azure-servicebus-eventgrid-hubs': {
    title: 'Picking the Wrong Pipe: Event Hubs vs Service Bus 📨',
    emoji: '📨',
    tagline: 'Why Service Bus handles commands/DLQs, Event Grid handles webhooks, and Event Hubs handles firehoses.',
    storyScenario: 'A payment team picks Event Hubs for order commands and realizes too late there is no per-message Dead-Letter Queue or lock/abandon semantics — they needed Azure Service Bus!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Using Event Hubs (streaming) for transactional order queues`,
      description: 'Event Hubs is built for high-volume append-only streams, not transactional per-message DLQ workflows.'
    },
    theSolution: {
      codeSnippet: `# ✅ Commands/DLQ -> Service Bus | Discrete Events -> Event Grid | Telemetry -> Event Hubs`,
      description: 'Match the broker to the workload: Service Bus for reliable commands/queues/DLQs, Event Grid for reactive events, Event Hubs for Kafka/telemetry.'
    },
    visualSteps: [
      { label: 'Service Bus', sublabel: 'Queues, Topics, FIFO Sessions, DLQ', accent: 'cyan' },
      { label: 'Event Grid', sublabel: 'Serverless push events ("BlobCreated")', accent: 'amber' },
      { label: 'Event Hubs', sublabel: 'Millions of telemetry/Kafka events/sec', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛒', title: 'Order Checkout', desc: 'Service Bus guarantees at-least-once + DLQ on poison messages.' },
      { icon: '📊', title: 'IoT Telemetry', desc: 'Event Hubs ingests high-throughput device streams.' }
    ],
    teachingTakeaway: 'Service Bus = commands & DLQ; Event Grid = discrete reactive events; Event Hubs = high-throughput streaming.'
  },
  'azure-monitor-log-analytics-appinsights': {
    title: 'The 3 AM Outage With Empty Log Analytics 🕳️',
    emoji: '🕳️',
    tagline: 'Why Diagnostic Settings must be wired in Terraform alongside Log Analytics & App Insights.',
    storyScenario: 'Production throws 500s at 3 AM. The on-call engineer opens Log Analytics and finds zero Key Vault or Firewall logs because nobody ever created `azurerm_monitor_diagnostic_setting`!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ Creating Key Vault & AKS without Diagnostic Settings!`,
      description: 'Azure services do not stream platform/audit logs to Log Analytics unless Diagnostic Settings are explicitly configured.'
    },
    theSolution: {
      codeSnippet: `resource "azurerm_monitor_diagnostic_setting" "kv" {
  target_resource_id         = azurerm_key_vault.prod.id
  log_analytics_workspace_id = azurerm_log_analytics_workspace.prod.id
  enabled_log { category = "AuditEvent" }
}`,
      description: 'Bake `azurerm_monitor_diagnostic_setting` into every Terraform module, wire workspace-based App Insights, and route alerts via Action Groups.'
    },
    visualSteps: [
      { label: 'Diagnostic Settings', sublabel: 'Stream ARM/KV/AKS/FW logs automatically', accent: 'amber' },
      { label: 'Log Analytics (KQL)', sublabel: 'Central queryable workspace', accent: 'cyan' },
      { label: 'App Insights + Alerts', sublabel: 'Distributed traces & Action Group pages', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔎', title: 'KQL Forensics', desc: 'Correlate Key Vault 403s with pod Managed Identity calls in seconds.' },
      { icon: '🚨', title: 'Action Groups', desc: 'Page Slack/PagerDuty on 5xx spikes.' }
    ],
    teachingTakeaway: 'Always wire `azurerm_monitor_diagnostic_setting` to Log Analytics and enable workspace-based App Insights.'
  }
};

export function getStoryForTopic(topicId: string, title: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }

  return {
    title: `${title} — Visual Breakdown`,
    emoji: '☁️',
    tagline: 'Mastering Azure Cloud & Terraform IaC with clear mental models.',
    storyScenario: analogy,
    theProblemWithoutIt: {
      codeSnippet: `# ❌ ClickOps, local state, and static secrets`,
      description: 'Manual cloud changes drift, break disaster recovery, and expose credentials.'
    },
    theSolution: {
      codeSnippet: `# ✅ Declarative Terraform + Remote Blob State + Managed Identity`,
      description: 'Versioned HCL, Private Endpoints, and RBAC least privilege keep Azure secure and repeatable.'
    },
    visualSteps: [
      { label: 'HCL + Plan', sublabel: 'Predictable diff before touching Azure', accent: 'cyan' },
      { label: 'Private & Identity', sublabel: 'Private Endpoints + Managed Identity', accent: 'purple' },
      { label: 'Governed Scale', sublabel: 'Azure Policy, Locks & FinOps Budgets', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '☁️', title: 'Production Azure', desc: 'Repeatable Landing Zones eliminate cloud snowflakes.' }
    ],
    teachingTakeaway: analogy
  };
}
