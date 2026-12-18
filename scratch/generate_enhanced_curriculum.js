const fs = require('fs');
const path = require('path');

// We will read the existing chaptersData.ts and enhance it with the 5 new lessons and updated lesson 1.5
const existingFile = fs.readFileSync('C:/Users/susmi/Downloads/edxpro/edxjava/src/data/chaptersData.ts', 'utf8');

// Let's create the 5 new/updated lessons:
// 1.1 java-fundamentals-syntax
// 1.5 text-blocks-collections (updated)
// 2.2 exceptions-optional-architecture
// 2.3 collections-hashmap-internals
// 6.2 spring-web-validation-problem-detail
// 6.6 testing-junit5-mockito-testcontainers

const lesson1_1 = {
  id: "java-fundamentals-syntax",
  title: "Java Fundamentals, Primitive Types, Classes & Compact Source Files",
  subtitle: "Core syntax, stack vs heap memory, and JDK 21-25 instance main methods",
  chapterId: "modern-java-fundamentals",
  level: "Beginner",
  estimatedMinutes: 18,
  summary: "Master core Java syntax from scratch: 8 primitive types, reference types, stack vs heap allocation, control flow constructs, and modern JDK 21-25 Instance Main Methods & Compact Source Files (void main()).",
  realWorldScenarioTitle: "The High-Ceremony 'public static void main' Roadblock",
  realWorldScenarioDescription: "Teaching or scripting simple utilities in Java historically required 8 lines of cryptic boilerplate before writing 'Hello World'. With JDK 21-25 Compact Source Files, developers can write lightweight single-file Java scripts with simple 'void main()' and run them directly with zero compilation ceremony.",
  mentalModelAnalogy: "Think of primitive types (int, boolean, double) as cash in your pocket (stored directly on the CPU stack frame), while objects are deeds to physical houses (the deed reference sits on the stack, but the house itself is built on the heap).",
  underTheHoodNotes: [
    "Java has 8 primitive types: byte (8-bit), short (16-bit), int (32-bit), long (64-bit), float (32-bit), double (64-bit), char (16-bit Unicode), and boolean.",
    "Primitives are stored directly on the execution stack frame; objects and arrays are always allocated on the garbage-collected heap.",
    "Compact Source Files (JEP 445/463/477) allow class-less top-level source files where 'void main()' serves as the execution entry point.",
    "Primitive wrappers (Integer, Double) incur 16-24 bytes of object header overhead, which is why high-throughput engines prefer raw primitives.",
    "Enhanced switch statements (->) are expressions that do not fall through, eliminating break bugs permanently."
  ],
  keyTakeaways: [
    "Primitives reside on the stack; object references live on the stack but point to heap memory.",
    "JDK 21-25 eliminates boilerplate with instance main methods: 'void main() { println(\"Hello\"); }'.",
    "Enhanced switch expressions (switch (val) { case A -> ... }) guarantee exhaustiveness and prevent accidental fall-through.",
    "Avoid unnecessary boxing/unboxing inside tight loops to prevent heap allocation pressure."
  ],
  codeSample: {
    title: "Java Fundamentals & Modern Compact Main Methods (JDK 21-25)",
    description: "Contrasting traditional static main with modern instance main and primitive vs reference allocation.",
    language: "java",
    code: `// Run directly with: java --enable-preview App.java (JDK 21-25)
// No explicit 'public class App' wrapper needed for single-file scripts!

void main() {
    // 1. Primitive types (Stack allocated, zero heap overhead)
    int requestCount = 1_000_000;
    double latencyMs = 2.45;
    boolean isHealthy = true;

    // 2. Reference type (Pointer on stack, String object on heap)
    String serviceName = "OrderProcessingService";

    // 3. Modern Switch Expression (Arrow syntax, no break statements)
    int priority = switch (serviceName) {
        case "PaymentGateway" -> 1;
        case "OrderProcessingService", "Inventory" -> 2;
        default -> 3;
    };

    System.out.printf("Service: %s | Priority: %d | Latency: %.2f ms%n", 
        serviceName, priority, latencyMs);
}`
  },
  quiz: [
    {
      id: "q-fund-1",
      question: "Where are primitive variables (like int and double) declared inside a method allocated in the JVM?",
      options: [
        "In the Metaspace class metadata area",
        "Directly on the method's thread stack frame",
        "Always on the garbage-collected heap",
        "In the code cache area"
      ],
      correctIndex: 1,
      explanation: "Local primitive variables declared inside method scopes live directly inside the current thread's stack frame, offering zero-allocation, instant register/cache performance."
    },
    {
      id: "q-fund-2",
      question: "What is the main benefit of modern enhanced switch expressions (using -> arrows)?",
      options: [
        "They only work with Strings",
        "They return values, do not fall through to the next case, and eliminate break statement bugs",
        "They execute concurrently on background threads",
        "They replace if-else statements completely"
      ],
      correctIndex: 1,
      explanation: "Enhanced switch expressions use '->' syntax to execute only the matching case block without fall-through, eliminating the classic missing 'break' bug and allowing switch to be used as an expression yielding a value."
    },
    {
      id: "q-fund-3",
      question: "In modern Java (JDK 21-25), how can simple single-file scripts be written without boilerplate?",
      options: [
        "Using Unnamed Classes and Instance Main Methods (void main())",
        "By writing Python scripts that call Java",
        "By disabling the Java compiler completely",
        "By making all variables global"
      ],
      correctIndex: 0,
      explanation: "JDK 21-25 introduces Unnamed Classes and Instance Main Methods (JEP 445/463/477), allowing beginners and scripts to launch with just 'void main()' without wrapping everything in a verbose public class."
    }
  ],
  badgeReward: "Java Syntax Novice",
  playgroundType: "java-syntax"
};

