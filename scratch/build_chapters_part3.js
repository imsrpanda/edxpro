const fs = require('fs');

const chaptersPart3 = [
  // CHAPTER 4
  {
    id: 'concurrency-virtual-threads',
    number: 4,
    title: 'Concurrency, Multithreading & Virtual Threads (Project Loom)',
    subtitle: 'From JMM happens-before, CAS locks & CompletableFuture to 1,000,000 Virtual Threads',
    description: 'Master concurrent Java: CPU cache coherence, volatile visibility, Lock-free algorithms, ThreadPoolExecutor tuning, CompletableFuture DAGs, and Project Loom Virtual Threads.',
    level: 'Master',
    iconName: 'Zap',
    color: '#8b5cf6',
    gradient: 'from-violet-500 to-purple-600',
    topics: [
      {
        id: 'jmm-volatile-happens-before',
        title: 'Thread Fundamentals, Java Memory Model (JMM) & volatile',
        subtitle: 'CPU cache coherence, instruction reordering, and happens-before guarantees',
        chapterId: 'concurrency-virtual-threads',
        level: 'Advanced',
        estimatedMinutes: 24,
        summary: 'Explore the Java Memory Model (JMM): how multi-core CPUs use L1/L2/L3 hardware caches, why instruction reordering causes stale reads, and how volatile variables establish happens-before relationships to guarantee cross-thread visibility.',
        realWorldScenarioTitle: 'The Infinite Loop Bug in Multi-Core Production Server',
        realWorldScenarioDescription: 'A worker thread checked a boolean flag (while (!stopped) { ... }). On a dual-socket 64-core server, the thread spun infinitely in a 100% CPU loop even after another thread set stopped = true. The variable was cached in the worker CPU L1 register. Adding the volatile keyword established a memory barrier and resolved the issue immediately.',
        mentalModelAnalogy: 'Imagine two accountants working in separate soundproof glass offices with individual whiteboards (CPU L1 cache). If accountant A changes a number on their whiteboard, accountant B has no idea until accountant A copies it to the central shared bulletin board (RAM) using a volatile megaphone.',
        underTheHoodNotes: [
          'The JMM defines valid compiler and hardware reorderings; CPUs can reorder reads and writes unless restricted by memory barriers.',
          'volatile emits CPU memory barriers: StoreStore and StoreLoad barriers on writes, LoadLoad and LoadStore on reads.',
          'volatile guarantees visibility and ordering, but NOT atomicity (e.g. volatile count++ is still NOT thread-safe).',
          'Happens-before rule: A write to a volatile variable happens-before every subsequent read of that same variable.'
        ],
        keyTakeaways: [
          'Use volatile for single-writer state flags, double-checked locking, and status triggers.',
          'Never use volatile for compound read-modify-write operations (like count++); use AtomicInteger instead.',
          'Synchronized blocks provide both mutual exclusion (atomicity) and memory visibility.'
        ],
        codeSample: {
          title: 'Volatile State Flag & Thread-Safe Double-Checked Locking',
          description: 'Safe lazy singleton initialization using volatile and synchronization barriers.',
          language: 'java',
          code: `package com.edxpro.concurrency;

public class DoubleCheckedLocking {
    // volatile is mandatory here! Prevents CPU instruction reordering where
    // the reference is published before the constructor finishes allocating fields.
    private static volatile DoubleCheckedLocking instance;

    private final String connectionString;

    private DoubleCheckedLocking() {
        this.connectionString = "jdbc:postgresql://db.enterprise.internal:5432/core";
    }

    public static DoubleCheckedLocking getInstance() {
        DoubleCheckedLocking localRef = instance;
        if (localRef == null) {
            synchronized (DoubleCheckedLocking.class) {
                localRef = instance;
                if (localRef == null) {
                    instance = localRef = new DoubleCheckedLocking();
                }
            }
        }
        return localRef;
    }
}`
        },
        quiz: [
          {
            id: 'q-jmm-1',
            question: 'Why is volatile count++ not thread-safe in Java?',
            options: [
              'Because volatile is only supported on boolean variables',
              'Because count++ consists of 3 distinct bytecode operations (read, increment, write), and other threads can interleave between them',
              'Because the JVM disables volatile in production mode',
              'Because volatile prevents numbers from increasing'
            ],
            correctIndex: 1,
            explanation: 'count++ is a compound read-modify-write operation (getfield, iadd, putfield). volatile guarantees visibility of writes, but not atomic mutual exclusion during the calculation.'
          },
          {
            id: 'q-jmm-2',
            question: 'What is the purpose of the happens-before relationship in the Java Memory Model?',
            options: [
              'It defines time zones for thread execution',
              'It defines the formal guarantee that memory writes by one action are visible to a subsequent read action in another thread',
              'It ensures threads start in chronological order',
              'It optimizes database queries'
            ],
            correctIndex: 1,
            explanation: 'Happens-before is the formal contract in JMM. If action A happens-before action B, the memory mutations caused by A are guaranteed to be observable by B.'
          },
          {
            id: 'q-jmm-3',
            question: 'What CPU instruction is typically emitted when writing to a volatile field on x86 processors?',
            options: [
              'mov with a lock prefix or mfence (memory barrier)',
              'nop',
              'sleep',
              'call_exit'
            ],
            correctIndex: 0,
            explanation: 'On x86 architectures, volatile writes emit a lock-prefixed instruction or mfence barrier, flushing the CPU store buffer into L3 cache/RAM.'
          }
        ],
        badgeReward: 'JMM Memory Barrier Master',
        playgroundType: 'jmm-visualizer'
      },
      {
        id: 'cas-locks-stamped-lock',
        title: 'Locks, Atomics & Non-Blocking Algorithms',
        subtitle: 'Compare-And-Swap (CAS), ReentrantLock, and StampedLock optimistic reads',
        chapterId: 'concurrency-virtual-threads',
        level: 'Master',
        estimatedMinutes: 26,
        summary: 'Master lock-free and lock-based synchronization: hardware Compare-And-Swap (CAS) instructions in AtomicInteger and VarHandle, avoiding lock convoys with ReentrantLock, and maximizing read throughput with StampedLock optimistic reads.',
        realWorldScenarioTitle: 'Lock Contention Bottleneck in Metrics Aggregator',
        realWorldScenarioDescription: 'A high-throughput API gateway processing 50,000 req/sec saw latency jump from 2ms to 400ms under load. A synchronized block protecting a request counter created severe thread convoying. Replacing it with LongAdder (which stripes counters across CPU cache lines) eliminated lock contention completely.',
        mentalModelAnalogy: 'Synchronized locks are like a single restroom key at a busy gas station: Only one person can enter at a time while a long line waits outside. CAS atomics are like a digital counter that anyone can increment concurrently without locking the door.',
        underTheHoodNotes: [
          'CAS maps directly to hardware CPU instructions like CMPXCHG on x86, enabling lock-free progress.',
          'LongAdder stripes increments across internal Cell[] slots to avoid cache line contention between CPU cores under high load.',
          'ReentrantLock supports fairness policies, tryLock() timeouts, and multiple Condition queues.',
          'StampedLock provides optimistic reads with validate(stamp), allowing readers to run without acquiring any lock if no write occurs.'
        ],
        keyTakeaways: [
          'Use LongAdder instead of AtomicLong for high-throughput write-heavy counters.',
          'Use StampedLock optimistic reads for read-heavy cache lookups where writes are rare.',
          'Always call lock.unlock() in a finally block immediately following lock.lock().'
        ],
        codeSample: {
          title: 'High-Performance Optimistic Reading with StampedLock',
          description: 'Safe optimistic read without blocking concurrent writers.',
          language: 'java',
          code: `package com.edxpro.locks;

import java.util.concurrent.locks.StampedLock;

public class OptimisticCoordinateHolder {
    private double x, y;
    private final StampedLock sl = new StampedLock();

    public void move(double deltaX, double deltaY) {
        long stamp = sl.writeLock();
        try {
            x += deltaX;
            y += deltaY;
        } finally {
            sl.unlockWrite(stamp);
        }
    }

    public double distanceFromOrigin() {
        // 1. Attempt optimistic read (Acquires ZERO lock!)
        long stamp = sl.tryOptimisticRead();
        double currentX = x;
        double currentY = y;

        // 2. Validate if a writer intervened during our read
        if (!sl.validate(stamp)) {
            // Fallback: A write occurred! Upgrade to pessimistic read lock
            stamp = sl.readLock();
            try {
                currentX = x;
                currentY = y;
            } finally {
                sl.unlockRead(stamp);
            }
        }
        return Math.sqrt(currentX * currentX + currentY * currentY);
    }
}`
        },
        quiz: [
          {
            id: 'q-cas-1',
            question: 'Why is LongAdder significantly faster than AtomicLong under high write contention across multiple CPU cores?',
            options: [
              'Because LongAdder runs in 32-bit mode',
              'Because LongAdder maintains an array of counter cells striped across CPU cache lines, reducing false sharing and bus contention',
              'Because LongAdder does not guarantee accuracy',
              'Because LongAdder uses disk caching'
            ],
            correctIndex: 1,
            explanation: 'Under contention, LongAdder dynamically allocates Cell[] slots so threads increment different memory locations, summing them only when sum() is called.'
          },
          {
            id: 'q-cas-2',
            question: 'What is the key advantage of StampedLock optimistic reads over traditional ReentrantReadWriteLock?',
            options: [
              'Optimistic reads acquire no lock at all and do not block concurrent writers, validating the read stamp afterward',
              'StampedLock is reentrant',
              'StampedLock works across different JVMs',
              'StampedLock uses less memory'
            ],
            correctIndex: 0,
            explanation: 'tryOptimisticRead() acquires no lock and avoids updating reader count state, completely avoiding cache-coherence traffic between cores.'
          },
          {
            id: 'q-cas-3',
            question: 'What happens if a thread holding a ReentrantLock crashes without entering the finally { lock.unlock(); } block?',
            options: [
              'The JVM automatically unlocks it',
              'The lock remains acquired permanently, causing a deadlock for any other thread waiting on that lock',
              'The lock is converted to a read lock',
              'The operating system restarts the thread'
            ],
            correctIndex: 1,
            explanation: 'Explicit locks must always be released in a finally block; failing to do so causes permanent lock abandonment and deadlocks.'
          }
        ],
        badgeReward: 'Lock-Free Algorithm Guru',
        playgroundType: 'cas-simulator'
      },
      {
        id: 'thread-pool-completable-future',
        title: 'ThreadPoolExecutor & Asynchronous CompletableFuture DAGs',
        subtitle: 'Production executor tuning, work queues, and non-blocking reactive async graphs',
        chapterId: 'concurrency-virtual-threads',
        level: 'Advanced',
        estimatedMinutes: 24,
        summary: 'Deep dive into production thread pooling: core vs max pool size, saturation policies (CallerRunsPolicy vs AbortPolicy), work-stealing ForkJoinPool, and composing complex non-blocking asynchronous DAGs with CompletableFuture (thenApplyAsync, thenCombine, allOf).',
        realWorldScenarioTitle: 'The Silent Task Dropping & OutOfMemory Queue Disaster',
        realWorldScenarioDescription: 'An order processing service used Executors.newFixedThreadPool(10). Because fixed thread pools use an unbounded LinkedBlockingQueue, 2 million unhandled tasks accumulated during a partner database downtime, consuming 12GB of heap and triggering an OutOfMemoryError. Replacing it with a bounded ArrayBlockingQueue and CallerRunsPolicy restored resilience.',
        mentalModelAnalogy: 'A ThreadPool is like an emergency room triage: You have permanent doctors on staff (corePoolSize), specialist on-call doctors (maximumPoolSize), and a waiting room (workQueue). If the waiting room is full, you need a strict policy (rejection handler) rather than letting people pile up in the hallway until the building collapses.',
        underTheHoodNotes: [
          'Executors.newFixedThreadPool() uses an unbounded queue (Integer.MAX_VALUE), risking fatal OOM under load spikes.',
          'ThreadPoolExecutor lifecycle: NEW -> RUNNING -> SHUTDOWN -> STOP -> TIDYING -> TERMINATED.',
          'RejectedExecutionHandler policies: AbortPolicy (throws exception), CallerRunsPolicy (throttles caller by running on submitter thread), DiscardPolicy.',
          'CompletableFuture transforms callback hell into clean functional composition chains without blocking caller threads.'
        ],
        keyTakeaways: [
          'Never use Executors.newCachedThreadPool() or newFixedThreadPool() in production; always construct ThreadPoolExecutor explicitly with bounded queues.',
          'Use CallerRunsPolicy for graceful backpressure that naturally throttles incoming HTTP request ingestion.',
          'Always supply custom ExecutorService pools to CompletableFuture async stages; never let business logic pollute ForkJoinPool.commonPool().'
        ],
        codeSample: {
          title: 'Production Bounded ThreadPool & Asynchronous Fan-Out/Fan-In Pipeline',
          description: 'Constructing a resilient thread pool and joining parallel asynchronous tasks.',
          language: 'java',
          code: `package com.edxpro.async;

import java.util.concurrent.*;

public class CompletableFutureDAGDemo {
    public static void main(String[] args) {
        // Production-ready bounded thread pool with backpressure rejection
        ThreadPoolExecutor customExecutor = new ThreadPoolExecutor(
            4, 8, 60L, TimeUnit.SECONDS,
            new ArrayBlockingQueue<>(500),
            new ThreadPoolExecutor.CallerRunsPolicy()
        );

        // Asynchronous Fan-Out: Fetch user profile and credit score concurrently
        CompletableFuture<String> userTask = CompletableFuture.supplyAsync(
            () -> fetchUserData("usr_9981"), customExecutor
        );

        CompletableFuture<Integer> creditTask = CompletableFuture.supplyAsync(
            () -> fetchCreditScore("usr_9981"), customExecutor
        );

        // Fan-In: Combine both asynchronous results when both complete
        CompletableFuture<String> combinedDecision = userTask.thenCombineAsync(
            creditTask,
            (user, score) -> "Decision for " + user + ": Approved with Score " + score,
            customExecutor
        ).exceptionally(ex -> "Fallback: Manual Review Required (" + ex.getMessage() + ")");

        System.out.println(combinedDecision.join());
        customExecutor.shutdown();
    }

    private static String fetchUserData(String id) { return "Enterprise User " + id; }
    private static int fetchCreditScore(String id) { return 780; }
}`
        },
        quiz: [
          {
            id: 'q-tp-1',
            question: 'Why should Executors.newFixedThreadPool() be avoided in high-volume production applications?',
            options: [
              'Because it limits thread count to 1',
              'Because it creates an unbounded LinkedBlockingQueue (size 2 billion), which can consume all available heap and trigger an OutOfMemoryError under traffic spikes',
              'Because it does not support runnable tasks',
              'Because it runs slower than single threads'
            ],
            correctIndex: 1,
            explanation: 'newFixedThreadPool uses an unbounded queue. If tasks arrive faster than worker threads can process them, the queue grows infinitely until heap exhaustion triggers an OOM.'
          },
          {
            id: 'q-tp-2',
            question: 'What does ThreadPoolExecutor.CallerRunsPolicy do when the work queue is saturated?',
            options: [
              'It terminates the JVM process',
              'It forces the thread calling submit()/execute() to run the task itself, naturally slowing down ingestion and applying backpressure',
              'It silently deletes the oldest task',
              'It retries the task 3 times'
            ],
            correctIndex: 1,
            explanation: 'CallerRunsPolicy makes the submitting thread execute the task. This throttles incoming requests automatically because the caller is occupied executing work rather than submitting new tasks.'
          },
          {
            id: 'q-tp-3',
            question: 'Which CompletableFuture method joins two independent asynchronous stages and produces a combined result?',
            options: [
              'thenRun()',
              'thenCombineAsync()',
              'applyToEither()',
              'acceptEither()'
            ],
            correctIndex: 1,
            explanation: 'thenCombineAsync() takes another CompletionStage and a BiFunction merger, triggering execution as soon as both stages complete.'
          }
        ],
        badgeReward: 'Async Pipeline Architect',
        playgroundType: 'thread-pool-dag'
      },
      {
        id: 'virtual-threads-loom',
        title: 'Virtual Threads (Project Loom) & Structured Concurrency',
        subtitle: 'Running 1,000,000 concurrent threads with lightweight user-space continuations in Java 21+',
        chapterId: 'concurrency-virtual-threads',
        level: 'Master',
        estimatedMinutes: 28,
        summary: 'Revolutionize high-concurrency Java: how Project Loom Virtual Threads unmount from carrier threads during blocking I/O, how continuations work under the hood, avoiding thread pinning traps, and adopting Structured Concurrency with StructuredTaskScope.',
        realWorldScenarioTitle: 'Scaling from 2,000 to 500,000 Concurrent WebSockets',
        realWorldScenarioDescription: 'A legacy chat server using standard OS platform threads crashed due to OS thread memory limits at 3,500 active connections (-Xss1M consumed 3.5GB RAM). Migrating to Java 21 Virtual Threads (Thread.ofVirtual()) allowed 500,000 concurrent active WebSocket sessions on an ordinary 8-core, 4GB server with zero reactive framework complexity.',
        mentalModelAnalogy: 'Platform threads were like reserving an entire Boeing 747 airplane for a single passenger: when they slept at a hotel (blocked on I/O), the airplane sat on the runway burning fuel. Virtual Threads are like passengers traveling in regular seats; when you sleep, the airplane carries someone else, and you get re-assigned a seat instantly when you wake up.',
        underTheHoodNotes: [
          'Virtual threads are managed by the JVM, not the OS kernel; their stack frames are stored as ordinary objects on the JVM heap.',
          'When a virtual thread executes a blocking operation (socket read, JDBC query, sleep), it unmounts from its carrier thread (ForkJoinPool).',
          'Carrier threads are kept 100% busy executing runnable virtual threads.',
          'Thread Pinning Pitfall: If a virtual thread blocks inside a synchronized block or native method, it cannot unmount; replace synchronized with ReentrantLock!'
        ],
        keyTakeaways: [
          'Never pool virtual threads; create them fresh per task using Executors.newVirtualThreadPerTaskExecutor().',
          'Replace synchronized blocks protecting blocking I/O with ReentrantLock to avoid carrier thread pinning.',
          'Use StructuredTaskScope for coordinated multi-task operations to eliminate thread leaks and guarantee cancel-on-error.'
        ],
        codeSample: {
          title: 'Running 100,000 Virtual Threads & StructuredTaskScope Fan-Out',
          description: 'Spawning massive concurrent tasks and coordinated structured concurrency in Java 21.',
          language: 'java',
          code: `package com.edxpro.loom;

import java.time.Duration;
import java.util.concurrent.Executors;
import java.util.concurrent.StructuredTaskScope;

public class VirtualThreadLoomDemo {
    public static void main(String[] args) throws Exception {
        // 1. Spawning 100,000 Virtual Threads with zero thread memory exhaustion!
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 0; i < 100_000; i++) {
                final int taskId = i;
                executor.submit(() -> {
                    Thread.sleep(Duration.ofMillis(100)); // Unmounts from carrier thread!
                    return taskId;
                });
            }
        } // Auto-closes: awaits all 100,000 tasks cleanly

        System.out.println("Completed 100,000 virtual thread operations!");

        // 2. Structured Concurrency: If either subtask fails, cancel the other immediately!
        try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {
            StructuredTaskScope.Subtask<String> userSubtask = scope.fork(() -> "User_VIP_88");
            StructuredTaskScope.Subtask<String> orderSubtask = scope.fork(() -> "Order_ID_4021");

            scope.join();           // Wait for both subtasks
            scope.throwIfFailed();   // Propagate any exception

            System.out.printf("Structured Result: %s -> %s%n", 
                userSubtask.get(), orderSubtask.get());
        }
    }
}`
        },
        quiz: [
          {
            id: 'q-loom-1',
            question: 'What happens to a Java 21 Virtual Thread when it encounters a blocking operation like socket.read() or Thread.sleep()?',
            options: [
              'The underlying OS kernel thread freezes and waits',
              'The virtual thread yields and unmounts from its carrier thread, allowing the carrier thread to execute other virtual threads until I/O completes',
              'The virtual thread throws an InterruptedException',
              'The JVM restarts'
            ],
            correctIndex: 1,
            explanation: 'The JVM captures the virtual thread execution continuation and unmounts it from the carrier thread, freeing the carrier thread for other work.'
          },
          {
            id: 'q-loom-2',
            question: 'What causes "Thread Pinning" in Java Virtual Threads, preventing them from unmounting during blocking I/O?',
            options: [
              'Calling System.out.println()',
              'Executing blocking operations inside a synchronized block or calling native JNI methods',
              'Using records',
              'Running on Linux'
            ],
            correctIndex: 1,
            explanation: 'Because synchronized monitors are tied to OS thread stack addresses, blocking inside synchronized pins the virtual thread to its carrier thread. Use ReentrantLock instead.'
          },
          {
            id: 'q-loom-3',
            question: 'Should you pool Virtual Threads using a fixed ThreadPoolExecutor?',
            options: [
              'Yes, always pool them to save memory',
              'No, virtual threads are so lightweight (~few hundred bytes) that pooling is an anti-pattern; create them fresh per task using Executors.newVirtualThreadPerTaskExecutor()',
              'Yes, with a max pool size of 16',
              'Only when using Spring Boot'
            ],
            correctIndex: 1,
            explanation: 'Virtual threads are designed to be disposable and cheap. Pooling them adds unnecessary synchronization overhead and limits concurrency.'
          }
        ],
        badgeReward: 'Project Loom Master',
        playgroundType: 'virtual-threads-lab'
      }
    ]
  },

  // CHAPTER 5
  {
    id: 'modern-io-networking-protocols',
    number: 5,
    title: 'Modern I/O, Networking & High-Throughput HTTP',
    subtitle: 'From NIO.2 path channels and native HTTP/2 client to Jackson and Netty event-loops',
    description: 'Master enterprise I/O: NIO.2 Path channels, memory-mapped files, built-in java.net.http.HttpClient, serialization hazards vs Protobuf, and Netty non-blocking event-loop architectures.',
    level: 'Advanced',
    iconName: 'Network',
    color: '#3b82f6',
    gradient: 'from-blue-500 to-indigo-600',
    topics: [
      {
        id: 'nio2-path-channels',
        title: 'Java NIO.2, Path, Files & Asynchronous File Channels',
        subtitle: 'Zero-copy transfers, memory-mapped files, and directory event watching',
        chapterId: 'modern-io-networking-protocols',
        level: 'Intermediate',
        estimatedMinutes: 22,
        summary: 'Transition from legacy java.io.File to modern Java NIO.2: java.nio.file.Path, high-throughput FileChannel.transferTo() zero-copy transfers, MappedByteBuffer memory-mapped files, and Directory WatchService.',
        realWorldScenarioTitle: 'The 10GB File Ingestion High CPU & Memory Thrashing Incident',
        realWorldScenarioDescription: 'A telemetry service used legacy FileInputStream and byte[] arrays to parse a 10GB CSV dump, causing continuous GC pauses and heap thrashing. Migrating to MappedByteBuffer (memory-mapped file) mapped the file directly to OS virtual memory pages, reading at 2.4 GB/sec with zero heap allocation.',
        mentalModelAnalogy: 'Legacy java.io is like reading a giant book by photocopying one page at a time onto small index cards. Memory-mapped files (MappedByteBuffer) are like turning the book directly into a virtual glass window on your wall—you can look at any chapter instantly without moving paper.',
        underTheHoodNotes: [
          'Path is immutable and cross-platform; resolves symlinks and paths safely across Linux, macOS, and Windows.',
          'FileChannel.transferTo() invokes the Linux sendfile() kernel syscall, transferring bytes directly from page cache to network socket with zero CPU copying.',
          'ByteBuffer positions, limits, and capacities require explicit flip() to switch from writing to reading.',
          'WatchService listens to OS filesystem notifications (inotify on Linux, ReadDirectoryChangesW on Windows).'
        ],
        keyTakeaways: [
          'Never use legacy java.io.File in modern code; always use java.nio.file.Path and Files.',
          'Use FileChannel.transferTo() for downloading large static files to achieve kernel-level zero-copy speeds.',
          'Remember to call buffer.flip() before reading from a ByteBuffer after populating it.'
        ],
        codeSample: {
          title: 'Zero-Copy File Transfer & Memory-Mapped File Inspection',
          description: 'Transferring data between channels with zero-copy and reading memory-mapped bytes.',
          language: 'java',
          code: `package com.edxpro.nio;

import java.io.RandomAccessFile;
import java.nio.MappedByteBuffer;
import java.nio.channels.FileChannel;
import java.nio.file.Path;

public class NIOZeroCopyDemo {
    public static void main(String[] args) throws Exception {
        Path filePath = Path.of("large_dataset.bin");

        // Open read-only channel and map 100MB directly into virtual memory
        try (RandomAccessFile file = new RandomAccessFile(filePath.toFile(), "r");
             FileChannel channel = file.getChannel()) {
            
            long fileSize = channel.size();
            MappedByteBuffer mappedBuffer = channel.map(
                FileChannel.MapMode.READ_ONLY, 0, Math.min(fileSize, 100 * 1024 * 1024)
            );

            System.out.println("Mapped file into memory: " + mappedBuffer.capacity() + " bytes");
            if (mappedBuffer.hasRemaining()) {
                byte firstByte = mappedBuffer.get();
                System.out.printf("First byte: 0x%02X%n", firstByte);
            }
        }
    }
}`
        },
        quiz: [
          {
            id: 'q-nio-1',
            question: 'What does calling buffer.flip() do on a java.nio.ByteBuffer?',
            options: [
              'It clears all memory and fills it with zeroes',
              'It sets limit to the current position, resets position to 0, and prepares the buffer for reading',
              'It reverses the byte order from Big-Endian to Little-Endian',
              'It deletes the buffer from off-heap memory'
            ],
            correctIndex: 1,
            explanation: 'flip() is called when you finish putting bytes into a buffer and want to start getting (reading) them: it sets limit = position and position = 0.'
          },
          {
            id: 'q-nio-2',
            question: 'Why is FileChannel.transferTo() referred to as a "zero-copy" transfer mechanism?',
            options: [
              'Because it does not cost any money',
              'Because the OS kernel transfers bytes directly from filesystem page cache to target socket without copying data into user-space JVM heap',
              'Because it deletes the source file after transfer',
              'Because it only works on empty files'
            ],
            correctIndex: 1,
            explanation: 'Zero-copy uses kernel system calls (such as sendfile on Linux) so the data moves between OS buffers without being copied into application JVM memory.'
          },
          {
            id: 'q-nio-3',
            question: 'What modern interface replaces java.io.File across modern Java applications?',
            options: [
              'java.net.URI',
              'java.nio.file.Path and java.nio.file.Files',
              'java.util.Scanner',
              'java.lang.System'
            ],
            correctIndex: 1,
            explanation: 'NIO.2 Path and Files provide comprehensive, cross-platform, non-blocking, and symbolic-link aware filesystem operations.'
          }
        ],
        badgeReward: 'Zero-Copy Streamer',
        playgroundType: 'nio-buffer-lab'
      },
      {
        id: 'native-http-client-http2',
        title: 'Java Native HttpClient, HTTP/2 & WebSocket Streaming',
        subtitle: 'Built-in reactive HTTP engine with multiplexing and streaming body handlers',
        chapterId: 'modern-io-networking-protocols',
        level: 'Intermediate',
        estimatedMinutes: 20,
        summary: 'Explore the modern built-in java.net.http.HttpClient: replacing legacy Apache HttpClient and HttpURLConnection with native HTTP/2 multiplexing, asynchronous non-blocking futures, reactive stream body handlers, and full-duplex WebSockets.',
        realWorldScenarioTitle: 'The Apache HttpClient Connection Pool Depletion Outage',
        realWorldScenarioDescription: 'A microservice crashed when an upstream provider delayed responses. The legacy Apache PoolingHttpClientConnectionManager reached maxTotal=200 connections, blocking 4,000 caller threads. Replacing it with Java 21 native HttpClient and CompletableFuture async pipelines eliminated connection bottlenecks.',
        mentalModelAnalogy: 'Legacy HTTP/1.1 clients were like a one-lane toll bridge: Every vehicle had to wait for the car ahead to finish paying before crossing. Native HttpClient with HTTP/2 is like a multi-lane fiber-optic tunnel where hundreds of requests travel interleaved on a single TCP connection.',
        underTheHoodNotes: [
          'java.net.http.HttpClient supports HTTP/1.1, HTTP/2, and bidirectional WebSockets out of the box.',
          'sendAsync() returns CompletableFuture<HttpResponse<T>>, delegating I/O processing to the client thread pool.',
          'BodyHandlers (ofString, ofLines, ofByteArray, ofFile) handle streaming responses with backpressure.',
          'HTTP/2 multiplexes multiple bidirectional request streams over a single shared TCP socket connection.'
        ],
        keyTakeaways: [
          'Share a single instance of HttpClient across the entire application; it manages internal connection pools efficiently.',
          'Use HttpResponse.BodyHandlers.ofLines() to process massive NDJSON or event streams line-by-line without memory loading.',
          'Always set explicit connect and request timeouts (.timeout(Duration.ofSeconds(5))) to prevent hanging connections.'
        ],
        codeSample: {
          title: 'Asynchronous HTTP/2 Requests with Native HttpClient & Line Streaming',
          description: 'Executing non-blocking HTTP requests and streaming line responses in Java 21.',
          language: 'java',
          code: `package com.edxpro.http;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

public class ModernHttpClientDemo {
    // Reusable, thread-safe native client with HTTP/2 and connection pooling
    private static final HttpClient HTTP_CLIENT = HttpClient.newBuilder()
        .version(HttpClient.Version.HTTP_2)
        .connectTimeout(Duration.ofSeconds(5))
        .build();

    public static void main(String[] args) {
        HttpRequest request = HttpRequest.newBuilder()
            .uri(URI.create("https://api.github.com/zen"))
            .timeout(Duration.ofSeconds(3))
            .header("User-Agent", "edxpro-java-masterclass")
            .GET()
            .build();

        // Non-blocking asynchronous dispatch
        HTTP_CLIENT.sendAsync(request, HttpResponse.BodyHandlers.ofString())
            .thenApply(HttpResponse::body)
            .thenAccept(body -> System.out.println("GitHub Zen: " + body))
            .join(); // Await response for demo
    }
}`
        },
        quiz: [
          {
            id: 'q-http-1',
            question: 'Why should a single HttpClient instance be reused across an application instead of created per request?',
            options: [
              'Because creating an HttpClient requires root privileges',
              'Because HttpClient maintains internal thread pools, SSL sessions, and HTTP/2 connection keep-alive pools that should be shared',
              'Because the JVM only permits one HTTP client per process',
              'Because it clears the Metaspace'
            ],
            correctIndex: 1,
            explanation: 'HttpClient is designed to be an immutable, thread-safe resource manager. Creating a new client per request wastes memory and destroys connection pooling benefits.'
          },
          {
            id: 'q-http-2',
            question: 'How does HTTP/2 multiplexing improve client throughput over HTTP/1.1?',
            options: [
              'It compresses text with gzip automatically',
              'It allows multiple concurrent requests and responses to travel concurrently over a single underlying TCP socket without head-of-line blocking',
              'It runs over UDP instead of TCP',
              'It encrypts passwords'
            ],
            correctIndex: 1,
            explanation: 'HTTP/2 breaks messages into independent binary frames and multiplexes them over a single TCP stream, eliminating HTTP/1.1 connection starvation.'
          },
          {
            id: 'q-http-3',
            question: 'Which BodyHandler allows processing a large streaming JSON response line-by-line without loading the entire payload into RAM?',
            options: [
              'BodyHandlers.ofString()',
              'BodyHandlers.ofLines()',
              'BodyHandlers.discarding()',
              'BodyHandlers.ofByteArray()'
            ],
            correctIndex: 1,
            explanation: 'BodyHandlers.ofLines() streams responses as a Stream<String>, allowing lazy line-by-line consumption with constant memory usage.'
          }
        ],
        badgeReward: 'Native HTTP/2 Voyager',
        playgroundType: 'http-client-lab'
      },
      {
        id: 'serialization-jackson-protobuf',
        title: 'Serialization Evolution: Jackson, Protocol Buffers & Java Hazards',
        subtitle: 'Why Java Serializable was a billion-dollar mistake and how Protobuf solves it',
        chapterId: 'modern-io-networking-protocols',
        level: 'Advanced',
        estimatedMinutes: 24,
        summary: 'Understand the critical vulnerabilities of standard Java ObjectInputStream serialization (RCE gadget chains), and master high-performance modern alternatives: Jackson JSON streaming parsers vs Protocol Buffers (Protobuf) schema-driven binary serialization.',
        realWorldScenarioTitle: 'The Remote Code Execution (RCE) via Deserialization Gadget Chain',
        realWorldScenarioDescription: 'An enterprise banking application exposed an endpoint accepting serialized Java objects. Attackers crafted an Apache Commons Collections gadget chain payload that executed arbitrary OS shell commands inside the bank container. Migrating to Protobuf and Jackson with strict typing completely closed the attack vector.',
        mentalModelAnalogy: 'Legacy Java serialization is like signing a blank check and inviting strangers to mail you pre-assembled mechanical robots—if an evil robotic arm arrives, your JVM executes it automatically. Protobuf is like a strict flat-pack IKEA blueprint—only known parts are allowed, and no executable code can ever hide inside.',
        underTheHoodNotes: [
          'Java Serializable uses reflection and readObject() methods, allowing attackers to construct weaponized gadget chains.',
          'Jackson ObjectMapper uses Reflection/MethodHandles; disable default typing to prevent polymorphic deserialization attacks.',
          'Jackson Streaming API (JsonParser / JsonGenerator) provides blazing fast zero-allocation parsing for huge files.',
          'Protocol Buffers encodes data using varints and tag-length-value (TLV) wire format, producing payloads up to 10x smaller and 20x faster than JSON.'
        ],
        keyTakeaways: [
          'Never use java.io.Serializable or ObjectInputStream with untrusted data; it is intrinsically unsafe.',
          'Always use ObjectMapper with strict deserialization features (FAIL_ON_UNKNOWN_PROPERTIES, deactivateDefaultTyping).',
          'Use Protocol Buffers (gRPC) for internal microservice communication for compact payloads and backwards-compatible schema evolution.'
        ],
        codeSample: {
          title: 'High-Performance Jackson Streaming Parser vs Object Mapping',
          description: 'Streaming through JSON tokens with zero memory allocation.',
          language: 'java',
          code: `package com.edxpro.serialization;

import com.fasterxml.jackson.core.JsonFactory;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.core.JsonToken;

public class JacksonStreamingDemo {
    public static void main(String[] args) throws Exception {
        String jsonPayload = "{\\"orderId\\":\\"ORD-1092\\",\\"amount\\":499.50,\\"currency\\":\\"USD\\"}";

        JsonFactory factory = new JsonFactory();
        try (JsonParser parser = factory.createParser(jsonPayload)) {
            while (!parser.isClosed()) {
                JsonToken token = parser.nextToken();
                if (JsonToken.FIELD_NAME.equals(token)) {
                    String fieldName = parser.currentName();
                    parser.nextToken(); // Advance to field value
                    System.out.printf("Field: %s -> Value: %s%n", fieldName, parser.getText());
                }
            }
        }
    }
}`
        },
        quiz: [
          {
            id: 'q-ser-1',
            question: 'Why is standard Java ObjectInputStream deserialization considered a severe security hazard?',
            options: [
              'Because it slows down the garbage collector',
              'Because untrusted serialized byte streams can trigger gadget chains in classpath libraries that execute arbitrary remote code during readObject()',
              'Because it does not support strings',
              'Because it only works on Windows'
            ],
            correctIndex: 1,
            explanation: 'Deserialization executes the constructors and readObject methods of classes present on the classpath. Attackers chain these classes together to achieve Remote Code Execution (RCE).'
          },
          {
            id: 'q-ser-2',
            question: 'What is the main performance advantage of Protocol Buffers over JSON for microservices?',
            options: [
              'Protobuf is human-readable in Notepad',
              'Protobuf encodes data into compact binary varints and TLV bytes without field name overhead, parsing up to 20x faster with smaller network bandwidth',
              'Protobuf does not require schemas',
              'Protobuf eliminates the need for TCP sockets'
            ],
            correctIndex: 1,
            explanation: 'Protobuf uses numerical field tags and binary varint encoding instead of verbose JSON string keys, yielding tiny payloads and instant binary decoding.'
          },
          {
            id: 'q-ser-3',
            question: 'What does Jackson Streaming API (JsonParser) achieve compared to readValue(json, Class)?',
            options: [
              'It encrypts the JSON',
              'It iterates through JSON tokens sequentially without constructing intermediate DOM node trees or allocating heap objects for skipped fields',
              'It converts JSON to XML',
              'It automatically queries the database'
            ],
            correctIndex: 1,
            explanation: 'The streaming API operates at the token level (START_OBJECT, FIELD_NAME, VALUE_STRING), enabling multi-gigabyte parsing with zero heap spikes.'
          }
        ],
        badgeReward: 'Serialization Security Guardian',
        playgroundType: 'serialization-benchmark'
      },
      {
        id: 'sockets-netty-architecture',
        title: 'Sockets, Selectors & Netty Event-Driven Architecture',
        subtitle: 'Non-blocking I/O multiplexing, ByteBuf zero-copy, and ChannelPipelines',
        chapterId: 'modern-io-networking-protocols',
        level: 'Master',
        estimatedMinutes: 26,
        summary: 'Explore how high-performance Java servers handle 1,000,000 connections: raw Java NIO Selectors multiplexing sockets, Netty event-loop architecture, reference-counted ByteBuf memory pools, and bidirectional ChannelPipeline handlers.',
        realWorldScenarioTitle: 'The 100,000 Connection Thread Exhaustion Crash',
        realWorldScenarioDescription: 'An IoT telemetry server used traditional blocking sockets (1 thread per client). At 4,000 connected devices, the server consumed 4,000 OS threads, crushing CPU context-switching performance and running out of native memory. Rewriting with Netty event loops allowed 200,000 active devices on just 8 event-loop worker threads.',
        mentalModelAnalogy: 'Blocking I/O is like hiring one waiter per customer who stands at their table the entire hour, even while they look at the menu. Netty is like a single agile waiter carrying an iPad who serves 100 tables, stepping up only when someone raises their hand with an order (event-driven).',
        underTheHoodNotes: [
          'Java NIO Selector uses epoll on Linux, kqueue on macOS, and IOCP on Windows to monitor thousands of channels in a single syscall.',
          'Netty EventLoop runs an infinite loop checking Selector events and executing scheduled tasks on a dedicated pinned thread.',
          'Netty ByteBuf separates readerIndex and writerIndex, eliminating the error-prone flip() requirement of java.nio.ByteBuffer.',
          'PooledByteBufAllocator uses jemalloc-inspired memory arenas to reuse off-heap memory buffers with zero garbage collection impact.'
        ],
        keyTakeaways: [
          'Never block inside a Netty EventLoop thread; offload heavy database/CPU computations to an EventExecutorGroup.',
          'Always release reference-counted Netty ByteBuf objects via ReferenceCountUtil.release() to avoid native off-heap memory leaks.',
          'ChannelPipeline organizes protocol encoders, decoders, and business handlers in a clean chain of responsibility.'
        ],
        codeSample: {
          title: 'Netty TCP Server with Pooled ByteBuf & ChannelPipeline Handler',
          description: 'Constructing an event-driven high-throughput network server.',
          language: 'java',
          code: `package com.edxpro.netty;

import io.netty.bootstrap.ServerBootstrap;
import io.netty.buffer.ByteBuf;
import io.netty.channel.*;
import io.netty.channel.nio.NioEventLoopGroup;
import io.netty.channel.socket.SocketChannel;
import io.netty.channel.socket.nio.NioServerSocketChannel;

public class NettyEchoServer {
    public static void main(String[] args) throws Exception {
        // Boss group accepts incoming connections; Worker group handles I/O traffic
        EventLoopGroup bossGroup = new NioEventLoopGroup(1);
        EventLoopGroup workerGroup = new NioEventLoopGroup();

        try {
            ServerBootstrap b = new ServerBootstrap();
            b.group(bossGroup, workerGroup)
             .channel(NioServerSocketChannel.class)
             .childHandler(new ChannelInitializer<SocketChannel>() {
                 @Override
                 protected void initChannel(SocketChannel ch) {
                     ch.pipeline().addLast(new SimpleChannelInboundHandler<ByteBuf>() {
                         @Override
                         protected void channelRead0(ChannelHandlerContext ctx, ByteBuf msg) {
                             // Echo incoming bytes directly back to client
                             ctx.writeAndFlush(msg.retain());
                         }
                     });
                 }
             });

            System.out.println("Netty High-Throughput Server listening on port 8080...");
            ChannelFuture f = b.bind(8080).sync();
            f.channel().closeFuture().sync();
        } finally {
            bossGroup.shutdownGracefully();
            workerGroup.shutdownGracefully();
        }
    }
}`
        },
        quiz: [
          {
            id: 'q-net-1',
            question: 'What is the consequence of executing a long-running database query inside a Netty EventLoop thread?',
            options: [
              'The query runs 10x faster',
              'The EventLoop freezes, stalling I/O processing and socket reads for all other channels managed by that EventLoop thread',
              'Netty automatically creates a new thread pool',
              'The query is cancelled'
            ],
            correctIndex: 1,
            explanation: 'Netty EventLoops handle thousands of client connections on a single thread. Blocking an EventLoop halts processing for every client connected to that thread.'
          },
          {
            id: 'q-net-2',
            question: 'How does Netty ByteBuf avoid the need for the buffer.flip() method required by standard java.nio.ByteBuffer?',
            options: [
              'By only allowing reads and no writes',
              'By maintaining two independent indices: readerIndex and writerIndex',
              'By automatically reversing bytes',
              'By converting all numbers to strings'
            ],
            correctIndex: 1,
            explanation: 'ByteBuf uses readerIndex and writerIndex. Writing advances writerIndex; reading advances readerIndex. This allows reading and writing without flipping state.'
          },
          {
            id: 'q-net-3',
            question: 'What underlying OS mechanism allows a Java NIO Selector to monitor thousands of TCP sockets concurrently?',
            options: [
              'Polling each socket sequentially in a while loop',
              'Operating system kernel event demultiplexers like epoll (Linux) or kqueue (macOS)',
              'Writing sockets to disk',
              'Hardware graphics accelerators'
            ],
            correctIndex: 1,
            explanation: 'NIO Selector binds to kernel event notification systems (epoll/kqueue) that awaken the application thread only when specific socket file descriptors have pending bytes.'
          }
        ],
        badgeReward: 'Netty Event-Loop Commander',
        playgroundType: 'netty-pipeline'
      }
    ]
  }
];

fs.writeFileSync('c:/Users/susmi/Downloads/edxpro/scratch/chapters_part3.json', JSON.stringify(chaptersPart3, null, 2));
console.log('Part 3 saved');
