const fs = require('fs');
const path = require('path');

const targetPath = 'c:/Users/susmi/Downloads/edxpro/edxjava/src/data/chaptersData.ts';

const fileHeader = `import { Chapter, Topic } from '../types';

export const CHAPTERS_DATA: Chapter[] = `;

// We will construct the chapters array
const chapters = [
  // CHAPTER 1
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
        summary: 'Understand how javac generates .class bytecode and how the HotSpot JVM uses tiered compilation (Interpreter -> C1 Client Compiler -> C2 Server Compiler) to achieve bare-metal execution speeds on hot paths.',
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
    public sealed interface PaymentMethod permits CreditCard, BankTransfer, UPIPayment {}

    public record CreditCard(String cardNumber, String cvv, String expiry) implements PaymentMethod {}
    public record BankTransfer(String iban, String swiftCode) implements PaymentMethod {}
    public record UPIPayment(String vpaAddress, boolean isVerified) implements PaymentMethod {}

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

        SequencedCollection<String> breadcrumbs = new LinkedHashSet<>();
        breadcrumbs.add("home");
        breadcrumbs.add("catalog");
        breadcrumbs.add("checkout");

        System.out.println("First node: " + breadcrumbs.getFirst());
        System.out.println("Last node:  " + breadcrumbs.getLast());
        System.out.println("Reversed:   " + breadcrumbs.reversed());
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
  },

  // CHAPTER 2
  {
    id: 'oop-generics-functional',
    number: 2,
    title: 'Object-Oriented Mastery, Generics & Functional Java',
    subtitle: 'From dynamic dispatch and vtables to type erasure, lambdas, and Stream pipelines',
    description: 'Master polymorphism mechanics, vtable resolution, type erasure, PECS generic wildcards, invokedynamic lambda generation, and the Stream API pipeline.',
    level: 'Intermediate',
    iconName: 'Boxes',
    color: '#06b6d4',
    gradient: 'from-cyan-500 to-blue-600',
    topics: [
      {
        id: 'polymorphism-vtable-dispatch',
        title: 'Polymorphism, Virtual Method Table (vtable) & Dynamic Dispatch',
        subtitle: 'How HotSpot executes methods at the CPU level using inline caches',
        chapterId: 'oop-generics-functional',
        level: 'Intermediate',
        estimatedMinutes: 24,
        summary: 'Explore how Java resolves method calls at runtime: the difference between invokevirtual, invokeinterface, invokespecial, and invokestatic, and how HotSpot uses monomorphic inline caching (MIC) and bimorphic inline caching (BIC) to bypass vtable lookups.',
        realWorldScenarioTitle: 'Megamorphic Call Site Performance Cliff in JSON Serializer',
        realWorldScenarioDescription: 'A high-throughput microservice had a 4x throughput drop when a 4th custom TypeAdapter class was added. The JIT compiler monomorphic inline cache degraded into a megamorphic call site, forcing full vtable indirect pointer lookups for every field serialized.',
        mentalModelAnalogy: 'Think of dynamic dispatch like a speed dial on your phone: If you only call one person (monomorphic), your phone calls instantly without opening the directory. If you start calling 10 different people from the same button (megamorphic), your phone has to open the whole address book every single time.',
        underTheHoodNotes: [
          'invokevirtual indexes into a class vtable array; every subclass inherits parent vtable offsets.',
          'invokeinterface requires searching an itable because multiple unrelated classes can implement the same interface.',
          'HotSpot optimizes call sites: Monomorphic (1 target, inlined directly), Bimorphic (2 targets, if-else branch), Megamorphic (3+ targets, indirect vtable jump).',
          'invokespecial calls constructors, private methods, and super methods with static binding.'
        ],
        keyTakeaways: [
          'Keep hot call sites monomorphic or bimorphic to allow C2 compiler inlining.',
          'Virtual method calls add almost zero overhead when optimized by JIT inline caching.',
          'Mark methods final if they are never overridden to assist compiler devirtualization.'
        ],
        codeSample: {
          title: 'Demonstrating Monomorphic vs Megamorphic Dynamic Dispatch',
          description: 'Inspecting how HotSpot treats single vs multiple interface implementations.',
          language: 'java',
          code: `package com.edxpro.dispatch;

public class VTableDispatchDemo {
    public interface Formatter {
        String format(String input);
    }

    public static class UpperFormatter implements Formatter {
        public String format(String input) { return input.toUpperCase(); }
    }
    public static class LowerFormatter implements Formatter {
        public String format(String input) { return input.toLowerCase(); }
    }

    public static void main(String[] args) {
        Formatter f1 = new UpperFormatter();
        Formatter f2 = new LowerFormatter();

        // Monomorphic call site: JIT inlines UpperFormatter.format directly!
        for (int i = 0; i < 20_000; i++) {
            f1.format("edxpro");
        }

        // Bimorphic call site: JIT optimizes with quick if (klass == Upper) else (Lower)
        for (int i = 0; i < 20_000; i++) {
            Formatter f = (i % 2 == 0) ? f1 : f2;
            f.format("test");
        }
    }
}`
        },
        quiz: [
          {
            id: 'q-vtab-1',
            question: 'What is a vtable (virtual method table) in the JVM?',
            options: [
              'A table containing database connection credentials',
              'An array of function pointers stored per class used to resolve virtual method calls dynamically at runtime',
              'A thread-local variable cache',
              'A garbage collector root reference list'
            ],
            correctIndex: 1,
            explanation: 'Every class has a vtable pointing to the concrete method implementations. Invoking an overridden method looks up the method address at a fixed offset.'
          },
          {
            id: 'q-vtab-2',
            question: 'What happens when a call site becomes megamorphic in HotSpot?',
            options: [
              'The JVM throws an OutOfMemoryError',
              'The JIT compiler can no longer inline the method and must fall back to indirect vtable/itable lookups on every call',
              'The code is recompiled in Tier 1',
              'All threads calling that method are paused'
            ],
            correctIndex: 1,
            explanation: 'When 3 or more distinct receiver classes are seen at a single call site, HotSpot gives up inlining and emits an indirect dispatch jump.'
          },
          {
            id: 'q-vtab-3',
            question: 'Which bytecode instruction is generated for calling private methods or super.method()?',
            options: [
              'invokevirtual',
              'invokeinterface',
              'invokespecial',
              'invokedynamic'
            ],
            correctIndex: 2,
            explanation: 'invokespecial is used for private methods, constructors, and super calls because they do not participate in dynamic polymorphism and can be resolved statically.'
          }
        ],
        badgeReward: 'VTable Dispatch Surgeon',
        playgroundType: 'vtable-dispatch'
      },
      {
        id: 'generics-pecs-erasure',
        title: 'Generics, Type Erasure & Wildcards (PECS Rule)',
        subtitle: 'Producer Extends, Consumer Super and surviving compile-time type erasure',
        chapterId: 'oop-generics-functional',
        level: 'Intermediate',
        estimatedMinutes: 22,
        summary: 'Master Java Generics at the compiler and runtime boundary: why generic types are erased to Object or upper bounds, how bridge methods preserve polymorphism, and how Joshua Bloch’s PECS rule governs safe covariance and contravariance.',
        realWorldScenarioTitle: 'The Unchecked Assignment ClassCastException in Production',
        realWorldScenarioDescription: 'A caching library stored objects using raw types (Map rawCache). A developer stored a Map<String, Integer> and a different consumer cast elements to String, causing a runtime ClassCastException in production that escaped compile-time checks due to type erasure.',
        mentalModelAnalogy: 'Type erasure is like a security checkpoint at the airport: The guards inspect your boarding pass (types) very carefully at the gate. But once you board the plane (runtime), everyone is just a passenger in an ordinary seat (Object).',
        underTheHoodNotes: [
          'javac checks types at compile time, then erases type parameters to their bound (or Object if unbound).',
          'Compiler automatically inserts checkcast instructions at call sites.',
          'Bridge methods are synthesized by the compiler to prevent erasure from breaking overridden methods.',
          'PECS: Producer Extends (read-only from ? extends T), Consumer Super (write-only to ? super T).'
        ],
        keyTakeaways: [
          'If a collection parameter produces items for your method to read, declare it as <? extends T>.',
          'If a collection parameter consumes items you write into it, declare it as <? super T>.',
          'Never use raw types in modern Java; they bypass compiler type safety and cause delayed ClassCastExceptions.'
        ],
        codeSample: {
          title: 'Implementing the PECS Rule in a Generic Data Pipeline',
          description: 'Safe collection copying and transformation using bounded wildcards.',
          language: 'java',
          code: `package com.edxpro.generics;

import java.util.ArrayList;
import java.util.List;

public class PECSDemo {
    // Producer Extends: src produces Numbers (we only READ from src)
    // Consumer Super: dst consumes Numbers (we WRITE Numbers into dst)
    public static <T> void copy(List<? extends T> src, List<? super T> dst) {
        for (T item : src) {
            dst.add(item); // Safe: dst accepts T or any supertype of T
        }
    }

    public static void main(String[] args) {
        List<Integer> integers = List.of(10, 20, 30);
        List<Number> numbers = new ArrayList<>();

        // Covariance & Contravariance working together seamlessly
        copy(integers, numbers);
        System.out.println("Copied numbers: " + numbers); // [10, 20, 30]
    }
}`
        },
        quiz: [
          {
            id: 'q-pecs-1',
            question: 'What does the PECS acronym stand for in Java generics?',
            options: [
              'Public Extends, Constant Super',
              'Producer Extends, Consumer Super',
              'Polymorphism Enables Class Specialization',
              'Package Encapsulation Creates Security'
            ],
            correctIndex: 1,
            explanation: 'Producer Extends, Consumer Super: use <? extends T> when reading from a collection, and <? super T> when writing elements into it.'
          },
          {
            id: 'q-pecs-2',
            question: 'Why does List<String> not allow instanceof checking like (obj instanceof List<String>)?',
            options: [
              'Because strings are final',
              'Because the generic type argument <String> is erased at runtime by the compiler',
              'Because lists are mutable',
              'Because instanceof only works on primitive types'
            ],
            correctIndex: 1,
            explanation: 'Due to type erasure, the JVM only knows the object is a List at runtime; the specific parameter <String> no longer exists in bytecode.'
          },
          {
            id: 'q-pecs-3',
            question: 'What is a synthetic bridge method generated by javac?',
            options: [
              'A method that connects to an external database',
              'A compiler-generated method that preserves polymorphic method overriding after generic type erasure',
              'A method used to cross network boundaries',
              'A bridge between Java and native C code'
            ],
            correctIndex: 1,
            explanation: 'When a generic class overrides a method with a specific type, javac generates a synthetic bridge method with the erased signature to satisfy virtual dispatch.'
          }
        ],
        badgeReward: 'Generics PECS Master',
        playgroundType: 'pecs-matrix'
      },
      {
        id: 'lambdas-invokedynamic',
        title: 'Functional Interfaces, Lambda Expressions & invokedynamic',
        subtitle: 'How Java generates anonymous functions at runtime without inner classes',
        chapterId: 'oop-generics-functional',
        level: 'Intermediate',
        estimatedMinutes: 20,
        summary: 'Demystify Java lambdas: how invokedynamic (indy) and LambdaMetafactory spin lightweight call sites at runtime instead of generating bloat .class files on disk, and how the core java.util.function interfaces compose.',
        realWorldScenarioTitle: 'The PermGen / Metaspace ClassLoader Memory Leak',
        realWorldScenarioDescription: 'Before Java 8, massive event-driven frameworks generated tens of thousands of anonymous inner class files (OrderService$1.class, OrderService$2.class), bloating Metaspace memory. Modern invokedynamic lambdas generate zero classes at compile time and link call sites dynamically.',
        mentalModelAnalogy: 'Anonymous inner classes were like printing and laminating a new employee ID card every time someone performed a one-second task. Lambdas with invokedynamic are like stamping a temporary visitor wristband on demand without paperwork.',
        underTheHoodNotes: [
          'Lambdas compile to an invokedynamic instruction pointing to LambdaMetafactory.metafactory bootstrap method.',
          'The body of the lambda is compiled as a private static method inside the enclosing class.',
          'Non-capturing lambdas are cached as singletons; capturing lambdas allocate only the closed-over state.',
          'Method references (Class::method) compile into identical invokedynamic call sites.'
        ],
        keyTakeaways: [
          'Prefer method references over lambdas for readability when no parameter transformation is needed.',
          'Avoid capturing mutable external variables in lambdas to keep executions allocation-free.',
          'Use standard functional interfaces (Function, Predicate, Consumer, Supplier) rather than inventing custom single-method interfaces.'
        ],
        codeSample: {
          title: 'Composing Functional Pipelines with Core Interfaces',
          description: 'Chaining Predicates, Functions, and Consumers with method references.',
          language: 'java',
          code: `package com.edxpro.functional;

import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;

public class LambdaCompositionDemo {
    public static void main(String[] args) {
        Predicate<String> isNotNull = s -> s != null;
        Predicate<String> isNonEmpty = s -> !s.trim().isEmpty();
        Predicate<String> isValid = isNotNull.and(isNonEmpty);

        Function<String, String> trimAndUpper = ((Function<String, String>) String::trim)
            .andThen(String::toUpperCase);

        Consumer<String> logger = msg -> System.out.println("[AUDIT LOG] " + msg);

        String rawInput = "   verified-transaction-token   ";
        if (isValid.test(rawInput)) {
            String processed = trimAndUpper.apply(rawInput);
            logger.accept(processed); // Outputs: [AUDIT LOG] VERIFIED-TRANSACTION-TOKEN
        }
    }
}`
        },
        quiz: [
          {
            id: 'q-lam-1',
            question: 'What bytecode instruction is executed when a Java lambda expression is evaluated?',
            options: [
              'invokevirtual',
              'invokespecial',
              'invokestatic',
              'invokedynamic'
            ],
            correctIndex: 3,
            explanation: 'Java lambdas compile to invokedynamic, which calls LambdaMetafactory at runtime to link the functional interface to the generated private static method.'
          },
          {
            id: 'q-lam-2',
            question: 'What is the performance difference between capturing and non-capturing lambdas?',
            options: [
              'Non-capturing lambdas can be cached as singletons; capturing lambdas must allocate an instance to hold captured state',
              'Capturing lambdas are 10x faster because of CPU registers',
              'Non-capturing lambdas cannot be inlined by the JIT',
              'There is no performance difference'
            ],
            correctIndex: 0,
            explanation: 'If a lambda does not capture local variables, the JVM reuses a single cached instance across all invocations, achieving zero-allocation performance.'
          },
          {
            id: 'q-lam-3',
            question: 'Which functional interface takes two arguments of types T and U and returns a value of type R?',
            options: [
              'BiPredicate<T, U>',
              'BiFunction<T, U, R>',
              'BinaryOperator<T>',
              'BiConsumer<T, U>'
            ],
            correctIndex: 1,
            explanation: 'BiFunction<T, U, R> accepts two parameters (T and U) and produces a result of type R via apply(t, u).'
          }
        ],
        badgeReward: 'Invokedynamic Alchemist',
        playgroundType: 'lambda-pipeline'
      },
      {
        id: 'streams-collectors-parallel',
        title: 'Stream API, Collectors & Parallel Processing Mechanics',
        subtitle: 'Lazy pipelines, downstream collectors, and ForkJoinPool parallel stream traps',
        chapterId: 'oop-generics-functional',
        level: 'Intermediate',
        estimatedMinutes: 24,
        summary: 'Deep dive into Java Streams: lazy pipeline execution, intermediate vs terminal operations, advanced collectors (groupingBy, teeing), and the hidden dangers of parallelStream() sharing the common ForkJoinPool.',
        realWorldScenarioTitle: 'The Common ForkJoinPool Thread Starvation Crash',
        realWorldScenarioDescription: 'A reporting service used parallelStream() to fetch HTTP data for 500 reports. Because parallelStream() defaults to the JVM-wide ForkJoinPool.commonPool(), blocking HTTP calls consumed all worker threads, halting all unrelated background tasks across the entire microservice.',
        mentalModelAnalogy: 'A Stream pipeline is like an industrial conveyor belt with photoelectric sensors: Nothing moves on the belt until the packing box at the end (terminal operation) requests an item. If you tell 10 workers to grab items simultaneously (parallel), make sure they have their own dedicated conveyor belt so they do not block the entire factory.',
        underTheHoodNotes: [
          'Streams are lazy; intermediate operations (filter, map) construct a pipeline of Sink stages.',
          'Terminal operations (collect, reduce, forEach) trigger the push-based iteration through the Spliterator.',
          'Collectors.teeing() allows running two independent downstream collectors concurrently in a single pass.',
          'parallelStream() uses ForkJoinPool.commonPool() with parallelism = Runtime.getRuntime().availableProcessors() - 1.'
        ],
        keyTakeaways: [
          'Never execute blocking I/O (database, HTTP) inside parallelStream(); it starves the JVM common pool.',
          'Use Collectors.groupingBy() with custom downstream collectors (counting, mapping, toList) for multi-dimensional aggregations.',
          'Avoid streams in ultra-low latency loops where primitive array indexing provides zero garbage overhead.'
        ],
        codeSample: {
          title: 'Advanced Stream Pipeline with Collectors.teeing() & Multi-Level Grouping',
          description: 'Performing single-pass multi-statistic aggregation over a stream of transactions.',
          language: 'java',
          code: `package com.edxpro.streams;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class StreamCollectorsDemo {
    public record Order(String category, BigDecimal price) {}
    public record OrderStats(long count, BigDecimal total) {}

    public static void main(String[] args) {
        List<Order> orders = List.of(
            new Order("Electronics", BigDecimal.valueOf(299.99)),
            new Order("Books", BigDecimal.valueOf(19.99)),
            new Order("Electronics", BigDecimal.valueOf(899.00)),
            new Order("Books", BigDecimal.valueOf(45.50))
        );

        // Single-pass aggregation using Collectors.teeing()
        OrderStats overallStats = orders.stream().collect(
            Collectors.teeing(
                Collectors.counting(),
                Collectors.reducing(BigDecimal.ZERO, Order::price, BigDecimal::add),
                OrderStats::new
            )
        );
        System.out.printf("Total Orders: %d | Gross Value: $%s%n", overallStats.count(), overallStats.total());

        // Multi-level grouping: Category -> Count of orders
        Map<String, Long> countByCategory = orders.stream()
            .collect(Collectors.groupingBy(Order::category, Collectors.counting()));
        System.out.println("Orders by category: " + countByCategory);
    }
}`
        },
        quiz: [
          {
            id: 'q-str-1',
            question: 'When does a Java Stream pipeline actually begin executing?',
            options: [
              'As soon as stream() is called on the collection',
              'Immediately when filter() or map() is called',
              'Only when a terminal operation (like collect() or count()) is invoked',
              'During JVM garbage collection'
            ],
            correctIndex: 2,
            explanation: 'Streams are strictly lazy; intermediate operations merely build a pipeline description. Processing only starts when a terminal operation demands results.'
          },
          {
            id: 'q-str-2',
            question: 'What is the danger of executing blocking HTTP calls inside a parallelStream()?',
            options: [
              'It throws an UnsupportedOperationException',
              'It consumes and blocks worker threads in the shared ForkJoinPool.commonPool(), starving other parallel tasks across the entire JVM',
              'The compiler converts it to a sequential stream',
              'It corrupts heap memory'
            ],
            correctIndex: 1,
            explanation: 'parallelStream() uses the shared JVM ForkJoinPool.commonPool(). Blocking calls freeze these threads, preventing any other component from executing parallel work.'
          },
          {
            id: 'q-str-3',
            question: 'What does Collectors.teeing() achieve in Java 12+?',
            options: [
              'It splits a stream into two separate physical files',
              'It combines two independent downstream collectors and merges their results into a single composite object in one pass',
              'It runs the stream on two different JVMs',
              'It converts objects to JSON'
            ],
            correctIndex: 1,
            explanation: 'Collectors.teeing() feeds each element to two downstream collectors simultaneously and applies a BiFunction merger at the end, eliminating the need to iterate twice.'
          }
        ],
        badgeReward: 'Stream Pipeline Architect',
        playgroundType: 'stream-pipeline'
      }
    ]
  }
];

// Let's write this initial file and run the script
fs.writeFileSync('c:/Users/susmi/Downloads/edxpro/scratch/chapters_part1.json', JSON.stringify(chapters, null, 2));
console.log('Part 1 saved');