const lesson1_5 = {
  id: "text-blocks-collections",
  title: "Text Blocks, Formatted Strings & Sequenced Collections",
  subtitle: "Multiline JSON/SQL strings and unified ordered collection traversal",
  chapterId: "modern-java-fundamentals",
  level: "Beginner",
  estimatedMinutes: 16,
  summary: "Master multiline Text Blocks (\"\"\"), idiomatic String formatting with String.formatted(), and JDK 21+ Sequenced Collections (SequencedCollection, SequencedSet, SequencedMap). Understand why preview String Templates (STR.\") were withdrawn in JDK 23 and how to write production-grade string interpolation.",
  realWorldScenarioTitle: "The Escaped SQL String Concatenation Nightmare",
  realWorldScenarioDescription: "A developer struggled to maintain a 40-line complex SQL query with string concatenation ('SELECT ... ' + '\\n' + 'WHERE ...'). Text blocks simplified the query to pure, natural multiline syntax with zero escape noise. Meanwhile, Sequenced Collections resolved the 25-year frustration of accessing the last element of a collection cleanly.",
  mentalModelAnalogy: "Text blocks are like typing in a word processor with WYSIWYG formatting, while Sequenced Collections are like a two-ended train where you can board from either the locomotive (getFirst()) or caboose (getLast()) with equal ease.",
  underTheHoodNotes: [
    "Text Blocks (\"\"\") strip accidental incidental indentation automatically at compile-time based on the position of the closing triple quotes.",
    "String Templates (STR.\"...\") were a preview feature in JDK 21 and 22, but were WITHDRAWN in JDK 23 and are not in JDK 24/25. Use String.formatted() or MessageFormat.",
    "SequencedCollection defines uniform methods: addFirst(), addLast(), getFirst(), getLast(), removeFirst(), removeLast(), and reversed().",
    "List, Deque, and LinkedHashSet now implement SequencedCollection; LinkedHashMap and SortedMap implement SequencedMap.",
    "reversed() provides a lightweight, O(1) reversed view of the collection without copying data."
  ],
  keyTakeaways: [
    "Use Text Blocks (\"\"\") for readable multiline SQL, JSON, and HTML templates without backslash escape clutter.",
    "Do not use withdrawn STR.\"...\" syntax in JDK 23+; use String.formatted(\"%s\", val) or formatted text blocks.",
    "SequencedCollection eliminates awkward list.get(list.size() - 1) idioms in favor of list.getLast().",
    "collection.reversed() creates a zero-copy reverse view of any sequenced collection."
  ],
  codeSample: {
    title: "Text Blocks, Formatted Strings & Sequenced Collections in Action",
    description: "Clean SQL templating and bidirectional collection navigation.",
    language: "java",
    code: `package com.edxpro.modern;

import java.util.*;

public class ModernTextAndCollectionsDemo {
    public static void main(String[] args) {
        // 1. Multiline Text Block with String.formatted() (Standard in JDK 21-25)
        String userId = "usr_99812";
        String status = "ACTIVE";
        
        String sqlQuery = """
            SELECT u.id, u.email, u.balance
            FROM users u
            WHERE u.id = '%s'
              AND u.account_status = '%s'
            ORDER BY u.created_at DESC
            LIMIT 10;
            """.formatted(userId, status);

        System.out.println("Formatted SQL Query:\\n" + sqlQuery);

        // 2. SequencedCollection: Unified First & Last Navigation
        SequencedCollection<String> deploymentPhases = new ArrayList<>();
        deploymentPhases.add("CANARY_DEPLOY");
        deploymentPhases.add("INTEGRATION_TESTS");
        deploymentPhases.add("FULL_PRODUCTION_ROLLOUT");

        // First and Last element access without size() - 1 math!
        System.out.println("First Step: " + deploymentPhases.getFirst());
        System.out.println("Final Step: " + deploymentPhases.getLast());

        // Zero-copy reversed view
        SequencedCollection<String> rollbackPlan = deploymentPhases.reversed();
        System.out.println("Rollback Order: " + rollbackPlan);
    }
}`
  },
  quiz: [
    {
      id: "q-txt-1",
      question: "What is the status of String Templates (STR.\"...\") in modern Java (JDK 23, 24, 25)?",
      options: [
        "It is standard, finalized Java syntax in JDK 24",
        "It was previewed in JDK 21-22 but officially WITHDRAWN in JDK 23 for redesign; use String.formatted() instead",
        "It was renamed to STRING.\"...\"",
        "It is only supported inside Spring Boot"
      ],
      correctIndex: 1,
      explanation: "String Templates (JEP 430/459) were withdrawn in JDK 23 based on community feedback. Modern Java uses Text Blocks with String.formatted() or MessageFormat while a new design is developed."
    },
    {
      id: "q-txt-2",
      question: "How do Text Blocks determine how much leading whitespace to strip from each line?",
      options: [
        "They strip all whitespace indiscriminately",
        "They determine indentation relative to the leftmost non-whitespace character or the position of the closing triple-quote",
        "They require developers to write \\t on every line",
        "They never strip leading whitespace"
      ],
      correctIndex: 1,
      explanation: "The compiler calculates incidental indentation by finding the common prefix of whitespace across all lines, defined by either the code content or the indentation of the closing '\"\"\"'."
    },
    {
      id: "q-txt-3",
      question: "Which method was introduced by SequencedCollection to replace the legacy 'list.get(list.size() - 1)'?",
      options: [
        "list.fetchLast()",
        "list.last()",
        "list.getLast()",
        "list.tail()"
      ],
      correctIndex: 2,
      explanation: "SequencedCollection introduces standardized getFirst() and getLast() methods across all sequenced collections (Lists, Deques, LinkedHashSets)."
    }
  ],
  badgeReward: "Sequenced Text Master",
  playgroundType: "text-blocks"
};

