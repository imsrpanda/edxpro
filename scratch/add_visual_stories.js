const fs = require('fs');

const visualStories = {
  "java-fundamentals-syntax": {
    title: "The Golden Key & The Stack vs Heap Kingdom 🏰",
    emoji: "🔑",
    tagline: "Stack values are gold coins in your pocket; Heap objects are castles across the river.",
    storyScenario: "When a Java method fires up, the CPU allocates a lightning-fast stack frame. Primitive numbers (int, boolean, double) live right in your pocket—zero garbage collection needed! But objects (like String or Order) are grand mansions built on the Heap. Your stack holds only the golden address key pointing across the river. And with JDK 21-25 Compact Source Files, you can walk straight into the kingdom with just 'void main()'!",
    theProblemWithoutIt: {
      codeSnippet: "// ❌ THE 10-LINE HELLO WORLD CEREMONY:\npublic class HelloWorldApp {\n    public static void main(String[] args) {\n        System.out.println(\"Hello World\");\n    }\n} // Intimidating for beginners, awkward for fast CLI scripts!",
      description: "Traditional Java forced beginners to master classes, static methods, and array arguments before writing their first line of code."
    },
    theSolution: {
      codeSnippet: "// ✅ JDK 21-25 INSTANCE MAIN & COMPACT SOURCE:\nvoid main() {\n    int score = 100; // Stack primitive (instant!)\n    var greeting = \"Namaste Bengaluru!\"; // Heap object\n    println(greeting + \" Score: \" + score);\n} // Zero ceremony, instant execution via 'java App.java'!",
      description: "Modern Java provides smooth on-ramps: Instance main methods, unnamed classes, and enhanced switch expressions that eliminate verbosity while preserving type safety."
    },
    visualSteps: [
      { label: "Stack Frame", sublabel: "Primitives stored directly in CPU registers/stack", accent: "emerald" },
      { label: "Heap Memory", sublabel: "Objects allocated dynamically and GC-tracked", accent: "cyan" },
      { label: "Compact Main", sublabel: "void main() executes without class ceremony", accent: "purple" },
      { label: "Type Safety", sublabel: "Strict static typing with zero runtime guessing", accent: "emerald" }
    ],
    realLifeExamples: [
      { icon: "🪙", title: "Pocket Coins vs Real Estate", desc: "Primitives are coins in your wallet; Objects are physical buildings." },
      { icon: "🏎️", title: "Single-Seat Go-Kart", desc: "Compact source files start driving without requiring a 18-wheeler truck." },
      { icon: "🧭", title: "Safe Compass", desc: "Switch expressions point exactly to one case with zero fall-through accidents." },
      { icon: "🛡️", title: "Armor Plating", desc: "Type-checking catches errors at compile-time before production." }
    ],
    teachingTakeaway: "Stack memory is fast and ephemeral; Heap memory is garbage-collected. Modern Java gives you the power of C++ performance with beginner-friendly concise syntax."
  },

  "exceptions-optional-architecture": {
    title: "The Fire Alarm Drill & The Schrodinger Gift Box 🎁",
    emoji: "🚨",
    tagline: "Checked exceptions enforce safety evacuation plans, while Optional<T> safely inspects empty gift boxes.",
    storyScenario: "Imagine a restaurant where waiters ignore dropped plates until the entire dining room catches fire. That is raw, unhandled null pointers! Checked exceptions are mandatory fire drills enforced by the compiler. try-with-resources is an automatic fire suppression sprinkler that turns off gas valves (closes connections) even if the roof caves in. And Optional<T> is a sealed gift box that prevents you from unwrapping a void.",
    theProblemWithoutIt: {
      codeSnippet: "// ❌ THE MANUAL FINALLY & SILENT NPE DISASTER:\nConnection conn = null;\ntry {\n    conn = pool.getConnection();\n    conn.query();\n} finally {\n    conn.close(); // If close() throws, the real error is lost forever!\n    // If user is null -> NullPointerException crashes the server!\n}",
      description: "Manual resource closing in finally blocks often throws secondary exceptions that swallow root causes, while raw null checks lead to production-stopping NullPointerExceptions."
    },
    theSolution: {
      codeSnippet: "// ✅ TRY-WITH-RESOURCES & IDIOMATIC OPTIONAL:\ntry (var conn = pool.getConnection()) {\n    conn.query(); // Auto-closed safely even on failure!\n}\n\nOptional<User> user = repository.findById(id);\nString email = user.map(User::email).orElse(\"guest@edxpro.in\");",
      description: "try-with-resources guarantees close() is executed via AutoCloseable, attaching any closing errors as suppressed exceptions. Optional<T> transforms missing values cleanly via functional map/orElse."
    },
    visualSteps: [
      { label: "Throwable Root", sublabel: "Error (Fatal JVM) vs Exception (Recoverable)", accent: "purple" },
      { label: "Try-With-Resources", sublabel: "AutoCloseable executes in reverse order", accent: "emerald" },
      { label: "Suppressed Errors", sublabel: "Preserves primary exception without swallowing", accent: "cyan" },
      { label: "Optional<T>", sublabel: "Explicit contract for values that may be absent", accent: "emerald" }
    ],
    realLifeExamples: [
      { icon: "🧯", title: "Automatic Sprinkler", desc: "Turns off the stove and shuts the doors automatically when alarms sound." },
      { icon: "📦", title: "Amazon Mystery Box", desc: "Opening the parcel carefully to verify contents before using." },
      { icon: "⛓️", title: "Traceable Chain", desc: "Exception chaining links every failure back to the root cause." },
      { icon: "🎫", title: "Boarding Pass", desc: "Checking whether a seat assignment exists before walking down the jetbridge." }
    ],
    teachingTakeaway: "Always use try-with-resources for I/O and database resources. Return Optional<T> from lookup methods to banish NullPointerExceptions forever."
  },

  "collections-hashmap-internals": {
    title: "The 16 Mail Bins & The Magic Treeification Switch 🌲",
    emoji: "🗂️",
    tagline: "How 16 buckets distribute billions of keys, and turn into Red-Black trees at threshold 8.",
    storyScenario: "A mail carrier sorting letters has 16 bins. When a letter arrives, the hash code runs through an XOR bit-mixer to choose a bin in O(1) time. But what if a villain sends 100 letters with the exact same hash code? If they piled into a slow linked list, lookups would crawl. At threshold 8, Java pulls an emergency lever: The bucket instantly morphs into a balanced Red-Black Tree, guaranteeing lightning-fast O(log N) lookups!",
    theProblemWithoutIt: {
      codeSnippet: "// ❌ THE BROKEN EQUALS/HASHCODE CONTRACT:\nclass SessionKey {\n    String id;\n    // Forgot to override hashCode()!\n}\nmap.put(new SessionKey(\"abc\"), data);\nmap.get(new SessionKey(\"abc\")); // Returns null! Key is lost in memory leak!",
      description: "Failing to override hashCode alongside equals causes HashMap to search the wrong bucket, silently losing data and leaking memory."
    },
    theSolution: {
      codeSnippet: "// ✅ COMPACT RECORD & PROPER BUCKET SIZING:\nrecord SessionKey(String tenant, String id) {} // Auto equals/hashCode!\n\n// Pre-sized map: 100 items / 0.75 load factor -> capacity 256\nMap<SessionKey, Data> cache = new HashMap<>(256);\ncache.put(new SessionKey(\"T1\", \"abc\"), data); // 100% reliable O(1) retrieval!",
      description: "Records guarantee mathematical equals/hashCode alignment. Java 8+ treeification protects against hash flooding attacks by replacing long collision chains with Red-Black trees."
    },
    visualSteps: [
      { label: "Hash XOR Mixing", sublabel: "(h = key.hashCode()) ^ (h >>> 16) distributes bits", accent: "emerald" },
      { label: "Bucket Index", sublabel: "index = (capacity - 1) & mixedHash", accent: "cyan" },
      { label: "Collision Chain", sublabel: "Chained as singly-linked list for 1 to 7 nodes", accent: "purple" },
      { label: "Red-Black Tree", sublabel: "Treeifies at 8 items -> O(log N) guaranteed", accent: "emerald" }
    ],
    realLifeExamples: [
      { icon: "📮", title: "Sorting Office Bins", desc: "16 postal bins that sort letters by postal code in constant time." },
      { icon: "🌳", title: "Self-Balancing Tree", desc: "A bookshelf that automatically rearranges itself so no book is hidden deep." },
      { icon: "🔑", title: "Matching Key Pair", desc: "equals() and hashCode() must match like a lock and key." },
      { icon: "🏎️", title: "Cache Line Locality", desc: "ArrayList speeds ahead of LinkedList because memory sits together." }
    ],
    teachingTakeaway: "Override equals() and hashCode() together without exception. Always favor ArrayList over LinkedList for modern CPU cache performance."
  },

  "spring-web-validation-problem-detail": {
    title: "The Bouncer At The API Club & The RFC 9457 Ticket 🎟️",
    emoji: "🛡️",
    tagline: "Intercept invalid requests before they reach the kitchen, and return standardized RFC 9457 error tickets.",
    storyScenario: "An API without validation is like a bank vault with no security guard: Anyone can deposit negative money and crash your accounting ledger! Jakarta Validation acts as the vigilant bouncer checking every field (@NotNull, @Positive) at the controller door. And if a request is rejected, Spring Boot 3 hands the client an international standard RFC 9457 ProblemDetail ticket explaining exactly what failed.",
    theProblemWithoutIt: {
      codeSnippet: "// ❌ UNVALIDATED REST CONTROLLER:\n@PostMapping(\"/orders\")\npublic void order(@RequestBody Order order) {\n    // If order.amount is -500.00, database saves negative inventory!\n    // Uncaught exception leaks full raw SQL stack trace to hackers!\n}",
      description: "Missing input validation allows malicious or corrupted payloads to corrupt business data, while unhandled exceptions leak sensitive server internals."
    },
    theSolution: {
      codeSnippet: "// ✅ JAKARTA VALIDATION + RFC 9457 PROBLEMDETAIL:\n@PostMapping(\"/orders\")\npublic ResponseEntity<Order> create(@Valid @RequestBody OrderDTO dto) {\n    return ResponseEntity.created(uri).body(service.process(dto));\n}\n\n// Spring Boot 3 automatically returns RFC 9457 standard JSON on failure:\n// { \"type\": \".../invalid-parameter\", \"title\": \"Bad Request\", \"status\": 400 }",
      description: "Validation runs before business logic executes. @ControllerAdvice intercepts errors globally, formatting all responses into RFC 9457 ProblemDetail specifications."
    },
    visualSteps: [
      { label: "@RestController", sublabel: "Serializes HTTP requests and responses via Jackson", accent: "emerald" },
      { label: "Jakarta @Valid", sublabel: "Enforces @NotNull, @Size, @Positive rules", accent: "cyan" },
      { label: "@ControllerAdvice", sublabel: "Centralized global exception interception", accent: "purple" },
      { label: "ProblemDetail", sublabel: "RFC 9457 standardized machine-readable error payload", accent: "emerald" }
    ],
    realLifeExamples: [
      { icon: "🛂", title: "Passport Border Control", desc: "Verifying travel documents and luggage size before boarding." },
      { icon: "🎫", title: "Standard Traffic Citation", desc: "A standardized ticket specifying date, speed limit, and infraction." },
      { icon: "🔌", title: "Fluent RestClient", desc: "Plugging directly into third-party APIs with fluent builder ergonomics." },
      { icon: "🧱", title: "Blast Shield", desc: "Stopping corrupt input before it contaminates the database layer." }
    ],
    teachingTakeaway: "Always validate at the controller perimeter with Jakarta annotations. Standardize all API error responses with RFC 9457 ProblemDetail."
  },

  "testing-junit5-mockito-testcontainers": {
    title: "The Flight Simulator & The Real Docker Aircraft ✈️",
    emoji: "🧪",
    tagline: "Test fast with Mockito in the simulator, then fly against real PostgreSQL containers with Testcontainers.",
    storyScenario: "Testing against in-memory H2 databases is like playing a flight simulator on a smartphone: It feels fun, but the moment you take a real Boeing 787 into a thunderstorm (PostgreSQL JSONB indexes, complex locking, Kafka consumer rebalances), the plane behaves completely differently! Unit tests with Mockito mock the world for blazing speed. Testcontainers spins up real production Docker containers in seconds for zero-flakiness confidence.",
    theProblemWithoutIt: {
      codeSnippet: "// ❌ THE IN-MEMORY H2 DATABASE ILLUSION:\n// Tested against in-memory H2 in CI: ALL GREEN!\n// Deployed to production on PostgreSQL: CRASH!\n// Reason: H2 doesn't support Postgres jsonb_path_query or window locks!",
      description: "Dialect mismatches between fake in-memory test databases and real production engines cause catastrophic release regressions."
    },
    theSolution: {
      codeSnippet: "// ✅ ZERO-MOCK TESTCONTAINERS WITH SPRING BOOT 3.1:\n@Testcontainers\n@SpringBootTest\nclass ProductionOrderIntegrationTest {\n    @Container\n    @ServiceConnection // Auto-configures PostgreSQL connection!\n    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>(\"postgres:16-alpine\");\n\n    @Test\n    void verifiesRealPostgresJsonbQueries() { ... }\n}",
      description: "Testcontainers runs disposable Docker containers directly in tests. @ServiceConnection binds JDBC and Kafka connection settings automatically with zero YAML boilerplate."
    },
    visualSteps: [
      { label: "JUnit 5 Jupiter", sublabel: "Modern testing lifecycle and parameterized tests", accent: "emerald" },
      { label: "Mockito Proxies", sublabel: "Bytecode mocks for external service boundaries", accent: "cyan" },
      { label: "Spring Test Slices", sublabel: "@WebMvcTest and @DataJpaTest for fast unit tests", accent: "purple" },
      { label: "Testcontainers", sublabel: "Spins up real PostgreSQL and Kafka Docker containers", accent: "emerald" }
    ],
    realLifeExamples: [
      { icon: "🎮", title: "Simulator to Real Plane", desc: "Practicing on simulators, then testing the real jet engine." },
      { icon: "🐳", title: "Disposable Container", desc: "A clean, isolated test environment created and destroyed in seconds." },
      { icon: "🎯", title: "Parameterized Suite", desc: "Testing 50 boundary conditions in one single concise method." },
      { icon: "🔒", title: "Production Guarantee", desc: "Confidence that code working in CI works identically in production." }
    ],
    teachingTakeaway: "Use Mockito for isolated unit tests; use Testcontainers for integration tests against real databases and message brokers to eliminate environment drift."
  }
};

// Now read existing visualStoriesData.ts
const filePath = 'C:/Users/susmi/Downloads/edxpro/edxjava/src/data/visualStoriesData.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Parse the export const visualStories: Record<string, VisualStory> = { ... }
// We can inject the new stories before the closing of the visualStories object:
// The closing marker is "};" before "export function getStoryForTopic"
const endMarker = '};\n\nexport function getStoryForTopic';
const endIdx = content.indexOf(endMarker);

if (endIdx === -1) {
  console.error('Could not find end marker in visualStoriesData.ts');
  process.exit(1);
}

// Format new stories into TypeScript object entries
let additions = '';
for (const [key, story] of Object.entries(visualStories)) {
  additions += `  "${key}": ${JSON.stringify(story, null, 2)},\n`;
}

const updatedContent = content.substring(0, endIdx) + additions + content.substring(endIdx);
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully added visual stories for all new topics!');
