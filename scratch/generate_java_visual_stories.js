const fs = require('fs');

const outputPath = 'c:/Users/susmi/Downloads/edxpro/edxjava/src/data/visualStoriesData.ts';

const stories = {
  'jit-bytecode-architecture': {
    title: 'The Bytecode Diplomat & The HotSpot Rocket Skates 🚀',
    emoji: '⚙️',
    tagline: 'How bytecode travels anywhere, while HotSpot equips loops with native assembly rocket skates.',
    storyScenario: 'javac does not output CPU-specific machine code; it writes universal bytecode understood by every JVM on Earth. When your code boots up, the interpreter walks through it line by line. But when HotSpot notices a loop running 10,000 times, Tier 4 C2 server compiler analyzes hardware registers, inlines methods, and equips that loop with bare-metal C++ rocket skates.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ PURE INTERPRETATION OVERHEAD:
// Every single iteration re-decodes bytecode instructions:
iload_1
iload_2
iadd
istore_3 // 100x slower than native C++ execution!`,
      description: 'Without JIT compilation, the CPU must interpret stack bytecode instructions sequentially on every loop iteration, wasting CPU cycles and memory bandwidth.'
    },
    theSolution: {
      codeSnippet: `// ✅ HOTSPOT C2 TIERED COMPILATION:
// Java detects hot paths and compiles directly to native x86/ARM assembly:
add eax, ebx
mov [rbp-4], eax // Executed directly by CPU ALU at 4.5 GHz!`,
      description: 'Tiered compilation profiles execution on the fly, performing on-stack replacement (OSR), dead code elimination, and aggressive inlining to match or exceed static C++ performance.'
    },
    visualSteps: [
      { label: 'Source (.java)', sublabel: 'javac compiles to stack bytecode (.class)', accent: 'emerald' },
      { label: 'Tier 0 Interpreter', sublabel: 'Instant zero-wait execution begins', accent: 'cyan' },
      { label: 'Tier 2-3 C1 Profiler', sublabel: 'Collects branch profiling and type feedback', accent: 'purple' },
      { label: 'Tier 4 C2 Compiler', sublabel: 'Emits optimized native CPU machine assembly', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏃‍♂️', title: 'Jogger to Jetpack', desc: 'Starting a run at normal jogging speed, then strapping on a jetpack when you hit the open highway.' },
      { icon: '📻', title: 'Universal Translator', desc: 'Speaking universal Esperanto abroad, while local diplomats translate instantly into local dialect.' },
      { icon: '🏎️', title: 'Formula 1 Telemetry', desc: 'Analyzing lap telemetry in real time to tune the turbocharger for the final lap.' },
      { icon: '⚡', title: 'Direct Pipeline', desc: 'Bypassing the middleman to talk directly to the CPU registers.' }
    ],
    teachingTakeaway: 'Bytecode gives Java portability; HotSpot tiered compilation gives it bare-metal native execution speed. Always warm up your JVM before benchmarking.'
  },

  'records-immutability': {
    title: 'The Heavy Armor Suit vs The Sealed Record Capsule 🛡️',
    emoji: '📦',
    tagline: 'Why writing 100 lines of boilerplate getters and setters was madness, and how Records guarantee immutability.',
    storyScenario: 'Imagine wearing a 50kg steel suit of armor with 12 locks, 6 levers, and 8 keys just to carry two numbers across the street (legacy JavaBeans with getters, setters, hashCode, equals, and toString). A Java Record is a titanium sealed capsule: You declare the components on one line, and the compiler creates a lightweight, unmodifiable data carrier automatically.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE 80-LINE BOILERPLATE DISASTER:
public class LegacyUserDTO {
    private String id;
    private String email;
    // 80 lines of getters, setters, equals, hashCode, toString!
    // Public setters allow any thread to mutate data in transit!
}`,
      description: 'Mutable DTOs with public setters introduce subtle concurrency race conditions when multiple threads read and mutate fields simultaneously.'
    },
    theSolution: {
      codeSnippet: `// ✅ SINGLE-LINE IMMUTABLE RECORD:
public record UserDTO(UUID id, String email) {
    public UserDTO { // Compact constructor for validation
        Objects.requireNonNull(email, "Email is mandatory");
    }
} // 100% thread-safe, compiler-generated equals(), hashCode(), and accessors!`,
      description: 'Records are final, shallowly immutable transparent data carriers. The compiler automatically produces canonical constructor, component accessors (email(), not getEmail()), and cryptographic-grade equals/hashCode.'
    },
    visualSteps: [
      { label: 'Record Header', sublabel: 'public record Order(UUID id, BigDecimal total)', accent: 'emerald' },
      { label: 'Compact Constructor', sublabel: 'Validate business invariants defensively', accent: 'cyan' },
      { label: 'Immutable Fields', sublabel: 'All components implicitly private final', accent: 'purple' },
      { label: 'Zero Boilerplate', sublabel: 'Auto-generated equals(), hashCode(), toString()', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📜', title: 'Notarized Contract', desc: 'A legal document sealed with wax that cannot be edited after signing.' },
      { icon: '💊', title: 'Sealed Medicine Capsule', desc: 'Pre-measured ingredients locked inside a tamper-evident shell.' },
      { icon: '🎫', title: 'Concert Ticket', desc: 'Non-transferable ticket with fixed seat and date details.' },
      { icon: '🧱', title: 'Precast Concrete Slab', desc: 'Poured at the factory with fixed dimensions ready to install.' }
    ],
    teachingTakeaway: 'Use Records for all DTOs, domain events, and composite map keys. For deep immutability, wrap list components with List.copyOf() inside the compact constructor.'
  },

  'sealed-classes-patterns': {
    title: 'The Exclusive Castle Gatekeeper & The Permitted Envelopes 🏰',
    emoji: '🔐',
    tagline: 'Why open inheritance leads to production bugs, and how sealed types enforce exhaustive pattern switches.',
    storyScenario: 'You are hosting an ultra-secure summit in a castle. Instead of letting anyone in town claim to be an attendee (open inheritance), you post an explicit guest list on the door (permits). Because the guard knows every possible guest in advance, when checking badges in a switch expression, no uninvited intruders can slip through!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ DANGEROUS FALLTHROUGH IN OPEN HIERARCHIES:
public interface PaymentMethod {} // Anyone can implement this!
// Later, a new CryptoPayment class is added in a separate jar...
switch (payment.getType()) {
    case CREDIT_CARD: ...
    case BANK_WIRE: ...
    default: throw new RuntimeException("Unhandled payment type!"); // BOOM in production!
}`,
      description: 'Open class hierarchies force switch statements to use fragile default: branches, which fail at runtime when new subclasses are added instead of alerting developers at compile time.'
    },
    theSolution: {
      codeSnippet: `// ✅ COMPILER-ENFORCED EXHAUSTIVE SEALED SWITCH:
public sealed interface Payment permits CreditCard, BankWire, UPI {}

return switch (payment) {
    case CreditCard(var num, var exp) -> "Charged card ending in " + num;
    case BankWire(var iban) -> "Wire to " + iban;
    case UPI(var vpa) -> "Instant settlement to " + vpa;
    // No default needed! Adding a new permitted class fails the build immediately!
};`,
      description: 'Sealed classes combined with pattern matching switches allow the compiler to prove that all variants are handled. Adding a new payment type breaks the build everywhere that handles payments.'
    },
    visualSteps: [
      { label: 'sealed interface', sublabel: 'Declares permits SubTypeA, SubTypeB', accent: 'emerald' },
      { label: 'Subclass Modifiers', sublabel: 'Must declare final, sealed, or non-sealed', accent: 'cyan' },
      { label: 'Pattern Switch', sublabel: 'Deconstructs record components directly in case', accent: 'purple' },
      { label: 'Zero Default Risk', sublabel: 'Compiler validates 100% exhaustive coverage', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚦', title: 'Traffic Signal', desc: 'Strictly Red, Yellow, or Green. A fourth color does not exist.' },
      { icon: '🪙', title: 'Currency Coins', desc: 'A vending machine only accepts standard permitted coin denominations.' },
      { icon: '🚪', title: 'Keycard Access', desc: 'Door only unlocks for explicitly permitted security badges.' },
      { icon: '🧪', title: 'Blood Types', desc: 'Strict closed biological classification (A, B, AB, O).' }
    ],
    teachingTakeaway: 'Model enterprise domain variants using sealed hierarchies. Omit default: in pattern switches so the compiler guarantees every business case is explicitly handled.'
  },

  'text-blocks-collections': {
    title: 'The Escaped Quote Nightmare & The Unified Remote Control 🎮',
    emoji: '📝',
    tagline: 'How text blocks rescued multi-line SQL/JSON, and how Sequenced Collections unified ordered containers.',
    storyScenario: 'Writing a multi-line SQL query in older Java was like assembling a letter using magazine cutouts and sticky tape: quote marks escaped with backslashes (\\"), newlines appended with + "\\n", and trailing spaces disappearing into the void. Text blocks give you a clean slate, while Sequenced Collections give you getFirst(), getLast(), and reversed() across all ordered collections.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE BACKSLASH ESCAPING HORROR:
String sql = "SELECT u.id, u.username, o.total\\n" +
             "FROM users u\\n" +
             "JOIN orders o ON o.user_id = u.id\\n" +
             "WHERE o.status = \\"PAID\\"\\n" +
             "ORDER BY o.created_at DESC;"; // Horrible to read and maintain!`,
      description: 'String concatenation with escaped quotes and manual newlines is error-prone, hard to review, and susceptible to syntax mistakes.'
    },
    theSolution: {
      codeSnippet: `// ✅ PRISTINE TRIPLE-QUOTED TEXT BLOCK:
String sql = """
    SELECT u.id, u.username, o.total
    FROM users u
    JOIN orders o ON o.user_id = u.id
    WHERE o.status = 'PAID'
    ORDER BY o.created_at DESC;
    """;
// Sequenced Collection traversal:
SequencedCollection<String> list = new LinkedHashSet<>();
list.reversed(); // O(1) reverse view without copying!`,
      description: 'Text blocks automatically strip incidental indentation while preserving multi-line code formatting. Sequenced Collections provide unified first/last and reverse operations across lists, queues, and sorted sets.'
    },
    visualSteps: [
      { label: 'Triple Quotes """', sublabel: 'Opens multi-line block without string concatenation', accent: 'emerald' },
      { label: 'Incidental Strip', sublabel: 'Compiler auto-removes shared leading indentation', accent: 'cyan' },
      { label: 'Escape Controls', sublabel: '\\s preserves trailing space; \\ continues line', accent: 'purple' },
      { label: 'Sequenced Views', sublabel: 'getFirst(), getLast(), and reversed() in O(1)', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📄', title: 'Clean Letterhead', desc: 'Typing an entire letter on clean paper instead of gluing sentences together.' },
      { icon: '⏮️', title: 'Universal Remote', desc: 'One remote with Next and Previous buttons that works on all media players.' },
      { icon: '📚', title: 'Book Page Numbers', desc: 'Jumping instantly to the front cover or back index without re-reading.' },
      { icon: '🪟', title: 'Framed Window', desc: 'Viewing the scenery without artificial bars blocking your vision.' }
    ],
    teachingTakeaway: 'Always use text blocks for SQL, JSON, and HTML templates. Use sequenced.reversed() for zero-allocation reverse iteration.'
  },

  'polymorphism-vtable-dispatch': {
    title: 'The Chameleon Actor & The Hidden Speed Dial Directory 🎭',
    emoji: '🎪',
    tagline: 'How HotSpot executes overridden methods using vtables and monomorphic inline caching.',
    storyScenario: 'Imagine you hire a versatile chameleon actor. When the director yells "Perform!", the actor checks their speed-dial directory (vtable) to see which character script to execute. If the director always calls the same actor (monomorphic), the stage manager skips looking up the directory entirely and plays the recording directly (inlining)!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE MEGAMORPHIC DISPATCH TRAP:
// If 4+ different classes implement Formatter at the same call site:
formatter.format(text);
// JIT compiler inline cache is blown!
// Every invocation requires an indirect memory dereference through vtable/itable!`,
      description: 'When a single call site encounters 3 or more distinct runtime receiver classes, HotSpot cannot inline the call and must perform indirect memory jumps on every single invocation.'
    },
    theSolution: {
      codeSnippet: `// ✅ MONOMORPHIC INLINE CACHING:
// When a call site always encounters the same concrete class:
Formatter f = new FastJsonFormatter();
f.format(text);
// JIT replaces the virtual call with direct inlined native machine instructions!`,
      description: 'Monomorphic Inline Caching (MIC) verifies the receiver class with a single pointer comparison; if matching, it branches directly to inlined code with zero vtable lookup overhead.'
    },
    visualSteps: [
      { label: 'invokevirtual', sublabel: 'Bytecode indexes method offset in vtable', accent: 'emerald' },
      { label: 'Profile Observation', sublabel: 'Tier 2-3 monitors receiver class types', accent: 'cyan' },
      { label: 'Monomorphic Cache', sublabel: 'Single target confirmed -> Method inlined directly', accent: 'purple' },
      { label: 'Megamorphic Fallback', sublabel: '3+ targets seen -> Indirect table lookup jump', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '⚡', title: 'Speed Dial', desc: 'Calling your best friend on 1 button instead of searching contacts.' },
      { icon: '🎯', title: 'Muscle Memory', desc: 'Pianist playing familiar chords without looking at the sheet music.' },
      { icon: '🚪', title: 'Dedicated Doorway', desc: 'Express highway toll gate with RFID tag instead of stopping to pay cash.' },
      { icon: '📋', title: 'Reception Directory', desc: 'Checking the room number only when visiting an unfamiliar doctor.' }
    ],
    teachingTakeaway: 'Keep performance-critical call sites monomorphic or bimorphic to enable C2 aggressive inlining. Mark non-overridden methods final.'
  },

  'generics-pecs-erasure': {
    title: 'The Vanishing Boarding Pass & The Airport Warehouse 🛫',
    emoji: '🎫',
    tagline: 'Why type arguments disappear at runtime, and how Producer Extends Consumer Super prevents compiler errors.',
    storyScenario: 'You show up to the airport with a first-class boarding pass stamped "Passenger<GoldMember>". The airline agent checks it rigorously at the gate (compile time). But once you step on the plane (JVM runtime), the pass is shredded (type erasure) and everyone sits in identical seats (Object). The PECS rule ensures you never accidentally put luggage into a passenger seat!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE INVARIANT COLLECTION COMPILER REJECTION:
List<Integer> integers = List.of(1, 2, 3);
List<Number> numbers = integers; // COMPILE ERROR!
// Even though Integer extends Number, List<Integer> does NOT extend List<Number>!
// Without PECS, generic APIs become rigid and unusable.`,
      description: 'Generic types in Java are invariant by default: List<Integer> is not a subtype of List<Number>, preventing safe reuse of polymorphic collections without bounded wildcards.'
    },
    theSolution: {
      codeSnippet: `// ✅ COVARIANCE & CONTRAVARIANCE WITH PECS:
// Producer Extends: read from src (List<? extends T>)
// Consumer Super: write into dst (List<? super T>)
public static <T> void copy(List<? extends T> src, List<? super T> dst) {
    for (T item : src) {
        dst.add(item); // Safe: dst accepts T or any supertype of T!
    }
}`,
      description: 'The PECS rule (Producer Extends, Consumer Super) unlocks covariance and contravariance: use ? extends T when reading data, and ? super T when writing data.'
    },
    visualSteps: [
      { label: 'Compile Check', sublabel: 'javac verifies type constraints and wildcards', accent: 'emerald' },
      { label: 'Type Erasure', sublabel: 'Generic parameters erased to Object or upper bound', accent: 'cyan' },
      { label: 'Bridge Methods', sublabel: 'Compiler synthesizes bridge methods for polymorphism', accent: 'purple' },
      { label: 'PECS Safety', sublabel: 'Zero ClassCastExceptions at runtime guaranteed', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📦', title: 'Shipping Warehouse', desc: 'Unloading boxes (Producers) vs filling shipping containers (Consumers).' },
      { icon: '🥤', title: 'Vending Machine', desc: 'Vending machine outputs beverages (Extends); coin slot takes cash (Super).' },
      { icon: '🔌', title: 'Universal Socket Adapter', desc: 'Adapting different regional plugs to standard voltage safely.' },
      { icon: '🏷️', title: 'Inspection Tag', desc: 'Inspector verifies goods at the factory, then removes the tag for shipping.' }
    ],
    teachingTakeaway: 'Follow PECS strictly: Producer Extends, Consumer Super. Never use raw types, and remember that generic types do not exist at runtime.'
  },

  'lambdas-invokedynamic': {
    title: 'The Temporary Visitor Stamp vs The Laminating Machine 🪪',
    emoji: '⚡',
    tagline: 'How invokedynamic generates lightweight functional call sites at runtime with zero class bloat.',
    storyScenario: 'In legacy Java, creating an event listener was like running to the laminating machine to print, stamp, and laminate a full plastic ID card for every single click (anonymous inner classes like Button$1.class). Modern invokedynamic stamps an instant temporary ink mark on your hand (LambdaMetafactory) with zero paperwork and zero disk files!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE ANONYMOUS INNER CLASS BLOAT:
button.addActionListener(new ActionListener() {
    @Override
    public void actionPerformed(ActionEvent e) {
        System.out.println("Clicked!");
    }
}); // Generates Button$1.class on disk, bloating Metaspace memory!`,
      description: 'Anonymous inner classes generated thousands of separate .class files, polluted classloader hierarchies, and required allocating a fresh heap instance on every invocation.'
    },
    theSolution: {
      codeSnippet: `// ✅ LIGHTWEIGHT INVOKEDYNAMIC LAMBDA:
button.addActionListener(e -> System.out.println("Clicked!"));
// Compiles to a single invokedynamic instruction!
// The method body is stored as a private static method in the same class.
// Non-capturing lambdas are cached as singletons with zero allocation!`,
      description: 'Lambdas use invokedynamic to link functional interfaces dynamically via LambdaMetafactory. The JVM can inline the lambda completely into the caller method.'
    },
    visualSteps: [
      { label: 'Lambda Syntax', sublabel: 'params -> expression in source code', accent: 'emerald' },
      { label: 'Private Method', sublabel: 'javac emits lambda$0() inside enclosing class', accent: 'cyan' },
      { label: 'invokedynamic', sublabel: 'Points to LambdaMetafactory bootstrap method', accent: 'purple' },
      { label: 'Singleton Cache', sublabel: 'Reuses instance across all invocations if non-capturing', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎟️', title: 'Hand Stamp', desc: 'Stamping a visitor hand at the club door instead of re-registering them.' },
      { icon: '⚡', title: 'Direct Shortcut', desc: 'Walking through a secret connecting door instead of exiting and re-entering.' },
      { icon: '📦', title: 'Flat Pack Assembly', desc: 'Assembling parts on demand rather than shipping pre-built bulky furniture.' },
      { icon: '🎯', title: 'Laser Pointer', desc: 'Pointing directly at the target without physical connection.' }
    ],
    teachingTakeaway: 'Prefer method references (Class::method) for readability. Avoid capturing mutable external variables in lambdas to keep execution allocation-free.'
  },

  'streams-collectors-parallel': {
    title: 'The Smart Conveyor Belt & The ForkJoin Harvester 🏭',
    emoji: '🌊',
    tagline: 'Why streams are lazy pipelines, and how parallelStream() can starve your entire JVM.',
    storyScenario: 'A stream pipeline is an industrial conveyor belt equipped with optical sensors. Even if you define 10 filters and maps, the belt does not budge an inch until the box at the end (terminal operation) demands an item! But beware: if you activate parallel mode and perform slow database queries, you block the shared factory ForkJoinPool, halting everyone else!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE COMMON FORKJOINPOOL STARVATION TRAP:
orders.parallelStream()
      .map(this::blockingHttpCall) // BLOCKS shared worker thread!
      .collect(Collectors.toList());
// ForkJoinPool.commonPool() is now frozen!
// All other background parallel streams across the entire JVM freeze!`,
      description: 'parallelStream() defaults to ForkJoinPool.commonPool(). Blocking calls inside it exhaust all worker threads, paralyzing unrelated services in the same JVM.'
    },
    theSolution: {
      codeSnippet: `// ✅ EFFICIENT SINGLE-PASS STREAM WITH TEEING:
OrderSummary summary = orders.stream().collect(
    Collectors.teeing(
        Collectors.counting(),
        Collectors.reducing(BigDecimal.ZERO, Order::total, BigDecimal::add),
        OrderSummary::new
    )
); // Computes count and gross total in a single sequential pass!`,
      description: 'Stream pipelines execute lazily and pull data only as needed. Using Collectors.teeing() calculates multiple statistics in a single pass without re-iterating.'
    },
    visualSteps: [
      { label: 'Stream Origin', sublabel: 'Spliterator prepares lazy element traversal', accent: 'emerald' },
      { label: 'Intermediate Stages', sublabel: 'filter/map assemble a pipeline of Sink objects', accent: 'cyan' },
      { label: 'Terminal Trigger', sublabel: 'collect() pulls elements through the pipeline', accent: 'purple' },
      { label: 'Downstream Merger', sublabel: 'Teeing/Grouping combines results into output data', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🍣', title: 'Conveyor Belt Sushi', desc: 'Chefs only prepare plates as customers pick them off the rotating belt.' },
      { icon: '🌾', title: 'Combine Harvester', desc: 'Harvesting, threshing, and cleaning grain in a single continuous pass.' },
      { icon: '🚿', title: 'Water Filter Stack', desc: 'Water flows through sand, charcoal, and membrane only when the tap opens.' },
      { icon: '🚦', title: 'Traffic Metering', desc: 'Regulating vehicle entry onto the highway based on downstream capacity.' }
    ],
    teachingTakeaway: 'Never execute blocking I/O inside parallelStream(). Use Collectors.groupingBy and Collectors.teeing for multi-dimensional aggregations.'
  },

  'virtual-threads-loom': {
    title: 'The Million Passenger Train & The 16 Locomotives 🚂',
    emoji: '🧵',
    tagline: 'How Project Loom runs 1,000,000 threads by unmounting from OS carrier threads during blocking I/O.',
    storyScenario: 'Traditional platform threads were like reserving an entire 10-car passenger train for a single commuter: when they went to sleep at a hotel (blocked on I/O), the entire locomotive sat idle on the track! Virtual Threads are regular commuters: they ride in standard seats, and when they sleep, the locomotive instantly carries other passengers without wasting a drop of fuel!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ PLATFORM THREAD EXHAUSTION:
// Each OS thread consumes 1MB of stack memory (-Xss1M):
for (int i = 0; i < 10_000; i++) {
    new Thread(() -> handleHttp()).start();
} // CRASH! java.lang.OutOfMemoryError: unable to create native thread!`,
      description: 'Operating system platform threads are heavy kernel resources. Creating thousands of them exhausts OS thread limits, context-switching CPU, and native memory.'
    },
    theSolution: {
      codeSnippet: `// ✅ 1,000,000 VIRTUAL THREADS IN JAVA 21:
try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    for (int i = 0; i < 1_000_000; i++) {
        executor.submit(() -> {
            Thread.sleep(100); // Unmounts from carrier thread cleanly!
            return executeTask();
        });
    }
} // Zero native thread exhaustion! Handled by just 8-16 carrier threads!`,
      description: 'Virtual threads store execution continuations on the JVM heap. When blocking on I/O or sleep, the JVM unmounts the virtual thread from its carrier thread, allowing millions of concurrent tasks.'
    },
    visualSteps: [
      { label: 'Virtual Thread Spawn', sublabel: 'Executors.newVirtualThreadPerTaskExecutor()', accent: 'emerald' },
      { label: 'Carrier Thread Mount', sublabel: 'Mounted onto internal ForkJoinPool carrier thread', accent: 'cyan' },
      { label: 'Blocking I/O Unmount', sublabel: 'Continuations saved to heap; carrier freed instantly', accent: 'purple' },
      { label: 'I/O Completion Remount', sublabel: 'Resumes on any available carrier thread', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '✈️', title: 'Commercial Airline', desc: 'Hundreds of passengers sharing seats across connecting flights.' },
      { icon: '📞', title: 'Call Center Operator', desc: 'Operator puts a customer on hold and helps another customer immediately.' },
      { icon: '☕', title: 'Barista Espresso Machine', desc: 'Steaming milk while waiting for the espresso shot to pull.' },
      { icon: '🏢', title: 'Co-Working Desk', desc: 'Different workers using the same desk throughout the day as shifts rotate.' }
    ],
    teachingTakeaway: 'Never pool virtual threads; spawn them fresh per task. Replace synchronized blocks with ReentrantLock to avoid thread pinning.'
  },

  'graalvm-native-image-aot': {
    title: 'The Instant Freeze-Dried Meal vs The 30-Minute Oven Setup ⚡',
    emoji: '🧊',
    tagline: 'How GraalVM Native Image boots in 15ms with a 30MB footprint for Kubernetes autoscaling.',
    storyScenario: 'A standard JVM is like a master chef setting up a mobile kitchen: packing raw ingredients, assembling stoves, and spending 30 minutes testing the oven temperature (JIT warmup) before serving the first customer. GraalVM Native Image is a pre-baked, freeze-dried meal: you open the pouch and eat in 15 milliseconds flat!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE 35-SECOND KUBERNETES COLD-START:
// Deploying a standard JVM JAR on Kubernetes:
// 1. Pod launches
// 2. JVM loads 6,000 classes
// 3. JIT compiles bytecode
// Time to ready: 32 seconds | Memory: 450MB RSS
// By the time the pod is ready, traffic spike already crashed the site!`,
      description: 'Standard JVM startup times and heavy memory footprints cause major latency lags during Kubernetes horizontal pod autoscaling (HPA) and serverless cold starts.'
    },
    theSolution: {
      codeSnippet: `// ✅ SUB-20MS GRAALVM NATIVE BINARY:
// ./mvnw -Pnative native:compile
// Standalone ELF native binary with embedded SubstrateVM:
// Time to ready: 0.015 seconds (15ms!) | Memory: 35MB RSS
// Scales from 1 to 500 pods in less than 2 seconds!`,
      description: 'GraalVM Native Image performs ahead-of-time compilation using the Closed-World assumption, stripping unused code and embedding SubstrateVM for instant startup and tiny memory footprints.'
    },
    visualSteps: [
      { label: 'Closed-World Analysis', sublabel: 'Analyzes all reachable bytecode at build time', accent: 'emerald' },
      { label: 'AOT Machine Compilation', sublabel: 'Compiles directly to native Linux/macOS binary', accent: 'cyan' },
      { label: 'SubstrateVM Embedding', sublabel: 'Bundles minimal runtime and garbage collector', accent: 'purple' },
      { label: '15ms Production Boot', sublabel: 'Instant readiness for serverless and Kubernetes HPA', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚀', title: 'Formula 1 Launch Control', desc: 'Instant 0-100 acceleration with zero warmup delay.' },
      { icon: '🥫', title: 'Canned Provisions', desc: 'Ready-to-eat rations requiring zero cooking or preparation.' },
      { icon: '📸', title: 'Instant Polaroids', desc: 'Photo develops immediately without waiting for a darkroom.' },
      { icon: '🏎️', title: 'Sprint Runner in Blocks', desc: 'Poised on the starting blocks, exploding forward on the gun sound.' }
    ],
    teachingTakeaway: 'Use GraalVM Native Image for serverless functions and Kubernetes microservices where instant scaling and low memory footprint dominate.'
  }
};