const lesson2_2 = {
  id: "exceptions-optional-architecture",
  title: "Exception Handling Architecture & Idiomatic Optional<T>",
  subtitle: "Checked vs unchecked exceptions, try-with-resources and null-safe Optional patterns",
  chapterId: "oop-generics-functional",
  level: "Intermediate",
  estimatedMinutes: 22,
  summary: "Master Java exception mechanics: The Throwable hierarchy (Error, Exception, RuntimeException), call stack unwinding, try-with-resources with AutoCloseable, suppressed exceptions, and idiomatic Optional<T> patterns (avoiding nulls without overusing Optional).",
  realWorldScenarioTitle: "The Leaked Database Connection & NullPointerException Outage",
  realWorldScenarioDescription: "A high-volume billing service suffered severe memory exhaustion and thread deadlock because database connections were closed manually in an error-prone finally block that threw another exception, swallowing the original error. Refactoring to try-with-resources and defensive Optional returns eliminated connection leaks and NPEs.",
  mentalModelAnalogy: "A checked exception is a fire alarm drill that the fire marshal (compiler) forces you to practice with a written evacuation route (try-catch or throws). An unchecked exception is slipping on a banana peel (runtime bug). Optional<T> is a gift box: You must inspect whether it is empty or contains an item before using it.",
  underTheHoodNotes: [
    "Throwable is the root class; Error represents catastrophic JVM failures (OutOfMemoryError, StackOverflowError) that applications should never attempt to catch.",
    "Exception subclasses (excluding RuntimeException) are checked exceptions enforced at compile-time; RuntimeException and its subclasses are unchecked.",
    "try-with-resources automatically invokes close() on any object implementing java.lang.AutoCloseable in reverse order of declaration.",
    "If an exception occurs in both the try block and during auto-close, the close exception is added to the primary exception as a suppressed exception (accessible via getSuppressed()).",
    "Optional<T> was designed strictly as a return type for methods that may not yield a value; using Optional for fields, method parameters, or collection items is an anti-pattern."
  ],
  keyTakeaways: [
    "Always use try-with-resources for streams, database connections, and sockets to prevent resource leaks.",
    "Never catch Throwable or generic Exception unless building top-level framework interceptors.",
    "Return Optional<T> from search/query methods instead of null; avoid anti-patterns like Optional.get() without checking or Optional field declarations.",
    "Prefer orElseGet(() -> computeDefault()) over orElse(computeDefault()) to avoid eagerly evaluating expensive fallback operations."
  ],
  codeSample: {
    title: "Resilient try-with-resources & Idiomatic Optional<T> Processing",
    description: "Handling resource cleanup automatically and transforming Optional safely.",
    language: "java",
    code: `package com.edxpro.exceptions;

import java.io.*;
import java.util.*;

public class ResilientResourceAndOptionalDemo {
    // 1. Custom AutoCloseable Resource
    record DatabaseConnection(String endpoint) implements AutoCloseable {
        public void executeQuery(String sql) throws IOException {
            if (sql.contains("FAIL")) {
                throw new IOException("Database socket read timed out!");
            }
            System.out.println("Query executed successfully on: " + endpoint);
        }

        @Override
        public void close() {
            System.out.println("Connection to " + endpoint + " closed safely.");
        }
    }

    public static void main(String[] args) {
        // 2. Try-With-Resources (Guarantees closure even if exceptions throw)
        try (var conn = new DatabaseConnection("jdbc:postgresql://prod-db:5432")) {
            conn.executeQuery("SELECT * FROM accounts WHERE id = 101");
        } catch (IOException e) {
            System.err.println("Database error handled: " + e.getMessage());
        }

        // 3. Idiomatic Optional<T> Usage
        Optional<String> userEmail = findEmailByUserId("usr_882");

        // Idiomatic functional transformation: map + orElseGet (Lazy default evaluation)
        String domain = userEmail
            .map(email -> email.substring(email.indexOf('@') + 1))
            .orElseGet(() -> "fallback.default.domain");

        System.out.println("Resolved domain: " + domain);
    }

    private static Optional<String> findEmailByUserId(String id) {
        return id.equals("usr_882") ? Optional.of("alice@edxpro.in") : Optional.empty();
    }
}`
  },
  quiz: [
    {
      id: "q-exc-1",
      question: "Which of the following is true about try-with-resources in Java?",
      options: [
        "It only works with classes that extend Thread",
        "It automatically closes resources that implement java.lang.AutoCloseable in reverse order of declaration",
        "It swallows all runtime exceptions silently",
        "It requires an explicit finally block to close resources"
      ],
      correctIndex: 1,
      explanation: "try-with-resources automatically invokes close() on any object implementing AutoCloseable or Closeable in reverse order of declaration, even when an exception is thrown."
    },
    {
      id: "q-exc-2",
      question: "Why is 'optional.orElseGet(() -> computeFallback())' preferred over 'optional.orElse(computeFallback())'?",
      options: [
        "orElseGet executes on a background thread",
        "orElseGet evaluates the fallback supplier lazily only if the Optional is empty; orElse evaluates the fallback argument eagerly every time",
        "orElse only accepts primitive values",
        "There is no difference"
      ],
      correctIndex: 1,
      explanation: "orElse() evaluates its parameter eagerly regardless of whether the Optional contains a value. orElseGet() takes a Supplier and evaluates lazily only when the Optional is empty, preventing unnecessary expensive computations."
    },
    {
      id: "q-exc-3",
      question: "Which of the following is considered a recognized anti-pattern when using Java's Optional<T>?",
      options: [
        "Returning Optional<T> from a method that finds a user by ID",
        "Declaring class fields or method parameters as Optional<T>",
        "Using optional.map() to transform a value",
        "Using optional.filter() to validate a condition"
      ],
      correctIndex: 1,
      explanation: "Optional is not Serializable and incurs extra heap wrapper overhead. Using Optional as method parameters or class fields adds clutter and overhead; it is designed primarily as a return type for methods."
    }
  ],
  badgeReward: "Resilience Architect",
  playgroundType: "exception-flow"
};

