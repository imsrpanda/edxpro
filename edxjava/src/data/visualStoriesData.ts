import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  "jit-bytecode-architecture": {
    "title": "The Bytecode Diplomat & The HotSpot Rocket Skates 🚀",
    "emoji": "⚙️",
    "tagline": "How bytecode travels anywhere, while HotSpot equips loops with native assembly rocket skates.",
    "storyScenario": "javac does not output CPU-specific machine code; it writes universal bytecode understood by every JVM on Earth. When your code boots up, the interpreter walks through it line by line. But when HotSpot notices a loop running 10,000 times, Tier 4 C2 server compiler analyzes hardware registers, inlines methods, and equips that loop with bare-metal C++ rocket skates.",
    "theProblemWithoutIt": {
      "codeSnippet": "// ❌ PURE INTERPRETATION OVERHEAD:\n// Every single iteration re-decodes bytecode instructions:\niload_1\niload_2\niadd\nistore_3 // 100x slower than native C++ execution!",
      "description": "Without JIT compilation, the CPU must interpret stack bytecode instructions sequentially on every loop iteration, wasting CPU cycles and memory bandwidth."
    },
    "theSolution": {
      "codeSnippet": "// ✅ HOTSPOT C2 TIERED COMPILATION:\n// Java detects hot paths and compiles directly to native x86/ARM assembly:\nadd eax, ebx\nmov [rbp-4], eax // Executed directly by CPU ALU at 4.5 GHz!",
      "description": "Tiered compilation profiles execution on the fly, performing on-stack replacement (OSR), dead code elimination, and aggressive inlining to match or exceed static C++ performance."
    },
    "visualSteps": [
      {
        "label": "Source (.java)",
        "sublabel": "javac compiles to stack bytecode (.class)",
        "accent": "emerald"
      },
      {
        "label": "Tier 0 Interpreter",
        "sublabel": "Instant zero-wait execution begins",
        "accent": "cyan"
      },
      {
        "label": "Tier 2-3 C1 Profiler",
        "sublabel": "Collects branch profiling and type feedback",
        "accent": "purple"
      },
      {
        "label": "Tier 4 C2 Compiler",
        "sublabel": "Emits optimized native CPU machine assembly",
        "accent": "emerald"
      }
    ],
    "realLifeExamples": [
      {
        "icon": "🏃‍♂️",
        "title": "Jogger to Jetpack",
        "desc": "Starting a run at normal jogging speed, then strapping on a jetpack when you hit the open highway."
      },
      {
        "icon": "📻",
        "title": "Universal Translator",
        "desc": "Speaking universal Esperanto abroad, while local diplomats translate instantly into local dialect."
      },
      {
        "icon": "🏎️",
        "title": "Formula 1 Telemetry",
        "desc": "Analyzing lap telemetry in real time to tune the turbocharger for the final lap."
      },
      {
        "icon": "⚡",
        "title": "Direct Pipeline",
        "desc": "Bypassing the middleman to talk directly to the CPU registers."
      }
    ],
    "teachingTakeaway": "Bytecode gives Java portability; HotSpot tiered compilation gives it bare-metal native execution speed. Always warm up your JVM before benchmarking."
  },
  "records-immutability": {
    "title": "The Heavy Armor Suit vs The Sealed Record Capsule 🛡️",
    "emoji": "📦",
    "tagline": "Why writing 100 lines of boilerplate getters and setters was madness, and how Records guarantee immutability.",
    "storyScenario": "Imagine wearing a 50kg steel suit of armor with 12 locks, 6 levers, and 8 keys just to carry two numbers across the street (legacy JavaBeans with getters, setters, hashCode, equals, and toString). A Java Record is a titanium sealed capsule: You declare the components on one line, and the compiler creates a lightweight, unmodifiable data carrier automatically.",
    "theProblemWithoutIt": {
      "codeSnippet": "// ❌ THE 80-LINE BOILERPLATE DISASTER:\npublic class LegacyUserDTO {\n    private String id;\n    private String email;\n    // 80 lines of getters, setters, equals, hashCode, toString!\n    // Public setters allow any thread to mutate data in transit!\n}",
      "description": "Mutable DTOs with public setters introduce subtle concurrency race conditions when multiple threads read and mutate fields simultaneously."
    },
    "theSolution": {
      "codeSnippet": "// ✅ SINGLE-LINE IMMUTABLE RECORD:\npublic record UserDTO(UUID id, String email) {\n    public UserDTO { // Compact constructor for validation\n        Objects.requireNonNull(email, \"Email is mandatory\");\n    }\n} // 100% thread-safe, compiler-generated equals(), hashCode(), and accessors!",
      "description": "Records are final, shallowly immutable transparent data carriers. The compiler automatically produces canonical constructor, component accessors (email(), not getEmail()), and cryptographic-grade equals/hashCode."
    },
    "visualSteps": [
      {
        "label": "Record Header",
        "sublabel": "public record Order(UUID id, BigDecimal total)",
        "accent": "emerald"
      },
      {
        "label": "Compact Constructor",
        "sublabel": "Validate business invariants defensively",
        "accent": "cyan"
      },
      {
        "label": "Immutable Fields",
        "sublabel": "All components implicitly private final",
        "accent": "purple"
      },
      {
        "label": "Zero Boilerplate",
        "sublabel": "Auto-generated equals(), hashCode(), toString()",
        "accent": "emerald"
      }
    ],
    "realLifeExamples": [
      {
        "icon": "📜",
        "title": "Notarized Contract",
        "desc": "A legal document sealed with wax that cannot be edited after signing."
      },
      {
        "icon": "💊",
        "title": "Sealed Medicine Capsule",
        "desc": "Pre-measured ingredients locked inside a tamper-evident shell."
      },
      {
        "icon": "🎫",
        "title": "Concert Ticket",
        "desc": "Non-transferable ticket with fixed seat and date details."
      },
      {
        "icon": "🧱",
        "title": "Precast Concrete Slab",
        "desc": "Poured at the factory with fixed dimensions ready to install."
      }
    ],
    "teachingTakeaway": "Use Records for all DTOs, domain events, and composite map keys. For deep immutability, wrap list components with List.copyOf() inside the compact constructor."
  },
  "sealed-classes-patterns": {
    "title": "The Exclusive Castle Gatekeeper & The Permitted Envelopes 🏰",
    "emoji": "🔐",
    "tagline": "Why open inheritance leads to production bugs, and how sealed types enforce exhaustive pattern switches.",
    "storyScenario": "You are hosting an ultra-secure summit in a castle. Instead of letting anyone in town claim to be an attendee (open inheritance), you post an explicit guest list on the door (permits). Because the guard knows every possible guest in advance, when checking badges in a switch expression, no uninvited intruders can slip through!",
    "theProblemWithoutIt": {
      "codeSnippet": "// ❌ DANGEROUS FALLTHROUGH IN OPEN HIERARCHIES:\npublic interface PaymentMethod {} // Anyone can implement this!\n// Later, a new CryptoPayment class is added in a separate jar...\nswitch (payment.getType()) {\n    case CREDIT_CARD: ...\n    case BANK_WIRE: ...\n    default: throw new RuntimeException(\"Unhandled payment type!\"); // BOOM in production!\n}",
      "description": "Open class hierarchies force switch statements to use fragile default: branches, which fail at runtime when new subclasses are added instead of alerting developers at compile time."
    },
    "theSolution": {
      "codeSnippet": "// ✅ COMPILER-ENFORCED EXHAUSTIVE SEALED SWITCH:\npublic sealed interface Payment permits CreditCard, BankWire, UPI {}\n\nreturn switch (payment) {\n    case CreditCard(var num, var exp) -> \"Charged card ending in \" + num;\n    case BankWire(var iban) -> \"Wire to \" + iban;\n    case UPI(var vpa) -> \"Instant settlement to \" + vpa;\n    // No default needed! Adding a new permitted class fails the build immediately!\n};",
      "description": "Sealed classes combined with pattern matching switches allow the compiler to prove that all variants are handled. Adding a new payment type breaks the build everywhere that handles payments."
    },
    "visualSteps": [
      {
        "label": "sealed interface",
        "sublabel": "Declares permits SubTypeA, SubTypeB",
        "accent": "emerald"
      },
      {
        "label": "Subclass Modifiers",
        "sublabel": "Must declare final, sealed, or non-sealed",
        "accent": "cyan"
      },
      {
        "label": "Pattern Switch",
        "sublabel": "Deconstructs record components directly in case",
        "accent": "purple"
      },
      {
        "label": "Zero Default Risk",
        "sublabel": "Compiler validates 100% exhaustive coverage",
        "accent": "emerald"
      }
    ],
    "realLifeExamples": [
      {
        "icon": "🚦",
        "title": "Traffic Signal",
        "desc": "Strictly Red, Yellow, or Green. A fourth color does not exist."
      },
      {
        "icon": "🪙",
        "title": "Currency Coins",
        "desc": "A vending machine only accepts standard permitted coin denominations."
      },
      {
        "icon": "🚪",
        "title": "Keycard Access",
        "desc": "Door only unlocks for explicitly permitted security badges."
      },
      {
        "icon": "🧪",
        "title": "Blood Types",
        "desc": "Strict closed biological classification (A, B, AB, O)."
      }
    ],
    "teachingTakeaway": "Model enterprise domain variants using sealed hierarchies. Omit default: in pattern switches so the compiler guarantees every business case is explicitly handled."
  },
  "text-blocks-collections": {
    "title": "The Escaped Quote Nightmare & The Unified Remote Control 🎮",
    "emoji": "📝",
    "tagline": "How text blocks rescued multi-line SQL/JSON, and how Sequenced Collections unified ordered containers.",
    "storyScenario": "Writing a multi-line SQL query in older Java was like assembling a letter using magazine cutouts and sticky tape: quote marks escaped with backslashes (\\\"), newlines appended with + \"\\n\", and trailing spaces disappearing into the void. Text blocks give you a clean slate, while Sequenced Collections give you getFirst(), getLast(), and reversed() across all ordered collections.",
    "theProblemWithoutIt": {
      "codeSnippet": "// ❌ THE BACKSLASH ESCAPING HORROR:\nString sql = \"SELECT u.id, u.username, o.total\\n\" +\n             \"FROM users u\\n\" +\n             \"JOIN orders o ON o.user_id = u.id\\n\" +\n             \"WHERE o.status = \\\"PAID\\\"\\n\" +\n             \"ORDER BY o.created_at DESC;\"; // Horrible to read and maintain!",
      "description": "String concatenation with escaped quotes and manual newlines is error-prone, hard to review, and susceptible to syntax mistakes."
    },
    "theSolution": {
      "codeSnippet": "// ✅ PRISTINE TRIPLE-QUOTED TEXT BLOCK:\nString sql = \"\"\"\n    SELECT u.id, u.username, o.total\n    FROM users u\n    JOIN orders o ON o.user_id = u.id\n    WHERE o.status = 'PAID'\n    ORDER BY o.created_at DESC;\n    \"\"\";\n// Sequenced Collection traversal:\nSequencedCollection<String> list = new LinkedHashSet<>();\nlist.reversed(); // O(1) reverse view without copying!",
      "description": "Text blocks automatically strip incidental indentation while preserving multi-line code formatting. Sequenced Collections provide unified first/last and reverse operations across lists, queues, and sorted sets."
    },
    "visualSteps": [
      {
        "label": "Triple Quotes \"\"\"",
        "sublabel": "Opens multi-line block without string concatenation",
        "accent": "emerald"
      },
      {
        "label": "Incidental Strip",
        "sublabel": "Compiler auto-removes shared leading indentation",
        "accent": "cyan"
      },
      {
        "label": "Escape Controls",
        "sublabel": "\\s preserves trailing space; \\ continues line",
        "accent": "purple"
      },
      {
        "label": "Sequenced Views",
        "sublabel": "getFirst(), getLast(), and reversed() in O(1)",
        "accent": "emerald"
      }
    ],
    "realLifeExamples": [
      {
        "icon": "📄",
        "title": "Clean Letterhead",
        "desc": "Typing an entire letter on clean paper instead of gluing sentences together."
      },
      {
        "icon": "⏮️",
        "title": "Universal Remote",
        "desc": "One remote with Next and Previous buttons that works on all media players."
      },
      {
        "icon": "📚",
        "title": "Book Page Numbers",
        "desc": "Jumping instantly to the front cover or back index without re-reading."
      },
      {
        "icon": "🪟",
        "title": "Framed Window",
        "desc": "Viewing the scenery without artificial bars blocking your vision."
      }
    ],
    "teachingTakeaway": "Always use text blocks for SQL, JSON, and HTML templates. Use sequenced.reversed() for zero-allocation reverse iteration."
  },
  "polymorphism-vtable-dispatch": {
    "title": "The Chameleon Actor & The Hidden Speed Dial Directory 🎭",
    "emoji": "🎪",
    "tagline": "How HotSpot executes overridden methods using vtables and monomorphic inline caching.",
    "storyScenario": "Imagine you hire a versatile chameleon actor. When the director yells \"Perform!\", the actor checks their speed-dial directory (vtable) to see which character script to execute. If the director always calls the same actor (monomorphic), the stage manager skips looking up the directory entirely and plays the recording directly (inlining)!",
    "theProblemWithoutIt": {
      "codeSnippet": "// ❌ THE MEGAMORPHIC DISPATCH TRAP:\n// If 4+ different classes implement Formatter at the same call site:\nformatter.format(text);\n// JIT compiler inline cache is blown!\n// Every invocation requires an indirect memory dereference through vtable/itable!",
      "description": "When a single call site encounters 3 or more distinct runtime receiver classes, HotSpot cannot inline the call and must perform indirect memory jumps on every single invocation."
    },
    "theSolution": {
      "codeSnippet": "// ✅ MONOMORPHIC INLINE CACHING:\n// When a call site always encounters the same concrete class:\nFormatter f = new FastJsonFormatter();\nf.format(text);\n// JIT replaces the virtual call with direct inlined native machine instructions!",
      "description": "Monomorphic Inline Caching (MIC) verifies the receiver class with a single pointer comparison; if matching, it branches directly to inlined code with zero vtable lookup overhead."
    },
    "visualSteps": [
      {
        "label": "invokevirtual",
        "sublabel": "Bytecode indexes method offset in vtable",
        "accent": "emerald"
      },
      {
        "label": "Profile Observation",
        "sublabel": "Tier 2-3 monitors receiver class types",
        "accent": "cyan"
      },
      {
        "label": "Monomorphic Cache",
        "sublabel": "Single target confirmed -> Method inlined directly",
        "accent": "purple"
      },
      {
        "label": "Megamorphic Fallback",
        "sublabel": "3+ targets seen -> Indirect table lookup jump",
        "accent": "amber"
      }
    ],
    "realLifeExamples": [
      {
        "icon": "⚡",
        "title": "Speed Dial",
        "desc": "Calling your best friend on 1 button instead of searching contacts."
      },
      {
        "icon": "🎯",
        "title": "Muscle Memory",
        "desc": "Pianist playing familiar chords without looking at the sheet music."
      },
      {
        "icon": "🚪",
        "title": "Dedicated Doorway",
        "desc": "Express highway toll gate with RFID tag instead of stopping to pay cash."
      },
      {
        "icon": "📋",
        "title": "Reception Directory",
        "desc": "Checking the room number only when visiting an unfamiliar doctor."
      }
    ],
    "teachingTakeaway": "Keep performance-critical call sites monomorphic or bimorphic to enable C2 aggressive inlining. Mark non-overridden methods final."
  },
  "generics-pecs-erasure": {
    "title": "The Vanishing Boarding Pass & The Airport Warehouse 🛫",
    "emoji": "🎫",
    "tagline": "Why type arguments disappear at runtime, and how Producer Extends Consumer Super prevents compiler errors.",
    "storyScenario": "You show up to the airport with a first-class boarding pass stamped \"Passenger<GoldMember>\". The airline agent checks it rigorously at the gate (compile time). But once you step on the plane (JVM runtime), the pass is shredded (type erasure) and everyone sits in identical seats (Object). The PECS rule ensures you never accidentally put luggage into a passenger seat!",
    "theProblemWithoutIt": {
      "codeSnippet": "// ❌ THE INVARIANT COLLECTION COMPILER REJECTION:\nList<Integer> integers = List.of(1, 2, 3);\nList<Number> numbers = integers; // COMPILE ERROR!\n// Even though Integer extends Number, List<Integer> does NOT extend List<Number>!\n// Without PECS, generic APIs become rigid and unusable.",
      "description": "Generic types in Java are invariant by default: List<Integer> is not a subtype of List<Number>, preventing safe reuse of polymorphic collections without bounded wildcards."
    },
    "theSolution": {
      "codeSnippet": "// ✅ COVARIANCE & CONTRAVARIANCE WITH PECS:\n// Producer Extends: read from src (List<? extends T>)\n// Consumer Super: write into dst (List<? super T>)\npublic static <T> void copy(List<? extends T> src, List<? super T> dst) {\n    for (T item : src) {\n        dst.add(item); // Safe: dst accepts T or any supertype of T!\n    }\n}",
      "description": "The PECS rule (Producer Extends, Consumer Super) unlocks covariance and contravariance: use ? extends T when reading data, and ? super T when writing data."
    },
    "visualSteps": [
      {
        "label": "Compile Check",
        "sublabel": "javac verifies type constraints and wildcards",
        "accent": "emerald"
      },
      {
        "label": "Type Erasure",
        "sublabel": "Generic parameters erased to Object or upper bound",
        "accent": "cyan"
      },
      {
        "label": "Bridge Methods",
        "sublabel": "Compiler synthesizes bridge methods for polymorphism",
        "accent": "purple"
      },
      {
        "label": "PECS Safety",
        "sublabel": "Zero ClassCastExceptions at runtime guaranteed",
        "accent": "emerald"
      }
    ],
    "realLifeExamples": [
      {
        "icon": "📦",
        "title": "Shipping Warehouse",
        "desc": "Unloading boxes (Producers) vs filling shipping containers (Consumers)."
      },
      {
        "icon": "🥤",
        "title": "Vending Machine",
        "desc": "Vending machine outputs beverages (Extends); coin slot takes cash (Super)."
      },
      {
        "icon": "🔌",
        "title": "Universal Socket Adapter",
        "desc": "Adapting different regional plugs to standard voltage safely."
      },
      {
        "icon": "🏷️",
        "title": "Inspection Tag",
        "desc": "Inspector verifies goods at the factory, then removes the tag for shipping."
      }
    ],
    "teachingTakeaway": "Follow PECS strictly: Producer Extends, Consumer Super. Never use raw types, and remember that generic types do not exist at runtime."
  },
  "lambdas-invokedynamic": {
    "title": "The Temporary Visitor Stamp vs The Laminating Machine 🪪",
    "emoji": "⚡",
    "tagline": "How invokedynamic generates lightweight functional call sites at runtime with zero class bloat.",
    "storyScenario": "In legacy Java, creating an event listener was like running to the laminating machine to print, stamp, and laminate a full plastic ID card for every single click (anonymous inner classes like Button$1.class). Modern invokedynamic stamps an instant temporary ink mark on your hand (LambdaMetafactory) with zero paperwork and zero disk files!",
    "theProblemWithoutIt": {
      "codeSnippet": "// ❌ THE ANONYMOUS INNER CLASS BLOAT:\nbutton.addActionListener(new ActionListener() {\n    @Override\n    public void actionPerformed(ActionEvent e) {\n        System.out.println(\"Clicked!\");\n    }\n}); // Generates Button$1.class on disk, bloating Metaspace memory!",
      "description": "Anonymous inner classes generated thousands of separate .class files, polluted classloader hierarchies, and required allocating a fresh heap instance on every invocation."
    },
    "theSolution": {
      "codeSnippet": "// ✅ LIGHTWEIGHT INVOKEDYNAMIC LAMBDA:\nbutton.addActionListener(e -> System.out.println(\"Clicked!\"));\n// Compiles to a single invokedynamic instruction!\n// The method body is stored as a private static method in the same class.\n// Non-capturing lambdas are cached as singletons with zero allocation!",
      "description": "Lambdas use invokedynamic to link functional interfaces dynamically via LambdaMetafactory. The JVM can inline the lambda completely into the caller method."
    },
    "visualSteps": [
      {
        "label": "Lambda Syntax",
        "sublabel": "params -> expression in source code",
        "accent": "emerald"
      },
      {
        "label": "Private Method",
        "sublabel": "javac emits lambda$0() inside enclosing class",
        "accent": "cyan"
      },
      {
        "label": "invokedynamic",
        "sublabel": "Points to LambdaMetafactory bootstrap method",
        "accent": "purple"
      },
      {
        "label": "Singleton Cache",
        "sublabel": "Reuses instance across all invocations if non-capturing",
        "accent": "emerald"
      }
    ],
    "realLifeExamples": [
      {
        "icon": "🎟️",
        "title": "Hand Stamp",
        "desc": "Stamping a visitor hand at the club door instead of re-registering them."
      },
      {
        "icon": "⚡",
        "title": "Direct Shortcut",
        "desc": "Walking through a secret connecting door instead of exiting and re-entering."
      },
      {
        "icon": "📦",
        "title": "Flat Pack Assembly",
        "desc": "Assembling parts on demand rather than shipping pre-built bulky furniture."
      },
      {
        "icon": "🎯",
        "title": "Laser Pointer",
        "desc": "Pointing directly at the target without physical connection."
      }
    ],
    "teachingTakeaway": "Prefer method references (Class::method) for readability. Avoid capturing mutable external variables in lambdas to keep execution allocation-free."
  },
  "streams-collectors-parallel": {
    "title": "The Smart Conveyor Belt & The ForkJoin Harvester 🏭",
    "emoji": "🌊",
    "tagline": "Why streams are lazy pipelines, and how parallelStream() can starve your entire JVM.",
    "storyScenario": "A stream pipeline is an industrial conveyor belt equipped with optical sensors. Even if you define 10 filters and maps, the belt does not budge an inch until the box at the end (terminal operation) demands an item! But beware: if you activate parallel mode and perform slow database queries, you block the shared factory ForkJoinPool, halting everyone else!",
    "theProblemWithoutIt": {
      "codeSnippet": "// ❌ THE COMMON FORKJOINPOOL STARVATION TRAP:\norders.parallelStream()\n      .map(this::blockingHttpCall) // BLOCKS shared worker thread!\n      .collect(Collectors.toList());\n// ForkJoinPool.commonPool() is now frozen!\n// All other background parallel streams across the entire JVM freeze!",
      "description": "parallelStream() defaults to ForkJoinPool.commonPool(). Blocking calls inside it exhaust all worker threads, paralyzing unrelated services in the same JVM."
    },
    "theSolution": {
      "codeSnippet": "// ✅ EFFICIENT SINGLE-PASS STREAM WITH TEEING:\nOrderSummary summary = orders.stream().collect(\n    Collectors.teeing(\n        Collectors.counting(),\n        Collectors.reducing(BigDecimal.ZERO, Order::total, BigDecimal::add),\n        OrderSummary::new\n    )\n); // Computes count and gross total in a single sequential pass!",
      "description": "Stream pipelines execute lazily and pull data only as needed. Using Collectors.teeing() calculates multiple statistics in a single pass without re-iterating."
    },
    "visualSteps": [
      {
        "label": "Stream Origin",
        "sublabel": "Spliterator prepares lazy element traversal",
        "accent": "emerald"
      },
      {
        "label": "Intermediate Stages",
        "sublabel": "filter/map assemble a pipeline of Sink objects",
        "accent": "cyan"
      },
      {
        "label": "Terminal Trigger",
        "sublabel": "collect() pulls elements through the pipeline",
        "accent": "purple"
      },
      {
        "label": "Downstream Merger",
        "sublabel": "Teeing/Grouping combines results into output data",
        "accent": "emerald"
      }
    ],
    "realLifeExamples": [
      {
        "icon": "🍣",
        "title": "Conveyor Belt Sushi",
        "desc": "Chefs only prepare plates as customers pick them off the rotating belt."
      },
      {
        "icon": "🌾",
        "title": "Combine Harvester",
        "desc": "Harvesting, threshing, and cleaning grain in a single continuous pass."
      },
      {
        "icon": "🚿",
        "title": "Water Filter Stack",
        "desc": "Water flows through sand, charcoal, and membrane only when the tap opens."
      },
      {
        "icon": "🚦",
        "title": "Traffic Metering",
        "desc": "Regulating vehicle entry onto the highway based on downstream capacity."
      }
    ],
    "teachingTakeaway": "Never execute blocking I/O inside parallelStream(). Use Collectors.groupingBy and Collectors.teeing for multi-dimensional aggregations."
  },
  "virtual-threads-loom": {
    "title": "The Million Passenger Train & The 16 Locomotives 🚂",
    "emoji": "🧵",
    "tagline": "How Project Loom runs 1,000,000 threads by unmounting from OS carrier threads during blocking I/O.",
    "storyScenario": "Traditional platform threads were like reserving an entire 10-car passenger train for a single commuter: when they went to sleep at a hotel (blocked on I/O), the entire locomotive sat idle on the track! Virtual Threads are regular commuters: they ride in standard seats, and when they sleep, the locomotive instantly carries other passengers without wasting a drop of fuel!",
    "theProblemWithoutIt": {
      "codeSnippet": "// ❌ PLATFORM THREAD EXHAUSTION:\n// Each OS thread consumes 1MB of stack memory (-Xss1M):\nfor (int i = 0; i < 10_000; i++) {\n    new Thread(() -> handleHttp()).start();\n} // CRASH! java.lang.OutOfMemoryError: unable to create native thread!",
      "description": "Operating system platform threads are heavy kernel resources. Creating thousands of them exhausts OS thread limits, context-switching CPU, and native memory."
    },
    "theSolution": {
      "codeSnippet": "// ✅ 1,000,000 VIRTUAL THREADS IN JAVA 21:\ntry (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n    for (int i = 0; i < 1_000_000; i++) {\n        executor.submit(() -> {\n            Thread.sleep(100); // Unmounts from carrier thread cleanly!\n            return executeTask();\n        });\n    }\n} // Zero native thread exhaustion! Handled by just 8-16 carrier threads!",
      "description": "Virtual threads store execution continuations on the JVM heap. When blocking on I/O or sleep, the JVM unmounts the virtual thread from its carrier thread, allowing millions of concurrent tasks."
    },
    "visualSteps": [
      {
        "label": "Virtual Thread Spawn",
        "sublabel": "Executors.newVirtualThreadPerTaskExecutor()",
        "accent": "emerald"
      },
      {
        "label": "Carrier Thread Mount",
        "sublabel": "Mounted onto internal ForkJoinPool carrier thread",
        "accent": "cyan"
      },
      {
        "label": "Blocking I/O Unmount",
        "sublabel": "Continuations saved to heap; carrier freed instantly",
        "accent": "purple"
      },
      {
        "label": "I/O Completion Remount",
        "sublabel": "Resumes on any available carrier thread",
        "accent": "emerald"
      }
    ],
    "realLifeExamples": [
      {
        "icon": "✈️",
        "title": "Commercial Airline",
        "desc": "Hundreds of passengers sharing seats across connecting flights."
      },
      {
        "icon": "📞",
        "title": "Call Center Operator",
        "desc": "Operator puts a customer on hold and helps another customer immediately."
      },
      {
        "icon": "☕",
        "title": "Barista Espresso Machine",
        "desc": "Steaming milk while waiting for the espresso shot to pull."
      },
      {
        "icon": "🏢",
        "title": "Co-Working Desk",
        "desc": "Different workers using the same desk throughout the day as shifts rotate."
      }
    ],
    "teachingTakeaway": "Never pool virtual threads; spawn them fresh per task. Replace synchronized blocks with ReentrantLock to avoid thread pinning."
  },
  "graalvm-native-image-aot": {
    "title": "The Instant Freeze-Dried Meal vs The 30-Minute Oven Setup ⚡",
    "emoji": "🧊",
    "tagline": "How GraalVM Native Image boots in 15ms with a 30MB footprint for Kubernetes autoscaling.",
    "storyScenario": "A standard JVM is like a master chef setting up a mobile kitchen: packing raw ingredients, assembling stoves, and spending 30 minutes testing the oven temperature (JIT warmup) before serving the first customer. GraalVM Native Image is a pre-baked, freeze-dried meal: you open the pouch and eat in 15 milliseconds flat!",
    "theProblemWithoutIt": {
      "codeSnippet": "// ❌ THE 35-SECOND KUBERNETES COLD-START:\n// Deploying a standard JVM JAR on Kubernetes:\n// 1. Pod launches\n// 2. JVM loads 6,000 classes\n// 3. JIT compiles bytecode\n// Time to ready: 32 seconds | Memory: 450MB RSS\n// By the time the pod is ready, traffic spike already crashed the site!",
      "description": "Standard JVM startup times and heavy memory footprints cause major latency lags during Kubernetes horizontal pod autoscaling (HPA) and serverless cold starts."
    },
    "theSolution": {
      "codeSnippet": "// ✅ SUB-20MS GRAALVM NATIVE BINARY:\n// ./mvnw -Pnative native:compile\n// Standalone ELF native binary with embedded SubstrateVM:\n// Time to ready: 0.015 seconds (15ms!) | Memory: 35MB RSS\n// Scales from 1 to 500 pods in less than 2 seconds!",
      "description": "GraalVM Native Image performs ahead-of-time compilation using the Closed-World assumption, stripping unused code and embedding SubstrateVM for instant startup and tiny memory footprints."
    },
    "visualSteps": [
      {
        "label": "Closed-World Analysis",
        "sublabel": "Analyzes all reachable bytecode at build time",
        "accent": "emerald"
      },
      {
        "label": "AOT Machine Compilation",
        "sublabel": "Compiles directly to native Linux/macOS binary",
        "accent": "cyan"
      },
      {
        "label": "SubstrateVM Embedding",
        "sublabel": "Bundles minimal runtime and garbage collector",
        "accent": "purple"
      },
      {
        "label": "15ms Production Boot",
        "sublabel": "Instant readiness for serverless and Kubernetes HPA",
        "accent": "emerald"
      }
    ],
    "realLifeExamples": [
      {
        "icon": "🚀",
        "title": "Formula 1 Launch Control",
        "desc": "Instant 0-100 acceleration with zero warmup delay."
      },
      {
        "icon": "🥫",
        "title": "Canned Provisions",
        "desc": "Ready-to-eat rations requiring zero cooking or preparation."
      },
      {
        "icon": "📸",
        "title": "Instant Polaroids",
        "desc": "Photo develops immediately without waiting for a darkroom."
      },
      {
        "icon": "🏎️",
        "title": "Sprint Runner in Blocks",
        "desc": "Poised on the starting blocks, exploding forward on the gun sound."
      }
    ],
    "teachingTakeaway": "Use GraalVM Native Image for serverless functions and Kubernetes microservices where instant scaling and low memory footprint dominate."
  },
  "java-fundamentals-syntax": {
  "title": "The Golden Key & The Stack vs Heap Kingdom 🏰",
  "emoji": "🔑",
  "tagline": "Stack values are gold coins in your pocket; Heap objects are castles across the river.",
  "storyScenario": "When a Java method fires up, the CPU allocates a lightning-fast stack frame. Primitive numbers (int, boolean, double) live right in your pocket—zero garbage collection needed! But objects (like String or Order) are grand mansions built on the Heap. Your stack holds only the golden address key pointing across the river. And with JDK 21-25 Compact Source Files, you can walk straight into the kingdom with just 'void main()'!",
  "theProblemWithoutIt": {
    "codeSnippet": "// ❌ THE 10-LINE HELLO WORLD CEREMONY:\npublic class HelloWorldApp {\n    public static void main(String[] args) {\n        System.out.println(\"Hello World\");\n    }\n} // Intimidating for beginners, awkward for fast CLI scripts!",
    "description": "Traditional Java forced beginners to master classes, static methods, and array arguments before writing their first line of code."
  },
  "theSolution": {
    "codeSnippet": "// ✅ JDK 21-25 INSTANCE MAIN & COMPACT SOURCE:\nvoid main() {\n    int score = 100; // Stack primitive (instant!)\n    var greeting = \"Namaste Bengaluru!\"; // Heap object\n    println(greeting + \" Score: \" + score);\n} // Zero ceremony, instant execution via 'java App.java'!",
    "description": "Modern Java provides smooth on-ramps: Instance main methods, unnamed classes, and enhanced switch expressions that eliminate verbosity while preserving type safety."
  },
  "visualSteps": [
    {
      "label": "Stack Frame",
      "sublabel": "Primitives stored directly in CPU registers/stack",
      "accent": "emerald"
    },
    {
      "label": "Heap Memory",
      "sublabel": "Objects allocated dynamically and GC-tracked",
      "accent": "cyan"
    },
    {
      "label": "Compact Main",
      "sublabel": "void main() executes without class ceremony",
      "accent": "purple"
    },
    {
      "label": "Type Safety",
      "sublabel": "Strict static typing with zero runtime guessing",
      "accent": "emerald"
    }
  ],
  "realLifeExamples": [
    {
      "icon": "🪙",
      "title": "Pocket Coins vs Real Estate",
      "desc": "Primitives are coins in your wallet; Objects are physical buildings."
    },
    {
      "icon": "🏎️",
      "title": "Single-Seat Go-Kart",
      "desc": "Compact source files start driving without requiring a 18-wheeler truck."
    },
    {
      "icon": "🧭",
      "title": "Safe Compass",
      "desc": "Switch expressions point exactly to one case with zero fall-through accidents."
    },
    {
      "icon": "🛡️",
      "title": "Armor Plating",
      "desc": "Type-checking catches errors at compile-time before production."
    }
  ],
  "teachingTakeaway": "Stack memory is fast and ephemeral; Heap memory is garbage-collected. Modern Java gives you the power of C++ performance with beginner-friendly concise syntax."
},
  "exceptions-optional-architecture": {
  "title": "The Fire Alarm Drill & The Schrodinger Gift Box 🎁",
  "emoji": "🚨",
  "tagline": "Checked exceptions enforce safety evacuation plans, while Optional<T> safely inspects empty gift boxes.",
  "storyScenario": "Imagine a restaurant where waiters ignore dropped plates until the entire dining room catches fire. That is raw, unhandled null pointers! Checked exceptions are mandatory fire drills enforced by the compiler. try-with-resources is an automatic fire suppression sprinkler that turns off gas valves (closes connections) even if the roof caves in. And Optional<T> is a sealed gift box that prevents you from unwrapping a void.",
  "theProblemWithoutIt": {
    "codeSnippet": "// ❌ THE MANUAL FINALLY & SILENT NPE DISASTER:\nConnection conn = null;\ntry {\n    conn = pool.getConnection();\n    conn.query();\n} finally {\n    conn.close(); // If close() throws, the real error is lost forever!\n    // If user is null -> NullPointerException crashes the server!\n}",
    "description": "Manual resource closing in finally blocks often throws secondary exceptions that swallow root causes, while raw null checks lead to production-stopping NullPointerExceptions."
  },
  "theSolution": {
    "codeSnippet": "// ✅ TRY-WITH-RESOURCES & IDIOMATIC OPTIONAL:\ntry (var conn = pool.getConnection()) {\n    conn.query(); // Auto-closed safely even on failure!\n}\n\nOptional<User> user = repository.findById(id);\nString email = user.map(User::email).orElse(\"guest@edxpro.in\");",
    "description": "try-with-resources guarantees close() is executed via AutoCloseable, attaching any closing errors as suppressed exceptions. Optional<T> transforms missing values cleanly via functional map/orElse."
  },
  "visualSteps": [
    {
      "label": "Throwable Root",
      "sublabel": "Error (Fatal JVM) vs Exception (Recoverable)",
      "accent": "purple"
    },
    {
      "label": "Try-With-Resources",
      "sublabel": "AutoCloseable executes in reverse order",
      "accent": "emerald"
    },
    {
      "label": "Suppressed Errors",
      "sublabel": "Preserves primary exception without swallowing",
      "accent": "cyan"
    },
    {
      "label": "Optional<T>",
      "sublabel": "Explicit contract for values that may be absent",
      "accent": "emerald"
    }
  ],
  "realLifeExamples": [
    {
      "icon": "🧯",
      "title": "Automatic Sprinkler",
      "desc": "Turns off the stove and shuts the doors automatically when alarms sound."
    },
    {
      "icon": "📦",
      "title": "Amazon Mystery Box",
      "desc": "Opening the parcel carefully to verify contents before using."
    },
    {
      "icon": "⛓️",
      "title": "Traceable Chain",
      "desc": "Exception chaining links every failure back to the root cause."
    },
    {
      "icon": "🎫",
      "title": "Boarding Pass",
      "desc": "Checking whether a seat assignment exists before walking down the jetbridge."
    }
  ],
  "teachingTakeaway": "Always use try-with-resources for I/O and database resources. Return Optional<T> from lookup methods to banish NullPointerExceptions forever."
},
  "collections-hashmap-internals": {
  "title": "The 16 Mail Bins & The Magic Treeification Switch 🌲",
  "emoji": "🗂️",
  "tagline": "How 16 buckets distribute billions of keys, and turn into Red-Black trees at threshold 8.",
  "storyScenario": "A mail carrier sorting letters has 16 bins. When a letter arrives, the hash code runs through an XOR bit-mixer to choose a bin in O(1) time. But what if a villain sends 100 letters with the exact same hash code? If they piled into a slow linked list, lookups would crawl. At threshold 8, Java pulls an emergency lever: The bucket instantly morphs into a balanced Red-Black Tree, guaranteeing lightning-fast O(log N) lookups!",
  "theProblemWithoutIt": {
    "codeSnippet": "// ❌ THE BROKEN EQUALS/HASHCODE CONTRACT:\nclass SessionKey {\n    String id;\n    // Forgot to override hashCode()!\n}\nmap.put(new SessionKey(\"abc\"), data);\nmap.get(new SessionKey(\"abc\")); // Returns null! Key is lost in memory leak!",
    "description": "Failing to override hashCode alongside equals causes HashMap to search the wrong bucket, silently losing data and leaking memory."
  },
  "theSolution": {
    "codeSnippet": "// ✅ COMPACT RECORD & PROPER BUCKET SIZING:\nrecord SessionKey(String tenant, String id) {} // Auto equals/hashCode!\n\n// Pre-sized map: 100 items / 0.75 load factor -> capacity 256\nMap<SessionKey, Data> cache = new HashMap<>(256);\ncache.put(new SessionKey(\"T1\", \"abc\"), data); // 100% reliable O(1) retrieval!",
    "description": "Records guarantee mathematical equals/hashCode alignment. Java 8+ treeification protects against hash flooding attacks by replacing long collision chains with Red-Black trees."
  },
  "visualSteps": [
    {
      "label": "Hash XOR Mixing",
      "sublabel": "(h = key.hashCode()) ^ (h >>> 16) distributes bits",
      "accent": "emerald"
    },
    {
      "label": "Bucket Index",
      "sublabel": "index = (capacity - 1) & mixedHash",
      "accent": "cyan"
    },
    {
      "label": "Collision Chain",
      "sublabel": "Chained as singly-linked list for 1 to 7 nodes",
      "accent": "purple"
    },
    {
      "label": "Red-Black Tree",
      "sublabel": "Treeifies at 8 items -> O(log N) guaranteed",
      "accent": "emerald"
    }
  ],
  "realLifeExamples": [
    {
      "icon": "📮",
      "title": "Sorting Office Bins",
      "desc": "16 postal bins that sort letters by postal code in constant time."
    },
    {
      "icon": "🌳",
      "title": "Self-Balancing Tree",
      "desc": "A bookshelf that automatically rearranges itself so no book is hidden deep."
    },
    {
      "icon": "🔑",
      "title": "Matching Key Pair",
      "desc": "equals() and hashCode() must match like a lock and key."
    },
    {
      "icon": "🏎️",
      "title": "Cache Line Locality",
      "desc": "ArrayList speeds ahead of LinkedList because memory sits together."
    }
  ],
  "teachingTakeaway": "Override equals() and hashCode() together without exception. Always favor ArrayList over LinkedList for modern CPU cache performance."
},
  "spring-web-validation-problem-detail": {
  "title": "The Bouncer At The API Club & The RFC 9457 Ticket 🎟️",
  "emoji": "🛡️",
  "tagline": "Intercept invalid requests before they reach the kitchen, and return standardized RFC 9457 error tickets.",
  "storyScenario": "An API without validation is like a bank vault with no security guard: Anyone can deposit negative money and crash your accounting ledger! Jakarta Validation acts as the vigilant bouncer checking every field (@NotNull, @Positive) at the controller door. And if a request is rejected, Spring Boot 3 hands the client an international standard RFC 9457 ProblemDetail ticket explaining exactly what failed.",
  "theProblemWithoutIt": {
    "codeSnippet": "// ❌ UNVALIDATED REST CONTROLLER:\n@PostMapping(\"/orders\")\npublic void order(@RequestBody Order order) {\n    // If order.amount is -500.00, database saves negative inventory!\n    // Uncaught exception leaks full raw SQL stack trace to hackers!\n}",
    "description": "Missing input validation allows malicious or corrupted payloads to corrupt business data, while unhandled exceptions leak sensitive server internals."
  },
  "theSolution": {
    "codeSnippet": "// ✅ JAKARTA VALIDATION + RFC 9457 PROBLEMDETAIL:\n@PostMapping(\"/orders\")\npublic ResponseEntity<Order> create(@Valid @RequestBody OrderDTO dto) {\n    return ResponseEntity.created(uri).body(service.process(dto));\n}\n\n// Spring Boot 3 automatically returns RFC 9457 standard JSON on failure:\n// { \"type\": \".../invalid-parameter\", \"title\": \"Bad Request\", \"status\": 400 }",
    "description": "Validation runs before business logic executes. @ControllerAdvice intercepts errors globally, formatting all responses into RFC 9457 ProblemDetail specifications."
  },
  "visualSteps": [
    {
      "label": "@RestController",
      "sublabel": "Serializes HTTP requests and responses via Jackson",
      "accent": "emerald"
    },
    {
      "label": "Jakarta @Valid",
      "sublabel": "Enforces @NotNull, @Size, @Positive rules",
      "accent": "cyan"
    },
    {
      "label": "@ControllerAdvice",
      "sublabel": "Centralized global exception interception",
      "accent": "purple"
    },
    {
      "label": "ProblemDetail",
      "sublabel": "RFC 9457 standardized machine-readable error payload",
      "accent": "emerald"
    }
  ],
  "realLifeExamples": [
    {
      "icon": "🛂",
      "title": "Passport Border Control",
      "desc": "Verifying travel documents and luggage size before boarding."
    },
    {
      "icon": "🎫",
      "title": "Standard Traffic Citation",
      "desc": "A standardized ticket specifying date, speed limit, and infraction."
    },
    {
      "icon": "🔌",
      "title": "Fluent RestClient",
      "desc": "Plugging directly into third-party APIs with fluent builder ergonomics."
    },
    {
      "icon": "🧱",
      "title": "Blast Shield",
      "desc": "Stopping corrupt input before it contaminates the database layer."
    }
  ],
  "teachingTakeaway": "Always validate at the controller perimeter with Jakarta annotations. Standardize all API error responses with RFC 9457 ProblemDetail."
},
  "testing-junit5-mockito-testcontainers": {
  "title": "The Flight Simulator & The Real Docker Aircraft ✈️",
  "emoji": "🧪",
  "tagline": "Test fast with Mockito in the simulator, then fly against real PostgreSQL containers with Testcontainers.",
  "storyScenario": "Testing against in-memory H2 databases is like playing a flight simulator on a smartphone: It feels fun, but the moment you take a real Boeing 787 into a thunderstorm (PostgreSQL JSONB indexes, complex locking, Kafka consumer rebalances), the plane behaves completely differently! Unit tests with Mockito mock the world for blazing speed. Testcontainers spins up real production Docker containers in seconds for zero-flakiness confidence.",
  "theProblemWithoutIt": {
    "codeSnippet": "// ❌ THE IN-MEMORY H2 DATABASE ILLUSION:\n// Tested against in-memory H2 in CI: ALL GREEN!\n// Deployed to production on PostgreSQL: CRASH!\n// Reason: H2 doesn't support Postgres jsonb_path_query or window locks!",
    "description": "Dialect mismatches between fake in-memory test databases and real production engines cause catastrophic release regressions."
  },
  "theSolution": {
    "codeSnippet": "// ✅ ZERO-MOCK TESTCONTAINERS WITH SPRING BOOT 3.1:\n@Testcontainers\n@SpringBootTest\nclass ProductionOrderIntegrationTest {\n    @Container\n    @ServiceConnection // Auto-configures PostgreSQL connection!\n    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>(\"postgres:16-alpine\");\n\n    @Test\n    void verifiesRealPostgresJsonbQueries() { ... }\n}",
    "description": "Testcontainers runs disposable Docker containers directly in tests. @ServiceConnection binds JDBC and Kafka connection settings automatically with zero YAML boilerplate."
  },
  "visualSteps": [
    {
      "label": "JUnit 5 Jupiter",
      "sublabel": "Modern testing lifecycle and parameterized tests",
      "accent": "emerald"
    },
    {
      "label": "Mockito Proxies",
      "sublabel": "Bytecode mocks for external service boundaries",
      "accent": "cyan"
    },
    {
      "label": "Spring Test Slices",
      "sublabel": "@WebMvcTest and @DataJpaTest for fast unit tests",
      "accent": "purple"
    },
    {
      "label": "Testcontainers",
      "sublabel": "Spins up real PostgreSQL and Kafka Docker containers",
      "accent": "emerald"
    }
  ],
  "realLifeExamples": [
    {
      "icon": "🎮",
      "title": "Simulator to Real Plane",
      "desc": "Practicing on simulators, then testing the real jet engine."
    },
    {
      "icon": "🐳",
      "title": "Disposable Container",
      "desc": "A clean, isolated test environment created and destroyed in seconds."
    },
    {
      "icon": "🎯",
      "title": "Parameterized Suite",
      "desc": "Testing 50 boundary conditions in one single concise method."
    },
    {
      "icon": "🔒",
      "title": "Production Guarantee",
      "desc": "Confidence that code working in CI works identically in production."
    }
  ],
  "teachingTakeaway": "Use Mockito for isolated unit tests; use Testcontainers for integration tests against real databases and message brokers to eliminate environment drift."
},
};

