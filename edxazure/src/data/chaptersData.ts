import { Chapter, Topic } from '../types';

export const chapters: Chapter[] = [
  {
    id: 'ch-tf-basics',
    number: 1,
    title: 'Terraform Declarative IaC Fundamentals',
    subtitle: 'Killing ClickOps with HCL, providers, for_each & safe lifecycles',
    description:
      'Master declarative HCL vs ClickOps, resource vs data blocks, typed variables & locals, why for_each beats count, and lifecycle guards (create_before_destroy, prevent_destroy).',
    level: 'Beginner',
    iconName: 'FileCode2',
    color: '#0ea5e9',
    gradient: 'from-sky-500 to-blue-600',
    topics: [
      {
        id: 'iac-vs-clickops-hcl',
        title: 'Azure Hierarchy, az login, Bicep vs Terraform & Declarative HCL',
        subtitle: 'Tenant -> Subscription -> Resource Group -> AZs, and killing ClickOps with HCL',
        chapterId: 'ch-tf-basics',
        level: 'Beginner',
        estimatedMinutes: 14,
        summary:
          'Before writing your first resource, understand Azure’s 4-tier hierarchy (**Tenant → Subscription → Resource Group → Region / Availability Zones**) and authenticate via `az login`. Terraform (multi-cloud HCL) and Azure Bicep (Azure-native DSL) both compile down to Azure Resource Manager (ARM) APIs — Terraform shines for multi-cloud/SaaS ecosystems and explicit state diffs.',
        realWorldScenarioTitle: 'The 47-Click Staging Mystery',
        realWorldScenarioDescription:
          'An engineer builds Staging manually in the Azure Portal. Two months later, Production fails and nobody remembers which region, Availability Zone, or TLS checkbox was clicked in Staging.',
        mentalModelAnalogy:
          'Azure is an apartment complex: **Entra Tenant** is the company owning the complex, **Subscriptions** are separate billing buildings, **Resource Groups** are apartments in a **Region** (split across **Availability Zones** 1/2/3 for power redundancy). ClickOps is decorating blind; HCL is the blueprint.',
        underTheHoodNotes: [
          '**Azure Core Hierarchy**: `Tenant` (Entra ID) -> `Subscription` (billing/quota boundary) -> `Resource Group` (logical lifecycle folder) -> `Region` (e.g. `eastus2`) & `Availability Zones` (physically separate data centers 1, 2, 3).',
          '**Azure CLI Auth**: Run `az login` and `az account set --subscription "<SUB_ID>"` locally; Terraform’s `azurerm` provider automatically uses your active CLI session.',
          '**Bicep vs Terraform**: Choose **Bicep** if you are 100% Azure-only with zero external SaaS/state needs; choose **Terraform** when orchestrating Azure + GitHub + Cloudflare + Datadog + Kubernetes in one unified plan.',
          '`terraform init`, `terraform plan`, and `terraform apply` build a dependency graph and preview `+` create, `~` update, and `-/+` replace diffs before touching ARM.'
        ],
        keyTakeaways: [
          'Every Azure resource lives inside a Resource Group inside a Subscription.',
          'Run `az login` + `az account set` before `terraform init && terraform plan`.',
          'Terraform works across Azure + multi-cloud/SaaS; Bicep is Azure-native.'
        ],
        codeSample: {
          title: 'az login + main.tf (First Azure Resource Group)',
          description: 'Authenticate via Azure CLI and declare your first Resource Group in HCL.',
          language: 'hcl',
          code: `# Authenticate locally first:
# az login && az account set --subscription "sub-orders-prod"

terraform {
  required_version = ">= 1.10.0"
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 4.0"
    }
  }
}

provider "azurerm" {
  features {}
}

resource "azurerm_resource_group" "app" {
  name     = "rg-orders-prod"
  location = "eastus2"
}`
        },
        quiz: [
          {
            id: 'q-tf1-1',
            question: 'What does `terraform plan` do?',
            options: [
              'Immediately creates resources in Azure',
              'Computes and previews the exact create/update/destroy diff without modifying real cloud infrastructure',
              'Deletes terraform.tfstate',
              'Formats HCL files'
            ],
            correctIndex: 1,
            explanation: 'terraform plan performs a dry-run comparison between HCL, state, and live Azure APIs.'
          },
          {
            id: 'q-tf1-2',
            question: 'Why does `~> 4.0` in `required_providers` matter?',
            options: [
              'It disables provider authentication',
              'It pins the major version (4.x) while allowing non-breaking minor/patch updates',
              'It forces nightly alpha builds',
              'It skips `terraform init`'
            ],
            correctIndex: 1,
            explanation: 'The pessimistic constraint `~> 4.0` allows >= 4.0 and < 5.0, protecting pipelines from breaking major releases.'
          }
        ],
        badgeReward: 'HCL Apprentice',
        playgroundType: 'terraform'
      },
      {
        id: 'providers-resources-data',
        title: 'Providers, Resources vs Data Sources & Implicit Dependencies',
        subtitle: 'Looking up shared Hub VNets read-only without accidentally destroying them',
        chapterId: 'ch-tf-basics',
        level: 'Beginner',
        estimatedMinutes: 12,
        summary:
          '`resource` blocks own the full CRUD lifecycle of Azure objects. `data` blocks perform read-only lookups of existing infrastructure (like a shared Hub VNet or Key Vault) so you can reference their IDs safely.',
        realWorldScenarioTitle: 'The Shared VNet Destroy Scare',
        realWorldScenarioDescription:
          'An app team declares the company’s shared Hub VNet as a `resource` in their app repo. Running `terraform destroy` on their dev app tries to delete the entire company’s Hub VNet!',
        mentalModelAnalogy:
          '`resource` means you own the apartment and can demolish it. `data` means you only look up the building’s street address in the directory.',
        underTheHoodNotes: [
          'Referencing `azurerm_resource_group.app.name` creates an implicit dependency edge — Terraform waits for the RG before creating child resources.',
          'Avoid `depends_on` unless there is a hidden side-effect (like an RBAC propagation delay) not expressed via attribute references.',
          'Use `provider "azurerm" { alias = "connectivity" subscription_id = "..." }` when a single root module needs cross-subscription lookups.'
        ],
        keyTakeaways: [
          'Use `data` sources for infra managed by other teams.',
          'Prefer implicit attribute references over manual `depends_on`.',
          'Use provider `alias` for multi-subscription Hub/Spoke lookups.'
        ],
        codeSample: {
          title: 'Read-Only Data Source Lookup',
          description: 'Query an existing shared VNet and create a subnet inside it.',
          language: 'hcl',
          code: `data "azurerm_virtual_network" "shared" {
  name                = "vnet-hub-prod"
  resource_group_name = "rg-network-core"
}

resource "azurerm_subnet" "orders_app" {
  name                 = "snet-orders-app"
  resource_group_name  = data.azurerm_virtual_network.shared.resource_group_name
  virtual_network_name = data.azurerm_virtual_network.shared.name
  address_prefixes     = ["10.0.12.0/24"]
}`
        },
        quiz: [
          {
            id: 'q-data-1',
            question: 'When should you use a `data` block instead of a `resource` block?',
            options: [
              'When you want Terraform to create and delete the resource',
              'When the resource already exists (managed elsewhere) and you only need to read its attributes/ID',
              'When deploying AKS clusters',
              'Never; data blocks are deprecated'
            ],
            correctIndex: 1,
            explanation: 'Data sources perform read-only lookups without taking ownership of lifecycle or destruction.'
          },
          {
            id: 'q-data-2',
            question: 'How does Terraform know it must create a Resource Group before a Storage Account?',
            options: [
              'Alphabetical order of `.tf` files',
              'Implicit dependency graph built from referencing `azurerm_resource_group.app.name`',
              'Line numbers in `main.tf`',
              'Azure Portal auto-orders them'
            ],
            correctIndex: 1,
            explanation: 'Terraform parses attribute references between blocks to build its execution DAG automatically.'
          }
        ],
        badgeReward: 'Graph Reader',
        playgroundType: 'terraform'
      },
      {
        id: 'variables-locals-outputs',
        title: 'Variables, Validation Rules, Locals & Sensitive Outputs',
        subtitle: 'Enforcing naming conventions and stopping bad inputs at plan time',
        chapterId: 'ch-tf-basics',
        level: 'Beginner',
        estimatedMinutes: 13,
        summary:
          'Clean HCL separates caller inputs (`variables.tf`), internal computed expressions (`locals`), and exported contracts (`outputs.tf`). Adding `validation` blocks catches invalid regions or environment names before hitting Azure APIs.',
        realWorldScenarioTitle: 'The Storage Account Naming Crash',
        realWorldScenarioDescription:
          'Azure Storage Account names must be 3–24 lowercase alphanumeric characters globally. Someone passes `Orders-Prod` with hyphens/uppercase and `apply` fails 8 minutes into deployment.',
        mentalModelAnalogy:
          '`variable` is the front-desk form (with `validation` checking your ID), `locals` is the internal kitchen shorthand, and `output` is the receipt handed back.',
        underTheHoodNotes: [
          'Mark secret variables and outputs `sensitive = true` so Terraform redacts them from `plan`/`apply` stdout (note: classic attributes still persist inside `terraform.tfstate`!).',
          '**Modern Terraform 1.10 / 1.11+**: Use `ephemeral` resources (`ephemeral "random_password"`) and **write-only arguments** (`administrator_password_wo` / `value_wo`) so generated DB/Key Vault secrets are passed to Azure at apply time and **NEVER written into `terraform.tfstate`**!',
          'Use `merge(var.default_tags, { Env = var.env })` in `locals` so every Azure resource receives consistent FinOps tags.'
        ],
        keyTakeaways: [
          'Validate naming/SKU constraints in `variable` `validation {}` blocks.',
          'Compute standardized Azure CAF names (`rg-app-prod-eus2`) in `locals`.',
          'Use `ephemeral` + `*_wo` write-only arguments (TF 1.11+) to keep secrets out of state completely.'
        ],
        codeSample: {
          title: 'Validated Variables & Computed Locals',
          description: 'Enforce environment names and build consistent Azure naming.',
          language: 'hcl',
          code: `variable "env" {
  type = string
  validation {
    condition     = contains(["dev", "staging", "prod"], var.env)
    error_message = "env must be dev, staging, or prod."
  }
}

locals {
  name_prefix = "orders-\${var.env}"
  common_tags = { Environment = var.env, ManagedBy = "Terraform" }
}

output "rg_name" {
  value = azurerm_resource_group.app.name
}`
        },
        quiz: [
          {
            id: 'q-var-1',
            question: 'What does setting `sensitive = true` on a Terraform `output` do?',
            options: [
              'Deletes it from `terraform.tfstate`',
              'Redacts the value from CLI stdout logs (though it is still stored in state)',
              'Encrypts the Azure Resource Group',
              'Prevents reading it in modules'
            ],
            correctIndex: 1,
            explanation: 'sensitive = true hides values in terminal output, while remote state encryption protects the underlying state file.'
          },
          {
            id: 'q-var-2',
            question: 'Where should you compute DRY naming prefixes and merged FinOps tag maps?',
            options: ['In `terraform.tfvars`', 'In a `locals { ... }` block', 'In `provider` block', 'In `outputs.tf`'],
            correctIndex: 1,
            explanation: 'locals compute reusable internal expressions without exposing them as caller variables.'
          }
        ],
        badgeReward: 'HCL Parameterizer',
        playgroundType: 'terraform'
      },
      {
        id: 'count-for-each-conditionals',
        title: 'count vs for_each & Dynamic Blocks',
        subtitle: 'Why removing item [0] from a `count` list destroys live subnets',
        chapterId: 'ch-tf-basics',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          '`count` indexes resources by number (`[0]`, `[1]`), so deleting the first item shifts all subsequent items and triggers destructive replacements. `for_each` indexes by stable map/set key (`["db"]`), isolating changes strictly to the removed key.',
        realWorldScenarioTitle: 'The Index-Shift Subnet Wipeout',
        realWorldScenarioDescription:
          'A VNet defines 3 subnets via `count = length(var.subnet_list)`. Removing `"web"` from index `0` causes Terraform to shift `"app"` to `[0]` and `"db"` to `[1]` — destroying live subnets!',
        mentalModelAnalogy:
          '`count` is numbering lockers 1, 2, 3 and forcing everyone to move lockers if locker 1 leaves. `for_each` puts each person’s actual name on their locker.',
        underTheHoodNotes: [
          'Use `count = var.enable_bastion ? 1 : 0` ONLY for boolean `0`/`1` feature toggles.',
          'Use `for_each = toset(...)` or a map of objects for every collection (subnets, RBAC assignments, storage containers).',
          'Use `dynamic "security_rule"` blocks sparingly when generating repeated nested blocks from a variable list.'
        ],
        keyTakeaways: [
          'Rule of thumb: `count` for `0/1` conditionals, `for_each` for collections.',
          '`for_each` keys must be known at plan time (avoid depending on uncreated resource IDs as map keys).',
          'Keep HCL readable — don’t overuse deeply nested `dynamic` blocks.'
        ],
        codeSample: {
          title: 'Safe Map-Keyed Subnets with for_each',
          description: 'Create subnets keyed by name plus an optional 0/1 Bastion toggle.',
          language: 'hcl',
          code: `variable "subnets" {
  type = map(string)
  default = {
    app = "10.10.1.0/24"
    db  = "10.10.2.0/24"
  }
}

resource "azurerm_subnet" "this" {
  for_each             = var.subnets
  name                 = "snet-\${each.key}"
  resource_group_name  = azurerm_resource_group.app.name
  virtual_network_name = azurerm_virtual_network.main.name
  address_prefixes     = [each.value]
}

resource "azurerm_bastion_host" "this" {
  count = var.enable_bastion ? 1 : 0
  # ...
}`
        },
        quiz: [
          {
            id: 'q-fe-1',
            question: 'Why is `for_each` preferred over `count` when creating multiple subnets or RBAC assignments?',
            options: [
              'count is removed in Terraform 1.8',
              'for_each keys resources by stable string keys so removing one item does not shift and recreate neighbors',
              'for_each skips state locking',
              'count cannot use variables'
            ],
            correctIndex: 1,
            explanation: 'Removing an element from a `count` list shifts all higher indices, causing Terraform to modify or recreate them.'
          },
          {
            id: 'q-fe-2',
            question: 'When is `count` still the cleanest idiomatic choice?',
            options: [
              'For lists of 10 subnets',
              'For a `0` or `1` conditional toggle (`count = var.enable_waf ? 1 : 0`)',
              'For RBAC maps',
              'For Key Vault secrets'
            ],
            correctIndex: 1,
            explanation: 'Boolean feature flags (`? 1 : 0`) are the ideal use case for `count`.'
          }
        ],
        badgeReward: 'Iteration Strategist',
        playgroundType: 'terraform'
      },
      {
        id: 'plan-apply-lifecycle-drift',
        title: 'Plan Diffs (-/+), Lifecycle Guards & Drift Management',
        subtitle: 'Protecting prod databases with prevent_destroy & create_before_destroy',
        chapterId: 'ch-tf-basics',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'Changing an immutable Azure attribute (like `location` or storage account `name`) forces `-/+` replacement. `lifecycle` blocks let you build replacements before destroying (`create_before_destroy`), forbid accidental deletion (`prevent_destroy`), or ignore external mutations (`ignore_changes`).',
        realWorldScenarioTitle: 'Accidental `-/+` Replacement of a 4TB Database',
        realWorldScenarioDescription:
          'Someone edits `sku_name` or `location` on a Postgres Flexible Server in a PR and misses the `-/+ forces replacement` warning. Adding `prevent_destroy = true` makes Terraform error out immediately instead of dropping the DB.',
        mentalModelAnalogy:
          '`create_before_destroy` is building the new bridge beside the old one before demolishing the old bridge. `prevent_destroy` is a physical safety pin on the demolition switch.',
        underTheHoodNotes: [
          'Always scan `terraform plan` output for `must be replaced` (`-/+`) before approving!',
          '`prevent_destroy = true` only protects against plans that would destroy that resource while the block is in HCL.',
          '`ignore_changes = [tags["UpdatedByPolicy"]]` stops noisy diffs when Azure Policy or AKS auto-scales node counts (`node_count`).'
        ],
        keyTakeaways: [
          'Put `lifecycle { prevent_destroy = true }` on prod databases, Key Vaults, and Storage Accounts.',
          'Use `create_before_destroy = true` on stateless replacements like SSL certs or App Service Plans.',
          'Use `ignore_changes` on AKS `default_node_pool[0].node_count` when cluster autoscaler is enabled.'
        ],
        codeSample: {
          title: 'Production Lifecycle Guardrails',
          description: 'Protect stateful storage and ignore autoscaled AKS node counts.',
          language: 'hcl',
          code: `resource "azurerm_postgresql_flexible_server" "prod" {
  name                = "pg-orders-prod"
  resource_group_name = azurerm_resource_group.app.name
  location            = azurerm_resource_group.app.location
  # ...
  lifecycle {
    prevent_destroy = true
    ignore_changes  = [zone]
  }
}`
        },
        quiz: [
          {
            id: 'q-lc-1',
            question: 'What does `-/+` next to a resource in `terraform plan` mean?',
            options: [
              'Update in-place with zero downtime',
              'Destroy the existing resource and create a new replacement (forces replacement)',
              'Only add tags',
              'Import into state'
            ],
            correctIndex: 1,
            explanation: '-/+ indicates an immutable property changed, requiring destruction and recreation.'
          },
          {
            id: 'q-lc-2',
            question: 'Why should `ignore_changes = [default_node_pool[0].node_count]` be set on an autoscaling AKS cluster?',
            options: [
              'To disable autoscaling',
              'So `terraform apply` does not reset the live autoscaled node count back to the initial HCL value',
              'To speed up `terraform init`',
              'Because AKS ignores Terraform'
            ],
            correctIndex: 1,
            explanation: 'Cluster Autoscaler dynamically adjusts node_count; ignoring it prevents Terraform from reverting live capacity.'
          }
        ],
        badgeReward: 'Lifecycle Sentinel',
        playgroundType: 'terraform'
      }
    ]
  },
  {
    id: 'ch-tf-state',
    number: 2,
    title: 'Remote State, Locking & Modular Architecture',
    subtitle: 'Azure Blob backends, native lease locking, modules & OIDC CI pipelines',
    description:
      'Store state safely in Azure Blob Storage with versioning and native lease locking, compose versioned modules, isolate envs by directory, refactor with moved/import blocks, and automate plans via OIDC.',
    level: 'Intermediate',
    iconName: 'Database',
    color: '#6366f1',
    gradient: 'from-indigo-500 to-sky-600',
    topics: [
      {
        id: 'azure-blob-remote-state',
        title: 'Azure Storage Remote State Backend & Encryption',
        subtitle: 'Never store terraform.tfstate on a laptop or in Git',
        chapterId: 'ch-tf-state',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Terraform state maps HCL addresses to real Azure Resource IDs and often holds sensitive attributes. Storing it in an `azurerm` Azure Storage Blob container gives you encryption at rest, RBAC control, soft-delete, and blob versioning.',
        realWorldScenarioTitle: 'The Split-Brain Laptop State',
        realWorldScenarioDescription:
          'Alice applies Terraform from her laptop and goes offline. Bob runs `apply` with no state file and hits `ResourceAlreadyExists` errors across 30 resources.',
        mentalModelAnalogy:
          'Remote state is a shared Google Doc in a locked vault; local `tfstate` is two people editing offline Word docs on USB sticks.',
        underTheHoodNotes: [
          'Always add `*.tfstate*` and `.terraform/` to `.gitignore` immediately.',
          'Enable **Blob Versioning** and **Soft Delete** on the `tfstate` Storage Account so a corrupted state can be rolled back in seconds.',
          'Set `use_oidc = true` and `use_azuread_auth = true` in `backend "azurerm"` so state authenticates via Entra ID RBAC (`Storage Blob Data Contributor`) — allowing you to set `shared_access_key_enabled = false` on the Storage Account as Microsoft recommends!'
        ],
        keyTakeaways: [
          'Use `backend "azurerm"` with Blob Versioning & Soft Delete.',
          'Use `use_azuread_auth = true` + `use_oidc = true` to avoid Storage Account access keys.',
          'Never commit `.tfstate` to Git.'
        ],
        codeSample: {
          title: 'backend.tf — Passwordless Azure Blob State',
          description: 'Configure azurerm remote backend using Entra ID RBAC + OIDC.',
          language: 'hcl',
          code: `terraform {
  backend "azurerm" {
    resource_group_name  = "rg-platform-tfstate"
    storage_account_name = "sttfstateprod001"
    container_name       = "tfstate"
    key                  = "orders/prod.tfstate"
    use_oidc             = true
    use_azuread_auth     = true
  }
}`
        },
        quiz: [
          {
            id: 'q-st-1',
            question: 'Why should `*.tfstate` files NEVER be committed to Git?',
            options: [
              'Git refuses JSON files',
              'State files can contain plaintext secrets/connection strings and cause merge conflicts across teams',
              'Terraform cannot read state from Git',
              'Azure blocks Git commits'
            ],
            correctIndex: 1,
            explanation: 'Terraform state stores resource attributes (including sensitive values) in JSON and must live in an encrypted, locked remote backend.'
          },
          {
            id: 'q-st-2',
            question: 'What does `use_azuread_auth = true` in the `azurerm` backend enable?',
            options: [
              'Public anonymous blob access',
              'Authenticating to the state Storage Account via Entra ID RBAC instead of static storage access keys',
              'Skipping state locking',
              'Multi-cloud AWS S3 sync'
            ],
            correctIndex: 1,
            explanation: 'use_azuread_auth uses Entra ID / OIDC RBAC (Storage Blob Data Contributor) rather than shared account keys.'
          }
        ],
        badgeReward: 'State Custodian',
        playgroundType: 'state'
      },
      {
        id: 'state-locking-lease-recovery',
        title: 'Native Blob Lease Locking & Safe Lock Recovery',
        subtitle: 'Serializing applies automatically and knowing when `force-unlock` is safe',
        chapterId: 'ch-tf-state',
        level: 'Intermediate',
        estimatedMinutes: 12,
        summary:
          'Unlike older S3 setups that needed DynamoDB, Azure Blob Storage provides **built-in lease locking** during `plan` and `apply`. If a CI runner crashes hard without releasing the lease, `terraform force-unlock` recovers it safely.',
        realWorldScenarioTitle: 'The Cancelled CI Job Lease Lock',
        realWorldScenarioDescription:
          'Someone force-kills a stuck CI runner mid-plan. The next PR fails with `Error acquiring the state lock: LeaseAlreadyPresent`. Confirming no job is running and running `force-unlock` restores normal deploys.',
        mentalModelAnalogy:
          'A Blob Lease is the single bathroom key on a gas station keychain: only one person can hold it at a time. You only use the spare key (`force-unlock`) after checking nobody is still inside!',
        underTheHoodNotes: [
          'Terraform acquires an infinite/timed lease on the `.tfstate` blob before mutating infrastructure.',
          'Never run `-lock=false` on `apply` in production — that defeats concurrency safety.',
          'Before running `terraform force-unlock <LOCK_ID>`, verify in GitHub Actions and Azure Activity Log that no `apply` is still running.'
        ],
        keyTakeaways: [
          'Azure Blob Storage supports state locking natively out of the box.',
          'Never pass `-lock=false` during production `apply`.',
          'Verify no active run exists before calling `terraform force-unlock <ID>`.'
        ],
        codeSample: {
          title: 'Inspecting & Recovering a Stale Blob Lease',
          description: 'Recover safely after a hard-crashed CI runner leaves a dead lock.',
          language: 'bash',
          code: `# 1. Verify in CI & Azure Activity Log that NO apply is still running!
# 2. Force-unlock using the exact Lock ID printed in the error:
terraform force-unlock 8f2b1c4e-9a01-4d2f-b123-456789abcdef`
        },
        quiz: [
          {
            id: 'q-lk-1',
            question: 'Does the `azurerm` remote backend require a separate database (like DynamoDB) for state locking?',
            options: [
              'Yes, it requires Cosmos DB',
              'No — Azure Blob Storage provides native blob lease locking built in',
              'Yes, it requires Azure SQL',
              'State locking is not supported in Azure'
            ],
            correctIndex: 1,
            explanation: 'Azure Storage Blobs natively support exclusive leases, which Terraform uses automatically for state locking.'
          },
          {
            id: 'q-lk-2',
            question: 'What must you verify BEFORE running `terraform force-unlock <LOCK_ID>`?',
            options: [
              'That your Azure subscription is empty',
              'That no other engineer or CI job is actually still running `terraform apply` on that state',
              'That you have `-lock=false` set',
              'That `.terraform` is deleted'
            ],
            correctIndex: 1,
            explanation: 'Force-unlocking while an apply is still running causes concurrent state corruption.'
          }
        ],
        badgeReward: 'Lock Wrangler',
        playgroundType: 'state'
      },
      {
        id: 'terraform-modules-composition',
        title: 'Modular Architecture & Versioned Registry Composition',
        subtitle: 'Building reusable, opinionated Landing Zone modules',
        chapterId: 'ch-tf-state',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'Terraform modules package cohesive groups of resources (`main.tf`, `variables.tf`, `outputs.tf`) with company security defaults baked in (like Private Endpoints, diagnostics, and tags) and pin callers to versioned Git tags (`?ref=v2.1.0`).',
        realWorldScenarioTitle: 'Ten Teams, Ten Insecure Storage Accounts',
        realWorldScenarioDescription:
          'Different squads write raw `azurerm_storage_account` blocks and three forget `allow_nested_items_to_be_public = false` and TLS 1.2. Wrapping it in `modules/secure-storage` enforces compliance automatically.',
        mentalModelAnalogy:
          'A Terraform module is an appliance with a clean plug (`variables.tf`) and display (`outputs.tf`): callers don’t wire raw high-voltage circuits themselves.',
        underTheHoodNotes: [
          'Keep modules focused and composable (e.g., `network`, `aks`, `postgres`) — avoid "god modules" that deploy an entire company in one call.',
          'Pin external/internal Git module sources with `?ref=v1.2.0` (never default `main` branch in prod).',
          'Consider **Azure Verified Modules (AVM)** — Microsoft’s official, well-architected Terraform module library.'
        ],
        keyTakeaways: [
          'Bake security defaults (TLS 1.2+, Private Endpoints, tags) inside shared modules.',
          'Pin module `source` versions (`?ref=vX.Y.Z`).',
          'Keep module nesting shallow (1–2 levels max) for maintainability.'
        ],
        codeSample: {
          title: 'Calling a Versioned Git Module',
          description: 'Compose reusable network and AKS modules cleanly.',
          language: 'hcl',
          code: `module "network" {
  source   = "git::https://github.com/org/tf-azure-modules.git//vnet?ref=v1.4.0"
  env      = "prod"
  cidr     = "10.20.0.0/16"
}

module "aks" {
  source    = "git::https://github.com/org/tf-azure-modules.git//aks?ref=v2.1.0"
  subnet_id = module.network.aks_subnet_id
}`
        },
        quiz: [
          {
            id: 'q-mod-1',
            question: 'Why should production root modules pin child module sources with `?ref=v2.1.0` instead of tracking `main`?',
            options: [
              'Terraform refuses unpinned sources',
              'Pinning prevents breaking changes in a shared module repo from unexpectedly mutating production during routine plans',
              'Tags download faster without git',
              'Pinned modules skip `terraform init`'
            ],
            correctIndex: 1,
            explanation: 'Version pinning ensures teams opt into module upgrades intentionally via PRs.'
          },
          {
            id: 'q-mod-2',
            question: 'How do child modules share created Azure Resource IDs back to the calling root module?',
            options: ['Via `locals`', 'Via `output` blocks referenced as `module.<name>.<output>`', 'Via `tfvars`', 'Via `data` blocks only'],
            correctIndex: 1,
            explanation: 'Outputs expose values from a child module to the parent via `module.<module_name>.<output_name>`.'
          }
        ],
        badgeReward: 'Module Architect',
        playgroundType: 'state'
      },
      {
        id: 'workspaces-vs-directory-envs',
        title: 'Directory-Per-Environment vs CLI Workspaces',
        subtitle: 'Containing blast radius between Dev, Staging, and Production',
        chapterId: 'ch-tf-state',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'While `terraform workspace` switches state keys inside one folder, it shares identical HCL and makes human "wrong workspace" mistakes dangerously easy. Directory-per-environment (`envs/dev`, `envs/prod`) isolates state, backends, and subscriptions cleanly.',
        realWorldScenarioTitle: 'The Wrong-Workspace `destroy`',
        realWorldScenarioDescription:
          'An engineer thinks they selected `dev`, runs `terraform destroy` to clean up a test, and realizes too late they were in the `prod` workspace!',
        mentalModelAnalogy:
          'CLI workspaces are putting Dev and Prod light switches side by side on the same unlabeled panel. Directory environments put Prod in a separate locked building.',
        underTheHoodNotes: [
          'With `envs/dev/`, `envs/staging/`, `envs/prod/`, each directory calls the same versioned `modules/` with its own `backend.tf` and `terraform.tfvars`.',
          'You can safely test a module upgrade (`?ref=v2.0.0`) in `envs/dev` while `envs/prod` stays on `?ref=v1.9.0`!',
          'CLI workspaces still shine for ephemeral per-PR preview environments created and torn down by CI.'
        ],
        keyTakeaways: [
          'Use separate directories (`envs/dev`, `envs/prod`) with separate subscriptions & backends for persistent environments.',
          'Upgrade module versions gradually: `dev` -> `staging` -> `prod`.',
          'Reserve `terraform workspace` for ephemeral CI preview environments.'
        ],
        codeSample: {
          title: 'Recommended Multi-Environment Repo Layout',
          description: 'Thin environment directories calling shared versioned modules.',
          language: 'text',
          code: `infra/
├── modules/
│   ├── vnet/
│   └── aks/
└── envs/
    ├── dev/      (main.tf, backend.tf -> dev.tfstate, dev.tfvars)
    ├── staging/  (main.tf, backend.tf -> staging.tfstate, staging.tfvars)
    └── prod/     (main.tf, backend.tf -> prod.tfstate, prod.tfvars)`
        },
        quiz: [
          {
            id: 'q-envd-1',
            question: 'What is a major advantage of `envs/dev` and `envs/prod` directories over CLI `terraform workspace`?',
            options: [
              'Directories don’t need `terraform init`',
              'You can pin different module versions, separate backend storage accounts/subscriptions, and avoid accidental wrong-workspace commands',
              'Workspaces cannot use Azure',
              'Directories eliminate state files'
            ],
            correctIndex: 1,
            explanation: 'Directory isolation decouples module versions, state backends, and RBAC blast radius per environment.'
          },
          {
            id: 'q-envd-2',
            question: 'Where are Terraform CLI workspaces still a good fit?',
            options: [
              'Production databases',
              'Ephemeral per-PR preview environments spun up and destroyed automatically by CI',
              'Root Management Groups',
              'Key Vaults'
            ],
            correctIndex: 1,
            explanation: 'Ephemeral PR previews share identical config and benefit from dynamic workspace names (`pr-123`).'
          }
        ],
        badgeReward: 'Blast-Radius Warden',
        playgroundType: 'state'
      },
      {
        id: 'import-moved-removed-blocks',
        title: 'Zero-Downtime State Refactoring: moved, import & removed Blocks',
        subtitle: 'Renaming HCL blocks and adopting ClickOps resources without destroying prod',
        chapterId: 'ch-tf-state',
        level: 'Advanced',
        estimatedMinutes: 14,
        summary:
          'Modern Terraform (1.5+) replaces risky manual `terraform state mv/rm` CLI commands with declarative, PR-reviewable `moved {}`, `import {}`, and `removed {}` blocks right inside your HCL.',
        realWorldScenarioTitle: 'Renaming a Storage Account Resource in HCL',
        realWorldScenarioDescription:
          'You move `azurerm_storage_account.st` into `module.storage.azurerm_storage_account.this`. Without a `moved` block, `plan` tries to destroy the live 2TB storage account and create a new one!',
        mentalModelAnalogy:
          '`moved {}` is a change-of-address forwarding form at the post office: Terraform updates the label in state without demolishing the house.',
        underTheHoodNotes: [
          '`moved { from = ... to = ... }` updates state cleanly during `terraform apply` and can be reviewed in a Git PR.',
          '`import { to = ... id = "/subscriptions/.../..." }` brings portal-created ClickOps resources under Terraform management (`-generate-config-out=generated.tf` even writes the HCL!).',
          '`removed { from = ... lifecycle { destroy = false } }` (TF 1.7+) drops a resource from state without deleting it in Azure.'
        ],
        keyTakeaways: [
          'Always add `moved {}` when renaming resources or extracting them into modules.',
          'Use `import {}` blocks + `-generate-config-out` to adopt legacy ClickOps resources.',
          'Use `removed { lifecycle { destroy = false } }` to detach resources safely.'
        ],
        codeSample: {
          title: 'Declarative moved & import Blocks',
          description: 'Refactor into a module and adopt an existing Resource Group safely.',
          language: 'hcl',
          code: `moved {
  from = azurerm_storage_account.orders
  to   = module.storage.azurerm_storage_account.this
}

import {
  to = azurerm_resource_group.legacy
  id = "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg-legacy"
}`
        },
        quiz: [
          {
            id: 'q-mov-1',
            question: 'What happens if you move a resource into a child module in HCL without adding a `moved {}` block (or `state mv`)?',
            options: [
              'Terraform figures it out automatically',
              'Terraform plans to DESTROY the old resource and CREATE a new one at the module address',
              'Terraform skips it',
              'Azure blocks the plan'
            ],
            correctIndex: 1,
            explanation: 'Without a `moved` block, Terraform treats the new module path as a brand-new resource and the old path as deleted.'
          },
          {
            id: 'q-mov-2',
            question: 'Which flag helps `import {}` blocks scaffold HCL code automatically for an existing Azure resource?',
            options: ['-auto-approve', '-generate-config-out=imported.tf', '-refresh-only', '-upgrade'],
            correctIndex: 1,
            explanation: '`terraform plan -generate-config-out=<file>.tf` inspects the imported Azure resource and generates matching HCL.'
          }
        ],
        badgeReward: 'State Surgeon',
        playgroundType: 'state'
      },
      {
        id: 'ci-plan-apply-oidc-azure',
        title: 'GitOps Terraform CI/CD with Azure OIDC (ARM_USE_OIDC)',
        subtitle: 'Posting PR plans automatically and applying with zero Service Principal secrets',
        chapterId: 'ch-tf-state',
        level: 'Advanced',
        estimatedMinutes: 14,
        summary:
          'Instead of storing an expiring `ARM_CLIENT_SECRET` in GitHub Secrets, configure an Entra ID App Registration / User-Assigned Managed Identity with a Federated Credential for your GitHub repo and set `ARM_USE_OIDC=true`.',
        realWorldScenarioTitle: 'The Expired ARM_CLIENT_SECRET Outage',
        realWorldScenarioDescription:
          'A Service Principal client secret silently expires after 12 months right during an urgent firewall rule change, blocking all Terraform pipelines.',
        mentalModelAnalogy:
          'Static `ARM_CLIENT_SECRET` is a plastic badge that expires at midnight once a year. `ARM_USE_OIDC=true` mints a fresh cryptographic pass from GitHub -> Entra ID on every run.',
        underTheHoodNotes: [
          'Grant `permissions: id-token: write` and `contents: read` in GitHub Actions.',
          'Set `ARM_CLIENT_ID`, `ARM_TENANT_ID`, `ARM_SUBSCRIPTION_ID`, and `ARM_USE_OIDC=true` as env vars (no `ARM_CLIENT_SECRET`!).',
          'Run `terraform plan` on PRs with `Reader` (or plan-only) identity, and `terraform apply` on `main` behind a Protected Environment with `Contributor` + `User Access Administrator` (if managing RBAC).'
        ],
        keyTakeaways: [
          'Use `ARM_USE_OIDC=true` so Terraform never needs `ARM_CLIENT_SECRET`.',
          'Comment `terraform plan` output on PRs and gate `apply` behind Protected Environments.',
          'Run `checkov` / `tfsec` / `tflint` on every PR.'
        ],
        codeSample: {
          title: 'Passwordless Terraform Apply via Azure OIDC',
          description: 'Authenticate azurerm provider and backend via GitHub OIDC.',
          language: 'yaml',
          code: `permissions:
  id-token: write
  contents: read

env:
  ARM_CLIENT_ID: \${{ vars.AZURE_CLIENT_ID }}
  ARM_TENANT_ID: \${{ vars.AZURE_TENANT_ID }}
  ARM_SUBSCRIPTION_ID: \${{ vars.AZURE_SUBSCRIPTION_ID }}
  ARM_USE_OIDC: 'true'

steps:
  - uses: actions/checkout@v4
  - uses: hashicorp/setup-terraform@v3
  - run: terraform init && terraform apply -auto-approve`
        },
        quiz: [
          {
            id: 'q-azci-1',
            question: 'Which environment variable tells Terraform’s `azurerm` provider to authenticate using GitHub Actions OIDC instead of a client secret?',
            options: ['AZURE_NO_SECRET=1', 'ARM_USE_OIDC=true', 'TF_OIDC_MODE=azure', 'ARM_MSI_ONLY=true'],
            correctIndex: 1,
            explanation: '`ARM_USE_OIDC=true` enables OpenID Connect federation using `ACTIONS_ID_TOKEN_REQUEST_URL`.'
          },
          {
            id: 'q-azci-2',
            question: 'Why should `AZURE_CLIENT_ID` and `AZURE_TENANT_ID` still be paired with a Protected Environment (`environment: production`)?',
            options: [
              'So only `main` + human approval can trigger the production OIDC `sub` claim',
              'Because OIDC requires `AZURE_CLIENT_SECRET` otherwise',
              'To encrypt HCL files',
              'To disable state locking'
            ],
            correctIndex: 0,
            explanation: 'Entra ID Federated Credentials should match `repo:org/app:environment:production` so feature branches cannot assume prod.'
          }
        ],
        badgeReward: 'OIDC Infra Automator',
        playgroundType: 'state'
      }
    ]
  },
  {
    id: 'ch-azure-net',
    number: 3,
    title: 'Azure Virtual Networks & Security Groups',
    subtitle: 'CIDR math, NSGs/ASGs, Hub-and-Spoke peering, Private Endpoints & WAF',
    description:
      'Design non-overlapping VNets and subnets (remembering Azure’s 5 reserved IPs), configure NSGs & ASGs, build Hub-and-Spoke topologies with UDRs, eliminate public PaaS exposure with Private Endpoints + Private DNS, and pick Front Door vs App Gateway.',
    level: 'Intermediate',
    iconName: 'Network',
    color: '#06b6d4',
    gradient: 'from-cyan-500 to-teal-600',
    topics: [
      {
        id: 'vnets-subnets-cidr-math',
        title: 'VNets, Subnets & Azure’s 5 Reserved IPs',
        subtitle: 'Avoiding IP exhaustion and overlapping CIDR disasters',
        chapterId: 'ch-azure-net',
        level: 'Beginner',
        estimatedMinutes: 13,
        summary:
          'Every Azure Virtual Network (VNet) carves private IP space (`10.x.x.x`) into subnets. Azure reserves **5 IP addresses** in every subnet (network, default gateway, 2 Azure DNS IPs, broadcast) — not 2!',
        realWorldScenarioTitle: 'The /29 Subnet That Only Held 3 VMs',
        realWorldScenarioDescription:
          'An engineer creates a `/29` (8 IPs) subnet expecting 6–8 nodes, but only 3 IPs are usable (`8 - 5 = 3`). Autoscaling immediately fails!',
        mentalModelAnalogy:
          'A VNet is an office building; subnets are floors. Azure’s elevator shaft, reception, and utility closet always take 5 desks on every floor before anyone sits down.',
        underTheHoodNotes: [
          'Reserved IPs in `10.0.1.0/24`: `.0` (network), `.1` (default gateway), `.2` & `.3` (Azure DNS mapping), `.255` (broadcast).',
          'Never overlap VNet address spaces across Dev, Staging, Prod, or On-Premises — overlapping VNets cannot peer!',
          'Special named subnets: `AzureBastionSubnet` (`/26` min), `GatewaySubnet` (`/27` min), `AzureFirewallSubnet` (`/26` min).'
        ],
        keyTakeaways: [
          'Usable IPs in an Azure subnet = `2^(32 - prefix) - 5`.',
          'Plan a global IPAM table of non-overlapping `/16` blocks per region/env.',
          'Size AKS & Private Endpoint subnets generously (`/22`–`/24`).'
        ],
        codeSample: {
          title: 'Non-Overlapping VNet & Subnets in Terraform',
          description: 'Provision a /16 VNet with dedicated app, data, and Bastion subnets.',
          language: 'hcl',
          code: `resource "azurerm_virtual_network" "prod" {
  name                = "vnet-orders-prod"
  location            = azurerm_resource_group.app.location
  resource_group_name = azurerm_resource_group.app.name
  address_space       = ["10.20.0.0/16"]
}

resource "azurerm_subnet" "app" {
  name                 = "snet-app"
  resource_group_name  = azurerm_resource_group.app.name
  virtual_network_name = azurerm_virtual_network.prod.name
  address_prefixes     = ["10.20.1.0/24"] # 251 usable IPs
}`
        },
        quiz: [
          {
            id: 'q-net1-1',
            question: 'How many IP addresses does Azure reserve inside EVERY subnet (making them unavailable to VMs/pods)?',
            options: ['2', '3', '5', '10'],
            correctIndex: 2,
            explanation: 'Azure reserves the first 4 IPs (.0, .1, .2, .3) and the last IP (broadcast) = 5 IPs total.'
          },
          {
            id: 'q-net1-2',
            question: 'What happens if your Dev VNet (`10.0.0.0/16`) and Prod VNet (`10.0.0.0/16`) have overlapping address spaces?',
            options: [
              'Azure auto-NATs them',
              'They CANNOT be peered via VNet Peering',
              'Traffic becomes 2x faster',
              'Only UDP works'
            ],
            correctIndex: 1,
            explanation: 'VNet peering strictly requires non-overlapping CIDR address spaces.'
          }
        ],
        badgeReward: 'CIDR Planner',
        playgroundType: 'vnet'
      },
      {
        id: 'nsg-asg-priority-rules',
        title: 'NSG Priority Evaluation & Application Security Groups (ASGs)',
        subtitle: 'Why lower priority numbers win and why ASGs beat hardcoded IPs',
        chapterId: 'ch-azure-net',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Network Security Groups (NSGs) filter L3/L4 traffic at subnets or NICs using priority numbers `100`–`4096`. Evaluation stops at the **first matching rule** (lowest number wins). ASGs group NICs logically so rules never break when IPs change.',
        realWorldScenarioTitle: 'Priority 500 Allow Loses to Priority 200 Deny',
        realWorldScenarioDescription:
          'An engineer adds an Allow rule for port 443 at priority `500`, baffled why traffic still drops — an earlier Deny rule at priority `200` matched first!',
        mentalModelAnalogy:
          'NSG evaluation is a bouncer reading a numbered checklist from `100` downward: the moment a line matches your packet, the bouncer acts and stops reading.',
        underTheHoodNotes: [
          'NSGs are **stateful**: if inbound TCP/443 is allowed, the outbound return packet is automatically permitted.',
          'Default rules (`65000`–`65500`) allow intra-VNet (`VirtualNetwork`) and Load Balancer probes (`AzureLoadBalancer`), and deny all other inbound (`DenyAllInBound`).',
          'Attach NSGs at the **Subnet** level (easier to audit), and reference **ASGs** (`asg-api`, `asg-db`) instead of VM private IPs.'
        ],
        keyTakeaways: [
          'Lower NSG priority number = higher precedence (`100` beats `200`).',
          'Prefer Subnet-level NSGs + ASGs over per-NIC IP rules.',
          'Debug blocked packets fast with Network Watcher **IP Flow Verify**.'
        ],
        codeSample: {
          title: 'NSG Rule Using Application Security Groups',
          description: 'Allow PostgreSQL 5432 strictly from app-tier ASG to db-tier ASG.',
          language: 'hcl',
          code: `resource "azurerm_network_security_rule" "app_to_db" {
  name                                       = "Allow-App-To-Postgres"
  priority                                   = 110
  direction                                  = "Inbound"
  access                                     = "Allow"
  protocol                                   = "Tcp"
  source_port_range                          = "*"
  destination_port_range                     = "5432"
  source_application_security_group_ids      = [azurerm_application_security_group.app.id]
  destination_application_security_group_ids = [azurerm_application_security_group.db.id]
  resource_group_name                        = azurerm_resource_group.app.name
  network_security_group_name                = azurerm_network_security_group.db.name
}`
        },
        quiz: [
          {
            id: 'q-nsg-1',
            question: 'An NSG has a `Deny` rule at priority `150` and an `Allow` rule at priority `300` for the same port. What happens?',
            options: ['Allow wins', 'Deny wins because 150 is evaluated before 300', 'Both are merged', 'Traffic is randomized'],
            correctIndex: 1,
            explanation: 'NSGs evaluate rules in ascending priority order (100 -> 4096) and stop on the first match.'
          },
          {
            id: 'q-nsg-2',
            question: 'Why use Application Security Groups (ASGs) inside NSG rules?',
            options: [
              'ASGs replace DNS',
              'ASGs group VM NICs by role (`asg-api`, `asg-db`) so rules stay valid even when VM IPs change',
              'ASGs enable BGP routing',
              'ASGs bypass VNet peering'
            ],
            correctIndex: 1,
            explanation: 'ASGs decouple security policy from brittle static IP addresses.'
          }
        ],
        badgeReward: 'NSG Tactician',
        playgroundType: 'vnet'
      },
      {
        id: 'vnet-peering-hub-spoke',
        title: 'Hub-and-Spoke Architecture, VNet Peering & UDRs',
        subtitle: 'Why VNet peering is non-transitive and how Azure Firewall inspects traffic',
        chapterId: 'ch-azure-net',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'VNet Peering links VNets over Microsoft’s private backbone with zero gateway hop. However, peering is **non-transitive**: Spoke A cannot talk to Spoke B through Hub unless a Route Table (UDR) steers traffic via an NVA / Azure Firewall in the Hub.',
        realWorldScenarioTitle: 'Spoke A Can Ping Hub, Hub Can Ping Spoke B, Yet A Cannot Ping B',
        realWorldScenarioDescription:
          'A team peers `Spoke-Orders` and `Spoke-Payments` to `Hub`, expecting them to communicate. Packets drop until they attach a UDR routing `10.0.0.0/8` -> Hub Azure Firewall.',
        mentalModelAnalogy:
          'VNet peering is a direct bridge between two islands. Having a bridge from Island A to Hub and Hub to Island B does not let cars cross through Hub unless you build a highway interchange (`UDR` + Firewall).',
        underTheHoodNotes: [
          'Remember peering must be configured in **both directions** (Hub->Spoke and Spoke->Hub) to reach `Connected` state.',
          'Centralize expensive shared services (Azure Firewall, Bastion, ExpressRoute/VPN Gateway) in the Hub.',
          'Set `allow_gateway_transit = true` on Hub peering and `use_remote_gateways = true` on Spoke peering to share on-prem VPN/ExpressRoute.'
        ],
        keyTakeaways: [
          'VNet peering is non-transitive by default.',
          'Use User-Defined Routes (UDRs) to force Spoke egress/east-west traffic through Hub Azure Firewall.',
          'Peerings are bidirectional resources in Terraform.'
        ],
        codeSample: {
          title: 'Spoke Default Route via Hub Firewall',
          description: 'Steer all Spoke outbound traffic through the Hub Azure Firewall.',
          language: 'hcl',
          code: `resource "azurerm_route_table" "spoke_udr" {
  name                = "rt-spoke-to-hub-fw"
  location            = azurerm_resource_group.app.location
  resource_group_name = azurerm_resource_group.app.name

  route {
    name                   = "default-via-firewall"
    address_prefix         = "0.0.0.0/0"
    next_hop_type          = "VirtualAppliance"
    next_hop_in_ip_address = azurerm_firewall.hub.ip_configuration[0].private_ip_address
  }
}`
        },
        quiz: [
          {
            id: 'q-hub-1',
            question: 'Spoke A is peered to Hub, and Spoke B is peered to Hub. Can Spoke A reach Spoke B directly without extra routing?',
            options: [
              'Yes, peering is automatically transitive',
              'No — VNet peering is non-transitive; you need a UDR pointing through a Hub NVA/Firewall (or direct A-to-B peering)',
              'Yes, over IPv6',
              'Only on Tuesdays'
            ],
            correctIndex: 1,
            explanation: 'Azure VNet peering does not transit traffic across a middle VNet unless routed via an NVA/Firewall.'
          },
          {
            id: 'q-hub-2',
            question: 'Which `next_hop_type` is used in a UDR to send traffic to an Azure Firewall or NVA?',
            options: ['Internet', 'VirtualAppliance', 'VnetLocal', 'None'],
            correctIndex: 1,
            explanation: 'VirtualAppliance routes traffic to a specific private IP (such as Azure Firewall).'
          }
        ],
        badgeReward: 'Hub-Spoke Architect',
        playgroundType: 'vnet'
      },
      {
        id: 'private-endpoints-private-dns',
        title: 'Private Endpoints & `privatelink` Private DNS Zones',
        subtitle: 'Taking Azure SQL, Storage & Key Vault completely off the public internet',
        chapterId: 'ch-azure-net',
        level: 'Advanced',
        estimatedMinutes: 14,
        summary:
          'A **Private Endpoint** injects a private NIC (`10.x.x.x`) from your VNet directly into an Azure PaaS service (SQL, Storage, Key Vault, ACR). Pairing it with a linked `privatelink.*` Private DNS Zone ensures apps resolve the private IP automatically.',
        realWorldScenarioTitle: 'Private Endpoint Created, App Still Hits Public IP (and Fails)',
        realWorldScenarioDescription:
          'You create a Private Endpoint for Key Vault and disable public network access. Suddenly every app throws `403 PublicNetworkAccessIsDisabled` because DNS still resolves `vault.azure.net` to a public IP!',
        mentalModelAnalogy:
          'A Private Endpoint is a secret back door into Key Vault from inside your VNet. The Private DNS Zone is the GPS update that tells apps to drive to the back door instead of the public street.',
        underTheHoodNotes: [
          'Always attach a `private_dns_zone_group` on the `azurerm_private_endpoint` so Azure auto-creates the `A` record in `privatelink.<service>.windows.net`.',
          'Link the Private DNS Zone to your Hub (and/or Spoke) VNets via `azurerm_private_dns_zone_virtual_network_link`.',
          'For on-prem/VPN clients to resolve `privatelink.*`, deploy **Azure DNS Private Resolver** in the Hub.'
        ],
        keyTakeaways: [
          'Private Endpoint + `privatelink.*` Private DNS Zone + VNet Link always go together.',
          'Set `public_network_access_enabled = false` on prod PaaS services.',
          'Centralize `privatelink.*` DNS zones in the Connectivity Hub subscription.'
        ],
        codeSample: {
          title: 'Private Endpoint with Auto DNS Registration',
          description: 'Expose Azure Key Vault privately inside a subnet with Private DNS.',
          language: 'hcl',
          code: `resource "azurerm_private_endpoint" "kv" {
  name                = "pe-kv-prod"
  location            = azurerm_resource_group.app.location
  resource_group_name = azurerm_resource_group.app.name
  subnet_id           = azurerm_subnet.private_endpoints.id

  private_service_connection {
    name                           = "psc-kv-prod"
    private_connection_resource_id = azurerm_key_vault.prod.id
    subresource_names              = ["vault"]
    is_manual_connection           = false
  }

  private_dns_zone_group {
    name                 = "default"
    private_dns_zone_ids = [azurerm_private_dns_zone.kv.id]
  }
}`
        },
        quiz: [
          {
            id: 'q-pe-1',
            question: 'Why do VNet apps still fail to reach a Private-Endpoint-enabled Key Vault if no Private DNS Zone is linked?',
            options: [
              'Key Vault blocks private IPs',
              'Public DNS still resolves the Key Vault FQDN to its public IP, which rejects traffic when public access is disabled',
              'Private Endpoints only work with IPv6',
              'NSGs block DNS on port 53'
            ],
            correctIndex: 1,
            explanation: 'Without the `privatelink.vaultcore.azure.net` Private DNS Zone linked to the VNet, clients resolve the public gateway IP.'
          },
          {
            id: 'q-pe-2',
            question: 'What does `private_dns_zone_group` inside `azurerm_private_endpoint` automate?',
            options: [
              'Creates NSG rules',
              'Automatically manages the `A` record mapping the PaaS FQDN to the Private Endpoint’s private IP',
              'Enables public internet access',
              'Creates VNet peering'
            ],
            correctIndex: 1,
            explanation: 'private_dns_zone_group registers and cleans up the DNS A record automatically.'
          }
        ],
        badgeReward: 'Private Link Specialist',
        playgroundType: 'vnet'
      },
      {
        id: 'app-gateway-waf-frontdoor',
        title: 'Traffic Entry: Azure Front Door vs App Gateway v2 + WAF',
        subtitle: 'Choosing global Anycast edge vs regional VNet L7 load balancing',
        chapterId: 'ch-azure-net',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Azure offers three core load balancers: **Azure Load Balancer** (regional L4 TCP/UDP), **Application Gateway v2** (regional VNet-injected L7 + WAF), and **Azure Front Door** (global Anycast edge L7 + CDN + multi-region failover + WAF).',
        realWorldScenarioTitle: '250ms Global Latency on a Regional App Gateway',
        realWorldScenarioDescription:
          'Users in Tokyo and London hit an `eastus` Application Gateway directly, paying a full cross-ocean TLS handshake penalty on every new connection.',
        mentalModelAnalogy:
          '**Front Door** is a global chain of local airport lounges (terminates TLS right next to the user and flies over Microsoft’s private fiber). **App Gateway** is the regional security checkpoint inside one VNet.',
        underTheHoodNotes: [
          'Use **Front Door Premium** to connect privately to regional backends via **Private Link** — keeping origins 100% private!',
          'Enable WAF in `Detection` mode first to tune false positives before flipping to `Prevention` mode.',
          'App Gateway v2 integrates with AKS as **AGIC** (or use AKS Managed NGINX behind Front Door).'
        ],
        keyTakeaways: [
          'Global multi-region HTTP/HTTPS + CDN + Edge WAF = **Azure Front Door**.',
          'Regional VNet-internal HTTP/HTTPS + WAF = **Application Gateway v2**.',
          'Ultra-low-latency L4 TCP/UDP = **Azure Load Balancer**.'
        ],
        codeSample: {
          title: 'Azure Load Balancer Decision Matrix',
          description: 'Pick the right Azure traffic tier in 5 seconds.',
          language: 'text',
          code: `Global Anycast HTTP(S) + Edge WAF + Multi-Region Failover -> Azure Front Door
Regional VNet-Injected HTTP(S) + Path Routing + WAF      -> Application Gateway v2
Regional Non-HTTP / Raw TCP-UDP / Ultra-Low Latency      -> Azure Load Balancer (Standard)`
        },
        quiz: [
          {
            id: 'q-lb-1',
            question: 'Which Azure service provides global Anycast edge routing, CDN caching, edge WAF, and multi-region HTTP failover?',
            options: ['Azure Load Balancer', 'Azure Front Door', 'Azure Bastion', 'VNet Peering'],
            correctIndex: 1,
            explanation: 'Azure Front Door operates at Microsoft’s global edge PoPs with Anycast routing and global WAF.'
          },
          {
            id: 'q-lb-2',
            question: 'Which load balancer is a *regional*, VNet-injected Layer 7 HTTP/HTTPS reverse proxy with WAF_v2?',
            options: ['Application Gateway v2', 'Azure DNS', 'ExpressRoute', 'NAT Gateway'],
            correctIndex: 0,
            explanation: 'Application Gateway v2 runs inside a dedicated VNet subnet for regional L7 routing and WAF.'
          }
        ],
        badgeReward: 'Edge Router',
        playgroundType: 'vnet'
      }
    ]
  },
  {
    id: 'ch-azure-containers',
    number: 4,
    title: 'Container Hosting: Container Apps & AKS',
    subtitle: 'ACR, Serverless Container Apps, KEDA, Dapr, AKS Node Pools & Workload Identity',
    description:
      'Secure private ACR pulls with AcrPull RBAC, deploy serverless microservices on Azure Container Apps with KEDA & Dapr, and architect production AKS clusters with System/User pools and Workload Identity.',
    level: 'Advanced',
    iconName: 'Boxes',
    color: '#8b5cf6',
    gradient: 'from-violet-500 to-indigo-600',
    topics: [
      {
        id: 'acr-private-registry-tasks',
        title: 'Azure Container Registry (ACR): Passwordless Pulls & Geo-Replication',
        subtitle: 'Disabling admin_enabled and pulling via AcrPull RBAC',
        chapterId: 'ch-azure-containers',
        level: 'Intermediate',
        estimatedMinutes: 12,
        summary:
          'ACR stores private OCI container images and Helm charts. Keep `admin_enabled = false`, grant `AcrPull` RBAC to Managed Identities, and use Premium SKU for Private Endpoints and multi-region geo-replication.',
        realWorldScenarioTitle: 'The Shared ACR Admin Password Leak',
        realWorldScenarioDescription:
          'A team leaves `admin_enabled = true` and pastes the single ACR admin password into 15 `imagePullSecrets`. Rotating it causes `ImagePullBackOff` across prod.',
        mentalModelAnalogy:
          'ACR `admin_enabled = true` is a single master key taped under the warehouse mat. `AcrPull` RBAC gives each AKS/ACA service its own revocable badge.',
        underTheHoodNotes: [
          'Grant `AcrPull` to the AKS Kubelet Managed Identity (or ACA User-Assigned Identity) — zero `imagePullSecrets` needed!',
          'Enable ACR retention policies for untagged manifests so CI builds don’t fill storage forever.',
          'Premium ACR supports Private Link (`privatelink.azurecr.io`) and Defender for Containers vulnerability scanning.'
        ],
        keyTakeaways: [
          'Always set `admin_enabled = false` in Terraform.',
          'Use `AcrPull` RBAC for runtime pulls and OIDC `AcrPush` for CI.',
          'Use Premium ACR for Private Endpoints and Geo-Replication.'
        ],
        codeSample: {
          title: 'Hardened ACR + AcrPull Role Assignment',
          description: 'Disable admin user and grant passwordless pull to a Managed Identity.',
          language: 'hcl',
          code: `resource "azurerm_container_registry" "acr" {
  name                = "acrordersprod01"
  resource_group_name = azurerm_resource_group.app.name
  location            = azurerm_resource_group.app.location
  sku                 = "Premium"
  admin_enabled       = false
}

resource "azurerm_role_assignment" "acr_pull" {
  scope                = azurerm_container_registry.acr.id
  role_definition_name = "AcrPull"
  principal_id         = azurerm_user_assigned_identity.app.principal_id
}`
        },
        quiz: [
          {
            id: 'q-acr-1',
            question: 'Why should `admin_enabled = false` be set on production Azure Container Registries?',
            options: [
              'Otherwise Docker push fails',
              'The admin account is a single static superuser password; Managed Identity + `AcrPull` RBAC is passwordless and scoped',
              'ACR charges extra for admin_enabled',
              'AKS does not support passwords'
            ],
            correctIndex: 1,
            explanation: 'Managed Identity + `AcrPull` eliminates static registry credentials and rotation outages.'
          },
          {
            id: 'q-acr-2',
            question: 'Which RBAC role allows AKS or Container Apps to pull images from ACR without `AcrPush` rights?',
            options: ['Contributor', 'AcrPull', 'Owner', 'Reader'],
            correctIndex: 1,
            explanation: 'AcrPull grants strictly read/pull access to registry images.'
          }
        ],
        badgeReward: 'Registry Warden',
        playgroundType: 'containers'
      },
      {
        id: 'container-apps-serverless',
        title: 'Azure Container Apps (ACA): Serverless Microservices & Revisions',
        subtitle: 'Running containers with scale-to-zero and traffic splitting, minus K8s ops',
        chapterId: 'ch-azure-containers',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'Azure Container Apps gives you a fully managed Kubernetes-backed platform with Envoy ingress, immutable **Revisions** for blue/green traffic splitting, and scale-to-zero — without ever patching nodes or managing control planes.',
        realWorldScenarioTitle: 'Spending 35% of Sprint Time Upgrading AKS for 4 APIs',
        realWorldScenarioDescription:
          'A small product team runs 4 stateless Node/Python APIs on AKS and spends days maintaining Ingress, Cert-Manager, and K8s upgrades. Moving to ACA eliminates all cluster ops and cuts dev/staging bills by 70% via scale-to-zero.',
        mentalModelAnalogy:
          'AKS is leasing an empty commercial kitchen and maintaining every oven yourself. ACA is a managed cloud kitchen where Envoy, KEDA, and TLS are already wired up.',
        underTheHoodNotes: [
          'Every config or image change creates an immutable **Revision**; shift traffic `80% v1 / 20% v2` or roll back instantly.',
          'Deploy ACA inside a VNet-integrated Container Apps Environment so apps can talk to Private Endpoint databases!',
          'Use Consumption plan for scale-to-zero (`min_replicas = 0`), or Dedicated Workload Profiles for predictable high-CPU/memory or GPU workloads.'
        ],
        keyTakeaways: [
          'Choose ACA for stateless APIs, background workers, and microservices without custom K8s CRD needs.',
          'Use immutable Revisions for instant canary/blue-green traffic splits.',
          'Integrate ACA Environments into your VNet for Private Endpoint DB access.'
        ],
        codeSample: {
          title: 'Azure Container App with Traffic Split',
          description: 'Deploy a serverless container app scaling from 0 to 10 replicas.',
          language: 'hcl',
          code: `resource "azurerm_container_app" "api" {
  name                         = "ca-orders-api"
  container_app_environment_id = azurerm_container_app_environment.env.id
  resource_group_name          = azurerm_resource_group.app.name
  revision_mode                = "Multiple"

  template {
    min_replicas = 0
    max_replicas = 10
    container {
      name   = "api"
      image  = "acrordersprod01.azurecr.io/api:1.4.2"
      cpu    = 0.5
      memory = "1Gi"
    }
  }
}`
        },
        quiz: [
          {
            id: 'q-aca-1',
            question: 'What is `revision_mode = "Multiple"` used for in Azure Container Apps?',
            options: [
              'Running multiple clouds',
              'Keeping multiple immutable Revisions active simultaneously for canary/blue-green traffic splitting and instant rollbacks',
              'Disabling HTTPS',
              'Increasing disk size'
            ],
            correctIndex: 1,
            explanation: 'Multiple revision mode lets you route percentage weights (e.g. 90/10) across revisions.'
          },
          {
            id: 'q-aca-2',
            question: 'When is AKS generally a better choice than Azure Container Apps?',
            options: [
              'For a single webhook API that scales to 0',
              'When you need full Kubernetes API access, custom operators/CRDs (e.g. ArgoCD, Istio), DaemonSets, or fine-grained node scheduling',
              'When you want zero cluster management',
              'When you have 1 container'
            ],
            correctIndex: 1,
            explanation: 'AKS exposes the full Kubernetes control plane for custom operators, DaemonSets, and deep platform tooling.'
          }
        ],
        badgeReward: 'Serverless Container Pro',
        playgroundType: 'containers'
      },
      {
        id: 'keda-event-autoscaling',
        title: 'KEDA Event-Driven Autoscaling (Service Bus, Kafka & Cron)',
        subtitle: 'Scaling workers by queue depth — including down to 0 replicas',
        chapterId: 'ch-azure-containers',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'CPU-based autoscaling fails for I/O-bound workers waiting on DBs or external APIs. **KEDA** scales containers in ACA and AKS based on real event backlogs (Azure Service Bus queue length, Event Hubs lag, Kafka, or Prometheus) — and scales to `0` when idle.',
        realWorldScenarioTitle: '20,000 Queued Invoices While CPU Sits at 8%',
        realWorldScenarioDescription:
          'An invoice-generator worker spends 90% of its time waiting on a payment API. Service Bus hits 20,000 messages while CPU stays at 8%, so CPU HPA never scales up.',
        mentalModelAnalogy:
          'CPU HPA only opens new checkout lanes when the cashiers start sweating. KEDA opens new lanes the moment 50 customers line up in the queue.',
        underTheHoodNotes: [
          'KEDA is built natively into Azure Container Apps (`custom_scale_rule`) and available as a managed add-on in AKS.',
          'Configure `messageCount: "50"` on an Azure Service Bus scaler so 1,000 queued messages immediately spin up 20 workers.',
          'Authenticate KEDA scalers to Service Bus using **Managed Identity / Workload Identity** instead of SAS connection strings!'
        ],
        keyTakeaways: [
          'Scale async workers on queue depth/lag, not CPU.',
          'KEDA supports scaling all the way down to `0` replicas on empty queues.',
          'Use Managed Identity authentication on KEDA scalers.'
        ],
        codeSample: {
          title: 'KEDA Service Bus Scale Rule (ACA)',
          description: 'Scale 0..30 replicas targeting 50 messages per worker.',
          language: 'hcl',
          code: `custom_scale_rule {
  name             = "servicebus-orders"
  custom_rule_type = "azure-servicebus"
  metadata = {
    queueName    = "orders-queue"
    namespace    = "sb-orders-prod"
    messageCount = "50"
  }
}`
        },
        quiz: [
          {
            id: 'q-keda-1',
            question: 'Why does standard CPU-based HPA often fail to scale queue-processing workers?',
            options: [
              'HPA only works on Windows',
              'Workers waiting on network/DB I/O stay low on CPU even when thousands of messages are backed up in the queue',
              'KEDA disables HPA',
              'CPU metrics update once a day'
            ],
            correctIndex: 1,
            explanation: 'I/O-bound queue consumers rarely saturate CPU, making queue-depth scaling far more responsive.'
          },
          {
            id: 'q-keda-2',
            question: 'What can KEDA do that standard Kubernetes HPA alone cannot do out of the box?',
            options: [
              'Run Docker builds',
              'Scale deployments all the way down to `0` replicas when an event queue is empty',
              'Create VNets',
              'Manage Terraform state'
            ],
            correctIndex: 1,
            explanation: 'KEDA activates/deactivates deployments between 0 and 1, then hands off 1..N scaling to HPA.'
          }
        ],
        badgeReward: 'Event Scaler',
        playgroundType: 'containers'
      },
      {
        id: 'dapr-sidecars-microservices',
        title: 'Dapr Sidecars: Portable Pub/Sub, State & Service Invocation',
        subtitle: 'Swapping Redis for Azure Service Bus in YAML without changing app code',
        chapterId: 'ch-azure-containers',
        level: 'Advanced',
        estimatedMinutes: 13,
        summary:
          '**Dapr** (Distributed Application Runtime) runs a sidecar next to your container exposing building blocks — Pub/Sub, State Management, Secrets, and mTLS Service Invocation — over `http://localhost:3500` or gRPC.',
        realWorldScenarioTitle: 'Rewriting 6 Services When Moving From RabbitMQ to Service Bus',
        realWorldScenarioDescription:
          'Every microservice baked in raw AMQP client code. With Dapr, apps simply POST events to `localhost:3500/v1.0/publish/...` and swap brokers via a 15-line Dapr Component YAML.',
        mentalModelAnalogy:
          'Dapr is a universal power adapter: your app plugs into `localhost:3500` in every environment, while the wall outlet swaps between local Redis and cloud Azure Service Bus.',
        underTheHoodNotes: [
          'Dapr is natively built into Azure Container Apps (`dapr { enabled = true }`) and installable via AKS extension.',
          'Service-to-service invocation automatically gives you service discovery, retries, distributed tracing (OpenTelemetry), and mTLS.',
          'Dapr components can authenticate to Azure Service Bus and Cosmos DB using Managed Identity.'
        ],
        keyTakeaways: [
          'Use Dapr to decouple microservice business logic from vendor messaging/state SDKs.',
          'Get mTLS, retries, and OpenTelemetry tracing across services for free.',
          'Swap local Redis/Postgres for Azure Service Bus/Cosmos DB purely via Dapr Component config.'
        ],
        codeSample: {
          title: 'Dapr Pub/Sub Call & ACA Sidecar Config',
          description: 'Enable Dapr sidecar on Container Apps and publish via localhost.',
          language: 'hcl',
          code: `dapr {
  enabled  = true
  app_id   = "orders-api"
  app_port = 8080
}
# Inside app code (any language):
# POST http://localhost:3500/v1.0/publish/pubsub/order-created`
        },
        quiz: [
          {
            id: 'q-dapr-1',
            question: 'How does an application communicate with its Dapr sidecar?',
            options: [
              'By importing Azure ARM SDKs',
              'Via standard HTTP (`http://localhost:3500`) or gRPC calls to the local sidecar',
              'Via SSH',
              'Through Azure Front Door'
            ],
            correctIndex: 1,
            explanation: 'Dapr exposes a language-agnostic HTTP/gRPC API on localhost.'
          },
          {
            id: 'q-dapr-2',
            question: 'What is the benefit of using Dapr Pub/Sub instead of hardcoding a specific broker SDK?',
            options: [
              'It removes the need for containers',
              'You can swap brokers (e.g. local Redis vs Azure Service Bus) in YAML without rewriting application code',
              'It disables mTLS',
              'It skips authentication'
            ],
            correctIndex: 1,
            explanation: 'Dapr decouples application code from infrastructure implementations via pluggable Component YAMLs.'
          }
        ],
        badgeReward: 'Sidecar Architect',
        playgroundType: 'containers'
      },
      {
        id: 'aks-architecture-nodepools',
        title: 'AKS Production Architecture: System/User Node Pools & CNI Overlay',
        subtitle: 'Isolating CoreDNS from noisy app pods and avoiding IP exhaustion',
        chapterId: 'ch-azure-containers',
        level: 'Advanced',
        estimatedMinutes: 15,
        summary:
          'Production **AKS** clusters separate `kube-system` workloads onto a dedicated **System Node Pool** (tainted `CriticalAddonsOnly=true:NoSchedule`) and run business workloads on autoscaling **User Node Pools** using **Azure CNI Overlay**.',
        realWorldScenarioTitle: 'Memory-Leaking App OOM-Kills CoreDNS on Single-Pool AKS',
        realWorldScenarioDescription:
          'A cluster with only one node pool lets a runaway app pod exhaust node RAM, evicting `coredns` and breaking service discovery cluster-wide.',
        mentalModelAnalogy:
          'The System Pool is the air-traffic control tower; User Pools are the passenger terminals. You never let noisy passengers camp inside the control tower.',
        underTheHoodNotes: [
          'Always use **Azure CNI Overlay** (powered by Cilium/ebpf dataplane option) so pods get an overlay CIDR (`192.168.0.0/16`) and don’t burn scarce VNet IPs!',
          'Enable `only_critical_addons_enabled = true` on the System pool so user pods cannot schedule there.',
          'Spread nodes across 3 Availability Zones (`zones = ["1", "2", "3"]`) and use **Standard Tier** AKS for backed 99.95% API Server SLA.'
        ],
        keyTakeaways: [
          'Separate System (`CriticalAddonsOnly` taint) and User node pools.',
          'Use Azure CNI Overlay to avoid VNet IP exhaustion.',
          'Enable Cluster Autoscaler, Availability Zones, and Standard SLA tier in prod.'
        ],
        codeSample: {
          title: 'AKS System + Autoscaling User Node Pool',
          description: 'Configure CNI Overlay and isolate critical Kubernetes addons.',
          language: 'hcl',
          code: `resource "azurerm_kubernetes_cluster" "prod" {
  name                = "aks-orders-prod"
  location            = azurerm_resource_group.app.location
  resource_group_name = azurerm_resource_group.app.name
  dns_prefix          = "aks-orders-prod"
  sku_tier            = "Standard"

  default_node_pool {
    name                         = "system"
    vm_size                      = "Standard_D4s_v5"
    node_count                   = 3
    zones                        = ["1", "2", "3"]
    only_critical_addons_enabled = true
  }

  network_profile {
    network_plugin      = "azure"
    network_plugin_mode = "overlay"
  }
}`
        },
        quiz: [
          {
            id: 'q-aks-1',
            question: 'What does `only_critical_addons_enabled = true` do on an AKS System node pool?',
            options: [
              'Deletes user pods',
              'Applies the `CriticalAddonsOnly=true:NoSchedule` taint so only system pods run there, protecting CoreDNS from app noise',
              'Disables autoscaling',
              'Makes nodes public'
            ],
            correctIndex: 1,
            explanation: 'The CriticalAddonsOnly taint keeps user workloads on User node pools.'
          },
          {
            id: 'q-aks-2',
            question: 'Why does Azure CNI Overlay solve VNet IP exhaustion in large AKS clusters?',
            options: [
              'It disables pod networking',
              'Pods receive IPs from a separate private overlay CIDR rather than consuming limited VNet subnet IPs for every single pod',
              'It assigns public IPs to pods',
              'It only uses IPv6'
            ],
            correctIndex: 1,
            explanation: 'CNI Overlay only uses VNet IPs for nodes while assigning pod IPs from an overlay space.'
          }
        ],
        badgeReward: 'AKS Builder',
        playgroundType: 'containers'
      },
      {
        id: 'aks-ingress-workload-id',
        title: 'AKS Workload Identity & Managed App Routing Ingress',
        subtitle: 'Pod-level Entra ID permissions via OIDC (never node-level IMDS)',
        chapterId: 'ch-azure-containers',
        level: 'Advanced',
        estimatedMinutes: 14,
        summary:
          '**AKS Workload Identity** enables `oidc_issuer_enabled = true` and `workload_identity_enabled = true` so each Kubernetes `ServiceAccount` exchanges a short-lived K8s OIDC token for its *own* Entra Managed Identity — true pod-level least privilege.',
        realWorldScenarioTitle: 'Frontend Pod Reading Billing Key Vault via Node Identity',
        realWorldScenarioDescription:
          'When permissions were attached to the AKS VMSS node identity, *any* pod scheduled on that node could query IMDS (`169.254.169.254`) and read secrets meant only for the billing service.',
        mentalModelAnalogy:
          'Node-level identity gave every apartment in a building the same master key. Workload Identity gives each `ServiceAccount` its own cryptographic keycard.',
        underTheHoodNotes: [
          'Requires three pieces in Terraform: AKS `oidc_issuer_enabled = true` + `workload_identity_enabled = true`, a User-Assigned Managed Identity, and an `azurerm_federated_identity_credential` matching `system:serviceaccount:<ns>:<sa>`.',
          'Annotate the K8s `ServiceAccount` with `azure.workload.identity/client-id: <CLIENT_ID>` and label the Pod `azure.workload.identity/use: "true"`.',
          'Pair with AKS **Web App Routing** (managed NGINX Ingress) + Key Vault TLS integration for clean HTTPS ingress.'
        ],
        keyTakeaways: [
          'Always use AKS Workload Identity (`oidc_issuer_enabled = true`) for pod-to-Azure auth.',
          'Bind Federated Credentials to exact `namespace:serviceaccount`.',
          'Avoid legacy `aad-pod-identity` or node-wide Managed Identities.'
        ],
        codeSample: {
          title: 'AKS Workload Identity Federated Credential',
          description: 'Bind one Kubernetes ServiceAccount to an Entra Managed Identity.',
          language: 'hcl',
          code: `resource "azurerm_federated_identity_credential" "orders_sa" {
  name                = "fed-orders-sa"
  resource_group_name = azurerm_resource_group.app.name
  parent_id           = azurerm_user_assigned_identity.orders.id
  audience            = ["api://AzureADTokenExchange"]
  issuer              = azurerm_kubernetes_cluster.prod.oidc_issuer_url
  subject             = "system:serviceaccount:orders:orders-api-sa"
}`
        },
        quiz: [
          {
            id: 'q-wi-1',
            question: 'What security problem does AKS Workload Identity solve compared to VMSS node-level Managed Identity?',
            options: [
              'It makes pods boot faster',
              'It isolates Entra ID permissions per Kubernetes `ServiceAccount` instead of sharing node permissions with every pod on the VM',
              'It disables TLS',
              'It removes Kubernetes namespaces'
            ],
            correctIndex: 1,
            explanation: 'Workload Identity binds federated OIDC credentials to a specific `namespace:serviceaccount`.'
          },
          {
            id: 'q-wi-2',
            question: 'What is the exact `subject` format expected by Entra ID for an AKS Workload Identity federated credential?',
            options: [
              'pod:<name>',
              'system:serviceaccount:<namespace>:<service-account-name>',
              'aks:<cluster>:<pod>',
              'repo:org/app'
            ],
            correctIndex: 1,
            explanation: 'Kubernetes projects OIDC tokens with `sub: system:serviceaccount:<namespace>:<sa>`.'
          }
        ],
        badgeReward: 'Workload Identity Pro',
        playgroundType: 'containers'
      }
    ]
  },
  {
    id: 'ch-azure-iam',
    number: 5,
    title: 'Identity & Governance: Entra ID & RBAC',
    subtitle: 'Landing Zones, Least-Privilege RBAC, Managed Identities, Key Vault, Policy & FinOps',
    description:
      'Architect Management Group & Subscription hierarchies, separate Control-Plane vs Data-Plane RBAC, connect passwordless via Managed Identities & Key Vault CSI, enforce Azure Policy + CanNotDelete locks, and control cloud spend with FinOps.',
    level: 'Advanced',
    iconName: 'ShieldCheck',
    color: '#10b981',
    gradient: 'from-emerald-500 to-cyan-600',
    topics: [
      {
        id: 'entra-id-subscriptions-mg',
        title: 'Entra ID, Management Groups & Azure Landing Zones',
        subtitle: 'Designing clean subscription boundaries before scale hits',
        chapterId: 'ch-azure-iam',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Azure organizes governance in 4 scopes: **Management Group → Subscription → Resource Group → Resource**. Separating Platform (Identity, Connectivity) and Workload (Prod, NonProd) subscriptions isolates API quotas, billing, and RBAC blast radius.',
        realWorldScenarioTitle: 'Dev Load Test Throttles Production ARM APIs',
        realWorldScenarioDescription:
          'Dev and Prod share one subscription. A runaway Dev Terraform loop hits the subscription’s ARM read/write limit, blocking Production autoscaling and alerts.',
        mentalModelAnalogy:
          'Management Groups are corporate divisions; Subscriptions are separate bank accounts & firewalled buildings; Resource Groups are rooms inside a building.',
        underTheHoodNotes: [
          'RBAC and Azure Policy cascade downward: anything granted at a Management Group applies to every Subscription underneath.',
          'Never grant broad `Owner` or `Contributor` at the Tenant Root or Management Group level to app teams.',
          'Use **Resource Groups** to group resources that share the same deployment lifecycle (e.g., `rg-orders-prod-eus2`).'
        ],
        keyTakeaways: [
          'Use Subscriptions to isolate Prod vs NonProd quotas, billing, and blast radius.',
          'Apply org-wide Policies at Management Group scope.',
          'Group co-deployed resources in single-purpose Resource Groups.'
        ],
        codeSample: {
          title: 'Azure Scope Hierarchy',
          description: 'How RBAC and Azure Policy inherit from top to bottom.',
          language: 'text',
          code: `Tenant Root Group (Entra ID)
├── mg-platform (Connectivity Sub, Identity Sub)
└── mg-landing-zones
    ├── mg-prod    (sub-orders-prod, sub-payments-prod)
    └── mg-nonprod (sub-orders-dev, sub-orders-staging)`
        },
        quiz: [
          {
            id: 'q-mg-1',
            question: 'Which Azure scope provides hard API quota, billing, and environment isolation between NonProd and Prod?',
            options: ['Resource Group', 'Subscription', 'Availability Zone', 'Subnet'],
            correctIndex: 1,
            explanation: 'Subscriptions are Azure’s hard boundary for billing, ARM rate limits, and quota isolation.'
          },
          {
            id: 'q-mg-2',
            question: 'In what direction do RBAC roles and Azure Policies inherit?',
            options: [
              'Bottom-up from Resource to Tenant',
              'Top-down: Management Group -> Subscription -> Resource Group -> Resource',
              'Only horizontally across VNets',
              'They do not inherit'
            ],
            correctIndex: 1,
            explanation: 'Assignments at parent scopes automatically cascade down to child scopes.'
          }
        ],
        badgeReward: 'Landing Zone Architect',
        playgroundType: 'rbac'
      },
      {
        id: 'rbac-least-privilege-custom',
        title: 'Control-Plane vs Data-Plane RBAC & Entra PIM',
        subtitle: 'Why `Contributor` cannot read Storage blobs or Key Vault secrets',
        chapterId: 'ch-azure-iam',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'Azure separates **Control Plane** roles (`Reader`, `Contributor`, `Owner` — managing resources) from **Data Plane** roles (`Storage Blob Data Reader`, `Key Vault Secrets User` — reading actual data). Pair narrow scopes with **Entra PIM** for Just-In-Time human admin elevation.',
        realWorldScenarioTitle: 'Why `Contributor` Gets 403 Reading a Blob',
        realWorldScenarioDescription:
          'An engineer grants an app `Contributor` on a Storage Account and wonders why it still gets `403 AuthorizationPermissionMismatch` reading blobs — `Contributor` has zero data-plane access!',
        mentalModelAnalogy:
          'Control Plane (`Contributor`) is the building maintenance contractor who can paint walls or install doors, but cannot open the tenant’s safe (`Data Plane`).',
        underTheHoodNotes: [
          'Always prefer built-in Data-Plane roles (`Storage Blob Data Contributor`, `Key Vault Secrets User`) scoped to the exact resource.',
          'Never grant `Owner` or `User Access Administrator` to runtime apps — that lets them grant themselves any role.',
          'Use **Entra Privileged Identity Management (PIM)** so humans hold `Reader` daily and activate `Contributor`/`Owner` for 2 hours with justification + MFA.'
        ],
        keyTakeaways: [
          'Control Plane (`Contributor`) != Data Plane (`Storage Blob Data Reader`).',
          'Assign RBAC at the narrowest scope (Resource or RG, not Subscription).',
          'Use Entra PIM for Just-In-Time (JIT) human privilege elevation.'
        ],
        codeSample: {
          title: 'Least-Privilege Data-Plane RBAC',
          description: 'Grant strictly Key Vault secret read access on one vault.',
          language: 'hcl',
          code: `resource "azurerm_role_assignment" "kv_reader" {
  scope                = azurerm_key_vault.prod.id
  role_definition_name = "Key Vault Secrets User"
  principal_id         = azurerm_user_assigned_identity.orders.principal_id
}`
        },
        quiz: [
          {
            id: 'q-rbac-1',
            question: 'Why does a service principal with `Contributor` on a Storage Account still get 403 when reading blobs via Entra auth?',
            options: [
              'Blob storage is disabled',
              '`Contributor` is a Control-Plane role; reading blobs requires a Data-Plane role like `Storage Blob Data Reader`',
              'Only `Reader` can read blobs',
              'You must wait 48 hours'
            ],
            correctIndex: 1,
            explanation: 'Azure RBAC separates management-plane permissions from data-plane access.'
          },
          {
            id: 'q-rbac-2',
            question: 'What does Entra Privileged Identity Management (PIM) provide for human engineers?',
            options: [
              'Permanent `Owner` access',
              'Just-In-Time (JIT), time-bound role activation with MFA and approval audit trails',
              'Free Azure VMs',
              'Automatic Terraform formatting'
            ],
            correctIndex: 1,
            explanation: 'PIM eliminates standing admin privileges by requiring time-limited activation.'
          }
        ],
        badgeReward: 'RBAC Minimalist',
        playgroundType: 'rbac'
      },
      {
        id: 'managed-identities-zero-secrets',
        title: 'Managed Identities: System vs User-Assigned & DefaultAzureCredential',
        subtitle: 'Connecting to Azure SQL, Postgres & Service Bus with zero passwords',
        chapterId: 'ch-azure-iam',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          '**Managed Identities** give Azure resources an automatically rotated Entra ID identity with zero passwords to store. **User-Assigned Managed Identities** are standalone resources that solve Terraform circular-dependency headaches.',
        realWorldScenarioTitle: 'Circular Dependency With System-Assigned Identity on First Boot',
        realWorldScenarioDescription:
          'A Container App needs `AcrPull` on ACR to pull its image on creation, but a System-Assigned Identity ID does not exist until *after* the Container App is created! A User-Assigned Identity breaks the chicken-and-egg loop.',
        mentalModelAnalogy:
          'A System-Assigned Identity is a badge printed only after you’re hired. A User-Assigned Identity is a pre-cleared badge you can grant door access to before the new building even opens.',
        underTheHoodNotes: [
          'Use `DefaultAzureCredential` in Node/Python/.NET/Go SDKs: it seamlessly uses `az login` locally and Managed Identity / Workload Identity in Azure!',
          'Azure PostgreSQL Flexible Server, Azure SQL, Service Bus, Storage, and Key Vault all support passwordless Entra Managed Identity auth.',
          'System-Assigned is deleted automatically when its parent resource is deleted; User-Assigned can be shared across multiple instances.'
        ],
        keyTakeaways: [
          'Prefer **User-Assigned Managed Identity** in Terraform for pre-provisioning RBAC (`AcrPull`, `Key Vault Secrets User`).',
          'Use `DefaultAzureCredential` so local dev and prod share identical auth code.',
          'Enable Entra ID auth on Postgres Flexible Server & Azure SQL.'
        ],
        codeSample: {
          title: 'Pre-Granting RBAC via User-Assigned Identity',
          description: 'Create identity first, assign AcrPull, then attach to Container App.',
          language: 'hcl',
          code: `resource "azurerm_user_assigned_identity" "api" {
  name                = "id-orders-api-prod"
  location            = azurerm_resource_group.app.location
  resource_group_name = azurerm_resource_group.app.name
}

# Now grant AcrPull & KV access BEFORE creating the Container App!`
        },
        quiz: [
          {
            id: 'q-mi-1',
            question: 'Why are User-Assigned Managed Identities often preferred over System-Assigned in Terraform?',
            options: [
              'System-Assigned costs $50/month',
              'User-Assigned can be created and granted RBAC (`AcrPull`, `Key Vault Secrets User`) *before* the app/cluster is provisioned, avoiding circular dependencies',
              'System-Assigned does not work with Key Vault',
              'User-Assigned bypasses RBAC'
            ],
            correctIndex: 1,
            explanation: 'Pre-creating a User-Assigned Identity lets Terraform assign `AcrPull` before the Container App pulls its first image.'
          },
          {
            id: 'q-mi-2',
            question: 'What does `DefaultAzureCredential` do in Azure SDKs?',
            options: [
              'Uses hardcoded admin passwords',
              'Automatically tries Managed Identity / Workload Identity in Azure and local `az login` / env credentials during development',
              'Disables TLS',
              'Creates a Storage Account'
            ],
            correctIndex: 1,
            explanation: 'DefaultAzureCredential chains credential providers so code stays passwordless everywhere.'
          }
        ],
        badgeReward: 'Passwordless Engineer',
        playgroundType: 'rbac'
      },
      {
        id: 'key-vault-csi-rotation',
        title: 'Azure Key Vault: RBAC Mode, Purge Protection & CSI Rotation',
        subtitle: 'Protecting encryption keys and auto-syncing rotated secrets into AKS',
        chapterId: 'ch-azure-iam',
        level: 'Advanced',
        estimatedMinutes: 14,
        summary:
          'Modern Azure Key Vaults use **RBAC authorization** (`enable_rbac_authorization = true`) instead of legacy Access Policies, enforce **Soft Delete + Purge Protection** against catastrophic deletion, and sync into AKS via the **Secrets Store CSI Driver**.',
        realWorldScenarioTitle: 'Stale API Key Stuck in a Static K8s Secret',
        realWorldScenarioDescription:
          'Security rotates a webhook secret in Key Vault, but pods keep failing because someone copied the old secret into a static `kubectl create secret` 6 months ago.',
        mentalModelAnalogy:
          'Key Vault is the central safe; the CSI Driver is an automated courier that refreshes the mounted secret file in pods whenever the safe’s contents rotate.',
        underTheHoodNotes: [
          'Always set `enable_rbac_authorization = true` and `purge_protection_enabled = true` on production Key Vaults.',
          'With `purge_protection_enabled = true`, even a malicious admin cannot permanently purge a deleted Key Vault during the 7–90 day retention window.',
          'In Azure Container Apps, reference secrets natively via `@Microsoft.KeyVault(SecretUri=...)` using Managed Identity.'
        ],
        keyTakeaways: [
          'Use RBAC authorization (`enable_rbac_authorization = true`) on all new Key Vaults.',
          'Enable `purge_protection_enabled = true` in production.',
          'Use Key Vault CSI Driver (AKS) or Key Vault References (ACA) for rotation.'
        ],
        codeSample: {
          title: 'Hardened Azure Key Vault in Terraform',
          description: 'Enable RBAC mode, purge protection, and Private Endpoint access.',
          language: 'hcl',
          code: `resource "azurerm_key_vault" "prod" {
  name                       = "kv-orders-prod-01"
  location                   = azurerm_resource_group.app.location
  resource_group_name        = azurerm_resource_group.app.name
  tenant_id                  = data.azurerm_client_config.current.tenant_id
  sku_name                   = "standard"
  enable_rbac_authorization  = true
  purge_protection_enabled   = true
  soft_delete_retention_days = 90
  public_network_access_enabled = false
}`
        },
        quiz: [
          {
            id: 'q-kv-1',
            question: 'What does `purge_protection_enabled = true` protect against on an Azure Key Vault?',
            options: [
              'Network latency',
              'Permanent irreversible deletion of the Key Vault and its keys/secrets during the soft-delete retention period',
              'SQL injection',
              'Expired TLS certs'
            ],
            correctIndex: 1,
            explanation: 'Purge protection blocks immediate permanent purging even by privileged users until retention expires.'
          },
          {
            id: 'q-kv-2',
            question: 'Why prefer `enable_rbac_authorization = true` over legacy Key Vault Access Policies?',
            options: [
              'Access Policies are faster',
              'RBAC mode integrates cleanly with Terraform/Entra PIM and supports granular per-secret scope assignments',
              'Access Policies don’t support secrets',
              'RBAC mode disables soft delete'
            ],
            correctIndex: 1,
            explanation: 'RBAC mode unifies Key Vault permissions with standard Azure RBAC, PIM, and per-secret scoping.'
          }
        ],
        badgeReward: 'Vault Hardener',
        playgroundType: 'rbac'
      },
      {
        id: 'azure-policy-tags-locks',
        title: 'Azure Policy Guardrails, Mandatory Tags & CanNotDelete Locks',
        subtitle: 'Stopping public Storage Accounts and accidental RG deletions at the ARM layer',
        chapterId: 'ch-azure-iam',
        level: 'Advanced',
        estimatedMinutes: 14,
        summary:
          'RBAC governs *who* can act; **Azure Policy** governs *what* configurations are allowed across every ARM write (blocking public blobs, unapproved regions, or missing tags). Pair with `CanNotDelete` Resource Locks on prod Resource Groups.',
        realWorldScenarioTitle: 'The `az group delete -n rg-prod` Fat-Finger',
        realWorldScenarioDescription:
          'An engineer meant to delete `rg-dev` and typed `rg-prod`. Because a `CanNotDelete` lock was attached to `rg-prod`, Azure rejected the delete immediately!',
        mentalModelAnalogy:
          'RBAC is your driver’s license; Azure Policy is the speed limiter and traffic camera; a `CanNotDelete` lock is a physical wheel clamp on parked production databases.',
        underTheHoodNotes: [
          'Azure Policy effects: `Audit` (log non-compliance), `Deny` (block ARM creation/update), `Modify` (auto-add missing tags), `DeployIfNotExists` (auto-remediate).',
          'Always test new `Deny` policies in `Audit` mode first so you don’t break active CI pipelines unexpectedly.',
          'Note: `CanNotDelete` locks block deletion even by `Owner`s until the lock is explicitly removed (and note that some AKS/ACA internal operations need care if locking managed node RGs).'
        ],
        keyTakeaways: [
          'Enforce `Deny` policies for public storage access, unapproved regions, and HTTP-only endpoints.',
          'Use `Modify` policies to auto-inherit `CostCenter` tags from Resource Groups.',
          'Attach `CanNotDelete` locks to stateful prod databases, Key Vaults, and Hub VNets.'
        ],
        codeSample: {
          title: 'CanNotDelete Management Lock in Terraform',
          description: 'Prevent accidental deletion of production Resource Groups.',
          language: 'hcl',
          code: `resource "azurerm_management_lock" "prod_rg_lock" {
  name       = "lock-prod-cannot-delete"
  scope      = azurerm_resource_group.prod.id
  lock_level = "CanNotDelete"
  notes      = "Protects stateful production databases and Key Vaults."
}`
        },
        quiz: [
          {
            id: 'q-pol-1',
            question: 'If an engineer has `Owner` RBAC on a Resource Group that has a `CanNotDelete` Management Lock, can they run `az group delete`?',
            options: [
              'Yes, Owner bypasses locks',
              'No — Azure rejects the deletion until the lock is explicitly removed first',
              'Only from Terraform',
              'Only after midnight'
            ],
            correctIndex: 1,
            explanation: 'Resource Locks sit above RBAC and block deletion by all users (even Owners) until unlocked.'
          },
          {
            id: 'q-pol-2',
            question: 'Which Azure Policy effect blocks non-compliant resources (like public Blob containers) from being created?',
            options: ['Audit', 'Deny', 'Disabled', 'ReadOnly'],
            correctIndex: 1,
            explanation: '`Deny` evaluates incoming ARM writes and rejects non-compliant payloads before creation.'
          }
        ],
        badgeReward: 'Governance Enforcer',
        playgroundType: 'rbac'
      },
      {
        id: 'finops-budgets-cost-alerts',
        title: 'Azure FinOps: Budgets, Anomaly Alerts & Eliminating Zombie Spend',
        subtitle: 'Catching orphaned Premium disks, idle NAT Gateways & oversized SKUs',
        chapterId: 'ch-azure-iam',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Cloud bills spike silently from orphaned disks after VM/AKS deletes, idle dev environments running 24/7, and cross-zone/egress surprises. Codify **Consumption Budgets**, enforce FinOps tags, and automate non-prod shutdowns.',
        realWorldScenarioTitle: 'The $1,800/Month Unattached Managed Disks',
        realWorldScenarioDescription:
          'Deleting test VMs and AKS clusters left behind 24 unattached P30 Premium SSDs (`managedBy == null`) and 8 static Public IPs quietly billing every month.',
        mentalModelAnalogy:
          'FinOps is checking the electricity meter before the bill arrives: Budgets are smart alerts at 80% forecasted spend, and tag hygiene shows *which* team left the lights on.',
        underTheHoodNotes: [
          'Create `azurerm_consumption_budget_subscription` with both **Actual** (`80%`, `100%`) and **Forecasted** (`100%`) alert thresholds.',
          'Hunt zombie costs weekly: unattached disks (`az disk list --query "[?managedBy==null]"`), unused Public IPs, and idle App Service Plans.',
          'Use **Azure Savings Plans for Compute** or **Reserved Instances** for steady 24/7 production AKS/SQL baselines (30–65% savings).'
        ],
        keyTakeaways: [
          'Codify Budgets with Actual + Forecasted alerts in Terraform.',
          'Purge orphaned Managed Disks and unattached Public IPs regularly.',
          'Scale non-prod AKS/Container Apps to 0 after hours and use Savings Plans for prod.'
        ],
        codeSample: {
          title: 'Terraform Subscription Budget Alert',
          description: 'Alert engineering at 80% actual and 100% forecasted monthly spend.',
          language: 'hcl',
          code: `resource "azurerm_consumption_budget_subscription" "monthly" {
  name            = "budget-prod-monthly"
  subscription_id = data.azurerm_subscription.current.id
  amount          = 5000
  time_grain      = "Monthly"

  time_period {
    start_date = "2026-01-01T00:00:00Z"
  }

  notification {
    enabled        = true
    threshold      = 80
    operator       = "GreaterThan"
    threshold_type = "Actual"
    contact_emails = ["finops@example.com"]
  }
}`
        },
        quiz: [
          {
            id: 'q-fin-1',
            question: 'What happens to a Managed Disk if you delete a VM in Azure without enabling "Delete with VM"?',
            options: [
              'Azure deletes it after 24 hours',
              'The unattached Managed Disk remains in your Resource Group and continues billing 100% of its monthly price',
              'It becomes free',
              'It moves to Blob Archive'
            ],
            correctIndex: 1,
            explanation: 'Orphaned Managed Disks (`managedBy == null`) continue incurring full provisioned storage charges until deleted.'
          },
          {
            id: 'q-fin-2',
            question: 'Why configure a **Forecasted** budget notification alongside an **Actual** threshold?',
            options: [
              'Forecasted alerts automatically delete VMs',
              'Forecasted alerts warn you early in the month if current daily burn rate is on track to exceed budget, before you actually overspend',
              'Actual alerts only run once a year',
              'Forecasted alerts reduce VM SKU prices'
            ],
            correctIndex: 1,
            explanation: 'Forecasted alerts catch runaway spend on Day 5 instead of waiting until Day 28.'
          }
        ],
        badgeReward: 'FinOps Strategist',
        playgroundType: 'rbac'
      }
    ]
  },
  {
    id: 'ch-azure-data',
    number: 6,
    title: 'Stateful Azure Data, Messaging & Observability',
    subtitle: 'Managed Postgres/SQL, Storage redundancy, Service Bus vs Event Hubs & Azure Monitor',
    description:
      'Architect zone-redundant Managed Databases & Storage lifecycle tiers, pick Service Bus vs Event Grid vs Event Hubs, and wire Log Analytics, Diagnostic Settings, and Application Insights in Terraform.',
    level: 'Intermediate',
    iconName: 'Activity',
    color: '#f59e0b',
    gradient: 'from-amber-500 to-sky-600',
    topics: [
      {
        id: 'azure-managed-databases-storage',
        title: 'Managed Databases, Azure Managed Redis & Storage Redundancy',
        subtitle: 'Zone-redundant Postgres/SQL, Entra-only auth, and LRS vs ZRS vs GRS',
        chapterId: 'ch-azure-data',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'Production apps connect over Private Endpoints to **Azure SQL / PostgreSQL Flexible Server** (with Zone-Redundant HA and Entra-only authentication), **Azure Managed Redis**, and **Azure Storage** configured with appropriate redundancy (`LRS`, `ZRS`, `GRS`) and lifecycle tiers (`Hot` -> `Cool` -> `Archive`).',
        realWorldScenarioTitle: 'Single-AZ Outage & Unbounded Blob Bills',
        realWorldScenarioDescription:
          'A team deploys PostgreSQL Flexible Server with `LRS` and no Zone-Redundant HA, plus leaves 40TB of 2-year-old audit logs in `Hot` Blob tier.',
        mentalModelAnalogy:
          '`LRS` = 3 copies in one building; `ZRS` = 3 copies across 3 separate buildings in the same city; `GRS` = replicated to another city hundreds of miles away.',
        underTheHoodNotes: [
          'Enable `high_availability { mode = "ZoneRedundant" }` on PostgreSQL Flexible Server for automatic sub-minute cross-AZ failover.',
          'Set `active_directory_auth_enabled = true` and `password_auth_enabled = false` (or `administrator_password_wo` if local break-glass is needed) for passwordless DB access.',
          'Attach `azurerm_storage_management_policy` to auto-tier blobs from `Hot` -> `Cool` (30d) -> `Archive` (180d).'
        ],
        keyTakeaways: [
          'Use `ZRS` + `ZoneRedundant` HA for production stateful databases and storage.',
          'Prefer Entra-only authentication over static DB passwords.',
          'Automate Blob lifecycle tiering (`Hot` -> `Cool` -> `Archive`) in Terraform.'
        ],
        codeSample: {
          title: 'Zone-Redundant Postgres + Storage Lifecycle',
          description: 'Configure Entra-enabled Postgres Flexible Server and Blob lifecycle tiering.',
          language: 'hcl',
          code: `resource "azurerm_postgresql_flexible_server" "prod" {
  name                = "pg-orders-prod"
  resource_group_name = azurerm_resource_group.app.name
  location            = azurerm_resource_group.app.location
  version             = "16"
  sku_name            = "GP_Standard_D4s_v3"
  high_availability { mode = "ZoneRedundant" }
  authentication {
    active_directory_auth_enabled = true
    password_auth_enabled         = false
  }
}`
        },
        quiz: [
          {
            id: 'q-db-1',
            question: 'Which Azure Storage redundancy tier protects against an entire Availability Zone failure within the same region?',
            options: ['LRS', 'ZRS (Zone-Redundant Storage)', 'Archive', 'Cool'],
            correctIndex: 1,
            explanation: 'ZRS synchronously replicates data across three separate Availability Zones in the primary region.'
          },
          {
            id: 'q-db-2',
            question: 'How can you automatically reduce Blob Storage costs for aging audit logs without writing custom cron jobs?',
            options: [
              'Delete the Storage Account',
              'Configure an `azurerm_storage_management_policy` lifecycle rule to move blobs from Hot -> Cool -> Archive',
              'Switch to LRS',
              'Disable Private Endpoints'
            ],
            correctIndex: 1,
            explanation: 'Storage Lifecycle Management automatically transitions or expires blobs based on age.'
          }
        ],
        badgeReward: 'Stateful Architect',
        playgroundType: 'vnet'
      },
      {
        id: 'azure-servicebus-eventgrid-hubs',
        title: 'Cloud Messaging: Service Bus vs Event Grid vs Event Hubs',
        subtitle: 'Choosing the right pipe for commands, discrete events, and telemetry streams',
        chapterId: 'ch-azure-data',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Azure offers three distinct messaging services: **Service Bus** (enterprise queues/topics with FIFO, transactions, and Dead-Letter Queues), **Event Grid** (serverless push routing for discrete state-change events), and **Event Hubs** (high-throughput Kafka-compatible telemetry streaming).',
        realWorldScenarioTitle: 'Using Event Hubs for Payment Commands (and Losing Order State)',
        realWorldScenarioDescription:
          'A team uses Event Hubs for payment processing and wonders why there is no built-in Dead-Letter Queue or per-message lock/ack — they needed **Service Bus**!',
        mentalModelAnalogy:
          '**Service Bus** = registered certified mail with delivery guarantees & Dead-Letter return. **Event Grid** = doorbell push notifications ("BlobCreated!"). **Event Hubs** = a high-speed firehose conveyor belt for millions of IoT/log events/sec.',
        underTheHoodNotes: [
          'Use **Service Bus** (Standard/Premium) for business workflows (`OrderPlaced`), KEDA worker queues, sessions (FIFO), and automatic **Dead-Letter Queues (DLQ)**.',
          'Use **Event Grid** for reactive serverless triggers (e.g., Blob uploaded -> Azure Function / Container App webhook).',
          'Use **Event Hubs** for massive ingestion (millions of events/sec, Kafka protocol compatibility, replayable consumer offsets).'
        ],
        keyTakeaways: [
          'Commands/Transactions/DLQ -> **Azure Service Bus**.',
          'Reactive Pub/Sub discrete events -> **Azure Event Grid**.',
          'High-throughput telemetry/Kafka streams -> **Azure Event Hubs**.'
        ],
        codeSample: {
          title: 'Azure Service Bus Queue + Dead-Letter Config',
          description: 'Provision a Service Bus queue with DLQ expiration safety.',
          language: 'hcl',
          code: `resource "azurerm_servicebus_queue" "orders" {
  name                                 = "orders-queue"
  namespace_id                         = azurerm_servicebus_namespace.prod.id
  max_delivery_count                   = 5
  dead_lettering_on_message_expiration = true
}`
        },
        quiz: [
          {
            id: 'q-msg-1',
            question: 'Which Azure messaging service provides queues, topics/subscriptions, FIFO sessions, and a built-in Dead-Letter Queue (DLQ)?',
            options: ['Azure Event Hubs', 'Azure Service Bus', 'Azure Event Grid', 'Azure DNS'],
            correctIndex: 1,
            explanation: 'Service Bus is Azure’s enterprise message broker with queues, topics, transactions, and DLQs.'
          },
          {
            id: 'q-msg-2',
            question: 'Which service is best suited for ingesting 500,000 IoT telemetry events per second with Kafka client compatibility?',
            options: ['Azure Service Bus', 'Azure Event Hubs', 'Azure Key Vault', 'Azure Bastion'],
            correctIndex: 1,
            explanation: 'Event Hubs is a partitioned event-streaming platform with native Kafka endpoint support.'
          }
        ],
        badgeReward: 'Messaging Router',
        playgroundType: 'containers'
      },
      {
        id: 'azure-monitor-log-analytics-appinsights',
        title: 'Observability: Log Analytics, Diagnostic Settings & App Insights',
        subtitle: 'Wiring distributed tracing, KQL logs & actionable alerts in Terraform',
        chapterId: 'ch-azure-data',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'Production Azure observability centers on a **Log Analytics Workspace** (central KQL log store), **Diagnostic Settings** (`azurerm_monitor_diagnostic_setting` streaming ARM/AKS/Key Vault/Firewall logs), **Application Insights** (OpenTelemetry APM & distributed tracing), and **Action Groups**.',
        realWorldScenarioTitle: 'Incident at 3 AM With Zero Key Vault or Firewall Logs',
        realWorldScenarioDescription:
          'A production outage happens, and the team opens Log Analytics only to find it empty — nobody ever attached `azurerm_monitor_diagnostic_setting` to Key Vault, AKS, or App Gateway!',
        mentalModelAnalogy:
          '**Log Analytics** is the central black-box recorder; **Diagnostic Settings** are the cables plugging every Azure service into it; **Application Insights** is the X-ray tracing each HTTP request across microservices.',
        underTheHoodNotes: [
          'Azure services do NOT send platform logs to Log Analytics by default — always attach `azurerm_monitor_diagnostic_setting` in your Terraform modules!',
          'Use workspace-based **Application Insights** (`workspace_id = azurerm_log_analytics_workspace.prod.id`) with OpenTelemetry SDKs.',
          'Wire **Azure Monitor Metric/Log Alerts** to **Action Groups** (PagerDuty, Slack webhook, Teams, or Logic Apps) and set daily ingestion caps on dev workspaces.'
        ],
        keyTakeaways: [
          'Always attach `azurerm_monitor_diagnostic_setting` inside Terraform resource modules.',
          'Use workspace-based Application Insights for end-to-end distributed tracing.',
          'Route alerts through Action Groups and cap dev Log Analytics ingestion.'
        ],
        codeSample: {
          title: 'Log Analytics + Diagnostic Setting + App Insights',
          description: 'Stream Key Vault audit logs and app traces into one Log Analytics Workspace.',
          language: 'hcl',
          code: `resource "azurerm_log_analytics_workspace" "prod" {
  name                = "law-orders-prod"
  location            = azurerm_resource_group.app.location
  resource_group_name = azurerm_resource_group.app.name
  retention_in_days   = 30
}

resource "azurerm_application_insights" "prod" {
  name                = "appi-orders-prod"
  location            = azurerm_resource_group.app.location
  resource_group_name = azurerm_resource_group.app.name
  workspace_id        = azurerm_log_analytics_workspace.prod.id
  application_type    = "web"
}

resource "azurerm_monitor_diagnostic_setting" "kv_logs" {
  name                       = "diag-kv-to-law"
  target_resource_id         = azurerm_key_vault.prod.id
  log_analytics_workspace_id = azurerm_log_analytics_workspace.prod.id
  enabled_log { category = "AuditEvent" }
}`
        },
        quiz: [
          {
            id: 'q-obs-1',
            question: 'Why do Key Vault or Azure Firewall logs NOT appear in your Log Analytics Workspace automatically?',
            options: [
              'Log Analytics only works with VMs',
              'You must explicitly attach a Diagnostic Setting (`azurerm_monitor_diagnostic_setting`) to stream logs/metrics from each resource to the workspace',
              'Logs take 30 days to appear',
              'You must enable `admin_enabled`'
            ],
            correctIndex: 1,
            explanation: 'Azure requires Diagnostic Settings per resource (best automated via Terraform modules or Azure Policy) to route logs to Log Analytics.'
          },
          {
            id: 'q-obs-2',
            question: 'Which Azure service provides APM, live dependency maps, and distributed tracing across microservices?',
            options: ['Azure Bastion', 'Application Insights (backed by Log Analytics)', 'Azure Front Door', 'NSG Flow Logs'],
            correctIndex: 1,
            explanation: 'Application Insights captures OpenTelemetry traces, request latencies, and exceptions.'
          }
        ],
        badgeReward: 'Telemetry Master',
        playgroundType: 'rbac'
      }
    ]
  }
];

export function getAllTopics(): Topic[] {
  return chapters.flatMap((chapter) => chapter.topics);
}

export function getTopicById(topicId: string): Topic | undefined {
  return getAllTopics().find((topic) => topic.id === topicId);
}
