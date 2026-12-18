import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  // ==================== CHAPTER 1: FILESYSTEM, INODES & PERMISSIONS ====================
  'essential-cli-fhs': {
    title: 'The Conveyor-Belt Kitchen & The `/proc` Magic Mirror 🐧',
    emoji: '🐧',
    tagline: 'Why "everything is a file" in Linux, how `|` pipes chain tiny tools, and where `/etc`, `/var`, and `/proc` live.',
    storyScenario: 'Imagine a restaurant kitchen where instead of one giant blender-oven-fridge machine, you have small sharp tools connected by conveyor belts (`|`): `cat` hands vegetables to `grep` (slicer), which hands slices to `wc -l` (counter)! Meanwhile, the Linux Filesystem Hierarchy (FHS) organizes `/etc` (recipes/configs), `/var/log` (diaries), `/tmp` (scratchpad), and `/proc` (a live magic mirror showing kernel RAM & CPU stats as fake files!).',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ CLICKING AROUND RANDOMLY OR RUNNING HEAVY GUI TOOLS ON SERVERS:
# Saving temp outputs to disk between every step:
grep "ERROR" app.log > step1.txt
sort step1.txt > step2.txt
uniq -c step2.txt > step3.txt`,
      description: 'Creating temporary files for intermediate steps wastes disk I/O and leaves clutter, while not knowing FHS wastes time hunting for configs and logs.'
    },
    theSolution: {
      codeSnippet: `# ✅ UNIX PIPES & REDIRECTION (ZERO TEMP FILES):
grep "ERROR" /var/log/nginx/error.log | sort | uniq -c | sort -nr | head -n 10
# Note: 2>&1 merges stderr into stdout so errors are captured too!`,
      description: 'Unix pipes stream `stdout` from one command directly into `stdin` of the next in memory; FHS predicts exactly where configs (`/etc`), logs (`/var/log`), and kernel metrics (`/proc`) live.'
    },
    visualSteps: [
      { label: '/etc & /var/log', sublabel: 'Configs live in /etc; logs in /var/log', accent: 'cyan' },
      { label: '/proc & /sys Virtual FS', sublabel: 'Live kernel/PID state exposed as files', accent: 'purple' },
      { label: 'stdin (0) stdout (1) stderr (2)', sublabel: '2>&1 merges errors into output stream', accent: 'amber' },
      { label: 'Pipe Chains (|)', sublabel: 'Compose grep, sort, uniq, head in RAM', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🍔', title: 'Assembly Line Pipes (`|`)', desc: 'Each tool does one job well and passes output straight down the belt.' },
      { icon: '🪞', title: '/proc/meminfo Magic Mirror', desc: '`cat /proc/cpuinfo` reads 0 bytes from disk — the kernel generates the text live from RAM!' },
      { icon: '🗑️', title: '/dev/null Black Hole', desc: 'Redirect unwanted noisy output `> /dev/null 2>&1` into the kernel void.' },
      { icon: '📂', title: 'FHS Predictability', desc: 'Ubuntu, Debian, RHEL, and Alpine all put system configs in `/etc` and runtime state in `/var`.' }
    ],
    teachingTakeaway: 'Everything in Linux is a file or stream: master `stdin/stdout/stderr` redirection (`>`, `2>&1`, `|`) and the standard FHS directories (`/etc`, `/var`, `/proc`, `/tmp`).'
  },

  'inodes-links-deleted-open': {
    title: 'The Ghost 50GB Log That Refused to Free Disk Space 👻',
    emoji: '👻',
    tagline: 'Why `rm /var/log/huge.log` didn’t free a single megabyte in `df -h` — and how `lsof +L1` catches the culprit.',
    storyScenario: 'Panic at 2 AM: `/var/log` is 100% full! You run `rm /var/log/app.log` (50GB), then run `df -h`... and disk usage is STILL 100%! Did Linux break? No! Every file is actually an **Inode** (metadata + disk blocks) with a reference count. `rm` only unlinked the *filename* from the directory! Because the running Java/Node process STILL holds an open file descriptor (`fd`) to that Inode, Linux keeps all 50GB on disk until the process closes the file or restarts!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ DELETING AN OPEN LOG FILE WITHOUT TRUNCATING:
rm /var/log/api.log   # Filename gone! ls says 0 files!
df -h                 # STILL 100% FULL! App crashes with ENOSPC!`,
      description: '`rm` unlinks directory entries, not open Inode data blocks — leaving deleted-but-open files consuming 100% disk until process exit.'
    },
    theSolution: {
      codeSnippet: `# ✅ 1. TRUNCATE IN-PLACE (OR RELOAD LOGROTATE) + 2. CATCH GHOSTS WITH lsof:
: > /var/log/api.log        # Zeroes the open file safely -> frees 50GB instantly!
# Or find already-deleted open files holding disk:
sudo lsof +L1               # Lists (deleted) files still held open by PIDs!`,
      description: 'Truncate active logs (`: > file.log` or `truncate -s 0`) instead of `rm`, use `logrotate` (`copytruncate` or `USR1`), and spot unlinked open files with `lsof +L1`.'
    },
    visualSteps: [
      { label: 'Filename -> Inode #4821', sublabel: 'Directory entry points to Inode', accent: 'cyan' },
      { label: 'Hard Link vs Symlink', sublabel: 'Hard shares Inode; Symlink stores path', accent: 'purple' },
      { label: 'rm While Process Open', sublabel: 'Link count=0, but open fd keeps blocks!', accent: 'rose' },
      { label: 'lsof +L1 / truncate -s 0', sublabel: 'Finds & frees ghost disk space cleanly', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏷️', title: 'Coat Check Tag vs Coat (Inode)', desc: '`rm` throws away the paper claim tag, but if someone is still wearing the coat (open `fd`), the coat stays!' },
      { icon: '🔗', title: 'Hard Link vs Soft Link', desc: 'Hard link (`ln a b`) is two names for the exact same Inode (cannot cross filesystems); Symlink (`ln -s a b`) is a Windows-style shortcut path.' },
      { icon: '📊', title: 'df -i (Inode Exhaustion!)', desc: 'You can hit "No space left" with 50% disk free if millions of tiny 1KB files exhaust all Inodes!' },
      { icon: '🩹', title: 'Emergency Truncate', desc: '`: > big.log` empties the file content while keeping the process’s open file descriptor happy.' }
    ],
    teachingTakeaway: 'Files live on Inodes, not filenames: `rm` on an open file leaves disk full until closed (`lsof +L1`). Always truncate (`: > file`) or use `logrotate`.'
  },

  'permissions-chmod-umask': {
    title: 'Why `chmod 777` Is Leaving Your House Keys on the Sidewalk 🔓',
    emoji: '🔓',
    tagline: 'Decoding `rwx` octal math (`755`, `640`), `umask`, `setuid` & the `/tmp` Sticky Bit.',
    storyScenario: 'Something throws `Permission Denied`! A panicked developer types `chmod -R 777 /app` — making every config file, private SSH key, and script world-readable, world-writable, and executable by every compromised daemon on the box! Worse: `ssh` literally REFUSES to start if your `~/.ssh/id_ed25519` isn’t `600`! Learn the 3-bit octal math (`4=read, 2=write, 1=execute`) in 30 seconds and never type `777` again.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ PANIC PERMISSIONS:
chmod -R 777 /var/www/app
# Now any compromised web worker or local user can overwrite binaries & read .env!
# Meanwhile ~/.ssh/id_ed25519 with 644 -> SSH refuses: "UNPROTECTED PRIVATE KEY!"`,
      description: 'World-writable `777` permissions break least privilege and trigger security failures in SSH, systemd, and sudo.'
    },
    theSolution: {
      codeSnippet: `# ✅ LEAST-PRIVILEGE OCTAL PERMISSIONS:
chmod 600 ~/.ssh/id_ed25519    # Owner rw only (4+2 = 6)
chmod 640 /etc/app/.env        # Owner rw (6), Group r (4), Others none (0)
chmod 755 /usr/local/bin/tool  # Owner rwx (7), Group rx (5), Others rx (5)
chmod 1777 /tmp                # Sticky bit (1): users can only delete their OWN files!`,
      description: 'Use `600` for private keys, `640` for secrets shared with a service group, `755` for directories/executables, and `umask 027` for secure default file creation.'
    },
    visualSteps: [
      { label: 'r=4, w=2, x=1', sublabel: 'User (u) • Group (g) • Others (o)', accent: 'cyan' },
      { label: 'Dir x = Enter/cd', sublabel: 'Need +x on directory to traverse it!', accent: 'purple' },
      { label: 'umask 027 Default', sublabel: 'Subtracts perms on new files (640/750)', accent: 'amber' },
      { label: 'Sticky Bit (1777)', sublabel: 'Only file owner can delete inside /tmp', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔑', title: '600 = Personal Diary', desc: 'Only you can read & write (`4+2=6`); group and strangers get `0`.' },
      { icon: '📁', title: 'Directory `x` Bit Gotcha', desc: 'A directory with `r--` (4) lets you list filenames, but without `x` (1) you CANNOT `cd` into it or read files inside!' },
      { icon: '📌', title: 'Sticky Bit (`/tmp`)', desc: 'In `drwxrwxrwt`, everyone can create files in `/tmp`, but Bob cannot delete Alice’s temp file.' },
      { icon: '⚠️', title: 'setuid (4755)', desc: 'Lets `/usr/bin/passwd` run briefly as file owner `root` — minimize custom `setuid` binaries!' }
    ],
    teachingTakeaway: 'Never use `chmod 777`. Memorize `4=r, 2=w, 1=x`: use `600` for private keys, `640` for app secrets, `755` for dirs/binaries, and `umask 027` on servers.'
  },

  'users-groups-sudo-acls': {
    title: 'Least-Privilege `sudoers` (`visudo`) & POSIX ACLs (`setfacl`) 🛡️',
    emoji: '🛡️',
    tagline: 'Why `visudo` saves you from locking yourself out — and how `setfacl` shares one folder with 2 teams cleanly.',
    storyScenario: 'Never edit `/etc/sudoers` directly with `nano`: one syntax typo locks EVERY admin out of `sudo`! Always use **`visudo`** (which validates syntax before saving) or drop modular files in `/etc/sudoers.d/`. And what if both `deploy` and `nginx` users need different read/write access to `/var/www/uploads` without messy group gymnastics? POSIX ACLs (`setfacl -m u:nginx:rx`) grant fine-grained per-user permissions cleanly!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ EDITING /etc/sudoers RAW + GIVING EVERYONE ROOT:
echo "deploy ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers
# Typo breaks sudo globally; NOPASSWD:ALL gives unrestricted root!`,
      description: 'Direct edits to `/etc/sudoers` risk syntax lockouts, while blanket `NOPASSWD:ALL` hands full root access to deployment scripts.'
    },
    theSolution: {
      codeSnippet: `# ✅ VALIDATED SUDOERS DROP-IN + FINE-GRAINED POSIX ACL:
# /etc/sudoers.d/deploy (edited via: sudo visudo -f /etc/sudoers.d/deploy)
deploy ALL=(ALL) NOPASSWD: /bin/systemctl restart my-api.service

# Grant nginx read+execute on /var/app/static without changing owner:
sudo setfacl -R -m u:www-data:rx /var/app/static`,
      description: 'Scope `sudo` to exact commands via `visudo`, store hashes in `/etc/shadow`, and use `setfacl`/`getfacl` when standard single-owner/single-group permissions aren’t enough.'
    },
    visualSteps: [
      { label: '/etc/passwd & /etc/shadow', sublabel: 'User metadata vs salted password hashes', accent: 'cyan' },
      { label: 'Service Accounts (-r)', sublabel: 'nologin shell for daemons (www-data)', accent: 'purple' },
      { label: 'visudo -f /etc/sudoers.d/', sublabel: 'Syntax-checked, command-scoped sudo', accent: 'amber' },
      { label: 'POSIX ACL (setfacl)', sublabel: 'Multi-user/group perms (+ in ls -l)', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛂', title: 'Scoped Valet Sudo', desc: 'Let CI run ONLY `systemctl restart api.service`, not `rm -rf /`!' },
      { icon: '🔒', title: 'useradd --system -s /usr/sbin/nologin', desc: 'Service users should never have interactive login shells.' },
      { icon: '➕', title: 'The `+` Sign in `ls -l`', desc: 'See `-rw-r--r--+`? That trailing `+` means POSIX ACLs are active — inspect with `getfacl`!' },
      { icon: '🧪', title: 'visudo Safety Net', desc: 'Refuses to save broken sudoers syntax so you never brick admin access.' }
    ],
    teachingTakeaway: 'Always edit sudo rules with `visudo`, scope `NOPASSWD` to exact commands, create `nologin` system users for daemons, and use `setfacl` for multi-user directory access.'
  },

  'disks-lvm-df-du': {
    title: 'Disk Detective (`df` vs `du` vs `ncdu`) & The `/etc/fstab` Boot Trap 💾',
    emoji: '💾',
    tagline: 'Finding what ate 200GB in 5 seconds, and why a bad `/etc/fstab` entry bricks server reboots.',
    storyScenario: 'Your cloud VM’s root disk hits 98%. You run `df -h` (shows filesystem totals), then hunt the giant folder with `du -xh --max-depth=1 /` (or interactive `ncdu`). Later, you attach a new EBS volume and add it to `/etc/fstab` using `/dev/sdb`... Next reboot, the kernel renames it `/dev/sdc` and **Linux drops into Emergency Recovery Mode, refusing to boot!** Always mount by immutable **UUID** and add **`nofail`** for non-root data disks!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ FRAGILE /etc/fstab ENTRY THAT BRICKS REBOOTS:
/dev/sdb1  /mnt/data  ext4  defaults  0  2
# Device letter shifts or disk detached -> VM hangs at boot emergency prompt!`,
      description: 'Device names like `/dev/sdb1` can shift across reboots, and missing `nofail` halts the entire OS boot if an extra volume is absent.'
    },
    theSolution: {
      codeSnippet: `# ✅ IMMUTABLE UUID + NOFAIL IN /etc/fstab + SAFE TEST:
# Get UUID via: lsblk -f  (or blkid)
UUID=a1b2c3d4-5678-90ef-1234-567890abcdef  /mnt/data  ext4  defaults,nofail  0  2
# ALWAYS test BEFORE rebooting:
sudo mount -a && findmnt /mnt/data`,
      description: 'Inspect disks with `lsblk`, `df -h`, and `du -xh`; mount by `UUID=` with `nofail` in `/etc/fstab`; and always verify with `sudo mount -a` before rebooting.'
    },
    visualSteps: [
      { label: 'df -h & df -i', sublabel: 'Checks free bytes AND free inodes', accent: 'cyan' },
      { label: 'du -xh --max-depth=1', sublabel: 'Pinpoints huge folders (stays on 1 FS)', accent: 'purple' },
      { label: 'lsblk -f -> UUID=', sublabel: 'Never use mutable /dev/sdX in fstab!', accent: 'amber' },
      { label: 'nofail + mount -a', sublabel: 'Verify fstab cleanly before any reboot', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🗺️', title: '-x Flag in `du -xh`', desc: 'Keeps `du` from crossing into `/proc`, `/sys`, or mounted `/mnt/backups`!' },
      { icon: '🆔', title: 'UUID vs /dev/sdb', desc: 'Drive letters can swap on reboot; the filesystem UUID stays forever.' },
      { icon: '🛡️', title: 'nofail Seatbelt', desc: 'If an external analytics disk fails to attach, the OS still boots and SSH comes up!' },
      { icon: '🧪', title: 'mount -a Rule', desc: 'If `sudo mount -a` prints an error, fix `/etc/fstab` immediately — do NOT reboot!' }
    ],
    teachingTakeaway: 'Use `df -h`/`df -i` + `du -xh` (or `ncdu`) to hunt disk hogs; always use `UUID=` + `nofail` in `/etc/fstab` and test with `sudo mount -a`.'
  },

  // ==================== CHAPTER 2: PROCESSES, SIGNALS & SYSTEMD ====================
  'fork-exec-process-states': {
    title: 'The Clone Machine (`fork`/`execve`) & The Immortal `D`-State Process ⚙️',
    emoji: '⚙️',
    tagline: 'How Linux spawns processes via Copy-on-Write `fork()`, and why `kill -9` can’t touch a `D`-state process.',
    storyScenario: 'Ever wonder how Linux spawns a process? It calls `fork()` (cloning the parent’s memory map lazily via Copy-on-Write!) and then `execve()` (swapping in the new program binary). Along the way, `ps aux` shows mysterious state letters: `R` (Running), `S` (Sleeping cleanly), `Z` (Zombie awaiting parent `wait()`), and the dreaded **`D` (Uninterruptible Sleep)** — usually stuck waiting on a dead NFS mount or failing disk, where even `kill -9` cannot kill it until I/O resolves!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ WONDERING WHY kill -9 DOES NOTHING TO A HUNG PROCESS:
ps aux | grep backup
# root 4412 0.0 0.1 ... D 10:12 ? 0:00 cp /mnt/dead-nfs/file /tmp
sudo kill -9 4412   # Does NOTHING! Process stays in D state!`,
      description: 'Processes in uninterruptible sleep (`D`) are blocked inside kernel I/O drivers and ignore all signals including `SIGKILL` until I/O returns or times out.'
    },
    theSolution: {
      codeSnippet: `# ✅ DIAGNOSE PROCESS STATES & KERNEL WAIT CHANNEL (wchan):
ps -eo pid,ppid,stat,wchan:20,comm --sort=-pcpu | head -n 15
# Check what kernel function a D-state PID is stuck inside:
cat /proc/4412/stack   # Shows e.g. nfs_wait_bit_killable / blk_mq_get_tag`,
      description: 'Inspect process states (`R/S/D/Z`) and kernel wait channels (`wchan` / `/proc/<pid>/stack`) to diagnose hung NFS/disk I/O or parent reaping bugs.'
    },
    visualSteps: [
      { label: 'fork() CoW Clone', sublabel: 'Duplicates page tables lazily (zero copy!)', accent: 'cyan' },
      { label: 'execve() Replace', sublabel: 'Loads new ELF binary into address space', accent: 'purple' },
      { label: 'R / S / Z States', sublabel: 'Running • Interruptible Sleep • Zombie', accent: 'amber' },
      { label: 'D State (Uninterruptible)', sublabel: 'Stuck in kernel I/O; check /proc/pid/stack', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧬', title: 'CoW fork() Magic', desc: 'A 16GB Redis process can `fork()` in milliseconds for RDB snapshots because pages are only copied if modified!' },
      { icon: '🧟', title: 'Zombie (Z) = 0 RAM', desc: 'A Zombie is already dead — it just holds a tiny PID exit-code slot until its parent calls `wait()`.' },
      { icon: '🧊', title: 'D State = Frozen in Kernel I/O', desc: 'Fix the underlying dead NFS mount (`umount -l` / `soft,timeo`) or failing disk instead of spamming `kill -9`.' },
      { icon: '🌳', title: 'pstree -p', desc: 'Visualizes the entire parent-child process tree back to PID 1 (`systemd`).' }
    ],
    teachingTakeaway: 'Linux spawns processes via CoW `fork()` + `execve()`. Use `ps` state letters (`R/S/D/Z`) and `/proc/<pid>/stack` to diagnose stuck I/O (`D`) vs unreaped zombies (`Z`).'
  },

  'signals-kill-zombies': {
    title: 'Polite Knock (`SIGTERM`) vs Sledgehammer (`SIGKILL`) & `SIGHUP` 🔔',
    emoji: '🔔',
    tagline: 'Why `kill -9` is a last resort that corrupts state, and how `SIGHUP` reloads Nginx without dropping 1 connection.',
    storyScenario: 'The command is literally named `kill`, which tricks beginners into thinking it always murders! Actually `kill` just sends a **Signal**: `SIGTERM` (`15`, the default!) politely asks "Please finish your request and exit cleanly." `SIGHUP` (`1`) tells Nginx/daemons "Reload your config zero-downtime!" `SIGKILL` (`9`) is the kernel sledgehammer — the app can’t catch or ignore it, so it drops open transactions and leaves temp locks behind!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ USING kill -9 FOR EVERYTHING:
kill -9 $(pidof my-worker)
# Leaves half-written files, orphaned lockfiles, and dropped HTTP requests!`,
      description: 'Reflexively using `kill -9` (`SIGKILL`) denies processes any chance to flush buffers, close DB connections, or clean up lockfiles.'
    },
    theSolution: {
      codeSnippet: `# ✅ POLITE SIGNAL LADDER:
kill -HUP  $NGINX_PID   # 1 (SIGHUP):  Zero-downtime config reload!
kill -TERM $API_PID     # 15 (SIGTERM): Graceful drain & exit (default for kill!)
# Wait a few seconds... ONLY if wedged:
kill -KILL $API_PID     # 9 (SIGKILL):  Uncatchable kernel termination (Exit 137)`,
      description: 'Always send `SIGTERM` (15) first, use `SIGHUP` (1) for zero-downtime daemon reloads, and reserve `SIGKILL` (9) strictly for unresponsive processes.'
    },
    visualSteps: [
      { label: 'SIGHUP (1)', sublabel: 'Reload configs (Nginx, sshd) live', accent: 'cyan' },
      { label: 'SIGINT (2) / SIGTERM (15)', sublabel: 'Polite graceful shutdown (catchable)', accent: 'emerald' },
      { label: 'SIGKILL (9)', sublabel: 'Uncatchable kernel kill -> Exit 137', accent: 'rose' },
      { label: 'Exit Code 128 + N', sublabel: '143 = SIGTERM • 137 = SIGKILL', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🔔', title: 'SIGTERM (15) = Closing Bell', desc: 'Store announces closing in 5 minutes; customers finish checking out cleanly.' },
      { icon: '💥', title: 'SIGKILL (9) = Pulling the Breaker', desc: 'Lights snap off mid-checkout — carts stay stranded in the aisles.' },
      { icon: '🔄', title: 'SIGHUP (1) = Live Menu Swap', desc: 'Nginx spawns new workers with updated config while old workers finish active requests!' },
      { icon: '🔢', title: 'Exit 143 vs 137', desc: '128 + 15 = 143 (`SIGTERM`); 128 + 9 = 137 (`SIGKILL`).' }
    ],
    teachingTakeaway: 'Never start with `kill -9`. Send `SIGTERM` (15) to shut down gracefully, `SIGHUP` (1) to reload configs, and inspect exit codes via `128 + signal`.'
  },

  'systemd-unit-files': {
    title: 'Writing Production `systemd` `.service` Units That Never Stay Dead ⚙️',
    emoji: '⚙️',
    tagline: 'Auto-restarts, `LimitNOFILE`, `User=`, `ProtectSystem=strict` sandboxing & `daemon-reload`.',
    storyScenario: 'Never run production Node, Python, or Go APIs inside a `tmux` or `nohup ... &` session! The moment the VM reboots or the app crashes, it stays dead. Writing a clean 15-line **`systemd` `.service` unit** in `/etc/systemd/system/my-api.service` gives you automatic restarts (`Restart=on-failure`), boot persistence (`systemctl enable`), `journalctl` logging, higher file descriptor limits (`LimitNOFILE=65536`), and built-in kernel sandboxing (`ProtectSystem=strict`, `NoNewPrivileges=yes`)!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ FRAGILE NOHUP / TMUX PRODUCTION DEPLOY:
nohup node dist/server.js > app.log 2>&1 &
# Crashes at 3 AM -> stays down! Server reboots -> stays down! Log fills disk!`,
      description: 'Backgrounding servers with `nohup` or `tmux` provides no crash recovery, no boot startup, no resource limits, and no structured log rotation.'
    },
    theSolution: {
      codeSnippet: `# ✅ /etc/systemd/system/my-api.service
[Unit]
Description=edxpro Production API
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=apiuser
WorkingDirectory=/opt/my-api
EnvironmentFile=/etc/my-api/env
ExecStart=/usr/bin/node /opt/my-api/dist/server.js
Restart=on-failure
RestartSec=3s
LimitNOFILE=65536
NoNewPrivileges=yes
ProtectSystem=strict
ReadWritePaths=/var/lib/my-api

[Install]
WantedBy=multi-user.target`,
      description: 'Use `systemd` units with `Restart=on-failure`, `LimitNOFILE`, `User=`, and `ProtectSystem=strict`; remember `sudo systemctl daemon-reload` after editing unit files.'
    },
    visualSteps: [
      { label: 'After=network-online', sublabel: 'Waits for real network readiness', accent: 'cyan' },
      { label: 'User= & LimitNOFILE', sublabel: 'Non-root user + 65k file descriptors', accent: 'purple' },
      { label: 'Restart=on-failure', sublabel: 'Auto-recovers crashes cleanly', accent: 'emerald' },
      { label: 'daemon-reload + enable', sublabel: 'Apply changes & persist across reboots', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🛡️', title: 'Built-In Sandboxing', desc: '`ProtectSystem=strict` + `NoNewPrivileges=yes` hardens bare-metal services almost like containers!' },
      { icon: '🔄', title: 'daemon-reload Gotcha', desc: 'Edited `.service` and nothing changed? You forgot `sudo systemctl daemon-reload`!' },
      { icon: '🚀', title: 'enable --now', desc: '`sudo systemctl enable --now my-api` BOTH starts it immediately AND enables it at boot.' },
      { icon: '📡', title: 'Type=notify', desc: 'Let daemons signal `systemd` the exact millisecond they finish booting and listening.' }
    ],
    teachingTakeaway: 'Run bare-metal/VM services under `systemd` units with `Restart=on-failure`, `LimitNOFILE`, non-root `User=`, and `ProtectSystem=strict`.'
  },

  'journalctl-timers-cron': {
    title: '`journalctl` Forensics, `systemd` Timers & The `cron` `flock` Overlap Trap ⏱️',
    emoji: '⏱️',
    tagline: 'Why `cron` jobs overlap into a server meltdown when a script runs longer than 1 minute — and how `flock` fixes it.',
    storyScenario: 'Two everyday ops wins: (1) Stop grepping 20 scattered files for why a service crashed — `journalctl -u my-api -p err --since "1 hour ago"` queries structured binary logs across boots (`-b -1` shows the PREVIOUS boot before a crash!). (2) You schedule a backup script in `cron` every 5 minutes. One day it takes 8 minutes -> `cron` launches a SECOND copy on top of the first, then a third, melting your CPU! Wrap `cron` in **`flock -n`** (non-blocking lockfile) or use **`systemd` Timers** (which never overlap a running instance)!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ OVERLAPPING CRON STAMPEDE + MISSING PATH:
* * * * * /opt/scripts/sync.sh
# Minimal cron PATH misses /usr/local/bin; if sync.sh takes 90s,
# 10 copies pile up simultaneously and crash the server!`,
      description: 'Classic `cron` runs overlapping instances blindly when jobs exceed their interval and uses a bare `/usr/bin:/bin` PATH.'
    },
    theSolution: {
      codeSnippet: `# ✅ 1. NON-OVERLAPPING FLOCK CRON + 2. JOURNALCTL FORENSICS:
* * * * * /usr/bin/flock -n /run/sync.lock /opt/scripts/sync.sh

# Inspect logs from previous crashed boot & follow live unit logs:
sudo journalctl -u my-api -b -1 -p err
sudo journalctl -u my-api -f -n 100`,
      description: 'Use `flock -n` (or `systemd` `.timer` units) to prevent overlapping jobs, and query structured service/kernel logs with `journalctl`.'
    },
    visualSteps: [
      { label: 'journalctl -u svc -f', sublabel: 'Live structured logs per systemd unit', accent: 'cyan' },
      { label: 'journalctl -b -1', sublabel: 'Reads logs from BEFORE last crash/reboot', accent: 'purple' },
      { label: 'flock -n /run/job.lock', sublabel: 'Skips cron run if previous still active', accent: 'amber' },
      { label: 'systemd .timer Units', sublabel: 'Jitter, Persistent=true & zero overlap', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '✈️', title: 'journalctl -b -1 Black Box', desc: 'Server rebooted unexpectedly? `-b -1` shows the exact OOM/kernel panic right before reboot!' },
      { icon: '🔒', title: 'flock -n Turnstile', desc: 'If `sync.lock` is still held, the next cron tick exits immediately instead of piling up.' },
      { icon: '⏲️', title: 'RandomizedDelaySec', desc: 'In `systemd` timers, `RandomizedDelaySec=60s` prevents 500 servers from hammering your DB at `:00`!' },
      { icon: '🧹', title: 'journalctl --vacuum-size=500M', desc: 'Caps journal disk usage cleanly.' }
    ],
    teachingTakeaway: 'Use `journalctl -u <unit> -b -1` to debug crashes across reboots, and guard every `cron` job with `flock -n` (or switch to `systemd` timers).'
  },

  'top-htop-strace-lsof': {
    title: 'Process Forensics: Load Average Myth, `lsof` & `strace` Syscall X-Ray 🔬',
    emoji: '🔬',
    tagline: 'Why Load Average `8.0` is calm on a 16-core box (and on fire on a 2-core box), plus `strace` magic.',
    storyScenario: 'A junior engineer sees `load average: 4.50` in `uptime` and panics — on an 8-vCPU server, `4.50` means 44% idle capacity! Load average in Linux counts **runnable CPU tasks PLUS uninterruptible `D`-state I/O tasks** — compare it against `nproc` (core count)! And when an app hangs silently with zero logs, attach **`strace -p <PID>`** to watch every `openat`, `connect`, and `futex` syscall in real time — or **`lsof -p <PID>`** to see every open file and socket!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ STARING AT ZERO LOGS WONDERING WHY AN APP HANGS AT STARTUP:
./legacy-binary   # Prints nothing... sits frozen for 60 seconds!`,
      description: 'Without `lsof` and `strace`, diagnosing silent hangs, missing config paths, or blocked DNS/socket syscalls is pure guesswork.'
    },
    theSolution: {
      codeSnippet: `# ✅ SYSCALL & FILE DESCRIPTOR X-RAY:
nproc                          # Always compare Load Average against nproc!
lsof -p 1234                   # Every open file, library & TCP socket of PID 1234
strace -f -e trace=network,file -p 1234  # Live file & socket syscalls!`,
      description: 'Compare Load Average to `nproc`, inspect open files/sockets with `lsof`, and trace live system calls (`file`, `network`) with `strace`.'
    },
    visualSteps: [
      { label: 'Load Avg vs nproc', sublabel: 'Load 4.0 on 2 CPUs = overloaded; on 8 = fine', accent: 'cyan' },
      { label: 'lsof -p <PID>', sublabel: 'Lists open files, pipes & sockets', accent: 'purple' },
      { label: 'strace -e trace=...', sublabel: 'Shows exact ENOENT / ETIMEDOUT syscalls', accent: 'amber' },
      { label: 'Find Root Cause Fast', sublabel: 'Zero source code changes needed!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚦', title: 'Load Average = Cars at Tollbooths', desc: '4 cars waiting at 8 tollbooths (`nproc=8`) flows smoothly; 4 cars at 1 booth (`nproc=1`) is a jam!' },
      { icon: '🩻', title: 'strace Instant Diagnosis', desc: 'Spots `openat("/etc/missing.conf") = -1 ENOENT` or `connect(53) = ETIMEDOUT` in 2 seconds!' },
      { icon: '⚠️', title: 'strace Production Caution', desc: '`strace` pauses the traced process on every syscall (uses `ptrace`) — avoid leaving it attached to busy prod hot-paths; use eBPF for low-overhead tracing!' },
      { icon: '🔍', title: 'lsof -i :3000', desc: 'Instantly reveals which PID is hogging port 3000.' }
    ],
    teachingTakeaway: 'Always divide Load Average by `nproc` (and remember `D`-state disk I/O inflates load); use `lsof` and `strace` to pinpoint silent hangs fast.'
  },

  // ==================== CHAPTER 3: NETWORKING, SOCKETS & FIREWALLS ====================
  'ip-routes-dns-resolv': {
    title: 'Modern `ip` Commands, Routing Tables & `dig` DNS Forensics 🌐',
    emoji: '🌐',
    tagline: 'Saying goodbye to deprecated `ifconfig`, tracing `ip route get`, and fixing `systemd-resolved` DNS glitches.',
    storyScenario: '`ifconfig` and `route` were deprecated over a decade ago — modern Linux uses the unified `iproute2` suite (`ip addr`, `ip link`, `ip route`). Need to know which exact NIC and gateway Linux will use to reach `10.20.0.5`? Run `ip route get 10.20.0.5`! And when a server can `ping 1.1.1.1` yet `curl api.edxpro.in` fails, DNS is broken: inspect `/etc/resolv.conf` (`127.0.0.53` = `systemd-resolved`), check `resolvectl status`, and test with `dig +short`!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ BLAMING "THE NETWORK" WHEN ONLY DNS IS BROKEN:
curl https://api.edxpro.in   # Could not resolve host!
# Meanwhile ping 1.1.1.1 works 100%!`,
      description: 'Confusing L3 routing failures with DNS resolution failures wastes hours during outages.'
    },
    theSolution: {
      codeSnippet: `# ✅ 30-SECOND LINUX NETWORK & DNS TRIAGE:
ip -br addr                  # Clean summary of all interfaces & IPs
ip route get 1.1.1.1         # Exact NIC + gateway Linux picks for destination
resolvectl status            # Inspect systemd-resolved upstream DNS
dig +short api.edxpro.in @1.1.1.1  # Test DNS bypassing local cache`,
      description: 'Use `ip -br addr` and `ip route get` for L2/L3 routing verification, and `resolvectl` + `dig` to isolate DNS issues from packet routing.'
    },
    visualSteps: [
      { label: 'ip -br addr', sublabel: 'Verify NIC is UP with right IP/CIDR', accent: 'cyan' },
      { label: 'ip route get <IP>', sublabel: 'Confirms default gateway / VPN route', accent: 'purple' },
      { label: 'ping 1.1.1.1 vs dig', sublabel: 'Separates L3 routing from DNS failure', accent: 'amber' },
      { label: '/etc/nsswitch.conf', sublabel: 'Checks files (/etc/hosts) -> dns order', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧭', title: 'ip route get', desc: 'Asks the Linux kernel routing table: "If I send a packet to X, which door (`eth0` vs `wg0`) does it exit?"' },
      { icon: '📖', title: '127.0.0.53 Stub Resolver', desc: 'On Ubuntu/systemd distros, `/etc/resolv.conf` points to local `systemd-resolved` (`127.0.0.53`), not your router directly.' },
      { icon: '🏷️', title: '/etc/hosts Priority', desc: 'Controlled by `hosts: files dns` in `/etc/nsswitch.conf` — always check `/etc/hosts` for forgotten overrides!' },
      { icon: '🔍', title: 'dig +trace', desc: 'Walks the entire DNS hierarchy from root `.` servers down to the authoritative record.' }
    ],
    teachingTakeaway: 'Replace `ifconfig` with `ip -br addr` and `ip route get`; separate L3 connectivity (`ping 1.1.1.1`) from DNS (`dig @1.1.1.1` / `resolvectl`).'
  },

  'ss-sockets-tcp-states': {
    title: '`ss -tulnp` & The `CLOSE_WAIT` vs `TIME_WAIT` Socket Mystery 🔌',
    emoji: '🔌',
    tagline: 'Why `netstat` is slow/deprecated, why `TIME_WAIT` is normal, and why `CLOSE_WAIT` means YOUR app leaked a socket.',
    storyScenario: 'Modern Linux replaces slow `/proc`-scraping `netstat` with Netlink-powered **`ss -tulnp`** (shows every listening TCP/UDP socket + owning PID in milliseconds!). When troubleshooting thousands of connections, know the two most misunderstood TCP states: **`TIME_WAIT`** is normal (waiting `2×MSL` ~60s after YOUR side closed cleanly so stray packets don’t corrupt a reused port). **`CLOSE_WAIT`** is a **BUG IN YOUR CODE**: the remote peer closed the socket, and your app forgot to call `socket.close()`!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ PANICKING AT TIME_WAIT WHILE IGNORING 5,000 CLOSE_WAIT SOCKETS:
ss -tan | awk '{print $1}' | sort | uniq -c
#  5200 CLOSE-WAIT  <-- Your app forgot res.body.cancel() / conn.close()!
#  400  TIME-WAIT   <-- Totally normal TCP cooldown!`,
      description: 'Misreading TCP states leads teams to tweak dangerous `tcp_tw_recycle` hacks while ignoring actual application `CLOSE_WAIT` file-descriptor leaks.'
    },
    theSolution: {
      codeSnippet: `# ✅ FAST SOCKET DIAGNOSTICS WITH ss:
sudo ss -tulnp                 # Listening TCP/UDP ports + owning PIDs!
ss -tan state close-wait       # Spot leaked sockets waiting for app close()
ss -s                          # Instant kernel-wide socket summary`,
      description: 'Use `ss -tulnp` to inspect listeners, `ss -s` for totals, and `ss -tan state close-wait` to catch application connection-closing leaks.'
    },
    visualSteps: [
      { label: 'ss -tulnp', sublabel: 'TCP, UDP, Listening, Numeric, Process', accent: 'cyan' },
      { label: 'ESTABLISHED', sublabel: 'Active bidirectional connections', accent: 'emerald' },
      { label: 'TIME_WAIT (Normal)', sublabel: 'Active closer waits ~60s for late packets', accent: 'amber' },
      { label: 'CLOSE_WAIT (App Bug!)', sublabel: 'Peer closed; YOUR app never called close()', accent: 'rose' }
    ],
    realLifeExamples: [
      { icon: '☎️', title: 'CLOSE_WAIT = Didn’t Hang Up', desc: 'The caller already hung up (`FIN` received), and your app is still holding the phone to its ear!' },
      { icon: '⏳', title: 'TIME_WAIT = Cool-Down Buffer', desc: 'Keeps the port number resting briefly so delayed packets from the old call don’t bleed into a new call.' },
      { icon: '⚡', title: 'Why ss Beats netstat', desc: '`ss` talks directly to the kernel via Netlink sockets — staying instant even with 100,000 open sockets.' },
      { icon: '🚫', title: 'Never Use tcp_tw_recycle', desc: 'Removed in Linux 4.12+ because it broke NAT clients; use `tcp_tw_reuse` if needed.' }
    ],
    teachingTakeaway: 'Use `ss -tulnp` instead of `netstat`. Remember: `TIME_WAIT` is normal TCP hygiene; growing `CLOSE_WAIT` sockets indicate your app is leaking open connections.'
  },

  'ufw-nftables-iptables': {
    title: 'Linux Firewalls (`ufw`, `nftables`, `iptables`) Without Locking Yourself Out 🔥',
    emoji: '🔥',
    tagline: 'Why running `ufw enable` BEFORE `ufw allow 22/tcp` ends your career on cloud VMs — plus stateful `ESTABLISHED,RELATED`.',
    storyScenario: 'Classic sysadmin rite of passage: SSH into a remote cloud VM, set default incoming policy to `DROP`, turn on the firewall... and realize you forgot to allow port 22 (`SSH`) first! Your terminal freezes instantly and you’re begging cloud support for a serial console. Always allow SSH **FIRST** (`ufw allow OpenSSH` or `ufw limit 22/tcp`), keep `ESTABLISHED,RELATED` stateful rules, and know that modern Linux uses **`nftables`** under the hood!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ INSTANT SELF-LOCKOUT ON A REMOTE CLOUD VM:
sudo ufw default deny incoming
sudo ufw enable   # Forgot 'ufw allow 22/tcp' FIRST! Terminal freezes forever!`,
      description: 'Enabling a default-deny firewall before explicitly permitting SSH severs your remote management session immediately.'
    },
    theSolution: {
      codeSnippet: `# ✅ SAFE FIREWALL BOOTSTRAP ORDER (SSH FIRST!):
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw limit 22/tcp          # Rate-limits SSH brute force AND allows port 22!
sudo ufw allow 80,443/tcp
sudo ufw enable
sudo ufw status verbose`,
      description: 'Permit SSH (ideally rate-limited via `ufw limit` or restricted to VPN/office CIDR) BEFORE enabling default-deny firewall rules.'
    },
    visualSteps: [
      { label: '1. Allow SSH First!', sublabel: 'ufw limit 22/tcp (or VPN IP only)', accent: 'rose' },
      { label: '2. Allow App Ports', sublabel: '80, 443/tcp (keep DB 5432 closed!)', accent: 'cyan' },
      { label: '3. Enable Default Deny', sublabel: 'ufw default deny incoming && enable', accent: 'amber' },
      { label: 'nftables Engine', sublabel: 'Modern kernel backend (replaces iptables)', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔐', title: 'Open the Cat Door First', desc: 'Don’t lock all doors from the outside while you’re still standing inside without a key!' },
      { icon: '⏱️', title: 'at-Job Rollback Safety', desc: 'When editing raw `nftables` remotely, schedule `echo "nft flush ruleset" | at now + 3 minutes` first — cancel it once SSH works!' },
      { icon: '🐳', title: 'Remember Docker’s Trap!', desc: 'Docker `-p 5432:5432` bypasses UFW unless you bind `-p 127.0.0.1:5432:5432`!' },
      { icon: '⚡', title: 'nftables > iptables', desc: 'Atomic rule reloads, unified IPv4+IPv6 tables, and faster hash-set lookups.' }
    ],
    teachingTakeaway: 'Always allow SSH (`ufw limit 22/tcp` or Bastion IP) BEFORE enabling a firewall, and use `nftables` / `ufw` to close every port except public ingress.'
  },

  'curl-tcpdump-mtr-diagnostics': {
    title: 'Packet X-Ray: `curl -w`, `mtr` Path Loss & `tcpdump` Captures 📡',
    emoji: '📡',
    tagline: 'Pinpointing whether a 3-second API lag is DNS, TCP handshake, TLS negotiation, or slow backend code.',
    storyScenario: 'A partner complains "your API takes 3 seconds!" Is it slow DNS? Packet loss on a transatlantic router? TLS handshake lag? Or slow SQL? `curl -v` + timing format (`time_namelookup`, `time_connect`, `time_appconnect`, `time_starttransfer`) breaks down every millisecond! `mtr` combines `ping` + `traceroute` continuously to spot packet loss per hop, and `tcpdump` captures raw wire packets to prove who actually dropped the connection!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ BLAMING THE BACKEND FOR A 2-SECOND DNS TIMEOUT:
time curl https://api.edxpro.in/health  # Says "2.1s" — zero breakdown!`,
      description: 'Total wall-clock time hides whether latency occurred in DNS, TCP SYN, TLS handshake, or server processing (TTFB).'
    },
    theSolution: {
      codeSnippet: `# ✅ PHASE-BY-PHASE CURL TIMING + PACKET CAPTURE:
curl -o /dev/null -s -w \\
  "dns:%{time_namelookup} tcp:%{time_connect} tls:%{time_appconnect} ttfb:%{time_starttransfer} total:%{time_total}\\n" \\
  https://api.edxpro.in/health

# Capture port 443 packets cleanly for Wireshark analysis:
sudo tcpdump -i eth0 -nn -s0 -w capture.pcap port 443`,
      description: 'Measure DNS/TCP/TLS/TTFB splits with `curl -w`, inspect hop loss with `mtr -rw`, and capture raw frames with `tcpdump -nn`.'
    },
    visualSteps: [
      { label: 'curl -w Breakdown', sublabel: 'DNS -> TCP -> TLS -> TTFB timings', accent: 'cyan' },
      { label: 'mtr -rwzbc 50 host', sublabel: 'Live hop-by-hop latency & loss %', accent: 'purple' },
      { label: 'tcpdump -nn -i eth0', sublabel: 'Proves SYN/ACK/RST on the wire', accent: 'amber' },
      { label: 'Root Cause Proven', sublabel: 'Network vs TLS vs Backend settled!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '⏱️', title: 'Stopwatch Splits', desc: '`curl -w` tells you: DNS took 1.9s, TCP took 20ms, Backend took 15ms -> fix DNS!' },
      { icon: '🛣️', title: 'mtr Hop Loss Rule', desc: 'Loss at Hop 4 ONLY (0% at Hop 5–10) = normal ICMP deprioritization; loss starting at Hop 4 and continuing to final hop = real link loss!' },
      { icon: '🦈', title: 'tcpdump -> Wireshark', desc: 'Capture `.pcap` headless on Linux with `tcpdump -w`, then inspect visually in Wireshark on your laptop.' },
      { icon: '⚡', title: '-nn Flag', desc: 'Always pass `-nn` to `tcpdump` so it doesn’t waste time reverse-DNS-resolving every IP!' }
    ],
    teachingTakeaway: 'Use `curl -w` to isolate DNS/TCP/TLS/TTFB latency, `mtr` for multi-hop loss, and `tcpdump -nn` for definitive wire-level proof.'
  },

  'nginx-reverse-proxy-tls': {
    title: 'Nginx / Caddy Reverse Proxying, TLS & Proxy Socket Limits 🔒',
    emoji: '🔒',
    tagline: 'Terminating TLS cleanly, forwarding `X-Forwarded-For` / `Host`, and fixing `502 Bad Gateway` on SSE/WebSockets.',
    storyScenario: 'Putting Node or Python directly on port 443 as root is asking for trouble. Put **Nginx** or **Caddy** in front as a Reverse Proxy: it terminates TLS 1.3 (auto-renewed via Let’s Encrypt `certbot` or Caddy’s built-in ACME), serves static assets fast, buffers slow mobile clients, and proxies to `127.0.0.1:3000`. Just watch two classic traps: forgetting `proxy_set_header Host $host` + `X-Forwarded-For`, and forgetting `proxy_http_version 1.1` + `Upgrade` for WebSockets or `proxy_buffering off` for SSE AI streams!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ MISSING HEADERS & BROKEN WEBSOCKET / SSE PROXYING:
location / {
  proxy_pass http://127.0.0.1:3000; # Uses HTTP/1.0! Breaks WebSockets & Keep-Alive!
  # App sees req.ip = 127.0.0.1 for EVERY user!
}`,
      description: 'Default Nginx `proxy_pass` uses HTTP/1.0, hides real client IPs, drops WebSocket Upgrade headers, and buffers SSE streams.'
    },
    theSolution: {
      codeSnippet: `# ✅ PRODUCTION NGINX REVERSE PROXY BLOCK:
location / {
  proxy_pass http://127.0.0.1:3000;
  proxy_http_version 1.1;
  proxy_set_header Host $host;
  proxy_set_header X-Real-IP $remote_addr;
  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  proxy_set_header X-Forwarded-Proto $scheme;
  proxy_set_header Upgrade $http_upgrade;
  proxy_set_header Connection "upgrade";
}`,
      description: 'Enable HTTP/1.1 upstream keepalive/WebSockets, forward client IP/Proto headers, and verify live TLS chains with `openssl s_client`.'
    },
    visualSteps: [
      { label: 'TLS 1.3 Termination', sublabel: 'Caddy / Nginx + Let’s Encrypt ACME', accent: 'cyan' },
      { label: 'HTTP/1.1 Upstream', sublabel: 'Enables Keep-Alive & WebSockets', accent: 'purple' },
      { label: 'Forwarded Headers', sublabel: 'Host, X-Forwarded-For, Proto preserved', accent: 'amber' },
      { label: 'openssl s_client Test', sublabel: 'Verifies full cert chain & expiry', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛎️', title: 'Hotel Concierge (Reverse Proxy)', desc: 'Handles security badges (TLS), translates languages, and forwards clean requests to internal kitchens.' },
      { icon: '🤖', title: 'SSE AI Stream Fix', desc: 'Set `proxy_buffering off;` on `/ai/stream` routes so Nginx flushes LLM tokens instantly!' },
      { icon: '🔍', title: '502 Bad Gateway', desc: 'Means Nginx is alive, but upstream `127.0.0.1:3000` is dead, crashed, or refused connection.' },
      { icon: '🔐', title: 'openssl s_client', desc: '`openssl s_client -connect api.edxpro.in:443 -servername api.edxpro.in` inspects certs from CLI.' }
    ],
    teachingTakeaway: 'Always terminate TLS at Nginx/Caddy, use `proxy_http_version 1.1` with `X-Forwarded-*` headers, and disable `proxy_buffering` on SSE streams.'
  },

  // ==================== CHAPTER 4: KERNEL TUNING (SYSCTL) & PERFORMANCE ====================
  'file-descriptors-ulimit': {
    title: 'The 1,024 Open-Files Wall (`EMFILE: Too Many Open Files`) 📁',
    emoji: '📁',
    tagline: 'Why a brand-new server crashes at 1,020 concurrent users even with 90% free RAM and CPU.',
    storyScenario: 'In Linux, **every open file AND every TCP socket** consumes one File Descriptor (`fd`). By default, many distros cap per-process file descriptors (`ulimit -n` soft limit) at **`1024`**! The instant your Node/Go/Nginx server hits ~1,000 concurrent connections + open log/DB files, Linux slams the door with `EMFILE: too many open files`! Raise `LimitNOFILE=65536` in `systemd` (or `/etc/security/limits.conf`) AND `fs.file-max` via `sysctl`!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ DEFAULT 1024 FILE DESCRIPTOR LIMIT UNDER LOAD:
ulimit -n   # Prints: 1024!
# At 1,020 concurrent WebSocket/HTTP sockets:
# Error: EMFILE: too many open files, accept()`,
      description: 'Low default `nofile` limits cap total simultaneous sockets + open files per process at 1,024 regardless of hardware.'
    },
    theSolution: {
      codeSnippet: `# ✅ RAISE SYSTEM-WIDE & SERVICE FILE DESCRIPTORS:
# 1. System-wide kernel cap (/etc/sysctl.d/99-tuning.conf):
fs.file-max = 2097152

# 2. Per-service systemd unit (limits.conf is IGNORED by systemd!):
[Service]
LimitNOFILE=1048576
# Verify live on running PID: cat /proc/<PID>/limits | grep "Max open files"`,
      description: 'Raise `LimitNOFILE` directly inside `systemd` units (remember `/etc/security/limits.conf` does NOT apply to `systemd` services!) and verify via `/proc/<PID>/limits`.'
    },
    visualSteps: [
      { label: 'Every Socket = 1 FD', sublabel: 'Files, pipes, epoll & TCP all need FDs', accent: 'cyan' },
      { label: 'Check /proc/PID/limits', sublabel: 'Verifies live process soft/hard limit', accent: 'purple' },
      { label: 'systemd LimitNOFILE', sublabel: 'limits.conf only applies to PAM logins!', accent: 'amber' },
      { label: 'fs.file-max = 2M', sublabel: 'Unlocks 100k+ concurrent connections', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎟️', title: 'Coat-Check Hook Limit', desc: 'Your restaurant has 500 tables, yet only 1,024 coat hooks (`ulimit -n`) — every extra guest gets turned away (`EMFILE`)!' },
      { icon: '⚠️', title: 'The limits.conf Gotcha', desc: 'Editing `/etc/security/limits.conf` fixes SSH logins, NOT `systemd` services — always set `LimitNOFILE=` in the `.service` unit!' },
      { icon: '🔍', title: 'Count Live FDs', desc: '`ls /proc/<PID>/fd | wc -l` counts exact open descriptors of any running process.' },
      { icon: '🌐', title: 'Nginx worker_rlimit_nofile', desc: 'Set `worker_rlimit_nofile 65535;` in `nginx.conf` alongside `LimitNOFILE`.' }
    ],
    teachingTakeaway: 'Every TCP connection uses a file descriptor. Raise `LimitNOFILE` in `systemd` units (not just `limits.conf`), verify in `/proc/<PID>/limits`, and raise `fs.file-max` via `sysctl`.'
  },

  'tcp-sysctl-somaxconn-bbr': {
    title: 'High-Concurrency `sysctl`: `somaxconn`, Ephemeral Ports & BBR 🚀',
    emoji: '🚀',
    tagline: 'Tuning the Linux TCP stack for 50,000+ RPS without SYN queue drops or port exhaustion.',
    storyScenario: 'Out of the box, Linux tunes its TCP stack for general desktop/office use: small listen backlogs (`somaxconn` on older kernels was 128!), narrow outbound ephemeral port ranges (`32768–60999` = only ~28k ports!), and legacy CUBIC congestion control. Dropping a clean `/etc/sysctl.d/99-network.conf` widens `net.core.somaxconn`, expands `ip_local_port_range = 1024 65535`, enables `tcp_tw_reuse = 1`, and activates Google’s **`bbr`** congestion control for dramatically smoother throughput over lossy internet links!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ DEFAULT BACKLOG & PORT EXHAUSTION UNDER BURSTS:
# Listen backlog overflows -> clients see random connection timeouts!
# Proxy opening 30k upstream connections -> hits 28k ephemeral port ceiling!`,
      description: 'Small listen queues drop SYN bursts silently, and narrow ephemeral port ranges exhaust outbound connections on busy reverse proxies.'
    },
    theSolution: {
      codeSnippet: `# ✅ /etc/sysctl.d/99-network.conf (Apply with: sudo sysctl --system)
net.core.somaxconn = 65535
net.ipv4.tcp_max_syn_backlog = 65535
net.ipv4.ip_local_port_range = 1024 65535
net.ipv4.tcp_tw_reuse = 1
net.core.default_qdisc = fq
net.ipv4.tcp_congestion_control = bbr`,
      description: 'Tune listen backlogs (`somaxconn`), outbound ephemeral ports, safe `tcp_tw_reuse`, and BBR + `fq` packet pacing in `/etc/sysctl.d/`.'
    },
    visualSteps: [
      { label: 'somaxconn = 65535', sublabel: 'Prevents accept queue SYN drops', accent: 'cyan' },
      { label: 'ip_local_port_range', sublabel: 'Doubles outbound proxy ports (~64k)', accent: 'purple' },
      { label: 'tcp_tw_reuse = 1', sublabel: 'Safely reuses TIME_WAIT for outbound', accent: 'amber' },
      { label: 'BBR + fq Qdisc', sublabel: 'Higher throughput on real-world WANs', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚪', title: 'somaxconn = Lobby Waiting Room', desc: 'If 500 users arrive in 10ms, `somaxconn` holds them cleanly until `accept()` pulls them in.' },
      { icon: '🚗', title: 'BBR vs CUBIC', desc: 'CUBIC slams the brakes hard on a single lost packet; BBR models actual bottleneck bandwidth & RTT for smooth cruising.' },
      { icon: '📊', title: 'Verify Drops Live', desc: '`nstat -az TcpExtListenOverflows` checks if your listen queue is overflowing right now!' },
      { icon: '📁', title: 'sysctl --system', desc: 'Never edit `/etc/sysctl.conf` haphazardly; drop modular files in `/etc/sysctl.d/99-*.conf`.' }
    ],
    teachingTakeaway: 'Tune `somaxconn`, `ip_local_port_range`, `tcp_tw_reuse`, and `bbr` in `/etc/sysctl.d/` for high-concurrency servers and reverse proxies.'
  },

  'memory-oom-swappiness-overcommit': {
    title: 'Virtual Memory, `free -h` ("available" vs "free") & OOM Tuning 🧠',
    emoji: '🧠',
    tagline: 'Why Linux showing "95% RAM used" is usually healthy Page Cache — plus `vm.swappiness` & `oom_score_adj`.',
    storyScenario: 'A developer runs `free -h`, sees `free: 120Mi` out of `16Gi`, and screams "Memory Leak!" Relax: Linux smartly uses spare RAM as **Page Cache** (`buff/cache`) to speed up disk reads and drops it instantly when apps need memory! Always read the **`available`** column, NOT `free`. Meanwhile, tune `vm.swappiness = 1` (or `10`) for databases so Linux doesn’t prematurely swap active DB pages, and set `OOMScoreAdjust=-900` in `systemd` so the OOM killer snipes disposable workers instead of Postgres!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ MISREADING free -h & LETTING OOM KILLER SNIPE POSTGRES:
free -h   # "free: 100Mi" -> Team reboots healthy server!
# Or worse: real OOM happens and kernel kills postgres instead of a worker!`,
      description: 'Misreading `free` instead of `available` causes false alarms, while default OOM scores can kill critical databases during memory spikes.'
    },
    theSolution: {
      codeSnippet: `# ✅ READ "available", LOWER SWAPPINESS & PROTECT CRITICAL DAEMONS:
free -h   # Look at the 'available' column!

# /etc/sysctl.d/99-memory.conf:
vm.swappiness = 10

# Inside /etc/systemd/system/postgresql.service.d/oom.conf:
[Service]
OOMScoreAdjust=-900   # Protects DB from being first OOM victim!`,
      description: 'Monitor `MemAvailable`, keep moderate swap with low `vm.swappiness`, and protect critical stateful services via `OOMScoreAdjust`.'
    },
    visualSteps: [
      { label: 'free != available', sublabel: 'Page cache is reclaimable in <1ms', accent: 'cyan' },
      { label: 'vm.swappiness = 1–10', sublabel: 'Favors dropping file cache over swapping', accent: 'purple' },
      { label: 'Small Swap = Cushion', sublabel: 'Absorbs tiny spikes instead of hard OOM', accent: 'amber' },
      { label: 'OOMScoreAdjust=-900', sublabel: 'Shields primary DBs from OOM killer', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📚', title: 'Page Cache = Desk Books', desc: 'Linux keeps frequently read files open on the desk (`buff/cache`) and puts them away instantly if you need space.' },
      { icon: '🛡️', title: 'OOM Score (-1000 to +1000)', desc: 'Higher score dies first; give databases `-900` and batch scrapers `+500`.' },
      { icon: '🔍', title: 'Check OOM History', desc: '`dmesg -T | grep -i oom` or `journalctl -k | grep -i oom` reveals every kernel OOM kill.' },
      { icon: '⚖️', title: 'vm.overcommit_memory', desc: 'Redis recommends `vm.overcommit_memory = 1` so background `BGSAVE` `fork()` never fails artificially!' }
    ],
    teachingTakeaway: 'Judge memory pressure by `available` (not `free`) in `free -h`, tune `vm.swappiness` low for latency-sensitive apps, and protect critical services with `OOMScoreAdjust`.'
  },

  'dirty-pages-io-schedulers': {
    title: 'Page Cache, `vm.dirty_ratio` Write Stalls & NVMe I/O Schedulers 💿',
    emoji: '💿',
    tagline: 'Why servers freeze for 8 seconds during big file copies — and how `dirty_background_bytes` smooths disk flushes.',
    storyScenario: 'Ever copy a 10GB file on a 64GB RAM server and watch your entire API freeze for 8 seconds? Linux buffers disk writes in RAM ("Dirty Pages") up to `vm.dirty_ratio` (default 20% = 12.8GB!). When it hits 12.8GB, Linux panics and **blocks ALL app writes synchronously** while flushing 12.8GB to disk! Capping `vm.dirty_background_bytes` (e.g. `64MB`) and `vm.dirty_bytes` (`256MB`) flushes writes smoothly in tiny continuous trickles!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ 12GB DIRTY PAGE ACCUMULATION -> SUDDEN 8-SECOND WRITE FREEZE:
# Default vm.dirty_ratio = 20% on 64GB RAM = 12.8GB buffered before hard block!`,
      description: 'Percentage-based dirty ratios on high-RAM servers accumulate gigabytes of unflushed writes, causing periodic multi-second I/O stalls.'
    },
    theSolution: {
      codeSnippet: `# ✅ SMOOTH BYTE-BOUNDED DIRTY FLUSHING + NVMe SCHEDULER:
# /etc/sysctl.d/99-io.conf:
vm.dirty_background_bytes = 67108864   # Start background flush at 64MB
vm.dirty_bytes = 268435456             # Hard cap at 256MB (no multi-GB stall!)

# Check NVMe I/O scheduler (usually 'none' for ultra-fast NVMe):
cat /sys/block/nvme0n1/queue/scheduler`,
      description: 'Replace large percentage `dirty_ratio` defaults with bounded byte limits (`dirty_background_bytes`, `dirty_bytes`) and match I/O schedulers to NVMe vs HDD.'
    },
    visualSteps: [
      { label: 'App Writes to RAM', sublabel: 'Fast buffered write into Page Cache', accent: 'cyan' },
      { label: 'dirty_background_bytes', sublabel: 'pdflush/kworker writes gently at 64MB', accent: 'purple' },
      { label: 'Avoid Huge Ratio Spikes', sublabel: 'Byte caps prevent 10GB flush freezes', accent: 'amber' },
      { label: 'NVMe Scheduler: none', sublabel: 'Multi-queue hardware handles sorting', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🪣', title: 'Small Regular Buckets vs Dam Burst', desc: 'Pouring 64MB buckets continuously keeps traffic smooth; holding 12GB until the dam bursts floods everything.' },
      { icon: '⚡', title: 'NVMe `none` Scheduler', desc: 'Modern NVMe SSDs have 64,000 hardware queues, so `none` avoids redundant kernel sorting.' },
      { icon: '📊', title: 'iostat -xz 1', desc: 'Watch `%util` and `await` (ms) live to spot saturated storage.' },
      { icon: '🔋', title: 'fsync() Durability', desc: 'PostgreSQL/Redis call `fsync()` explicitly so committed data hits disk immediately regardless of dirty ratios.' }
    ],
    teachingTakeaway: 'On high-RAM Linux servers, set byte-bounded `vm.dirty_background_bytes` and `vm.dirty_bytes` to prevent multi-second I/O flush stalls.'
  },

  'ebpf-perf-observability': {
    title: 'Modern Kernel Observability: `vmstat`, `iostat`, `perf` & eBPF 🔭',
    emoji: '🔭',
    tagline: 'Tracing disk latency, CPU flamegraphs & every `execve` in production at <1% overhead with eBPF.',
    storyScenario: 'Remember how `strace` pauses your process on every syscall? In production at 50k RPS, `strace` can slow an app by 20x! Modern Linux uses **eBPF** (Extended Berkeley Packet Filter): tiny sandboxed programs verified by the kernel that attach to tracepoints (`execsnoop`, `biolatency`, `tcpconnect`) with **under 1% overhead**! Pair eBPF tools (`bpftrace`, `bcc-tools`) with `vmstat 1`, `iostat -xz 1`, and `perf record` for full-stack X-ray vision.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ RUNNING strace ON A 20,000-RPS PRODUCTION GATEWAY:
sudo strace -f -p $(pidof envoy)
# Pauses process twice per syscall -> p99 latency spikes 15x!`,
      description: '`ptrace`-based tools like `strace` impose massive overhead on high-throughput production processes.'
    },
    theSolution: {
      codeSnippet: `# ✅ ZERO-RISK PRODUCTION OBSERVABILITY (USE METHOD + eBPF):
vmstat 1              # Context switches, run queue (r), blocked (b), wa%
iostat -xz 1          # Per-disk await latency & saturation
# eBPF / bpftrace one-liner: trace every new process spawned live!
sudo bpftrace -e 'tracepoint:syscalls:sys_enter_execve { printf("%s %s\\n", comm, str(args->filename)); }'`,
      description: 'Follow Brendan Gregg’s USE Method (Utilization, Saturation, Errors) with `vmstat`/`iostat`/`mpstat`, `perf` CPU flamegraphs, and safe eBPF tracepoints.'
    },
    visualSteps: [
      { label: 'USE Method Triage', sublabel: 'Utilization, Saturation, Errors (CPU/RAM/IO)', accent: 'cyan' },
      { label: 'vmstat 1 & iostat -xz 1', sublabel: '60-second Linux health checklist', accent: 'purple' },
      { label: 'perf CPU Flamegraphs', sublabel: 'Pinpoints exact hot kernel/user functions', accent: 'amber' },
      { label: 'eBPF / bpftrace', sublabel: 'In-kernel verified tracing at <1% cost', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🩺', title: '60-Second Linux Checklist', desc: '`uptime` -> `dmesg -T` -> `vmstat 1` -> `mpstat -P ALL 1` -> `iostat -xz 1` -> `free -h` -> `ss -s`!' },
      { icon: '🔥', title: 'CPU Flamegraphs', desc: 'Wide bars in `perf` flamegraphs immediately expose which function burns 70% of CPU.' },
      { icon: '🐝', title: 'eBPF Safety Verifier', desc: 'The Linux kernel verifies eBPF bytecode cannot crash, infinite-loop, or corrupt memory before loading.' },
      { icon: '🕵️', title: 'execsnoop / opensnoop', desc: 'Catch short-lived scripts or rogue binaries that exit too fast for `ps` or `top` to see!' }
    ],
    teachingTakeaway: 'Use `vmstat`/`iostat`/`mpstat` for rapid 60-second triage, `perf` for CPU flamegraphs, and eBPF (`bpftrace`/`bcc`) instead of `strace` on busy production systems.'
  },

  // ==================== CHAPTER 5: SSH HARDENING, PKI & BASH ====================
  'ssh-hardening-ed25519': {
    title: 'SSH Hardening: Ed25519 Keys, `ssh_config` & `ProxyJump` Bastions 🔐',
    emoji: '🔐',
    tagline: 'Banning password logins & root SSH, switching to fast Ed25519 keys, and jumping cleanly through bastions.',
    storyScenario: 'The moment you boot a public Linux VM, bots from 40 countries start hammering port 22 with `root` password guesses! Harden `/etc/ssh/sshd_config` in 60 seconds: switch to modern **Ed25519** keys (`ssh-keygen -t ed25519`), set `PasswordAuthentication no` and `PermitRootLogin no`, test your config BEFORE restarting with `sshd -t`, and keep a second SSH tab open! On your laptop, `~/.ssh/config` + `ProxyJump` turns ugly multi-hop bastion commands into a crisp `ssh prod-db`.',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ DEFAULT SSH PASSWORD + ROOT LOGIN + RESTARTING WITHOUT sshd -t:
# PasswordAuthentication yes + PermitRootLogin yes -> brute-force target!
# Editing sshd_config with a typo and restarting -> locked out!`,
      description: 'Allowing password authentication and direct root SSH invites constant brute-force attacks; restarting `sshd` without `sshd -t` risks lockout.'
    },
    theSolution: {
      codeSnippet: `# ✅ /etc/ssh/sshd_config.d/99-hardening.conf:
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
AllowUsers deploy ops
# ALWAYS validate before reload: sudo sshd -t && sudo systemctl reload ssh

# Laptop ~/.ssh/config (ProxyJump Bastion):
# Host prod-db
#   HostName 10.0.2.15
#   User deploy
#   ProxyJump bastion.edxpro.in`,
      description: 'Generate Ed25519 keys, disable password & root SSH logins, validate with `sshd -t` while keeping an active backup session, and use `ProxyJump` for private subnets.'
    },
    visualSteps: [
      { label: 'ssh-keygen -t ed25519', sublabel: 'Fast, compact modern elliptic-curve key', accent: 'cyan' },
      { label: 'Disable Passwords & Root', sublabel: 'PubkeyAuthentication yes only', accent: 'purple' },
      { label: 'sudo sshd -t + Backup Tab', sublabel: 'Never lock yourself out on reload!', accent: 'rose' },
      { label: 'ProxyJump Bastion', sublabel: 'Never copy private keys onto bastion!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🗝️', title: 'Ed25519 vs RSA 4096', desc: 'Ed25519 keys are tiny (~68 chars), faster to verify, and cryptographically stronger than legacy 2048-bit RSA.' },
      { icon: '🦘', title: 'ProxyJump (-J) > Agent Forwarding', desc: '`ProxyJump` tunnels encrypted end-to-end through the bastion without exposing your SSH agent socket to other root users on the bastion!' },
      { icon: '🧪', title: 'Keep Backup SSH Tab Open!', desc: 'When reloading `sshd`, keep your current session open and test logging in from a *second* terminal first.' },
      { icon: '🔒', title: 'authorized_keys Perms', desc: '`~/.ssh` must be `700` and `authorized_keys` `600`, or `sshd` ignores them!' }
    ],
    teachingTakeaway: 'Use Ed25519 keys, disable `PasswordAuthentication` and `PermitRootLogin`, always run `sshd -t` before reloading, and use `ProxyJump` instead of copying keys onto bastions.'
  },

  'fail2ban-knockd-auditd': {
    title: 'Brute-Force & Intrusion Defense: `fail2ban`, `auditd` & Auto-Patching 🛡️',
    emoji: '🛡️',
    tagline: 'Automatically banning noisy scanners, auditing sensitive `/etc/passwd` edits & unattended security updates.',
    storyScenario: 'Even with passwords disabled, bots spamming port 22 pollute your logs and waste CPU. **`fail2ban`** watches `journalctl`/`auth.log` and automatically drops any IP with 5 failed attempts into an `nftables`/`ufw` ban jail! Pair it with **`unattended-upgrades`** (automated kernel/OpenSSL security patches) and **`auditd`** (`auditctl`) to record exactly which user or process touched `/etc/sudoers` or `/etc/shadow`!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ UNPATCHED KERNEL + ZERO INTRUSION AUDIT TRAIL:
# Server runs 400 days with unpatched OpenSSL CVEs & zero audit logs!`,
      description: 'Leaving servers unpatched and unmonitored delays breach detection and exposes known CVEs.'
    },
    theSolution: {
      codeSnippet: `# ✅ FAIL2BAN JAIL + AUDITD WATCH RULE:
# /etc/fail2ban/jail.local:
[sshd]
enabled = true
backend = systemd
maxretry = 5
bantime = 1h

# Audit any write/attribute change to sudoers:
sudo auditctl -w /etc/sudoers -p wa -k sudoers_changes`,
      description: 'Deploy `fail2ban` with `systemd` backend, enable `unattended-upgrades` for security patches, and watch critical files with `auditd`.'
    },
    visualSteps: [
      { label: 'fail2ban + systemd', sublabel: 'Bans repeat scanners automatically', accent: 'cyan' },
      { label: 'unattended-upgrades', sublabel: 'Auto-applies CVE security patches', accent: 'purple' },
      { label: 'auditd File Watches', sublabel: 'Tracks who modified /etc/sudoers', accent: 'amber' },
      { label: 'Zero Noise & Audited', sublabel: 'Clean logs & rapid incident forensics', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚫', title: 'fail2ban Bouncer', desc: 'Five wrong knocks at the door? IP gets banned in `nftables` for 1 hour automatically.' },
      { icon: '🩹', title: 'unattended-upgrades', desc: 'Automatically installs critical security updates (while holding back risky major version jumps).' },
      { icon: '📹', title: 'auditd Security Camera', desc: 'Records the exact UID, PID, and binary that modified `/etc/passwd` or `/etc/ssh/sshd_config`.' },
      { icon: '🔍', title: 'fail2ban-client status sshd', desc: 'Shows currently banned attacker IPs in one command.' }
    ],
    teachingTakeaway: 'Combine `fail2ban`, `unattended-upgrades`, and `auditd` watches on critical `/etc` files to harden Linux servers against automated attacks and provide forensic trails.'
  },

  'tls-pki-openssl-ca': {
    title: 'Practical PKI: Keys, CSRs, X.509 SANs & `openssl` Verification 📜',
    emoji: '📜',
    tagline: 'Why browsers reject certs that only set Common Name (`CN`) without Subject Alternative Names (`SAN`), plus `openssl` triage.',
    storyScenario: 'Ever generate an internal TLS certificate with `CN=api.internal`, load it in Chrome/Go/Node, and get `ERR_CERT_COMMON_NAME_INVALID`? Modern TLS clients completely ignore `CN` and check **`subjectAltName` (SAN)** (`DNS:api.internal,IP:10.0.1.5`)! Master the 4-command OpenSSL toolkit: inspecting live endpoints (`openssl s_client`), checking local `.crt` expiry & SANs (`openssl x509 -noout -text`), verifying key-matches-cert modulus, and signing SAN certs cleanly!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ LEGACY CSR WITHOUT SAN EXTENSION:
openssl req -new -key server.key -subj "/CN=api.internal" -out server.csr
# Rejected by Chrome, Go 1.15+, and Node.js because SAN extension is missing!`,
      description: 'Certificates lacking Subject Alternative Names (`subjectAltName`) fail verification in all modern browsers and language runtimes.'
    },
    theSolution: {
      codeSnippet: `# ✅ MODERN OPENSSL SAN CERT + LIVE VERIFICATION COMMANDS:
openssl req -x509 -newkey rsa:2048 -nodes -days 365 \\
  -keyout server.key -out server.crt \\
  -subj "/CN=api.internal" \\
  -addext "subjectAltName=DNS:api.internal,DNS:localhost,IP:127.0.0.1"

# Inspect SANs & expiry on any cert file:
openssl x509 -in server.crt -noout -dates -ext subjectAltName`,
      description: 'Always include `subjectAltName` (`DNS:` / `IP:`) in CSRs and self-signed certs, and verify live chains and expiry dates with `openssl x509` and `openssl s_client`.'
    },
    visualSteps: [
      { label: 'Private Key (600)', sublabel: 'Stays secret on server (never share!)', accent: 'rose' },
      { label: 'CSR + SAN Extension', sublabel: 'subjectAltName=DNS:...,IP:...', accent: 'cyan' },
      { label: 'CA Signs X.509 Cert', sublabel: 'Public cert + intermediate chain', accent: 'purple' },
      { label: 'openssl x509 / s_client', sublabel: 'Verify dates, SANs & full chain', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🪪', title: 'SAN = Valid Addresses List', desc: 'Modern TLS only trusts hostnames/IPs listed in `subjectAltName`, not legacy `CN`.' },
      { icon: '🔍', title: 'Check Remote Expiry', desc: '`echo | openssl s_client -connect edxpro.in:443 -servername edxpro.in 2>/dev/null | openssl x509 -noout -dates`.' },
      { icon: '🧩', title: 'Missing Intermediate Cert', desc: 'Works in Chrome (cached) yet fails in `curl`/Node? You forgot `fullchain.pem` (intermediate CA)!' },
      { icon: '🤖', title: 'ACME / Certbot', desc: 'Automate public TLS certs with Let’s Encrypt so certs renew every 60 days automatically.' }
    ],
    teachingTakeaway: 'Always include `subjectAltName` (`DNS:`/`IP:`) in TLS certs, serve `fullchain.pem`, and use `openssl x509` + `openssl s_client` to verify chains and expiry.'
  },

  'bash-strict-mode-traps': {
    title: 'Bulletproof Bash: `set -euo pipefail`, Quoting & `trap` Cleanup 💣',
    emoji: '💣',
    tagline: 'How one unquoted `$DIR` variable in `rm -rf $DIR/*` wiped an entire filesystem — and how Strict Mode stops it.',
    storyScenario: 'By default, Bash is terrifyingly permissive: if a command fails, Bash keeps going! If `$TARGET_DIR` is empty/typoed, `rm -rf $TARGET_DIR/*` silently expands to `rm -rf /*`! Putting **`set -euo pipefail`** at the top of every script fixes all three: `-e` aborts on any non-zero error, `-u` aborts on undefined variables, and `-o pipefail` catches failures hidden inside pipes! Add **`trap cleanup EXIT`** and double-quote **`"$var"`** everywhere, and lint with **`shellcheck`**!',
    theProblemWithoutIt: {
      codeSnippet: `#!/bin/bash
# ❌ TERRIFYING UNSAFE BASH SCRIPT:
cd $BUILD_DIR   # Typo/unset -> silently fails, stays in / !
rm -rf $TMP_DIR/* # Unset $TMP_DIR -> expands to rm -rf /* !!
cat missing.txt | grep "ok" # Exit code is 0 because grep ran!`,
      description: 'Default Bash ignores command errors, expands unset variables to empty strings, masks pipe failures, and breaks on spaces without quotes.'
    },
    theSolution: {
      codeSnippet: `#!/usr/bin/env bash
set -euo pipefail

TMP_DIR="$(mktemp -d)"
cleanup() { rm -rf -- "$TMP_DIR"; }
trap cleanup EXIT

# Always double-quote variables & check with shellcheck!
cp -- "$1" "$TMP_DIR/input.dat"`,
      description: 'Start scripts with `set -euo pipefail`, quote every `"$var"`, create safe temp dirs with `mktemp -d` + `trap cleanup EXIT`, and lint with `shellcheck`.'
    },
    visualSteps: [
      { label: 'set -e (errexit)', sublabel: 'Aborts immediately on failing command', accent: 'rose' },
      { label: 'set -u (nounset)', sublabel: 'Fails loudly on typos / unset $VAR', accent: 'amber' },
      { label: 'set -o pipefail', sublabel: 'Catches errors inside `a | b | c` pipes', accent: 'purple' },
      { label: 'Quote "$var" + trap', sublabel: 'Safe spaces & guaranteed EXIT cleanup', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛑', title: 'Emergency Dead-Man Switch', desc: '`set -euo pipefail` stops a deploy script the instant `npm build` fails instead of deploying broken code.' },
      { icon: '🧹', title: 'trap cleanup EXIT', desc: 'Runs even if the script crashes or receives `Ctrl+C`, removing temp files & lockfiles cleanly.' },
      { icon: '💬', title: 'Always Quote "$var"', desc: 'Handles filenames with spaces (`"my report.pdf"`) without splitting into two arguments.' },
      { icon: '🔍', title: 'shellcheck', desc: 'Run `shellcheck deploy.sh` in CI — it catches 99% of Bash footguns before production.' }
    ],
    teachingTakeaway: 'Every production Bash script should begin with `set -euo pipefail`, quote every `"$variable"`, clean up via `trap ... EXIT`, and pass `shellcheck`.'
  },

  'sed-awk-jq-text-pipelines': {
    title: 'Production CLI Pipelines: `rg`, `awk`, `sed`, `jq` & `xargs -P` ⚡',
    emoji: '⚡',
    tagline: 'Slicing gigabytes of JSON logs, summing columns in 1 line of `awk`, and running parallel jobs with `xargs -P`.',
    storyScenario: 'Instead of writing a 40-line Python script every time you need to analyze a 2GB access log or slice API JSON responses, master Linux’s power quartet: **`rg` (ripgrep)** for blazing regex search, **`awk`** for column math (`awk \'{sum += $9} END {print sum}\'`), **`jq`** for surgical JSON querying, and **`xargs -0 -P 8`** to run tasks across 8 CPU cores in parallel safely (even on filenames with spaces)!',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ PARSING JSON WITH GREP/AWK OR BREAKING ON SPACES IN XARGS:
cat api.json | grep -o '"status":[^,]*'   # Fragile regex on nested JSON!
find . -name "*.png" | xargs optipng     # Crashes on "my image.png" & runs 1 core!`,
      description: 'Parsing JSON with regex breaks on nesting/escaping, and plain `xargs` chokes on spaces and runs single-threaded.'
    },
    theSolution: {
      codeSnippet: `# ✅ SURGICAL jq + awk SUM + PARALLEL NULL-SAFE xargs:
# 1. Parse JSON cleanly with jq:
jq -r '.items[] | select(.status == "failed") | "\\(.id)\\t\\(.error)"' jobs.json

# 2. Count HTTP status codes from Nginx log in 1 awk pass:
awk '{counts[$9]++} END {for (c in counts) print counts[c], c}' access.log | sort -nr

# 3. Null-safe 8-core parallel processing:
find . -name "*.png" -print0 | xargs -0 -P 8 -n 1 optipng`,
      description: 'Use `jq` for JSON, `awk` for columnar aggregation, `sed` for stream substitutions, and `find -print0 | xargs -0 -P N` for safe multi-core execution.'
    },
    visualSteps: [
      { label: 'jq for JSON', sublabel: 'Filter, map & format JSON safely', accent: 'cyan' },
      { label: 'awk for Columns', sublabel: 'Field splitting & associative sums', accent: 'purple' },
      { label: 'sed -E Stream Edit', sublabel: 'Regex search & replace cleanly', accent: 'amber' },
      { label: '-print0 | xargs -0 -P', sublabel: 'Space-safe parallel execution across cores', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧬', title: 'jq = SQL for JSON', desc: '`curl ... | jq ".data[] | {id, name}"` replaces ad-hoc scripts in seconds.' },
      { icon: '🧮', title: 'awk Associative Arrays', desc: 'Aggregates millions of log lines into status-code or top-IP counts in one fast C pass.' },
      { icon: '⚡', title: 'xargs -P 8', desc: 'Turns a 10-minute sequential loop into a 90-second 8-core parallel run.' },
      { icon: '🛡️', title: '-print0 + -0', desc: 'Separates filenames with NUL bytes instead of spaces/newlines — 100% immune to weird filenames.' }
    ],
    teachingTakeaway: 'Use `jq` for JSON, `awk` for columnar math/aggregations, `sed` for stream edits, and `find -print0 | xargs -0 -P <cores>` for fast, filename-safe parallelism.'
  }
};

