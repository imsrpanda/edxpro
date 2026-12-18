import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  'static-vs-dynamic-tsc': {
    title: 'The Warehouse Shipping Label & Erased Syntax 📦',
    emoji: '📦',
    tagline: 'Why TypeScript inspects every box in the warehouse, then peels off the labels before the truck leaves.',
    storyScenario: 'Imagine an automated logistics warehouse. In plain JavaScript, you throw uninspected boxes onto a truck and only discover a broken vase when the customer opens it on delivery (runtime crash: Cannot read properties of undefined). In TypeScript, every box gets a precise shipping label (types). High-speed scanners verify destination addresses and weight limits at the loading dock. But right before the truck pulls onto the highway, the shipping labels are cleanly peeled off (Erased Syntax)! The delivery truck (the browser or Node.js) runs at maximum speed carrying only lightweight JavaScript with zero runtime drag.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ JAVASCRIPT SILENT DISASTER AT RUNTIME:
function processOrder(user) {
  // Developer typo: user.adress instead of user.address
  const shippingCity = user.adress.city; // 💥 TypeError in production checkout!
  shipProduct(shippingCity);
}

processOrder({ id: '1', address: { city: 'Berlin' } });`,
      description: 'Without static types, typos and shape mismatches pass through build systems silently and only blow up in front of live customers.'
    },
    theSolution: {
      codeSnippet: `// ✅ TYPESCRIPT DESIGN-TIME INTERCEPT:
interface UserAccount {
  id: string;
  address: { city: string; zip: string };
}

function processOrder(user: UserAccount) {
  // IDE red squiggly: Property 'adress' does not exist on type 'UserAccount'.
  // Did you mean 'address'?
  const shippingCity = user.address.city; // 🛡️ Compile-time guarantee!
  shipProduct(shippingCity);
}`,
      description: 'TypeScript inspects contracts at the exact keystroke, catching bugs before code ever reaches tests, staging, or production.'
    },
    visualSteps: [
      { label: '1. Code Authored', sublabel: 'Types & interfaces written in .ts', accent: 'blue' },
      { label: '2. Static Type Check', sublabel: 'AST verified by tsc compiler', accent: 'indigo' },
      { label: '3. Type Erasure', sublabel: 'All types stripped completely', accent: 'sky' },
      { label: '4. Pure JS Executed', sublabel: 'Zero runtime performance overhead', accent: 'blue' }
    ],
    realLifeExamples: [
      { icon: '🛒', title: 'Checkout Workflows', desc: 'Prevents customer checkout crashes from missing payload fields.' },
      { icon: '🏦', title: 'Financial Engines', desc: 'Guarantees currency math cannot accidentally mix cents with dollars.' },
      { icon: '👥', title: 'Team Collaboration', desc: 'Acts as living documentation that never goes out of date.' },
      { icon: '🚀', title: 'Refactoring Confidence', desc: 'Renaming a property across 400 files in 1 click without fear.' }
    ],
    teachingTakeaway: 'TypeScript works for you at design time so you can sleep peacefully when your code runs in production.'
  },

  'any-unknown-never-void': {
    title: 'The Black Hole (any) vs The Sealed Customs Vault (unknown) 🛂',
    emoji: '🛂',
    tagline: 'Why unknown guards your borders while any opens an unmonitored backdoor.',
    storyScenario: 'Imagine a high-security international border. An "any" passport is a diplomatic pass that completely turns off all X-ray scanners, body searches, and metal detectors—anything can slip through, including live bombs (runtime crashes)! An "unknown" passport is a sealed cargo crate: border agents refuse to let it pass into the country until the owner opens the lock and verifies the contents (type narrowing). And "never" is an impenetrable titanium wall: nothing can ever cross it.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE DANGEROUS 'any' SMUGGLER:
function parseApiResponse(json: string): any {
  return JSON.parse(json);
}

const res = parseApiResponse('{"user": "Alex"}');
// Compiles with 0 warnings! But crashes production with TypeError!
console.log(res.profile.avatar.url);`,
      description: 'Using any turns off the TypeScript compiler completely, re-introducing all of JavaScript’s runtime fragility.'
    },
    theSolution: {
      codeSnippet: `// ✅ THE SECURE 'unknown' CUSTOMS CHECK:
function parseApiResponse(json: string): unknown {
  return JSON.parse(json);
}

const payload = parseApiResponse('{"user": "Alex"}');
// Error: Object is of type 'unknown'. (Blocked at border!)
// console.log(payload.user);

// Must perform customs inspection (narrowing):
if (typeof payload === 'object' && payload !== null && 'user' in payload) {
  console.log((payload as { user: string }).user); // Safe!
}`,
      description: 'unknown forces you to prove what the data is before accessing properties, converting dynamic payloads into safe contracts.'
    },
    visualSteps: [
      { label: '1. Unknown Inbound', sublabel: 'Payload arrives from network', accent: 'slate' },
      { label: '2. Inspection Barrier', sublabel: 'Direct access blocked by compiler', accent: 'rose' },
      { label: '3. Type Narrowing', sublabel: 'typeof / in / type guard check', accent: 'blue' },
      { label: '4. Safe Operation', sublabel: 'Compiler unlocks typed access', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🌐', title: 'Third-Party Webhooks', desc: 'Safely handling unverified incoming payload bodies.' },
      { icon: '💾', title: 'localStorage Data', desc: 'Guards against corrupted or manipulated browser cache items.' },
      { icon: '🔌', title: 'Plugin Systems', desc: 'Isolates untrusted user extensions from crashing the host app.' },
      { icon: '🛡️', title: 'Exhaustive Checks', desc: 'Using never to ensure every switch branch is addressed.' }
    ],
    teachingTakeaway: 'Ban any in production; use unknown whenever data origin cannot be verified at compile time.'
  },

  'union-types-discriminated-unions': {
    title: 'The Tagged Dispatcher: Police, Fire & Medical 🚑',
    emoji: '🚑',
    tagline: 'Why discriminated unions eliminate impossible states by design.',
    storyScenario: 'At 911 dispatch, when an emergency arrives, you never ask for a generic "EmergencyVehicle" that simultaneously has fire hoses, handcuffs, and a defibrillator (optional property soup). Instead, each vehicle has a prominent rooftop tag: "POLICE", "FIRE", or "AMBULANCE". When the dispatcher sees "FIRE", they know with 100% certainty there is a 100-foot ladder and high-pressure pump. No guessing, no null checks!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ OPTIONAL PROPERTY SOUP (Impossible States):
interface PaymentRequest {
  type: string;
  cardNumber?: string;
  paypalEmail?: string;
  walletAddress?: string;
}
// Problem: Can create invalid state with NO payment details at all!
const broken: PaymentRequest = { type: 'card' }; // Missing cardNumber!`,
      description: 'Lumping all fields into one object with optional ? flags allows impossible states and requires endless defensive checks.'
    },
    theSolution: {
      codeSnippet: `// ✅ DISCRIMINATED UNION (Tagged Precision):
type Payment = 
  | { type: 'card'; cardNumber: string; cvv: string }
  | { type: 'paypal'; email: string }
  | { type: 'crypto'; address: string };

function pay(p: Payment) {
  switch (p.type) {
    case 'card':
      console.log(p.cardNumber); // Guaranteed!
      break;
    case 'paypal':
      console.log(p.email); // Guaranteed!
      break;
  }
}`,
      description: 'A single literal tag (type) partitions the union, guaranteeing exact properties are present for each branch.'
    },
    visualSteps: [
      { label: '1. Union Dispatched', sublabel: 'Variant arrives with discriminant tag', accent: 'blue' },
      { label: '2. Tag Evaluated', sublabel: 'Switch or if checks the tag property', accent: 'indigo' },
      { label: '3. Scope Partitioned', sublabel: 'Compiler narrows to exact variant', accent: 'sky' },
      { label: '4. Safe Access', sublabel: 'Properties guaranteed without null checks', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📊', title: 'Redux / Flux Actions', desc: 'Type-safe action dispatchers and reducer handlers.' },
      { icon: '📡', title: 'Async States', desc: '{ status: "loading" } vs { status: "success", data }.' },
      { icon: '💳', title: 'Checkout Gateways', desc: 'Credit card vs Apple Pay vs Klarna installments.' },
      { icon: '🎮', title: 'Game Entities', desc: 'Player vs NPC vs Projectile state modeling.' }
    ],
    teachingTakeaway: 'Make impossible states unrepresentable using Discriminated Unions.'
  },

  'satisfies-operator-validation': {
    title: 'The Blueprint Inspector (satisfies) vs The Mask (annotation) 🎨',
    emoji: '🎨',
    tagline: 'Validate your data against a contract without erasing specific literal values.',
    storyScenario: 'Imagine ordering a bespoke car. You hand the factory a checklist: "Must satisfy Roadway Safety Standards (satisfies CarStandards)". The inspector stamps your sheet: "Passed!". But you still get your custom Ferrari in Ruby Red with twin turbos. If you used a rigid type annotation (const car: CarStandards), the factory would wipe off the ruby paint and hand you a generic gray fleet sedan labeled "STANDARD CAR" (widened type).',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ WIDENED TYPE ANNOTATION (Loses Specifics):
type Color = string | [number, number, number];

const palette: Record<string, Color> = {
  primary: '#3178C6',
  accent: [255, 120, 0]
};

// Error! TypeScript widened primary to (string | [number, number, number])!
// palette.primary.toUpperCase(); // Blocked by compiler!`,
      description: 'Type annotations force variables to widen to the declared contract, destroying specific string and array literal awareness.'
    },
    theSolution: {
      codeSnippet: `// ✅ MODERN 'satisfies' (Validates + Preserves Specifics):
const palette = {
  primary: '#3178C6',
  accent: [255, 120, 0]
} satisfies Record<string, Color>;

// Works flawlessly! TypeScript knows primary is definitely a string:
console.log(palette.primary.toUpperCase()); // '#3178C6'
// And accent is definitely a tuple:
console.log(palette.accent[0]); // 255`,
      description: 'The satisfies operator verifies compatibility with the contract while retaining the exact inferred structure for autocomplete.'
    },
    visualSteps: [
      { label: '1. Define Contract', sublabel: 'Target shape or record defined', accent: 'slate' },
      { label: '2. Apply satisfies', sublabel: 'Expression checked against contract', accent: 'blue' },
      { label: '3. Conformity Checked', sublabel: 'Typos and missing keys flagged', accent: 'indigo' },
      { label: '4. Literals Preserved', sublabel: 'Exact types preserved for callers', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎨', title: 'Design System Palettes', desc: 'Validates color scales without losing exact hex codes.' },
      { icon: '🗺️', title: 'Routing Configurations', desc: 'Checks path formats while preserving exact route literals.' },
      { icon: '⚙️', title: 'Environment Configs', desc: 'Validates port numbers and URLs without union ambiguity.' },
      { icon: '📦', title: 'Package Manifests', desc: 'Ensures semver conformity while remembering exact versions.' }
    ],
    teachingTakeaway: 'Use satisfies when you need to validate a structure without widening its inferred type.'
  },

  'runtime-validation-zod': {
    title: 'The Fake Passport Stamp vs Biometric Customs Scanner 🛂',
    emoji: '🛂',
    tagline: 'Why "as User" is a dangerous rubber stamp & how Zod guards real network boundaries.',
    storyScenario: 'Writing "const user = (await res.json()) as User" is like stamping a fake passport yourself with a toy rubber stamp. You might fool your local mirror (your IDE), but when you hit the actual international border checkpoint (the real-world network response), the border scanner does not care what rubber stamp you used! If the server returned { error: 500 }, your app crashes with Cannot read properties of undefined. Zod is the official biometric customs scanner: it physically verifies luggage and passengers at runtime before issuing an authentic clearance certificate (z.infer<T>).',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE BLIND CASTING TRAP (Zero Runtime Protection):
async function loadUserData() {
  const res = await fetch('/api/user');
  // TypeScript erases 'as UserProfile' completely!
  const user = (await res.json()) as { id: string; avatarUrl: string };

  // 💥 In production: server renamed field to 'profilePicture'!
  // user.avatarUrl is undefined -> crashes the user's dashboard!
  return user.avatarUrl.trim();
}`,
      description: 'Blind type assertions tell the compiler to shut up, but provide 0% runtime verification against unexpected or corrupted API responses.'
    },
    theSolution: {
      codeSnippet: `// ✅ THE RUNTIME VALIDATION BRIDGE (Zod + z.infer):
import { z } from 'zod';

const UserSchema = z.object({
  id: z.string().uuid(),
  avatarUrl: z.string().url()
});

type UserProfile = z.infer<typeof UserSchema>;

async function loadUserData(): Promise<UserProfile> {
  const res = await fetch('/api/user');
  const raw: unknown = await res.json();

  // 🛡️ Intercepted & verified at runtime + compile-time safe!
  return UserSchema.parse(raw);
}`,
      description: 'Schema validators parse unknown runtime data at the network boundary and automatically derive static TypeScript types with zero duplication.'
    },
    visualSteps: [
      { label: '1. Define Zod Schema', sublabel: 'Single source of truth', accent: 'blue' },
      { label: '2. Infer Static Type', sublabel: 'z.infer<typeof Schema>', accent: 'indigo' },
      { label: '3. Parse Network Data', sublabel: 'Runtime boundary validation', accent: 'sky' },
      { label: '4. Pure Safe Code', sublabel: 'Zero unexpected crash risks', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🌐', title: 'REST & GraphQL APIs', desc: 'Validates server payloads against breaking schema drift.' },
      { icon: '💾', title: 'Local Storage State', desc: 'Prevents corrupted browser cache from crashing the app on startup.' },
      { icon: '📝', title: 'User Input Forms', desc: 'Provides instant client-side validation with localized error messages.' },
      { icon: '⚡', title: 'Server Actions & RPC', desc: 'Secures full-stack boundaries without redundant manual validators.' }
    ],
    teachingTakeaway: 'Never use "as Type" on external network payloads. Validate with Zod at runtime and infer your static types with z.infer.'
  }
};

export function getStoryForTopic(topicId: string, topicTitle: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }

  return {
    title: `${topicTitle} In Plain English 💡`,
    emoji: '🔷',
    tagline: `Mastering ${topicTitle} with visual intuition and architectural precision.`,
    storyScenario: analogy || `Imagine engineering an enterprise TypeScript application where ${topicTitle} ensures strict type safety and zero runtime bugs.`,
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE FRAGILE APPROACH WITHOUT IT:
// Writing untyped or loosely-typed code that causes
// runtime crashes, incorrect assumptions, and difficult refactors.`,
      description: 'Without this architectural pattern, your application suffers from runtime surprises, missing compiler warnings, and regression risks.'
    },
    theSolution: {
      codeSnippet: `// ✅ THE TYPESCRIPT SOLUTION:
// Clean, declarative, type-safe implementation
// following modern TypeScript best practices.`,
      description: 'Modern TypeScript gives you compile-time contracts, inference, and guards that catch errors before execution.'
    },
    visualSteps: [
      { label: '1. Declare Contract', sublabel: 'Explicit types and interfaces', accent: 'blue' },
      { label: '2. Type Check', sublabel: 'Compiler validates all assignments', accent: 'indigo' },
      { label: '3. Control Flow', sublabel: 'Narrowing & branch verification', accent: 'sky' },
      { label: '4. Ship with Confidence', sublabel: 'Zero runtime type crashes', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏦', title: 'Financial Technology', desc: 'Ensures data accuracy during high-volume monetary transactions.' },
      { icon: '☁️', title: 'Cloud Infrastructure', desc: 'Types infrastructure as code and microservice RPC payloads.' },
      { icon: '📱', title: 'Cross-Platform Apps', desc: 'Shares common domain contracts between Web, iOS, and Android.' },
      { icon: '🧪', title: 'Continuous Integration', desc: 'Automated type checking stops regressions before deploy.' }
    ],
    teachingTakeaway: `Master the mental model of ${topicTitle} first. Syntax is easy to look up; architectural intuition is what separates senior engineers.`
  };
}