const lesson2_3 = {
  id: "collections-hashmap-internals",
  title: "Java Collections Framework & Data Structure Internals",
  subtitle: "ArrayList amortized O(1), HashMap bucket arrays, treeification and equals/hashCode contract",
  chapterId: "oop-generics-functional",
  level: "Intermediate",
  estimatedMinutes: 24,
  summary: "Demystify what happens under the hood of Java Collections: ArrayList resizing mathematics (1.5x growth via Arrays.copyOf), LinkedList node pointer overhead, HashMap bucket distribution, hash XOR right-shift mixing, collision resolution via linked lists and Red-Black treeification at threshold 8, and the strict equals()/hashCode() contract.",
  realWorldScenarioTitle: "The HashMap Memory Leak & 100% CPU Collision Storm",
  realWorldScenarioDescription: "A developer implemented a custom UserSession key class without overriding hashCode(). When putting sessions into a HashMap, duplicate sessions were never detected because each instance received a default identity hash. In another incident, a poor hash function hashed all keys to bucket 0, causing the map to degrade from O(1) to O(N) linked list scans until treeification saved the cluster from total CPU lockup.",
  mentalModelAnalogy: "A HashMap is like a mail room with 16 sorting bins (buckets). The hash code tells the mail clerk which bin to drop the letter in. If a bin gets overcrowded with 8 or more letters, the clerk replaces the pile with a binary search tree so letters can be retrieved in O(log N) instead of scanning one by one.",
  underTheHoodNotes: [
    "ArrayList uses an Object[] array; when full, it grows by 50% (newCapacity = oldCapacity + (oldCapacity >> 1)) using native System.arraycopy().",
    "LinkedList wraps every element in a Node object (24 bytes of overhead per node on 64-bit JVMs), causing severe CPU cache misses compared to contiguous ArrayLists.",
    "HashMap default initial capacity is 16; load factor is 0.75. When size > capacity * 0.75 (12 elements), the table doubles to 32 buckets and rehashes.",
    "Hash mixing function: (h = key.hashCode()) ^ (h >>> 16) distributes high bits into low bits to prevent collisions on power-of-two table sizes.",
    "TREEIFY_THRESHOLD = 8: If a bucket bin contains 8 nodes and table capacity >= 64, the linked list converts into a Red-Black Tree (TreeNode), reducing worst-case lookup from O(N) to O(log N).",
    "ConcurrentHashMap avoids table-wide locking; it uses fine-grained CAS on empty bucket heads and synchronized locking on single bucket bins."
  ],
  keyTakeaways: [
    "Always override equals() and hashCode() together; if two objects are equal, their hashCodes MUST be identical.",
    "Favor ArrayList over LinkedList in almost all scenarios due to CPU cache locality and contiguous memory storage.",
    "Always provide an estimated initial capacity for HashMaps (expectedEntries / 0.75) to prevent expensive rehash resize operations.",
    "Use ConcurrentHashMap for thread-safe concurrent reads and writes without blocking unrelated buckets."
  ],
  codeSample: {
    title: "HashMap Internals, Hash Collisions & equals/hashCode Contract",
    description: "Inspecting bucket distribution, collision handling, and proper key contracts.",
    language: "java",
    code: `package com.edxpro.collections;

import java.util.*;

public class HashMapInternalsDemo {
    // 1. Correct Immutable Key with strict equals/hashCode contract
    public record CacheKey(String tenantId, long accountId) {
        // Record automatically generates correct equals() and hashCode()!
    }

    public static void main(String[] args) {
        // 2. Pre-sizing HashMap to avoid rehashing: (expected 100 items / 0.75 = 134 -> 256)
        Map<CacheKey, String> sessionCache = new HashMap<>(256);

        var key1 = new CacheKey("TENANT_US", 4001L);
        var key2 = new CacheKey("TENANT_US", 4001L); // Identical values, distinct object instance

        sessionCache.put(key1, "SESSION_DATA_TOKEN_A");

        // Lookup with key2 succeeds because equals() and hashCode() evaluate identically
        String data = sessionCache.get(key2);
        System.out.println("Lookup with identical record key: " + data);
        System.out.println("Key1 hashCode == Key2 hashCode: " + (key1.hashCode() == key2.hashCode()));

        // 3. Demonstrating ArrayList dynamic growth
        List<Integer> list = new ArrayList<>(10);
        for (int i = 0; i < 20; i++) {
            list.add(i); // Triggers internal array reallocation at i = 10 (grows from 10 to 15, then 22)
        }
        System.out.println("ArrayList populated seamlessly: " + list.size());
    }
}`
  },
  quiz: [
    {
      id: "q-map-1",
      question: "What happens in a Java 8+ HashMap when the number of elements in a single bucket reaches 8 (and total capacity >= 64)?",
      options: [
        "The HashMap throws a HashCollisionException",
        "The bucket converts from a singly-linked list into a Red-Black Tree, improving lookup from O(N) to O(log N)",
        "The entire HashMap drops all previous keys",
        "The JVM triggers a Stop-The-World garbage collection"
      ],
      correctIndex: 1,
      explanation: "When a bucket bin reaches TREEIFY_THRESHOLD (8 items) and table capacity is at least 64, HashMap converts the linked list into a balanced Red-Black Tree (TreeNode), mitigating hash collision attacks and guaranteeing O(log N) lookup."
    },
    {
      id: "q-map-2",
      question: "What is the consequence of overriding equals() in a class but forgetting to override hashCode()?",
      options: [
        "The code fails to compile with a syntax error",
        "Two equal objects will likely produce different hashCodes, meaning a HashMap will look in the wrong bucket and fail to find the existing key",
        "The JVM switches to interpreting mode",
        "Nothing, Java handles this automatically"
      ],
      correctIndex: 1,
      explanation: "If equals() is overridden but hashCode() is not, two logically equal objects will inherit distinct default identity hashCodes from java.lang.Object. The HashMap will look in different buckets, resulting in missed lookups and duplicate keys."
    },
    {
      id: "q-map-3",
      question: "Why is ArrayList almost always preferred over LinkedList in modern Java applications?",
      options: [
        "LinkedList is deprecated in JDK 21",
        "ArrayList stores elements contiguously in an array, maximizing CPU L1/L2 cache prefetching and avoiding 24-byte per-node pointer overhead",
        "LinkedList cannot store strings",
        "ArrayList allows duplicate elements while LinkedList does not"
      ],
      correctIndex: 1,
      explanation: "ArrayList uses a contiguous primitive array, which allows modern CPU cache line prefetchers to cache elements efficiently. LinkedList incurs 24 bytes of pointer overhead per element and scatters nodes across heap memory, leading to severe cache misses."
    }
  ],
  badgeReward: "Collections Grandmaster",
  playgroundType: "hashmap-tree"
};