export function getStoryForTopic(topicId: string, title: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }

  return {
    title: `${title} 🐧`,
    emoji: '🐧',
    tagline: `Mastering Linux systems engineering, kernel tuning, and CLI automation for ${title}.`,
    storyScenario: analogy || `Imagine operating high-traffic Linux production servers at scale. ${title} is the core systems skill that keeps services fast, secure, and observable.`,
    theProblemWithoutIt: {
      codeSnippet: `# ❌ ANTI-PATTERN WITHOUT ${title.toUpperCase()}:
chmod 777 /app && kill -9 $PID`,
      description: `Without ${title}, Linux servers suffer from file-descriptor exhaustion, silent script failures, lockouts, or unguarded security holes.`
    },
    theSolution: {
      codeSnippet: `# ✅ PRODUCTION LINUX PATTERN FOR ${title.toUpperCase()}:
# Least-privilege permissions, systemd units, sysctl tuning & strict bash`,
      description: `Applying ${title} gives predictable kernel performance, clean observability, and hardened server posture.`
    },
    visualSteps: [
      { label: 'Observe First', sublabel: 'ss, journalctl, df, lsof, vmstat', accent: 'cyan' },
      { label: 'Kernel Boundaries', sublabel: 'Permissions, cgroups, sysctl & FDs', accent: 'purple' },
      { label: 'Automate Safely', sublabel: 'systemd units & set -euo pipefail', accent: 'amber' },
      { label: 'Harden Perimeter', sublabel: 'Ed25519 SSH, ufw & fail2ban', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🐧', title: 'Everything Is a File', desc: 'Files, sockets, and `/proc` share uniform stream semantics.' },
      { icon: '⚙️', title: 'systemd Supervisor', desc: 'Restarts, logs, and sandboxes services reliably.' },
      { icon: '🔭', title: 'eBPF & ss', desc: 'Sub-1% overhead production diagnostics.' },
      { icon: '🔐', title: 'Defense in Depth', desc: 'Least privilege across SSH, sudo, and firewalls.' }
    ],
    teachingTakeaway: `Master ${title} to run fast, observable, and rock-solid Linux production servers.`
  };
}
