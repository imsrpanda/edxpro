const fs = require('fs');

const part1 = JSON.parse(fs.readFileSync('c:/Users/susmi/Downloads/edxpro/scratch/chapters_part1.json', 'utf8'));

const chaptersPart2 = [
  // CHAPTER 3
  {
    id: 'jvm-internals-memory-gc',
    number: 3,
    title: 'JVM Internals, Memory Management & Garbage Collection',
    subtitle: 'From Heap generations and Metaspace to ZGC sub-millisecond pauses and Project Panama',
    description: 'Master JVM memory architecture: Eden, Survivor, Tenured, Metaspace, G1GC regions vs Generational ZGC, profiling memory leaks with JFR, and Project Panama Foreign Memory.',
    level: 'Advanced',
    iconName: 'Server',
    color: '#10b981',
    gradient: 'from-emerald-500 to-teal-600',
    topics: [
      {
        id: 'jvm-memory-anatomy',
        title: 'JVM Memory Anatomy: Heap, Stack, Metaspace & Off-Heap',
        subtitle: 'Tracing memory allocation from CPU stack frames to off-heap native memory',
        chapterId: 'jvm-internals-memory-gc',
        level: 'Advanced',
        estimatedMinutes: 26,
        summary: 'Understand the physical layout of JVM memory: thread stack frames (local variables, operand stack), Heap generations (Eden, S0/S1, Tenured), Metaspace native allocation, and DirectByteBuffer off-heap memory.',
        realWorldScenarioTitle: 'The Metaspace OutOfMemoryError in Dynamic Proxy Heavy Service',
        realWorldScenarioDescription: 'An enterprise application crashed with java.lang.OutOfMemoryError: Metaspace. A custom reporting plugin was dynamically compiling runtime classes on every request without unloading their ClassLoaders, saturating native memory while heap memory remained 80% free.',
        mentalModelAnalogy: 'Think of JVM memory like a university campus: The Stack is your personal notebook (fast, wiped when class ends), the Heap is the campus library (shared books everyone references), Metaspace is the faculty curriculum archive, and Off-heap is an external warehouse rented across the street.',
        underTheHoodNotes: [
          'Stack memory stores primitive values and object references; each thread gets its own -Xss stack (default 1MB).',
          'Heap memory is governed by -Xms and -Xmx; divided into Young Gen (Eden + 2 Survivor spaces) and Old/Tenured Gen.',
          'Metaspace stores class metadata in native process memory (replaces PermGen since Java 8); governed by -XX:MaxMetaspaceSize.',
          'Off-heap memory (ByteBuffer.allocateDirect) is allocated directly via malloc and bypasses JVM garbage collection.'
        ],
        keyTakeaways: [
          'Never tune heap without checking native memory; Metaspace and thread stacks consume native OS RAM.',
          'Small stack sizes (-Xss256k) allow running many more threads on memory-constrained systems.',
          'Use DirectByteBuffer for high-throughput network I/O to avoid double-buffering between kernel and JVM heap.'
        ],
        codeSample: {
          title: 'Direct Off-Heap Memory Allocation & Stack vs Heap Inspection',
          description: 'Allocating native off-heap memory and monitoring runtime memory stats.',
          language: 'java',
          code: `package com.edxpro.memory;

import java.nio.ByteBuffer;

public class MemoryAnatomyDemo {
    public static void main(String[] args) {
        Runtime runtime = Runtime.getRuntime();
        long maxHeapMb = runtime.maxMemory() / (1024 * 1024);
        long totalHeapMb = runtime.totalMemory() / (1024 * 1024);
        long freeHeapMb = runtime.freeMemory() / (1024 * 1024);

        System.out.printf("Heap Stats -> Max: %d MB | Total: %d MB | Free: %d MB%n", 
            maxHeapMb, totalHeapMb, freeHeapMb);

        // Allocating 64MB of Direct Off-Heap Native Memory (Bypasses GC Heap!)
        ByteBuffer directBuffer = ByteBuffer.allocateDirect(64 * 1024 * 1024);
        directBuffer.putInt(0xDEADBEEF);
        directBuffer.flip();
        
        System.out.printf("Direct Buffer Allocated: %d bytes (isDirect: %b)%n", 
            directBuffer.capacity(), directBuffer.isDirect());
    }
}`
        },
        quiz: [
          {
            id: 'q-mem-1',
            question: 'Where is class metadata (method bytecode, constant pool, field definitions) stored in Java 8+?',
            options: [
              'PermGen inside the JVM heap',
              'Metaspace in native OS process memory',
              'Thread local stack frames',
              'Young Generation Eden space'
            ],
            correctIndex: 1,
            explanation: 'Java 8 replaced PermGen with Metaspace, which lives in native process memory and automatically expands up to -XX:MaxMetaspaceSize.'
          },
          {
            id: 'q-mem-2',
            question: 'What happens when an object allocated in Eden survives multiple minor GC cycles?',
            options: [
              'It is moved to Metaspace',
              'It is promoted through Survivor spaces (S0/S1) and eventually aged into Tenured/Old Generation',
              'It is converted to a primitive value',
              'It is moved directly to off-heap memory'
            ],
            correctIndex: 1,
            explanation: 'Objects that survive minor GCs increment their age counter in Survivor spaces until reaching -XX:MaxTenuringThreshold (default 15), at which point they are promoted to Old Gen.'
          },
          {
            id: 'q-mem-3',
            question: 'What is the main benefit of off-heap memory (ByteBuffer.allocateDirect)?',
            options: [
              'It is automatically garbage collected faster than Eden memory',
              'It allows zero-copy I/O where the OS kernel transfers data directly to socket/disk without copying to JVM heap',
              'It increases CPU clock speed',
              'It prevents NullPointerExceptions'
            ],
            correctIndex: 1,
            explanation: 'Direct buffers allow OS native socket and channel I/O to read/write directly from native memory, eliminating the memory copy into JVM heap.'
          }
        ],
        badgeReward: 'JVM Memory Anatomist',
        playgroundType: 'jvm-memory'
      },
      {
        id: 'garbage-collectors-zgc',
        title: 'Garbage Collection Engines: G1GC, ZGC & Shenandoah',
        subtitle: 'Region-based collectors and sub-millisecond concurrent pause times in Java 21',
        chapterId: 'jvm-internals-memory-gc',
        level: 'Advanced',
        estimatedMinutes: 28,
        summary: 'Compare modern garbage collectors: G1GC region-based pause-target collection vs Generational ZGC (Z Garbage Collector) utilizing colored pointers and load barriers to achieve sub-millisecond stop-the-world pauses on multi-terabyte heaps.',
        realWorldScenarioTitle: 'The 12-Second Stop-The-World Freeze in Payment Processing',
        realWorldScenarioDescription: 'A global payment gateway running on legacy Parallel GC suffered a 12-second stop-the-world pause during end-of-month reconciliation on a 64GB heap. Upgrading to Generational ZGC (-XX:+UseZGC -XX:+ZGenerational) dropped the pause times to 0.4 milliseconds under identical traffic.',
        mentalModelAnalogy: 'Parallel GC stopped the entire factory, locked the doors, and cleaned the whole building for 10 minutes. Generational ZGC is like a fleet of robotic vacuum cleaners working quietly around workers’ feet without stopping the assembly line.',
        underTheHoodNotes: [
          'G1GC splits the heap into 2048 equal regions and prioritizes collecting regions with the most garbage (Garbage-First).',
          'ZGC uses colored pointers (metadata stored in unused reference bits) to track object state concurrently.',
          'Load barriers intercept reference reads; if an object was relocated by GC, the load barrier self-heals the reference on the fly.',
          'Generational ZGC (Java 21+) separates young and old objects, reducing CPU overhead by up to 4x compared to single-gen ZGC.'
        ],
        keyTakeaways: [
          'For ultra-low latency requirements (<1ms max pause), enable Generational ZGC (-XX:+UseZGC -XX:+ZGenerational).',
          'For general server workloads with balanced throughput and latency, G1GC (-XX:+UseG1GC) remains the rock-solid default.',
          'Never tune GC flags blindly; always analyze GC logs (-Xlog:gc*) with tools like GCViewer or GCeasy.'
        ],
        codeSample: {
          title: 'Configuring Production JVM GC Flags & Monitoring GC Activity',
          description: 'Production JVM startup configurations for Generational ZGC vs G1GC.',
          language: 'bash',
          code: `# Low-Latency Enterprise Trading Service (Generational ZGC in Java 21+)
java -XX:+UseZGC \\
     -XX:+ZGenerational \\
     -Xms16g -Xmx16g \\
     -XX:+AlwaysPreTouch \\
     -Xlog:gc*,gc+phases=debug:file=/var/log/jvm/gc.log:time,uptime,pid:filecount=5,filesize=50M \\
     -jar payment-gateway.jar

# High-Throughput Balanced Microservice (G1GC with Max Pause Target)
java -XX:+UseG1GC \\
     -XX:MaxGCPauseMillis=100 \\
     -XX:InitiatingHeapOccupancyPercent=45 \\
     -Xms8g -Xmx8g \\
     -Xlog:gc*:file=/var/log/jvm/gc.log:time:filecount=5,filesize=20M \\
     -jar order-service.jar`
        },
        quiz: [
          {
            id: 'q-gc-1',
            question: 'How does ZGC achieve sub-millisecond stop-the-world pause times even on massive heaps?',
            options: [
              'By disabling garbage collection entirely',
              'By performing marking, relocation, and pointer remapping concurrently while application threads run, using colored pointers and load barriers',
              'By running exclusively on GPU memory',
              'By deleting objects as soon as their declaring method exits'
            ],
            correctIndex: 1,
            explanation: 'ZGC performs almost all GC phases concurrently with application threads. It uses colored reference bits and CPU load barriers to relocate objects without stopping the application.'
          },
          {
            id: 'q-gc-2',
            question: 'What is the function of -XX:+AlwaysPreTouch in JVM production startup?',
            options: [
              'It forces the JVM to touch all allocated memory pages at startup, committing physical RAM and avoiding runtime page-fault latency spikes',
              'It enables debug logging for every method call',
              'It runs unit tests before starting the server',
              'It pre-compiles all classes with C2 compiler'
            ],
            correctIndex: 0,
            explanation: '-XX:+AlwaysPreTouch touches every memory page upon heap allocation, ensuring the OS maps physical RAM immediately rather than paying page-fault penalties during production requests.'
          },
          {
            id: 'q-gc-3',
            question: 'What makes G1GC different from legacy CMS (Concurrent Mark Sweep) collector?',
            options: [
              'G1GC only works on 32-bit JVMs',
              'G1GC divides the heap into thousands of flexible regional blocks and compacts them incrementally to prevent heap fragmentation',
              'G1GC does not have a Young Generation',
              'G1GC cannot run concurrently'
            ],
            correctIndex: 1,
            explanation: 'G1 divides memory into 1MB-32MB regions and copies live objects into empty regions during collection, providing continuous defragmentation.'
          }
        ],
        badgeReward: 'ZGC Latency Slayer',
        playgroundType: 'gc-simulator'
      },
      {
        id: 'memory-leaks-jfr-profiling',
        title: 'Memory Leaks, Weak References & Profiling with JFR & JMC',
        subtitle: 'Diagnosing static reference leaks and capturing flight recordings with zero overhead',
        chapterId: 'jvm-internals-memory-gc',
        level: 'Advanced',
        estimatedMinutes: 24,
        summary: 'Learn how memory leaks occur in managed Java environments through GC Roots, static collections, listener leaks, and ThreadLocal traps, and how to capture and analyze diagnostics with JDK Flight Recorder (JFR) and Memory Analyzer Tool (MAT).',
        realWorldScenarioTitle: 'The Silent ThreadLocal Memory Leak in Tomcat Thread Pool',
        realWorldScenarioDescription: 'A web app consumed 1GB of memory every 4 hours until OOM crashed the server. ThreadLocal<UserContext> objects set during HTTP requests were not cleaned up via .remove(). Because Tomcat recycled worker threads, the ThreadLocalMap kept gigabytes of old user objects reachable from GC Roots.',
        mentalModelAnalogy: 'A memory leak in Java is like leaving an anchor tied to a sunken ship: Even though nobody uses the ship anymore, the anchor rope (GC Root) prevents the tide from carrying it away.',
        underTheHoodNotes: [
          'An object is eligible for GC only when it is unreachable from any GC Root (thread stacks, JNI handles, static fields).',
          'ThreadLocal variables are stored in Thread.threadLocals map keyed by WeakReference; if not removed, values remain strongly reachable as long as the thread lives.',
          'JDK Flight Recorder (JFR) is built directly into the HotSpot JVM kernel with less than 1% CPU overhead.',
          'jcmd <pid> JFR.start and jcmd <pid> GC.heap_dump capture live production diagnostics without server restarts.'
        ],
        keyTakeaways: [
          'Always call ThreadLocal.remove() in a finally block to prevent thread-pool memory leaks.',
          'Use WeakHashMap or Caffeine cache with maximumSize/expireAfterWrite for caches; never use unbounded raw maps.',
          'Always set -XX:+HeapDumpOnOutOfMemoryError and -XX:HeapDumpPath=/dumps in production.'
        ],
        codeSample: {
          title: 'Defensive ThreadLocal Lifecycle & JFR Command-Line Trigger',
          description: 'Safe ThreadLocal cleanup and capturing live JDK Flight Recordings.',
          language: 'java',
          code: `package com.edxpro.profiling;

public class ThreadLocalContextManager {
    private static final ThreadLocal<String> CORRELATION_ID = new ThreadLocal<>();

    public static void executeWithContext(String correlationId, Runnable task) {
        CORRELATION_ID.set(correlationId);
        try {
            task.run();
        } finally {
            // CRITICAL: Always clean up ThreadLocals in thread-pooled environments!
            CORRELATION_ID.remove();
        }
    }
}

// Terminal commands to profile live JVM memory with JFR:
// 1. Start continuous flight recording:
//    jcmd <pid> JFR.start name=prod-profile settings=profile.jfc duration=120s filename=leak-analysis.jfr
// 2. Capture immediate heap dump:
//    jcmd <pid> GC.heap_dump /tmp/heapdump.hprof`
        },
        quiz: [
          {
            id: 'q-leak-1',
            question: 'Why do ThreadLocal variables cause severe memory leaks in thread-pooled web servers (like Tomcat or Netty)?',
            options: [
              'ThreadLocal memory is stored on the CPU cache',
              'Worker threads are reused rather than terminated; if ThreadLocal.remove() is not called, the thread keep old values reachable from GC Roots forever',
              'ThreadLocal variables bypass JVM type checks',
              'The JVM terminates threads automatically'
            ],
            correctIndex: 1,
            explanation: 'Thread pools reuse threads. If a thread sets a ThreadLocal and never calls remove(), the value remains referenced in the thread internal map for the entire lifespan of the JVM.'
          },
          {
            id: 'q-leak-2',
            question: 'What is a GC Root in the Java virtual machine?',
            options: [
              'The root directory where java.exe is installed',
              'An active reference (local stack variable, static field, active thread, or JNI pointer) from which object reachability graphs originate',
              'The first record created in an application',
              'A database primary key'
            ],
            correctIndex: 1,
            explanation: 'GC Roots are the anchor points of the reachability graph. Any object reachable through a reference chain starting from a GC Root cannot be collected.'
          },
          {
            id: 'q-leak-3',
            question: 'What is the performance overhead of JDK Flight Recorder (JFR) in production?',
            options: [
              'Between 25% and 50% CPU overhead',
              'Typically under 1% CPU overhead, making it safe for continuous production monitoring',
              'It requires stopping all application threads',
              'It requires debug JVM builds'
            ],
            correctIndex: 1,
            explanation: 'JFR is baked directly into the HotSpot C++ kernel and uses ring buffers, enabling deep telemetry with less than 1% overhead.'
          }
        ],
        badgeReward: 'Memory Detective',
        playgroundType: 'jfr-profiler'
      },
      {
        id: 'project-panama-foreign-memory',
        title: 'Foreign Function & Memory API (Project Panama)',
        subtitle: 'Replacing brittle JNI with modern Arena, MemorySegment, and native downcalls',
        chapterId: 'jvm-internals-memory-gc',
        level: 'Master',
        estimatedMinutes: 26,
        summary: 'Explore the modern replacement for JNI (Java Native Interface) and sun.misc.Unsafe: Project Panama (Foreign Function & Memory API in Java 22+), providing deterministic native memory allocation with Arenas and typesafe C library invocation.',
        realWorldScenarioTitle: 'JVM Crash from Corrupted JNI Pointer in C++ Cryptography Library',
        realWorldScenarioDescription: 'A legacy banking gateway crashed the entire JVM process with SIGSEGV errors due to an unmanaged dangling C pointer passed via raw JNI. Migrating to Project Panama Arenas provided deterministic lifecycle boundaries, zero-copy safety, and eliminated JVM segfaults.',
        mentalModelAnalogy: 'Legacy JNI was like inviting foreign contractors into your home without an interpreter or security guard—if they tripped, the whole house burned down. Project Panama is a modern consulate with diplomatic booths, strict memory checkpoints (Arenas), and automatic security escorts.',
        underTheHoodNotes: [
          'Arena controls the allocation lifecycle: Arena.ofConfined() (single thread), Arena.ofShared() (multi-thread), Arena.ofAuto() (GC managed).',
          'MemorySegment represents a contiguous region of off-heap or on-heap memory with bounds checking and thread confinement.',
          'Linker.nativeLinker() binds Java MethodHandles to native C functions without writing a single line of C glue code.',
          'Eliminates the security hazards and maintainability nightmare of legacy JNI and sun.misc.Unsafe.'
        ],
        keyTakeaways: [
          'Use Arena.ofConfined() with try-with-resources for zero-allocation, deterministic off-heap buffers.',
          'Project Panama enables calling native libraries (OpenSSL, TensorFlow, io_uring) directly from pure Java.',
          'MemorySegment provides spatial (out-of-bounds) and temporal (use-after-free) safety checks at zero runtime cost.'
        ],
        codeSample: {
          title: 'Allocating Off-Heap Native Memory with Arena & MemorySegment',
          description: 'Deterministic off-heap memory management with automatic lifecycle disposal.',
          language: 'java',
          code: `package com.edxpro.panama;

import java.lang.foreign.Arena;
import java.lang.foreign.MemorySegment;
import java.lang.foreign.ValueLayout;

public class PanamaMemoryDemo {
    public static void main(String[] args) {
        // Deterministic off-heap memory management with try-with-resources
        try (Arena arena = Arena.ofConfined()) {
            // Allocate native off-heap memory for 10 long integers (80 bytes)
            MemorySegment segment = arena.allocate(ValueLayout.JAVA_LONG, 10);

            for (long i = 0; i < 10; i++) {
                segment.setAtIndex(ValueLayout.JAVA_LONG, i, i * 100);
            }

            // Read values safely with bounds checking
            for (long i = 0; i < 10; i++) {
                long val = segment.getAtIndex(ValueLayout.JAVA_LONG, i);
                System.out.printf("Index %d: %d%n", i, val);
            }
        } // The Arena closes here: native memory is freed instantly with zero GC pause!
    }
}`
        },
        quiz: [
          {
            id: 'q-pan-1',
            question: 'What replaces JNI for calling native C libraries and managing off-heap memory in Java 22+?',
            options: [
              'Java Native Access (JNA)',
              'Foreign Function & Memory API (Project Panama)',
              'Corba and RMI',
              'Java Web Start'
            ],
            correctIndex: 1,
            explanation: 'Project Panama (FFM API) in java.lang.foreign standardizes native memory allocation (Arena, MemorySegment) and foreign function calling without JNI glue code.'
          },
          {
            id: 'q-pan-2',
            question: 'What is the primary benefit of Arena.ofConfined() when working with native memory?',
            options: [
              'It allows all threads in the JVM to write to the memory simultaneously',
              'It provides deterministic memory deallocation as soon as the try-with-resources block exits, with no GC overhead',
              'It encrypts memory with AES-256',
              'It doubles heap size'
            ],
            correctIndex: 1,
            explanation: 'Arena.ofConfined() guarantees that memory is bound to a single thread and is freed immediately upon closing, completely eliminating use-after-free vulnerabilities.'
          },
          {
            id: 'q-pan-3',
            question: 'What does a MemorySegment provide over legacy direct ByteBuffers or Unsafe pointers?',
            options: [
              'Spatial safety (strict bounds checking) and temporal safety (preventing access after the Arena closes)',
              'Automatic compression of byte data',
              'Network routing capabilities',
              'Direct compilation into native C'
            ],
            correctIndex: 0,
            explanation: 'MemorySegment enforces spatial safety (throwing IndexOutOfBoundsException) and temporal safety (throwing IllegalStateException if accessed after disposal).'
          }
        ],
        badgeReward: 'Project Panama Pioneer',
        playgroundType: 'panama-allocator'
      }
    ]
  }
];

// Let's write part2
fs.writeFileSync('c:/Users/susmi/Downloads/edxpro/scratch/chapters_part2.json', JSON.stringify(chaptersPart2, null, 2));
console.log('Part 2 saved');
