const fs = require('fs');

const CHAPTERS_DATA = [
  // ==========================================
  // CHAPTER 1: CPYTHON ARCHITECTURE & MEMORY
  // ==========================================
  {
    id: "cpython-architecture-memory",
    number: 1,
    title: "Python Fundamentals, CPython Architecture & Memory Model",
    subtitle: "From syntax and PyObject reference counting to cyclic garbage collection and Python 3.12-3.13 evolution",
    description: "Understand what actually happens when CPython executes code: bytecode compilation, the eval loop, PyObject memory anatomy, reference counting, cyclic GC generational tiers, and modern Python 3.12-3.13 syntax.",
    level: "Beginner",
    iconName: "Cpu",
    color: "#facc15",
    gradient: "from-yellow-400 to-amber-600",
    topics: [
      {
        id: "python-fundamentals-syntax",
        title: "Python Syntax, Dynamic Typing & Compact Scripting",
        subtitle: "Variables, primitive data types, control flow and Pythonic idioms",
        chapterId: "cpython-architecture-memory",
        level: "Beginner",
        estimatedMinutes: 18,
        summary: "Master Python fundamentals: Dynamic typing, duck typing, numbers, strings, booleans, structural pattern matching (match/case), and writing clean single-file scripts without boilerplate.",
        realWorldScenarioTitle: "The Java-Style Boilerplate Bloat in Data ETL Pipelines",
        realWorldScenarioDescription: "A data engineering team wrote 2,000 lines of verbose class wrappers just to filter and transform CSV rows. Refactoring to idiomatic Python with list comprehensions and match/case reduced the codebase to 180 readable lines that ran 3x faster.",
        mentalModelAnalogy: "In Python, variables are not boxes that hold values; they are sticky luggage tags with names written on them, tied to physical objects floating in memory.",
        underTheHoodNotes: [
          "Python is dynamically and strongly typed: Type is attached to the object on the heap, never to the variable name.",
          "Integers in Python 3 have arbitrary precision (they automatically grow beyond 64 bits to prevent arithmetic overflow).",
          "Small integers between -5 and 256 are pre-allocated and cached as singletons in CPython to minimize memory allocations.",
          "Structural pattern matching (match/case introduced in PEP 634) performs destructuring and type guards without fall-through.",
          "Indentation is part of the grammar: The tokenizer converts indentation levels into INDENT and DEDENT bytecode tokens."
        ],
        keyTakeaways: [
          "Variables are object references, not memory boxes. Multiple names can point to the exact same object.",
          "Use structural pattern matching (match/case) instead of deeply nested if-elif-else chains for clean dispatch.",
          "Small integers (-5 to 256) and interned strings share singleton memory addresses via 'is' identity.",
          "Write Pythonic code: favor clarity, list comprehensions, and early returns over deeply nested blocks."
        ],
        codeSample: {
          title: "Modern Python 3.12+ Syntax & Structural Pattern Matching",
          description: "Demonstrating dynamic typing, pattern matching with destructuring, and concise scripting.",
          language: "python",
          code: `def process_payload(event: dict) -> str:
    # 1. Structural Pattern Matching (PEP 634) with destructuring & guards
    match event:
        case {"type": "PAYMENT", "amount": float(amt)} if amt > 10_000:
            return f"🚨 Flagged Large Payment: \${amt:,.2f}"
        case {"type": "PAYMENT", "amount": amt}:
            return f"✅ Standard Payment: \${amt:,.2f}"
        case {"type": "USER_LOGIN", "username": str(user), "ip": str(ip)}:
            return f"👤 User {user} authenticated from {ip}"
        case {"type": "PING"}:
            return "🏓 Pong"
        case _:
            return "❓ Unrecognized event schema"

# 2. Test events
events = [
    {"type": "PAYMENT", "amount": 25_000.50},
    {"type": "USER_LOGIN", "username": "alice", "ip": "192.168.1.10"},
    {"type": "PING"}
]

for ev in events:
    print(process_payload(ev))`
        },
        quiz: [
          {
            id: "q-py-fund-1",
            question: "In CPython, what is true about the expression 'a is b' when a = 250 and b = 250?",
            options: [
              "It is always False because they are distinct memory allocations",
              "It evaluates to True because CPython pre-allocates small integer singletons between -5 and 256",
              "It raises a TypeError",
              "It checks value equality rather than memory address"
            ],
            correctIndex: 1,
            explanation: "CPython maintains an array of pre-allocated integer objects for numbers between -5 and 256. Any variable assigned a value in this range points to the identical singleton object in memory."
          },
          {
            id: "q-py-fund-2",
            question: "What is the difference between '==' and 'is' in Python?",
            options: [
              "'==' checks identity while 'is' checks value",
              "'==' compares object values via __eq__(), while 'is' checks memory identity (id(a) == id(b))",
              "They are completely interchangeable",
              "'is' only works with Boolean values"
            ],
            correctIndex: 1,
            explanation: "'==' checks value equality by invoking the object's __eq__() method, while 'is' checks object identity, verifying if both references point to the exact same memory address."
          },
          {
            id: "q-py-fund-3",
            question: "How does Python handle integer overflow when calculating 2 ** 1000?",
            options: [
              "It wraps around to negative numbers like C and Java",
              "It raises an OverflowError immediately",
              "It automatically uses arbitrary-precision integers (bignum) with no overflow",
              "It converts the number into float infinity"
            ],
            correctIndex: 2,
            explanation: "Python 3 seamlessly promotes integers to arbitrary-precision long objects, dynamically allocating memory digits as needed so integers never overflow."
          }
        ],
        badgeReward: "Python Syntax Navigator",
        playgroundType: "python-syntax"
      },
      {
        id: "pyobject-reference-counting-gc",
        title: "PyObject Anatomy, Reference Counting & Cyclic GC",
        subtitle: "Object headers, ob_refcnt, ob_type, and generational cycle collection",
        chapterId: "cpython-architecture-memory",
        level: "Intermediate",
        estimatedMinutes: 22,
        summary: "Dive deep into CPython memory internals: Every Python entity is a C struct PyObject (ob_refcnt + ob_type). Understand how reference counting immediately deallocates memory when refcnt hits 0, and how the 3-generation cyclic garbage collector resolves circular references.",
        realWorldScenarioTitle: "The Circular Reference Memory Leak in a High-Volume Worker",
        realWorldScenarioDescription: "A Celery task processing graph nodes suffered steady 2GB/hour memory growth. Each Node referenced its Child, and each Child held a reference back to its Parent. Disabling gc.disable() caused memory to explode because reference counting could not free the self-referencing cycles without the generational collector.",
        mentalModelAnalogy: "Reference counting is like library book checkout cards: when the last borrower returns the book (refcnt = 0), it goes into the recycling bin. Cyclic GC is a detective squad that periodically searches for groups of people who only borrow books from each other in a closed loop.",
        underTheHoodNotes: [
          "Every CPython object begins with PyObject header: uint64_t ob_refcnt and struct _typeobject *ob_type (16 bytes on 64-bit systems).",
          "Variable-length objects (str, list, dict) use PyVarObject, adding Py_ssize_t ob_size (24 bytes header minimum).",
          "sys.getrefcount(obj) returns the current reference count plus 1 (because passing obj as an argument temporarily increments it).",
          "Reference counting fails when objects form circular reference graphs (A.child = B; B.parent = A); both retain refcnt >= 1 even when unreachable from root.",
          "CPython's cyclic GC organizes tracked container objects into 3 generations (Gen 0, Gen 1, Gen 2), running trial deletion algorithms to isolate isolated cycles."
        ],
        keyTakeaways: [
          "Reference counting handles 99% of memory cleanup instantly with zero latency pauses.",
          "Use the 'weakref' module for parent pointers, observers, and caches to prevent cyclic reference memory leaks.",
          "Never rely on __del__() destructors for critical cleanup; use context managers ('with' statements) instead.",
          "In latency-critical loops, avoid creating massive cyclic graph structures to prevent Gen 2 GC pause spikes."
        ],
        codeSample: {
          title: "Inspecting PyObject Reference Counts & Breaking Circular References",
          description: "Tracking ref counts, simulating cyclic leaks, and using weakref to prevent leaks.",
          language: "python",
          code: `import sys
import gc
import weakref

# 1. Inspecting reference counts
data = [1, 2, 3]
print(f"Initial ref count: {sys.getrefcount(data) - 1}") # Ref count = 1

alias = data
print(f"After alias: {sys.getrefcount(data) - 1}")       # Ref count = 2

# 2. Preventing Circular Reference Leaks with weakref
class Node:
    def __init__(self, name: str):
        self.name = name
        self.child = None
        self._parent = None # Weak reference holder

    @property
    def parent(self):
        return self._parent() if self._parent else None

    @parent.setter
    def parent(self, p):
        # Store weak reference to parent: does NOT increment ob_refcnt!
        self._parent = weakref.ref(p) if p else None

parent = Node("Root")
child = Node("Leaf")
parent.child = child
child.parent = parent # Clean: no circular reference!

print(f"Parent name via weakref: {child.parent.name}")`
        },
        quiz: [
          {
            id: "q-py-mem-1",
            question: "What are the two fields present in the C struct header of every PyObject in CPython?",
            options: [
              "object_id and hash_value",
              "ob_refcnt (reference count) and ob_type (pointer to type descriptor)",
              "memory_pointer and size_in_bytes",
              "thread_lock and generation_tag"
            ],
            correctIndex: 1,
            explanation: "Every PyObject in CPython begins with PyObject_HEAD containing ob_refcnt (a 64-bit integer counting active references) and ob_type (a pointer to the type descriptor struct like &PyLong_Type)."
          },
          {
            id: "q-py-mem-2",
            question: "Why does CPython require a cyclic garbage collector in addition to reference counting?",
            options: [
              "Because reference counting is too slow for numbers",
              "Because reference counting cannot reclaim memory when objects form circular references to each other",
              "Because reference counting only works on 32-bit systems",
              "Because the operating system demands it"
            ],
            correctIndex: 1,
            explanation: "When object A references object B and B references A, their reference counts remain at least 1 even if the outside application loses all references to them. The cyclic GC detects and collects these isolated islands."
          },
          {
            id: "q-py-mem-3",
            question: "How does 'weakref.ref(obj)' help prevent memory leaks in Python?",
            options: [
              "It compresses the object to half its byte size",
              "It creates a reference to an object without incrementing its ob_refcnt, allowing normal deallocation",
              "It converts the object into a C++ pointer",
              "It moves the object from Gen 0 to Gen 2"
            ],
            correctIndex: 1,
            explanation: "A weak reference points to an object without incrementing its reference count. When the object's real references hit zero, it is reclaimed, and the weakref returns None."
          }
        ],
        badgeReward: "PyObject Internals Architect",
        playgroundType: "pyobject-refcnt"
      },
      {
        id: "mutability-namespaces-legb",
        title: "Mutability, Namespaces & Variable Scoping (LEGB Rule)",
        subtitle: "Shallow vs deep copies, default argument traps, and lexical resolution",
        chapterId: "cpython-architecture-memory",
        level: "Beginner",
        estimatedMinutes: 20,
        summary: "Master the foundation of Python program execution: Mutable vs immutable objects (int/str/tuple vs list/dict/set), the infamous mutable default argument trap, shallow vs deep copying, and variable resolution order via the LEGB Rule (Local, Enclosing, Global, Built-in).",
        realWorldScenarioTitle: "The Shared Default List Security Vulnerability",
        realWorldScenarioDescription: "An authorization function defined 'def grant_permissions(user, roles=[])'. Because default arguments are evaluated once at function definition time, subsequent users inadvertently inherited the admin privileges appended by the previous user, creating a severe privilege escalation breach.",
        mentalModelAnalogy: "Namespaces are dictionaries mapping variable names to memory addresses. The LEGB rule is searching for keys in four expanding rings: Your desk (Local) -> Your office (Enclosing) -> The company directory (Global) -> The public encyclopedia (Built-in).",
        underTheHoodNotes: [
          "Immutable types (int, float, bool, str, tuple, frozenset) cannot change their memory state after creation; modifying them creates a new object.",
          "Function default arguments are evaluated ONCE when the module loads and stored in func.__defaults__, making mutable defaults shared across all calls.",
          "The LEGB rule searches: 1) Local (function frame), 2) Enclosing (nonlocal in nested closures), 3) Global (module globals()), 4) Built-in (builtins module).",
          "The 'global' keyword binds a variable to module globals; 'nonlocal' binds to the nearest enclosing lexical scope.",
          "Shallow copy (copy.copy()) duplicates the outer container but shares nested references; deep copy (copy.deepcopy()) recursively clones the entire object graph."
        ],
        keyTakeaways: [
          "Never use mutable default arguments: write 'def fn(val=None): if val is None: val = []'.",
          "Tuples are immutable containers, but they can hold mutable items (e.g. a tuple of lists).",
          "Understand the LEGB search order to prevent accidental variable shadowing and UnboundLocalError bugs.",
          "Use copy.deepcopy() when mutating nested data structures to avoid unintentional side effects."
        ],
        codeSample: {
          title: "The Mutable Default Trap & Lexical Scope (LEGB)",
          description: "Demonstrating safe default parameters, shallow vs deep copying, and closures.",
          language: "python",
          code: `import copy

# 1. ❌ The Dangerous Mutable Default Argument Bug:
def append_bad(item, target=[]): # Target created ONCE at module import!
    target.append(item)
    return target

print(append_bad("A")) # ['A']
print(append_bad("B")) # ['A', 'B'] -> Shared state pollution!

# 2. ✅ The Idiomatic Safe Sentinel Pattern:
def append_safe(item, target=None):
    if target is None:
        target = [] # Fresh list created on EVERY invocation
    target.append(item)
    return target

# 3. Shallow Copy vs Deep Copy
original = [[1, 2], [3, 4]]
shallow = copy.copy(original)
deep = copy.deepcopy(original)

original[0].append(99)
print(f"Shallow mutated: {shallow}") # [[1, 2, 99], [3, 4]] (Shares inner lists!)
print(f"Deep protected:   {deep}")    # [[1, 2], [3, 4]]    (Completely isolated!)`
        },
        quiz: [
          {
            id: "q-py-mut-1",
            question: "Why does 'def add_item(val, items=[])' exhibit unexpected behavior on multiple calls?",
            options: [
              "Because Python resets lists to empty randomly",
              "Because function default arguments are evaluated once at definition time and stored in __defaults__, sharing the same list instance across calls",
              "Because lists cannot be passed as arguments in Python",
              "Because it causes a compilation syntax error"
            ],
            correctIndex: 1,
            explanation: "CPython evaluates default argument expressions when the function definition is executed, storing the resulting objects in func.__defaults__. A mutable object like a list is shared across all future invocations."
          },
          {
            id: "q-py-mut-2",
            question: "What is the order of variable resolution in Python's LEGB rule?",
            options: [
              "Literal -> Expression -> Global -> Binary",
              "Local -> Enclosing -> Global -> Built-in",
              "Loop -> Entity -> Gateway -> Base",
              "Linear -> Encapsulated -> Generic -> Bound"
            ],
            correctIndex: 1,
            explanation: "When resolving a variable name, Python checks scopes in strict order: Local (inside current function), Enclosing (outer enclosing functions/closures), Global (module namespace), and Built-in (builtins module)."
          },
          {
            id: "q-py-mut-3",
            question: "What happens when you execute 'a = (1, [2, 3]); a[1].append(4)' in Python?",
            options: [
              "It raises a TypeError because tuples are immutable",
              "It succeeds: the tuple itself is immutable (its pointers cannot change), but the list object inside is mutable",
              "It converts the tuple into a dictionary",
              "It corrupts Python memory"
            ],
            correctIndex: 1,
            explanation: "A tuple is shallowly immutable: its internal array of object pointers cannot be modified. However, the objects pointed to (like a list) can be mutated freely in place."
          }
        ],
        badgeReward: "Scope & Mutability Master",
        playgroundType: "legb-scope"
      },
      {
        id: "python312-313-features",
        title: "Modern Python 3.12–3.13: PEP 695 Type Syntax & PEP 701 F-Strings",
        subtitle: "Type statement, formal type parameter syntax, nested f-string quotes and enhanced tracebacks",
        chapterId: "cpython-architecture-memory",
        level: "Intermediate",
        estimatedMinutes: 20,
        summary: "Explore the cutting-edge evolution of Python 3.12 and 3.13: Formal type parameter syntax (PEP 695 'type Vector[T] = list[T]'), quote reuse inside F-Strings (PEP 701), per-interpreter GIL prep, and precise multi-line error underlines.",
        realWorldScenarioTitle: "The TypeVar Clutter in Enterprise Microservices",
        realWorldScenarioDescription: "A large enterprise codebase had 500 lines of repetitive 'T = TypeVar(\"T\")' and 'Generic[T]' boilerplate before every class. Migrating to Python 3.12's native type parameter syntax 'class Repository[T]:' eliminated the boilerplate and enabled instant static type checking with zero runtime overhead.",
        mentalModelAnalogy: "Legacy generic typing was like writing footnotes on paper; PEP 695 is built-in typography: Generics are now first-class grammar citizens of Python just like 'def' and 'class'.",
        underTheHoodNotes: [
          "PEP 695 introduces 'type' keyword for type aliases: 'type Point = tuple[float, float]' evaluated lazily via TypeAliasType.",
          "Generic classes and functions use brackets directly: 'def get_first[T](items: list[T]) -> T:', eliminating TypeVar boilerplate.",
          "PEP 701 formalized f-strings in the CPython PEG parser: Any quote type can be nested, multi-line expressions and comments are valid.",
          "Python 3.12+ features specialized adaptive interpreter bytecode instructions (PEP 659 Tier 1/Tier 2 JIT in 3.13).",
          "Error tracebacks underline the exact offending sub-expression with carats (^^^^), eliminating ambiguity in chained attribute calls."
        ],
        keyTakeaways: [
          "Use PEP 695 syntax 'type Alias = ...' and 'def func[T](...)' in Python 3.12+ for modern clean typing.",
          "F-strings now allow identical quotes inside expressions: f'{user[\"name\"]}' works without syntax errors.",
          "Python 3.12+ tracebacks pinpoint the exact sub-expression causing NoneType attribute errors.",
          "Take advantage of Python 3.12's 5-10% speedup from adaptive bytecode specialization."
        ],
        codeSample: {
          title: "Modern Python 3.12+ PEP 695 Generics & PEP 701 F-Strings",
          description: "Using new type syntax, nested quotes in f-strings, and type parameter bounds.",
          language: "python",
          code: `# Run on Python 3.12+
from typing import Sequence

# 1. PEP 695: Native Type Parameter Syntax (No TypeVar needed!)
type Coordinates[T: (int, float)] = tuple[T, T]

class DataStore[T]:
    def __init__(self):
        self._items: list[T] = []

    def add(self, item: T) -> None:
        self._items.append(item)

    def get_all(self) -> Sequence[T]:
        return tuple(self._items)

# 2. PEP 701: Arbitrary Nesting & Same Quotes in F-Strings
users = [{"id": 1, "profile": {"name": "Siddharth", "tier": "PRO"}}]

log_message = f"User: {users[0]["profile"]["name"]} (Tier: {users[0]["profile"]["tier"].lower()})"
print(log_message)

store = DataStore[str]()
store.add("Record_A")
print(f"Stored: {store.get_all()}")`
        },
        quiz: [
          {
            id: "q-py-modern-1",
            question: "How does Python 3.12+ declare a generic function using PEP 695 syntax?",
            options: [
              "def func(val: Generic[T]):",
              "def func[T](val: T) -> T:",
              "def func<T>(val: T):",
              "@generic def func(val, T):"
            ],
            correctIndex: 1,
            explanation: "PEP 695 introduces brackets immediately after the function name: 'def func[T](val: T) -> T:', creating the scoped type parameter T automatically without declaring TypeVar('T')."
          },
          {
            id: "q-py-modern-2",
            question: "What major limitation of F-strings was removed in Python 3.12 by PEP 701?",
            options: [
              "F-strings can now execute bash commands",
              "Quotes inside the expression can now match the outer f-string quotes without backslash escape errors",
              "F-strings cannot use numbers anymore",
              "F-strings must be compiled with Cython"
            ],
            correctIndex: 1,
            explanation: "PEP 701 integrated f-strings into CPython's PEG parser, allowing developers to reuse the same quotes inside expressions (e.g. f'{dict[\"key\"]}' with double quotes inside double quotes) and support multi-line expressions."
          },
          {
            id: "q-py-modern-3",
            question: "What is the benefit of the 'type' statement in Python 3.12 (e.g. 'type Point = tuple[float, float]')?",
            options: [
              "It creates a new database table",
              "It defines a lazy-evaluated TypeAliasType with clean syntax and built-in type parameter scoping",
              "It replaces all Python classes",
              "It compiles Python to C assembly"
            ],
            correctIndex: 1,
            explanation: "The 'type' statement creates a TypeAliasType that is lazily evaluated, avoiding forward-reference errors and providing concise syntax for complex types without importing TypeAlias."
          }
        ],
        badgeReward: "Python 3.13 Pioneer",
        playgroundType: "modern-syntax"
      },
      {
        id: "dunder-methods-data-model",
        title: "Special Dunder Methods & The Python Data Model",
        subtitle: "__repr__, __str__, __eq__, __hash__, and custom operator overloading",
        chapterId: "cpython-architecture-memory",
        level: "Intermediate",
        estimatedMinutes: 22,
        summary: "Understand the core philosophy of Python: The Data Model. By implementing special double-underscore (dunder) methods, your custom classes seamlessly hook into built-in operators, string representations, hash tables, and context protocols.",
        realWorldScenarioTitle: "The Unhashable Money Object in a Banking Reconciliation Ledger",
        realWorldScenarioDescription: "A banking ledger created a Money(amount, currency) class and implemented __eq__() to ensure \$100 USD == \$100 USD. However, because they forgot __hash__(), placing Money instances into sets or dict keys threw 'TypeError: unhashable type: Money', halting transaction reconciliation.",
        mentalModelAnalogy: "Dunder methods are the standard electrical plugs and sockets of the Python language: By conforming to the socket shape (__len__, __eq__, __getitem__), Python's built-in appliances (len(), ==, [key]) plug straight in.",
        underTheHoodNotes: [
          "Python's syntax is sugar over dunder methods: 'a + b' invokes 'type(a).__add__(a, b)'; 'len(x)' invokes 'type(x).__len__(x)'.",
          "Special methods are looked up directly on the class (type(obj)), bypassing the instance __dict__ for C-level speed.",
          "__repr__() is for developers (unambiguous, matches code: 'Money(100, \"USD\")'); __str__() is for human end-users ('\$100.00').",
          "If a class defines __eq__() without __hash__(), Python automatically sets __hash__ = None, making instances unhashable.",
          "Rich comparisons (__lt__, __le__, __gt__, __ge__) can be auto-completed using @functools.total_ordering."
        ],
        keyTakeaways: [
          "Always implement __repr__() first; if __str__() is missing, Python falls back to __repr__().",
          "If you override __eq__(), you must override __hash__() if instances are intended as dictionary keys or set members.",
          "Never call dunder methods directly like obj.__len__(); always use the Pythonic built-in function len(obj).",
          "Use @dataclass or NamedTuple to generate standard dunder methods automatically when boilerplate isn't needed."
        ],
        codeSample: {
          title: "Crafting a Production-Grade Domain Object via the Data Model",
          description: "Implementing __repr__, __str__, __eq__, __hash__, and __add__ with strict validations.",
          language: "python",
          code: `from functools import total_ordering

@total_ordering
class Currency:
    __slots__ = ("_amount", "_currency") # Memory optimization

    def __init__(self, amount: float, currency: str):
        self._amount = round(float(amount), 2)
        self._currency = currency.upper()

    # Developer representation: matches constructor syntax
    def __repr__(self) -> str:
        return f"Currency({self._amount!r}, {self._currency!r})"

    # User-friendly representation
    def __str__(self) -> str:
        return f"{self._amount:.2f} {self._currency}"

    # Equality contract
    def __eq__(self, other: object) -> bool:
        if not isinstance(other, Currency):
            return NotImplemented
        return self._amount == other._amount and self._currency == other._currency

    # Hash contract: equal objects MUST yield identical hash
    def __hash__(self) -> int:
        return hash((self._amount, self._currency))

    # Operator overloading: +
    def __add__(self, other: "Currency") -> "Currency":
        if not isinstance(other, Currency) or self._currency != other._currency:
            raise ValueError(f"Cannot add different currencies: {self._currency} and {getattr(other, '_currency', None)}")
        return Currency(self._amount + other._amount, self._currency)

    # Ordering for total_ordering (__lt__)
    def __lt__(self, other: "Currency") -> bool:
        if not isinstance(other, Currency) or self._currency != other._currency:
            return NotImplemented
        return self._amount < other._amount

# Testing Data Model integration
c1 = Currency(50.0, "EUR")
c2 = Currency(75.5, "EUR")
total = c1 + c2

wallet = {c1: "Available Funds"}
print(f"Total: {total}")
print(f"Wallet lookup: {wallet[Currency(50.0, 'EUR')]}")`
        },
        quiz: [
          {
            id: "q-py-dunder-1",
            question: "What is the primary difference in intent between __repr__() and __str__() in Python?",
            options: [
              "__repr__() is in English while __str__() is in binary",
              "__repr__() aims to be unambiguous and developer-facing (often valid Python code), while __str__() is human-readable",
              "__repr__() only works with numbers",
              "__str__() is deprecated in Python 3"
            ],
            correctIndex: 1,
            explanation: "__repr__() is intended for developers and debugging (unambiguous representation, ideally allowing eval(repr(obj)) == obj), whereas __str__() is for friendly presentation to end-users."
          },
          {
            id: "q-py-dunder-2",
            question: "What happens to a class's hashability when you implement __eq__() without defining __hash__()?",
            options: [
              "Python assigns a random hash code",
              "Python automatically sets __hash__ = None, raising a TypeError if instances are placed in sets or dict keys",
              "Python uses the memory address for hash",
              "The class cannot be instantiated"
            ],
            correctIndex: 1,
            explanation: "To preserve the hash contract (objects that compare equal must have identical hash codes), CPython sets __hash__ = None if __eq__() is overridden without __hash__(), rendering instances explicitly unhashable."
          },
          {
            id: "q-py-dunder-3",
            question: "Where does Python look up special methods like __len__ and __getitem__ during runtime execution?",
            options: [
              "In the instance __dict__ first",
              "Directly on the object's class (type(obj)), bypassing the instance dictionary for speed and consistency",
              "In the global builtins module",
              "In the operating system kernel"
            ],
            correctIndex: 1,
            explanation: "CPython looks up special dunder methods directly on the class struct (type(obj)), bypassing the instance's __dict__ to avoid overhead and prevent metaclass inconsistencies."
          }
        ],
        badgeReward: "Data Model Craftsman",
        playgroundType: "dunder-model"
      }
    ]
  },

  // ==========================================
  // CHAPTER 2: DATA STRUCTURES & PROTOCOLS
  // ==========================================
  {
    id: "data-structures-iterators-protocols",
    number: 2,
    title: "Data Structures, Iterators, Generators & Protocols",
    subtitle: "List/dict internals, iterator protocols, generator streams and closure metaprogramming",
    description: "Explore the machinery powering Python's highest-used data structures: list over-allocation, dict compact hash tables, generator yield pipelines, closures, and functools.wraps decorators.",
    level: "Intermediate",
    iconName: "Layers",
    color: "#38bdf8",
    gradient: "from-sky-400 to-blue-600",
    topics: [
      {
        id: "collections-list-dict-internals",
        title: "Python Collections Internals: List, Dict & Set Mechanics",
        subtitle: "Array over-allocation, compact hash tables, collision probing and time complexity",
        chapterId: "data-structures-iterators-protocols",
        level: "Intermediate",
        estimatedMinutes: 24,
        summary: "Understand what happens inside CPython's list and dict implementations: Contiguous pointer arrays with over-allocation mathematics (4, 8, 16, 25...), dict compact hash tables (indices array + entries table since Python 3.6), and set open-addressing perturbation probing.",
        realWorldScenarioTitle: "The O(N^2) Repeated String/List Concatenation Outage",
        realWorldScenarioDescription: "A telemetry aggregator concatenated 100,000 log strings using '+=' in a loop. Because strings are immutable and lists reallocate, the operation took 42 seconds of continuous CPU thrashing. Refactoring to list.append() and ''.join() reduced execution to 12 milliseconds.",
        mentalModelAnalogy: "A Python list is like a row of auditorium seats: When full, CPython books an entire new row with extra empty chairs so future guests can sit down instantly in O(1) time without rebuilding the auditorium on every seat.",
        underTheHoodNotes: [
          "list is an array of PyObject pointers (not contiguous values); append() achieves amortized O(1) via over-allocation: new_allocated = (size_t)newsize + (newsize >> 3) + (newsize < 9 ? 3 : 6).",
          "insert(0, item) and pop(0) are O(N) operations because every pointer must be shifted in memory with memmove(). Use collections.deque for O(1) double-ended queues.",
          "dict uses a compact layout: an 'indices' sparse hash table pointing into an 'entries' dense array, cutting memory usage by 40% and guaranteeing insertion order.",
          "Hash collisions in dict and set are resolved using open addressing with perturbation: j = ((5*j) + 1 + perturb) & mask.",
          "Keys must be hashable; attempting to use a mutable list as a dict key raises TypeError: unhashable type: 'list'."
        ],
        keyTakeaways: [
          "Use collections.deque for FIFO queues; pop(0) on a list is an O(N) performance bottleneck.",
          "Dictionaries preserve insertion order as an official language guarantee since Python 3.7.",
          "Always use ''.join(list_of_strings) instead of string '+=' loops to avoid repeated quadratic reallocation.",
          "Set lookups (x in my_set) are O(1) average; searching in a list (x in my_list) is O(N)."
        ],
        codeSample: {
          title: "Benchmarking List Resizing vs Deque & Dict Memory Footprint",
          description: "Visualizing list internal over-allocation and comparing FIFO queue speeds.",
          language: "python",
          code: `import sys
from collections import deque
import time

# 1. Inspecting CPython List Over-Allocation Growth
dynamic_list = []
last_size = sys.getsizeof(dynamic_list)
print(f"Empty list byte size: {last_size} bytes\\n")

for i in range(25):
    dynamic_list.append(i)
    current_size = sys.getsizeof(dynamic_list)
    if current_size != last_size:
        print(f"Items: {len(dynamic_list):2d} | Memory jump: {last_size} -> {current_size} bytes (Over-allocation triggered!)")
        last_size = current_size

# 2. Performance: list.pop(0) [O(N)] vs deque.popleft() [O(1)]
count = 50_000
raw_list = list(range(count))
queue = deque(range(count))

start = time.perf_counter()
while raw_list:
    raw_list.pop(0) # Shifting 50k pointers on every loop!
list_time = time.perf_counter() - start

start = time.perf_counter()
while queue:
    queue.popleft() # Instant pointer update in ring buffer!
deque_time = time.perf_counter() - start

print(f"\\nlist.pop(0) time:   {list_time:.4f}s (O(N) bottleneck)")
print(f"deque.popleft() time: {deque_time:.4f}s (O(1) blazing fast: {list_time / deque_time:.1f}x faster!)")`
        },
        quiz: [
          {
            id: "q-py-col-1",
            question: "Why is pop(0) on a standard Python list considered an anti-pattern for large collections?",
            options: [
              "It raises an IndexError if the list has more than 100 items",
              "It is an O(N) operation because CPython must shift all remaining pointers in memory by one index",
              "It deletes the entire list immediately",
              "It converts the list to a tuple"
            ],
            correctIndex: 1,
            explanation: "A Python list is backed by a contiguous array of pointers. Removing the first item at index 0 requires memmove() to shift all N-1 remaining pointers to the left, resulting in O(N) time complexity."
          },
          {
            id: "q-py-col-2",
            question: "How did Python 3.6+ reduce dictionary memory usage by approximately 40%?",
            options: [
              "By compressing strings with gzip",
              "By separating the sparse hash bucket array ('indices') from the dense array of keys, hashes, and values ('entries')",
              "By removing the keys from memory",
              "By storing dictionaries in C++ std::map"
            ],
            correctIndex: 1,
            explanation: "Python 3.6 introduced the compact dict layout (originally proposed by PyPy): a small sparse array of 1-byte indices pointing to a packed, dense array of (hash, key, value) entries, cutting memory significantly and preserving insertion order."
          },
          {
            id: "q-py-col-3",
            question: "Which collection should be used when implementing a high-throughput First-In-First-Out (FIFO) queue?",
            options: [
              "Standard Python list",
              "collections.deque",
              "tuple",
              "set"
            ],
            correctIndex: 1,
            explanation: "collections.deque (double-ended queue) is implemented as a doubly-linked list of memory blocks, offering guaranteed O(1) appends and pops from both ends without memory shifts."
          }
        ],
        badgeReward: "Data Structure Speedster",
        playgroundType: "collections-lab"
      },
      {
        id: "iterators-iterable-protocol",
        title: "Iterators, Iterables & Custom Iteration Protocols",
        subtitle: "__iter__, __next__, StopIteration and building custom streaming sequences",
        chapterId: "data-structures-iterators-protocols",
        level: "Intermediate",
        estimatedMinutes: 20,
        summary: "Master the protocol that powers Python's 'for' loops: The distinction between an Iterable (implements __iter__) and an Iterator (implements __iter__ and __next__), how StopIteration signals termination, and how to build memory-efficient custom traversers.",
        realWorldScenarioTitle: "The 32GB Database Query Out-Of-Memory Crash",
        realWorldScenarioDescription: "A batch billing worker queried 10 million transactions using cursor.fetchall(), loading 32GB of records directly into RAM and causing an immediate Linux OOM-killer kill. Refactoring the query to stream rows via an iterator protocol dropped RAM usage to a constant 28MB.",
        mentalModelAnalogy: "An Iterable is a book on a shelf (it has pages ready to be read). An Iterator is a bookmark pointing to the current page that moves forward one page every time you say next().",
        underTheHoodNotes: [
          "The 'for item in collection:' loop in Python executes: iterator = iter(collection) then calls next(iterator) repeatedly until StopIteration is caught.",
          "An Iterable must implement __iter__() returning an Iterator object; an Iterator must implement both __iter__() (returning self) and __next__().",
          "Iterators are stateful and one-way: Once exhausted, calling next() raises StopIteration and the iterator cannot be reset without creating a new instance.",
          "The built-in iter(callable, sentinel) function creates an iterator that invokes callable until it returns the sentinel value.",
          "Itertools (islice, chain, groupby, cycle) provides zero-copy C-speed composable iteration primitives."
        ],
        keyTakeaways: [
          "Never fetchall() millions of rows into a list; iterate over cursor streaming chunks with O(1) memory.",
          "An iterator is consumed once; if you need to replay iterations, create a new iterator or convert to a list.",
          "Use the 2-argument iter(file.readline, '') idiom to stream lines until end-of-file cleanly.",
          "Leverage the 'itertools' module for high-speed itertools.chain() and itertools.islice() operations."
        ],
        codeSample: {
          title: "Building a Custom Memory-Safe Database Pagination Iterator",
          description: "Implementing __iter__ and __next__ to stream records in batches without memory spikes.",
          language: "python",
          code: `from typing import Iterator

class PaginatedTransactionStream:
    """Streams millions of records with constant O(1) memory overhead."""
    def __init__(self, total_records: int, page_size: int = 5):
        self.total_records = total_records
        self.page_size = page_size

    def __iter__(self) -> Iterator[dict]:
        # Generator returns an Iterator conforming to both __iter__ and __next__
        current_offset = 0
        while current_offset < self.total_records:
            # Simulate fetching a page from database
            page_batch = self._fetch_page_from_db(current_offset, self.page_size)
            for record in page_batch:
                yield record
            current_offset += self.page_size

    def _fetch_page_from_db(self, offset: int, limit: int) -> list[dict]:
        # Dummy DB fetch
        end = min(offset + limit, self.total_records)
        return [{"tx_id": f"TX_{i:04d}", "amount": (i * 12.5) % 100} for i in range(offset, end)]

# Test streaming iterator
stream = PaginatedTransactionStream(total_records=12, page_size=5)

for i, tx in enumerate(stream, 1):
    print(f"Processed item #{i:2d}: {tx['tx_id']} -> \${tx['amount']:.2f}")`
        },
        quiz: [
          {
            id: "q-py-iter-1",
            question: "What exception signals to a Python 'for' loop that an iterator has reached the end of its sequence?",
            options: [
              "IndexError",
              "StopIteration",
              "EndOfStreamError",
              "TimeoutError"
            ],
            correctIndex: 1,
            explanation: "The Python iterator protocol mandates that when an iterator is exhausted, subsequent calls to __next__() must raise StopIteration, which 'for' loops intercept and handle cleanly to terminate iteration."
          },
          {
            id: "q-py-iter-2",
            question: "What is the difference between an Iterable and an Iterator in Python?",
            options: [
              "Iterables are written in C, while Iterators are written in Python",
              "An Iterable implements __iter__() returning an Iterator; an Iterator implements both __next__() and __iter__()",
              "There is no difference",
              "Iterators can be rewound, while Iterables cannot"
            ],
            correctIndex: 1,
            explanation: "An Iterable is any object capable of returning its members one at a time (implements __iter__()). An Iterator represents the stream state, implementing __next__() to yield successive items and __iter__() returning self."
          },
          {
            id: "q-py-iter-3",
            question: "What happens if you run a 'for' loop over an iterator that has already been exhausted?",
            options: [
              "It automatically starts over from the beginning",
              "It does not execute the loop body at all because next() immediately raises StopIteration",
              "It raises an unhandled exception that crashes the program",
              "It enters an infinite loop"
            ],
            correctIndex: 1,
            explanation: "Iterators maintain one-way state. Once exhausted, calling next() raises StopIteration immediately, meaning any subsequent 'for' loop over that same iterator terminates without running any iterations."
          }
        ],
        badgeReward: "Iteration Protocol Virtuoso",
        playgroundType: "iterator-stream"
      },
      {
        id: "generators-yield-from-streams",
        title: "Generators, 'yield from' & Memory-Efficient Stream Processing",
        subtitle: "Suspended frame states, generator pipelines, bidirectional send() and sub-generator delegation",
        chapterId: "data-structures-iterators-protocols",
        level: "Intermediate",
        estimatedMinutes: 22,
        summary: "Understand Python Generators from bytecode up: How 'yield' suspends execution frames without destroying state, streaming gigabyte-scale logs with megabyte RAM, delegating sub-generators with 'yield from', and bidirectional coroutine data communication using generator.send().",
        realWorldScenarioTitle: "The 100GB Log Analyzer That Ran on a \$5 Cloud VPS",
        realWorldScenarioDescription: "A security forensics team needed to parse 100GB of access logs for DDoS signatures on a tiny 1GB RAM virtual server. Using a pipeline of generator functions (file_reader -> log_parser -> filter_ip -> aggregator), the script completed in minutes consuming only 18MB of steady memory.",
        mentalModelAnalogy: "A regular function is a water bucket: It fills up completely, returns all data at once, and spills over if too heavy. A generator is a water faucet: You turn the valve (yield) and take one drop at a time whenever you need it.",
        underTheHoodNotes: [
          "When a function contains the 'yield' keyword, CPython flags it as CO_GENERATOR; calling it returns a generator object without running code.",
          "Yield pauses execution, preserving local variables in PyFrameObject on the heap until the next call to __next__() resumes it at the last instruction.",
          "'yield from subgen' delegates the entire iteration to subgen, forwarding values, exceptions, and return values bidirectionally.",
          "Generators support two-way communication: generator.send(val) passes values back into the expression where yield paused.",
          "Generator expressions '(x*2 for x in data)' are lazy syntactical alternatives to list comprehensions '[x*2 for x in data]'."
        ],
        keyTakeaways: [
          "Use generator expressions and yield whenever processing files, network streams, or unbounded sequences.",
          "Chain generator functions into UNIX-style pipelines: stream = filter(clean(parse(read(file)))).",
          "Use 'yield from' to cleanly flatten nested sequences and delegate to sub-generators with zero manual loop boilerplate.",
          "Generators maintain O(1) memory complexity regardless of whether they process 10 items or 10 billion items."
        ],
        codeSample: {
          title: "Multi-Stage Generator Pipeline for Streaming Log Parsing",
          description: "Composing lazy generator pipelines to process large files with minimal RAM.",
          language: "python",
          code: `from typing import Generator, Iterator

# Stage 1: Infinite/Streaming Log Line Producer
def stream_server_logs() -> Generator[str, None, None]:
    raw_logs = [
        '2026-11-24 16:30:00 [INFO] User login: alice IP: 10.0.0.1',
        '2026-11-24 16:30:02 [ERROR] Database timeout on shard-04',
        '2026-11-24 16:30:05 [INFO] User checkout: bob IP: 10.0.0.2',
        '2026-11-24 16:30:10 [ERROR] Out of disk space on /var/log',
        '2026-11-24 16:30:15 [WARN] Slow query detected: 4200ms'
    ]
    for line in raw_logs:
        yield line

# Stage 2: Filter Stream (Only ERROR lines)
def filter_errors(lines: Iterator[str]) -> Generator[str, None, None]:
    for line in lines:
        if "[ERROR]" in line:
            yield line

# Stage 3: Transformer (Extract error message)
def format_alert(error_lines: Iterator[str]) -> Generator[dict, None, None]:
    for line in error_lines:
        parts = line.split("[ERROR]")
        yield {
            "timestamp": parts[0].strip(),
            "alert": parts[1].strip()
        }

# Pipeline composition (Zero records evaluated until consumed!)
pipeline = format_alert(filter_errors(stream_server_logs()))

for alert in pipeline:
    print(f"🚨 ALERT TRIGGERED: {alert['timestamp']} -> {alert['alert']}")`
        },
        quiz: [
          {
            id: "q-py-gen-1",
            question: "What happens in memory when a generator encounters a 'yield' statement?",
            options: [
              "The function terminates and all local variables are destroyed",
              "The current execution frame (PyFrameObject) is paused and preserved on the heap, yielding the value until resumed by next()",
              "The CPU starts a new thread",
              "The value is stored in a permanent database file"
            ],
            correctIndex: 1,
            explanation: "When 'yield' is executed, CPython pauses the function, captures its local variables and instruction pointer inside the PyFrameObject on the heap, and returns the yielded value. Calling next() resumes execution from that exact line."
          },
          {
            id: "q-py-gen-2",
            question: "What is the primary advantage of 'yield from sub_generator()' over a manual 'for x in sub_generator(): yield x' loop?",
            options: [
              "It runs sub_generator in parallel using multithreading",
              "It transparently forwards values, exceptions (throw()), and bidirectional send() communications between caller and sub-generator",
              "It converts the output into a dictionary",
              "It forces all items into memory at once"
            ],
            correctIndex: 1,
            explanation: "'yield from' establishes a transparent bidirectional channel, forwarding not only yielded values but also values sent via send(), exceptions raised via throw(), and capturing sub-generator return values."
          },
          {
            id: "q-py-gen-3",
            question: "What is the memory complexity of streaming 50GB of log records through a generator pipeline?",
            options: [
              "O(N) where N is 50GB",
              "O(1) constant memory because only one log line is evaluated at any given time",
              "O(N^2)",
              "It depends on CPU clock speed"
            ],
            correctIndex: 1,
            explanation: "Because generators are lazy, items are produced on demand one at a time. The memory footprint remains constant (O(1)) whether processing 10 lines or 100 million lines."
          }
        ],
        badgeReward: "Stream Processing Virtuoso",
        playgroundType: "generator-pipeline"
      },
      {
        id: "decorators-closures-wraps",
        title: "Decorators, Closures & functools.wraps Metaprogramming",
        subtitle: "Lexical closures, __wrapped__, parameterized decorators and class decorators",
        chapterId: "data-structures-iterators-protocols",
        level: "Intermediate",
        estimatedMinutes: 22,
        summary: "Master Python's most ubiquitous metaprogramming pattern: Lexical closures (__closure__, cell objects), higher-order functions, decorator mechanics, why @functools.wraps is critical to prevent metadata loss, and writing parameterized and class-based decorators.",
        realWorldScenarioTitle: "The Disappearing Function Metadata Debugging Nightmare",
        realWorldScenarioDescription: "A developer added a custom logging decorator to all FastAPI endpoints. Suddenly, Swagger docs showed every single endpoint named 'wrapper' with no documentation, and automated permission routing broke because the decorator failed to copy __name__ and __doc__ using @functools.wraps.",
        mentalModelAnalogy: "A decorator is gift wrapping: It wraps around the original function box, adding shiny ribbons (logging, caching, timing) without altering the gift inside.",
        underTheHoodNotes: [
          "A closure occurs when an inner function retains references to variables in an outer enclosing function's scope via __closure__ cell objects.",
          "The decorator syntax '@my_dec def fn():' is purely syntactic sugar for: 'fn = my_dec(fn)' executed at module load time.",
          "Without @functools.wraps(fn), the decorated function's __name__, __doc__, __annotations__, and __module__ are replaced by the wrapper's metadata.",
          "@functools.wraps also attaches __wrapped__, allowing callers to unwrap and access the original undecorated function for unit testing.",
          "Parameterized decorators (@retry(attempts=3)) require a three-tier nested function: decorator_factory -> decorator -> wrapper."
        ],
        keyTakeaways: [
          "Always apply @functools.wraps(fn) to wrapper functions inside custom decorators.",
          "Decorators execute once at module import time; only the inner wrapper executes on each function call.",
          "Use the __wrapped__ attribute to test undecorated functions in isolation without side effects.",
          "Leverage standard library decorators like @functools.lru_cache for zero-effort function memoization."
        ],
        codeSample: {
          title: "Production Parameterized Retry & Timing Decorator",
          description: "Implementing robust decorators with functools.wraps and parameter arguments.",
          language: "python",
          code: `import functools
import time
from typing import Callable, Any

def retry_and_profile(max_attempts: int = 3, delay: float = 0.5):
    """Parameterized decorator: retries on failure and logs execution latency."""
    def decorator(func: Callable) -> Callable:
        @functools.wraps(func) # Preserves __name__, __doc__, and attaches __wrapped__!
        def wrapper(*args: Any, **kwargs: Any) -> Any:
            attempts = 0
            start_time = time.perf_counter()
            while attempts < max_attempts:
                try:
                    result = func(*args, **kwargs)
                    elapsed_ms = (time.perf_counter() - start_time) * 1000
                    print(f"⏱️ [{func.__name__}] Succeeded in {elapsed_ms:.2f}ms")
                    return result
                except Exception as e:
                    attempts += 1
                    print(f"⚠️ [{func.__name__}] Attempt {attempts}/{max_attempts} failed: {e}")
                    if attempts >= max_attempts:
                        raise
                    time.sleep(delay)
        return wrapper
    return decorator

# Applying the decorator
@retry_and_profile(max_attempts=3, delay=0.1)
def fetch_payment_status(tx_id: str) -> str:
    """Simulates flaky payment API call."""
    if tx_id == "FAIL":
        raise ConnectionResetError("Socket reset by peer")
    return "SUCCESS: 200 OK"

print(f"Function Name: {fetch_payment_status.__name__}") # Preserved thanks to @wraps!
print(f"Docstring:     {fetch_payment_status.__doc__}")
print(fetch_payment_status("TX_9901"))`
        },
        quiz: [
          {
            id: "q-py-dec-1",
            question: "Why should you always decorate wrapper functions with '@functools.wraps(func)'?",
            options: [
              "It accelerates execution speed by compiling to C",
              "It copies metadata (__name__, __doc__, __annotations__) from the original function and attaches __wrapped__",
              "It prevents the function from raising exceptions",
              "It allows the function to run asynchronously"
            ],
            correctIndex: 1,
            explanation: "Without @functools.wraps, decorated functions lose their identity: __name__ becomes 'wrapper', docstrings vanish, and introspection tools (like Sphinx, IDEs, and FastAPI docs) fail to display the correct metadata."
          },
          {
            id: "q-py-dec-2",
            question: "What is the equivalent Python code for the syntax '@timing def compute(): pass'?",
            options: [
              "timing = compute()",
              "compute = timing(compute)",
              "def compute(timing): pass",
              "timing.compute()"
            ],
            correctIndex: 1,
            explanation: "The '@decorator' syntax is pure syntactic sugar evaluated at module definition time: 'compute = timing(compute)' passes the function object into the decorator and reassigns the name to the returned callable."
          },
          {
            id: "q-py-dec-3",
            question: "How can you bypass a decorator to test the raw undecorated function in a unit test?",
            options: [
              "By setting sys.bypass_decorators = True",
              "By accessing the 'func.__wrapped__' attribute preserved by @functools.wraps",
              "By editing the source code before running tests",
              "It is impossible to access the undecorated function"
            ],
            correctIndex: 1,
            explanation: "When @functools.wraps is used, it sets the __wrapped__ attribute on the wrapper object, pointing directly to the original undecorated function."
          }
        ],
        badgeReward: "Metaprogramming Wizard",
        playgroundType: "decorator-studio"
      },
      {
        id: "context-managers-with",
        title: "Context Managers, __enter__/__exit__ & contextlib",
        subtitle: "Deterministic resource cleanup, exception suppression and @contextmanager generators",
        chapterId: "data-structures-iterators-protocols",
        level: "Intermediate",
        estimatedMinutes: 20,
        summary: "Master deterministic resource management in Python: The context manager protocol (__enter__ and __exit__), handling exceptions inside context blocks, creating lightweight context managers using @contextlib.contextmanager, and re-entrant/async context managers.",
        realWorldScenarioTitle: "The Unclosed File Descriptor Exhaustion Crash",
        realWorldScenarioDescription: "A high-concurrency microservice opened configuration files without 'with' statements inside an error-prone try block. When network timeouts threw exceptions, file descriptors remained open until Linux raised 'OSError: [Errno 24] Too many open files', crashing all worker processes.",
        mentalModelAnalogy: "A context manager is a hotel key card: When you walk in (__enter__), the lights and air conditioning turn on. When you leave (__exit__), everything turns off automatically, even if you rushed out in an emergency.",
        underTheHoodNotes: [
          "The 'with obj as var:' statement invokes type(obj).__enter__(obj); the return value is bound to 'var'.",
          "Upon exiting the block (normally or via exception), type(obj).__exit__(exc_type, exc_val, exc_tb) is guaranteed to execute.",
          "If __exit__() returns True, Python suppresses the exception and continues execution outside the with block; returning False or None re-raises it.",
          "The @contextlib.contextmanager decorator uses a generator: code before yield acts as __enter__, code after yield (in finally) acts as __exit__.",
          "Async context managers implement __aenter__() and __aexit__(), used with 'async with'."
        ],
        keyTakeaways: [
          "Always use 'with' statements for files, sockets, database locks, and thread mutexes.",
          "Use @contextlib.contextmanager to convert simple generator functions into robust context managers.",
          "Return True from __exit__() only when you intentionally want to swallow and suppress the caught exception.",
          "Use contextlib.ExitStack when managing a dynamically sized list of context managers."
        ],
        codeSample: {
          title: "Custom Timing & Database Transaction Context Managers",
          description: "Building class-based and generator-based context managers with rollback safety.",
          language: "python",
          code: `import time
from contextlib import contextmanager

# 1. Class-based Context Manager with Exception Handling
class PrecisionTimer:
    def __enter__(self):
        self.start = time.perf_counter()
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        self.elapsed_ms = (time.perf_counter() - self.start) * 1000
        print(f"⏱️ Code block executed in {self.elapsed_ms:.3f}ms")
        return False # Do not suppress exceptions

# 2. Generator-based Context Manager via @contextlib.contextmanager
@contextmanager
def database_transaction(session_name: str):
    print(f"\\n🔵 [BEGIN TRANSACTION] on {session_name}")
    try:
        yield {"session": session_name, "active": True}
        print(f"🟢 [COMMIT] Transaction {session_name} committed successfully.")
    except Exception as e:
        print(f"🔴 [ROLLBACK] Reverting transaction {session_name} due to error: {e}")
        raise # Re-raise after rollback

# Testing Context Managers
with PrecisionTimer():
    total = sum(i ** 2 for i in range(1_000_000))

try:
    with database_transaction("Orders_DB") as tx:
        print(f"Writing order records to {tx['session']}...")
        # Simulate business failure
        raise ValueError("Insufficient inventory stock!")
except ValueError as err:
    print(f"Caught outside transaction block: {err}")`
        },
        quiz: [
          {
            id: "q-py-ctx-1",
            question: "How can a custom context manager's __exit__() method suppress an exception raised inside the 'with' block?",
            options: [
              "By raising a StopIteration exception",
              "By returning True from the __exit__() method",
              "By setting exc_type to None",
              "Exceptions inside 'with' blocks can never be suppressed"
            ],
            correctIndex: 1,
            explanation: "If __exit__() returns True, Python considers the exception handled and suppresses it, allowing code execution to proceed normally immediately after the with block."
          },
          {
            id: "q-py-ctx-2",
            question: "In a context manager created with @contextlib.contextmanager, where should resource cleanup code be placed?",
            options: [
              "Before the yield statement",
              "Inside a finally block immediately following the yield statement",
              "In the module's __del__ method",
              "In an except Exception block"
            ],
            correctIndex: 1,
            explanation: "Code before the yield statement runs in __enter__(). To ensure cleanup runs even if an exception occurs inside the with block, cleanup code must be placed inside a finally block after the yield."
          },
          {
            id: "q-py-ctx-3",
            question: "Which contextlib utility allows dynamically managing an arbitrary or variable number of context managers?",
            options: [
              "contextlib.suppress",
              "contextlib.ExitStack",
              "contextlib.redirect_stdout",
              "contextlib.nullcontext"
            ],
            correctIndex: 1,
            explanation: "contextlib.ExitStack allows programmatic entry and exit of a dynamic number of context managers, ensuring all are closed in reverse order regardless of exceptions."
          }
        ],
        badgeReward: "Resource Guardian",
        playgroundType: "context-manager"
      }
    ]
  }
];

fs.writeFileSync('C:/Users/susmi/Downloads/edxpro/scratch/py_ch1_ch2.json', JSON.stringify(CHAPTERS_DATA, null, 2));
console.log('Successfully generated Chapters 1 and 2.');
