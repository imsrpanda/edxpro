import { Chapter, Topic } from '../types';

export const CHAPTERS_DATA: Chapter[] = [
  {
    "id": "modern-java-fundamentals",
    "number": 1,
    "title": "Modern Java Architecture, JDK 21-25 & Language Evolution",
    "subtitle": "From JIT compilation and ClassLoaders to records, sealed types, and pattern matching",
    "description": "Master how modern Java compiles, runs, and evolves: JVM execution pipeline, JIT tiered compilation, record immutability, sealed classes, and pattern matching.",
    "level": "Beginner",
    "iconName": "Cpu",
    "color": "#f59e0b",
    "gradient": "from-amber-500 to-orange-600",
    "topics": [
      {
        "id": "java-fundamentals-syntax",
        "title": "Java Fundamentals, Primitive Types, Classes & Compact Source Files",
        "subtitle": "Core syntax, stack vs heap memory, and JDK 21-25 instance main methods",
        "chapterId": "modern-java-fundamentals",
        "level": "Beginner",
        "estimatedMinutes": 18,
        "summary": "Master core Java syntax from scratch: 8 primitive types, reference types, stack vs heap allocation, control flow constructs, and modern JDK 21-25 Instance Main Methods & Compact Source Files (void main()).",
        "realWorldScenarioTitle": "The High-Ceremony 'public static void main' Roadblock",
        "realWorldScenarioDescription": "Teaching or scripting simple utilities in Java historically required 8 lines of cryptic boilerplate before writing 'Hello World'. With JDK 21-25 Compact Source Files, developers can write lightweight single-file Java scripts with simple 'void main()' and run them directly with zero compilation ceremony.",
        "mentalModelAnalogy": "Think of primitive types (int, boolean, double) as cash in your pocket (stored directly on the CPU stack frame), while objects are deeds to physical houses (the deed reference sits on the stack, but the house itself is built on the heap).",
        "underTheHoodNotes": [
          "Java has 8 primitive types: byte (8-bit), short (16-bit), int (32-bit), long (64-bit), float (32-bit), double (64-bit), char (16-bit Unicode), and boolean.",
          "Primitives are stored directly on the execution stack frame; objects and arrays are always allocated on the garbage-collected heap.",
          "Compact Source Files (JEP 445/463/477) allow class-less top-level source files where 'void main()' serves as the execution entry point.",
          "Primitive wrappers (Integer, Double) incur 16-24 bytes of object header overhead, which is why high-throughput engines prefer raw primitives.",
          "Enhanced switch statements (->) are expressions that do not fall through, eliminating break bugs permanently."
        ],
        "keyTakeaways": [
          "Primitives reside on the stack; object references live on the stack but point to heap memory.",
          "JDK 21-25 eliminates boilerplate with instance main methods: 'void main() { println(\"Hello\"); }'.",
          "Enhanced switch expressions (switch (val) { case A -> ... }) guarantee exhaustiveness and prevent accidental fall-through.",
          "Avoid unnecessary boxing/unboxing inside tight loops to prevent heap allocation pressure."
        ],
        "codeSample": {
          "title": "Java Fundamentals & Modern Compact Main Methods (JDK 21-25)",
          "description": "Contrasting traditional static main with modern instance main and primitive vs reference allocation.",
          "language": "java",
          "code": "// Run directly with: java --enable-preview App.java (JDK 21-25)\n// No explicit 'public class App' wrapper needed for single-file scripts!\n\nvoid main() {\n    // 1. Primitive types (Stack allocated, zero heap overhead)\n    int requestCount = 1_000_000;\n    double latencyMs = 2.45;\n    boolean isHealthy = true;\n\n    // 2. Reference type (Pointer on stack, String object on heap)\n    String serviceName = \"OrderProcessingService\";\n\n    // 3. Modern Switch Expression (Arrow syntax, no break statements)\n    int priority = switch (serviceName) {\n        case \"PaymentGateway\" -> 1;\n        case \"OrderProcessingService\", \"Inventory\" -> 2;\n        default -> 3;\n    };\n\n    System.out.printf(\"Service: %s | Priority: %d | Latency: %.2f ms%n\", \n        serviceName, priority, latencyMs);\n}"
        },
        "quiz": [
          {
            "id": "q-fund-1",
            "question": "Where are primitive variables (like int and double) declared inside a method allocated in the JVM?",
            "options": [
              "In the Metaspace class metadata area",
              "Directly on the method's thread stack frame",
              "Always on the garbage-collected heap",
              "In the code cache area"
            ],
            "correctIndex": 1,
            "explanation": "Local primitive variables declared inside method scopes live directly inside the current thread's stack frame, offering zero-allocation, instant register/cache performance."
          },
          {
            "id": "q-fund-2",
            "question": "What is the main benefit of modern enhanced switch expressions (using -> arrows)?",
            "options": [
              "They only work with Strings",
              "They return values, do not fall through to the next case, and eliminate break statement bugs",
              "They execute concurrently on background threads",
              "They replace if-else statements completely"
            ],
            "correctIndex": 1,
            "explanation": "Enhanced switch expressions use '->' syntax to execute only the matching case block without fall-through, eliminating the classic missing 'break' bug and allowing switch to be used as an expression yielding a value."
          },
          {
            "id": "q-fund-3",
            "question": "In modern Java (JDK 21-25), how can simple single-file scripts be written without boilerplate?",
            "options": [
              "Using Unnamed Classes and Instance Main Methods (void main())",
              "By writing Python scripts that call Java",
              "By disabling the Java compiler completely",
              "By making all variables global"
            ],
            "correctIndex": 0,
            "explanation": "JDK 21-25 introduces Unnamed Classes and Instance Main Methods (JEP 445/463/477), allowing beginners and scripts to launch with just 'void main()' without wrapping everything in a verbose public class."
          }
        ],
        "badgeReward": "Java Syntax Novice",
        "playgroundType": "java-syntax"
      },
      {
        "id": "jit-bytecode-architecture",
        "title": "JVM Execution Pipeline, JIT Compilers & HotSpot C1/C2",
        "subtitle": "How bytecode transforms into native machine assembly at runtime",
        "chapterId": "modern-java-fundamentals",
        "level": "Beginner",
        "estimatedMinutes": 20,
        "summary": "Understand how javac generates .class bytecode and how the HotSpot JVM uses tiered compilation (Interpreter -> C1 Client Compiler -> C2 Server Compiler) to achieve bare-metal execution speeds on hot paths.",
        "realWorldScenarioTitle": "The 200ms Cold-Start Mystery in High-Frequency Trading",
        "realWorldScenarioDescription": "A trading service reported severe latency spikes during the first 60 seconds after deployment. Hot paths were still executing via the interpreter and C1 compiler before C2 on-stack replacement (OSR) kicked in, demonstrating the crucial importance of JVM warmup and tiered compilation profiling.",
        "mentalModelAnalogy": "Think of JVM execution as a marathon runner: The interpreter starts jogging immediately, C1 takes performance notes on the fly, and C2 builds custom rocket skates once it identifies the loops you run millions of times.",
        "underTheHoodNotes": [
          "javac compiles source code into portable stack-based bytecode instructions (aload, invokevirtual, bipush).",
          "ClassLoader hierarchy follows strict delegation: Bootstrap ClassLoader -> Platform ClassLoader -> Application ClassLoader.",
          "Tier 0 (Interpreter) counts method invocations and loop back-edges using invocation counters.",
          "Tier 1-3 (C1 Client Compiler) compiles code rapidly with basic optimizations like client inlining.",
          "Tier 4 (C2 Server Compiler) performs aggressive optimizations: loop unrolling, escape analysis, and dead code elimination."
        ],
        "keyTakeaways": [
          "Bytecode is portable; the JVM optimizes it specifically for the host CPU architecture at runtime.",
          "Tiered compilation (-XX:+TieredCompilation) combines fast startup with maximum sustained throughput.",
          "Never benchmark cold Java code; always use JMH (Java Microbenchmark Harness) to account for JIT warmup.",
          "Escape analysis allows the JVM to allocate objects directly on the stack or eliminate them entirely via scalar replacement."
        ],
        "codeSample": {
          "title": "Inspecting JIT Tiered Compilation & Hot Path Optimization",
          "description": "Demonstrating how a heavy loop triggers C2 on-stack replacement and inlining.",
          "language": "java",
          "code": "package com.edxpro.jvm;\n\npublic class JITExecutionDemo {\n    // Run with: java -XX:+PrintCompilation -XX:+UnlockDiagnosticVMOptions -XX:+PrintInlining JITExecutionDemo\n    public static void main(String[] args) {\n        long sum = 0;\n        long startTime = System.nanoTime();\n        \n        // Warmup loop: triggers Tier 1 (C1) and eventually Tier 4 (C2 Server Compiler)\n        for (int i = 0; i < 50_000_000; i++) {\n            sum += computeSquare(i);\n        }\n        \n        long durationMs = (System.nanoTime() - startTime) / 1_000_000;\n        System.out.printf(\"Finished 50M iterations in %d ms (Result: %d)%n\", durationMs, sum);\n    }\n\n    // Hot method candidate for C2 aggressive inlining\n    private static long computeSquare(int value) {\n        return (long) value * value;\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-jit-1",
            "question": "What is the primary role of the HotSpot C2 compiler in modern Java?",
            "options": [
              "To compile Java source code directly into .class bytecode files",
              "To perform heavy, aggressive optimizations on hot methods and generate native machine assembly",
              "To manage the garbage collection stop-the-world pauses",
              "To interpret bytecode line-by-line without compiling"
            ],
            "correctIndex": 1,
            "explanation": "The C2 compiler (Tier 4) monitors invocation counters and performs heavy optimizations (escape analysis, inlining, loop unrolling) to output optimized native machine code."
          },
          {
            "id": "q-jit-2",
            "question": "What optimization allows the JVM to avoid heap allocation entirely for short-lived local objects?",
            "options": [
              "Generational Garbage Collection",
              "Escape Analysis & Scalar Replacement",
              "Class Data Sharing (CDS)",
              "Metaspace Compactation"
            ],
            "correctIndex": 1,
            "explanation": "Escape analysis verifies if an object escapes the declaring method scope. If it does not, scalar replacement breaks the object into primitive CPU registers/stack variables."
          },
          {
            "id": "q-jit-3",
            "question": "Which ClassLoader is responsible for loading core Java runtime classes (like java.lang.Object)?",
            "options": [
              "Application ClassLoader",
              "Platform ClassLoader",
              "Bootstrap ClassLoader",
              "Custom URLClassLoader"
            ],
            "correctIndex": 2,
            "explanation": "The Bootstrap ClassLoader is written in native C/C++ and loads core platform classes from the JDK runtime image (lib/modules)."
          }
        ],
        "badgeReward": "JVM HotSpot Architect",
        "playgroundType": "jvm-pipeline"
      },
      {
        "id": "records-immutability",
        "title": "Modern Type System: var, Records & Immutability",
        "subtitle": "Eliminating boilerplate with transparent data carriers and immutability guarantees",
        "chapterId": "modern-java-fundamentals",
        "level": "Beginner",
        "estimatedMinutes": 18,
        "summary": "Learn how Java Records provide clean, compiler-verified shallow immutability, automatic canonical constructors, equals/hashCode contracts, and how local variable type inference (var) improves readability without sacrificing type safety.",
        "realWorldScenarioTitle": "The Mutated DTO Thread-Safety Race Condition",
        "realWorldScenarioDescription": "A fintech payment gateway suffered data corruption because a mutable OrderDTO had public setter methods. One worker thread mutated the currency field while an auditing thread was writing to the database. Refactoring to an unmodifiable Java Record eliminated the bug permanently.",
        "mentalModelAnalogy": "A Java Record is like a sealed, tamper-evident diplomatic pouch: once packed at creation time, nobody can alter the contents in transit without creating an entirely new pouch.",
        "underTheHoodNotes": [
          "Records implicitly extend java.lang.Record and cannot extend any other class (single inheritance preserved).",
          "All fields declared in a record header are implicitly private and final.",
          "The compiler automatically generates canonical constructor, getters (name(), not getName()), equals(), hashCode(), and toString().",
          "Compact constructors allow validation and defensive copying without repeating parameter assignments."
        ],
        "keyTakeaways": [
          "Use Records for transparent data carriers, DTOs, domain events, and composite map keys.",
          "Records enforce shallow immutability; collections inside a record must be wrapped with List.copyOf() for true deep immutability.",
          "Local variable type inference (var) preserves compile-time static type safety while reducing clutter."
        ],
        "codeSample": {
          "title": "Production-Grade Record with Compact Validation Constructor",
          "description": "Creating an immutable financial transaction with defensive validation.",
          "language": "java",
          "code": "package com.edxpro.records;\n\nimport java.math.BigDecimal;\nimport java.time.Instant;\nimport java.util.Objects;\nimport java.util.UUID;\n\npublic record TransactionRecord(\n    UUID id,\n    String accountId,\n    BigDecimal amount,\n    String currency,\n    Instant timestamp\n) {\n    // Compact constructor for strict defensive invariant validation\n    public TransactionRecord {\n        Objects.requireNonNull(id, \"Transaction ID cannot be null\");\n        Objects.requireNonNull(accountId, \"Account ID cannot be null\");\n        Objects.requireNonNull(currency, \"Currency code cannot be null\");\n        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {\n            throw new IllegalArgumentException(\"Amount must be strictly positive: \" + amount);\n        }\n        timestamp = (timestamp == null) ? Instant.now() : timestamp;\n    }\n\n    // Factory method for convenient instantiation\n    public static TransactionRecord of(String accountId, BigDecimal amount, String currency) {\n        return new TransactionRecord(UUID.randomUUID(), accountId, amount, currency, Instant.now());\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-rec-1",
            "question": "What is true regarding the accessor methods automatically generated for a record?",
            "options": [
              "They follow JavaBeans convention like getAmount() and setAmount()",
              "They match the component names directly (e.g. amount()) and have no setters",
              "They are protected and cannot be called from outside the package",
              "They always return clone copies of all fields"
            ],
            "correctIndex": 1,
            "explanation": "Record accessors match the component identifier directly (e.g. amount()) and records are immutable, so no setters exist."
          },
          {
            "id": "q-rec-2",
            "question": "How do you guarantee deep immutability when a Record contains a List field?",
            "options": [
              "Records automatically make lists deeply immutable by default",
              "By wrapping the incoming collection with List.copyOf() in the compact constructor",
              "By making the list field volatile",
              "By declaring the list with the synchronized keyword"
            ],
            "correctIndex": 1,
            "explanation": "Records only provide shallow immutability. If a record holds a reference to a mutable List, callers can still mutate that list unless wrapped with List.copyOf()."
          },
          {
            "id": "q-rec-3",
            "question": "Can a Java Record extend another class like AbstractEntity?",
            "options": [
              "Yes, records can extend any class using extends",
              "No, because all records already implicitly extend java.lang.Record",
              "Yes, but only if the parent class is an abstract record",
              "Yes, but only if the parent class is marked sealed"
            ],
            "correctIndex": 1,
            "explanation": "Because Java only permits single class inheritance and all records implicitly extend java.lang.Record, records cannot extend another class (though they can implement interfaces)."
          }
        ],
        "badgeReward": "Immutable Data Master",
        "playgroundType": "records-sandbox"
      },
      {
        "id": "sealed-classes-patterns",
        "title": "Sealed Classes, Type Hierarchies & Pattern Matching",
        "subtitle": "Exhaustive domain modeling with compiler-enforced pattern switches",
        "chapterId": "modern-java-fundamentals",
        "level": "Intermediate",
        "estimatedMinutes": 22,
        "summary": "Explore how sealed classes and interfaces restrict which subclasses may extend them, enabling the compiler to verify exhaustive pattern matching in switch expressions without requiring fragile default cases.",
        "realWorldScenarioTitle": "The Unhandled Payment Status Outage",
        "realWorldScenarioDescription": "An e-commerce order service failed when a new CRYPTO_SETTLED payment status was added to an enum. Several downstream switch statements lacked a case for it and fell into default: throw error, causing customer checkout failures. Migrating to sealed hierarchies guaranteed compile-time exhaustiveness checks across the entire codebase.",
        "mentalModelAnalogy": "A sealed class is an exclusive VIP club with a strict guest list published on the door (permits). The compiler knows every possible guest in advance, so if you check them in a switch statement, no surprises can sneak through.",
        "underTheHoodNotes": [
          "Sealed classes use the sealed modifier and explicitly declare their allowed subtypes using the permits clause.",
          "Subtypes of a sealed class must be declared final, sealed, or non-sealed.",
          "Pattern matching for switch enables deconstruction of records directly inside the case label.",
          "When switching over a sealed type, the compiler guarantees exhaustiveness; no default branch is needed."
        ],
        "keyTakeaways": [
          "Use sealed types to represent closed algebraic data types (ADTs) such as Result<T, E> or PaymentMethod.",
          "Pattern matching switches combined with sealed classes catch unhandled domain variations at compile time.",
          "Guarded patterns (when clause) allow adding boolean conditions without breaking exhaustiveness checks."
        ],
        "codeSample": {
          "title": "Sealed Domain Model with Pattern Matching Switch & Record Deconstruction",
          "description": "Exhaustive payment processor pattern matching without default fallbacks.",
          "language": "java",
          "code": "package com.edxpro.patterns;\n\nimport java.math.BigDecimal;\n\npublic class PaymentDomainDemo {\n    public sealed interface PaymentMethod permits CreditCard, BankTransfer, UPIPayment {}\n\n    public record CreditCard(String cardNumber, String cvv, String expiry) implements PaymentMethod {}\n    public record BankTransfer(String iban, String swiftCode) implements PaymentMethod {}\n    public record UPIPayment(String vpaAddress, boolean isVerified) implements PaymentMethod {}\n\n    public static String processPayment(PaymentMethod method, BigDecimal amount) {\n        return switch (method) {\n            case CreditCard(var number, var cvv, var expiry) -> \n                \"Charging Credit Card ending in \" + number.substring(number.length() - 4) + \" for $\" + amount;\n            \n            case BankTransfer(var iban, var swift) -> \n                \"Initiating SEPA Wire to IBAN \" + iban + \" [SWIFT: \" + swift + \"] for $\" + amount;\n                \n            case UPIPayment(var vpa, boolean isVerified) when isVerified -> \n                \"Instant UPI settlement to \" + vpa + \" for $\" + amount;\n                \n            case UPIPayment(var vpa, boolean isVerified) -> \n                \"Sending OTP verification challenge to UPI VPA: \" + vpa;\n        };\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-seal-1",
            "question": "What are the three valid modifiers permitted on a class that extends a sealed class?",
            "options": [
              "public, protected, private",
              "final, sealed, or non-sealed",
              "static, volatile, or transient",
              "abstract, native, or synchronized"
            ],
            "correctIndex": 1,
            "explanation": "Every permitted subclass must explicitly declare whether it terminates the hierarchy (final), continues sealing (sealed), or re-opens the hierarchy for anyone (non-sealed)."
          },
          {
            "id": "q-seal-2",
            "question": "Why is omitting the default: branch advantageous when switching over a sealed hierarchy?",
            "options": [
              "It speeds up bytecode execution by 50%",
              "It forces the compiler to flag any missing subclass as a compile-time error when new types are added",
              "It is required by the JVM bytecode verifier",
              "It prevents memory leaks in the Metaspace"
            ],
            "correctIndex": 1,
            "explanation": "When the switch is exhaustive without a default branch, adding a new permitted subclass immediately breaks the compile step at every switch that needs updating, preventing silent runtime bugs."
          },
          {
            "id": "q-seal-3",
            "question": "What keyword is used in Java 21+ pattern matching to add a boolean guard condition to a case label?",
            "options": [
              "if",
              "when",
              "where",
              "guard"
            ],
            "correctIndex": 1,
            "explanation": "Java uses the \"when\" keyword for guarded pattern matching (e.g. case UPIPayment(...) when isVerified -> ...)."
          }
        ],
        "badgeReward": "Exhaustive Domain Modeler",
        "playgroundType": "sealed-patterns"
      },
      {
        "id": "text-blocks-collections",
        "title": "Text Blocks, Formatted Strings & Sequenced Collections",
        "subtitle": "Multiline JSON/SQL strings and unified ordered collection traversal",
        "chapterId": "modern-java-fundamentals",
        "level": "Beginner",
        "estimatedMinutes": 16,
        "summary": "Master multiline Text Blocks (\"\"\"), idiomatic String formatting with String.formatted(), and JDK 21+ Sequenced Collections (SequencedCollection, SequencedSet, SequencedMap). Understand why preview String Templates (STR.\") were withdrawn in JDK 23 and how to write production-grade string interpolation.",
        "realWorldScenarioTitle": "The Escaped SQL String Concatenation Nightmare",
        "realWorldScenarioDescription": "A developer struggled to maintain a 40-line complex SQL query with string concatenation ('SELECT ... ' + '\\n' + 'WHERE ...'). Text blocks simplified the query to pure, natural multiline syntax with zero escape noise. Meanwhile, Sequenced Collections resolved the 25-year frustration of accessing the last element of a collection cleanly.",
        "mentalModelAnalogy": "Text blocks are like typing in a word processor with WYSIWYG formatting, while Sequenced Collections are like a two-ended train where you can board from either the locomotive (getFirst()) or caboose (getLast()) with equal ease.",
        "underTheHoodNotes": [
          "Text Blocks (\"\"\") strip accidental incidental indentation automatically at compile-time based on the position of the closing triple quotes.",
          "String Templates (STR.\"...\") were a preview feature in JDK 21 and 22, but were WITHDRAWN in JDK 23 and are not in JDK 24/25. Use String.formatted() or MessageFormat.",
          "SequencedCollection defines uniform methods: addFirst(), addLast(), getFirst(), getLast(), removeFirst(), removeLast(), and reversed().",
          "List, Deque, and LinkedHashSet now implement SequencedCollection; LinkedHashMap and SortedMap implement SequencedMap.",
          "reversed() provides a lightweight, O(1) reversed view of the collection without copying data."
        ],
        "keyTakeaways": [
          "Use Text Blocks (\"\"\") for readable multiline SQL, JSON, and HTML templates without backslash escape clutter.",
          "Do not use withdrawn STR.\"...\" syntax in JDK 23+; use String.formatted(\"%s\", val) or formatted text blocks.",
          "SequencedCollection eliminates awkward list.get(list.size() - 1) idioms in favor of list.getLast().",
          "collection.reversed() creates a zero-copy reverse view of any sequenced collection."
        ],
        "codeSample": {
          "title": "Text Blocks, Formatted Strings & Sequenced Collections in Action",
          "description": "Clean SQL templating and bidirectional collection navigation.",
          "language": "java",
          "code": "package com.edxpro.modern;\n\nimport java.util.*;\n\npublic class ModernTextAndCollectionsDemo {\n    public static void main(String[] args) {\n        // 1. Multiline Text Block with String.formatted() (Standard in JDK 21-25)\n        String userId = \"usr_99812\";\n        String status = \"ACTIVE\";\n        \n        String sqlQuery = \"\"\"\n            SELECT u.id, u.email, u.balance\n            FROM users u\n            WHERE u.id = '%s'\n              AND u.account_status = '%s'\n            ORDER BY u.created_at DESC\n            LIMIT 10;\n            \"\"\".formatted(userId, status);\n\n        System.out.println(\"Formatted SQL Query:\\n\" + sqlQuery);\n\n        // 2. SequencedCollection: Unified First & Last Navigation\n        SequencedCollection<String> deploymentPhases = new ArrayList<>();\n        deploymentPhases.add(\"CANARY_DEPLOY\");\n        deploymentPhases.add(\"INTEGRATION_TESTS\");\n        deploymentPhases.add(\"FULL_PRODUCTION_ROLLOUT\");\n\n        // First and Last element access without size() - 1 math!\n        System.out.println(\"First Step: \" + deploymentPhases.getFirst());\n        System.out.println(\"Final Step: \" + deploymentPhases.getLast());\n\n        // Zero-copy reversed view\n        SequencedCollection<String> rollbackPlan = deploymentPhases.reversed();\n        System.out.println(\"Rollback Order: \" + rollbackPlan);\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-txt-1",
            "question": "What is the status of String Templates (STR.\"...\") in modern Java (JDK 23, 24, 25)?",
            "options": [
              "It is standard, finalized Java syntax in JDK 24",
              "It was previewed in JDK 21-22 but officially WITHDRAWN in JDK 23 for redesign; use String.formatted() instead",
              "It was renamed to STRING.\"...\"",
              "It is only supported inside Spring Boot"
            ],
            "correctIndex": 1,
            "explanation": "String Templates (JEP 430/459) were withdrawn in JDK 23 based on community feedback. Modern Java uses Text Blocks with String.formatted() or MessageFormat while a new design is developed."
          },
          {
            "id": "q-txt-2",
            "question": "How do Text Blocks determine how much leading whitespace to strip from each line?",
            "options": [
              "They strip all whitespace indiscriminately",
              "They determine indentation relative to the leftmost non-whitespace character or the position of the closing triple-quote",
              "They require developers to write \\t on every line",
              "They never strip leading whitespace"
            ],
            "correctIndex": 1,
            "explanation": "The compiler calculates incidental indentation by finding the common prefix of whitespace across all lines, defined by either the code content or the indentation of the closing '\"\"\"'."
          },
          {
            "id": "q-txt-3",
            "question": "Which method was introduced by SequencedCollection to replace the legacy 'list.get(list.size() - 1)'?",
            "options": [
              "list.fetchLast()",
              "list.last()",
              "list.getLast()",
              "list.tail()"
            ],
            "correctIndex": 2,
            "explanation": "SequencedCollection introduces standardized getFirst() and getLast() methods across all sequenced collections (Lists, Deques, LinkedHashSets)."
          }
        ],
        "badgeReward": "Sequenced Text Master",
        "playgroundType": "text-blocks"
      }
    ]
  },
  {
    "id": "oop-generics-functional",
    "number": 2,
    "title": "Object-Oriented Mastery, Generics & Functional Java",
    "subtitle": "From dynamic dispatch and vtables to type erasure, lambdas, and Stream pipelines",
    "description": "Master polymorphism mechanics, vtable resolution, type erasure, PECS generic wildcards, invokedynamic lambda generation, and the Stream API pipeline.",
    "level": "Intermediate",
    "iconName": "Boxes",
    "color": "#06b6d4",
    "gradient": "from-cyan-500 to-blue-600",
    "topics": [
      {
        "id": "polymorphism-vtable-dispatch",
        "title": "Polymorphism, Virtual Method Table (vtable) & Dynamic Dispatch",
        "subtitle": "How HotSpot executes methods at the CPU level using inline caches",
        "chapterId": "oop-generics-functional",
        "level": "Intermediate",
        "estimatedMinutes": 24,
        "summary": "Explore how Java resolves method calls at runtime: the difference between invokevirtual, invokeinterface, invokespecial, and invokestatic, and how HotSpot uses monomorphic inline caching (MIC) and bimorphic inline caching (BIC) to bypass vtable lookups.",
        "realWorldScenarioTitle": "Megamorphic Call Site Performance Cliff in JSON Serializer",
        "realWorldScenarioDescription": "A high-throughput microservice had a 4x throughput drop when a 4th custom TypeAdapter class was added. The JIT compiler monomorphic inline cache degraded into a megamorphic call site, forcing full vtable indirect pointer lookups for every field serialized.",
        "mentalModelAnalogy": "Think of dynamic dispatch like a speed dial on your phone: If you only call one person (monomorphic), your phone calls instantly without opening the directory. If you start calling 10 different people from the same button (megamorphic), your phone has to open the whole address book every single time.",
        "underTheHoodNotes": [
          "invokevirtual indexes into a class vtable array; every subclass inherits parent vtable offsets.",
          "invokeinterface requires searching an itable because multiple unrelated classes can implement the same interface.",
          "HotSpot optimizes call sites: Monomorphic (1 target, inlined directly), Bimorphic (2 targets, if-else branch), Megamorphic (3+ targets, indirect vtable jump).",
          "invokespecial calls constructors, private methods, and super methods with static binding."
        ],
        "keyTakeaways": [
          "Keep hot call sites monomorphic or bimorphic to allow C2 compiler inlining.",
          "Virtual method calls add almost zero overhead when optimized by JIT inline caching.",
          "Mark methods final if they are never overridden to assist compiler devirtualization."
        ],
        "codeSample": {
          "title": "Demonstrating Monomorphic vs Megamorphic Dynamic Dispatch",
          "description": "Inspecting how HotSpot treats single vs multiple interface implementations.",
          "language": "java",
          "code": "package com.edxpro.dispatch;\n\npublic class VTableDispatchDemo {\n    public interface Formatter {\n        String format(String input);\n    }\n\n    public static class UpperFormatter implements Formatter {\n        public String format(String input) { return input.toUpperCase(); }\n    }\n    public static class LowerFormatter implements Formatter {\n        public String format(String input) { return input.toLowerCase(); }\n    }\n\n    public static void main(String[] args) {\n        Formatter f1 = new UpperFormatter();\n        Formatter f2 = new LowerFormatter();\n\n        // Monomorphic call site: JIT inlines UpperFormatter.format directly!\n        for (int i = 0; i < 20_000; i++) {\n            f1.format(\"edxpro\");\n        }\n\n        // Bimorphic call site: JIT optimizes with quick if (klass == Upper) else (Lower)\n        for (int i = 0; i < 20_000; i++) {\n            Formatter f = (i % 2 == 0) ? f1 : f2;\n            f.format(\"test\");\n        }\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-vtab-1",
            "question": "What is a vtable (virtual method table) in the JVM?",
            "options": [
              "A table containing database connection credentials",
              "An array of function pointers stored per class used to resolve virtual method calls dynamically at runtime",
              "A thread-local variable cache",
              "A garbage collector root reference list"
            ],
            "correctIndex": 1,
            "explanation": "Every class has a vtable pointing to the concrete method implementations. Invoking an overridden method looks up the method address at a fixed offset."
          },
          {
            "id": "q-vtab-2",
            "question": "What happens when a call site becomes megamorphic in HotSpot?",
            "options": [
              "The JVM throws an OutOfMemoryError",
              "The JIT compiler can no longer inline the method and must fall back to indirect vtable/itable lookups on every call",
              "The code is recompiled in Tier 1",
              "All threads calling that method are paused"
            ],
            "correctIndex": 1,
            "explanation": "When 3 or more distinct receiver classes are seen at a single call site, HotSpot gives up inlining and emits an indirect dispatch jump."
          },
          {
            "id": "q-vtab-3",
            "question": "Which bytecode instruction is generated for calling private methods or super.method()?",
            "options": [
              "invokevirtual",
              "invokeinterface",
              "invokespecial",
              "invokedynamic"
            ],
            "correctIndex": 2,
            "explanation": "invokespecial is used for private methods, constructors, and super calls because they do not participate in dynamic polymorphism and can be resolved statically."
          }
        ],
        "badgeReward": "VTable Dispatch Surgeon",
        "playgroundType": "vtable-dispatch"
      },
      {
        "id": "exceptions-optional-architecture",
        "title": "Exception Handling Architecture & Idiomatic Optional<T>",
        "subtitle": "Checked vs unchecked exceptions, try-with-resources and null-safe Optional patterns",
        "chapterId": "oop-generics-functional",
        "level": "Intermediate",
        "estimatedMinutes": 22,
        "summary": "Master Java exception mechanics: The Throwable hierarchy (Error, Exception, RuntimeException), call stack unwinding, try-with-resources with AutoCloseable, suppressed exceptions, and idiomatic Optional<T> patterns (avoiding nulls without overusing Optional).",
        "realWorldScenarioTitle": "The Leaked Database Connection & NullPointerException Outage",
        "realWorldScenarioDescription": "A high-volume billing service suffered severe memory exhaustion and thread deadlock because database connections were closed manually in an error-prone finally block that threw another exception, swallowing the original error. Refactoring to try-with-resources and defensive Optional returns eliminated connection leaks and NPEs.",
        "mentalModelAnalogy": "A checked exception is a fire alarm drill that the fire marshal (compiler) forces you to practice with a written evacuation route (try-catch or throws). An unchecked exception is slipping on a banana peel (runtime bug). Optional<T> is a gift box: You must inspect whether it is empty or contains an item before using it.",
        "underTheHoodNotes": [
          "Throwable is the root class; Error represents catastrophic JVM failures (OutOfMemoryError, StackOverflowError) that applications should never attempt to catch.",
          "Exception subclasses (excluding RuntimeException) are checked exceptions enforced at compile-time; RuntimeException and its subclasses are unchecked.",
          "try-with-resources automatically invokes close() on any object implementing java.lang.AutoCloseable in reverse order of declaration.",
          "If an exception occurs in both the try block and during auto-close, the close exception is added to the primary exception as a suppressed exception (accessible via getSuppressed()).",
          "Optional<T> was designed strictly as a return type for methods that may not yield a value; using Optional for fields, method parameters, or collection items is an anti-pattern."
        ],
        "keyTakeaways": [
          "Always use try-with-resources for streams, database connections, and sockets to prevent resource leaks.",
          "Never catch Throwable or generic Exception unless building top-level framework interceptors.",
          "Return Optional<T> from search/query methods instead of null; avoid anti-patterns like Optional.get() without checking or Optional field declarations.",
          "Prefer orElseGet(() -> computeDefault()) over orElse(computeDefault()) to avoid eagerly evaluating expensive fallback operations."
        ],
        "codeSample": {
          "title": "Resilient try-with-resources & Idiomatic Optional<T> Processing",
          "description": "Handling resource cleanup automatically and transforming Optional safely.",
          "language": "java",
          "code": "package com.edxpro.exceptions;\n\nimport java.io.*;\nimport java.util.*;\n\npublic class ResilientResourceAndOptionalDemo {\n    // 1. Custom AutoCloseable Resource\n    record DatabaseConnection(String endpoint) implements AutoCloseable {\n        public void executeQuery(String sql) throws IOException {\n            if (sql.contains(\"FAIL\")) {\n                throw new IOException(\"Database socket read timed out!\");\n            }\n            System.out.println(\"Query executed successfully on: \" + endpoint);\n        }\n\n        @Override\n        public void close() {\n            System.out.println(\"Connection to \" + endpoint + \" closed safely.\");\n        }\n    }\n\n    public static void main(String[] args) {\n        // 2. Try-With-Resources (Guarantees closure even if exceptions throw)\n        try (var conn = new DatabaseConnection(\"jdbc:postgresql://prod-db:5432\")) {\n            conn.executeQuery(\"SELECT * FROM accounts WHERE id = 101\");\n        } catch (IOException e) {\n            System.err.println(\"Database error handled: \" + e.getMessage());\n        }\n\n        // 3. Idiomatic Optional<T> Usage\n        Optional<String> userEmail = findEmailByUserId(\"usr_882\");\n\n        // Idiomatic functional transformation: map + orElseGet (Lazy default evaluation)\n        String domain = userEmail\n            .map(email -> email.substring(email.indexOf('@') + 1))\n            .orElseGet(() -> \"fallback.default.domain\");\n\n        System.out.println(\"Resolved domain: \" + domain);\n    }\n\n    private static Optional<String> findEmailByUserId(String id) {\n        return id.equals(\"usr_882\") ? Optional.of(\"alice@edxpro.in\") : Optional.empty();\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-exc-1",
            "question": "Which of the following is true about try-with-resources in Java?",
            "options": [
              "It only works with classes that extend Thread",
              "It automatically closes resources that implement java.lang.AutoCloseable in reverse order of declaration",
              "It swallows all runtime exceptions silently",
              "It requires an explicit finally block to close resources"
            ],
            "correctIndex": 1,
            "explanation": "try-with-resources automatically invokes close() on any object implementing AutoCloseable or Closeable in reverse order of declaration, even when an exception is thrown."
          },
          {
            "id": "q-exc-2",
            "question": "Why is 'optional.orElseGet(() -> computeFallback())' preferred over 'optional.orElse(computeFallback())'?",
            "options": [
              "orElseGet executes on a background thread",
              "orElseGet evaluates the fallback supplier lazily only if the Optional is empty; orElse evaluates the fallback argument eagerly every time",
              "orElse only accepts primitive values",
              "There is no difference"
            ],
            "correctIndex": 1,
            "explanation": "orElse() evaluates its parameter eagerly regardless of whether the Optional contains a value. orElseGet() takes a Supplier and evaluates lazily only when the Optional is empty, preventing unnecessary expensive computations."
          },
          {
            "id": "q-exc-3",
            "question": "Which of the following is considered a recognized anti-pattern when using Java's Optional<T>?",
            "options": [
              "Returning Optional<T> from a method that finds a user by ID",
              "Declaring class fields or method parameters as Optional<T>",
              "Using optional.map() to transform a value",
              "Using optional.filter() to validate a condition"
            ],
            "correctIndex": 1,
            "explanation": "Optional is not Serializable and incurs extra heap wrapper overhead. Using Optional as method parameters or class fields adds clutter and overhead; it is designed primarily as a return type for methods."
          }
        ],
        "badgeReward": "Resilience Architect",
        "playgroundType": "exception-flow"
      },
      {
        "id": "collections-hashmap-internals",
        "title": "Java Collections Framework & Data Structure Internals",
        "subtitle": "ArrayList amortized O(1), HashMap bucket arrays, treeification and equals/hashCode contract",
        "chapterId": "oop-generics-functional",
        "level": "Intermediate",
        "estimatedMinutes": 24,
        "summary": "Demystify what happens under the hood of Java Collections: ArrayList resizing mathematics (1.5x growth via Arrays.copyOf), LinkedList node pointer overhead, HashMap bucket distribution, hash XOR right-shift mixing, collision resolution via linked lists and Red-Black treeification at threshold 8, and the strict equals()/hashCode() contract.",
        "realWorldScenarioTitle": "The HashMap Memory Leak & 100% CPU Collision Storm",
        "realWorldScenarioDescription": "A developer implemented a custom UserSession key class without overriding hashCode(). When putting sessions into a HashMap, duplicate sessions were never detected because each instance received a default identity hash. In another incident, a poor hash function hashed all keys to bucket 0, causing the map to degrade from O(1) to O(N) linked list scans until treeification saved the cluster from total CPU lockup.",
        "mentalModelAnalogy": "A HashMap is like a mail room with 16 sorting bins (buckets). The hash code tells the mail clerk which bin to drop the letter in. If a bin gets overcrowded with 8 or more letters, the clerk replaces the pile with a binary search tree so letters can be retrieved in O(log N) instead of scanning one by one.",
        "underTheHoodNotes": [
          "ArrayList uses an Object[] array; when full, it grows by 50% (newCapacity = oldCapacity + (oldCapacity >> 1)) using native System.arraycopy().",
          "LinkedList wraps every element in a Node object (24 bytes of overhead per node on 64-bit JVMs), causing severe CPU cache misses compared to contiguous ArrayLists.",
          "HashMap default initial capacity is 16; load factor is 0.75. When size > capacity * 0.75 (12 elements), the table doubles to 32 buckets and rehashes.",
          "Hash mixing function: (h = key.hashCode()) ^ (h >>> 16) distributes high bits into low bits to prevent collisions on power-of-two table sizes.",
          "TREEIFY_THRESHOLD = 8: If a bucket bin contains 8 nodes and table capacity >= 64, the linked list converts into a Red-Black Tree (TreeNode), reducing worst-case lookup from O(N) to O(log N).",
          "ConcurrentHashMap avoids table-wide locking; it uses fine-grained CAS on empty bucket heads and synchronized locking on single bucket bins."
        ],
        "keyTakeaways": [
          "Always override equals() and hashCode() together; if two objects are equal, their hashCodes MUST be identical.",
          "Favor ArrayList over LinkedList in almost all scenarios due to CPU cache locality and contiguous memory storage.",
          "Always provide an estimated initial capacity for HashMaps (expectedEntries / 0.75) to prevent expensive rehash resize operations.",
          "Use ConcurrentHashMap for thread-safe concurrent reads and writes without blocking unrelated buckets."
        ],
        "codeSample": {
          "title": "HashMap Internals, Hash Collisions & equals/hashCode Contract",
          "description": "Inspecting bucket distribution, collision handling, and proper key contracts.",
          "language": "java",
          "code": "package com.edxpro.collections;\n\nimport java.util.*;\n\npublic class HashMapInternalsDemo {\n    // 1. Correct Immutable Key with strict equals/hashCode contract\n    public record CacheKey(String tenantId, long accountId) {\n        // Record automatically generates correct equals() and hashCode()!\n    }\n\n    public static void main(String[] args) {\n        // 2. Pre-sizing HashMap to avoid rehashing: (expected 100 items / 0.75 = 134 -> 256)\n        Map<CacheKey, String> sessionCache = new HashMap<>(256);\n\n        var key1 = new CacheKey(\"TENANT_US\", 4001L);\n        var key2 = new CacheKey(\"TENANT_US\", 4001L); // Identical values, distinct object instance\n\n        sessionCache.put(key1, \"SESSION_DATA_TOKEN_A\");\n\n        // Lookup with key2 succeeds because equals() and hashCode() evaluate identically\n        String data = sessionCache.get(key2);\n        System.out.println(\"Lookup with identical record key: \" + data);\n        System.out.println(\"Key1 hashCode == Key2 hashCode: \" + (key1.hashCode() == key2.hashCode()));\n\n        // 3. Demonstrating ArrayList dynamic growth\n        List<Integer> list = new ArrayList<>(10);\n        for (int i = 0; i < 20; i++) {\n            list.add(i); // Triggers internal array reallocation at i = 10 (grows from 10 to 15, then 22)\n        }\n        System.out.println(\"ArrayList populated seamlessly: \" + list.size());\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-map-1",
            "question": "What happens in a Java 8+ HashMap when the number of elements in a single bucket reaches 8 (and total capacity >= 64)?",
            "options": [
              "The HashMap throws a HashCollisionException",
              "The bucket converts from a singly-linked list into a Red-Black Tree, improving lookup from O(N) to O(log N)",
              "The entire HashMap drops all previous keys",
              "The JVM triggers a Stop-The-World garbage collection"
            ],
            "correctIndex": 1,
            "explanation": "When a bucket bin reaches TREEIFY_THRESHOLD (8 items) and table capacity is at least 64, HashMap converts the linked list into a balanced Red-Black Tree (TreeNode), mitigating hash collision attacks and guaranteeing O(log N) lookup."
          },
          {
            "id": "q-map-2",
            "question": "What is the consequence of overriding equals() in a class but forgetting to override hashCode()?",
            "options": [
              "The code fails to compile with a syntax error",
              "Two equal objects will likely produce different hashCodes, meaning a HashMap will look in the wrong bucket and fail to find the existing key",
              "The JVM switches to interpreting mode",
              "Nothing, Java handles this automatically"
            ],
            "correctIndex": 1,
            "explanation": "If equals() is overridden but hashCode() is not, two logically equal objects will inherit distinct default identity hashCodes from java.lang.Object. The HashMap will look in different buckets, resulting in missed lookups and duplicate keys."
          },
          {
            "id": "q-map-3",
            "question": "Why is ArrayList almost always preferred over LinkedList in modern Java applications?",
            "options": [
              "LinkedList is deprecated in JDK 21",
              "ArrayList stores elements contiguously in an array, maximizing CPU L1/L2 cache prefetching and avoiding 24-byte per-node pointer overhead",
              "LinkedList cannot store strings",
              "ArrayList allows duplicate elements while LinkedList does not"
            ],
            "correctIndex": 1,
            "explanation": "ArrayList uses a contiguous primitive array, which allows modern CPU cache line prefetchers to cache elements efficiently. LinkedList incurs 24 bytes of pointer overhead per element and scatters nodes across heap memory, leading to severe cache misses."
          }
        ],
        "badgeReward": "Collections Grandmaster",
        "playgroundType": "hashmap-tree"
      },
      {
        "id": "generics-pecs-erasure",
        "title": "Generics, Type Erasure & Wildcards (PECS Rule)",
        "subtitle": "Producer Extends, Consumer Super and surviving compile-time type erasure",
        "chapterId": "oop-generics-functional",
        "level": "Intermediate",
        "estimatedMinutes": 22,
        "summary": "Master Java Generics at the compiler and runtime boundary: why generic types are erased to Object or upper bounds, how bridge methods preserve polymorphism, and how Joshua Bloch’s PECS rule governs safe covariance and contravariance.",
        "realWorldScenarioTitle": "The Unchecked Assignment ClassCastException in Production",
        "realWorldScenarioDescription": "A caching library stored objects using raw types (Map rawCache). A developer stored a Map<String, Integer> and a different consumer cast elements to String, causing a runtime ClassCastException in production that escaped compile-time checks due to type erasure.",
        "mentalModelAnalogy": "Type erasure is like a security checkpoint at the airport: The guards inspect your boarding pass (types) very carefully at the gate. But once you board the plane (runtime), everyone is just a passenger in an ordinary seat (Object).",
        "underTheHoodNotes": [
          "javac checks types at compile time, then erases type parameters to their bound (or Object if unbound).",
          "Compiler automatically inserts checkcast instructions at call sites.",
          "Bridge methods are synthesized by the compiler to prevent erasure from breaking overridden methods.",
          "PECS: Producer Extends (read-only from ? extends T), Consumer Super (write-only to ? super T)."
        ],
        "keyTakeaways": [
          "If a collection parameter produces items for your method to read, declare it as <? extends T>.",
          "If a collection parameter consumes items you write into it, declare it as <? super T>.",
          "Never use raw types in modern Java; they bypass compiler type safety and cause delayed ClassCastExceptions."
        ],
        "codeSample": {
          "title": "Implementing the PECS Rule in a Generic Data Pipeline",
          "description": "Safe collection copying and transformation using bounded wildcards.",
          "language": "java",
          "code": "package com.edxpro.generics;\n\nimport java.util.ArrayList;\nimport java.util.List;\n\npublic class PECSDemo {\n    // Producer Extends: src produces Numbers (we only READ from src)\n    // Consumer Super: dst consumes Numbers (we WRITE Numbers into dst)\n    public static <T> void copy(List<? extends T> src, List<? super T> dst) {\n        for (T item : src) {\n            dst.add(item); // Safe: dst accepts T or any supertype of T\n        }\n    }\n\n    public static void main(String[] args) {\n        List<Integer> integers = List.of(10, 20, 30);\n        List<Number> numbers = new ArrayList<>();\n\n        // Covariance & Contravariance working together seamlessly\n        copy(integers, numbers);\n        System.out.println(\"Copied numbers: \" + numbers); // [10, 20, 30]\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-pecs-1",
            "question": "What does the PECS acronym stand for in Java generics?",
            "options": [
              "Public Extends, Constant Super",
              "Producer Extends, Consumer Super",
              "Polymorphism Enables Class Specialization",
              "Package Encapsulation Creates Security"
            ],
            "correctIndex": 1,
            "explanation": "Producer Extends, Consumer Super: use <? extends T> when reading from a collection, and <? super T> when writing elements into it."
          },
          {
            "id": "q-pecs-2",
            "question": "Why does List<String> not allow instanceof checking like (obj instanceof List<String>)?",
            "options": [
              "Because strings are final",
              "Because the generic type argument <String> is erased at runtime by the compiler",
              "Because lists are mutable",
              "Because instanceof only works on primitive types"
            ],
            "correctIndex": 1,
            "explanation": "Due to type erasure, the JVM only knows the object is a List at runtime; the specific parameter <String> no longer exists in bytecode."
          },
          {
            "id": "q-pecs-3",
            "question": "What is a synthetic bridge method generated by javac?",
            "options": [
              "A method that connects to an external database",
              "A compiler-generated method that preserves polymorphic method overriding after generic type erasure",
              "A method used to cross network boundaries",
              "A bridge between Java and native C code"
            ],
            "correctIndex": 1,
            "explanation": "When a generic class overrides a method with a specific type, javac generates a synthetic bridge method with the erased signature to satisfy virtual dispatch."
          }
        ],
        "badgeReward": "Generics PECS Master",
        "playgroundType": "pecs-matrix"
      },
      {
        "id": "lambdas-invokedynamic",
        "title": "Functional Interfaces, Lambda Expressions & invokedynamic",
        "subtitle": "How Java generates anonymous functions at runtime without inner classes",
        "chapterId": "oop-generics-functional",
        "level": "Intermediate",
        "estimatedMinutes": 20,
        "summary": "Demystify Java lambdas: how invokedynamic (indy) and LambdaMetafactory spin lightweight call sites at runtime instead of generating bloat .class files on disk, and how the core java.util.function interfaces compose.",
        "realWorldScenarioTitle": "The PermGen / Metaspace ClassLoader Memory Leak",
        "realWorldScenarioDescription": "Before Java 8, massive event-driven frameworks generated tens of thousands of anonymous inner class files (OrderService$1.class, OrderService$2.class), bloating Metaspace memory. Modern invokedynamic lambdas generate zero classes at compile time and link call sites dynamically.",
        "mentalModelAnalogy": "Anonymous inner classes were like printing and laminating a new employee ID card every time someone performed a one-second task. Lambdas with invokedynamic are like stamping a temporary visitor wristband on demand without paperwork.",
        "underTheHoodNotes": [
          "Lambdas compile to an invokedynamic instruction pointing to LambdaMetafactory.metafactory bootstrap method.",
          "The body of the lambda is compiled as a private static method inside the enclosing class.",
          "Non-capturing lambdas are cached as singletons; capturing lambdas allocate only the closed-over state.",
          "Method references (Class::method) compile into identical invokedynamic call sites."
        ],
        "keyTakeaways": [
          "Prefer method references over lambdas for readability when no parameter transformation is needed.",
          "Avoid capturing mutable external variables in lambdas to keep executions allocation-free.",
          "Use standard functional interfaces (Function, Predicate, Consumer, Supplier) rather than inventing custom single-method interfaces."
        ],
        "codeSample": {
          "title": "Composing Functional Pipelines with Core Interfaces",
          "description": "Chaining Predicates, Functions, and Consumers with method references.",
          "language": "java",
          "code": "package com.edxpro.functional;\n\nimport java.util.function.Consumer;\nimport java.util.function.Function;\nimport java.util.function.Predicate;\n\npublic class LambdaCompositionDemo {\n    public static void main(String[] args) {\n        Predicate<String> isNotNull = s -> s != null;\n        Predicate<String> isNonEmpty = s -> !s.trim().isEmpty();\n        Predicate<String> isValid = isNotNull.and(isNonEmpty);\n\n        Function<String, String> trimAndUpper = ((Function<String, String>) String::trim)\n            .andThen(String::toUpperCase);\n\n        Consumer<String> logger = msg -> System.out.println(\"[AUDIT LOG] \" + msg);\n\n        String rawInput = \"   verified-transaction-token   \";\n        if (isValid.test(rawInput)) {\n            String processed = trimAndUpper.apply(rawInput);\n            logger.accept(processed); // Outputs: [AUDIT LOG] VERIFIED-TRANSACTION-TOKEN\n        }\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-lam-1",
            "question": "What bytecode instruction is executed when a Java lambda expression is evaluated?",
            "options": [
              "invokevirtual",
              "invokespecial",
              "invokestatic",
              "invokedynamic"
            ],
            "correctIndex": 3,
            "explanation": "Java lambdas compile to invokedynamic, which calls LambdaMetafactory at runtime to link the functional interface to the generated private static method."
          },
          {
            "id": "q-lam-2",
            "question": "What is the performance difference between capturing and non-capturing lambdas?",
            "options": [
              "Non-capturing lambdas can be cached as singletons; capturing lambdas must allocate an instance to hold captured state",
              "Capturing lambdas are 10x faster because of CPU registers",
              "Non-capturing lambdas cannot be inlined by the JIT",
              "There is no performance difference"
            ],
            "correctIndex": 0,
            "explanation": "If a lambda does not capture local variables, the JVM reuses a single cached instance across all invocations, achieving zero-allocation performance."
          },
          {
            "id": "q-lam-3",
            "question": "Which functional interface takes two arguments of types T and U and returns a value of type R?",
            "options": [
              "BiPredicate<T, U>",
              "BiFunction<T, U, R>",
              "BinaryOperator<T>",
              "BiConsumer<T, U>"
            ],
            "correctIndex": 1,
            "explanation": "BiFunction<T, U, R> accepts two parameters (T and U) and produces a result of type R via apply(t, u)."
          }
        ],
        "badgeReward": "Invokedynamic Alchemist",
        "playgroundType": "lambda-pipeline"
      },
      {
        "id": "streams-collectors-parallel",
        "title": "Stream API, Collectors & Parallel Processing Mechanics",
        "subtitle": "Lazy pipelines, downstream collectors, and ForkJoinPool parallel stream traps",
        "chapterId": "oop-generics-functional",
        "level": "Intermediate",
        "estimatedMinutes": 24,
        "summary": "Deep dive into Java Streams: lazy pipeline execution, intermediate vs terminal operations, advanced collectors (groupingBy, teeing), and the hidden dangers of parallelStream() sharing the common ForkJoinPool.",
        "realWorldScenarioTitle": "The Common ForkJoinPool Thread Starvation Crash",
        "realWorldScenarioDescription": "A reporting service used parallelStream() to fetch HTTP data for 500 reports. Because parallelStream() defaults to the JVM-wide ForkJoinPool.commonPool(), blocking HTTP calls consumed all worker threads, halting all unrelated background tasks across the entire microservice.",
        "mentalModelAnalogy": "A Stream pipeline is like an industrial conveyor belt with photoelectric sensors: Nothing moves on the belt until the packing box at the end (terminal operation) requests an item. If you tell 10 workers to grab items simultaneously (parallel), make sure they have their own dedicated conveyor belt so they do not block the entire factory.",
        "underTheHoodNotes": [
          "Streams are lazy; intermediate operations (filter, map) construct a pipeline of Sink stages.",
          "Terminal operations (collect, reduce, forEach) trigger the push-based iteration through the Spliterator.",
          "Collectors.teeing() allows running two independent downstream collectors concurrently in a single pass.",
          "parallelStream() uses ForkJoinPool.commonPool() with parallelism = Runtime.getRuntime().availableProcessors() - 1."
        ],
        "keyTakeaways": [
          "Never execute blocking I/O (database, HTTP) inside parallelStream(); it starves the JVM common pool.",
          "Use Collectors.groupingBy() with custom downstream collectors (counting, mapping, toList) for multi-dimensional aggregations.",
          "Avoid streams in ultra-low latency loops where primitive array indexing provides zero garbage overhead."
        ],
        "codeSample": {
          "title": "Advanced Stream Pipeline with Collectors.teeing() & Multi-Level Grouping",
          "description": "Performing single-pass multi-statistic aggregation over a stream of transactions.",
          "language": "java",
          "code": "package com.edxpro.streams;\n\nimport java.math.BigDecimal;\nimport java.util.List;\nimport java.util.Map;\nimport java.util.stream.Collectors;\n\npublic class StreamCollectorsDemo {\n    public record Order(String category, BigDecimal price) {}\n    public record OrderStats(long count, BigDecimal total) {}\n\n    public static void main(String[] args) {\n        List<Order> orders = List.of(\n            new Order(\"Electronics\", BigDecimal.valueOf(299.99)),\n            new Order(\"Books\", BigDecimal.valueOf(19.99)),\n            new Order(\"Electronics\", BigDecimal.valueOf(899.00)),\n            new Order(\"Books\", BigDecimal.valueOf(45.50))\n        );\n\n        // Single-pass aggregation using Collectors.teeing()\n        OrderStats overallStats = orders.stream().collect(\n            Collectors.teeing(\n                Collectors.counting(),\n                Collectors.reducing(BigDecimal.ZERO, Order::price, BigDecimal::add),\n                OrderStats::new\n            )\n        );\n        System.out.printf(\"Total Orders: %d | Gross Value: $%s%n\", overallStats.count(), overallStats.total());\n\n        // Multi-level grouping: Category -> Count of orders\n        Map<String, Long> countByCategory = orders.stream()\n            .collect(Collectors.groupingBy(Order::category, Collectors.counting()));\n        System.out.println(\"Orders by category: \" + countByCategory);\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-str-1",
            "question": "When does a Java Stream pipeline actually begin executing?",
            "options": [
              "As soon as stream() is called on the collection",
              "Immediately when filter() or map() is called",
              "Only when a terminal operation (like collect() or count()) is invoked",
              "During JVM garbage collection"
            ],
            "correctIndex": 2,
            "explanation": "Streams are strictly lazy; intermediate operations merely build a pipeline description. Processing only starts when a terminal operation demands results."
          },
          {
            "id": "q-str-2",
            "question": "What is the danger of executing blocking HTTP calls inside a parallelStream()?",
            "options": [
              "It throws an UnsupportedOperationException",
              "It consumes and blocks worker threads in the shared ForkJoinPool.commonPool(), starving other parallel tasks across the entire JVM",
              "The compiler converts it to a sequential stream",
              "It corrupts heap memory"
            ],
            "correctIndex": 1,
            "explanation": "parallelStream() uses the shared JVM ForkJoinPool.commonPool(). Blocking calls freeze these threads, preventing any other component from executing parallel work."
          },
          {
            "id": "q-str-3",
            "question": "What does Collectors.teeing() achieve in Java 12+?",
            "options": [
              "It splits a stream into two separate physical files",
              "It combines two independent downstream collectors and merges their results into a single composite object in one pass",
              "It runs the stream on two different JVMs",
              "It converts objects to JSON"
            ],
            "correctIndex": 1,
            "explanation": "Collectors.teeing() feeds each element to two downstream collectors simultaneously and applies a BiFunction merger at the end, eliminating the need to iterate twice."
          }
        ],
        "badgeReward": "Stream Pipeline Architect",
        "playgroundType": "stream-pipeline"
      }
    ]
  },
  {
    "id": "jvm-internals-memory-gc",
    "number": 3,
    "title": "JVM Internals, Memory Management & Garbage Collection",
    "subtitle": "From Heap generations and Metaspace to ZGC sub-millisecond pauses and Project Panama",
    "description": "Master JVM memory architecture: Eden, Survivor, Tenured, Metaspace, G1GC regions vs Generational ZGC, profiling memory leaks with JFR, and Project Panama Foreign Memory.",
    "level": "Advanced",
    "iconName": "Server",
    "color": "#10b981",
    "gradient": "from-emerald-500 to-teal-600",
    "topics": [
      {
        "id": "jvm-memory-anatomy",
        "title": "JVM Memory Anatomy: Heap, Stack, Metaspace & Off-Heap",
        "subtitle": "Tracing memory allocation from CPU stack frames to off-heap native memory",
        "chapterId": "jvm-internals-memory-gc",
        "level": "Advanced",
        "estimatedMinutes": 26,
        "summary": "Understand the physical layout of JVM memory: thread stack frames (local variables, operand stack), Heap generations (Eden, S0/S1, Tenured), Metaspace native allocation, and DirectByteBuffer off-heap memory.",
        "realWorldScenarioTitle": "The Metaspace OutOfMemoryError in Dynamic Proxy Heavy Service",
        "realWorldScenarioDescription": "An enterprise application crashed with java.lang.OutOfMemoryError: Metaspace. A custom reporting plugin was dynamically compiling runtime classes on every request without unloading their ClassLoaders, saturating native memory while heap memory remained 80% free.",
        "mentalModelAnalogy": "Think of JVM memory like a university campus: The Stack is your personal notebook (fast, wiped when class ends), the Heap is the campus library (shared books everyone references), Metaspace is the faculty curriculum archive, and Off-heap is an external warehouse rented across the street.",
        "underTheHoodNotes": [
          "Stack memory stores primitive values and object references; each thread gets its own -Xss stack (default 1MB).",
          "Heap memory is governed by -Xms and -Xmx; divided into Young Gen (Eden + 2 Survivor spaces) and Old/Tenured Gen.",
          "Metaspace stores class metadata in native process memory (replaces PermGen since Java 8); governed by -XX:MaxMetaspaceSize.",
          "Off-heap memory (ByteBuffer.allocateDirect) is allocated directly via malloc and bypasses JVM garbage collection."
        ],
        "keyTakeaways": [
          "Never tune heap without checking native memory; Metaspace and thread stacks consume native OS RAM.",
          "Small stack sizes (-Xss256k) allow running many more threads on memory-constrained systems.",
          "Use DirectByteBuffer for high-throughput network I/O to avoid double-buffering between kernel and JVM heap."
        ],
        "codeSample": {
          "title": "Direct Off-Heap Memory Allocation & Stack vs Heap Inspection",
          "description": "Allocating native off-heap memory and monitoring runtime memory stats.",
          "language": "java",
          "code": "package com.edxpro.memory;\n\nimport java.nio.ByteBuffer;\n\npublic class MemoryAnatomyDemo {\n    public static void main(String[] args) {\n        Runtime runtime = Runtime.getRuntime();\n        long maxHeapMb = runtime.maxMemory() / (1024 * 1024);\n        long totalHeapMb = runtime.totalMemory() / (1024 * 1024);\n        long freeHeapMb = runtime.freeMemory() / (1024 * 1024);\n\n        System.out.printf(\"Heap Stats -> Max: %d MB | Total: %d MB | Free: %d MB%n\", \n            maxHeapMb, totalHeapMb, freeHeapMb);\n\n        // Allocating 64MB of Direct Off-Heap Native Memory (Bypasses GC Heap!)\n        ByteBuffer directBuffer = ByteBuffer.allocateDirect(64 * 1024 * 1024);\n        directBuffer.putInt(0xDEADBEEF);\n        directBuffer.flip();\n        \n        System.out.printf(\"Direct Buffer Allocated: %d bytes (isDirect: %b)%n\", \n            directBuffer.capacity(), directBuffer.isDirect());\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-mem-1",
            "question": "Where is class metadata (method bytecode, constant pool, field definitions) stored in Java 8+?",
            "options": [
              "PermGen inside the JVM heap",
              "Metaspace in native OS process memory",
              "Thread local stack frames",
              "Young Generation Eden space"
            ],
            "correctIndex": 1,
            "explanation": "Java 8 replaced PermGen with Metaspace, which lives in native process memory and automatically expands up to -XX:MaxMetaspaceSize."
          },
          {
            "id": "q-mem-2",
            "question": "What happens when an object allocated in Eden survives multiple minor GC cycles?",
            "options": [
              "It is moved to Metaspace",
              "It is promoted through Survivor spaces (S0/S1) and eventually aged into Tenured/Old Generation",
              "It is converted to a primitive value",
              "It is moved directly to off-heap memory"
            ],
            "correctIndex": 1,
            "explanation": "Objects that survive minor GCs increment their age counter in Survivor spaces until reaching -XX:MaxTenuringThreshold (default 15), at which point they are promoted to Old Gen."
          },
          {
            "id": "q-mem-3",
            "question": "What is the main benefit of off-heap memory (ByteBuffer.allocateDirect)?",
            "options": [
              "It is automatically garbage collected faster than Eden memory",
              "It allows zero-copy I/O where the OS kernel transfers data directly to socket/disk without copying to JVM heap",
              "It increases CPU clock speed",
              "It prevents NullPointerExceptions"
            ],
            "correctIndex": 1,
            "explanation": "Direct buffers allow OS native socket and channel I/O to read/write directly from native memory, eliminating the memory copy into JVM heap."
          }
        ],
        "badgeReward": "JVM Memory Anatomist",
        "playgroundType": "jvm-memory"
      },
      {
        "id": "garbage-collectors-zgc",
        "title": "Garbage Collection Engines: G1GC, ZGC & Shenandoah",
        "subtitle": "Region-based collectors and sub-millisecond concurrent pause times in Java 21",
        "chapterId": "jvm-internals-memory-gc",
        "level": "Advanced",
        "estimatedMinutes": 28,
        "summary": "Compare modern garbage collectors: G1GC region-based pause-target collection vs Generational ZGC (Z Garbage Collector) utilizing colored pointers and load barriers to achieve sub-millisecond stop-the-world pauses on multi-terabyte heaps.",
        "realWorldScenarioTitle": "The 12-Second Stop-The-World Freeze in Payment Processing",
        "realWorldScenarioDescription": "A global payment gateway running on legacy Parallel GC suffered a 12-second stop-the-world pause during end-of-month reconciliation on a 64GB heap. Upgrading to Generational ZGC (-XX:+UseZGC -XX:+ZGenerational) dropped the pause times to 0.4 milliseconds under identical traffic.",
        "mentalModelAnalogy": "Parallel GC stopped the entire factory, locked the doors, and cleaned the whole building for 10 minutes. Generational ZGC is like a fleet of robotic vacuum cleaners working quietly around workers’ feet without stopping the assembly line.",
        "underTheHoodNotes": [
          "G1GC splits the heap into 2048 equal regions and prioritizes collecting regions with the most garbage (Garbage-First).",
          "ZGC uses colored pointers (metadata stored in unused reference bits) to track object state concurrently.",
          "Load barriers intercept reference reads; if an object was relocated by GC, the load barrier self-heals the reference on the fly.",
          "Generational ZGC (Java 21+) separates young and old objects, reducing CPU overhead by up to 4x compared to single-gen ZGC."
        ],
        "keyTakeaways": [
          "For ultra-low latency requirements (<1ms max pause), enable Generational ZGC (-XX:+UseZGC -XX:+ZGenerational).",
          "For general server workloads with balanced throughput and latency, G1GC (-XX:+UseG1GC) remains the rock-solid default.",
          "Never tune GC flags blindly; always analyze GC logs (-Xlog:gc*) with tools like GCViewer or GCeasy."
        ],
        "codeSample": {
          "title": "Configuring Production JVM GC Flags & Monitoring GC Activity",
          "description": "Production JVM startup configurations for Generational ZGC vs G1GC.",
          "language": "bash",
          "code": "# Low-Latency Enterprise Trading Service (Generational ZGC in Java 21+)\njava -XX:+UseZGC \\\n     -XX:+ZGenerational \\\n     -Xms16g -Xmx16g \\\n     -XX:+AlwaysPreTouch \\\n     -Xlog:gc*,gc+phases=debug:file=/var/log/jvm/gc.log:time,uptime,pid:filecount=5,filesize=50M \\\n     -jar payment-gateway.jar\n\n# High-Throughput Balanced Microservice (G1GC with Max Pause Target)\njava -XX:+UseG1GC \\\n     -XX:MaxGCPauseMillis=100 \\\n     -XX:InitiatingHeapOccupancyPercent=45 \\\n     -Xms8g -Xmx8g \\\n     -Xlog:gc*:file=/var/log/jvm/gc.log:time:filecount=5,filesize=20M \\\n     -jar order-service.jar"
        },
        "quiz": [
          {
            "id": "q-gc-1",
            "question": "How does ZGC achieve sub-millisecond stop-the-world pause times even on massive heaps?",
            "options": [
              "By disabling garbage collection entirely",
              "By performing marking, relocation, and pointer remapping concurrently while application threads run, using colored pointers and load barriers",
              "By running exclusively on GPU memory",
              "By deleting objects as soon as their declaring method exits"
            ],
            "correctIndex": 1,
            "explanation": "ZGC performs almost all GC phases concurrently with application threads. It uses colored reference bits and CPU load barriers to relocate objects without stopping the application."
          },
          {
            "id": "q-gc-2",
            "question": "What is the function of -XX:+AlwaysPreTouch in JVM production startup?",
            "options": [
              "It forces the JVM to touch all allocated memory pages at startup, committing physical RAM and avoiding runtime page-fault latency spikes",
              "It enables debug logging for every method call",
              "It runs unit tests before starting the server",
              "It pre-compiles all classes with C2 compiler"
            ],
            "correctIndex": 0,
            "explanation": "-XX:+AlwaysPreTouch touches every memory page upon heap allocation, ensuring the OS maps physical RAM immediately rather than paying page-fault penalties during production requests."
          },
          {
            "id": "q-gc-3",
            "question": "What makes G1GC different from legacy CMS (Concurrent Mark Sweep) collector?",
            "options": [
              "G1GC only works on 32-bit JVMs",
              "G1GC divides the heap into thousands of flexible regional blocks and compacts them incrementally to prevent heap fragmentation",
              "G1GC does not have a Young Generation",
              "G1GC cannot run concurrently"
            ],
            "correctIndex": 1,
            "explanation": "G1 divides memory into 1MB-32MB regions and copies live objects into empty regions during collection, providing continuous defragmentation."
          }
        ],
        "badgeReward": "ZGC Latency Slayer",
        "playgroundType": "gc-simulator"
      },
      {
        "id": "memory-leaks-jfr-profiling",
        "title": "Memory Leaks, Weak References & Profiling with JFR & JMC",
        "subtitle": "Diagnosing static reference leaks and capturing flight recordings with zero overhead",
        "chapterId": "jvm-internals-memory-gc",
        "level": "Advanced",
        "estimatedMinutes": 24,
        "summary": "Learn how memory leaks occur in managed Java environments through GC Roots, static collections, listener leaks, and ThreadLocal traps, and how to capture and analyze diagnostics with JDK Flight Recorder (JFR) and Memory Analyzer Tool (MAT).",
        "realWorldScenarioTitle": "The Silent ThreadLocal Memory Leak in Tomcat Thread Pool",
        "realWorldScenarioDescription": "A web app consumed 1GB of memory every 4 hours until OOM crashed the server. ThreadLocal<UserContext> objects set during HTTP requests were not cleaned up via .remove(). Because Tomcat recycled worker threads, the ThreadLocalMap kept gigabytes of old user objects reachable from GC Roots.",
        "mentalModelAnalogy": "A memory leak in Java is like leaving an anchor tied to a sunken ship: Even though nobody uses the ship anymore, the anchor rope (GC Root) prevents the tide from carrying it away.",
        "underTheHoodNotes": [
          "An object is eligible for GC only when it is unreachable from any GC Root (thread stacks, JNI handles, static fields).",
          "ThreadLocal variables are stored in Thread.threadLocals map keyed by WeakReference; if not removed, values remain strongly reachable as long as the thread lives.",
          "JDK Flight Recorder (JFR) is built directly into the HotSpot JVM kernel with less than 1% CPU overhead.",
          "jcmd <pid> JFR.start and jcmd <pid> GC.heap_dump capture live production diagnostics without server restarts."
        ],
        "keyTakeaways": [
          "Always call ThreadLocal.remove() in a finally block to prevent thread-pool memory leaks.",
          "Use WeakHashMap or Caffeine cache with maximumSize/expireAfterWrite for caches; never use unbounded raw maps.",
          "Always set -XX:+HeapDumpOnOutOfMemoryError and -XX:HeapDumpPath=/dumps in production."
        ],
        "codeSample": {
          "title": "Defensive ThreadLocal Lifecycle & JFR Command-Line Trigger",
          "description": "Safe ThreadLocal cleanup and capturing live JDK Flight Recordings.",
          "language": "java",
          "code": "package com.edxpro.profiling;\n\npublic class ThreadLocalContextManager {\n    private static final ThreadLocal<String> CORRELATION_ID = new ThreadLocal<>();\n\n    public static void executeWithContext(String correlationId, Runnable task) {\n        CORRELATION_ID.set(correlationId);\n        try {\n            task.run();\n        } finally {\n            // CRITICAL: Always clean up ThreadLocals in thread-pooled environments!\n            CORRELATION_ID.remove();\n        }\n    }\n}\n\n// Terminal commands to profile live JVM memory with JFR:\n// 1. Start continuous flight recording:\n//    jcmd <pid> JFR.start name=prod-profile settings=profile.jfc duration=120s filename=leak-analysis.jfr\n// 2. Capture immediate heap dump:\n//    jcmd <pid> GC.heap_dump /tmp/heapdump.hprof"
        },
        "quiz": [
          {
            "id": "q-leak-1",
            "question": "Why do ThreadLocal variables cause severe memory leaks in thread-pooled web servers (like Tomcat or Netty)?",
            "options": [
              "ThreadLocal memory is stored on the CPU cache",
              "Worker threads are reused rather than terminated; if ThreadLocal.remove() is not called, the thread keep old values reachable from GC Roots forever",
              "ThreadLocal variables bypass JVM type checks",
              "The JVM terminates threads automatically"
            ],
            "correctIndex": 1,
            "explanation": "Thread pools reuse threads. If a thread sets a ThreadLocal and never calls remove(), the value remains referenced in the thread internal map for the entire lifespan of the JVM."
          },
          {
            "id": "q-leak-2",
            "question": "What is a GC Root in the Java virtual machine?",
            "options": [
              "The root directory where java.exe is installed",
              "An active reference (local stack variable, static field, active thread, or JNI pointer) from which object reachability graphs originate",
              "The first record created in an application",
              "A database primary key"
            ],
            "correctIndex": 1,
            "explanation": "GC Roots are the anchor points of the reachability graph. Any object reachable through a reference chain starting from a GC Root cannot be collected."
          },
          {
            "id": "q-leak-3",
            "question": "What is the performance overhead of JDK Flight Recorder (JFR) in production?",
            "options": [
              "Between 25% and 50% CPU overhead",
              "Typically under 1% CPU overhead, making it safe for continuous production monitoring",
              "It requires stopping all application threads",
              "It requires debug JVM builds"
            ],
            "correctIndex": 1,
            "explanation": "JFR is baked directly into the HotSpot C++ kernel and uses ring buffers, enabling deep telemetry with less than 1% overhead."
          }
        ],
        "badgeReward": "Memory Detective",
        "playgroundType": "jfr-profiler"
      },
      {
        "id": "project-panama-foreign-memory",
        "title": "Foreign Function & Memory API (Project Panama)",
        "subtitle": "Replacing brittle JNI with modern Arena, MemorySegment, and native downcalls",
        "chapterId": "jvm-internals-memory-gc",
        "level": "Master",
        "estimatedMinutes": 26,
        "summary": "Explore the modern replacement for JNI (Java Native Interface) and sun.misc.Unsafe: Project Panama (Foreign Function & Memory API in Java 22+), providing deterministic native memory allocation with Arenas and typesafe C library invocation.",
        "realWorldScenarioTitle": "JVM Crash from Corrupted JNI Pointer in C++ Cryptography Library",
        "realWorldScenarioDescription": "A legacy banking gateway crashed the entire JVM process with SIGSEGV errors due to an unmanaged dangling C pointer passed via raw JNI. Migrating to Project Panama Arenas provided deterministic lifecycle boundaries, zero-copy safety, and eliminated JVM segfaults.",
        "mentalModelAnalogy": "Legacy JNI was like inviting foreign contractors into your home without an interpreter or security guard—if they tripped, the whole house burned down. Project Panama is a modern consulate with diplomatic booths, strict memory checkpoints (Arenas), and automatic security escorts.",
        "underTheHoodNotes": [
          "Arena controls the allocation lifecycle: Arena.ofConfined() (single thread), Arena.ofShared() (multi-thread), Arena.ofAuto() (GC managed).",
          "MemorySegment represents a contiguous region of off-heap or on-heap memory with bounds checking and thread confinement.",
          "Linker.nativeLinker() binds Java MethodHandles to native C functions without writing a single line of C glue code.",
          "Eliminates the security hazards and maintainability nightmare of legacy JNI and sun.misc.Unsafe."
        ],
        "keyTakeaways": [
          "Use Arena.ofConfined() with try-with-resources for zero-allocation, deterministic off-heap buffers.",
          "Project Panama enables calling native libraries (OpenSSL, TensorFlow, io_uring) directly from pure Java.",
          "MemorySegment provides spatial (out-of-bounds) and temporal (use-after-free) safety checks at zero runtime cost."
        ],
        "codeSample": {
          "title": "Allocating Off-Heap Native Memory with Arena & MemorySegment",
          "description": "Deterministic off-heap memory management with automatic lifecycle disposal.",
          "language": "java",
          "code": "package com.edxpro.panama;\n\nimport java.lang.foreign.Arena;\nimport java.lang.foreign.MemorySegment;\nimport java.lang.foreign.ValueLayout;\n\npublic class PanamaMemoryDemo {\n    public static void main(String[] args) {\n        // Deterministic off-heap memory management with try-with-resources\n        try (Arena arena = Arena.ofConfined()) {\n            // Allocate native off-heap memory for 10 long integers (80 bytes)\n            MemorySegment segment = arena.allocate(ValueLayout.JAVA_LONG, 10);\n\n            for (long i = 0; i < 10; i++) {\n                segment.setAtIndex(ValueLayout.JAVA_LONG, i, i * 100);\n            }\n\n            // Read values safely with bounds checking\n            for (long i = 0; i < 10; i++) {\n                long val = segment.getAtIndex(ValueLayout.JAVA_LONG, i);\n                System.out.printf(\"Index %d: %d%n\", i, val);\n            }\n        } // The Arena closes here: native memory is freed instantly with zero GC pause!\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-pan-1",
            "question": "What replaces JNI for calling native C libraries and managing off-heap memory in Java 22+?",
            "options": [
              "Java Native Access (JNA)",
              "Foreign Function & Memory API (Project Panama)",
              "Corba and RMI",
              "Java Web Start"
            ],
            "correctIndex": 1,
            "explanation": "Project Panama (FFM API) in java.lang.foreign standardizes native memory allocation (Arena, MemorySegment) and foreign function calling without JNI glue code."
          },
          {
            "id": "q-pan-2",
            "question": "What is the primary benefit of Arena.ofConfined() when working with native memory?",
            "options": [
              "It allows all threads in the JVM to write to the memory simultaneously",
              "It provides deterministic memory deallocation as soon as the try-with-resources block exits, with no GC overhead",
              "It encrypts memory with AES-256",
              "It doubles heap size"
            ],
            "correctIndex": 1,
            "explanation": "Arena.ofConfined() guarantees that memory is bound to a single thread and is freed immediately upon closing, completely eliminating use-after-free vulnerabilities."
          },
          {
            "id": "q-pan-3",
            "question": "What does a MemorySegment provide over legacy direct ByteBuffers or Unsafe pointers?",
            "options": [
              "Spatial safety (strict bounds checking) and temporal safety (preventing access after the Arena closes)",
              "Automatic compression of byte data",
              "Network routing capabilities",
              "Direct compilation into native C"
            ],
            "correctIndex": 0,
            "explanation": "MemorySegment enforces spatial safety (throwing IndexOutOfBoundsException) and temporal safety (throwing IllegalStateException if accessed after disposal)."
          }
        ],
        "badgeReward": "Project Panama Pioneer",
        "playgroundType": "panama-allocator"
      }
    ]
  },
  {
    "id": "concurrency-virtual-threads",
    "number": 4,
    "title": "Concurrency, Multithreading & Virtual Threads (Project Loom)",
    "subtitle": "From JMM happens-before, CAS locks & CompletableFuture to 1,000,000 Virtual Threads",
    "description": "Master concurrent Java: CPU cache coherence, volatile visibility, Lock-free algorithms, ThreadPoolExecutor tuning, CompletableFuture DAGs, and Project Loom Virtual Threads.",
    "level": "Master",
    "iconName": "Zap",
    "color": "#8b5cf6",
    "gradient": "from-violet-500 to-purple-600",
    "topics": [
      {
        "id": "jmm-volatile-happens-before",
        "title": "Thread Fundamentals, Java Memory Model (JMM) & volatile",
        "subtitle": "CPU cache coherence, instruction reordering, and happens-before guarantees",
        "chapterId": "concurrency-virtual-threads",
        "level": "Advanced",
        "estimatedMinutes": 24,
        "summary": "Explore the Java Memory Model (JMM): how multi-core CPUs use L1/L2/L3 hardware caches, why instruction reordering causes stale reads, and how volatile variables establish happens-before relationships to guarantee cross-thread visibility.",
        "realWorldScenarioTitle": "The Infinite Loop Bug in Multi-Core Production Server",
        "realWorldScenarioDescription": "A worker thread checked a boolean flag (while (!stopped) { ... }). On a dual-socket 64-core server, the thread spun infinitely in a 100% CPU loop even after another thread set stopped = true. The variable was cached in the worker CPU L1 register. Adding the volatile keyword established a memory barrier and resolved the issue immediately.",
        "mentalModelAnalogy": "Imagine two accountants working in separate soundproof glass offices with individual whiteboards (CPU L1 cache). If accountant A changes a number on their whiteboard, accountant B has no idea until accountant A copies it to the central shared bulletin board (RAM) using a volatile megaphone.",
        "underTheHoodNotes": [
          "The JMM defines valid compiler and hardware reorderings; CPUs can reorder reads and writes unless restricted by memory barriers.",
          "volatile emits CPU memory barriers: StoreStore and StoreLoad barriers on writes, LoadLoad and LoadStore on reads.",
          "volatile guarantees visibility and ordering, but NOT atomicity (e.g. volatile count++ is still NOT thread-safe).",
          "Happens-before rule: A write to a volatile variable happens-before every subsequent read of that same variable."
        ],
        "keyTakeaways": [
          "Use volatile for single-writer state flags, double-checked locking, and status triggers.",
          "Never use volatile for compound read-modify-write operations (like count++); use AtomicInteger instead.",
          "Synchronized blocks provide both mutual exclusion (atomicity) and memory visibility."
        ],
        "codeSample": {
          "title": "Volatile State Flag & Thread-Safe Double-Checked Locking",
          "description": "Safe lazy singleton initialization using volatile and synchronization barriers.",
          "language": "java",
          "code": "package com.edxpro.concurrency;\n\npublic class DoubleCheckedLocking {\n    // volatile is mandatory here! Prevents CPU instruction reordering where\n    // the reference is published before the constructor finishes allocating fields.\n    private static volatile DoubleCheckedLocking instance;\n\n    private final String connectionString;\n\n    private DoubleCheckedLocking() {\n        this.connectionString = \"jdbc:postgresql://db.enterprise.internal:5432/core\";\n    }\n\n    public static DoubleCheckedLocking getInstance() {\n        DoubleCheckedLocking localRef = instance;\n        if (localRef == null) {\n            synchronized (DoubleCheckedLocking.class) {\n                localRef = instance;\n                if (localRef == null) {\n                    instance = localRef = new DoubleCheckedLocking();\n                }\n            }\n        }\n        return localRef;\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-jmm-1",
            "question": "Why is volatile count++ not thread-safe in Java?",
            "options": [
              "Because volatile is only supported on boolean variables",
              "Because count++ consists of 3 distinct bytecode operations (read, increment, write), and other threads can interleave between them",
              "Because the JVM disables volatile in production mode",
              "Because volatile prevents numbers from increasing"
            ],
            "correctIndex": 1,
            "explanation": "count++ is a compound read-modify-write operation (getfield, iadd, putfield). volatile guarantees visibility of writes, but not atomic mutual exclusion during the calculation."
          },
          {
            "id": "q-jmm-2",
            "question": "What is the purpose of the happens-before relationship in the Java Memory Model?",
            "options": [
              "It defines time zones for thread execution",
              "It defines the formal guarantee that memory writes by one action are visible to a subsequent read action in another thread",
              "It ensures threads start in chronological order",
              "It optimizes database queries"
            ],
            "correctIndex": 1,
            "explanation": "Happens-before is the formal contract in JMM. If action A happens-before action B, the memory mutations caused by A are guaranteed to be observable by B."
          },
          {
            "id": "q-jmm-3",
            "question": "What CPU instruction is typically emitted when writing to a volatile field on x86 processors?",
            "options": [
              "mov with a lock prefix or mfence (memory barrier)",
              "nop",
              "sleep",
              "call_exit"
            ],
            "correctIndex": 0,
            "explanation": "On x86 architectures, volatile writes emit a lock-prefixed instruction or mfence barrier, flushing the CPU store buffer into L3 cache/RAM."
          }
        ],
        "badgeReward": "JMM Memory Barrier Master",
        "playgroundType": "jmm-visualizer"
      },
      {
        "id": "cas-locks-stamped-lock",
        "title": "Locks, Atomics & Non-Blocking Algorithms",
        "subtitle": "Compare-And-Swap (CAS), ReentrantLock, and StampedLock optimistic reads",
        "chapterId": "concurrency-virtual-threads",
        "level": "Master",
        "estimatedMinutes": 26,
        "summary": "Master lock-free and lock-based synchronization: hardware Compare-And-Swap (CAS) instructions in AtomicInteger and VarHandle, avoiding lock convoys with ReentrantLock, and maximizing read throughput with StampedLock optimistic reads.",
        "realWorldScenarioTitle": "Lock Contention Bottleneck in Metrics Aggregator",
        "realWorldScenarioDescription": "A high-throughput API gateway processing 50,000 req/sec saw latency jump from 2ms to 400ms under load. A synchronized block protecting a request counter created severe thread convoying. Replacing it with LongAdder (which stripes counters across CPU cache lines) eliminated lock contention completely.",
        "mentalModelAnalogy": "Synchronized locks are like a single restroom key at a busy gas station: Only one person can enter at a time while a long line waits outside. CAS atomics are like a digital counter that anyone can increment concurrently without locking the door.",
        "underTheHoodNotes": [
          "CAS maps directly to hardware CPU instructions like CMPXCHG on x86, enabling lock-free progress.",
          "LongAdder stripes increments across internal Cell[] slots to avoid cache line contention between CPU cores under high load.",
          "ReentrantLock supports fairness policies, tryLock() timeouts, and multiple Condition queues.",
          "StampedLock provides optimistic reads with validate(stamp), allowing readers to run without acquiring any lock if no write occurs."
        ],
        "keyTakeaways": [
          "Use LongAdder instead of AtomicLong for high-throughput write-heavy counters.",
          "Use StampedLock optimistic reads for read-heavy cache lookups where writes are rare.",
          "Always call lock.unlock() in a finally block immediately following lock.lock()."
        ],
        "codeSample": {
          "title": "High-Performance Optimistic Reading with StampedLock",
          "description": "Safe optimistic read without blocking concurrent writers.",
          "language": "java",
          "code": "package com.edxpro.locks;\n\nimport java.util.concurrent.locks.StampedLock;\n\npublic class OptimisticCoordinateHolder {\n    private double x, y;\n    private final StampedLock sl = new StampedLock();\n\n    public void move(double deltaX, double deltaY) {\n        long stamp = sl.writeLock();\n        try {\n            x += deltaX;\n            y += deltaY;\n        } finally {\n            sl.unlockWrite(stamp);\n        }\n    }\n\n    public double distanceFromOrigin() {\n        // 1. Attempt optimistic read (Acquires ZERO lock!)\n        long stamp = sl.tryOptimisticRead();\n        double currentX = x;\n        double currentY = y;\n\n        // 2. Validate if a writer intervened during our read\n        if (!sl.validate(stamp)) {\n            // Fallback: A write occurred! Upgrade to pessimistic read lock\n            stamp = sl.readLock();\n            try {\n                currentX = x;\n                currentY = y;\n            } finally {\n                sl.unlockRead(stamp);\n            }\n        }\n        return Math.sqrt(currentX * currentX + currentY * currentY);\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-cas-1",
            "question": "Why is LongAdder significantly faster than AtomicLong under high write contention across multiple CPU cores?",
            "options": [
              "Because LongAdder runs in 32-bit mode",
              "Because LongAdder maintains an array of counter cells striped across CPU cache lines, reducing false sharing and bus contention",
              "Because LongAdder does not guarantee accuracy",
              "Because LongAdder uses disk caching"
            ],
            "correctIndex": 1,
            "explanation": "Under contention, LongAdder dynamically allocates Cell[] slots so threads increment different memory locations, summing them only when sum() is called."
          },
          {
            "id": "q-cas-2",
            "question": "What is the key advantage of StampedLock optimistic reads over traditional ReentrantReadWriteLock?",
            "options": [
              "Optimistic reads acquire no lock at all and do not block concurrent writers, validating the read stamp afterward",
              "StampedLock is reentrant",
              "StampedLock works across different JVMs",
              "StampedLock uses less memory"
            ],
            "correctIndex": 0,
            "explanation": "tryOptimisticRead() acquires no lock and avoids updating reader count state, completely avoiding cache-coherence traffic between cores."
          },
          {
            "id": "q-cas-3",
            "question": "What happens if a thread holding a ReentrantLock crashes without entering the finally { lock.unlock(); } block?",
            "options": [
              "The JVM automatically unlocks it",
              "The lock remains acquired permanently, causing a deadlock for any other thread waiting on that lock",
              "The lock is converted to a read lock",
              "The operating system restarts the thread"
            ],
            "correctIndex": 1,
            "explanation": "Explicit locks must always be released in a finally block; failing to do so causes permanent lock abandonment and deadlocks."
          }
        ],
        "badgeReward": "Lock-Free Algorithm Guru",
        "playgroundType": "cas-simulator"
      },
      {
        "id": "thread-pool-completable-future",
        "title": "ThreadPoolExecutor & Asynchronous CompletableFuture DAGs",
        "subtitle": "Production executor tuning, work queues, and non-blocking reactive async graphs",
        "chapterId": "concurrency-virtual-threads",
        "level": "Advanced",
        "estimatedMinutes": 24,
        "summary": "Deep dive into production thread pooling: core vs max pool size, saturation policies (CallerRunsPolicy vs AbortPolicy), work-stealing ForkJoinPool, and composing complex non-blocking asynchronous DAGs with CompletableFuture (thenApplyAsync, thenCombine, allOf).",
        "realWorldScenarioTitle": "The Silent Task Dropping & OutOfMemory Queue Disaster",
        "realWorldScenarioDescription": "An order processing service used Executors.newFixedThreadPool(10). Because fixed thread pools use an unbounded LinkedBlockingQueue, 2 million unhandled tasks accumulated during a partner database downtime, consuming 12GB of heap and triggering an OutOfMemoryError. Replacing it with a bounded ArrayBlockingQueue and CallerRunsPolicy restored resilience.",
        "mentalModelAnalogy": "A ThreadPool is like an emergency room triage: You have permanent doctors on staff (corePoolSize), specialist on-call doctors (maximumPoolSize), and a waiting room (workQueue). If the waiting room is full, you need a strict policy (rejection handler) rather than letting people pile up in the hallway until the building collapses.",
        "underTheHoodNotes": [
          "Executors.newFixedThreadPool() uses an unbounded queue (Integer.MAX_VALUE), risking fatal OOM under load spikes.",
          "ThreadPoolExecutor lifecycle: NEW -> RUNNING -> SHUTDOWN -> STOP -> TIDYING -> TERMINATED.",
          "RejectedExecutionHandler policies: AbortPolicy (throws exception), CallerRunsPolicy (throttles caller by running on submitter thread), DiscardPolicy.",
          "CompletableFuture transforms callback hell into clean functional composition chains without blocking caller threads."
        ],
        "keyTakeaways": [
          "Never use Executors.newCachedThreadPool() or newFixedThreadPool() in production; always construct ThreadPoolExecutor explicitly with bounded queues.",
          "Use CallerRunsPolicy for graceful backpressure that naturally throttles incoming HTTP request ingestion.",
          "Always supply custom ExecutorService pools to CompletableFuture async stages; never let business logic pollute ForkJoinPool.commonPool()."
        ],
        "codeSample": {
          "title": "Production Bounded ThreadPool & Asynchronous Fan-Out/Fan-In Pipeline",
          "description": "Constructing a resilient thread pool and joining parallel asynchronous tasks.",
          "language": "java",
          "code": "package com.edxpro.async;\n\nimport java.util.concurrent.*;\n\npublic class CompletableFutureDAGDemo {\n    public static void main(String[] args) {\n        // Production-ready bounded thread pool with backpressure rejection\n        ThreadPoolExecutor customExecutor = new ThreadPoolExecutor(\n            4, 8, 60L, TimeUnit.SECONDS,\n            new ArrayBlockingQueue<>(500),\n            new ThreadPoolExecutor.CallerRunsPolicy()\n        );\n\n        // Asynchronous Fan-Out: Fetch user profile and credit score concurrently\n        CompletableFuture<String> userTask = CompletableFuture.supplyAsync(\n            () -> fetchUserData(\"usr_9981\"), customExecutor\n        );\n\n        CompletableFuture<Integer> creditTask = CompletableFuture.supplyAsync(\n            () -> fetchCreditScore(\"usr_9981\"), customExecutor\n        );\n\n        // Fan-In: Combine both asynchronous results when both complete\n        CompletableFuture<String> combinedDecision = userTask.thenCombineAsync(\n            creditTask,\n            (user, score) -> \"Decision for \" + user + \": Approved with Score \" + score,\n            customExecutor\n        ).exceptionally(ex -> \"Fallback: Manual Review Required (\" + ex.getMessage() + \")\");\n\n        System.out.println(combinedDecision.join());\n        customExecutor.shutdown();\n    }\n\n    private static String fetchUserData(String id) { return \"Enterprise User \" + id; }\n    private static int fetchCreditScore(String id) { return 780; }\n}"
        },
        "quiz": [
          {
            "id": "q-tp-1",
            "question": "Why should Executors.newFixedThreadPool() be avoided in high-volume production applications?",
            "options": [
              "Because it limits thread count to 1",
              "Because it creates an unbounded LinkedBlockingQueue (size 2 billion), which can consume all available heap and trigger an OutOfMemoryError under traffic spikes",
              "Because it does not support runnable tasks",
              "Because it runs slower than single threads"
            ],
            "correctIndex": 1,
            "explanation": "newFixedThreadPool uses an unbounded queue. If tasks arrive faster than worker threads can process them, the queue grows infinitely until heap exhaustion triggers an OOM."
          },
          {
            "id": "q-tp-2",
            "question": "What does ThreadPoolExecutor.CallerRunsPolicy do when the work queue is saturated?",
            "options": [
              "It terminates the JVM process",
              "It forces the thread calling submit()/execute() to run the task itself, naturally slowing down ingestion and applying backpressure",
              "It silently deletes the oldest task",
              "It retries the task 3 times"
            ],
            "correctIndex": 1,
            "explanation": "CallerRunsPolicy makes the submitting thread execute the task. This throttles incoming requests automatically because the caller is occupied executing work rather than submitting new tasks."
          },
          {
            "id": "q-tp-3",
            "question": "Which CompletableFuture method joins two independent asynchronous stages and produces a combined result?",
            "options": [
              "thenRun()",
              "thenCombineAsync()",
              "applyToEither()",
              "acceptEither()"
            ],
            "correctIndex": 1,
            "explanation": "thenCombineAsync() takes another CompletionStage and a BiFunction merger, triggering execution as soon as both stages complete."
          }
        ],
        "badgeReward": "Async Pipeline Architect",
        "playgroundType": "thread-pool-dag"
      },
      {
        "id": "virtual-threads-loom",
        "title": "Virtual Threads (Project Loom) & Structured Concurrency",
        "subtitle": "Running 1,000,000 concurrent threads with lightweight user-space continuations in Java 21+",
        "chapterId": "concurrency-virtual-threads",
        "level": "Master",
        "estimatedMinutes": 28,
        "summary": "Revolutionize high-concurrency Java: how Project Loom Virtual Threads unmount from carrier threads during blocking I/O, how continuations work under the hood, avoiding thread pinning traps, and adopting Structured Concurrency with StructuredTaskScope.",
        "realWorldScenarioTitle": "Scaling from 2,000 to 500,000 Concurrent WebSockets",
        "realWorldScenarioDescription": "A legacy chat server using standard OS platform threads crashed due to OS thread memory limits at 3,500 active connections (-Xss1M consumed 3.5GB RAM). Migrating to Java 21 Virtual Threads (Thread.ofVirtual()) allowed 500,000 concurrent active WebSocket sessions on an ordinary 8-core, 4GB server with zero reactive framework complexity.",
        "mentalModelAnalogy": "Platform threads were like reserving an entire Boeing 747 airplane for a single passenger: when they slept at a hotel (blocked on I/O), the airplane sat on the runway burning fuel. Virtual Threads are like passengers traveling in regular seats; when you sleep, the airplane carries someone else, and you get re-assigned a seat instantly when you wake up.",
        "underTheHoodNotes": [
          "Virtual threads are managed by the JVM, not the OS kernel; their stack frames are stored as ordinary objects on the JVM heap.",
          "When a virtual thread executes a blocking operation (socket read, JDBC query, sleep), it unmounts from its carrier thread (ForkJoinPool).",
          "Carrier threads are kept 100% busy executing runnable virtual threads.",
          "Thread Pinning Pitfall: If a virtual thread blocks inside a synchronized block or native method, it cannot unmount; replace synchronized with ReentrantLock!"
        ],
        "keyTakeaways": [
          "Never pool virtual threads; create them fresh per task using Executors.newVirtualThreadPerTaskExecutor().",
          "Replace synchronized blocks protecting blocking I/O with ReentrantLock to avoid carrier thread pinning.",
          "Use StructuredTaskScope for coordinated multi-task operations to eliminate thread leaks and guarantee cancel-on-error."
        ],
        "codeSample": {
          "title": "Running 100,000 Virtual Threads & StructuredTaskScope Fan-Out",
          "description": "Spawning massive concurrent tasks and coordinated structured concurrency in Java 21.",
          "language": "java",
          "code": "package com.edxpro.loom;\n\nimport java.time.Duration;\nimport java.util.concurrent.Executors;\nimport java.util.concurrent.StructuredTaskScope;\n\npublic class VirtualThreadLoomDemo {\n    public static void main(String[] args) throws Exception {\n        // 1. Spawning 100,000 Virtual Threads with zero thread memory exhaustion!\n        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n            for (int i = 0; i < 100_000; i++) {\n                final int taskId = i;\n                executor.submit(() -> {\n                    Thread.sleep(Duration.ofMillis(100)); // Unmounts from carrier thread!\n                    return taskId;\n                });\n            }\n        } // Auto-closes: awaits all 100,000 tasks cleanly\n\n        System.out.println(\"Completed 100,000 virtual thread operations!\");\n\n        // 2. Structured Concurrency: If either subtask fails, cancel the other immediately!\n        try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {\n            StructuredTaskScope.Subtask<String> userSubtask = scope.fork(() -> \"User_VIP_88\");\n            StructuredTaskScope.Subtask<String> orderSubtask = scope.fork(() -> \"Order_ID_4021\");\n\n            scope.join();           // Wait for both subtasks\n            scope.throwIfFailed();   // Propagate any exception\n\n            System.out.printf(\"Structured Result: %s -> %s%n\", \n                userSubtask.get(), orderSubtask.get());\n        }\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-loom-1",
            "question": "What happens to a Java 21 Virtual Thread when it encounters a blocking operation like socket.read() or Thread.sleep()?",
            "options": [
              "The underlying OS kernel thread freezes and waits",
              "The virtual thread yields and unmounts from its carrier thread, allowing the carrier thread to execute other virtual threads until I/O completes",
              "The virtual thread throws an InterruptedException",
              "The JVM restarts"
            ],
            "correctIndex": 1,
            "explanation": "The JVM captures the virtual thread execution continuation and unmounts it from the carrier thread, freeing the carrier thread for other work."
          },
          {
            "id": "q-loom-2",
            "question": "What causes \"Thread Pinning\" in Java Virtual Threads, preventing them from unmounting during blocking I/O?",
            "options": [
              "Calling System.out.println()",
              "Executing blocking operations inside a synchronized block or calling native JNI methods",
              "Using records",
              "Running on Linux"
            ],
            "correctIndex": 1,
            "explanation": "Because synchronized monitors are tied to OS thread stack addresses, blocking inside synchronized pins the virtual thread to its carrier thread. Use ReentrantLock instead."
          },
          {
            "id": "q-loom-3",
            "question": "Should you pool Virtual Threads using a fixed ThreadPoolExecutor?",
            "options": [
              "Yes, always pool them to save memory",
              "No, virtual threads are so lightweight (~few hundred bytes) that pooling is an anti-pattern; create them fresh per task using Executors.newVirtualThreadPerTaskExecutor()",
              "Yes, with a max pool size of 16",
              "Only when using Spring Boot"
            ],
            "correctIndex": 1,
            "explanation": "Virtual threads are designed to be disposable and cheap. Pooling them adds unnecessary synchronization overhead and limits concurrency."
          }
        ],
        "badgeReward": "Project Loom Master",
        "playgroundType": "virtual-threads-lab"
      }
    ]
  },
  {
    "id": "modern-io-networking-protocols",
    "number": 5,
    "title": "Modern I/O, Networking & High-Throughput HTTP",
    "subtitle": "From NIO.2 path channels and native HTTP/2 client to Jackson and Netty event-loops",
    "description": "Master enterprise I/O: NIO.2 Path channels, memory-mapped files, built-in java.net.http.HttpClient, serialization hazards vs Protobuf, and Netty non-blocking event-loop architectures.",
    "level": "Advanced",
    "iconName": "Network",
    "color": "#3b82f6",
    "gradient": "from-blue-500 to-indigo-600",
    "topics": [
      {
        "id": "nio2-path-channels",
        "title": "Java NIO.2, Path, Files & Asynchronous File Channels",
        "subtitle": "Zero-copy transfers, memory-mapped files, and directory event watching",
        "chapterId": "modern-io-networking-protocols",
        "level": "Intermediate",
        "estimatedMinutes": 22,
        "summary": "Transition from legacy java.io.File to modern Java NIO.2: java.nio.file.Path, high-throughput FileChannel.transferTo() zero-copy transfers, MappedByteBuffer memory-mapped files, and Directory WatchService.",
        "realWorldScenarioTitle": "The 10GB File Ingestion High CPU & Memory Thrashing Incident",
        "realWorldScenarioDescription": "A telemetry service used legacy FileInputStream and byte[] arrays to parse a 10GB CSV dump, causing continuous GC pauses and heap thrashing. Migrating to MappedByteBuffer (memory-mapped file) mapped the file directly to OS virtual memory pages, reading at 2.4 GB/sec with zero heap allocation.",
        "mentalModelAnalogy": "Legacy java.io is like reading a giant book by photocopying one page at a time onto small index cards. Memory-mapped files (MappedByteBuffer) are like turning the book directly into a virtual glass window on your wall—you can look at any chapter instantly without moving paper.",
        "underTheHoodNotes": [
          "Path is immutable and cross-platform; resolves symlinks and paths safely across Linux, macOS, and Windows.",
          "FileChannel.transferTo() invokes the Linux sendfile() kernel syscall, transferring bytes directly from page cache to network socket with zero CPU copying.",
          "ByteBuffer positions, limits, and capacities require explicit flip() to switch from writing to reading.",
          "WatchService listens to OS filesystem notifications (inotify on Linux, ReadDirectoryChangesW on Windows)."
        ],
        "keyTakeaways": [
          "Never use legacy java.io.File in modern code; always use java.nio.file.Path and Files.",
          "Use FileChannel.transferTo() for downloading large static files to achieve kernel-level zero-copy speeds.",
          "Remember to call buffer.flip() before reading from a ByteBuffer after populating it."
        ],
        "codeSample": {
          "title": "Zero-Copy File Transfer & Memory-Mapped File Inspection",
          "description": "Transferring data between channels with zero-copy and reading memory-mapped bytes.",
          "language": "java",
          "code": "package com.edxpro.nio;\n\nimport java.io.RandomAccessFile;\nimport java.nio.MappedByteBuffer;\nimport java.nio.channels.FileChannel;\nimport java.nio.file.Path;\n\npublic class NIOZeroCopyDemo {\n    public static void main(String[] args) throws Exception {\n        Path filePath = Path.of(\"large_dataset.bin\");\n\n        // Open read-only channel and map 100MB directly into virtual memory\n        try (RandomAccessFile file = new RandomAccessFile(filePath.toFile(), \"r\");\n             FileChannel channel = file.getChannel()) {\n            \n            long fileSize = channel.size();\n            MappedByteBuffer mappedBuffer = channel.map(\n                FileChannel.MapMode.READ_ONLY, 0, Math.min(fileSize, 100 * 1024 * 1024)\n            );\n\n            System.out.println(\"Mapped file into memory: \" + mappedBuffer.capacity() + \" bytes\");\n            if (mappedBuffer.hasRemaining()) {\n                byte firstByte = mappedBuffer.get();\n                System.out.printf(\"First byte: 0x%02X%n\", firstByte);\n            }\n        }\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-nio-1",
            "question": "What does calling buffer.flip() do on a java.nio.ByteBuffer?",
            "options": [
              "It clears all memory and fills it with zeroes",
              "It sets limit to the current position, resets position to 0, and prepares the buffer for reading",
              "It reverses the byte order from Big-Endian to Little-Endian",
              "It deletes the buffer from off-heap memory"
            ],
            "correctIndex": 1,
            "explanation": "flip() is called when you finish putting bytes into a buffer and want to start getting (reading) them: it sets limit = position and position = 0."
          },
          {
            "id": "q-nio-2",
            "question": "Why is FileChannel.transferTo() referred to as a \"zero-copy\" transfer mechanism?",
            "options": [
              "Because it does not cost any money",
              "Because the OS kernel transfers bytes directly from filesystem page cache to target socket without copying data into user-space JVM heap",
              "Because it deletes the source file after transfer",
              "Because it only works on empty files"
            ],
            "correctIndex": 1,
            "explanation": "Zero-copy uses kernel system calls (such as sendfile on Linux) so the data moves between OS buffers without being copied into application JVM memory."
          },
          {
            "id": "q-nio-3",
            "question": "What modern interface replaces java.io.File across modern Java applications?",
            "options": [
              "java.net.URI",
              "java.nio.file.Path and java.nio.file.Files",
              "java.util.Scanner",
              "java.lang.System"
            ],
            "correctIndex": 1,
            "explanation": "NIO.2 Path and Files provide comprehensive, cross-platform, non-blocking, and symbolic-link aware filesystem operations."
          }
        ],
        "badgeReward": "Zero-Copy Streamer",
        "playgroundType": "nio-buffer-lab"
      },
      {
        "id": "native-http-client-http2",
        "title": "Java Native HttpClient, HTTP/2 & WebSocket Streaming",
        "subtitle": "Built-in reactive HTTP engine with multiplexing and streaming body handlers",
        "chapterId": "modern-io-networking-protocols",
        "level": "Intermediate",
        "estimatedMinutes": 20,
        "summary": "Explore the modern built-in java.net.http.HttpClient: replacing legacy Apache HttpClient and HttpURLConnection with native HTTP/2 multiplexing, asynchronous non-blocking futures, reactive stream body handlers, and full-duplex WebSockets.",
        "realWorldScenarioTitle": "The Apache HttpClient Connection Pool Depletion Outage",
        "realWorldScenarioDescription": "A microservice crashed when an upstream provider delayed responses. The legacy Apache PoolingHttpClientConnectionManager reached maxTotal=200 connections, blocking 4,000 caller threads. Replacing it with Java 21 native HttpClient and CompletableFuture async pipelines eliminated connection bottlenecks.",
        "mentalModelAnalogy": "Legacy HTTP/1.1 clients were like a one-lane toll bridge: Every vehicle had to wait for the car ahead to finish paying before crossing. Native HttpClient with HTTP/2 is like a multi-lane fiber-optic tunnel where hundreds of requests travel interleaved on a single TCP connection.",
        "underTheHoodNotes": [
          "java.net.http.HttpClient supports HTTP/1.1, HTTP/2, and bidirectional WebSockets out of the box.",
          "sendAsync() returns CompletableFuture<HttpResponse<T>>, delegating I/O processing to the client thread pool.",
          "BodyHandlers (ofString, ofLines, ofByteArray, ofFile) handle streaming responses with backpressure.",
          "HTTP/2 multiplexes multiple bidirectional request streams over a single shared TCP socket connection."
        ],
        "keyTakeaways": [
          "Share a single instance of HttpClient across the entire application; it manages internal connection pools efficiently.",
          "Use HttpResponse.BodyHandlers.ofLines() to process massive NDJSON or event streams line-by-line without memory loading.",
          "Always set explicit connect and request timeouts (.timeout(Duration.ofSeconds(5))) to prevent hanging connections."
        ],
        "codeSample": {
          "title": "Asynchronous HTTP/2 Requests with Native HttpClient & Line Streaming",
          "description": "Executing non-blocking HTTP requests and streaming line responses in Java 21.",
          "language": "java",
          "code": "package com.edxpro.http;\n\nimport java.net.URI;\nimport java.net.http.HttpClient;\nimport java.net.http.HttpRequest;\nimport java.net.http.HttpResponse;\nimport java.time.Duration;\n\npublic class ModernHttpClientDemo {\n    // Reusable, thread-safe native client with HTTP/2 and connection pooling\n    private static final HttpClient HTTP_CLIENT = HttpClient.newBuilder()\n        .version(HttpClient.Version.HTTP_2)\n        .connectTimeout(Duration.ofSeconds(5))\n        .build();\n\n    public static void main(String[] args) {\n        HttpRequest request = HttpRequest.newBuilder()\n            .uri(URI.create(\"https://api.github.com/zen\"))\n            .timeout(Duration.ofSeconds(3))\n            .header(\"User-Agent\", \"edxpro-java-masterclass\")\n            .GET()\n            .build();\n\n        // Non-blocking asynchronous dispatch\n        HTTP_CLIENT.sendAsync(request, HttpResponse.BodyHandlers.ofString())\n            .thenApply(HttpResponse::body)\n            .thenAccept(body -> System.out.println(\"GitHub Zen: \" + body))\n            .join(); // Await response for demo\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-http-1",
            "question": "Why should a single HttpClient instance be reused across an application instead of created per request?",
            "options": [
              "Because creating an HttpClient requires root privileges",
              "Because HttpClient maintains internal thread pools, SSL sessions, and HTTP/2 connection keep-alive pools that should be shared",
              "Because the JVM only permits one HTTP client per process",
              "Because it clears the Metaspace"
            ],
            "correctIndex": 1,
            "explanation": "HttpClient is designed to be an immutable, thread-safe resource manager. Creating a new client per request wastes memory and destroys connection pooling benefits."
          },
          {
            "id": "q-http-2",
            "question": "How does HTTP/2 multiplexing improve client throughput over HTTP/1.1?",
            "options": [
              "It compresses text with gzip automatically",
              "It allows multiple concurrent requests and responses to travel concurrently over a single underlying TCP socket without head-of-line blocking",
              "It runs over UDP instead of TCP",
              "It encrypts passwords"
            ],
            "correctIndex": 1,
            "explanation": "HTTP/2 breaks messages into independent binary frames and multiplexes them over a single TCP stream, eliminating HTTP/1.1 connection starvation."
          },
          {
            "id": "q-http-3",
            "question": "Which BodyHandler allows processing a large streaming JSON response line-by-line without loading the entire payload into RAM?",
            "options": [
              "BodyHandlers.ofString()",
              "BodyHandlers.ofLines()",
              "BodyHandlers.discarding()",
              "BodyHandlers.ofByteArray()"
            ],
            "correctIndex": 1,
            "explanation": "BodyHandlers.ofLines() streams responses as a Stream<String>, allowing lazy line-by-line consumption with constant memory usage."
          }
        ],
        "badgeReward": "Native HTTP/2 Voyager",
        "playgroundType": "http-client-lab"
      },
      {
        "id": "serialization-jackson-protobuf",
        "title": "Serialization Evolution: Jackson, Protocol Buffers & Java Hazards",
        "subtitle": "Why Java Serializable was a billion-dollar mistake and how Protobuf solves it",
        "chapterId": "modern-io-networking-protocols",
        "level": "Advanced",
        "estimatedMinutes": 24,
        "summary": "Understand the critical vulnerabilities of standard Java ObjectInputStream serialization (RCE gadget chains), and master high-performance modern alternatives: Jackson JSON streaming parsers vs Protocol Buffers (Protobuf) schema-driven binary serialization.",
        "realWorldScenarioTitle": "The Remote Code Execution (RCE) via Deserialization Gadget Chain",
        "realWorldScenarioDescription": "An enterprise banking application exposed an endpoint accepting serialized Java objects. Attackers crafted an Apache Commons Collections gadget chain payload that executed arbitrary OS shell commands inside the bank container. Migrating to Protobuf and Jackson with strict typing completely closed the attack vector.",
        "mentalModelAnalogy": "Legacy Java serialization is like signing a blank check and inviting strangers to mail you pre-assembled mechanical robots—if an evil robotic arm arrives, your JVM executes it automatically. Protobuf is like a strict flat-pack IKEA blueprint—only known parts are allowed, and no executable code can ever hide inside.",
        "underTheHoodNotes": [
          "Java Serializable uses reflection and readObject() methods, allowing attackers to construct weaponized gadget chains.",
          "Jackson ObjectMapper uses Reflection/MethodHandles; disable default typing to prevent polymorphic deserialization attacks.",
          "Jackson Streaming API (JsonParser / JsonGenerator) provides blazing fast zero-allocation parsing for huge files.",
          "Protocol Buffers encodes data using varints and tag-length-value (TLV) wire format, producing payloads up to 10x smaller and 20x faster than JSON."
        ],
        "keyTakeaways": [
          "Never use java.io.Serializable or ObjectInputStream with untrusted data; it is intrinsically unsafe.",
          "Always use ObjectMapper with strict deserialization features (FAIL_ON_UNKNOWN_PROPERTIES, deactivateDefaultTyping).",
          "Use Protocol Buffers (gRPC) for internal microservice communication for compact payloads and backwards-compatible schema evolution."
        ],
        "codeSample": {
          "title": "High-Performance Jackson Streaming Parser vs Object Mapping",
          "description": "Streaming through JSON tokens with zero memory allocation.",
          "language": "java",
          "code": "package com.edxpro.serialization;\n\nimport com.fasterxml.jackson.core.JsonFactory;\nimport com.fasterxml.jackson.core.JsonParser;\nimport com.fasterxml.jackson.core.JsonToken;\n\npublic class JacksonStreamingDemo {\n    public static void main(String[] args) throws Exception {\n        String jsonPayload = \"{\\\"orderId\\\":\\\"ORD-1092\\\",\\\"amount\\\":499.50,\\\"currency\\\":\\\"USD\\\"}\";\n\n        JsonFactory factory = new JsonFactory();\n        try (JsonParser parser = factory.createParser(jsonPayload)) {\n            while (!parser.isClosed()) {\n                JsonToken token = parser.nextToken();\n                if (JsonToken.FIELD_NAME.equals(token)) {\n                    String fieldName = parser.currentName();\n                    parser.nextToken(); // Advance to field value\n                    System.out.printf(\"Field: %s -> Value: %s%n\", fieldName, parser.getText());\n                }\n            }\n        }\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-ser-1",
            "question": "Why is standard Java ObjectInputStream deserialization considered a severe security hazard?",
            "options": [
              "Because it slows down the garbage collector",
              "Because untrusted serialized byte streams can trigger gadget chains in classpath libraries that execute arbitrary remote code during readObject()",
              "Because it does not support strings",
              "Because it only works on Windows"
            ],
            "correctIndex": 1,
            "explanation": "Deserialization executes the constructors and readObject methods of classes present on the classpath. Attackers chain these classes together to achieve Remote Code Execution (RCE)."
          },
          {
            "id": "q-ser-2",
            "question": "What is the main performance advantage of Protocol Buffers over JSON for microservices?",
            "options": [
              "Protobuf is human-readable in Notepad",
              "Protobuf encodes data into compact binary varints and TLV bytes without field name overhead, parsing up to 20x faster with smaller network bandwidth",
              "Protobuf does not require schemas",
              "Protobuf eliminates the need for TCP sockets"
            ],
            "correctIndex": 1,
            "explanation": "Protobuf uses numerical field tags and binary varint encoding instead of verbose JSON string keys, yielding tiny payloads and instant binary decoding."
          },
          {
            "id": "q-ser-3",
            "question": "What does Jackson Streaming API (JsonParser) achieve compared to readValue(json, Class)?",
            "options": [
              "It encrypts the JSON",
              "It iterates through JSON tokens sequentially without constructing intermediate DOM node trees or allocating heap objects for skipped fields",
              "It converts JSON to XML",
              "It automatically queries the database"
            ],
            "correctIndex": 1,
            "explanation": "The streaming API operates at the token level (START_OBJECT, FIELD_NAME, VALUE_STRING), enabling multi-gigabyte parsing with zero heap spikes."
          }
        ],
        "badgeReward": "Serialization Security Guardian",
        "playgroundType": "serialization-benchmark"
      },
      {
        "id": "sockets-netty-architecture",
        "title": "Sockets, Selectors & Netty Event-Driven Architecture",
        "subtitle": "Non-blocking I/O multiplexing, ByteBuf zero-copy, and ChannelPipelines",
        "chapterId": "modern-io-networking-protocols",
        "level": "Master",
        "estimatedMinutes": 26,
        "summary": "Explore how high-performance Java servers handle 1,000,000 connections: raw Java NIO Selectors multiplexing sockets, Netty event-loop architecture, reference-counted ByteBuf memory pools, and bidirectional ChannelPipeline handlers.",
        "realWorldScenarioTitle": "The 100,000 Connection Thread Exhaustion Crash",
        "realWorldScenarioDescription": "An IoT telemetry server used traditional blocking sockets (1 thread per client). At 4,000 connected devices, the server consumed 4,000 OS threads, crushing CPU context-switching performance and running out of native memory. Rewriting with Netty event loops allowed 200,000 active devices on just 8 event-loop worker threads.",
        "mentalModelAnalogy": "Blocking I/O is like hiring one waiter per customer who stands at their table the entire hour, even while they look at the menu. Netty is like a single agile waiter carrying an iPad who serves 100 tables, stepping up only when someone raises their hand with an order (event-driven).",
        "underTheHoodNotes": [
          "Java NIO Selector uses epoll on Linux, kqueue on macOS, and IOCP on Windows to monitor thousands of channels in a single syscall.",
          "Netty EventLoop runs an infinite loop checking Selector events and executing scheduled tasks on a dedicated pinned thread.",
          "Netty ByteBuf separates readerIndex and writerIndex, eliminating the error-prone flip() requirement of java.nio.ByteBuffer.",
          "PooledByteBufAllocator uses jemalloc-inspired memory arenas to reuse off-heap memory buffers with zero garbage collection impact."
        ],
        "keyTakeaways": [
          "Never block inside a Netty EventLoop thread; offload heavy database/CPU computations to an EventExecutorGroup.",
          "Always release reference-counted Netty ByteBuf objects via ReferenceCountUtil.release() to avoid native off-heap memory leaks.",
          "ChannelPipeline organizes protocol encoders, decoders, and business handlers in a clean chain of responsibility."
        ],
        "codeSample": {
          "title": "Netty TCP Server with Pooled ByteBuf & ChannelPipeline Handler",
          "description": "Constructing an event-driven high-throughput network server.",
          "language": "java",
          "code": "package com.edxpro.netty;\n\nimport io.netty.bootstrap.ServerBootstrap;\nimport io.netty.buffer.ByteBuf;\nimport io.netty.channel.*;\nimport io.netty.channel.nio.NioEventLoopGroup;\nimport io.netty.channel.socket.SocketChannel;\nimport io.netty.channel.socket.nio.NioServerSocketChannel;\n\npublic class NettyEchoServer {\n    public static void main(String[] args) throws Exception {\n        // Boss group accepts incoming connections; Worker group handles I/O traffic\n        EventLoopGroup bossGroup = new NioEventLoopGroup(1);\n        EventLoopGroup workerGroup = new NioEventLoopGroup();\n\n        try {\n            ServerBootstrap b = new ServerBootstrap();\n            b.group(bossGroup, workerGroup)\n             .channel(NioServerSocketChannel.class)\n             .childHandler(new ChannelInitializer<SocketChannel>() {\n                 @Override\n                 protected void initChannel(SocketChannel ch) {\n                     ch.pipeline().addLast(new SimpleChannelInboundHandler<ByteBuf>() {\n                         @Override\n                         protected void channelRead0(ChannelHandlerContext ctx, ByteBuf msg) {\n                             // Echo incoming bytes directly back to client\n                             ctx.writeAndFlush(msg.retain());\n                         }\n                     });\n                 }\n             });\n\n            System.out.println(\"Netty High-Throughput Server listening on port 8080...\");\n            ChannelFuture f = b.bind(8080).sync();\n            f.channel().closeFuture().sync();\n        } finally {\n            bossGroup.shutdownGracefully();\n            workerGroup.shutdownGracefully();\n        }\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-net-1",
            "question": "What is the consequence of executing a long-running database query inside a Netty EventLoop thread?",
            "options": [
              "The query runs 10x faster",
              "The EventLoop freezes, stalling I/O processing and socket reads for all other channels managed by that EventLoop thread",
              "Netty automatically creates a new thread pool",
              "The query is cancelled"
            ],
            "correctIndex": 1,
            "explanation": "Netty EventLoops handle thousands of client connections on a single thread. Blocking an EventLoop halts processing for every client connected to that thread."
          },
          {
            "id": "q-net-2",
            "question": "How does Netty ByteBuf avoid the need for the buffer.flip() method required by standard java.nio.ByteBuffer?",
            "options": [
              "By only allowing reads and no writes",
              "By maintaining two independent indices: readerIndex and writerIndex",
              "By automatically reversing bytes",
              "By converting all numbers to strings"
            ],
            "correctIndex": 1,
            "explanation": "ByteBuf uses readerIndex and writerIndex. Writing advances writerIndex; reading advances readerIndex. This allows reading and writing without flipping state."
          },
          {
            "id": "q-net-3",
            "question": "What underlying OS mechanism allows a Java NIO Selector to monitor thousands of TCP sockets concurrently?",
            "options": [
              "Polling each socket sequentially in a while loop",
              "Operating system kernel event demultiplexers like epoll (Linux) or kqueue (macOS)",
              "Writing sockets to disk",
              "Hardware graphics accelerators"
            ],
            "correctIndex": 1,
            "explanation": "NIO Selector binds to kernel event notification systems (epoll/kqueue) that awaken the application thread only when specific socket file descriptors have pending bytes."
          }
        ],
        "badgeReward": "Netty Event-Loop Commander",
        "playgroundType": "netty-pipeline"
      }
    ]
  },
  {
    "id": "spring-boot-microservices-persistence",
    "number": 6,
    "title": "Spring Boot 3, Cloud Microservices & Database Persistence",
    "subtitle": "From IoC container internals & Hibernate N+1 traps to Spring Security 6 and Kafka streams",
    "description": "Master enterprise Spring Boot 3: auto-configuration internals, JPA/Hibernate entity lifecycles, N+1 query optimization, Spring Security 6 JWT chains, and Apache Kafka event-driven architectures.",
    "level": "Advanced",
    "iconName": "Layers",
    "color": "#eab308",
    "gradient": "from-amber-500 to-yellow-600",
    "topics": [
      {
        "id": "spring-boot3-auto-config",
        "title": "Spring Boot 3 Architecture, Auto-Configuration & IoC Container",
        "subtitle": "How Spring Boot bootstraps beans conditionally and replaces spring.factories",
        "chapterId": "spring-boot-microservices-persistence",
        "level": "Intermediate",
        "estimatedMinutes": 22,
        "summary": "Explore the internals of Spring Boot 3: ApplicationContext bootstrapping, Bean lifecycle phases (BeanPostProcessor, InitializingBean), condition evaluation (@ConditionalOnClass, @ConditionalOnMissingBean), and the new META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports registration.",
        "realWorldScenarioTitle": "The Broken Starter Conflict in Multi-Tenant Microservice",
        "realWorldScenarioDescription": "An enterprise service failed to boot because a legacy database starter bean collided with a new multi-tenant DataSource configuration. Understanding Spring Boot auto-configuration order (@AutoConfigureBefore/@AutoConfigureAfter) and @ConditionalOnMissingBean allowed developers to customize beans cleanly without breaking framework defaults.",
        "mentalModelAnalogy": "The Spring IoC container is like a modern smart factory: Instead of building every engine and bolt by hand (new Service()), you register blueprints (@Component, @Bean), and the factory assembly line automatically matches inputs, inspects dependencies, and delivers fully operational machinery.",
        "underTheHoodNotes": [
          "Spring Boot 3 uses AutoConfiguration.imports instead of legacy spring.factories for modular auto-configuration registration.",
          "Condition evaluation parses @ConditionalOnClass, @ConditionalOnProperty, and @ConditionalOnBean before creating bean definitions.",
          "BeanPostProcessors intercept bean creation: postProcessBeforeInitialization and postProcessAfterInitialization (where AOP proxies are created).",
          "ApplicationContext combines BeanFactory dependency injection with internationalization, event publishing, and environment resolution."
        ],
        "keyTakeaways": [
          "Use @ConditionalOnMissingBean when building custom internal libraries so downstream applications can override default beans.",
          "Prefer constructor injection over field injection (@Autowired on fields) for immutability and easier unit testing.",
          "Use Spring Boot Actuator (/actuator/beans, /actuator/conditions) to inspect which auto-configurations were evaluated and why."
        ],
        "codeSample": {
          "title": "Custom Spring Boot 3 Auto-Configuration Class with Conditions",
          "description": "Writing an auto-configured service bean using modern Spring Boot 3 conditions.",
          "language": "java",
          "code": "package com.edxpro.spring;\n\nimport org.springframework.boot.autoconfigure.AutoConfiguration;\nimport org.springframework.boot.autoconfigure.condition.ConditionalOnClass;\nimport org.springframework.boot.autoconfigure.condition.ConditionalOnMissingBean;\nimport org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;\nimport org.springframework.context.annotation.Bean;\n\n@AutoConfiguration\n@ConditionalOnClass(name = \"com.edxpro.audit.AuditClient\")\n@ConditionalOnProperty(prefix = \"enterprise.audit\", name = \"enabled\", havingValue = \"true\", matchIfMissing = true)\npublic class AuditAutoConfiguration {\n\n    public interface AuditClient {\n        void record(String event);\n    }\n\n    public static class DefaultAuditClient implements AuditClient {\n        public void record(String event) {\n            System.out.println(\"[AUDIT EMITTED] \" + event);\n        }\n    }\n\n    // Only instantiated if user hasn't supplied their own custom AuditClient bean!\n    @Bean\n    @ConditionalOnMissingBean(AuditClient.class)\n    public AuditClient defaultAuditClient() {\n        return new DefaultAuditClient();\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-sp-1",
            "question": "Where are auto-configuration classes registered in modern Spring Boot 3 applications?",
            "options": [
              "In web.xml",
              "In META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports",
              "In the Windows registry",
              "Directly in application.properties"
            ],
            "correctIndex": 1,
            "explanation": "Spring Boot 3 deprecated spring.factories for auto-configuration and moved to the dedicated AutoConfiguration.imports file."
          },
          {
            "id": "q-sp-2",
            "question": "What is the primary benefit of Constructor Injection over Field Injection (@Autowired on private fields)?",
            "options": [
              "Constructor injection enables immutability (final fields), prevents NullPointerExceptions, and allows easy unit testing without reflection",
              "Constructor injection makes the application boot 10x faster",
              "Constructor injection is required by SQL",
              "Constructor injection disables garbage collection"
            ],
            "correctIndex": 0,
            "explanation": "Constructor injection allows fields to be marked final, ensures all dependencies are satisfied at instantiation time, and allows tests to pass mocks directly."
          },
          {
            "id": "q-sp-3",
            "question": "Where does Spring AOP wrap beans into dynamic proxies during the bean lifecycle?",
            "options": [
              "Inside the garbage collector",
              "Inside BeanPostProcessor.postProcessAfterInitialization()",
              "During javac compilation",
              "When the database connects"
            ],
            "correctIndex": 1,
            "explanation": "BeanPostProcessor.postProcessAfterInitialization() is the standard hook where Spring creates CGLIB or JDK dynamic proxies for transactional or security interception."
          }
        ],
        "badgeReward": "Spring Boot 3 Core Architect",
        "playgroundType": "spring-ioc-graph"
      },
      {
        "id": "spring-web-validation-problem-detail",
        "title": "RESTful APIs, Jakarta Validation & ProblemDetail RFC 9457",
        "subtitle": "Spring Web MVC, validation annotations, global error handling and modern RestClient",
        "chapterId": "enterprise-spring-cloud",
        "level": "Advanced",
        "estimatedMinutes": 22,
        "summary": "Build industrial RESTful APIs with Spring Boot 3: @RestController, request mapping, Jakarta Bean Validation (@Valid, @NotNull, @Size, @Positive), centralized error interception with @ControllerAdvice, standardized RFC 9457 ProblemDetail payloads, and modern fluent Spring 6 RestClient.",
        "realWorldScenarioTitle": "The Inconsistent 500 Error & Negative Inventory Exploit",
        "realWorldScenarioDescription": "An e-commerce API returned unformatted stack traces on errors and allowed clients to submit negative item quantities due to missing controller validation. Implementing Jakarta Validation stopped invalid payloads before hitting the database, and @ControllerAdvice formatted all errors into standard RFC 9457 ProblemDetail JSON specifications.",
        "mentalModelAnalogy": "Jakarta Validation is like the security guard at an airport check-in counter who inspects passports and baggage weight before you ever reach the boarding gate. ProblemDetail is a standardized international ticket explaining exactly what went wrong if your baggage fails inspection.",
        "underTheHoodNotes": [
          "@RestController is a composed annotation combining @Controller and @ResponseBody, automatically serializing return values to JSON via Jackson.",
          "Spring uses Hibernate Validator (the Jakarta Validation reference implementation) to validate method parameters marked with @Valid or @Validated.",
          "Validation errors trigger MethodArgumentNotValidException before the controller method executes, protecting service and database layers.",
          "Spring Boot 3 natively supports RFC 9457 ProblemDetail (type, title, status, detail, instance) as the standard HTTP error representation.",
          "Spring 6 introduced RestClient: a modern, fluent, synchronous HTTP client that replaces RestTemplate while sharing HTTP message converters."
        ],
        "keyTakeaways": [
          "Always validate DTOs at the controller boundary using Jakarta Validation annotations (@NotNull, @Size, @Email).",
          "Use @ControllerAdvice and ResponseEntityExceptionHandler to return clean, standardized RFC 9457 ProblemDetail responses.",
          "Never leak raw exception stack traces or SQL errors to client API consumers in production.",
          "Use Spring 6 RestClient for synchronous outbound HTTP calls with a clean, functional builder API."
        ],
        "codeSample": {
          "title": "Building a Validated REST Controller with ProblemDetail & RestClient",
          "description": "Production REST endpoint with validation, global exception handling, and client calls.",
          "language": "java",
          "code": "package com.edxpro.springweb;\n\nimport jakarta.validation.Valid;\nimport jakarta.validation.constraints.*;\nimport org.springframework.http.*;\nimport org.springframework.web.bind.annotation.*;\nimport org.springframework.web.client.RestClient;\nimport java.math.BigDecimal;\nimport java.net.URI;\n\n// 1. Validated Request DTO\npublic record CreateOrderRequest(\n    @NotBlank(message = \"Customer ID is required\")\n    String customerId,\n\n    @NotNull(message = \"Order total is mandatory\")\n    @Positive(message = \"Order total must be greater than zero\")\n    BigDecimal totalAmount\n) {}\n\n// 2. Production REST Controller\n@RestController\n@RequestMapping(\"/api/v1/orders\")\npublic class OrderController {\n    @PostMapping\n    public ResponseEntity<String> placeOrder(@Valid @RequestBody CreateOrderRequest request) {\n        // Safe to process: validated against negative numbers and nulls!\n        return ResponseEntity.status(HttpStatus.CREATED)\n            .body(\"Order confirmed for: \" + request.customerId());\n    }\n}\n\n// 3. Centralized RFC 9457 Global Error Handler\n@RestControllerAdvice\nclass GlobalExceptionHandler {\n    @ExceptionHandler(IllegalArgumentException.class)\n    public ProblemDetail handleIllegalArgument(IllegalArgumentException ex) {\n        ProblemDetail problem = ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, ex.getMessage());\n        problem.setTitle(\"Invalid Request Parameter\");\n        problem.setType(URI.create(\"https://edxpro.in/errors/bad-request\"));\n        return problem;\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-rest-1",
            "question": "Which annotation is required on a controller method parameter to trigger Jakarta Bean Validation on a request body?",
            "options": [
              "@Check",
              "@Valid or @Validated",
              "@Sanitize",
              "@NotNullOnly"
            ],
            "correctIndex": 1,
            "explanation": "Marking a method parameter with @Valid (from Jakarta Validation) or @Validated (Spring) tells Spring MVC to run the validator engine on the payload before method execution."
          },
          {
            "id": "q-rest-2",
            "question": "What is RFC 9457 ProblemDetail, supported natively in Spring Boot 3?",
            "options": [
              "A database migration tool",
              "An IETF standard format for HTTP API error responses containing type, title, status, and detail fields",
              "A protocol for compressing JSON responses",
              "A microservices service discovery registry"
            ],
            "correctIndex": 1,
            "explanation": "RFC 9457 defines Problem Details for HTTP APIs: a standardized machine-readable JSON structure specifying error type URI, title, HTTP status, detail message, and instance URI."
          },
          {
            "id": "q-rest-3",
            "question": "What is Spring 6 RestClient?",
            "options": [
              "A legacy thread-blocking client deprecated in Spring Boot 3",
              "A modern, synchronous, fluent HTTP client offering the ergonomics of WebClient without reactive WebFlux dependencies",
              "A replacement for Kafka",
              "An in-memory database"
            ],
            "correctIndex": 1,
            "explanation": "Spring 6 introduced RestClient as a modern, fluent alternative to RestTemplate, providing an intuitive builder API for synchronous HTTP calls using standard Spring message converters."
          }
        ],
        "badgeReward": "REST API Artisan",
        "playgroundType": "spring-rest"
      },
      {
        "id": "jpa-hibernate-nplus1",
        "title": "Spring Data JPA, Hibernate Internals & The N+1 Query Trap",
        "subtitle": "Entity states, first-level session caches, dirty checking, and JOIN FETCH optimization",
        "chapterId": "spring-boot-microservices-persistence",
        "level": "Advanced",
        "estimatedMinutes": 26,
        "summary": "Master Hibernate and JPA persistence mechanics: Entity lifecycle states (Transient, Persistent, Detached, Removed), First-level Session cache, automatic dirty checking, and solving the infamous N+1 query disaster using JOIN FETCH and @EntityGraph.",
        "realWorldScenarioTitle": "The 10,001 SQL Queries Outage on Dashboard Load",
        "realWorldScenarioDescription": "An enterprise dashboard loading 100 customer records took 8.5 seconds and saturated the PostgreSQL connection pool. Hibernate executed 1 query to fetch the customers, followed by 100 individual queries to fetch each customer orders (the N+1 query problem). Adding a single JOIN FETCH in the repository reduced the query count to 1 and execution time to 12ms.",
        "mentalModelAnalogy": "The N+1 query problem is like going grocery shopping for 20 dinner ingredients, but driving home after picking up each individual item instead of putting everything into a single shopping cart (JOIN FETCH) and checking out once.",
        "underTheHoodNotes": [
          "Hibernate manages entities in 4 states: Transient (new), Persistent (managed by session), Detached (session closed), Removed.",
          "Dirty checking: Hibernate snapshots entity state when loaded; during flush(), it compares current values to the snapshot and emits SQL UPDATEs only if fields mutated.",
          "Lazy loading uses ByteBuddy proxy objects; accessing an uninitialized lazy collection outside a transaction throws LazyInitializationException.",
          "N+1 occurs when navigating @OneToMany or @ManyToOne relationships configured as LAZY or EAGER without a JOIN FETCH."
        ],
        "keyTakeaways": [
          "Always configure all relationships as FetchType.LAZY by default; never use EAGER.",
          "Use @Query(\"SELECT c FROM Customer c JOIN FETCH c.orders\") or @EntityGraph to eagerly fetch associations in a single query.",
          "Tune HikariCP connection pool settings (maximumPoolSize = 2 * CPU_CORES + DISK_COUNT) for maximum throughput."
        ],
        "codeSample": {
          "title": "Eliminating the N+1 Query Problem with JOIN FETCH & EntityGraph",
          "description": "Writing optimal Spring Data JPA queries with single-pass relation joins.",
          "language": "java",
          "code": "package com.edxpro.jpa;\n\nimport org.springframework.data.jpa.repository.EntityGraph;\nimport org.springframework.data.jpa.repository.JpaRepository;\nimport org.springframework.data.jpa.repository.Query;\nimport org.springframework.data.repository.query.Param;\nimport java.util.List;\n\npublic interface OrderRepository extends JpaRepository<OrderEntity, Long> {\n\n    // 1. Solution via explicit JPQL JOIN FETCH (Single SQL query joins orders + line items!)\n    @Query(\"SELECT o FROM OrderEntity o JOIN FETCH o.items WHERE o.status = :status\")\n    List<OrderEntity> findAllWithItemsByStatus(@Param(\"status\") String status);\n\n    // 2. Solution via declarative @EntityGraph\n    @EntityGraph(attributePaths = {\"customer\", \"items\"})\n    @Query(\"SELECT o FROM OrderEntity o WHERE o.totalAmount > :minAmount\")\n    List<OrderEntity> findHighValueOrders(@Param(\"minAmount\") double minAmount);\n}"
        },
        "quiz": [
          {
            "id": "q-jpa-1",
            "question": "What is the N+1 query problem in Hibernate and Spring Data JPA?",
            "options": [
              "A mathematical formula for database sharding",
              "Executing 1 initial query to fetch N parent records, followed by N separate queries to fetch the associated child records for each parent",
              "A syntax error in SQL statements",
              "Having more than N database connections open"
            ],
            "correctIndex": 1,
            "explanation": "When loading a list of entities with lazily-loaded associations, iterating over each entity child triggers a separate SQL query per parent, causing catastrophic database load."
          },
          {
            "id": "q-jpa-2",
            "question": "How does Hibernate dirty checking work under the hood?",
            "options": [
              "It monitors filesystem timestamps",
              "When an entity is loaded into the PersistenceContext, Hibernate stores an internal snapshot array of its field values; on flush(), it compares current fields to the snapshot and generates SQL UPDATEs only for mutated fields",
              "It requires manual calls to session.save() for every field changed",
              "It runs a background thread every 5 seconds"
            ],
            "correctIndex": 1,
            "explanation": "Hibernate compares the entity current state against the original snapshot stored in the First-Level Cache during session.flush(), automatically saving changes without explicit update calls."
          },
          {
            "id": "q-jpa-3",
            "question": "What causes a LazyInitializationException in Spring applications?",
            "options": [
              "Accessing a lazy-loaded association or collection after the Hibernate Session/Transaction has already closed",
              "Running out of heap memory",
              "Using Java records as entities",
              "Database timeout"
            ],
            "correctIndex": 0,
            "explanation": "Lazy associations are represented by uninitialized ByteBuddy proxies. If accessed after the transaction or persistence context closes, the proxy cannot reach the database and throws an exception."
          }
        ],
        "badgeReward": "Hibernate Query Optimizer",
        "playgroundType": "hibernate-nplusone"
      },
      {
        "id": "spring-security6-jwt",
        "title": "Spring Security 6, OAuth2 & JWT Stateless Architecture",
        "subtitle": "Filter chain architectures, Lambda DSL, and zero-session microservice security",
        "chapterId": "spring-boot-microservices-persistence",
        "level": "Advanced",
        "estimatedMinutes": 24,
        "summary": "Master modern Spring Security 6: SecurityFilterChain bean configuration using the Lambda DSL, DelegatingFilterProxy, SecurityContextHolder thread-local propagation, stateless JWT authentication, and method-level authorization with @PreAuthorize.",
        "realWorldScenarioTitle": "The Broken Security Filter Order Authentication Bypass",
        "realWorldScenarioDescription": "A developer registered a custom API token filter without specifying its position in the Spring Security filter chain. The filter ran after the UsernamePasswordAuthenticationFilter, allowing unauthenticated requests to bypass authorization. Configuring the filter explicitly via addFilterBefore() restored enterprise security.",
        "mentalModelAnalogy": "Spring Security is like airport security: You pass through a series of checkpoints in a strict sequence (Filter Chain)—ticket check (CSRF/CORS), passport scan (JWT authentication), luggage X-ray (Rate limiting), and boarding pass check (Role authorization). If any checkpoint fails, you are turned back immediately.",
        "underTheHoodNotes": [
          "SecurityFilterChain is a pipeline of javax/jakarta.servlet.Filter beans managed by DelegatingFilterProxy.",
          "Spring Security 6 enforces stateless sessions with SessionCreationPolicy.STATELESS for REST APIs.",
          "SecurityContextHolder stores Authentication tokens in a ThreadLocal by default (can be configured for Virtual Threads).",
          "Method security (@EnableMethodSecurity) generates dynamic AOP advice inspecting SpEL expressions (@PreAuthorize(\"hasRole('ADMIN')\"))."
        ],
        "keyTakeaways": [
          "Use Spring Security 6 Lambda DSL (http -> http.csrf(AbstractHttpConfigurer::disable)) instead of deprecated WebSecurityConfigurerAdapter.",
          "For stateless REST APIs, always set SessionCreationPolicy.STATELESS and disable CSRF protection.",
          "Always extract and validate JWT cryptographic signatures before assigning roles into SecurityContextHolder."
        ],
        "codeSample": {
          "title": "Spring Security 6 SecurityFilterChain & Stateless JWT Filter",
          "description": "Modern declarative security filter chain configuration using Lambda DSL.",
          "language": "java",
          "code": "package com.edxpro.security;\n\nimport org.springframework.context.annotation.Bean;\nimport org.springframework.context.annotation.Configuration;\nimport org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;\nimport org.springframework.security.config.annotation.web.builders.HttpSecurity;\nimport org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;\nimport org.springframework.security.config.http.SessionCreationPolicy;\nimport org.springframework.security.web.SecurityFilterChain;\nimport org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;\n\n@Configuration\n@EnableMethodSecurity\npublic class SecurityConfiguration {\n\n    @Bean\n    public SecurityFilterChain securityFilterChain(HttpSecurity http, JwtAuthenticationFilter jwtFilter) throws Exception {\n        return http\n            .csrf(AbstractHttpConfigurer::disable)\n            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))\n            .authorizeHttpRequests(auth -> auth\n                .requestMatchers(\"/api/v1/auth/**\", \"/actuator/health\").permitAll()\n                .requestMatchers(\"/api/v1/admin/**\").hasRole(\"ADMIN\")\n                .anyRequest().authenticated()\n            )\n            .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)\n            .build();\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-sec-1",
            "question": "How has Spring Security 6 modernized its configuration compared to legacy versions?",
            "options": [
              "By requiring XML configuration files",
              "By deprecating WebSecurityConfigurerAdapter and adopting component-based SecurityFilterChain beans with Lambda DSL",
              "By removing all security filters",
              "By only running on Apache Tomcat"
            ],
            "correctIndex": 1,
            "explanation": "Spring Security 6 eliminated WebSecurityConfigurerAdapter and enforces functional Lambda DSL configurations returning a SecurityFilterChain bean."
          },
          {
            "id": "q-sec-2",
            "question": "Where is the currently authenticated user credentials stored during the processing of an HTTP request in Spring Security?",
            "options": [
              "In the browser cookies",
              "In SecurityContextHolder, which holds the Authentication object in a ThreadLocal variable",
              "In the database server memory",
              "In a static global list"
            ],
            "correctIndex": 1,
            "explanation": "SecurityContextHolder provides thread-bound access to the SecurityContext containing the Authentication object of the current caller."
          },
          {
            "id": "q-sec-3",
            "question": "Why is CSRF (Cross-Site Request Forgery) protection typically disabled in stateless REST microservices using JWT tokens?",
            "options": [
              "Because CSRF tokens slow down the network",
              "Because stateless REST APIs do not store session cookies in browser cookie jars, and browsers do not automatically send JWT headers on cross-site requests",
              "Because CSRF only works on mobile devices",
              "Because Spring Security 6 removed CSRF entirely"
            ],
            "correctIndex": 1,
            "explanation": "CSRF exploits automatic browser cookie transmission. APIs using Authorization: Bearer <token> headers are immune to classic CSRF attacks."
          }
        ],
        "badgeReward": "Spring Security Architect",
        "playgroundType": "spring-security-chain"
      },
      {
        "id": "kafka-event-driven-microservices",
        "title": "Event-Driven Microservices: Kafka, RabbitMQ & Spring Cloud Stream",
        "subtitle": "Partitions, consumer groups, offset management, and the transactional outbox pattern",
        "chapterId": "spring-boot-microservices-persistence",
        "level": "Master",
        "estimatedMinutes": 26,
        "summary": "Build resilient distributed systems with Apache Kafka: topic partitions, consumer group rebalancing, offset commit strategies, idempotent event processing, and eliminating dual-write distributed transaction failures using the Transactional Outbox Pattern.",
        "realWorldScenarioTitle": "The Dual-Write Data Inconsistency Disaster",
        "realWorldScenarioDescription": "An order service saved orders to PostgreSQL and then immediately published an event to Kafka. When Kafka experienced a network timeout, the database commit succeeded but the message was lost, leaving warehouse workers with orphaned unfulfilled orders. Implementing the Transactional Outbox Pattern with Debezium CDC guaranteed at-least-once message delivery.",
        "mentalModelAnalogy": "Kafka is like a high-speed airport conveyor belt with multiple sorted lanes (partitions): Travelers in the same group (consumer group) each take responsibility for one lane. When a traveler leaves, the group automatically redistributes lanes (rebalance) without stopping the luggage flow.",
        "underTheHoodNotes": [
          "Kafka topics are partitioned commit logs stored on disk sequentially, achieving multi-megabyte/sec sequential disk write speeds.",
          "Consumers within the same group divide partitions; maximum concurrency for a topic equals its partition count.",
          "Offsets track consumer progress; at-least-once processing requires committing offsets only AFTER message handling completes.",
          "Transactional Outbox Pattern writes domain mutations and outbound events into the same relational database transaction, preventing partial failure."
        ],
        "keyTakeaways": [
          "Design all Kafka event consumers to be idempotent (deduplicate by unique event ID) to safely handle retried deliveries.",
          "Never use distributed XA two-phase commit transactions across microservices; use the Transactional Outbox Pattern or Sagas.",
          "Route poisonous unprocessable messages to a Dead-Letter Queue (DLQ) after 3 exponential backoff retries."
        ],
        "codeSample": {
          "title": "Idempotent Spring Kafka Consumer with Dead-Letter Topic Error Handling",
          "description": "Consuming events with retry backoff and dead-letter queue routing.",
          "language": "java",
          "code": "package com.edxpro.kafka;\n\nimport org.springframework.kafka.annotation.DltHandler;\nimport org.springframework.kafka.annotation.KafkaListener;\nimport org.springframework.kafka.annotation.RetryableTopic;\nimport org.springframework.kafka.support.KafkaHeaders;\nimport org.springframework.messaging.handler.annotation.Header;\nimport org.springframework.stereotype.Service;\n\n@Service\npublic class OrderEventConsumer {\n\n    // Automatically retries 3 times with exponential backoff before sending to DLT (Dead Letter Topic)\n    @RetryableTopic(attempts = \"3\", backoff = @org.springframework.retry.annotation.Backoff(delay = 1000, multiplier = 2.0))\n    @KafkaListener(topics = \"orders.placed.v1\", groupId = \"inventory-service-group\")\n    public void consumeOrderEvent(String orderJson, @Header(KafkaHeaders.RECEIVED_KEY) String orderId) {\n        System.out.printf(\"Processing Order Event [%s]: %s%n\", orderId, orderJson);\n        \n        // Idempotent processing logic: check if orderId was already processed in Redis/Postgres\n        if (orderJson.contains(\"POISON_PILL\")) {\n            throw new IllegalArgumentException(\"Simulated corrupted payload for order: \" + orderId);\n        }\n    }\n\n    // Dead-Letter Topic (DLT) handler for unrecoverable errors\n    @DltHandler\n    public void handleDeadLetter(String payload, @Header(KafkaHeaders.RECEIVED_TOPIC) String topic) {\n        System.err.printf(\"[ALERT - DLQ] Poison event routed to DLQ from %s: %s%n\", topic, payload);\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-kaf-1",
            "question": "What limits the maximum number of active parallel consumers in a single Kafka consumer group for a given topic?",
            "options": [
              "The amount of RAM on the consumer server",
              "The number of partitions in the Kafka topic (one consumer per partition max)",
              "The speed of the network router",
              "The JVM heap size"
            ],
            "correctIndex": 1,
            "explanation": "Kafka assigns each partition to exactly one consumer within a consumer group. If you have 6 partitions and 8 consumers in a group, 2 consumers remain idle."
          },
          {
            "id": "q-kaf-2",
            "question": "What is the Transactional Outbox Pattern used for in microservices?",
            "options": [
              "To speed up email delivery",
              "To solve the dual-write problem by saving domain entity mutations and outbound event messages in the same atomic database transaction, ensuring events are never lost",
              "To compress Kafka messages with gzip",
              "To encrypt database passwords"
            ],
            "correctIndex": 1,
            "explanation": "It guarantees consistency: events are written to an outbox table in the same ACID transaction as the business data, then published asynchronously to Kafka via CDC or a poller."
          },
          {
            "id": "q-kaf-3",
            "question": "Why must consumers in event-driven systems be built to be idempotent?",
            "options": [
              "Because Kafka guarantees strictly-once delivery across all network failure scenarios",
              "Because network timeouts and consumer rebalances can cause messages to be redelivered, and processing the same event twice must not corrupt state",
              "Because idempotency reduces CPU temperatures",
              "Because Kafka requires it at compile time"
            ],
            "correctIndex": 1,
            "explanation": "Distributed message brokers typically provide at-least-once delivery. Idempotent consumers ensure that processing redelivered duplicates produces the same valid state."
          }
        ],
        "badgeReward": "Event-Driven Architect",
        "playgroundType": "kafka-partitions"
      },
      {
        "id": "testing-junit5-mockito-testcontainers",
        "title": "Enterprise Testing: JUnit 5, Mockito & Real Containers (Testcontainers)",
        "subtitle": "Unit tests, mocking boundaries, Spring Boot test slices and zero-mock Docker integration testing",
        "chapterId": "enterprise-spring-cloud",
        "level": "Masterclass",
        "estimatedMinutes": 24,
        "summary": "Master modern enterprise Java testing: JUnit 5 Jupiter engine (@Test, @ParameterizedTest, assertAll), Mockito mocking and verification (@Mock, @InjectMocks, verify()), Spring Boot test slices (@WebMvcTest, @DataJpaTest), and Testcontainers spinning up real PostgreSQL and Kafka Docker containers for production-parity integration testing.",
        "realWorldScenarioTitle": "The H2 Database Mirage & Production SQL Incompatibility",
        "realWorldScenarioDescription": "A banking team ran integration tests against an in-memory H2 database. All tests passed, but deployment to production crashed because PostgreSQL-specific JSONB operators, window functions, and locking hints were completely incompatible with H2. Replacing H2 with Testcontainers running real PostgreSQL containers eliminated all environment drift.",
        "mentalModelAnalogy": "Unit tests with Mockito are like flight simulators: Safe, fast, but mock the physical world. Testcontainers is an actual aircraft flying in controlled weather: You test against the real database and message broker inside disposable Docker containers.",
        "underTheHoodNotes": [
          "JUnit 5 is composed of three subsystems: JUnit Platform (test launcher), JUnit Jupiter (modern programming model), and JUnit Vintage (backward compatibility with JUnit 3/4).",
          "Mockito generates dynamic bytecode proxies (using ByteBuddy) to intercept method invocations, record calls, and stub return values.",
          "Spring Boot slice annotations (@WebMvcTest, @DataJpaTest) only initialize a minimal subset of the application context, making slice tests 10x faster than full @SpringBootTest.",
          "Testcontainers communicates directly with the Docker daemon via the Docker API; the Ryuk container automatically reaps and destroys containers when the JVM exits.",
          "@ServiceConnection (introduced in Spring Boot 3.1) automatically binds Testcontainers database/broker connection properties into Spring Environment with zero manual @DynamicPropertySource configuration."
        ],
        "keyTakeaways": [
          "Use JUnit 5 @ParameterizedTest with @CsvSource or @MethodSource to test wide boundary value permutations cleanly.",
          "Never test against H2 if production runs PostgreSQL or MySQL; use Testcontainers for 100% production database fidelity.",
          "Spring Boot 3.1+ @ServiceConnection eliminates dynamic property boilerplate when configuring Testcontainers.",
          "Mock external boundaries (payment gateways, third-party APIs); verify real persistence and queries with Testcontainers."
        ],
        "codeSample": {
          "title": "Unit Testing with Mockito & Integration Testing with Testcontainers",
          "description": "Testing business logic with Mockito and verifying real PostgreSQL queries with Testcontainers.",
          "language": "java",
          "code": "package com.edxpro.testing;\n\nimport org.junit.jupiter.api.*;\nimport org.junit.jupiter.params.ParameterizedTest;\nimport org.junit.jupiter.params.provider.ValueSource;\nimport org.mockito.*;\nimport org.springframework.boot.test.context.SpringBootTest;\nimport org.springframework.boot.testcontainers.service.connection.ServiceConnection;\nimport org.testcontainers.containers.PostgreSQLContainer;\nimport org.testcontainers.junit.jupiter.Container;\nimport org.testcontainers.junit.jupiter.Testcontainers;\n\nimport static org.junit.jupiter.api.Assertions.*;\nimport static org.mockito.Mockito.*;\n\n// 1. Enterprise Integration Test with Real PostgreSQL Docker Container\n@Testcontainers\n@SpringBootTest\nclass OrderServiceIntegrationTest {\n    // Spins up real PostgreSQL container for production fidelity!\n    @Container\n    @ServiceConnection\n    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>(\"postgres:16-alpine\");\n\n    @Test\n    void shouldPersistOrderAgainstRealPostgresDatabase() {\n        assertTrue(postgres.isRunning(), \"Real PostgreSQL container is running!\");\n    }\n\n    // 2. Parameterized Boundary Value Testing with JUnit 5\n    @ParameterizedTest\n    @ValueSource(doubles = { 10.0, 50.0, 999.99 })\n    void shouldAcceptValidOrderAmounts(double amount) {\n        assertTrue(amount > 0, \"Amount must be positive\");\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-test-1",
            "question": "Why is Testcontainers preferred over in-memory databases like H2 for modern integration testing?",
            "options": [
              "Testcontainers does not require Docker",
              "It runs the exact same database engine and version as production (e.g. real PostgreSQL), preventing dialect, syntax, and lock behavior discrepancies",
              "H2 is faster than unit tests",
              "Testcontainers only works with Java 8"
            ],
            "correctIndex": 1,
            "explanation": "In-memory databases like H2 often lack support for native production database features (JSONB, window functions, lock escalation, sequences). Testcontainers runs real Docker containers, ensuring 100% production parity."
          },
          {
            "id": "q-test-2",
            "question": "What feature did Spring Boot 3.1 introduce to simplify connecting Testcontainers to Spring Boot applications?",
            "options": [
              "@ServiceConnection",
              "@FastTest",
              "@AutoDocker",
              "@DisableMock"
            ],
            "correctIndex": 0,
            "explanation": "Spring Boot 3.1 introduced @ServiceConnection, which automatically discovers and injects database JDBC URLs, usernames, passwords, and Kafka bootstrap servers from Testcontainers into the Spring Environment."
          },
          {
            "id": "q-test-3",
            "question": "What is the difference between @Mock and @Spy in Mockito?",
            "options": [
              "@Mock creates a dummy object with default null/0 responses; @Spy wraps a real instance and calls real methods unless explicitly stubbed",
              "@Spy is deprecated",
              "@Mock only works on interfaces while @Spy only works on records",
              "There is no difference"
            ],
            "correctIndex": 0,
            "explanation": "@Mock creates a complete dummy mock where all methods return defaults (null, 0, false) unless stubbed. @Spy wraps a real object instance, executing actual real implementation methods unless explicitly stubbed."
          }
        ],
        "badgeReward": "Quality Assurance Titan",
        "playgroundType": "test-runner"
      }
    ]
  },
  {
    "id": "graalvm-observability-tuning",
    "number": 7,
    "title": "GraalVM Native Image, Observability & Production Tuning",
    "subtitle": "From 15ms Ahead-Of-Time compilation to OpenTelemetry tracing and container tuning",
    "description": "Master advanced production operations: GraalVM Native Image AOT compilation, Micrometer & OpenTelemetry distributed tracing, Resilience4j circuit breakers, and container-aware JVM tuning.",
    "level": "Master",
    "iconName": "Activity",
    "color": "#f43f5e",
    "gradient": "from-rose-500 to-red-600",
    "topics": [
      {
        "id": "graalvm-native-image-aot",
        "title": "Ahead-Of-Time (AOT) Compilation & GraalVM Native Image",
        "subtitle": "Sub-15ms startup, 30MB memory footprint, and the Closed-World assumption",
        "chapterId": "graalvm-observability-tuning",
        "level": "Master",
        "estimatedMinutes": 26,
        "summary": "Explore GraalVM Native Image Ahead-Of-Time (AOT) compilation: how SubstrateVM compiles Java bytecode directly into a standalone native OS binary, achieving 15ms instant cold-starts and 30MB RSS memory footprints for serverless and Kubernetes deployments.",
        "realWorldScenarioTitle": "Kubernetes Horizontal Pod Autoscaling (HPA) Latency Disaster",
        "realWorldScenarioDescription": "A containerized JVM service took 35 seconds and 450MB RAM to boot up when Kubernetes scaled up pods during traffic surges. By the time pods became ready, the traffic spike had already overwhelmed existing instances. Compiling with GraalVM Native Image reduced startup to 22 milliseconds and memory to 38MB, enabling instantaneous auto-scaling.",
        "mentalModelAnalogy": "A standard JVM is like a mobile kitchen that packs raw ingredients and spends 20 minutes setting up stoves and prepping food upon arrival (JIT warmup). GraalVM Native Image is like a pre-baked, freeze-dried meal ready to eat in 2 seconds flat.",
        "underTheHoodNotes": [
          "Closed-World Assumption: GraalVM analyzes all reachable bytecode at build time; unreachable code is permanently stripped from the native binary.",
          "Dynamic features (reflection, serialization, JNI, dynamic proxies) require reachability-metadata.json configuration.",
          "SubstrateVM is a tiny embedded runtime included inside the binary providing memory management and thread scheduling.",
          "Build-time vs Runtime initialization: Classes can be initialized at build time to pre-compute static data structures into the binary image heap."
        ],
        "keyTakeaways": [
          "Use GraalVM Native Image for AWS Lambda, Google Cloud Run, and Kubernetes workloads where instant startup and low memory dominate.",
          "Use Spring Boot 3 AOT plugin (spring-boot:build-image) to automatically generate reflection metadata for Spring beans.",
          "For long-running high-throughput workloads with heavy peak load, standard HotSpot C2 JIT can still outperform AOT due to runtime profile-guided optimizations."
        ],
        "codeSample": {
          "title": "Spring Boot 3 Native Image Build & Reflection Configuration",
          "description": "Compiling a native executable and declaring reflection reachability hints.",
          "language": "java",
          "code": "package com.edxpro.graalvm;\n\nimport org.springframework.aot.hint.RuntimeHints;\nimport org.springframework.aot.hint.RuntimeHintsRegistrar;\n\n// Registering reachability metadata for dynamic reflection in GraalVM Native Image\npublic class DomainRuntimeHints implements RuntimeHintsRegistrar {\n    @Override\n    public void registerHints(RuntimeHints hints, ClassLoader classLoader) {\n        // Informs GraalVM compiler that this record will be reflected at runtime by JSON mappers\n        hints.reflection().registerType(\n            com.edxpro.records.TransactionRecord.class,\n            builder -> builder.withMembers(\n                org.springframework.aot.hint.MemberCategory.INVOKE_PUBLIC_METHODS,\n                org.springframework.aot.hint.MemberCategory.INVOKE_DECLARED_CONSTRUCTORS\n            )\n        );\n    }\n}\n\n// Build Command (Compiles to ultra-fast native Linux binary):\n// ./mvnw -Pnative native:compile\n// ./target/payment-gateway (Starts in 0.018 seconds!)"
        },
        "quiz": [
          {
            "id": "q-graal-1",
            "question": "What is the \"Closed-World Assumption\" in GraalVM Native Image compilation?",
            "options": [
              "The requirement that applications only run in offline environments without internet access",
              "The assumption that all classes, methods, and fields reachable at runtime can be identified and analyzed during build time, stripping everything else",
              "A security sandbox that disables file system writes",
              "The requirement that Java only runs on Linux"
            ],
            "correctIndex": 1,
            "explanation": "GraalVM analyzes the entire call graph at build time. Any class or reflection invocation not declared in reachability metadata is assumed unreachable and excluded."
          },
          {
            "id": "q-graal-2",
            "question": "What are the two major benefits of GraalVM Native Image over standard HotSpot JVM for cloud deployments?",
            "options": [
              "It makes CPU cores faster and increases disk size",
              "Sub-second startup time (typically 10-30ms) and dramatically smaller memory footprint (RSS ~30-50MB), ideal for serverless and Kubernetes HPA",
              "It eliminates the need for unit tests",
              "It automatically fixes database bugs"
            ],
            "correctIndex": 1,
            "explanation": "By pre-compiling bytecode into machine code and bundling SubstrateVM, native images boot instantly and consume a fraction of traditional JVM memory."
          },
          {
            "id": "q-graal-3",
            "question": "Why can traditional HotSpot C2 JIT compilation sometimes outperform GraalVM AOT on long-running peak throughput workloads?",
            "options": [
              "Because C2 compiler uses more electricity",
              "Because HotSpot JIT observes actual runtime CPU telemetry and deoptimizes/recompiles hot loops based on real-world branch probabilities and receiver types",
              "Because GraalVM disables multithreading",
              "Because HotSpot does not use garbage collection"
            ],
            "correctIndex": 1,
            "explanation": "HotSpot JIT monitors production execution profile (Profile-Guided Optimization) and performs speculatively aggressive inlining that static AOT cannot foresee."
          }
        ],
        "badgeReward": "GraalVM Native Pioneer",
        "playgroundType": "graalvm-benchmark"
      },
      {
        "id": "micrometer-opentelemetry-tracing",
        "title": "Observability: Micrometer, Prometheus, OpenTelemetry & Tracing",
        "subtitle": "The 3 pillars of observability: Metrics, structured logging, and distributed W3C trace spans",
        "chapterId": "graalvm-observability-tuning",
        "level": "Master",
        "estimatedMinutes": 24,
        "summary": "Architect enterprise production observability: collecting dimensional metrics with Micrometer & Prometheus, propagating distributed context with OpenTelemetry W3C traceparent headers across microservices, and visualizing spans in Jaeger.",
        "realWorldScenarioTitle": "The Needle in a Haystack 45-Second Cross-Service Lag",
        "realWorldScenarioDescription": "An order checkout request took 45 seconds to fail across a topology of 14 microservices. Without distributed tracing, engineers spent 6 hours comparing disconnected server logs. Implementing OpenTelemetry trace IDs and baggage headers pinpointed a 44.8-second database lock in the inventory service within 10 seconds of opening Jaeger.",
        "mentalModelAnalogy": "Distributed tracing is like attaching a glowing GPS tracker (Trace ID) to a parcel at shipping time: As it travels across delivery trucks, sorting facilities, and planes (microservices), every scanner logs its exact timestamp into a unified timeline.",
        "underTheHoodNotes": [
          "The 3 pillars of observability: Metrics (Micrometer counters/timers/gauges), Logs (structured JSON), Traces (OpenTelemetry spans).",
          "W3C Trace Context standardizes the traceparent header: version-trace_id-parent_span_id-trace_flags.",
          "Micrometer Observation API unifies metrics and tracing instrumentation behind a single clean abstraction.",
          "Sampling rates (e.g. 10% probabilistic sampling) balance tracing visibility against network and storage overhead in high-volume systems."
        ],
        "keyTakeaways": [
          "Never log plain unformatted text in production; always use structured JSON with trace_id and span_id MDC fields.",
          "Use Micrometer Timer.Sample to record execution durations and export directly to Prometheus scraper endpoints (/actuator/prometheus).",
          "Ensure the HTTP client propagates W3C traceparent headers to maintain end-to-end distributed trace context."
        ],
        "codeSample": {
          "title": "Instrumenting Metrics & Distributed Tracing with Micrometer Observation",
          "description": "Recording timing metrics and propagating trace context in Spring Boot 3.",
          "language": "java",
          "code": "package com.edxpro.observability;\n\nimport io.micrometer.observation.Observation;\nimport io.micrometer.observation.ObservationRegistry;\nimport org.springframework.stereotype.Service;\n\n@Service\npublic class OrderProcessingService {\n\n    private final ObservationRegistry observationRegistry;\n\n    public OrderProcessingService(ObservationRegistry observationRegistry) {\n        this.observationRegistry = observationRegistry;\n    }\n\n    public String processPayment(String orderId, double amount) {\n        // Records both Prometheus latency timers and OpenTelemetry trace spans simultaneously!\n        return Observation.createNotStarted(\"payment.execution\", observationRegistry)\n            .lowCardinalityKeyValue(\"order.tier\", amount > 1000 ? \"premium\" : \"standard\")\n            .highCardinalityKeyValue(\"order.id\", orderId)\n            .observe(() -> {\n                System.out.printf(\"Executing payment for order %s ($%.2f)...%n\", orderId, amount);\n                // Business logic here...\n                return \"TX_SUCCESS_\" + System.currentTimeMillis();\n            });\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-obs-1",
            "question": "What are the three core pillars of enterprise application observability?",
            "options": [
              "HTML, CSS, and JavaScript",
              "Metrics, Logs, and Distributed Traces",
              "CPUs, Hard Drives, and RAM",
              "Dev, QA, and Production"
            ],
            "correctIndex": 1,
            "explanation": "Observability relies on Metrics (aggregatable statistics), Logs (discrete event records), and Distributed Traces (causal end-to-end request journeys)."
          },
          {
            "id": "q-obs-2",
            "question": "What is the purpose of the W3C traceparent HTTP header in distributed systems?",
            "options": [
              "To authenticate database passwords",
              "To propagate the global Trace ID and Parent Span ID across HTTP boundaries between microservices",
              "To compress web page HTML",
              "To identify the browser version"
            ],
            "correctIndex": 1,
            "explanation": "The W3C Trace Context standard defines traceparent, allowing independent services to correlate logs and spans under the same root request trace."
          },
          {
            "id": "q-obs-3",
            "question": "What does Micrometer provide in modern Spring Boot 3 applications?",
            "options": [
              "A lightweight database engine",
              "A vendor-neutral dimensional metrics facade supporting Prometheus, Datadog, Influx, and OpenTelemetry",
              "A bytecode decompiler",
              "An audio synthesizer"
            ],
            "correctIndex": 1,
            "explanation": "Micrometer acts like SLF4J for metrics: you instrument your code once against Micrometer, and it exports formatted telemetry to Prometheus, Grafana, Datadog, or NewRelic."
          }
        ],
        "badgeReward": "Observability Telemetry Master",
        "playgroundType": "opentelemetry-tracer"
      },
      {
        "id": "resilience4j-circuit-breaker",
        "title": "Resilience Patterns: Circuit Breakers (Resilience4j) & Rate Limiting",
        "subtitle": "Closed, Open, and Half-Open states, Bulkheads, and Token Bucket algorithms",
        "chapterId": "graalvm-observability-tuning",
        "level": "Master",
        "estimatedMinutes": 24,
        "summary": "Safeguard distributed architectures against cascading failures: Resilience4j Circuit Breaker state machines (Closed, Open, Half-Open), Bulkhead thread isolation, exponential backoff retries with jitter, and Token Bucket rate limiters.",
        "realWorldScenarioTitle": "The Cascading Microservice Meltdown Across 20 Services",
        "realWorldScenarioDescription": "A third-party SMS verification provider suffered a 30-second latency spike. Unprotected caller services kept threads open waiting for SMS responses, exhausting Tomcat thread pools across 20 downstream microservices and collapsing the entire company infrastructure. Implementing Resilience4j CircuitBreakers tripped open after 5 consecutive failures, returning instant cached fallbacks and shielding internal services.",
        "mentalModelAnalogy": "A Circuit Breaker in software works exactly like the electrical circuit breaker in your home: If a toaster short-circuits and starts drawing dangerous electrical current, the breaker trips OPEN instantly, cutting electricity to protect the entire house from burning down.",
        "underTheHoodNotes": [
          "CircuitBreaker states: CLOSED (normal operations, recording metrics), OPEN (tripped, immediately returns fallback without calling target), HALF-OPEN (testing trial requests).",
          "Sliding window metrics: Count-based (e.g. last 100 calls) or Time-based (e.g. last 60 seconds) ring buffers evaluate failure rates.",
          "Bulkhead pattern limits concurrent calls to a downstream dependency to prevent thread pool exhaustion.",
          "Rate Limiter uses the Token Bucket algorithm to throttle requests to a specified rate (e.g. 100 req/sec)."
        ],
        "keyTakeaways": [
          "Always configure fallback methods on CircuitBreakers to return graceful degraded responses to users.",
          "Add randomized jitter to retry intervals to prevent the thundering herd problem when services recover.",
          "Use Bulkheads to isolate unreliable legacy dependencies from core business thread pools."
        ],
        "codeSample": {
          "title": "Resilience4j Declarative CircuitBreaker & Fallback Handler",
          "description": "Protecting remote API calls with CircuitBreakers and graceful degradation.",
          "language": "java",
          "code": "package com.edxpro.resilience;\n\nimport io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;\nimport io.github.resilience4j.retry.annotation.Retry;\nimport org.springframework.stereotype.Service;\n\n@Service\npublic class ThirdPartyPaymentService {\n\n    // Trips OPEN if 50% of the last 10 requests fail; returns fallback instantly\n    @CircuitBreaker(name = \"paymentGateway\", fallbackMethod = \"fallbackPayment\")\n    @Retry(name = \"paymentGateway\")\n    public String executeRemoteCharge(String customerId, double amount) {\n        System.out.println(\"Calling external payment provider API...\");\n        if (Math.random() > 0.3) {\n            throw new RuntimeException(\"External Gateway 503 Service Unavailable\");\n        }\n        return \"SUCCESS_CHARGED_\" + amount;\n    }\n\n    // Fallback method must have the exact same parameters + Throwable\n    public String fallbackPayment(String customerId, double amount, Throwable ex) {\n        System.err.println(\"[CIRCUIT OPEN] External provider failing! Routing to asynchronous queue fallback.\");\n        return \"PENDING_QUEUE_SETTLEMENT\";\n    }\n}"
        },
        "quiz": [
          {
            "id": "q-res-1",
            "question": "What are the three primary states of a Resilience4j CircuitBreaker?",
            "options": [
              "NEW, RUNNING, TERMINATED",
              "CLOSED (normal), OPEN (tripped/failing fast), and HALF-OPEN (trial recovery)",
              "READ, WRITE, EXECUTE",
              "ACTIVE, PASSIVE, STANDBY"
            ],
            "correctIndex": 1,
            "explanation": "In CLOSED, traffic flows normally. When failure rate exceeds threshold, it trips OPEN to fail fast. After a wait duration, it enters HALF-OPEN to test if the remote service recovered."
          },
          {
            "id": "q-res-2",
            "question": "Why should exponential backoff retry algorithms always include randomized \"jitter\"?",
            "options": [
              "To make the network faster",
              "To prevent the \"thundering herd problem\" where thousands of clients retry at the exact same millisecond interval, crashing the recovering server again",
              "Because jitter encrypts the packets",
              "To satisfy the JMM memory barrier"
            ],
            "correctIndex": 1,
            "explanation": "Jitter spreads retry attempts over random time windows, smoothing traffic spikes and giving struggling servers a chance to recover."
          },
          {
            "id": "q-res-3",
            "question": "What is the purpose of the Bulkhead resilience pattern?",
            "options": [
              "To restrict the maximum number of concurrent executions allocated to a specific dependency, preventing one slow service from exhausting all thread resources in the application",
              "To compress database tables",
              "To encrypt passwords",
              "To clean up heap memory"
            ],
            "correctIndex": 0,
            "explanation": "Like watertight bulkheads in a ship that stop leaks in one compartment from sinking the whole vessel, Bulkheads limit resource allocation per downstream service."
          }
        ],
        "badgeReward": "Resilience Circuit Master",
        "playgroundType": "circuit-breaker"
      },
      {
        "id": "production-jvm-tuning-oom",
        "title": "Production JVM Tuning, Garbage Collection Flags & Enterprise Hardening",
        "subtitle": "Container memory limits (-XX:MaxRAMPercentage), thread dumps, and surviving OOM",
        "chapterId": "graalvm-observability-tuning",
        "level": "Master",
        "estimatedMinutes": 28,
        "summary": "Master enterprise production operations: cgroup v2 container awareness in Kubernetes (-XX:MaxRAMPercentage=75), diagnosing 100% CPU thread loops with jstack and top -H, capturing live heap dumps on OOM, and applying zero-trust dependency hardening.",
        "realWorldScenarioTitle": "The Kubernetes Pod OOMKilled 137 Mystery",
        "realWorldScenarioDescription": "A containerized microservice deployed to Kubernetes with limits: memory: 2Gi was repeatedly killed by the Linux kernel OOM Killer with exit code 137. The developers had configured -Xmx2g, leaving 0MB of headroom for JVM Metaspace, thread stacks, and JIT code buffers. Changing to -XX:MaxRAMPercentage=75 allowed the JVM to size its heap to 1.5GB while leaving 512MB for native memory, completely stopping the OOMKilled crashes.",
        "mentalModelAnalogy": "Configuring a JVM in a container is like parking a truck in a low-clearance parking garage: If you set your cargo height (-Xmx) to match the exact garage ceiling (container limit), the antenna and roof rack (Metaspace and thread stacks) will crash into the ceiling and crush the truck (OOMKilled 137).",
        "underTheHoodNotes": [
          "The Linux kernel OOM killer terminates containers exceeding cgroup memory limits with exit code 137.",
          "Total JVM process memory = Heap (-Xmx) + Metaspace + Thread Stacks (thread_count * -Xss) + Direct Off-Heap + JIT CodeCache.",
          "-XX:MaxRAMPercentage=75 (default in container environments) calculates heap dynamically based on cgroup container limits.",
          "-XX:+HeapDumpOnOutOfMemoryError and -XX:+CrashOnOutOfMemoryError prevent zombie processes from serving corrupted traffic."
        ],
        "keyTakeaways": [
          "Never hardcode -Xmx inside containerized Docker images; always use -XX:MaxRAMPercentage=75.",
          "Always configure -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/var/log/dumps to preserve crash diagnostics.",
          "Analyze high CPU threads by finding the native thread ID (nid) with top -H and cross-referencing with jstack thread dumps in hex."
        ],
        "codeSample": {
          "title": "Enterprise Production JVM Flags for Docker & Kubernetes Containers",
          "description": "Production-tested JVM startup flags for Java 21+ containerized workloads.",
          "language": "bash",
          "code": "# Enterprise Production Container JVM Flags (Java 21+ on Kubernetes)\njava -XX:+UseG1GC \\\n     -XX:MaxGCPauseMillis=100 \\\n     -XX:InitialRAMPercentage=50.0 \\\n     -XX:MaxRAMPercentage=75.0 \\\n     -XX:MinRAMPercentage=50.0 \\\n     -XX:+AlwaysPreTouch \\\n     -XX:+HeapDumpOnOutOfMemoryError \\\n     -XX:HeapDumpPath=/var/log/dumps/oom_dump.hprof \\\n     -XX:+ExitOnOutOfMemoryError \\\n     -XX:+UseStringDeduplication \\\n     -Djava.security.egd=file:/dev/./urandom \\\n     -Dfile.encoding=UTF-8 \\\n     -jar app.jar\n\n# Diagnosing High CPU in Production:\n# 1. Find the top CPU-consuming native thread ID (e.g. PID 2049):\n#    top -H -p <jvm_pid>\n# 2. Convert PID to hex: 2049 -> 0x801\n# 3. Search for nid=0x801 in jstack output:\n#    jstack <jvm_pid> | grep -A 20 \"nid=0x801\""
        },
        "quiz": [
          {
            "id": "q-tune-1",
            "question": "Why did Kubernetes containers crash with OOMKilled (Exit Code 137) when -Xmx was set equal to the container memory limit?",
            "options": [
              "Because the operating system required more disk storage",
              "Because total JVM process memory includes Metaspace, Thread stacks, Direct memory, and JIT buffers in addition to heap; if heap equals container limit, native memory pushes total usage over the cgroup boundary",
              "Because -Xmx is not supported in Linux",
              "Because of network timeouts"
            ],
            "correctIndex": 1,
            "explanation": "The JVM consumes native memory for Metaspace, thread stacks (-Xss), DirectByteBuffers, and GC tables. If heap takes 100% of container limits, native memory causes the Linux kernel to kill the process."
          },
          {
            "id": "q-tune-2",
            "question": "What is the recommended modern flag for configuring heap size inside Docker and Kubernetes containers?",
            "options": [
              "-Xmx4g",
              "-XX:MaxRAMPercentage=75.0 (which dynamically calculates heap based on cgroup container memory limits)",
              "-Xms100m",
              "-XX:+AggressiveOpts"
            ],
            "correctIndex": 1,
            "explanation": "-XX:MaxRAMPercentage lets the JVM inspect cgroup limits at boot time, allocating a safe percentage (typically 75%) to heap while leaving 25% for native overhead."
          },
          {
            "id": "q-tune-3",
            "question": "What does -XX:+ExitOnOutOfMemoryError achieve in enterprise production microservices?",
            "options": [
              "It ignores the error and continues running",
              "It immediately terminates the JVM process when an OutOfMemoryError occurs, allowing Kubernetes to restart a fresh container rather than lingering in a corrupted zombie state",
              "It automatically doubles the RAM",
              "It deletes temporary files"
            ],
            "correctIndex": 1,
            "explanation": "When an OOM occurs, application threads crash and internal state is corrupted. -XX:+ExitOnOutOfMemoryError forces a fast exit so Kubernetes can restart the pod instantly."
          }
        ],
        "badgeReward": "Production JVM Commander",
        "playgroundType": "production-jvm-tuning"
      }
    ]
  }
];

// Helper functions for topic retrieval
export function getAllTopics(): Topic[] {
  return CHAPTERS_DATA.flatMap((chapter) => chapter.topics);
}

export function getTopicById(id: string): { topic: Topic; chapter: Chapter } | undefined {
  for (const chapter of CHAPTERS_DATA) {
    const topic = chapter.topics.find((t) => t.id === id);
    if (topic) {
      return { topic, chapter };
    }
  }
  return undefined;
}

export function getChapterByTopicId(topicId: string): Chapter | undefined {
  return CHAPTERS_DATA.find((chapter) => chapter.topics.some((t) => t.id === topicId));
}

export const chapters = CHAPTERS_DATA;