const fileContent = `import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = ${JSON.stringify(stories, null, 2)};

export function getStoryForTopic(topicId: string, topicTitle: string, topicSummary: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }

  // Dynamic high-concept fallback generator
  return {
    title: \`The \${topicTitle} Chronicles ☕\`,
    emoji: '☕',
    tagline: \`Mastering \${topicTitle} for resilient, production-grade enterprise Java systems.\`,
    storyScenario: \`Imagine entering an enterprise high-volume system where every millisecond and byte matters. \${topicSummary} This story demonstrates how real-world Java engineers transform brittle implementations into resilient, high-throughput architectures.\`,
    theProblemWithoutIt: {
      codeSnippet: \`// ❌ UNOPTIMIZED FRAGILE IMPLEMENTATION:
// Demonstrating common developer traps and performance bottlenecks
public class FragileImplementation {
    // Unbounded collections, unmanaged threads, or missing transaction barriers
}\`,
      description: \`Without following production Java best practices for \${topicTitle}, systems face concurrency hazards, GC thrashing, and memory leaks under heavy enterprise load.\`
    },
    theSolution: {
      codeSnippet: \`// ✅ PRODUCTION ENTERPRISE ARCHITECTURE:
// Resilient implementation following modern Java 21-25 best practices
public record ResilientImplementation() {
    // Zero-allocation pipelines, bounded resources, and defensive error boundaries
}\`,
      description: \`By implementing certified Java design patterns and JVM runtime optimizations, your service achieves sub-millisecond response times and predictable memory efficiency.\`
    },
    visualSteps: [
      { label: 'System Baseline', sublabel: 'Identify architecture requirements and invariants', accent: 'emerald' },
      { label: 'Engine Priming', sublabel: 'Configure JVM flags and bounded resource pools', accent: 'cyan' },
      { label: 'Resilient Pipeline', sublabel: 'Execute non-blocking, zero-copy, or virtual thread operations', accent: 'purple' },
      { label: 'Telemetry Audit', sublabel: 'Continuous validation via JFR, Micrometer, and Prometheus', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '☕', title: 'Master Coffee Roaster', desc: 'Precisely balancing heat, pressure, and timing for perfect extraction.' },
      { icon: '🛡️', title: 'Security Perimeter', desc: 'Multi-layered defensive barriers guarding critical infrastructure.' },
      { icon: '⚡', title: 'High-Speed Maglev', desc: 'Floating frictionless on magnetic tracks for maximum velocity.' },
      { icon: '📊', title: 'Mission Control Radar', desc: 'Real-time telemetry tracking every operational metric continuously.' }
    ],
    teachingTakeaway: \`Always design for concurrency safety, bounded resource consumption, and predictable JVM garbage collection behavior when implementing \${topicTitle}.\`
  };
}
`;

fs.writeFileSync(outputPath, fileContent, 'utf8');
console.log('Successfully written visualStoriesData.ts to edxjava!');