export function getStoryForTopic(topicId: string, topicTitle: string, topicSummary: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }

  // Dynamic high-concept fallback generator
  return {
    title: `The ${topicTitle} Chronicles ☕`,
    emoji: '☕',
    tagline: `Mastering ${topicTitle} for resilient, production-grade enterprise Java systems.`,
    storyScenario: `Imagine entering an enterprise high-volume system where every millisecond and byte matters. ${topicSummary} This story demonstrates how real-world Java engineers transform brittle implementations into resilient, high-throughput architectures.`,
    theProblemWithoutIt: {
      codeSnippet: `// ❌ UNOPTIMIZED FRAGILE IMPLEMENTATION:
// Demonstrating common developer traps and performance bottlenecks
public class FragileImplementation {
    // Unbounded collections, unmanaged threads, or missing transaction barriers
}`,
      description: `Without following production Java best practices for ${topicTitle}, systems face concurrency hazards, GC thrashing, and memory leaks under heavy enterprise load.`
    },
    theSolution: {
      codeSnippet: `// ✅ PRODUCTION ENTERPRISE ARCHITECTURE:
// Resilient implementation following modern Java 21-25 best practices
public record ResilientImplementation() {
    // Zero-allocation pipelines, bounded resources, and defensive error boundaries
}`,
      description: `By implementing certified Java design patterns and JVM runtime optimizations, your service achieves sub-millisecond response times and predictable memory efficiency.`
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
    teachingTakeaway: `Always design for concurrency safety, bounded resource consumption, and predictable JVM garbage collection behavior when implementing ${topicTitle}.`
  };
}