const lesson6_2 = {
  id: "spring-web-validation-problem-detail",
  title: "RESTful APIs, Jakarta Validation & ProblemDetail RFC 9457",
  subtitle: "Spring Web MVC, validation annotations, global error handling and modern RestClient",
  chapterId: "enterprise-spring-cloud",
  level: "Advanced",
  estimatedMinutes: 22,
  summary: "Build industrial RESTful APIs with Spring Boot 3: @RestController, request mapping, Jakarta Bean Validation (@Valid, @NotNull, @Size, @Positive), centralized error interception with @ControllerAdvice, standardized RFC 9457 ProblemDetail payloads, and modern fluent Spring 6 RestClient.",
  realWorldScenarioTitle: "The Inconsistent 500 Error & Negative Inventory Exploit",
  realWorldScenarioDescription: "An e-commerce API returned unformatted stack traces on errors and allowed clients to submit negative item quantities due to missing controller validation. Implementing Jakarta Validation stopped invalid payloads before hitting the database, and @ControllerAdvice formatted all errors into standard RFC 9457 ProblemDetail JSON specifications.",
  mentalModelAnalogy: "Jakarta Validation is like the security guard at an airport check-in counter who inspects passports and baggage weight before you ever reach the boarding gate. ProblemDetail is a standardized international ticket explaining exactly what went wrong if your baggage fails inspection.",
  underTheHoodNotes: [
    "@RestController is a composed annotation combining @Controller and @ResponseBody, automatically serializing return values to JSON via Jackson.",
    "Spring uses Hibernate Validator (the Jakarta Validation reference implementation) to validate method parameters marked with @Valid or @Validated.",
    "Validation errors trigger MethodArgumentNotValidException before the controller method executes, protecting service and database layers.",
    "Spring Boot 3 natively supports RFC 9457 ProblemDetail (type, title, status, detail, instance) as the standard HTTP error representation.",
    "Spring 6 introduced RestClient: a modern, fluent, synchronous HTTP client that replaces RestTemplate while sharing HTTP message converters."
  ],
  keyTakeaways: [
    "Always validate DTOs at the controller boundary using Jakarta Validation annotations (@NotNull, @Size, @Email).",
    "Use @ControllerAdvice and ResponseEntityExceptionHandler to return clean, standardized RFC 9457 ProblemDetail responses.",
    "Never leak raw exception stack traces or SQL errors to client API consumers in production.",
    "Use Spring 6 RestClient for synchronous outbound HTTP calls with a clean, functional builder API."
  ],
  codeSample: {
    title: "Building a Validated REST Controller with ProblemDetail & RestClient",
    description: "Production REST endpoint with validation, global exception handling, and client calls.",
    language: "java",
    code: `package com.edxpro.springweb;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClient;
import java.math.BigDecimal;
import java.net.URI;

// 1. Validated Request DTO
public record CreateOrderRequest(
    @NotBlank(message = "Customer ID is required")
    String customerId,

    @NotNull(message = "Order total is mandatory")
    @Positive(message = "Order total must be greater than zero")
    BigDecimal totalAmount
) {}

// 2. Production REST Controller
@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {
    @PostMapping
    public ResponseEntity<String> placeOrder(@Valid @RequestBody CreateOrderRequest request) {
        // Safe to process: validated against negative numbers and nulls!
        return ResponseEntity.status(HttpStatus.CREATED)
            .body("Order confirmed for: " + request.customerId());
    }
}

// 3. Centralized RFC 9457 Global Error Handler
@RestControllerAdvice
class GlobalExceptionHandler {
    @ExceptionHandler(IllegalArgumentException.class)
    public ProblemDetail handleIllegalArgument(IllegalArgumentException ex) {
        ProblemDetail problem = ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, ex.getMessage());
        problem.setTitle("Invalid Request Parameter");
        problem.setType(URI.create("https://edxpro.in/errors/bad-request"));
        return problem;
    }
}`
  },
  quiz: [
    {
      id: "q-rest-1",
      question: "Which annotation is required on a controller method parameter to trigger Jakarta Bean Validation on a request body?",
      options: [
        "@Check",
        "@Valid or @Validated",
        "@Sanitize",
        "@NotNullOnly"
      ],
      correctIndex: 1,
      explanation: "Marking a method parameter with @Valid (from Jakarta Validation) or @Validated (Spring) tells Spring MVC to run the validator engine on the payload before method execution."
    },
    {
      id: "q-rest-2",
      question: "What is RFC 9457 ProblemDetail, supported natively in Spring Boot 3?",
      options: [
        "A database migration tool",
        "An IETF standard format for HTTP API error responses containing type, title, status, and detail fields",
        "A protocol for compressing JSON responses",
        "A microservices service discovery registry"
      ],
      correctIndex: 1,
      explanation: "RFC 9457 defines Problem Details for HTTP APIs: a standardized machine-readable JSON structure specifying error type URI, title, HTTP status, detail message, and instance URI."
    },
    {
      id: "q-rest-3",
      question: "What is Spring 6 RestClient?",
      options: [
        "A legacy thread-blocking client deprecated in Spring Boot 3",
        "A modern, synchronous, fluent HTTP client offering the ergonomics of WebClient without reactive WebFlux dependencies",
        "A replacement for Kafka",
        "An in-memory database"
      ],
      correctIndex: 1,
      explanation: "Spring 6 introduced RestClient as a modern, fluent alternative to RestTemplate, providing an intuitive builder API for synchronous HTTP calls using standard Spring message converters."
    }
  ],
  badgeReward: "REST API Artisan",
  playgroundType: "spring-rest"
};

