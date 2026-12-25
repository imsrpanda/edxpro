---
title: "Linux Production Debugging: systemd, cgroups, OOM Kills & Disk I/O"
category: "Linux"
date: "2026-12-25"
readTime: "8 min read"
excerpt: "Diagnose crashing Linux services calmly using journalctl, systemd unit hardening, cgroup memory limits, dmesg OOM-killer logs, and iostat/df inode checks."
subdomainUrl: "https://linux.edxpro.in"
tags: ["linux", "systemd", "devops", "debugging", "troubleshooting"]
---

## The Core Mental Model: Ask the Kernel What Actually Killed Your Process

When a Linux server or container misbehaves in production—a service restarts every two minutes, writes fail with *"No space left on device"* even though `df -h` shows 40% free, or latency suddenly spikes—panicking and blindly restarting the box destroys the exact forensic clues you need to fix the root cause permanently.

Calm Linux debugging starts with knowing **which subsystem owns the evidence**:
- **`systemd` & `journalctl`** record why a managed service started, exited, or restarted (exit codes, signals, stdout/stderr timestamps).
- **Kernel ring buffer (`dmesg`) & `cgroups`** reveal silent hardware faults and **OOM (Out-Of-Memory) kills** when a process hits its container or unit memory ceiling and gets terminated immediately with `SIGKILL` (exit code **`137`**).
- **Filesystem metadata (`df -h` vs. `df -i`) & open handles (`lsof +L1`)** expose exhausted inodes or deleted log files still pinned open by a running process.

Following that disciplined checklist turns mysterious 2 AM outages into predictable, repeatable five-minute investigations.

## A Realistic Production Scenario: Exit Code 137 & the Ghost Disk Full Error

Consider an API host that began throwing two unrelated alarms overnight. First, the primary Python worker kept restarting every fifteen minutes with zero Python traceback in application logs—just an abrupt restart inside `systemd`. Second, a neighboring logging agent refused to write new files with `ENOSPC: No space left on device`, even though `df -h` cheerfully reported 18 GB of free disk space.

Checking `journalctl -u worker.service -n 50` alongside `dmesg -T | grep -i oom` immediately revealed the first culprit: the worker hit its `MemoryMax=1G` cgroup limit during a batch CSV export, triggering the kernel OOM killer (`Killed process ... anon-rss:1048576kB`, exit status `137`). Meanwhile, running `df -i` exposed the second culprit: a runaway job had generated millions of tiny session files inside `/tmp`, hitting **100% inode exhaustion** even though total byte usage stayed low.

## Before and After: Blind Restarts vs. Forensic Linux Triage Commands

Notice how four concise, read-only commands isolate exit codes, OOM events, inode exhaustion, and unlinked open files in under thirty seconds.

```bash
# 1. Inspect service exit status, restart count & recent logs (never guess!)
systemctl status worker.service --no-pager
journalctl -u worker.service --since "1 hour ago" -n 100 --no-pager

# 2. Check if the Linux kernel OOM killer terminated the process (exit code 137)
dmesg -T | grep -iE "killed process|out of memory|oom-kill"

# 3. Check BOTH disk byte usage AND inode exhaustion
df -h && df -i

# 4. Find large deleted files still held open by a running daemon
lsof +L1 | head -n 20
```

Look closely at step 4 (`lsof +L1`). A classic Linux surprise occurs when someone runs `rm /var/log/app.log` to free disk space while the application still holds that file descriptor open. The filename disappears from `ls`, yet Linux does **not** reclaim the underlying disk blocks until the process closes the descriptor (via log rotation `SIGHUP`/`copytruncate` or a clean reload).

## Common Pitfalls and Debugging Tips

**1. Confusing `SIGKILL` (exit 137) with an application crash.** When a process receives `128 + 9 = 137`, it never gets a chance to run `try/finally`, flush buffers, or print a stack trace. Whenever you see exit code `137` in `systemd` or Docker/Kubernetes, check kernel OOM logs and cgroup memory limits (`MemoryMax` / container limit) *first* before hunting through application exceptions.

