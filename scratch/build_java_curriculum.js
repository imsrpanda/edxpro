const fs = require('fs');
const path = require('path');

const targetPath = path.resolve('c:/Users/susmi/Downloads/edxpro/edxjava/src/data/chaptersData.ts');

const chapters = [
  {
    id: 'modern-java-fundamentals',
    number: 1,
    title: 'Modern Java Architecture, JDK 21-25 & Language Evolution',
    subtitle: 'From JIT compilation and ClassLoaders to records, sealed types, and pattern matching',
    description: 'Master how modern Java compiles, runs, and evolves: JVM execution pipeline, JIT tiered compilation, record immutability, sealed classes, and pattern matching.',
    level: 'Beginner',
    iconName: 'Cpu',
    color: '#f59e0b',
    gradient: 'from-amber-500 to-orange-600',
    topics: [
      {
        id: 'jit-bytecode-architecture',
        title: 'JVM Execution Pipeline, JIT Compilers & HotSpot C1/C2',
        subtitle: 'How bytecode transforms into native machine assembly at runtime',
        chapterId: 'modern-java-fundamentals',
        level: 'Beginner',
        estimatedMinutes: 20,
        summary: 'Understand how javac generates .class bytecode and how the HotSpot JVM uses tiered compilation (Interpreter -> C1 Client Compiler -> C2 Server Compiler) to achieve bare-metal C++ execution speeds on hot paths.',
        realWorldScenarioTitle: 'The 200ms Cold-Start Mystery in High-Frequency Trading',
        realWorldScenarioDescription: 'A trading service reported severe latency spikes during the first 60 seconds after deployment. Hot paths were still executing via the interpreter and C1 compiler before C2 on-stack replacement (OSR) kicked in, demonstrating the crucial importance of JVM warmup and tiered compilation profiling.',
        mentalModelAnalogy: 'Think of JVM execution as a marathon runner: The interpreter starts jogging immediately, C1 takes performance notes on the fly, and C2 builds custom rocket skates once it identifies the loops you run millions of times.',
        underTheHoodNotes: [
          'javac compiles source code into portable stack-based bytecode instructions (aload, invokevirtual, bipush).',
          'ClassLoader hierarchy follows strict delegation: Bootstrap ClassLoader -> Platform ClassLoader -> Application ClassLoader.',
          'Tier 0 (Interpreter) counts method invocations and loop back-edges using invocation counters.',
          'Tier 1-3 (C1 Client Compiler) compiles code rapidly with basic optimizations like client inlining.',
          'Tier 4 (C2 Server Compiler) performs aggressive optimizations: loop unrolling, escape analysis, and dead code elimination.'
        ],
        keyTakeaways: [
          'Bytecode is portable; the JVM optimizes it specifically for the host CPU architecture at runtime.',
          'Tiered compilation (-XX:+TieredCompilation) combines fast startup with maximum sustained throughput.',
          'Never benchmark cold Java code; always use JMH (Java Microbenchmark Harness) to account for JIT warmup.',
          'Escape analysis allows the JVM to allocate objects directly on the stack or eliminate them entirely via scalar replacement.'
        ],
        codeSample: {
          title: 'Inspecting JIT Tiered Compilation & Hot Path Optimization',
          description: 'Demonstrating how a heavy loop triggers C2 on-stack replacement and inlining.',
          language: 'java',
          code: `package com.edxpro.jvm;

public class JITExecutionDemo {
    // Run with: java -XX:+PrintCompilation -XX:+UnlockDiagnosticVMOptions -XX:+PrintInlining JITExecutionDemo
    public static void main(String[] args) {
        long sum = 0;
        long startTime = System.nanoTime();
        
        // Warmup loop: triggers Tier 1 (C1) and eventually Tier 4 (C2 Server Compiler)
        for (int i = 0; i < 50_000_000; i++) {
            sum += computeSquare(i);
        }
        
        long durationMs = (System.nanoTime() - startTime) / 1_000_000;
        System.out.printf("Finished 50M iterations in %d ms (Result: %d)%n", durationMs, sum);
    }

    // Hot method candidate for C2 aggressive inlining
    private static long computeSquare(int value) {
        return (long) value * value;
    }
}`
        },
        quiz: [
          {
            id: 'q-jit-1',
            question: 'What is the primary role of the HotSpot C2 compiler in modern Java?',
            options: [
              'To compile Java source code directly into .class bytecode files',
              'To perform heavy, aggressive optimizations on hot methods and generate native machine assembly',
              'To manage the garbage collection stop-the-world pauses',
              'To interpret bytecode line-by-line without compiling'
            ],
            correctIndex: 1,
            explanation: 'The C2 compiler (Tier 4) monitors invocation counters and performs heavy optimizations (escape analysis, inlining, loop unrolling) to output optimized native machine code.'
          },
          {
            id: 'q-jit-2',
            question: 'What optimization allows the JVM to avoid heap allocation entirely for short-lived local objects?',
            options: [
              'Generational Garbage Collection',
              'Escape Analysis & Scalar Replacement',
              'Class Data Sharing (CDS)',
              'Metaspace Compactation'
            ],
            correctIndex: 1,
            explanation: 'Escape analysis verifies if an object escapes the declaring method scope. If it does not, scalar replacement breaks the object into primitive CPU registers/stack variables.'
          },
          {
            id: 'q-jit-3',
            question: 'Which ClassLoader is responsible for loading core Java runtime classes (like java.lang.Object)?',
            options: [
              'Application ClassLoader',
              'Platform ClassLoader',
              'Bootstrap ClassLoader',
              'Custom URLClassLoader'
            ],
            correctIndex: 2,
            explanation: 'The Bootstrap ClassLoader is written in native C/C++ and loads core platform classes from the JDK runtime image (lib/modules).'
          }
        ],
        badgeReward: 'JVM HotSpot Architect',
        playgroundType: 'jvm-pipeline'
      },
      {
        id: 'records-immutability',
        title: 'Modern Type System: var, Records & Immutability',
        subtitle: 'Eliminating boilerplate with transparent data carriers and immutability guarantees',
        chapterId: 'modern-java-fundamentals',
        level: 'Beginner',
        estimatedMinutes: 18,
        summary: 'Learn how Java Records provide clean, compiler-verified shallow immutability, automatic canonical constructors, equals/hashCode contracts, and how local variable type inference (var) improves readability without sacrificing type safety.',
        realWorldScenarioTitle: 'The Mutated DTO Thread-Safety Race Condition',
        realWorldScenarioDescription: 'A fintech payment gateway suffered data corruption because a mutable OrderDTO had public setter methods. One worker thread mutated the currency field while an auditing thread was writing to the database. Refactoring to an unmodifiable Java Record eliminated the bug permanently.',
        mentalModelAnalogy: 'A Java Record is like a sealed, tamper-evident diplomatic pouch: once packed at creation time, nobody can alter the contents in transit without creating an entirely new pouch.',
        underTheHoodNotes: [
          'Records implicitly extend java.lang.Record and cannot extend any other class (single inheritance preserved).',
          'All fields declared in a record header are implicitly private and final.',
          'The compiler automatically generates canonical constructor, getters (name(), not getName()), equals(), hashCode(), and toString().',
          'Compact constructors allow validation and defensive copying without repeating parameter assignments.'
        ],
        keyTakeaways: [
          'Use Records for transparent data carriers, DTOs, domain events, and composite map keys.',
          'Records enforce shallow immutability; collections inside a record must be wrapped with List.copyOf() for true deep immutability.',
          'Local variable type inference (var) preserves compile-time static type safety while reducing clutter.'
        ],
        codeSample: {
          title: 'Production-Grade Record with Compact Validation Constructor',
          description: 'Creating an immutable financial transaction with defensive validation.',
          language: 'java',
          code: `package com.edxpro.records;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.Objects;
import java.util.UUID;

public record TransactionRecord(
    UUID id,
    String accountId,
    BigDecimal amount,
    String currency,
    Instant timestamp
) {
    // Compact constructor for strict defensive invariant validation
    public TransactionRecord {
        Objects.requireNonNull(id, "Transaction ID cannot be null");
        Objects.requireNonNull(accountId, "Account ID cannot be null");
        Objects.requireNonNull(currency, "Currency code cannot be null");
        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Amount must be strictly positive: " + amount);
        }
        timestamp = (timestamp == null) ? Instant.now() : timestamp;
    }

    // Factory method for convenient instantiation
    public static TransactionRecord of(String accountId, BigDecimal amount, String currency) {
        return new TransactionRecord(UUID.randomUUID(), accountId, amount, currency, Instant.now());
    }
}`
        },
        quiz: [
          {
            id: 'q-rec-1',
            question: 'What is true regarding the accessor methods automatically generated for a record?',
            options: [
              'They follow JavaBeans convention like getAmount() and setAmount()',
              'They match the component names directly (e.g. amount()) and have no setters',
              'They are protected and cannot be called from outside the package',
              'They always return clone copies of all fields'
            ],
            correctIndex: 1,
            explanation: 'Record accessors match the component identifier directly (e.g. amount()) and records are immutable, so no setters exist.'
          },
          {
            id: 'q-rec-2',
            question: 'How do you guarantee deep immutability when a Record contains a List field?',
            options: [
              'Records automatically make lists deeply immutable by default',
              'By wrapping the incoming collection with List.copyOf() in the compact constructor',
              'By making the list field volatile',
              'By declaring the list with the synchronized keyword'
            ],
            correctIndex: 1,
            explanation: 'Records only provide shallow immutability. If a record holds a reference to a mutable List, callers can still mutate that list unless wrapped with List.copyOf().'
          },
          {
            id: 'q-rec-3',
            question: 'Can a Java Record extend another class like AbstractEntity?',
            options: [
              'Yes, records can extend any class using extends',
              'No, because all records already implicitly extend java.lang.Record',
              'Yes, but only if the parent class is an abstract record',
              'Yes, but only if the parent class is marked sealed'
            ],
            correctIndex: 1,
            explanation: 'Because Java only permits single class inheritance and all records implicitly extend java.lang.Record, records cannot extend another class (though they can implement interfaces).'
          }
        ],
        badgeReward: 'Immutable Data Master',
        playgroundType: 'records-sandbox'
      },
      {
        id: 'sealed-classes-patterns',
        title: 'Sealed Classes, Type Hierarchies & Pattern Matching',
        subtitle: 'Exhaustive domain modeling with compiler-enforced pattern switches',
        chapterId: 'modern-java-fundamentals',
        level: 'Intermediate',
        estimatedMinutes: 22,
        summary: 'Explore how sealed classes and interfaces restrict which subclasses may extend them, enabling the compiler to verify exhaustive pattern matching in switch expressions without requiring fragile default cases.',
        realWorldScenarioTitle: 'The Unhandled Payment Status Outage',
        realWorldScenarioDescription: 'An e-commerce order service failed when a new CRYPTO_SETTLED payment status was added to an enum. Several downstream switch statements lacked a case for it and fell into default: throw error, causing customer checkout failures. Migrating to sealed hierarchies guaranteed compile-time exhaustiveness checks across the entire codebase.',
        mentalModelAnalogy: 'A sealed class is an exclusive VIP club with a strict guest list published on the door (permits). The compiler knows every possible guest in advance, so if you check them in a switch statement, no surprises can sneak through.',
        underTheHoodNotes: [
          'Sealed classes use the sealed modifier and explicitly declare their allowed subtypes using the permits clause.',
          'Subtypes of a sealed class must be declared final, sealed, or non-sealed.',
          'Pattern matching for switch enables deconstruction of records directly inside the case label.',
          'When switching over a sealed type, the compiler guarantees exhaustiveness; no default branch is needed.'
        ],
        keyTakeaways: [
          'Use sealed types to represent closed algebraic data types (ADTs) such as Result<T, E> or PaymentMethod.',
          'Pattern matching switches combined with sealed classes catch unhandled domain variations at compile time.',
          'Guarded patterns (when clause) allow adding boolean conditions without breaking exhaustiveness checks.'
        ],
        codeSample: {
          title: 'Sealed Domain Model with Pattern Matching Switch & Record Deconstruction',
          description: 'Exhaustive payment processor pattern matching without default fallbacks.',
          language: 'java',
          code: `package com.edxpro.patterns;

import java.math.BigDecimal;

public class PaymentDomainDemo {
    // Sealed hierarchy defining all valid payment types in the enterprise domain
    public sealed interface PaymentMethod permits CreditCard, BankTransfer, UPIPayment {}

    public record CreditCard(String cardNumber, String cvv, String expiry) implements PaymentMethod {}
    public record BankTransfer(String iban, String swiftCode) implements PaymentMethod {}
    public record UPIPayment(String vpaAddress, boolean isVerified) implements PaymentMethod {}

    // Exhaustive pattern switch with record component deconstruction and guarded conditions
    public static String processPayment(PaymentMethod method, BigDecimal amount) {
        return switch (method) {
            case CreditCard(var number, var cvv, var expiry) -> 
                "Charging Credit Card ending in " + number.substring(number.length() - 4) + " for $" + amount;
            
            case BankTransfer(var iban, var swift) -> 
                "Initiating SEPA Wire to IBAN " + iban + " [SWIFT: " + swift + "] for $" + amount;
                
            case UPIPayment(var vpa, boolean isVerified) when isVerified -> 
                "Instant UPI settlement to " + vpa + " for $" + amount;
                
            case UPIPayment(var vpa, boolean isVerified) -> 
                "Sending OTP verification challenge to UPI VPA: " + vpa;
            // No default clause needed! If a new permitted type is added, compiler fails build immediately.
        };
    }
}`
        },
        quiz: [
          {
            id: 'q-seal-1',
            question: 'What are the three valid modifiers permitted on a class that extends a sealed class?',
            options: [
              'public, protected, private',
              'final, sealed, or non-sealed',
              'static, volatile, or transient',
              'abstract, native, or synchronized'
            ],
            correctIndex: 1,
            explanation: 'Every permitted subclass must explicitly declare whether it terminates the hierarchy (final), continues sealing (sealed), or re-opens the hierarchy for anyone (non-sealed).'
          },
          {
            id: 'q-seal-2',
            question: 'Why is omitting the default: branch advantageous when switching over a sealed hierarchy?',
            options: [
              'It speeds up bytecode execution by 50%',
              'It forces the compiler to flag any missing subclass as a compile-time error when new types are added',
              'It is required by the JVM bytecode verifier',
              'It prevents memory leaks in the Metaspace'
            ],
            correctIndex: 1,
            explanation: 'When the switch is exhaustive without a default branch, adding a new permitted subclass immediately breaks the compile step at every switch that needs updating, preventing silent runtime bugs.'
          },
          {
            id: 'q-seal-3',
            question: 'What keyword is used in Java 21+ pattern matching to add a boolean guard condition to a case label?',
            options: [
              'if',
              'when',
              'where',
              'guard'
            ],
            correctIndex: 1,
            explanation: 'Java uses the "when" keyword for guarded pattern matching (e.g. case UPIPayment(...) when isVerified -> ...).'
          }
        ],
        badgeReward: 'Exhaustive Domain Modeler',
        playgroundType: 'sealed-patterns'
      },
      {
        id: 'text-blocks-collections',
        title: 'Text Blocks, String Templates & Sequenced Collections',
        subtitle: 'Readable multi-line queries and ordered collection traversal in Java 21+',
        chapterId: 'modern-java-fundamentals',
        level: 'Beginner',
        estimatedMinutes: 18,
        summary: 'Explore multi-line Text Blocks (""") for pristine SQL and JSON definitions, sequenced collections (getFirst(), getLast(), reversed()) that unify List, Deque, and LinkedHashSet ordering, and unmodifiable collections.',
        realWorldScenarioTitle: 'The Broken SQL String Concatenation Vulnerability',
        realWorldScenarioDescription: 'A legacy microservice contained brittle SQL strings with escaped quotes, scattered whitespace, and newline bugs that made code reviews difficult and caused SQL syntax errors. Refactoring to clean Text Blocks and Sequenced Collections improved query auditability and prevented ordering defects.',
        mentalModelAnalogy: 'Sequenced Collections give you a standard remote control with "First", "Last", and "Rewind" buttons that work on every ordered container in Java, rather than memorizing different methods for lists, queues, and sorted sets.',
        underTheHoodNotes: [
          'Text blocks automatically strip incidental indentation while preserving intentional code formatting.',
          'Escape sequences like \\s (preserve trailing space) and \\ (line continuation) provide precise output control.',
          'SequencedCollection interface adds getFirst(), getLast(), addFirst(), addLast(), and reversed() view.',
          'List.of(), Set.of(), and Map.of() produce space-efficient, zero-allocation unmodifiable collections.'
        ],
        keyTakeaways: [
          'Never use string concatenation with \\n for SQL, JSON, or HTML; use triple-quoted text blocks.',
          'Use sequenced.reversed() to get an O(1) reverse view of your collection without allocating a new list.',
          'Factory methods like List.of() reject null elements with NullPointerException to fail fast.'
        ],
        codeSample: {
          title: 'Text Blocks with JSON Payloads & Sequenced Collection Operations',
          description: 'Writing clean JSON payloads and traversing ordered collections in Java 21.',
          language: 'java',
          code: `package com.edxpro.collections;

import java.util.LinkedHashSet;
import java.util.SequencedCollection;

public class ModernCollectionsDemo {
    public static void main(String[] args) {
        // Multi-line Text Block with clean JSON formatting
        String requestJson = """
            {
                "service": "order-gateway",
                "tier": "enterprise",
                "config": {
                    "timeoutMs": 5000,
                    "retryLimit": 3
                }
            }
            """;
        System.out.println("Payload:\\n" + requestJson);

        // SequencedCollection: Unified first/last/reversed traversal on LinkedHashSet
        SequencedCollection<String> breadcrumbs = new LinkedHashSet<>();
        breadcrumbs.add("home");
        breadcrumbs.add("catalog");
        breadcrumbs.add("checkout");

        System.out.println("First node: " + breadcrumbs.getFirst()); // "home"
        System.out.println("Last node:  " + breadcrumbs.getLast());  // "checkout"
        System.out.println("Reversed:   " + breadcrumbs.reversed()); // ["checkout", "catalog", "home"]
    }
}`
        },
        quiz: [
          {
            id: 'q-txt-1',
            question: 'What is incidental whitespace in Java text blocks?',
            options: [
              'Whitespace automatically added to align text blocks with 80-column terminal limits',
              'Common leading whitespace shared by all lines that the compiler automatically strips',
              'Trailing whitespace that is strictly forbidden and causes a compiler error',
              'Spaces inside double-quoted string literals'
            ],
            correctIndex: 1,
            explanation: 'The compiler inspects all non-empty lines to find the common indentation prefix and removes it, allowing code to be indented cleanly within its class.'
          },
          {
            id: 'q-txt-2',
            question: 'What does the reversed() method return on a SequencedCollection in Java 21?',
            options: [
              'A completely new copied collection with elements reversed',
              'A reverse-ordered view of the original collection in O(1) time without copying',
              'An iterator positioned at the end of the collection',
              'An unmodifiable snapshot array'
            ],
            correctIndex: 1,
            explanation: 'reversed() returns a reverse-ordered view of the original collection; mutations to the view affect the underlying collection and take O(1) time.'
          },
          {
            id: 'q-txt-3',
            question: 'What happens if you attempt to add a null element to List.of("A", null)?',
            options: [
              'It creates a list containing ["A", null]',
              'It throws a NullPointerException immediately at construction time',
              'It silently converts null to an empty string',
              'It ignores the null element and produces a list of size 1'
            ],
            correctIndex: 1,
            explanation: 'Modern collection factories (List.of, Set.of, Map.of) intentionally forbid null elements and throw NullPointerException to enforce defensive programming.'
          }
        ],
        badgeReward: 'Modern Syntax Artisan',
        playgroundType: 'text-blocks-lab'
      }
    ]
  }
];

fs.writeFileSync(targetPath, 'export const CHAPTERS_DATA = ' + JSON.stringify(chapters, null, 2) + ';\n');
console.log('Successfully wrote base chaptersData to ' + targetPath);