const lesson6_6 = {
  id: "testing-junit5-mockito-testcontainers",
  title: "Enterprise Testing: JUnit 5, Mockito & Real Containers (Testcontainers)",
  subtitle: "Unit tests, mocking boundaries, Spring Boot test slices and zero-mock Docker integration testing",
  chapterId: "enterprise-spring-cloud",
  level: "Masterclass",
  estimatedMinutes: 24,
  summary: "Master modern enterprise Java testing: JUnit 5 Jupiter engine (@Test, @ParameterizedTest, assertAll), Mockito mocking and verification (@Mock, @InjectMocks, verify()), Spring Boot test slices (@WebMvcTest, @DataJpaTest), and Testcontainers spinning up real PostgreSQL and Kafka Docker containers for production-parity integration testing.",
  realWorldScenarioTitle: "The H2 Database Mirage & Production SQL Incompatibility",
  realWorldScenarioDescription: "A banking team ran integration tests against an in-memory H2 database. All tests passed, but deployment to production crashed because PostgreSQL-specific JSONB operators, window functions, and locking hints were completely incompatible with H2. Replacing H2 with Testcontainers running real PostgreSQL containers eliminated all environment drift.",
  mentalModelAnalogy: "Unit tests with Mockito are like flight simulators: Safe, fast, but mock the physical world. Testcontainers is an actual aircraft flying in controlled weather: You test against the real database and message broker inside disposable Docker containers.",
  underTheHoodNotes: [
    "JUnit 5 is composed of three subsystems: JUnit Platform (test launcher), JUnit Jupiter (modern programming model), and JUnit Vintage (backward compatibility with JUnit 3/4).",
    "Mockito generates dynamic bytecode proxies (using ByteBuddy) to intercept method invocations, record calls, and stub return values.",
    "Spring Boot slice annotations (@WebMvcTest, @DataJpaTest) only initialize a minimal subset of the application context, making slice tests 10x faster than full @SpringBootTest.",
    "Testcontainers communicates directly with the Docker daemon via the Docker API; the Ryuk container automatically reaps and destroys containers when the JVM exits.",
    "@ServiceConnection (introduced in Spring Boot 3.1) automatically binds Testcontainers database/broker connection properties into Spring Environment with zero manual @DynamicPropertySource configuration."
  ],
  keyTakeaways: [
    "Use JUnit 5 @ParameterizedTest with @CsvSource or @MethodSource to test wide boundary value permutations cleanly.",
    "Never test against H2 if production runs PostgreSQL or MySQL; use Testcontainers for 100% production database fidelity.",
    "Spring Boot 3.1+ @ServiceConnection eliminates dynamic property boilerplate when configuring Testcontainers.",
    "Mock external boundaries (payment gateways, third-party APIs); verify real persistence and queries with Testcontainers."
  ],
  codeSample: {
    title: "Unit Testing with Mockito & Integration Testing with Testcontainers",
    description: "Testing business logic with Mockito and verifying real PostgreSQL queries with Testcontainers.",
    language: "java",
    code: `package com.edxpro.testing;

import org.junit.jupiter.api.*;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.*;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

// 1. Enterprise Integration Test with Real PostgreSQL Docker Container
@Testcontainers
@SpringBootTest
class OrderServiceIntegrationTest {
    // Spins up real PostgreSQL container for production fidelity!
    @Container
    @ServiceConnection
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16-alpine");

    @Test
    void shouldPersistOrderAgainstRealPostgresDatabase() {
        assertTrue(postgres.isRunning(), "Real PostgreSQL container is running!");
    }

    // 2. Parameterized Boundary Value Testing with JUnit 5
    @ParameterizedTest
    @ValueSource(doubles = { 10.0, 50.0, 999.99 })
    void shouldAcceptValidOrderAmounts(double amount) {
        assertTrue(amount > 0, "Amount must be positive");
    }
}`
  },
  quiz: [
    {
      id: "q-test-1",
      question: "Why is Testcontainers preferred over in-memory databases like H2 for modern integration testing?",
      options: [
        "Testcontainers does not require Docker",
        "It runs the exact same database engine and version as production (e.g. real PostgreSQL), preventing dialect, syntax, and lock behavior discrepancies",
        "H2 is faster than unit tests",
        "Testcontainers only works with Java 8"
      ],
      correctIndex: 1,
      explanation: "In-memory databases like H2 often lack support for native production database features (JSONB, window functions, lock escalation, sequences). Testcontainers runs real Docker containers, ensuring 100% production parity."
    },
    {
      id: "q-test-2",
      question: "What feature did Spring Boot 3.1 introduce to simplify connecting Testcontainers to Spring Boot applications?",
      options: [
        "@ServiceConnection",
        "@FastTest",
        "@AutoDocker",
        "@DisableMock"
      ],
      correctIndex: 0,
      explanation: "Spring Boot 3.1 introduced @ServiceConnection, which automatically discovers and injects database JDBC URLs, usernames, passwords, and Kafka bootstrap servers from Testcontainers into the Spring Environment."
    },
    {
      id: "q-test-3",
      question: "What is the difference between @Mock and @Spy in Mockito?",
      options: [
        "@Mock creates a dummy object with default null/0 responses; @Spy wraps a real instance and calls real methods unless explicitly stubbed",
        "@Spy is deprecated",
        "@Mock only works on interfaces while @Spy only works on records",
        "There is no difference"
      ],
      correctIndex: 0,
      explanation: "@Mock creates a complete dummy mock where all methods return defaults (null, 0, false) unless stubbed. @Spy wraps a real object instance, executing actual real implementation methods unless explicitly stubbed."
    }
  ],
  badgeReward: "Quality Assurance Titan",
  playgroundType: "test-runner"
};

console.log('Building complete 33-lesson dataset...');

// Parse existing chapters from existingFile
// We'll assemble the final array:
// Chapter 1: [lesson1_1, jit-bytecode-architecture, records-immutability, sealed-classes-patterns, lesson1_5]
// Chapter 2: [polymorphism-vtable-dispatch, lesson2_2, lesson2_3, generics-pecs-erasure, lambdas-invokedynamic, streams-collectors-parallel]
// Chapter 3: 4 lessons (unchanged)
// Chapter 4: 4 lessons (unchanged)
// Chapter 5: 4 lessons (unchanged)
// Chapter 6: [spring-boot3-auto-config, lesson6_2, jpa-hibernate-nplus1, spring-security6-jwt, kafka-event-driven-microservices, lesson6_6]
// Chapter 7: 4 lessons (unchanged)

// Write a clean node script that outputs the updated chaptersData.ts file
fs.writeFileSync('C:/Users/susmi/Downloads/edxpro/scratch/new_topics.json', JSON.stringify({
  lesson1_1,
  lesson1_5,
  lesson2_2,
  lesson2_3,
  lesson6_2,
  lesson6_6
}, null, 2));

console.log('Saved new topics JSON.');