**2. Running `rm -rf` on huge logs instead of truncating or configuring `logrotate`.** Deleting an actively written log file hides it without releasing disk blocks. To reclaim space immediately without restarting a critical service, use `truncate -s 0 /var/log/app.log` (or `: > /var/log/app.log`) and fix `logrotate` afterward so the file rotates safely on schedule.

**3. Forgetting systemd restart backoff & hardening directives.** A bare unit file without `Restart=on-failure`, `RestartSec=5s`, or resource caps lets a crashing worker hammer the CPU in a tight loop or consume every byte of host RAM. Adding `MemoryMax=` and `CPUQuota=` isolates noisy services cleanly using kernel cgroups v2.

**4. Looking only at total CPU % instead of load average and I/O wait (`%iowait`).** A server can sit at a low user CPU percentage while feeling completely frozen because disks are saturated. Running `vmstat 1 5` or `iostat -xz 1` immediately separates **CPU-bound saturation** from **disk I/O stalls** (look at the `wa` column and high `%util` / `await` latency).

**5. Granting broad permissions with `chmod 777` to silence access errors.** Always inspect exact ownership and modes (`ls -la`, `namei -l /path/to/file`) or check SELinux/AppArmor audit logs before touching permissions. World-writable directories create immediate privilege-escalation risks on multi-user or containerized hosts.

## Comparison: Common Outage Symptom vs. Exact Linux Diagnostic Tool

| Production Symptom | First Command to Run | Root Cause It Exposes |
| --- | --- | --- |
| Service restarts with no traceback | `dmesg -T \| grep -i oom` | Kernel OOM kill (exit code `137`) |
| `ENOSPC` despite free `df -h` bytes | `df -i` | 100% inode exhaustion from tiny files |
| `df -h` high after deleting logs | `lsof +L1` | Unlinked file still held open by daemon |
| Slow server despite low CPU `%us` | `vmstat 1 5` / `iostat -xz 1` | Heavy disk `%iowait` or swap thrashing |
| Unit fails immediately on boot | `journalctl -u <svc> -b` | Missing env var, bad ExecStart, or port conflict |

## Hardening a Production `systemd` Service Unit

Once you stabilize an incident, encode protection straight into the service's `systemd` unit file. Combine `Restart=on-failure` and `RestartSec=5s` with explicit `MemoryMax=1G` (so one runaway batch job cannot take down neighboring daemons on the same VM) and `StandardOutput=journal` so logs rotate automatically through `journald` with zero unbounded flat files. Running `systemd-analyze verify /etc/systemd/system/worker.service` validates syntax before you reload with `systemctl daemon-reload`, ensuring your next deployment boots cleanly and degrades predictably under pressure.

## Master Linux Internals & Troubleshooting Hands-On

To explore interactive process trees, file-descriptor & inode diagrams, cgroups v2 resource limits, `systemd` lifecycle state machines, and shell pipeline labs, visit the **[Linux Interactive Studio](https://linux.edxpro.in)** on edxpro.in.

## Frequently Asked Questions

**Why does Linux use `137` for an OOM kill?**
By POSIX shell convention, a process terminated by a signal reports exit code `128 + signal_number`. The Linux OOM killer sends `SIGKILL` (signal `9`), producing `128 + 9 = 137`.

**How can I safely limit `journalctl` disk growth on a small VM?**
Configure `SystemMaxUse=500M` in `/etc/systemd/journald.conf` and restart `systemd-journald`, or run `journalctl --vacuum-size=500M` to trim older compressed journal archives immediately without interrupting live services.

**What is the difference between `kill -15` (`SIGTERM`) and `kill -9` (`SIGKILL`)?**
`SIGTERM` (`15`) politely asks a process to close database pools, finish in-flight requests, and exit gracefully. `SIGKILL` (`9`) instructs the kernel to terminate the process instantly with zero cleanup—always try `SIGTERM` first and reserve `SIGKILL` strictly for hung processes.
