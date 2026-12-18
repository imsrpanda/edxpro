import { Chapter, Topic } from '../types';

export const chapters: Chapter[] = [
  {
    id: 'ch-fs-perms',
    number: 1,
    title: 'Linux Filesystem, Inodes & Permission Architecture',
    subtitle: 'Everything is a file — even your broken dreams',
    description:
      'Master the Filesystem Hierarchy Standard, inode mechanics, open-but-deleted file traps, chmod/umask octal math, sudoers, ACLs, and LVM storage.',
    level: 'Beginner',
    iconName: 'FolderLock',
    color: '#f59e0b',
    gradient: 'from-amber-500 to-orange-600',
    topics: [
      {
        id: 'essential-cli-fhs',
        title: 'Filesystem Hierarchy (FHS), Essential File Ops & I/O Redirection',
        subtitle: 'Where configs live, cp/mv/rm/find basics, and standard streams (|, >, 2>&1)',
        chapterId: 'ch-fs-perms',
        level: 'Beginner',
        estimatedMinutes: 14,
        summary:
          'Linux organizes every binary, socket, kernel metric, and log file under a single inverted tree rooted at /, and treats every input/output as a stream: stdin (0), stdout (1), and stderr (2). Mastering FHS, cp/mv/rm/find, and pipes (|) + redirection (>, 2>&1) lets you compose tools effortlessly.',
        realWorldScenarioTitle: 'The 3 AM Mystery Log Hunt',
        realWorldScenarioDescription:
          'Production API starts returning 502s. You SSH in and grep around /home for 10 minutes before remembering Nginx configs live in /etc/nginx, logs live in /var/log/nginx, and PID sockets live in /run — and when you redirect `cmd > out.log` without `2>&1`, all the error messages vanish!',
        mentalModelAnalogy:
          'Think of FHS as a hospital: /etc is the rulebook cabinet, /var/log is the patient chart archive, /proc is the live heart-rate monitor, and /tmp is the waiting room trash can. Meanwhile, pipes (`|`) are conveyor belts connecting `stdout` (1) of one tool into `stdin` (0) of the next, while `stderr` (2) is the separate emergency megaphone.',
        underTheHoodNotes: [
          '/proc and /sys are virtual filesystems (procfs/sysfs) generated in RAM by the kernel — reading /proc/cpuinfo asks the kernel directly.',
          '/run (tmpfs in RAM) replaced legacy /var/run for runtime PID files and Unix domain sockets; never store persistent data in /tmp or /dev/shm.',
          'Core file ops: `cp -a` preserves permissions/timestamps, `mv` atomically renames within the same filesystem, `rm -rf` unlinks recursively (double-check paths!), and `find` searches by name, size, or mtime.',
          'Standard streams: `>` overwrites stdout, `>>` appends, `2>` redirects stderr, `2>&1` merges stderr into stdout, and `|` pipes stdout of one command into stdin of the next without temp files.'
        ],
        keyTakeaways: [
          '/etc = host-specific config, /var = variable runtime state & logs, /opt = third-party self-contained bundles.',
          'Use `2>&1` when logging (`./app > app.log 2>&1`) or piping errors (`cmd 2>&1 | grep -i error`).',
          'Use `cp -a`, `mv`, `rm -i`, and `find /var/log -type f -mmin -30` for safe file operations.'
        ],
        codeSample: {
          title: 'FHS, File Ops & I/O Stream Redirection',
          description: 'Navigate FHS, copy/find safely, and redirect stdout/stderr streams cleanly.',
          language: 'bash',
          code: `# Check where binaries live & inspect virtual procfs
which nginx && readlink -f $(which nginx)
cat /proc/loadavg

# Safe recursive copy preserving attributes (-a) & finding recent logs
cp -a /etc/nginx /tmp/nginx-backup
find /var/log -type f -mmin -30 -ls

# Capture BOTH stdout (1) and stderr (2) into a file, or pipe them
./deploy.sh > deploy.log 2>&1
nginx -t 2>&1 | grep -i "emerg"`
        },
        quiz: [
          {
            id: 'q-fhs-1',
            question: 'Which directory holds virtual, kernel-generated process and hardware info in RAM rather than on disk?',
            options: ['/etc', '/var/spool', '/proc', '/opt'],
            correctIndex: 2,
            explanation: '/proc (procfs) is a virtual filesystem exposed by the kernel in memory; files there have 0 bytes on disk.'
          },
          {
            id: 'q-fhs-2',
            question: 'Where should a systemd service place its runtime Unix socket or PID file on modern Linux?',
            options: ['/etc/pids', '/run', '/usr/sbin', '/boot'],
            correctIndex: 1,
            explanation: '/run is a tmpfs mounted early at boot specifically for runtime state like sockets and PID files.'
          }
        ],
        badgeReward: 'FHS Navigator',
        playgroundType: 'permissions'
      },
      {
        id: 'inodes-links-deleted-open',
        title: 'Inodes, Hard Links, Symlinks & Deleted-Open Files',
        subtitle: 'Why df says 100% full when du says 40% used',
        chapterId: 'ch-fs-perms',
        level: 'Beginner',
        estimatedMinutes: 14,
        summary:
          'Filenames do not hold data — inodes do. Deleting a giant log file with rm only removes its directory entry; if a process still holds an open file descriptor, the disk blocks stay trapped until the process closes or restarts.',
        realWorldScenarioTitle: 'The Ghost 80GB Log File',
        realWorldScenarioDescription:
          'An engineer runs `rm /var/log/app.log` to free 80GB on a panicked server, yet `df -h` still reads 100% full. Java is still writing to the unlinked inode in silence.',
        mentalModelAnalogy:
          'An inode is the actual apartment; filenames (hard links) are mailboxes pointing to it. Removing the mailbox does not evict the tenant still sitting inside the apartment.',
        underTheHoodNotes: [
          'Every inode stores metadata (UID, GID, mode, timestamps, block pointers) and a link count — NOT the filename.',
          'Hard links share the exact same inode number (cannot cross filesystems); symlinks are tiny special files storing a path string.',
          'An inode is freed only when BOTH link_count == 0 AND open_fd_count == 0.',
          'To reclaim space safely without restarting a daemon, truncate the file (`: > /var/log/app.log` or `truncate -s 0`) instead of `rm`.'
        ],
        keyTakeaways: [
          'Use `df -i` to check inode exhaustion (millions of tiny cache files can fill a disk with GBs free).',
          'Run `lsof +L1` to catch unlinked-but-open ghost files.',
          'Truncate active logs (`truncate -s 0 file.log`) or use `logrotate` with `copytruncate` / `postrotate` SIGHUP.'
        ],
        codeSample: {
          title: 'Catching & Truncating Ghost Open Files',
          description: 'Inspect inodes, link counts, and rescue a full disk held hostage by deleted open files.',
          language: 'bash',
          code: `# Compare inode numbers of hard link vs symlink
stat -c "%i %h %n" app.log hardlink.log symlink.log

# Check inode usage (100% IUse% = no new files even with free GBs)
df -ih

# Find deleted files still held open by processes
lsof +L1 | grep deleted

# Safe way to zero an active log without breaking the file descriptor
truncate -s 0 /var/log/app.log`
        },
        quiz: [
          {
            id: 'q-inode-1',
            question: 'df -h reports /var is 100% full, but du -sh /var/* only accounts for 20% of the disk. What is the prime suspect?',
            options: [
              'A corrupted ext4 superblock',
              'A large deleted file still held open by a running process',
              'Too many symlinks in /etc',
              'Swap space overflow'
            ],
            correctIndex: 1,
            explanation: 'du traverses directory entries (so unlinked files vanish from du), while df counts allocated blocks including unlinked inodes held open by processes.'
          },
          {
            id: 'q-inode-2',
            question: 'Which command checks whether you have run out of inodes rather than disk bytes?',
            options: ['du -sh', 'ls -lh', 'df -i', 'free -m'],
            correctIndex: 2,
            explanation: 'df -i displays total, used, and available inodes per mounted filesystem.'
          }
        ],
        badgeReward: 'Inode Whisperer',
        playgroundType: 'permissions'
      },
      {
        id: 'permissions-chmod-umask',
        title: 'POSIX Permissions, Octal Math, SUID/SGID & Sticky Bit',
        subtitle: 'Why chmod 777 is a cry for help',
        chapterId: 'ch-fs-perms',
        level: 'Beginner',
        estimatedMinutes: 15,
        summary:
          'Every file carries 12 permission bits: 9 for user/group/other (r=4, w=2, x=1) and 3 special bits (SUID=4000, SGID=2000, Sticky=1000). On directories, x means traverse, not execute!',
        realWorldScenarioTitle: 'The 777 Quick-Fix Disaster',
        realWorldScenarioDescription:
          'A deploy script fails with Permission Denied, so someone runs `chmod -R 777 /var/www`. Next morning SSH refuses keys, cron complains, and every local user can overwrite production code.',
        mentalModelAnalogy:
          'On a directory, `r` lets you read the guestbook, `w` lets you erase/add names, and `x` is the key to actually walk through the door.',
        underTheHoodNotes: [
          'Without `x` on a directory, a user cannot `cd` into it or `stat` files inside, even if they have `r` on the files.',
          'umask subtracts bits from default creation modes (666 for files, 777 for dirs). Standard umask 022 yields 644 files and 755 dirs.',
          'Sticky bit (1777 on /tmp) lets everyone create files, but only the file owner (or root) can delete their own file.',
          'SGID on a directory (2775) forces newly created files inside to inherit the directory’s group instead of the creator’s primary group.'
        ],
        keyTakeaways: [
          'Never use 777 in production; use 750/640 or group ownership + SGID.',
          'SSH strictly rejects private keys readable by group/others (`chmod 600 ~/.ssh/id_ed25519`).',
          'Audit SUID binaries (`find / -perm -4000`) during security reviews.'
        ],
        codeSample: {
          title: 'Production Permission & umask Patterns',
          description: 'Set safe shared-team directory permissions with SGID and audit SUID binaries.',
          language: 'bash',
          code: `# Shared team directory: owner rwx, group rwx + inherit group (SGID), others none
chmod 2770 /srv/shared-app

# Strict SSH key permissions
chmod 700 ~/.ssh && chmod 600 ~/.ssh/id_ed25519

# Check current umask and what 027 produces (640 files, 750 dirs)
umask 027

# Audit all SUID binaries on the system
find / -perm -4000 -type f 2>/dev/null`
        },
        quiz: [
          {
            id: 'q-perm-1',
            question: 'What does the execute bit (x) control on a Linux directory?',
            options: [
              'Running every binary inside it automatically',
              'Traversing/cd-ing into the directory and accessing inodes inside',
              'Listing filenames with ls',
              'Deleting the directory'
            ],
            correctIndex: 1,
            explanation: 'On directories, x grants search/traverse permission. Without x, you cannot cd into the directory or access files inside even if you know their exact names.'
          },
          {
            id: 'q-perm-2',
            question: 'With umask 027, what permissions does a newly created regular file get (base 666)?',
            options: ['750', '640', '644', '600'],
            correctIndex: 1,
            explanation: '666 minus/masked by 027 clears group write (2) and all other bits (7), leaving 640 (rw-r-----).'
          }
        ],
        badgeReward: 'Octal Tactician',
        playgroundType: 'permissions'
      },
      {
        id: 'users-groups-sudo-acls',
        title: 'Users, Groups, Least-Privilege Sudo & POSIX ACLs',
        subtitle: 'Stop giving interns NOPASSWD: ALL',
        chapterId: 'ch-fs-perms',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'Linux identity is numeric (UID/GID), mapped via /etc/passwd, /etc/shadow, and /etc/group. When standard UGO bits are too coarse, POSIX ACLs (`setfacl`) grant per-user/per-group access without breaking ownership.',
        realWorldScenarioTitle: 'The Multi-Team Log Reader Problem',
        realWorldScenarioDescription:
          'Both the `www-data` web server and the `auditors` group need read access to `/var/log/payments`, without making it world-readable (`o+r`).',
        mentalModelAnalogy:
          'Standard UGO permissions are a 3-line guest list (Owner, Family, Strangers). POSIX ACLs are the VIP bouncer clipboard with specific names.',
        underTheHoodNotes: [
          'Always edit `/etc/sudoers` or `/etc/sudoers.d/*` with `visudo` — it validates syntax before saving so you do not lock yourself out.',
          'Adding a user to a supplementary group (`usermod -aG docker alice`) requires `-a` (append); omitting `-a` overwrites all existing groups!',
          'New group memberships take effect on next login (or immediately in current shell via `newgrp` / `su - $USER`).',
          'A `+` at the end of `ls -l` permissions (`-rw-r-----+`) signals an active POSIX ACL.'
        ],
        keyTakeaways: [
          'Never forget `-a` in `usermod -aG`!',
          'Scope sudo rules to exact commands (`/usr/bin/systemctl restart nginx`) instead of `ALL`.',
          'Use `setfacl -m g:auditors:rx` for fine-grained multi-group access.'
        ],
        codeSample: {
          title: 'Safe Group Management, Sudoers & ACLs',
          description: 'Append groups safely, scope sudoers drop-ins, and apply POSIX ACLs.',
          language: 'bash',
          code: `# Append user to supplementary group (ALWAYS use -aG)
sudo usermod -aG systemd-journal deploy

# Scoped sudoers drop-in (/etc/sudoers.d/deploy)
# deploy ALL=(root) NOPASSWD: /usr/bin/systemctl reload nginx

# Grant auditors read+traverse via POSIX ACL without changing group owner
setfacl -m g:auditors:rx /var/log/payments
getfacl /var/log/payments`
        },
        quiz: [
          {
            id: 'q-acl-1',
            question: 'What happens if you run `usermod -G docker alice` without the `-a` flag?',
            options: [
              'It fails with a syntax error',
              'Alice is removed from all her other supplementary groups (like sudo)',
              'Alice becomes UID 0',
              'Nothing changes until reboot'
            ],
            correctIndex: 1,
            explanation: 'Without -a (append), usermod -G replaces the user’s entire supplementary group list with only the specified group(s).'
          },
          {
            id: 'q-acl-2',
            question: 'Why should you always edit sudo configuration using `visudo`?',
            options: [
              'It encrypts /etc/sudoers',
              'It syntax-checks the file before saving so you do not break sudo',
              'It automatically restarts sshd',
              'It grants NOPASSWD temporarily'
            ],
            correctIndex: 1,
            explanation: 'A syntax error in /etc/sudoers disables sudo completely; visudo locks and validates syntax before committing.'
          }
        ],
        badgeReward: 'Least-Privilege Warden',
        playgroundType: 'permissions'
      },
      {
        id: 'disks-lvm-df-du',
        title: 'Block Devices, Mounts, fstab & LVM Live Resizing',
        subtitle: 'Expanding disks at runtime without a reboot',
        chapterId: 'ch-fs-perms',
        level: 'Intermediate',
        estimatedMinutes: 15,
        summary:
          'Physical disks (`/dev/nvme0n1`) are partitioned, wrapped in LVM Physical Volumes (PV), pooled into Volume Groups (VG), carved into Logical Volumes (LV), and formatted with ext4/XFS so you can grow filesystems online.',
        realWorldScenarioTitle: 'The Unbootable fstab Typo',
        realWorldScenarioDescription:
          'Someone adds a new EBS volume to `/etc/fstab` by `/dev/xvdf` instead of UUID, misses `nofail`, and on the next reboot the server drops into emergency mode.',
        mentalModelAnalogy:
          'LVM is cloud-style storage on bare metal: PVs are raw bricks, VGs are a Lego bucket, and LVs are elastic boxes you can stretch while apps are still inside.',
        underTheHoodNotes: [
          'Always mount by `UUID=` (from `blkid`) in `/etc/fstab` because `/dev/sdX` device letters can shift across reboots.',
          'Always test `/etc/fstab` edits with `mount -a` BEFORE rebooting, and add `nofail` for non-root data disks.',
          '`lvextend -r -L +20G /dev/vg_data/lv_app` resizes both the Logical Volume and the underlying ext4/XFS filesystem in one atomic command.',
          'XFS can only grow online (`xfs_growfs`), never shrink; ext4 can shrink offline with `resize2fs` after `e2fsck`.'
        ],
        keyTakeaways: [
          'Inspect block topology with `lsblk -f` and `blkid`.',
          'Test `/etc/fstab` with `findmnt --verify` or `mount -a` before rebooting.',
          'Use `lvextend -r` to grow volume + filesystem together safely.'
        ],
        codeSample: {
          title: 'Online LVM Volume Expansion',
          description: 'Inspect disks, verify fstab, and extend a logical volume + filesystem live.',
          language: 'bash',
          code: `# View block devices, UUIDs, and mountpoints
lsblk -f

# Extend LV by 20GB and resize filesystem (-r) online
sudo lvextend -r -L +20G /dev/vg_app/lv_var

# Verify /etc/fstab syntax before any reboot
sudo findmnt --verify && sudo mount -a`
        },
        quiz: [
          {
            id: 'q-disk-1',
            question: 'Why should `/etc/fstab` entries use `UUID=...` instead of `/dev/sdb1`?',
            options: [
              'UUIDs make disk I/O 2x faster',
              'Kernel device names like /dev/sdb can change across reboots or hardware changes',
              'ext4 refuses to mount without UUID',
              'UUIDs bypass permissions'
            ],
            correctIndex: 1,
            explanation: 'Device enumeration order can shift when disks are added/removed; UUIDs uniquely identify the filesystem.'
          },
          {
            id: 'q-disk-2',
            question: 'What does the `-r` flag do in `lvextend -r -L +10G /dev/vg0/lv_data`?',
            options: [
              'Reboots the server after resizing',
              'Automatically resizes the underlying filesystem along with the logical volume',
              'Removes snapshots',
              'Runs read-only dry-run'
            ],
            correctIndex: 1,
            explanation: '-r (--resizefs) invokes resize2fs or xfs_growfs automatically so the OS sees the new space immediately.'
          }
        ],
        badgeReward: 'LVM Architect',
        playgroundType: 'permissions'
      }
    ]
  },
  {
    id: 'ch-systemd',
    number: 2,
    title: 'Processes, Signals & systemd Service Units',
    subtitle: 'Taming zombies, SIGKILLs, and runaway daemons',
    description:
      'Understand fork/exec, process states, POSIX signals, why SIGKILL creates zombies, writing production systemd units, timers, journalctl, and live syscalls with strace.',
    level: 'Beginner',
    iconName: 'Cpu',
    color: '#10b981',
    gradient: 'from-emerald-500 to-teal-600',
    topics: [
      {
        id: 'fork-exec-process-states',
        title: 'fork(), exec() & Linux Process States (R, S, D, Z)',
        subtitle: 'Why D-state processes laugh at kill -9',
        chapterId: 'ch-systemd',
        level: 'Beginner',
        estimatedMinutes: 13,
        summary:
          'Every new process in Linux is born when a parent calls `fork()` (clone via Copy-on-Write) and `execve()` (replace memory image). Processes transition between Running (R), Interruptible Sleep (S), Uninterruptible Disk/NFS Wait (D), and Zombie (Z).',
        realWorldScenarioTitle: 'The Unkillable Backup Job',
        realWorldScenarioDescription:
          'An NFS share hangs. `tar` enters state `D` (uninterruptible sleep). An engineer runs `kill -9` ten times, nothing happens, and load average spikes to 40 because D-state threads count toward load!',
        mentalModelAnalogy:
          'A `D`-state process is stuck mid-surgery inside the kernel waiting for disk hardware; the kernel refuses to deliver signals until the I/O finishes or times out.',
        underTheHoodNotes: [
          '`fork()` uses Copy-on-Write (CoW) so cloning a 4GB process is nearly instant until memory pages are modified.',
          'Load average in Linux includes BOTH runnable (`R`) threads AND uninterruptible (`D`) I/O threads.',
          'A Zombie (`Z`) is already dead — its memory is freed, only its exit-code slot in the process table awaits `wait()` from its parent.',
          'During `execve()`, the dynamic linker (`ld-linux.so`) loads shared `.so` libraries listed in `/etc/ld.so.conf.d/` (`ldconfig` updates the cache). If you hit `error while loading shared libraries`, check `ldd /path/to/binary` and package ownership (`apt-cache policy`, `dpkg -L <pkg>` on Debian/Ubuntu or `dnf provides` / `rpm -ql` on RHEL).'
        ],
        keyTakeaways: [
          'High load average + low CPU % usually means `D`-state disk/NFS I/O stalls.',
          'Never `kill -9` a `Z` zombie — it is already dead; inspect/signal its PPID instead.',
          'Use `ldd <binary>` to debug missing `.so` shared libraries and `apt-cache policy` / `dpkg -L` (or `dnf`) to trace broken packages.'
        ],
        codeSample: {
          title: 'Process Trees, D/Z States, Shared Libraries (ldd) & Packages',
          description: 'Spot I/O stalls, inspect dynamic library links, and query installed packages.',
          language: 'bash',
          code: `# Find any processes stuck in D (uninterruptible) or Z (zombie) state
ps -eo pid,ppid,stat,comm | awk '$3 ~ /[DZ]/'

# Debug "error while loading shared libraries" with ldd & ldconfig
ldd $(which nginx)
sudo ldconfig

# Trace which package owns a binary & check available versions (Debian/Ubuntu)
dpkg -S $(which curl) && apt-cache policy curl`
        },
        quiz: [
          {
            id: 'q-proc-1',
            question: 'Why does `kill -9` not terminate a process in `D` (Uninterruptible Sleep) state?',
            options: [
              'Only root can send SIGKILL to D state',
              'The process is blocked inside a kernel I/O syscall and cannot handle signals until I/O returns',
              'D stands for Daemonized',
              'systemd blocks SIGKILL'
            ],
            correctIndex: 1,
            explanation: 'Processes in TASK_UNINTERRUPTIBLE (D) do not wake up for signals until the hardware/NFS I/O completes or times out.'
          },
          {
            id: 'q-proc-2',
            question: 'What does a `Z` (Zombie) process still consume on the system?',
            options: [
              'All of its original heap RAM',
              '100% of a CPU core',
              'Only a tiny PID/exit-status entry in the kernel process table',
              'Disk space in /tmp'
            ],
            correctIndex: 2,
            explanation: 'Zombies have released their memory and FDs; they only hold a process table entry until the parent calls wait().'
          }
        ],
        badgeReward: 'Process Anatomist',
        playgroundType: 'systemd'
      },
      {
        id: 'signals-kill-zombies',
        title: 'POSIX Signals: SIGTERM vs SIGKILL, SIGHUP & Graceful Drain',
        subtitle: 'Ask politely with 15 before pulling the plug with 9',
        chapterId: 'ch-systemd',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'Signals are asynchronous software interrupts sent to processes. `SIGTERM` (15) lets an app close DB connections and flush buffers; `SIGKILL` (9) is intercepted by the kernel and terminates immediately without cleanup.',
        realWorldScenarioTitle: 'The Corrupted WAL & Dropped Requests',
        realWorldScenarioDescription:
          'A deploy script runs `pkill -9 node` on every release. Half-written requests drop with 502s, Redis locks stay orphaned for 60 seconds, and in-flight DB transactions abort mid-flight.',
        mentalModelAnalogy:
          '`SIGTERM` is tapping a bartender on the shoulder at closing time ("finish pouring, lock the register"). `SIGKILL` is cutting the building power with a chainsaw.',
        underTheHoodNotes: [
          '`SIGTERM` (15) and `SIGINT` (2, Ctrl+C) can be caught with signal handlers; `SIGKILL` (9) and `SIGSTOP` (19) CANNOT be caught or ignored.',
          '`SIGHUP` (1) conventionally tells daemons like Nginx or sshd to reload config without dropping active connections.',
          'Inside containers, PID 1 ignores unhandled `SIGTERM` unless a signal handler or `tini` init is present.',
          'systemd sends `SIGTERM` first, waits `TimeoutStopSec` (default 90s), and only then sends `SIGKILL`.'
        ],
        keyTakeaways: [
          'Always try `SIGTERM` (`kill <pid>`) before `SIGKILL` (`kill -9 <pid>`).',
          'Use `kill -HUP` (or `systemctl reload`) for zero-downtime config reloads.',
          'Reap persistent zombies by sending `SIGCHLD` or restarting the buggy parent (PPID).'
        ],
        codeSample: {
          title: 'Graceful Signaling & Reloads',
          description: 'List signals, reload Nginx cleanly, and gracefully stop a worker.',
          language: 'bash',
          code: `# List all POSIX signal numbers and names
kill -l

# Graceful reload (SIGHUP) without dropping active connections
kill -HUP $(cat /run/nginx.pid)

# Graceful stop (SIGTERM), wait 5s, only escalate if still alive
kill -TERM 4821 && sleep 5 && kill -0 4821 2>/dev/null && kill -KILL 4821`
        },
        quiz: [
          {
            id: 'q-sig-1',
            question: 'Which two POSIX signals CANNOT be caught, blocked, or ignored by any user-space process?',
            options: ['SIGTERM and SIGHUP', 'SIGINT and SIGQUIT', 'SIGKILL (9) and SIGSTOP (19)', 'SIGUSR1 and SIGUSR2'],
            correctIndex: 2,
            explanation: 'The kernel handles SIGKILL and SIGSTOP directly so an administrator can always kill or pause a rogue process.'
          },
          {
            id: 'q-sig-2',
            question: 'What is the conventional purpose of sending SIGHUP (1) to a daemon like Nginx?',
            options: [
              'Immediately crash and dump core',
              'Reload configuration files gracefully without dropping connections',
              'Pause the process',
              'Clear /tmp'
            ],
            correctIndex: 1,
            explanation: 'Daemons repurpose SIGHUP (originally hangup) to mean reload configuration.'
          }
        ],
        badgeReward: 'Signal Diplomat',
        playgroundType: 'systemd'
      },
      {
        id: 'systemd-unit-files',
        title: 'Writing Production systemd Service Units & Sandboxing',
        subtitle: 'Auto-restart, memory limits, and drop-in overrides',
        chapterId: 'ch-systemd',
        level: 'Intermediate',
        estimatedMinutes: 16,
        summary:
          'systemd is PID 1 on almost every modern Linux server. A crisp `.service` unit gives you dependency ordering, automatic crash restarts, cgroup CPU/RAM caps, and kernel-level sandboxing with zero external supervisor.',
        realWorldScenarioTitle: 'The 2 AM Unmanaged Nohup Process',
        realWorldScenarioDescription:
          'Someone launched the Go API with `nohup ./api &`. When the server patched and rebooted, the API never came back. Even worse, nobody knew where its stdout went.',
        mentalModelAnalogy:
          'A `systemd` unit is a flight checklist + autopilot: who starts before me (`After=network-online.target`), what user I run as, how much RAM I am allowed (`MemoryMax=`), and what happens if I crash (`Restart=on-failure`).',
        underTheHoodNotes: [
          'Put custom units in `/etc/systemd/system/my-app.service`, never edit `/lib/systemd/system/` directly (package updates overwrite it).',
          'Use `systemctl edit my-app` to create drop-in overrides (`override.conf`) cleanly.',
          'Always run `systemctl daemon-reload` after editing any unit file.',
          'Hardening directives like `NoNewPrivileges=true`, `ProtectSystem=strict`, and `PrivateTmp=true` isolate services with zero extra containers.'
        ],
        keyTakeaways: [
          'Always set `Restart=on-failure` + `RestartSec=5s` + `User=appuser`.',
          'Enforce cgroup resource caps right in the unit (`MemoryMax=512M`, `CPUQuota=80%`).',
          'Use `systemd-analyze verify` to catch typos before starting.'
        ],
        codeSample: {
          title: '/etc/systemd/system/worker.service',
          description: 'Production-hardened systemd unit with cgroup limits and restart policy.',
          language: 'ini',
          code: `[Unit]
Description=Order Queue Worker
After=network-online.target postgresql.service
Wants=network-online.target

[Service]
Type=simple
User=worker
Group=worker
WorkingDirectory=/opt/worker
ExecStart=/opt/worker/bin/worker --concurrency=8
Restart=on-failure
RestartSec=5s
MemoryMax=512M
NoNewPrivileges=true
ProtectSystem=strict
PrivateTmp=true

[Install]
WantedBy=multi-user.target`
        },
        quiz: [
          {
            id: 'q-sys-1',
            question: 'After modifying `/etc/systemd/system/api.service`, what command must you run before `systemctl restart api`?',
            options: [
              'systemctl flush-cache',
              'systemctl daemon-reload',
              'service api reload-unit',
              'reboot'
            ],
            correctIndex: 1,
            explanation: 'systemctl daemon-reload tells systemd to re-read unit files from disk and regenerate its dependency graph.'
          },
          {
            id: 'q-sys-2',
            question: 'Where should you place custom edits to a vendor-packaged unit without risking package updates overwriting them?',
            options: [
              'Directly in /usr/lib/systemd/system/',
              'In /etc/systemd/system/<unit>.d/override.conf via `systemctl edit`',
              'In /tmp/systemd/',
              'In /etc/rc.local'
            ],
            correctIndex: 1,
            explanation: '/etc/systemd/system/ takes precedence over /usr/lib/systemd/system/, and drop-ins merge cleanly.'
          }
        ],
        badgeReward: 'Unit Commander',
        playgroundType: 'systemd'
      },
      {
        id: 'journalctl-timers-cron',
        title: 'journalctl Forensics & systemd Timers vs Cron',
        subtitle: 'Structured binary logs, boot diffs, and jittered timers',
        chapterId: 'ch-systemd',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary:
          'systemd captures stdout/stderr of every service into an indexed binary journal queried via `journalctl`. Meanwhile, `.timer` units replace brittle crontabs with calendar expressions, missed-run catchup (`Persistent=true`), and randomized delays.',
        realWorldScenarioTitle: 'The Silent Cron Failure',
        realWorldScenarioDescription:
          'A nightly cron job failed silently for 3 weeks because `PATH` in cron did not include `/usr/local/bin` and nobody checked `/var/spool/mail`. With a systemd timer + journalctl, every failure is logged and alerted.',
        mentalModelAnalogy:
          'Cron is a sticky note on the fridge; a systemd timer is a calendar event linked to an indexed black-box flight recorder (`journalctl`).',
        underTheHoodNotes: [
          '`journalctl -u nginx -S "1 hour ago" -p err` filters by unit, relative time, and syslog severity.',
          '`journalctl -b -1` shows logs from the PREVIOUS boot — priceless after an unexpected kernel panic or OOM reboot.',
          '`RandomizedDelaySec=5m` in a `.timer` prevents 500 servers from hitting your API at `:00` simultaneously (thundering herd).',
          'Cap journal disk usage in `/etc/systemd/journald.conf` (`SystemMaxUse=1G`) or run `journalctl --vacuum-time=14d`.'
        ],
        keyTakeaways: [
          'Use `journalctl -u <svc> -f` for live tailing and `-b -1` for previous boot crashes.',
          'Prefer systemd timers when you need `Persistent=true`, cgroup limits, and unified logging.',
          'Always vacuum or cap `journald` disk usage on small root volumes.'
        ],
        codeSample: {
          title: 'journalctl Forensics & Timer Inspection',
          description: 'Filter errors, inspect the previous boot, and list active systemd timers.',
          language: 'bash',
          code: `# Tail live logs for a specific service
journalctl -u worker.service -f

# Show errors from the previous boot (e.g. before a crash)
journalctl -b -1 -p err..emerg --no-pager

# Check all active timers and next trigger times
systemctl list-timers --all

# Reclaim journal disk space older than 7 days
sudo journalctl --vacuum-time=7d`
        },
        quiz: [
          {
            id: 'q-jrn-1',
            question: 'A server unexpectedly rebooted 10 minutes ago. How do you view logs from right before it crashed?',
            options: [
              'journalctl --last-crash',
              'journalctl -b -1',
              'dmesg --previous',
              'tail /var/log/reboot'
            ],
            correctIndex: 1,
            explanation: '-b -1 selects the journal from the boot immediately preceding the current one (requires persistent /var/log/journal).'
          },
          {
            id: 'q-jrn-2',
            question: 'Which systemd timer option catches up on missed runs if the server was powered off during the scheduled time?',
            options: ['CatchUp=yes', 'Persistent=true', 'RetryMissed=always', 'CronCompat=true'],
            correctIndex: 1,
            explanation: 'Persistent=true stores the last trigger timestamp on disk and triggers immediately on boot if a run was missed.'
          }
        ],
        badgeReward: 'Journal Detective',
        playgroundType: 'systemd'
      },
      {
        id: 'top-htop-strace-lsof',
        title: 'Live Debugging: htop, lsof, strace & Syscall Tracing',
        subtitle: 'X-ray vision when logs tell you nothing',
        chapterId: 'ch-systemd',
        level: 'Advanced',
        estimatedMinutes: 15,
        summary:
          'When a closed-source binary hangs or silently fails without logging a single line, `strace` prints every syscall (`openat`, `connect`, `read`, `futex`) in real time, while `lsof` reveals every open socket, pipe, and file.',
        realWorldScenarioTitle: 'The Hanging CLI That Prints Zero Logs',
        realWorldScenarioDescription:
          'A proprietary billing agent hangs for 60 seconds on startup and exits 1 with zero output. `strace -f -e trace=network,file ./agent` immediately reveals it trying to `connect()` to an old internal metadata IP `169.254.169.254` or missing `/etc/agent/cert.pem`.',
        mentalModelAnalogy:
          'Logs are what the app *chooses* to tell you. `strace` is a wiretap on every phone call the app makes to the kernel.',
        underTheHoodNotes: [
          '`strace` attaches via `ptrace`, which pauses the process on every syscall entry/exit — NEVER leave `strace` attached to a high-QPS production database!',
          'Use `-f` to follow child threads/forks, `-e trace=file` or `-e trace=network` to filter noise, and `-T` to print time spent in each syscall.',
          '`strace -c -p <pid>` summarizes syscall counts and total latency with lower mental overhead.',
          '`lsof -i :8080` or `lsof -p <pid>` maps ports and files to exact PIDs without guessing.'
        ],
        keyTakeaways: [
          'Use `strace -f -e trace=file,network` to diagnose missing configs, permissions, and hung connects.',
          'Avoid running `strace` on latency-critical production DBs; use eBPF (`opensnoop`) instead.',
          'Use `lsof -p <pid>` to see every open file, library, and TCP socket.'
        ],
        codeSample: {
          title: 'Surgical strace & lsof Diagnostics',
          description: 'Trace failing file opens, network connects, and syscall timings safely.',
          language: 'bash',
          code: `# Trace only file opens & network connects with timestamps
strace -f -T -e trace=openat,connect ./mystery-binary

# Summarize syscall time spent for a running PID (briefly!)
sudo strace -c -p 1234

# See every file and TCP socket held by PID 1234
sudo lsof -p 1234`
        },
        quiz: [
          {
            id: 'q-str-1',
            question: 'Why should you be cautious attaching `strace` to a high-throughput production database?',
            options: [
              'strace deletes database indexes',
              'ptrace stops the process twice per syscall, adding massive latency overhead',
              'strace requires a reboot afterward',
              'strace exposes passwords in /etc/passwd'
            ],
            correctIndex: 1,
            explanation: 'strace uses ptrace(), pausing the target process on every syscall entry and exit, which can severely degrade throughput.'
          },
          {
            id: 'q-str-2',
            question: 'Which `strace` flag ensures child processes and threads spawned by the target are also traced?',
            options: ['-c', '-f', '-T', '-o'],
            correctIndex: 1,
            explanation: '-f follows child processes/threads created via fork/clone.'
          }
        ],
        badgeReward: 'Syscall X-Ray',
        playgroundType: 'systemd'
      }
    ]
  },
  {
    id: 'ch-net-fw',
    number: 3,
    title: 'Networking Fundamentals, Sockets & Firewalls',
    subtitle: 'Packets don’t lie — routing tables and tcpdump do the talking',
    description:
      'Master iproute2, DNS resolution paths, ss socket states (TIME_WAIT/CLOSE_WAIT), UFW & nftables firewalls, curl/mtr/tcpdump diagnostics, and Nginx reverse proxy TLS.',
    level: 'Intermediate',
    iconName: 'Network',
    color: '#0ea5e9',
    gradient: 'from-sky-500 to-cyan-600',
    topics: [
      {
        id: 'ip-routes-dns-resolv',
        title: 'iproute2 (ip addr, ip route) & Linux DNS Resolution',
        subtitle: 'Why ping works by IP but fails by hostname',
        chapterId: 'ch-net-fw',
        level: 'Beginner',
        estimatedMinutes: 13,
        summary:
          'Legacy `ifconfig` and `route` are deprecated. Modern Linux networking runs on `iproute2` (`ip a`, `ip r`, `ip link`). Meanwhile, DNS resolution follows `/etc/nsswitch.conf` -> `/etc/hosts` -> `/etc/resolv.conf` (often stubbed to `systemd-resolved` at `127.0.0.53`).',
        realWorldScenarioTitle: 'The "No Internet" Mystery That Was Just DNS',
        realWorldScenarioDescription:
          'A newly provisioned VM cannot `curl https://api.github.com`, yet `ping 1.1.1.1` succeeds in 4ms. Checking `resolvectl status` shows systemd-resolved lost its upstream DNS server after DHCP renewal.',
        mentalModelAnalogy:
          '`ip route` is the highway map; `/etc/hosts` is your personal speed-dial list; `127.0.0.53` (`systemd-resolved`) is the front-desk receptionist forwarding DNS lookups.',
        underTheHoodNotes: [
          'Use `ip route get 8.8.8.8` to ask the kernel which interface and source IP it will use for any destination.',
          '`/etc/nsswitch.conf` (`hosts: files dns`) dictates whether `/etc/hosts` wins over DNS.',
          'On Ubuntu/Debian, `/etc/resolv.conf` is usually a symlink to `/run/systemd/resolve/stub-resolv.conf` (`127.0.0.53`).',
          'Use `dig +short` or `resolvectl query` to test DNS cleanly without browser/app caching.'
        ],
        keyTakeaways: [
          'Ditch `ifconfig`; use `ip -br a` and `ip r`.',
          'Test connectivity in layers: IP (`ping 1.1.1.1`) -> Route (`ip route get`) -> DNS (`dig`) -> Port (`nc -vz`).',
          'Inspect `systemd-resolved` with `resolvectl status`.'
        ],
        codeSample: {
          title: 'Modern iproute2 & DNS Triage',
          description: 'Check interfaces, trace kernel routing decisions, and test DNS.',
          language: 'bash',
          code: `# Brief interface & IP overview
ip -br a

# Ask the kernel exact route & source IP for a destination
ip route get 10.20.30.40

# Check systemd-resolved upstream DNS servers
resolvectl status

# Query DNS directly vs local stub
dig @1.1.1.1 example.com +short`
        },
        quiz: [
          {
            id: 'q-net-1',
            question: 'Which command asks the Linux kernel the exact interface, gateway, and source IP it will use to reach 10.0.5.12?',
            options: ['ifconfig 10.0.5.12', 'ip route get 10.0.5.12', 'netstat -i', 'arp -a'],
            correctIndex: 1,
            explanation: 'ip route get <ip> queries the kernel routing table (including policy routing) for the exact path.'
          },
          {
            id: 'q-net-2',
            question: 'What does `nameserver 127.0.0.53` in `/etc/resolv.conf` indicate?',
            options: [
              'Your server has been hijacked',
              'Local DNS stub listener managed by systemd-resolved',
              'A Docker bridge DNS server',
              'IPv6 loopback'
            ],
            correctIndex: 1,
            explanation: 'systemd-resolved binds a local stub resolver on 127.0.0.53:53 and forwards queries to upstream DNS.'
          }
        ],
        badgeReward: 'Packet Pathfinder',
        playgroundType: 'network'
      },
      {
        id: 'ss-sockets-tcp-states',
        title: 'ss Socket Inspection & TCP States (TIME_WAIT vs CLOSE_WAIT)',
        subtitle: 'Spotting connection leaks before ephemeral ports run dry',
        chapterId: 'ch-net-fw',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          '`ss` (socket statistics) reads kernel netlink sockets directly — orders of magnitude faster than deprecated `netstat`. Knowing `LISTEN`, `SYN_RECV`, `TIME_WAIT`, and `CLOSE_WAIT` turns vague network slowdowns into exact root causes.',
        realWorldScenarioTitle: 'The 10,000 CLOSE_WAIT Leak',
        realWorldScenarioDescription:
          'A Python microservice stops making outbound HTTP calls after 6 hours. `ss -tan state close-wait` reveals 12,000 sockets stuck in `CLOSE_WAIT`: the remote server closed the TCP connection, but the app forgot to close its `requests.Session` / socket handle.',
        mentalModelAnalogy:
          '`TIME_WAIT` is you hanging up the phone politely and waiting 60s for stray echoes. `CLOSE_WAIT` is the other person hanging up while your app still holds the receiver to its ear forever.',
        underTheHoodNotes: [
          '`ss -tulpn` lists all TCP (`-t`), UDP (`-u`), listening (`-l`), numeric (`-n`) sockets with process names (`-p`).',
          'Binding `127.0.0.1:5432` accepts local traffic only; `0.0.0.0:5432` or `[::]:5432` exposes it to every network interface!',
          '`CLOSE_WAIT` is almost always an application bug (missing `close()`), never a kernel bug.',
          '`TIME_WAIT` on high-churn proxies is normal; keep `ip_local_port_range` wide (`1024 65535`) or use HTTP keep-alive.'
        ],
        keyTakeaways: [
          '`ss -tulpn` is your #1 command to see what is listening and on which interface.',
          '`ss -s` gives an instant summary of all TCP states.',
          'Thousands of `CLOSE_WAIT` sockets = fix your app’s unclosed connections.'
        ],
        codeSample: {
          title: 'Socket State Forensics with ss',
          description: 'List listening services, check bind addresses, and count TCP states.',
          language: 'bash',
          code: `# Show all listening TCP/UDP ports with owning processes
sudo ss -tulpn

# Quick summary of socket counts by state
ss -s

# Count connections by TCP state
ss -tan | awk 'NR>1 {print $1}' | sort | uniq -c | sort -rn`
        },
        quiz: [
          {
            id: 'q-ss-1',
            question: 'You see 8,000 sockets stuck in `CLOSE_WAIT` owned by your app. What is the root cause?',
            options: [
              'The kernel TCP stack is broken',
              'The remote peer closed the connection, and your application failed to call close() on its socket',
              'Firewall is dropping SYN packets',
              'DNS TTL expired'
            ],
            correctIndex: 1,
            explanation: 'CLOSE_WAIT means the kernel received FIN from the peer and is waiting for the local application to close its file descriptor.'
          },
          {
            id: 'q-ss-2',
            question: 'If Postgres shows `127.0.0.1:5432` in `ss -tulpn`, can another server in the VPC connect to it directly?',
            options: [
              'Yes, 127.0.0.1 means all VPC interfaces',
              'No, it is only listening on the local loopback interface',
              'Yes, if UFW allows 5432',
              'Only over IPv6'
            ],
            correctIndex: 1,
            explanation: '127.0.0.1 only accepts connections from the same host; remote access requires binding to the LAN IP or 0.0.0.0 (plus firewall rules).'
          }
        ],
        badgeReward: 'Socket Sleuth',
        playgroundType: 'network'
      },
      {
        id: 'ufw-nftables-iptables',
        title: 'Firewalls: UFW, nftables & Connection Tracking',
        subtitle: 'Default-deny without locking yourself out of SSH',
        chapterId: 'ch-net-fw',
        level: 'Intermediate',
        estimatedMinutes: 15,
        summary:
          'Modern Linux packet filtering is powered by `nftables` (replacing legacy `iptables`), with `ufw` or `firewalld` as friendly frontends. Stateful `conntrack` lets return traffic back in without opening every ephemeral port.',
        realWorldScenarioTitle: 'The Locked-Out Cloud VM',
        realWorldScenarioDescription:
          'An engineer sets `ufw default deny incoming` and immediately runs `ufw enable` — forgetting `ufw allow 22/tcp` first. Their SSH session freezes and they have to attach a serial console in AWS.',
        mentalModelAnalogy:
          'A stateful firewall is a nightclub bouncer with a stamp: nobody gets in uninvited (`DROP` by default), except port 22/443 guests — and anyone you already walked out to talk to (`ESTABLISHED,RELATED`) is waved back in.',
        underTheHoodNotes: [
          'Always allow SSH (`ufw allow OpenSSH` or `22/tcp`) BEFORE running `ufw enable`!',
          'Docker manipulates `iptables`/`nftables` `FORWARD` and `PREROUTING` chains directly, which can bypass `ufw` input rules on published `-p 8080:8080` ports unless bound to `127.0.0.1`.',
          '`nft list ruleset` shows the actual kernel tables/chains/rules active underneath.',
          'Monitor conntrack table saturation (`nf_conntrack_count` vs `nf_conntrack_max`) on busy NAT/load-balancer nodes.'
        ],
        keyTakeaways: [
          'Rule #1 of firewalls: allow SSH first, enable second.',
          'Bind internal services to `127.0.0.1` or private VPC interfaces — defense in depth.',
          'Inspect real kernel rules with `sudo nft list ruleset`.'
        ],
        codeSample: {
          title: 'Safe UFW Baseline & nftables Inspection',
          description: 'Configure a default-deny UFW policy safely and inspect nftables.',
          language: 'bash',
          code: `# 1. Set defaults
sudo ufw default deny incoming
sudo ufw default allow outgoing

# 2. Allow SSH BEFORE enabling!
sudo ufw allow 22/tcp comment 'SSH admin'
sudo ufw allow 443/tcp comment 'HTTPS'

# 3. Enable and verify
sudo ufw enable && sudo ufw status verbose

# Inspect underlying kernel nftables ruleset
sudo nft list ruleset | head -n 30`
        },
        quiz: [
          {
            id: 'q-fw-1',
            question: 'What happens if you run `ufw default deny incoming` and `ufw enable` without allowing port 22 first?',
            options: [
              'UFW automatically keeps SSH open',
              'You lock yourself out of new (and often existing) SSH connections',
              'Port 22 switches to 2222',
              'Nothing until reboot'
            ],
            correctIndex: 1,
            explanation: 'Default deny drops incoming SSH unless an explicit allow rule exists before enabling.'
          },
          {
            id: 'q-fw-2',
            question: 'Why does a published Docker port (`-p 5432:5432`) often bypass UFW incoming rules?',
            options: [
              'Docker runs in userspace',
              'Docker inserts DNAT/FORWARD rules in netfilter before UFW’s INPUT chain',
              'UFW only filters UDP',
              'Docker disables nftables'
            ],
            correctIndex: 1,
            explanation: 'Docker routes published container traffic through PREROUTING/FORWARD chains rather than INPUT.'
          }
        ],
        badgeReward: 'Firewall Sentinel',
        playgroundType: 'network'
      },
      {
        id: 'curl-tcpdump-mtr-diagnostics',
        title: 'Deep Network Diagnostics: curl -v, mtr & tcpdump',
        subtitle: 'Proving whether it’s DNS, TLS, firewall, or the app',
        chapterId: 'ch-net-fw',
        level: 'Intermediate',
        estimatedMinutes: 15,
        summary:
          'Stop guessing "maybe the network is flaky." `mtr` pinpoints packet loss per hop, `curl -w` splits DNS/TCP/TLS/TTFB timings to the millisecond, and `tcpdump` captures raw packets on the wire.',
        realWorldScenarioTitle: 'Blame-Game Between Infra & Backend',
        realWorldScenarioDescription:
          'API latency jumps from 30ms to 2,030ms. Backend blames the firewall; Infra blames the database. One `curl -w` trace proves `time_connect` is 2ms while `time_starttransfer` (TTFB) is 2,020ms — it is pure backend DB wait.',
        mentalModelAnalogy:
          '`mtr` checks every highway tollbooth for traffic jams; `curl -w` is a stopwatch for each lap; `tcpdump` is slow-motion instant replay of the actual packets.',
        underTheHoodNotes: [
          'In `mtr`, packet loss on an intermediate router that disappears at the final hop is usually ICMP rate-limiting, NOT real loss.',
          'In `tcpdump`, always pass `-nn` (skip slow DNS/port name lookups) and `-i any` or the exact NIC (`eth0`).',
          'Filter `tcpdump` with BPF expressions (`port 443 and host 10.0.1.5`) or write `-w capture.pcap` for Wireshark.',
          'Look for `[S]` (SYN) with no `[S.]` (SYN-ACK) = dropped by firewall/routing; `[R.]` (RST) = port closed or app crashed.'
        ],
        keyTakeaways: [
          'Separate network connect time from server processing time with `curl -o /dev/null -s -w`.',
          'Interpret `tcpdump` flags: `S` (SYN), `S.` (SYN-ACK), `R` (RST), `F` (FIN).',
          'Always use `tcpdump -nn` so DNS timeouts don’t stall your capture.'
        ],
        codeSample: {
          title: 'Stopwatch curl & Surgical tcpdump',
          description: 'Break down HTTP request phases and capture TCP handshakes on port 443.',
          language: 'bash',
          code: `# Split DNS, TCP connect, TLS handshake, and TTFB timings
curl -o /dev/null -s -w "dns:%{time_namelookup}s tcp:%{time_connect}s tls:%{time_appconnect}s ttfb:%{time_starttransfer}s total:%{time_total}s\n" https://api.github.com

# Capture TCP traffic on port 443 without slow DNS lookups
sudo tcpdump -nn -i any port 443 -c 20

# Continuous traceroute + loss report
mtr -rw -c 20 1.1.1.1`
        },
        quiz: [
          {
            id: 'q-diag-1',
            question: 'In `tcpdump -nn`, you see repeated `Flags [S]` packets leaving your server with zero `Flags [S.]` replies. What does that mean?',
            options: [
              'The TLS certificate expired',
              'SYN packets are being silently dropped (firewall/security group/routing) or the remote host is unreachable',
              'The app closed the socket cleanly',
              'DNS returned NXDOMAIN'
            ],
            correctIndex: 1,
            explanation: 'Silent drops produce no SYN-ACK ([S.]) and no RST ([R.]), causing TCP SYN retransmissions.'
          },
          {
            id: 'q-diag-2',
            question: 'Why should you pass `-nn` to `tcpdump` during an outage?',
            options: [
              'It decrypts HTTPS traffic',
              'It disables DNS and service-name resolution so capture stays fast and accurate',
              'It enables promiscuous mode',
              'It compresses the pcap'
            ],
            correctIndex: 1,
            explanation: 'Reverse-DNS lookups during a live capture slow down output and can fail if DNS itself is broken.'
          }
        ],
        badgeReward: 'Wiretap Pro',
        playgroundType: 'network'
      },
      {
        id: 'nginx-reverse-proxy-tls',
        title: 'Nginx Reverse Proxy, TLS Termination & Forwarded Headers',
        subtitle: 'Putting a hardened bouncer in front of your app',
        chapterId: 'ch-net-fw',
        level: 'Intermediate',
        estimatedMinutes: 15,
        summary:
          'Never expose Node, Python, or Go directly on ports 80/443 as root. Nginx terminates TLS, buffers slow clients, enforces timeouts, and proxies clean HTTP over localhost or Unix sockets while preserving `X-Forwarded-For` and `X-Forwarded-Proto`.',
        realWorldScenarioTitle: 'All Users Share IP 127.0.0.1',
        realWorldScenarioDescription:
          'An app behind Nginx rate-limits by client IP. Because Nginx did not set `X-Real-IP` / `X-Forwarded-For` (or the app did not trust the proxy), every user appears as `127.0.0.1` and one noisy bot rate-limits the entire planet.',
        mentalModelAnalogy:
          'Nginx is the armored hotel concierge: it checks IDs (TLS), absorbs slow-talking tourists (client buffering), and passes clean requests to the kitchen (`127.0.0.1:3000`).',
        underTheHoodNotes: [
          'Always run `nginx -t` to validate syntax before `systemctl reload nginx`.',
          'Set `proxy_set_header Host $host;`, `X-Real-IP`, and `X-Forwarded-Proto $scheme;` so backend apps generate `https://` redirects properly.',
          'For WebSockets/SSE, explicitly set `proxy_http_version 1.1;`, `Upgrade`, and `Connection "upgrade";` (and disable buffering for SSE).',
          'Use `systemd` or `certbot` hooks to reload Nginx automatically after Let’s Encrypt renewals.'
        ],
        keyTakeaways: [
          'Terminate TLS at Nginx; bind backend app strictly to `127.0.0.1`.',
          'Always test config with `nginx -t` before reloading.',
          'Pass `X-Forwarded-Proto` and `X-Forwarded-For` consistently.'
        ],
        codeSample: {
          title: '/etc/nginx/sites-available/app.conf',
          description: 'Minimal hardened reverse proxy block forwarding real client metadata.',
          language: 'nginx',
          code: `server {
    listen 443 ssl http2;
    server_name app.example.com;

    ssl_certificate     /etc/letsencrypt/live/app.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/app.example.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 60s;
    }
}`
        },
        quiz: [
          {
            id: 'q-ngx-1',
            question: 'Which command validates Nginx configuration syntax before applying it?',
            options: ['nginx --check', 'nginx -t', 'systemctl verify nginx', 'nginx -v'],
            correctIndex: 1,
            explanation: 'nginx -t parses and tests all included config files without disturbing the running worker processes.'
          },
          {
            id: 'q-ngx-2',
            question: 'Why must Nginx set `proxy_set_header X-Forwarded-Proto $scheme;` when terminating TLS?',
            options: [
              'To compress responses with gzip',
              'So the upstream app knows the original client used HTTPS, not plain HTTP',
              'To enable HTTP/3',
              'To bypass firewall rules'
            ],
            correctIndex: 1,
            explanation: 'Since Nginx talks plain HTTP to 127.0.0.1:3000, the backend needs X-Forwarded-Proto to know the external request was HTTPS.'
          }
        ],
        badgeReward: 'Edge Gatekeeper',
        playgroundType: 'network'
      }
    ]
  },
  {
    id: 'ch-sysctl',
    number: 4,
    title: 'Kernel Parameter Tuning (sysctl) & Performance',
    subtitle: 'Turning default server limits into production muscle',
    description:
      'Fix EMFILE file-descriptor limits, tune TCP somaxconn & BBR congestion control, master OOM Killer / swappiness / overcommit, dirty page writeback, and eBPF observability.',
    level: 'Advanced',
    iconName: 'Sliders',
    color: '#a855f7',
    gradient: 'from-purple-500 to-fuchsia-600',
    topics: [
      {
        id: 'file-descriptors-ulimit',
        title: 'File Descriptors, ulimit, fs.file-max & LimitNOFILE',
        subtitle: 'Defeating "Too many open files" (EMFILE) under load',
        chapterId: 'ch-sysctl',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'In Linux, every TCP socket, pipe, epoll instance, and disk file consumes a file descriptor (FD). Default per-process soft limits (often 1024) are tiny for modern proxies and databases, causing sudden `EMFILE` crashes during traffic spikes.',
        realWorldScenarioTitle: 'The 1,025th Concurrent User Crash',
        realWorldScenarioDescription:
          'Your Node/Go server handles 900 concurrent WebSocket users fine. At 1,000 users, it logs `EMFILE: too many open files` and refuses new connections even though RAM is 80% free.',
        mentalModelAnalogy:
          'Kernel `fs.file-max` is the city’s total supply of coat-check tickets; `LimitNOFILE` / `ulimit -n` is how many tickets one restaurant (`systemd` unit) is allowed to hand out.',
        underTheHoodNotes: [
          'Editing `/etc/security/limits.conf` only affects PAM interactive logins — `systemd` services IGNORE it! Set `LimitNOFILE=65536` in the `.service` unit.',
          'Check live limits of any running PID via `cat /proc/<pid>/limits`.',
          'Check how many FDs a process currently holds open via `ls /proc/<pid>/fd | wc -l`.',
          'System-wide kernel ceiling lives in `/proc/sys/fs/file-nr` (allocated, unused, max).'
        ],
        keyTakeaways: [
          'For `systemd` daemons, always set `LimitNOFILE=` in the unit file, not just `limits.conf`.',
          'Verify live limits in `/proc/<pid>/limits`, never assume.',
          'Raise `fs.file-max` via `/etc/sysctl.d/` on high-connection servers.'
        ],
        codeSample: {
          title: 'Auditing & Raising File Descriptor Limits',
          description: 'Inspect live process FD usage and configure systemd + sysctl limits.',
          language: 'bash',
          code: `# Check current process FD usage vs hard/soft limits
PID=$(pgrep -n nginx)
cat /proc/$PID/limits | grep "Max open files"
ls /proc/$PID/fd | wc -l

# Check kernel system-wide FD allocation (used, free, max)
cat /proc/sys/fs/file-nr

# In /etc/systemd/system/app.service.d/limits.conf:
# [Service]
# LimitNOFILE=1048576`
        },
        quiz: [
          {
            id: 'q-fd-1',
            question: 'You raised `nofile` to 65536 in `/etc/security/limits.conf`, yet your `systemd` service still hits 1024 open files. Why?',
            options: [
              'systemd services do not go through PAM login and ignore limits.conf; use LimitNOFILE= in the unit',
              'You must recompile the kernel',
              '65536 is too large for Linux',
              'limits.conf only applies to root'
            ],
            correctIndex: 0,
            explanation: 'systemd spawns services directly and requires LimitNOFILE= in the unit (or DefaultLimitNOFILE in system.conf).'
          },
          {
            id: 'q-fd-2',
            question: 'Which procfs file shows the actual effective `Max open files` limit of a running PID?',
            options: ['/etc/ulimit', '/proc/<pid>/limits', '/var/run/limits', '/sys/kernel/fd'],
            correctIndex: 1,
            explanation: '/proc/<pid>/limits reports the exact soft and hard resource limits active for that running process.'
          }
        ],
        badgeReward: 'FD Liberator',
        playgroundType: 'sysctl'
      },
      {
        id: 'tcp-sysctl-somaxconn-bbr',
        title: 'TCP sysctl Tuning: somaxconn, SYN Backlog & BBR',
        subtitle: 'Stopping silent packet drops at the accept queue',
        chapterId: 'ch-sysctl',
        level: 'Advanced',
        estimatedMinutes: 16,
        summary:
          'When burst traffic hits your server, `net.core.somaxconn` caps how many completed TCP handshakes wait in the accept queue before `accept()` picks them up. Pair it with `tcp_max_syn_backlog` and Google’s `BBR` congestion control for huge WAN throughput gains.',
        realWorldScenarioTitle: 'CPU at 20% Yet Clients Time Out',
        realWorldScenarioDescription:
          'During a flash sale, CPU is only 20%, yet clients report random connection timeouts. `nstat -az TcpExtListenDrops` is climbing rapidly because `somaxconn` capped the accept queue below Nginx’s `backlog`!',
        mentalModelAnalogy:
          '`somaxconn` is the length of the coffee shop pickup counter. Even if the barista is fast, if the counter only holds 128 cups, new orders spill onto the floor.',
        underTheHoodNotes: [
          'The effective accept queue size is `min(app_backlog, net.core.somaxconn)`. Raising one without the other does nothing!',
          '`net.ipv4.tcp_congestion_control = bbr` (paired with `net.core.default_qdisc = fq`) models bottleneck bandwidth + RTT instead of reacting blindly to packet loss.',
          'Never blindly enable `tcp_tw_recycle` (removed in Linux 4.12 because it breaks NAT clients!).',
          'Persist sysctl changes in `/etc/sysctl.d/99-tuning.conf` and apply with `sysctl --system`.'
        ],
        keyTakeaways: [
          'Watch `TcpExtListenDrops` and `TcpExtListenOverflows` in `nstat` / `netstat -s`.',
          'Raise `net.core.somaxconn` (e.g. `4096`–`32768`) AND your app’s listen backlog.',
          'Enable `fq` + `bbr` for faster, smoother WAN/CDN/API transfers.'
        ],
        codeSample: {
          title: '/etc/sysctl.d/99-network-tuning.conf',
          description: 'Production TCP queue and BBR congestion control settings.',
          language: 'ini',
          code: `# Raise listen accept queue & SYN backlog
net.core.somaxconn = 16384
net.ipv4.tcp_max_syn_backlog = 16384
net.core.netdev_max_backlog = 16384

# Widen ephemeral outbound ports for proxies
net.ipv4.ip_local_port_range = 1024 65535

# Enable BBR congestion control with Fair Queueing
net.core.default_qdisc = fq
net.ipv4.tcp_congestion_control = bbr`
        },
        quiz: [
          {
            id: 'q-tcp-1',
            question: 'If Nginx configures `listen 443 backlog=8192;` but `net.core.somaxconn` is `128`, what is the actual accept queue size?',
            options: ['8192', '128', '8320', 'Unlimited'],
            correctIndex: 1,
            explanation: 'The kernel silently clamps the listen() backlog to min(requested_backlog, net.core.somaxconn).'
          },
          {
            id: 'q-tcp-2',
            question: 'Which queueing discipline (`default_qdisc`) is recommended alongside `bbr` congestion control?',
            options: ['pfifo_fast', 'fq', 'drop_tail', 'noop'],
            correctIndex: 1,
            explanation: 'BBR relies on packet pacing provided by the Fair Queue (fq) qdisc.'
          }
        ],
        badgeReward: 'Kernel Packet Tuner',
        playgroundType: 'sysctl'
      },
      {
        id: 'memory-oom-swappiness-overcommit',
        title: 'Memory, Page Cache, Swappiness, Overcommit & OOM Killer',
        subtitle: 'Why "free RAM = 200MB" is totally normal — until OOM strikes',
        chapterId: 'ch-sysctl',
        level: 'Advanced',
        estimatedMinutes: 15,
        summary:
          'Linux uses spare RAM as Page Cache for disk blocks, so `available` in `free -h` matters, not `free`. Understanding `vm.swappiness`, `vm.overcommit_memory`, and `oom_score_adj` keeps databases alive when memory tightens.',
        realWorldScenarioTitle: 'The 4 AM Postgres Assassination',
        realWorldScenarioDescription:
          'A cron analytics script allocates 6GB of RAM. Linux runs out of memory, invokes the OOM Killer, sees Postgres has the highest `oom_score`, and murders the primary database instead of the cron script.',
        mentalModelAnalogy:
          'Page Cache is borrowed library books on your desk — you drop them the instant someone needs desk space. The OOM Killer is a panicked lifeboat captain throwing the heaviest passenger (`oom_score`) overboard.',
        underTheHoodNotes: [
          'Always read `available` in `free -h`, NOT `free` (`free` excludes reclaimable page cache).',
          'Set `vm.swappiness = 1` (or `10`) on database servers to avoid swapping out hot DB pages while keeping emergency swap.',
          'Redis `BGSAVE` calls `fork()`; set `vm.overcommit_memory = 1` on dedicated Redis hosts so background saves don’t fail.',
          'Protect critical daemons with `OOMScoreAdjust=-900` in their systemd unit.'
        ],
        keyTakeaways: [
          '`available` RAM = truly free + reclaimable page cache.',
          'Check `dmesg -T | grep -i "killed process"` after any mysterious daemon disappearance.',
          'Lower `oom_score_adj` on databases; cap noisy batch jobs with `MemoryMax=`.'
        ],
        codeSample: {
          title: 'Memory Forensics & OOM Protection',
          description: 'Check real available RAM, inspect OOM kills, and view OOM scores.',
          language: 'bash',
          code: `# Always check "available", not just "free"
free -h

# Catch recent OOM Killer assassinations in kernel ring buffer
sudo dmesg -T | grep -iE "oom|killed process"

# Inspect top OOM candidates right now
for pid in $(ls /proc | grep -E '^[0-9]+$'); do
  printf "%s\t%s\n" "$(cat /proc/$pid/oom_score 2>/dev/null)" "$(cat /proc/$pid/comm 2>/dev/null)"
done | sort -rn | head -n 10`
        },
        quiz: [
          {
            id: 'q-mem-1',
            question: 'In `free -h`, `free` says 150MiB, `buff/cache` says 12GiB, and `available` says 12GiB. Is the server out of RAM?',
            options: [
              'Yes, reboot immediately',
              'No — Linux is smartly using spare RAM for Page Cache and can reclaim it instantly',
              'Yes, a memory leak is happening',
              'Swap is corrupted'
            ],
            correctIndex: 1,
            explanation: 'Linux caches disk reads in unused RAM (buff/cache) and reclaims it immediately when applications request memory.'
          },
          {
            id: 'q-mem-2',
            question: 'Where does the Linux OOM Killer log which process it terminated and why?',
            options: ['/etc/oom.log', 'Kernel ring buffer (`dmesg` / `journalctl -k`)', '/var/log/apt/history.log', '/proc/oom'],
            correctIndex: 1,
            explanation: 'The kernel logs "Out of memory: Killed process <pid> (<name>)" to dmesg / journalctl -k.'
          }
        ],
        badgeReward: 'OOM Negotiator',
        playgroundType: 'sysctl'
      },
      {
        id: 'dirty-pages-io-schedulers',
        title: 'Dirty Pages, Writeback Tuning & NVMe I/O Schedulers',
        subtitle: 'Stopping periodic 5-second disk freeze spikes',
        chapterId: 'ch-sysctl',
        level: 'Advanced',
        estimatedMinutes: 14,
        summary:
          'Writes go to RAM first ("dirty pages") and flush asynchronously to disk. On high-RAM servers (e.g., 128GB+), default `vm.dirty_ratio = 20` lets 25GB of dirty writes pile up before stalling every writer in a sudden flush storm.',
        realWorldScenarioTitle: 'The Every-30-Seconds Latency Spike',
        realWorldScenarioDescription:
          'A 128GB RAM write-heavy server runs smoothly for 25 seconds, then freezes all disk writes for 4 seconds straight. `dirty_bytes` was unbounded percentage-wise, causing massive periodic flushes.',
        mentalModelAnalogy:
          'Dirty pages are dishes piling up in the sink. Waiting until 20% of the kitchen is full (`dirty_ratio`) means an hour-long dishwashing freeze; flushing small batches continuously (`dirty_background_bytes`) keeps the sink clear.',
        underTheHoodNotes: [
          'Use byte-based caps (`vm.dirty_background_bytes` / `vm.dirty_bytes`) on large-RAM hosts instead of percentages.',
          'NVMe SSDs have deep hardware queues and usually prefer `none` scheduler; SATA/virtualized disks often use `mq-deadline`.',
          'Check active I/O scheduler per disk via `cat /sys/block/<dev>/queue/scheduler`.',
          'Watch `iostat -xz 1` (`%util`, `await`, `r_await`, `w_await`) to separate CPU wait from true disk saturation.'
        ],
        keyTakeaways: [
          'Cap `vm.dirty_background_bytes` and `vm.dirty_bytes` on large-memory DB servers.',
          'Use `iostat -xz 1` to measure disk latency (`await`), not just `%util`.',
          'Verify NVMe uses `none` (or `kyber`/`mq-deadline` depending on workload).'
        ],
        codeSample: {
          title: 'Dirty Page Caps & Disk Latency Checks',
          description: 'Prevent writeback storms and inspect NVMe I/O schedulers.',
          language: 'bash',
          code: `# Check current I/O scheduler for nvme0n1
cat /sys/block/nvme0n1/queue/scheduler

# Monitor per-disk latency (await in ms) and queue depth
iostat -xz 1 5

# Smooth writeback on high-RAM servers (/etc/sysctl.d/99-io.conf)
# vm.dirty_background_bytes = 67108864   # 64MB
# vm.dirty_bytes = 536870912             # 512MB`
        },
        quiz: [
          {
            id: 'q-io-1',
            question: 'Why are `vm.dirty_background_bytes` and `vm.dirty_bytes` preferred over percentage ratios on a 256GB RAM server?',
            options: [
              'Percentages are deprecated in Linux 6',
              '20% of 256GB is ~51GB of buffered writes, which causes huge stalls when flushed at once',
              'Bytes mode disables RAM caching',
              'It doubles NVMe clock speed'
            ],
            correctIndex: 1,
            explanation: 'Large percentages on huge-RAM machines allow tens of gigabytes of dirty pages to accumulate before writeback throttling kicks in.'
          },
          {
            id: 'q-io-2',
            question: 'Which I/O scheduler is typically default/optimal for fast PCIe NVMe SSDs?',
            options: ['cfq', 'none', 'noop-legacy', 'round-robin'],
            correctIndex: 1,
            explanation: 'NVMe devices handle thousands of parallel hardware queues internally, so `none` avoids redundant software queueing overhead.'
          }
        ],
        badgeReward: 'Writeback Maestro',
        playgroundType: 'sysctl'
      },
      {
        id: 'ebpf-perf-observability',
        title: 'Modern Observability: perf, eBPF & bpftrace',
        subtitle: 'Zero-instrumentation kernel telemetry in production',
        chapterId: 'ch-sysctl',
        level: 'Advanced',
        estimatedMinutes: 15,
        summary:
          'eBPF lets you run sandboxed, JIT-compiled programs inside the Linux kernel safely at near-zero overhead. Tools from `bcc` / `bpftrace` (`execsnoop`, `opensnoop`, `tcplife`, `biolatency`) answer questions `top` and `strace` never could.',
        realWorldScenarioTitle: 'The 50ms Short-Lived Process CPU Mystery',
        realWorldScenarioDescription:
          '`top` shows CPU at 80%, yet no long-running process in `top` accounts for it! Someone’s cron/sidecar is spawning and killing a Python script 20 times a second. `execsnoop-bpfcc` catches the exact culprit in 2 seconds.',
        mentalModelAnalogy:
          '`strace` stops every car at a tollbooth to read its trunk; `eBPF` is an overhead highway camera counting and measuring every car at 70 mph with zero traffic jam.',
        underTheHoodNotes: [
          'The in-kernel eBPF Verifier proves your probe cannot crash the kernel or loop infinitely before loading it.',
          '`execsnoop` hooks `execve()` to catch short-lived processes invisible to 1-second `top` snapshots.',
          '`biolatency` plots a real-time histogram of block I/O latency in microseconds.',
          '`perf top` samples CPU instruction pointers to show which C/Go/Rust/kernel function is burning cycles.'
        ],
        keyTakeaways: [
          'Use `execsnoop` for short-lived process storms and `opensnoop` for mystery file lookups.',
          'Use `perf top` when CPU is pegged and you need function-level flamegraphs.',
          'Prefer eBPF tools over `strace` on live production workloads.'
        ],
        codeSample: {
          title: 'eBPF & perf One-Liners',
          description: 'Catch short-lived spawns, trace slow file opens, and sample CPU functions.',
          language: 'bash',
          code: `# Catch short-lived processes invisible to top
sudo execsnoop-bpfcc

# Trace TCP connection lifespans and throughput
sudo tcplife-bpfcc

# One-line bpftrace: count syscalls by process name
sudo bpftrace -e 'tracepoint:raw_syscalls:sys_enter { @[comm] = count(); }'

# Live CPU hotspot sampling
sudo perf top -g`
        },
        quiz: [
          {
            id: 'q-ebpf-1',
            question: 'Why does eBPF safely trace production kernels without risking kernel panics?',
            options: [
              'It runs in a separate VM',
              'The in-kernel eBPF Verifier statically checks bounds, pointer safety, and termination before execution',
              'It only reads /var/log',
              'It pauses all CPUs first'
            ],
            correctIndex: 1,
            explanation: 'Before any eBPF bytecode loads, the kernel Verifier proves memory safety and bounded execution.'
          },
          {
            id: 'q-ebpf-2',
            question: 'CPU usage is high, yet `top` shows no single heavy process. Which tool catches rapid-fire short-lived processes?',
            options: ['df -h', 'execsnoop', 'chmod', 'lsblk'],
            correctIndex: 1,
            explanation: 'execsnoop hooks execve() in the kernel so every newly spawned process is logged even if it exits in 5ms.'
          }
        ],
        badgeReward: 'eBPF Wizard',
        playgroundType: 'sysctl'
      }
    ]
  },
  {
    id: 'ch-ssh-bash',
    number: 5,
    title: 'SSH Hardening, PKI & Automated Bash Tooling',
    subtitle: 'Locking the front door and writing scripts that never rm -rf /',
    description:
      'Harden OpenSSH with Ed25519 keys & ProxyJump, block brute-force bots with Fail2ban/auditd, manage TLS PKI with OpenSSL, write crash-safe Bash (`set -euo pipefail` + `trap`), and master `sed`/`awk`/`jq` pipelines.',
    level: 'Advanced',
    iconName: 'ShieldCheck',
    color: '#ef4444',
    gradient: 'from-rose-500 to-amber-600',
    topics: [
      {
        id: 'ssh-hardening-ed25519',
        title: 'SSH Hardening, Ed25519 Keys & Bastion ProxyJump',
        subtitle: 'Kill password auth and never forward your agent to untrusted hosts',
        chapterId: 'ch-ssh-bash',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'Port 22 on the public internet gets hammered by bots within 60 seconds of boot. Hardening `/etc/ssh/sshd_config.d/` with Ed25519 keys, `PasswordAuthentication no`, `PermitRootLogin no`, and `ProxyJump` (`-J`) eliminates credential brute-forcing.',
        realWorldScenarioTitle: 'The Compromised Bastion Agent Hijack',
        realWorldScenarioDescription:
          'An engineer used `ssh -A` (Agent Forwarding) into a shared jump box. A compromised root user on that jump box hijacked `$SSH_AUTH_SOCK` and used the engineer’s key to log into production DBs. `ProxyJump` (`-J`) fixes this completely.',
        mentalModelAnalogy:
          'Agent Forwarding (`-A`) hands your car keys to the valet. `ProxyJump` (`-J`) keeps your keys in your pocket and uses the valet only as a tunnel.',
        underTheHoodNotes: [
          'Generate Ed25519 keys (`ssh-keygen -t ed25519 -a 100`): shorter, faster, and stronger than 2048-bit RSA.',
          'ALWAYS keep a second active root/sudo SSH session open while testing `sshd -t && systemctl reload ssh`!',
          'Put custom hardening in `/etc/ssh/sshd_config.d/99-hardening.conf` and verify with `sshd -T`.',
          'Use `~/.ssh/config` `ProxyJump bastion` (`ssh -J`) instead of `ForwardAgent yes`.',
          'In cloud VMs (AWS, Azure, GCP), `cloud-init` reads instance metadata (`169.254.169.254` / IMDSv2) on first boot to inject your SSH public keys into `~/.ssh/authorized_keys`, mount ephemeral disks, and run bootstrap packages (`/var/log/cloud-init-output.log`).'
        ],
        keyTakeaways: [
          'Disable `PasswordAuthentication` and `PermitRootLogin` after verifying key login works.',
          'Prefer `ProxyJump` (`-J`) over `ForwardAgent` (`-A`).',
          'Always validate with `sudo sshd -t` before reloading `sshd`, and inspect `/var/log/cloud-init-output.log` when cloud VM provisioning fails.'
        ],
        codeSample: {
          title: 'Hardened sshd & Ed25519 ProxyJump',
          description: 'Generate Ed25519 keys, validate sshd config, and hop via ProxyJump.',
          language: 'bash',
          code: `# Generate strong Ed25519 key with 100 KDF rounds
ssh-keygen -t ed25519 -a 100 -C "ops@prod"

# /etc/ssh/sshd_config.d/99-hardening.conf:
# PermitRootLogin no
# PasswordAuthentication no
# PubkeyAuthentication yes
# AllowUsers deploy

# Always validate syntax before reload (keep current session open!)
sudo sshd -t && sudo systemctl reload ssh

# Hop through bastion without ForwardAgent risks
ssh -J deploy@bastion.example.com deploy@10.0.2.15`
        },
        quiz: [
          {
            id: 'q-ssh-1',
            question: 'Why is `ProxyJump` (`ssh -J`) safer than `ForwardAgent yes` (`ssh -A`)?',
            options: [
              'ProxyJump skips encryption on the inner hop',
              'ProxyJump keeps your private SSH agent socket local instead of exposing it on the bastion host',
              'ForwardAgent only works with passwords',
              'ProxyJump disables host key checking'
            ],
            correctIndex: 1,
            explanation: 'With ProxyJump, your client opens an end-to-end encrypted channel through the bastion; the bastion never sees your SSH agent socket.'
          },
          {
            id: 'q-ssh-2',
            question: 'Which command checks `/etc/ssh/sshd_config` for syntax errors before you reload SSH?',
            options: ['ssh --lint', 'sshd -t', 'systemctl test ssh', 'ssh-keygen -t'],
            correctIndex: 1,
            explanation: 'sshd -t runs configuration test mode and exits non-zero if any directive is invalid.'
          }
        ],
        badgeReward: 'SSH Locksmith',
        playgroundType: 'bash'
      },
      {
        id: 'fail2ban-knockd-auditd',
        title: 'Intrusion Defense: Fail2ban, Unattended Upgrades & auditd',
        subtitle: 'Auto-banning brute-force IPs and recording who touched /etc/shadow',
        chapterId: 'ch-ssh-bash',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'Fail2ban watches `journald` / `/var/log/auth.log` and dynamically bans repeat offenders in `nftables`. Meanwhile, `auditd` records kernel-level tamper-evident audit trails of sensitive file writes and privilege escalations.',
        realWorldScenarioTitle: 'Who Edited /etc/sudoers at 4 AM?',
        realWorldScenarioDescription:
          'A suspicious sudo rule appears on a production host. `mtime` only tells you *when* it changed, not *who* or *which binary* changed it. An `auditd` watch rule (`-w /etc/sudoers -p wa -k sudo_changes`) names the exact UID and command.',
        mentalModelAnalogy:
          'Fail2ban is the automated bouncer throwing out anyone who tries 5 wrong keys; `auditd` is the bank vault security camera recording every badge swipe.',
        underTheHoodNotes: [
          'Configure Fail2ban in `/etc/fail2ban/jail.local` (never edit `jail.conf`, which upgrades overwrite).',
          'Set `backend = systemd` on modern distros without `/var/log/auth.log` (e.g., Debian 12+ / Ubuntu 24.04 with pure journald).',
          '`auditctl -w /etc/passwd -p wa -k identity` logs write/attribute changes and tags them for `ausearch -k identity`.',
          'Mandatory Access Control (MAC) — SELinux (RHEL/Fedora) & AppArmor (Ubuntu/Debian) — enforces kernel policy *above* chmod/chown! That is why a service can fail with `Permission Denied` even on a `chmod 777` directory if its SELinux context (`ls -Z`) or AppArmor profile (`aa-status`) blocks it. Fix contexts with `restorecon -Rv /path`, never disable SELinux permanently!',
          'Enable `unattended-upgrades` (Debian/Ubuntu) or `dnf-automatic` (RHEL) for automatic security patches.'
        ],
        keyTakeaways: [
          'Use `fail2ban-client status sshd` to inspect active bans and unban accidental lockouts.',
          'Configure `jail.local`, never `jail.conf`.',
          'When `chmod 777` still gives Permission Denied, check MAC denials (`ausearch -m avc` / `restorecon -Rv` for SELinux, `aa-status` for AppArmor).'
        ],
        codeSample: {
          title: 'Fail2ban Status & auditd File Watch',
          description: 'Inspect banned IPs and watch sensitive auth files with auditd.',
          language: 'bash',
          code: `# Check Fail2ban jail status & unban an IP if needed
sudo fail2ban-client status sshd
sudo fail2ban-client set sshd unbanip 203.0.113.42

# Add temporary auditd watch on /etc/sudoers (persist in /etc/audit/rules.d/)
sudo auditctl -w /etc/sudoers -p wa -k sudoers_watch

# Search audit logs by key
sudo ausearch -k sudoers_watch -i`
        },
        quiz: [
          {
            id: 'q-sec-1',
            question: 'Where should you place custom Fail2ban overrides so package updates do not wipe them?',
            options: ['/etc/fail2ban/jail.conf', '/etc/fail2ban/jail.local', '/var/lib/fail2ban/rules', '/etc/ufw/fail2ban.conf'],
            correctIndex: 1,
            explanation: 'Fail2ban reads jail.conf first and merges jail.local on top; package upgrades never overwrite jail.local.'
          },
          {
            id: 'q-sec-2',
            question: 'What does `auditctl -w /etc/sudoers -p wa` monitor?',
            options: [
              'Only read attempts',
              'Write (w) and attribute (a) changes to /etc/sudoers',
              'Network packets to port 22',
              'Disk space usage'
            ],
            correctIndex: 1,
            explanation: '-p wa watches for writes (w) and attribute/permission/ownership changes (a).'
          }
        ],
        badgeReward: 'Audit Guardian',
        playgroundType: 'bash'
      },
      {
        id: 'tls-pki-openssl-ca',
        title: 'TLS, X.509 PKI & OpenSSL Debugging',
        subtitle: 'Fixing certificate chain errors and verifying expiry in 5 seconds',
        chapterId: 'ch-ssh-bash',
        level: 'Advanced',
        estimatedMinutes: 15,
        summary:
          'Every internal mTLS service, webhook, and HTTPS endpoint relies on X.509 certificates, SANs (Subject Alternative Names), and trust stores (`/etc/ssl/certs`). `openssl s_client` and `openssl x509` decode any broken cert chain instantly.',
        realWorldScenarioTitle: 'Works in Chrome, Fails in curl!',
        realWorldScenarioDescription:
          'Chrome loads your site with a green padlock, but `curl` and backend Go services fail with `unable to verify the first certificate`. The server sent the leaf cert without the intermediate CA; Chrome cached the intermediate, while Linux `curl` did not.',
        mentalModelAnalogy:
          'A TLS chain is a letter of recommendation: Leaf Cert -> signed by Intermediate CA -> signed by trusted Root CA in `/etc/ssl/certs`. Missing the middle letter breaks strict verifiers.',
        underTheHoodNotes: [
          'Modern TLS ignores `CN` (Common Name) and validates `SAN` (Subject Alternative Name) strictly.',
          'Fullchain order matters: leaf certificate first, then intermediate CA(s) — never include the private key in `fullchain.pem`!',
          'Add custom internal Root CAs to `/usr/local/share/ca-certificates/*.crt` and run `sudo update-ca-certificates` (Debian/Ubuntu) or `update-ca-trust` (RHEL).',
          'Check live remote cert expiry and chain with `openssl s_client -connect host:443 -servername host`.'
        ],
        keyTakeaways: [
          'Always pass `-servername <host>` (SNI) to `openssl s_client` or you may receive the default vhost cert.',
          'Serve `fullchain.pem` (leaf + intermediates), not just `cert.pem`.',
          'Verify private key matches cert by comparing modulus/pubkey hashes.'
        ],
        codeSample: {
          title: 'OpenSSL Certificate & Chain Diagnostics',
          description: 'Inspect remote SNI certificates, dates, SANs, and local PEM files.',
          language: 'bash',
          code: `# Inspect remote TLS cert chain & expiry with SNI
echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null \
  | openssl x509 -noout -subject -issuer -dates

# Inspect local certificate SANs and validity
openssl x509 -in /etc/ssl/certs/app.crt -noout -text | grep -A2 "Subject Alternative Name"

# Install an internal Root CA into system trust store (Debian/Ubuntu)
sudo cp internal-ca.crt /usr/local/share/ca-certificates/
sudo update-ca-certificates`
        },
        quiz: [
          {
            id: 'q-tls-1',
            question: 'Browsers open your HTTPS site fine, but `curl` fails with `unable to verify the first certificate`. What is missing?',
            options: [
              'Port 80 redirect',
              'The intermediate CA certificate in the server’s certificate chain (fullchain.pem)',
              'TLS 1.3 support',
              'DNS AAAA record'
            ],
            correctIndex: 1,
            explanation: 'Browsers often fetch/cache missing intermediates via AIA; CLI clients require the server to send the full chain.'
          },
          {
            id: 'q-tls-2',
            question: 'Why must you pass `-servername example.com` to `openssl s_client -connect example.com:443`?',
            options: [
              'To enable DNS lookup',
              'To send the SNI header so shared-IP servers return the right virtual-host certificate',
              'To print the private key',
              'To skip verification'
            ],
            correctIndex: 1,
            explanation: 'Server Name Indication (SNI) tells the TLS server which domain’s certificate to present during the handshake.'
          }
        ],
        badgeReward: 'PKI Cryptographer',
        playgroundType: 'bash'
      },
      {
        id: 'bash-strict-mode-traps',
        title: 'Crash-Safe Bash: Strict Mode, Quoting & Cleanup Traps',
        subtitle: 'How one unquoted empty variable almost deleted /',
        chapterId: 'ch-ssh-bash',
        level: 'Intermediate',
        estimatedMinutes: 15,
        summary:
          'Default Bash happily ignores failed commands, expands unset variables to empty strings, and word-splits filenames with spaces. Adding `set -euo pipefail`, quoting `"$VAR"`, and registering `trap cleanup EXIT` turns brittle shell scripts into reliable ops tools.',
        realWorldScenarioTitle: 'The Unset Variable Wipeout',
        realWorldScenarioDescription:
          'A deploy script runs `rm -rf $BUILD_DIR/*`. Because `BUILD_DIR` was unset due to a typo, Bash expanded it to `rm -rf /*`. With `set -u` (`nounset`), Bash aborts before executing a single `rm`.',
        mentalModelAnalogy:
          '`set -euo pipefail` is putting guardrails, seatbelts, and an emergency brake on a chainsaw. `trap ... EXIT` is the dead-man’s switch that cleans up temp files even if you hit Ctrl+C.',
        underTheHoodNotes: [
          '`-e` (`errexit`): exit if a command fails; `-u` (`nounset`): error on unset variables; `-o pipefail`: fail a pipeline if *any* stage fails, not just the last.',
          'Always quote expansions (`"$file"`, `"${arr[@]}"`) and use `[[ ... ]]` instead of `[ ... ]` in Bash.',
          'Create temp files with `mktemp -d` and remove them inside `trap "rm -rf \"$TMP_DIR\"" EXIT`.',
          'Run `shellcheck myscript.sh` in CI — it catches 95% of Bash footguns before they ever touch production.'
        ],
        keyTakeaways: [
          'Start automation scripts with `#!/usr/bin/env bash` and `set -euo pipefail`.',
          'Use `trap cleanup EXIT` with `mktemp` for guaranteed temp-file cleanup.',
          'Lint every script with `shellcheck`.'
        ],
        codeSample: {
          title: 'Production-Safe Bash Script Template',
          description: 'Strict mode, safe temp directory, trap cleanup, and quoted variables.',
          language: 'bash',
          code: `#!/usr/bin/env bash
set -euo pipefail
IFS=$'\n\t'

TMP_DIR="$(mktemp -d)"
cleanup() {
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT

TARGET_DIR="\${1:?Usage: $0 <target-dir>}"
echo "Safely processing \"$TARGET_DIR\" using \"$TMP_DIR\""`
        },
        quiz: [
          {
            id: 'q-bash-1',
            question: 'What does `set -o pipefail` fix in a Bash pipeline like `pg_dump db | gzip > out.gz`?',
            options: [
              'It speeds up gzip',
              'It causes the pipeline to return a non-zero exit code if `pg_dump` fails, instead of hiding behind gzip’s 0',
              'It runs stages in parallel',
              'It ignores stderr'
            ],
            correctIndex: 1,
            explanation: 'Without pipefail, Bash only reports the exit code of the final command (gzip), masking upstream failures.'
          },
          {
            id: 'q-bash-2',
            question: 'Which `set` flag prevents `rm -rf "$UNSET_VAR/"*` from silently expanding an unset variable to `/`?',
            options: ['set -x', 'set -u', 'set -f', 'set -v'],
            correctIndex: 1,
            explanation: 'set -u (nounset) treats referencing an unset variable as an immediate fatal error.'
          }
        ],
        badgeReward: 'Shell Ironclad',
        playgroundType: 'bash'
      },
      {
        id: 'sed-awk-jq-text-pipelines',
        title: 'Text & JSON Pipelines: grep/rg, sed, awk & jq',
        subtitle: 'Turning 500MB of messy logs into answers in 1 second',
        chapterId: 'ch-ssh-bash',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary:
          'Linux pipes turn small single-purpose tools into an instant data engine: `grep`/`rg` filters lines, `awk` slices columns and sums numbers, `sed` transforms text streams, and `jq` queries structured JSON logs without writing a Python script.',
        realWorldScenarioTitle: 'Finding the Top 5 Erroring IPs in 2GB of Logs',
        realWorldScenarioDescription:
          'An API is getting hammered. Instead of downloading a 2GB JSON access log to your laptop, you stream it through `jq` + `sort` + `uniq -c` on the server and spot the exact offending IP and endpoint in 3 seconds.',
        mentalModelAnalogy:
          'Think of a Unix pipeline as an assembly line: `grep` throws out irrelevant boxes, `awk`/`jq` pulls out the exact part number, and `sort | uniq -c` stacks and counts them.',
        underTheHoodNotes: [
          'Always `sort` before `uniq -c` — `uniq` only collapses *adjacent* duplicate lines!',
          'In `awk`, `$1`, `$2`, `$NF` reference columns (whitespace-delimited by default; `-F,` for CSV).',
          'Use `sed -i.bak` when editing files in-place if you want an automatic backup before modifying.',
          'Never parse JSON with `grep`/`sed` if `jq` is available (`jq -r ".level == \"error\""`).'
        ],
        keyTakeaways: [
          '`sort | uniq -c | sort -rn | head` is the universal top-N frequency counter.',
          '`awk` excels at column extraction, filtering, and summing totals (`{sum += $NF} END {print sum}`).',
          '`jq -r` extracts clean raw strings from JSON logs and API responses.'
        ],
        codeSample: {
          title: 'Log Triage with awk, sort, uniq & jq',
          description: 'Find top client IPs hitting 500s in Nginx logs and query JSON logs with jq.',
          language: 'bash',
          code: `# Top 5 IPs causing HTTP 5xx errors in Nginx access log
awk '$9 >= 500 {print $1}' /var/log/nginx/access.log \
  | sort | uniq -c | sort -rn | head -n 5

# Extract timestamp and message for errors from JSON logs
jq -r 'select(.level=="error") | "\(.ts) \(.service): \(.msg)"' app.jsonl

# Safe in-place config edit with backup
sed -i.bak 's/^#Port 22/Port 22/' /etc/ssh/sshd_config`
        },
        quiz: [
          {
            id: 'q-pipe-1',
            question: 'Why must you run `sort` BEFORE `uniq -c` when counting frequencies?',
            options: [
              'uniq refuses to run without sort',
              'uniq only counts and collapses adjacent identical lines',
              'sort removes blank lines automatically',
              'uniq -c only works on numbers'
            ],
            correctIndex: 1,
            explanation: 'uniq compares each line only to its immediate neighbor, so identical lines scattered across a file must be sorted together first.'
          },
          {
            id: 'q-pipe-2',
            question: 'In `jq`, what does the `-r` (`--raw-output`) flag do?',
            options: [
              'Reverses array order',
              'Outputs raw strings without surrounding JSON double-quotes',
              'Reads recursively',
              'Repairs malformed JSON'
            ],
            correctIndex: 1,
            explanation: '-r strips JSON quotes from string values so they can be passed cleanly to Bash variables or xargs.'
          }
        ],
        badgeReward: 'Pipeline Alchemist',
        playgroundType: 'bash'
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
