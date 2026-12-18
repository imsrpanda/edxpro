const fs = require('fs');

const ch1_ch2 = JSON.parse(fs.readFileSync('C:/Users/susmi/Downloads/edxpro/scratch/py_ch1_ch2.json', 'utf8'));

const ch3 = {
  id: "oop-metaclasses-typing",
  number: 3,
  title: "Object-Oriented Mastery, Metaclasses & Typing",
  subtitle: "Multiple inheritance MRO, descriptors, __slots__, metaclasses and modern static typing with Pydantic",
  description: "Master advanced object-oriented design and metaprogramming in Python: C3 Linearization algorithm, descriptor protocols, memory saving with __slots__, metaclass class construction, and strict static type contracts with Pydantic v2.",
  level: "Advanced",
  iconName: "Shield",
  color: "#38bdf8",
  gradient: "from-sky-500 to-indigo-600",
  topics: [
    {
      id: "oop-multiple-inheritance-mro",
      title: "Multiple Inheritance, C3 Linearization Algorithm & super()",
      subtitle: "Diamond inheritance resolution, cooperative super() calls and MRO traversal",
      chapterId: "oop-metaclasses-typing",
      level: "Advanced",
      estimatedMinutes: 22,
      summary: "Demystify Python's multiple inheritance: The diamond problem, why super() does not simply call the parent class, and how the C3 Linearization algorithm constructs a deterministic Method Resolution Order (Class.__mro__).",
      realWorldScenarioTitle: "The Duplicate Logging Bug in Diamond Multiple Inheritance",
      realWorldScenarioDescription: "A microservice framework had classes AuditedService and AuthenticatedService inheriting from BaseService. A combined PaymentService called BaseService.handle() directly in both subclasses, causing every payment to charge and log twice. Refactoring to cooperative super() resolved the diamond call order correctly.",
      mentalModelAnalogy: "super() is not a pointer to your parent; it is an elevator button taking you to the next floor along the building's predetermined floor directory (the MRO sequence).",
      underTheHoodNotes: [
        "Python resolves method calls using the C3 Linearization algorithm (PEP 275), ensuring monotonic precedence and local precedence order.",
        "Inspect the resolution chain anytime using 'Class.__mro__' or 'Class.mro()'.",
        "super() is dynamic: In 'super().method()', Python looks up the class AFTER the current class in the caller instance's MRO.",
        "For multiple inheritance to work cooperatively, all classes in the hierarchy must use super() with consistent signature arguments (**kwargs).",
        "Violating C3 consistency constraints raises 'TypeError: Cannot create a consistent method resolution order (MRO)'."
      ],
      keyTakeaways: [
        "Always use super() instead of hardcoded ParentClass.method(self) to support cooperative multiple inheritance.",
        "Inspect MyClass.__mro__ when debugging unexpected method override execution orders.",
        "Use mixins (small classes providing single orthogonal capabilities) rather than deep multi-level inheritance trees.",
        "Pass **kwargs down cooperative super() chains so mixins can accept custom arguments safely."
      ],
      codeSample: {
        title: "Cooperative Multiple Inheritance with super() & MRO Inspection",
        description: "Solving diamond inheritance using cooperative super calls and kwargs forwarding.",
        language: "python",
        code: `class BaseService:
    def execute(self, **kwargs):
        print("  🟢 BaseService.execute()")

class AuditingMixin(BaseService):
    def execute(self, **kwargs):
        print("  📋 [AUDIT] Logging transaction initiation...")
        super().execute(**kwargs) # Delegates to next in MRO
        print("  📋 [AUDIT] Transaction verified.")

class MetricsMixin(BaseService):
    def execute(self, **kwargs):
        print("  ⏱️ [METRICS] Starting latency timer...")
        super().execute(**kwargs) # Delegates to next in MRO
        print("  ⏱️ [METRICS] Latency recorded: 12ms")

# Diamond Inheritance: PaymentService combines both mixins
class PaymentService(AuditingMixin, MetricsMixin):
    def execute(self, **kwargs):
        print("🚀 PaymentService processing order:")
        super().execute(**kwargs)

# Inspect the C3 Method Resolution Order
print("Method Resolution Order (MRO):")
for idx, cls in enumerate(PaymentService.__mro__):
    print(f"  {idx}: {cls.__name__}")

# Run cooperative execution
service = PaymentService()
service.execute()`
      },
      quiz: [
        {
          id: "q-py-mro-1",
          question: "What algorithm does Python use to determine the Method Resolution Order (MRO) in multiple inheritance?",
          options: [
            "Depth-First Search (DFS)",
            "Breadth-First Search (BFS)",
            "C3 Linearization Algorithm",
            "Dijkstra's Shortest Path Algorithm"
          ],
          correctIndex: 2,
          explanation: "Python 2.3+ adopted the C3 Linearization algorithm, which guarantees monotonicity (subclasses appear before superclasses) and preserves local precedence order."
        },
        {
          id: "q-py-mro-2",
          question: "In Python, what does calling 'super().action()' actually do?",
          options: [
            "It calls the immediate parent class listed first in the class header",
            "It searches for 'action' starting from the class immediately following the current class in the instance's MRO",
            "It resets the object to its default state",
            "It calls the global function named action"
          ],
          correctIndex: 1,
          explanation: "super() is dynamic and context-aware. It locates the current class in the instance's MRO chain and begins searching for the requested method in the next class in that sequence."
        },
        {
          id: "q-py-mro-3",
          question: "What happens if you define a class inheritance structure that violates the C3 monotonicity constraint?",
          options: [
            "Python guesses a random resolution order",
            "Python raises a TypeError at class definition time: 'Cannot create a consistent method resolution order'",
            "It compiles but causes segmentation faults at runtime",
            "It silently ignores the second base class"
          ],
          correctIndex: 1,
          explanation: "If C3 cannot linearize the class hierarchy without violating local precedence or monotonicity, CPython raises a TypeError immediately when the class is defined."
        }
      ],
      badgeReward: "MRO Architecture Master",
      playgroundType: "mro-visualizer"
    },
    {
      id: "descriptors-slots-optimization",
      title: "Descriptors, Properties & __slots__ Memory Optimization",
      subtitle: "__get__, __set__, eliminating __dict__ overhead and property internals",
      chapterId: "oop-metaclasses-typing",
      level: "Advanced",
      estimatedMinutes: 24,
      summary: "Master Python's descriptor protocol: The machinery powering @property, methods, and ORMs. Learn how __get__, __set__, and __delete__ intercept attribute access, and how __slots__ eliminates the 150-byte per-instance __dict__ overhead for millions of objects.",
      realWorldScenarioTitle: "The 10-Million Object RAM Outage Fixed by __slots__",
      realWorldScenarioDescription: "A geospatial application loaded 10 million GPS Coordinate(lat, lon) objects into memory, consuming 1.6GB of RAM and crashing the server. By adding '__slots__ = (\"lat\", \"lon\")' to the class, memory dropped to 480MB (a 70% reduction) because Python eliminated the internal __dict__ per object.",
      mentalModelAnalogy: "A regular Python object is a house with an infinite junk drawer (__dict__) where you can throw any attribute at runtime. __slots__ is an organized flight cockpit: Every gauge has a fixed, dedicated slot in memory with zero wasted drawer space.",
      underTheHoodNotes: [
        "A descriptor is any class defining __get__(), __set__(), or __delete__().",
        "Data descriptors define __set__() (or __delete__()) and take precedence over the instance's __dict__; Non-data descriptors only define __get__() (like standard methods).",
        "Attribute lookup order: 1) Class data descriptor, 2) Instance __dict__, 3) Class non-data descriptor, 4) Class attribute, 5) __getattr__().",
        "By default, every Python instance stores attributes in a private __dict__ dictionary (100-150 bytes overhead per object).",
        "__slots__ reserves a fixed array of pointers directly in the C struct, eliminating __dict__ and __weakref__ unless explicitly included."
      ],
      keyTakeaways: [
        "Use __slots__ for lightweight data classes instantiated millions of times to reduce memory usage by 60-75%.",
        "The '@property' decorator is simply Python's built-in data descriptor.",
        "Descriptors are defined at the CLASS level, but their __get__ and __set__ methods receive the INSTANCE as an argument.",
        "Be cautious with __slots__ in inheritance: subclasses must declare __slots__ too or they will inherit an instance __dict__."
      ],
      codeSample: {
        title: "Building a Validated Descriptor & Benchmarking __slots__ Memory",
        description: "Implementing bounded float descriptor and comparing instance byte sizes.",
        language: "python",
        code: `import sys

# 1. Custom Reusable Data Descriptor with Type & Range Validation
class BoundedFloat:
    def __init__(self, min_val: float, max_val: float):
        self.min_val = min_val
        self.max_val = max_val

    def __set_name__(self, owner, name):
        # Automatically captures attribute name (e.g., 'latitude')
        self.private_name = f"_{name}"

    def __get__(self, instance, owner):
        if instance is None:
            return self # Accessed from Class, return descriptor
        return getattr(instance, self.private_name, 0.0)

    def __set__(self, instance, value):
        val = float(value)
        if not (self.min_val <= val <= self.max_val):
            raise ValueError(f"Value {val} out of range [{self.min_val}, {self.max_val}]")
        setattr(instance, self.private_name, val)

# 2. Comparing Standard Class vs __slots__ Memory Overhead
class CoordinateStandard:
    lat = BoundedFloat(-90.0, 90.0)
    lon = BoundedFloat(-180.0, 180.0)
    def __init__(self, lat, lon):
        self.lat = lat
        self.lon = lon

class CoordinateSlots:
    __slots__ = ("_lat", "_lon") # Eliminates __dict__!
    lat = BoundedFloat(-90.0, 90.0)
    lon = BoundedFloat(-180.0, 180.0)
    def __init__(self, lat, lon):
        self.lat = lat
        self.lon = lon

std_point = CoordinateStandard(12.9716, 77.5946)
slots_point = CoordinateSlots(12.9716, 77.5946)

# Memory comparison
std_size = sys.getsizeof(std_point) + sys.getsizeof(std_point.__dict__)
slots_size = sys.getsizeof(slots_point) # No __dict__!

print(f"Standard instance + __dict__: {std_size} bytes")
print(f"Slots instance (zero __dict__): {slots_size} bytes ({100 - (slots_size/std_size)*100:.1f}% RAM reduction!)")`
      },
      quiz: [
        {
          id: "q-py-desc-1",
          question: "What is the primary difference between a Data Descriptor and a Non-Data Descriptor in Python?",
          options: [
            "Data descriptors store binary data, non-data descriptors store text",
            "Data descriptors implement __set__() or __delete__() and take precedence over the instance __dict__; non-data descriptors only implement __get__()",
            "Data descriptors can only be used with numbers",
            "Non-data descriptors are deprecated"
          ],
          correctIndex: 1,
          explanation: "A data descriptor implements __set__() or __delete__(). When accessing an attribute, Python checks class data descriptors BEFORE the instance's __dict__, whereas non-data descriptors (only __get__()) yield to the instance __dict__."
        },
        {
          id: "q-py-desc-2",
          question: "Why does declaring '__slots__' in a class reduce memory consumption significantly?",
          options: [
            "It deletes all class methods",
            "It prevents CPython from creating a dynamic '__dict__' dictionary for each instance, storing attributes in fixed C struct pointers",
            "It enables gzip compression on all strings",
            "It moves the object into CPU registers"
          ],
          correctIndex: 1,
          explanation: "Normally, each Python instance creates a dynamic dictionary (__dict__) to allow arbitrary attribute assignments at runtime. __slots__ replaces the dictionary with a compact fixed-size array of pointers."
        },
        {
          id: "q-py-desc-3",
          question: "What does the '__set_name__(self, owner, name)' descriptor method do?",
          options: [
            "It sets the operating system process name",
            "It is invoked automatically at class creation time, telling the descriptor the name of the attribute it was assigned to",
            "It changes the class name dynamically",
            "It renames the module"
          ],
          correctIndex: 1,
          explanation: "Introduced in Python 3.6 (PEP 487), __set_name__ is called when the owner class is constructed, passing the attribute name string so descriptors know which private variable name to manage without manual strings."
        }
      ],
      badgeReward: "Descriptor Architect",
      playgroundType: "descriptor-lab"
    },
    {
      id: "metaclasses-init-subclass",
      title: "Metaclasses, __init_subclass__ & Class Construction",
      subtitle: "The type metaclass, class factories, registration patterns and PEP 487 ergonomics",
      chapterId: "oop-metaclasses-typing",
      level: "Masterclass",
      estimatedMinutes: 24,
      summary: "Explore the deepest layer of Python's object model: Metaclasses (classes that create classes). Understand the class creation lifecycle (metaclass.__prepare__ -> type.__new__ -> type.__init__), how ORMs and frameworks register models, and when to use modern PEP 487 __init_subclass__ instead of heavy metaclasses.",
      realWorldScenarioTitle: "The Automated Plugin Registry in an API Gateway",
      realWorldScenarioDescription: "An API gateway needed third-party developers to write plugins that automatically register their endpoints, validate route schemas, and bind authentication rules upon import. Using __init_subclass__ allowed plugins to auto-register cleanly without requiring developers to register classes in manual configuration files.",
      mentalModelAnalogy: "If an object is a toy made of plastic, a class is the steel mold that shapes the toy. A metaclass is the blacksmith that crafts the steel mold.",
      underTheHoodNotes: [
        "In Python, classes are themselves instances of metaclasses: 'type(MyClass) is type' by default.",
        "The class creation pipeline executes: 1) Metaclass.__prepare__() -> returns namespace dict, 2) Class body executes in that namespace, 3) Metaclass.__new__() creates the class object, 4) Metaclass.__init__() initializes it.",
        "PEP 487 introduced '__init_subclass__(cls, **kwargs)': It runs whenever a class is subclassed, providing 90% of metaclass power with zero metaclass conflict headaches.",
        "Multiple inheritance involving classes with different metaclasses raises 'TypeError: metaclass conflict' unless a unified child metaclass is created.",
        "Metaclasses power major frameworks: Django ORM models, Pydantic v1 BaseModels, and SQLAlchemy declarative bases."
      ],
      keyTakeaways: [
        "Favor __init_subclass__ over custom metaclasses for plugin registration, schema validation, and class hook injection.",
        "Use custom metaclasses (__new__) when you need to intercept or modify the class namespace before the class object is allocated.",
        "Remember Tim Peters' famous quote: 'Metaclasses are deeper magic than 99% of users should ever worry about.'",
        "Keep class factories clean: validate invariants at class creation time so errors surface at import, not in production runtime."
      ],
      codeSample: {
        title: "Plugin Auto-Registration using Modern __init_subclass__ (PEP 487)",
        description: "Enforcing subclass validation and automated plugin registry with zero metaclass conflicts.",
        language: "python",
        code: `from typing import Type

class PaymentProviderPlugin:
    """Base class that automatically registers and validates all subclasses."""
    REGISTRY: dict[str, Type["PaymentProviderPlugin"]] = {}

    def __init_subclass__(cls, provider_id: str, is_active: bool = True, **kwargs):
        super().__init_subclass__(**kwargs)
        
        # Invariant validation at class creation time (module import)!
        if not provider_id or not provider_id.isupper():
            raise ValueError(f"Provider ID '{provider_id}' must be non-empty and UPPERCASE!")

        if provider_id in cls.REGISTRY:
            raise KeyError(f"Duplicate payment provider ID registered: '{provider_id}'")

        if is_active:
            cls.REGISTRY[provider_id] = cls
            print(f"🔌 [PLUGIN REGISTERED] '{provider_id}' mapped to {cls.__name__}")

    def process_charge(self, amount: float) -> str:
        raise NotImplementedError

# Subclasses register automatically at definition time!
class StripePlugin(PaymentProviderPlugin, provider_id="STRIPE"):
    def process_charge(self, amount: float) -> str:
        return f"Charging \${amount:.2f} via Stripe API"

class PayPalPlugin(PaymentProviderPlugin, provider_id="PAYPAL"):
    def process_charge(self, amount: float) -> str:
        return f"Redirecting to PayPal for \${amount:.2f}"

# Verify active registry
print(f"\\nTotal active providers in registry: {len(PaymentProviderPlugin.REGISTRY)}")
for key, plugin_cls in PaymentProviderPlugin.REGISTRY.items():
    print(f"  - Key: {key} -> {plugin_cls()}")`
      },
      quiz: [
        {
          id: "q-py-meta-1",
          question: "What is the default metaclass of all standard classes in Python 3?",
          options: [
            "object",
            "type",
            "meta",
            "ClassFactory"
          ],
          correctIndex: 1,
          explanation: "In Python, 'type' is the default metaclass. Just as normal instances are created by calling their class, classes themselves are instances of 'type' (isinstance(MyClass, type) is True)."
        },
        {
          id: "q-py-meta-2",
          question: "Why was '__init_subclass__' introduced in Python 3.6 (PEP 487)?",
          options: [
            "To replace decorators",
            "To provide a clean, simple hook for class customization and registration without needing complex metaclasses or risking metaclass conflicts",
            "To speed up integer addition",
            "To make all classes abstract"
          ],
          correctIndex: 1,
          explanation: "PEP 487 introduced __init_subclass__ so parent classes can customize, inspect, and register subclasses upon definition without the ceremony, syntax hurdles, or multiple inheritance conflicts of custom metaclasses."
        },
        {
          id: "q-py-meta-3",
          question: "When does the code inside '__init_subclass__' execute?",
          options: [
            "When an instance of the subclass is initialized (__init__)",
            "At module import time, immediately when the subclass definition is executed by CPython",
            "When the garbage collector runs",
            "When the process exits"
          ],
          correctIndex: 1,
          explanation: "__init_subclass__ runs at class creation time (when the class statement is evaluated during module import), allowing compile-time-like validation of class structures before any instances exist."
        }
      ],
      badgeReward: "Metaclass Alchemist",
      playgroundType: "metaclass-builder"
    },
    {
      id: "static-typing-protocols-pydantic",
      title: "Static Typing, Generics, Protocols & Pydantic v2",
      subtitle: "Nominal vs structural subtyping, TypeVar, Protocol, and Rust-powered serialization",
      chapterId: "oop-metaclasses-typing",
      level: "Advanced",
      estimatedMinutes: 24,
      summary: "Bridge Python's dynamic runtime with modern static type verification: Nominal vs structural subtyping (typing.Protocol / duck typing at type-check time), type narrowing with TypeGuard, and high-throughput serialization and validation using Pydantic v2's Rust core (pydantic-core).",
      realWorldScenarioTitle: "The Undetected Type Error That Cost \$1.2 Million in Currency Conversion",
      realWorldScenarioDescription: "An internal financial endpoint accepted 'amount' as a string '\"100\"' instead of float 100.0. A mathematical formula concatenated strings instead of multiplying numbers, generating corrupted customer invoices. Adopting Pydantic v2 and strict Mypy type-checking caught all type mismatch regressions in CI.",
      mentalModelAnalogy: "Nominal typing (ABC) is checking a person's driver's license (must explicitly extend the class). Structural typing (Protocol) is asking them to drive a car: If they can steer, accelerate, and brake (implements methods), they are a driver regardless of their license.",
      underTheHoodNotes: [
        "Python typing is erased at runtime (unless using tools that inspect __annotations__ like Pydantic).",
        "typing.Protocol implements structural subtyping (PEP 544): Classes don't need to inherit from the Protocol; matching method signatures is sufficient.",
        "@runtime_checkable allows isinstance(obj, MyProtocol) checks against Protocol classes at runtime.",
        "Pydantic v2 completely rewrote its validation engine in Rust (pydantic-core), achieving 5x-50x faster serialization and validation than Pydantic v1.",
        "Use TypeVar with bounds or PEP 695 type parameters to enforce strict relationship contracts between inputs and outputs."
      ],
      keyTakeaways: [
        "Use typing.Protocol for duck-typed interfaces across independent packages without shared class hierarchies.",
        "Use Pydantic v2 for parsing, validating, and serializing external JSON/HTTP payloads.",
        "Run Mypy or Pyright in CI with strict mode enabled to guarantee type safety before release.",
        "Avoid using 'Any'; use 'object' if values are untyped, forcing callers to narrow types before operating on them."
      ],
      codeSample: {
        title: "Structural Protocols & Pydantic v2 Serialization Validation",
        description: "Implementing structural typing and high-speed schema validation with Pydantic.",
        language: "python",
        code: `from typing import Protocol, runtime_checkable
from pydantic import BaseModel, Field, EmailStr, PositiveFloat

# 1. Structural Subtyping with Protocol (Duck Typing for Type Checkers)
@runtime_checkable
class Notifier(Protocol):
    def send_alert(self, message: str) -> bool:
        """Any class with this exact signature satisfies the Protocol!"""
        ...

class SlackService:
    # Does NOT inherit from Notifier! Satisfies Protocol structurally.
    def send_alert(self, message: str) -> bool:
        print(f"💬 [SLACK] {message}")
        return True

def dispatch_notification(service: Notifier, msg: str):
    service.send_alert(msg)

slack = SlackService()
print(f"Is SlackService a Notifier? {isinstance(slack, Notifier)}") # True!
dispatch_notification(slack, "Server CPU at 95%!")

# 2. Pydantic v2 Validated Data Model (Backed by Rust pydantic-core)
class UserRegistrationPayload(BaseModel):
    user_id: str = Field(..., min_length=3, max_length=20)
    email: EmailStr
    initial_balance: PositiveFloat = 10.0

# Parsing raw JSON with automatic validation
valid_raw_data = {"user_id": "alice_dev", "email": "alice@edxpro.in", "initial_balance": 150.0}
user = UserRegistrationPayload.model_validate(valid_raw_data)
print(f"\\n✅ Validated User: {user.user_id} ({user.email}) -> \${user.initial_balance:.2f}")
print(f"JSON Export: {user.model_dump_json()}")`
      },
      quiz: [
        {
          id: "q-py-type-1",
          question: "What is the key difference between an Abstract Base Class (ABC) and a Protocol in Python?",
          options: [
            "ABCs are faster than Protocols",
            "ABCs require explicit nominal inheritance (class MyClass(MyABC)), whereas Protocols support structural duck typing without inheritance",
            "Protocols cannot have methods",
            "ABCs are deprecated in Python 3.12"
          ],
          correctIndex: 1,
          explanation: "ABCs enforce nominal subtyping: a class must explicitly inherit from the ABC. Protocols (PEP 544) enforce structural subtyping: any class that implements the required methods and signatures automatically satisfies the protocol without inheriting from it."
        },
        {
          id: "q-py-type-2",
          question: "Why is Pydantic v2 significantly faster than Pydantic v1?",
          options: [
            "It disabled validation completely",
            "Its core validation and serialization logic was rewritten in Rust (pydantic-core)",
            "It only works on Linux",
            "It compiles Python into Java bytecode"
          ],
          correctIndex: 1,
          explanation: "Pydantic v2 moved the entire validation and JSON serialization engine into a compiled Rust library called pydantic-core, yielding speed improvements of up to 5x-50x over the pure Python v1 implementation."
        },
        {
          id: "q-py-type-3",
          question: "What does decorating a Protocol class with '@runtime_checkable' allow you to do?",
          options: [
            "It turns off static type checking",
            "It enables runtime isinstance() and issubclass() checks against the Protocol based on method presence",
            "It compiles the protocol to C",
            "It makes all attributes public"
          ],
          correctIndex: 1,
          explanation: "@runtime_checkable inspects objects at runtime: calling isinstance(obj, MyProtocol) checks whether the object defines the callable attributes declared in the protocol."
        }
      ],
      badgeReward: "Type System Specialist",
      playgroundType: "typing-protocol"
    }
  ]
};

console.log('Chapter 3 compiled.');
fs.writeFileSync('C:/Users/susmi/Downloads/edxpro/scratch/py_ch3.json', JSON.stringify(ch3, null, 2));
