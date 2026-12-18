import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  'standalone-components-era': {
    title: 'The Sovereign Citizen vs The Bureaucratic Customs Office 🛡️',
    emoji: '🛂',
    tagline: 'Why carrying a 400-page NgModule passport was madness, and how Standalone Components give freedom.',
    storyScenario: 'Imagine visiting a coffee shop where, before you can order a latte, you must register yourself, your cup, your barista, and your payment card at the Central City Hall Registry (NgModule) in triplicate. Standalone Components give you a smart passport: you carry your own dependencies and walk right into the cafe.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ LEGACY NGMODULE CEREMONY:
@NgModule({
  declarations: [UserProfileComponent, AvatarComponent, BadgeComponent],
  imports: [CommonModule, FormsModule, RouterModule, SharedUiModule],
  exports: [UserProfileComponent], // Forgot this? Silent runtime error!
})
export class UserFeatureModule {}`,
      description: 'You had to maintain giant module registries. If you forgot to export a component or import a module, your app failed silently or threw cryptic NG0203 errors.'
    },
    theSolution: {
      codeSnippet: `// ✅ MODERN STANDALONE FREEDOM:
@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, AvatarComponent],
  template: \`<app-avatar [user]="user()" />\`
})
export class UserProfileComponent {}`,
      description: 'The component is autonomous. It declares exactly what it needs right in its imports array. It can be lazy-loaded in a single line, and bundlers can tree-shake unused code cleanly.'
    },
    visualSteps: [
      { label: 'Autonomous Component', sublabel: 'standalone: true', accent: 'rose' },
      { label: 'Direct Dependencies', sublabel: 'imports: [Card, Button]', accent: 'purple' },
      { label: 'esbuild Tree-Shaking', sublabel: 'Zero dead bundle code', accent: 'cyan' },
      { label: 'Instant Lazy Chunk', sublabel: 'loadComponent()', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📦', title: 'Modular Furniture', desc: 'Each IKEA shelf has its own screws included; you don\'t need a town council permit to build it.' },
      { icon: '🚀', title: 'Single-File Microservices', desc: 'A microservice contains its own routing and logic without monolithic enterprise config.' },
      { icon: '📱', title: 'App Store Plugins', desc: 'Installing an app bundles all its assets without modifying the root OS registry.' },
      { icon: '🧩', title: 'LEGO Bricks', desc: 'Each brick snaps directly into another without requiring a central connector box.' }
    ],
    teachingTakeaway: 'Never let anyone convince you Angular requires complex setup. Standalone components work just like modern ES modules: declare your imports, write your template, and bootstrap.'
  },

  'content-projection-pipes-let': {
    title: 'The Picture Frame Mat & Sticky Note Calculator 🎨',
    emoji: '🖼️',
    tagline: 'Multi-slot <ng-content>, pure memoized transforms, and zero-boilerplate @let variables.',
    storyScenario: 'Imagine an upscale art frame with specialized cutouts: one slot for the exhibition title, one for the oil painting, and one for the artist signature. Meanwhile, on your desk is a sticky note (@let) where you multiply price by tax once, rather than re-multiplying the same numbers every time someone looks at the painting.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ CLUTTERED TEMPLATE & IMPURE COMPUTATIONS: -->
<!-- Duplicating complex formulas 5 times in HTML! -->
<p>Subtotal: {{ getPrice() * getQuantity() }}</p>
<p>Tax: {{ (getPrice() * getQuantity()) * 0.08 }}</p>
<p>Total: {{ (getPrice() * getQuantity()) * 1.08 }}</p>`,
      description: 'Without @let, developers either recalculated expensive expressions repeatedly in template bindings or polluted their TypeScript component class with duplicate getters.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ CLEAN @let & MULTI-SLOT PROJECTION: -->
<app-card>
  <h3 card-header>Executive Invoice</h3>
  <div card-body>
    @let subtotal = qty() * price();
    @let tax = subtotal * 0.08;
    <strong>Total: {{ (subtotal + tax) | currency:'USD' }}</strong>
  </div>
</app-card>`,
      description: 'Content projection gives clean component composition slots, while @let provides locally-scoped, strictly-typed template variables that evaluate once.'
    },
    visualSteps: [
      { label: 'Multi-Slot Matting', sublabel: '<ng-content select="...">', accent: 'rose' },
      { label: 'Inline Formula Note', sublabel: '@let total = qty() * price()', accent: 'purple' },
      { label: 'Pure Pipe Transform', sublabel: 'total | currency (Memoized)', accent: 'cyan' },
      { label: 'Pristine Clean DOM', sublabel: 'Zero duplicate computations', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏛️', title: 'Museum Exhibit Placard', desc: 'The frame provides the structure; curators insert artifact and placard into dedicated slots.' },
      { icon: '🧮', title: 'Receipt Printer', desc: 'Calculates tax once at checkout and prints it on the receipt subtotal.' },
      { icon: '🍱', title: 'Bento Box', desc: 'Pre-cut compartments for rice, sushi, and wasabi.' },
      { icon: '🎫', title: 'Concert Ticket', desc: 'Barcode, seat number, and performer name slot into a standardized ticket layout.' }
    ],
    teachingTakeaway: 'Use multi-slot content projection to build reusable UI layouts. Use @let to declare local template computations and keep component TypeScript classes lean.'
  },

  'rxjs-core-flattening-operators': {
    title: 'The Search Autocomplete vs Panic Checkout Button ⚡',
    emoji: '🚦',
    tagline: 'Why choosing between switchMap and exhaustMap prevents duplicate credit card charges.',
    storyScenario: 'At an airport self-service kiosk, you hit "Pay $500" for your ticket. The screen takes 2 seconds to authorize. In panic, you click the button 5 times! If the system used switchMap or mergeMap, it would charge your credit card 5 times! With exhaustMap, the system ignores all extra clicks until the first charge finishes.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE DANGEROUS DOUBLE-SUBMIT BUG:
// Using mergeMap or subscribe-in-subscribe:
onClick() {
  this.http.post('/api/charge', { amount: 500 }).subscribe();
  // User clicks 5 times -> 5 credit card charges!
}`,
      description: 'Without higher-order flattening operators, asynchronous network requests can overlap, duplicate financial transactions, or display outdated search results.'
    },
    theSolution: {
      codeSnippet: `// ✅ SURGICAL FLATTENING STRATEGIES:
// 1. Payment: exhaustMap ignores rapid clicks!
checkout$.pipe(
  exhaustMap(() => this.http.post('/pay', payload)),
  takeUntilDestroyed()
).subscribe();

// 2. Search: switchMap cancels stale keystrokes!
search$.pipe(
  debounceTime(300),
  switchMap(q => this.http.get('/search?q=' + q)),
  takeUntilDestroyed()
).subscribe();`,
      description: 'switchMap cancels old requests; exhaustMap ignores new ones; concatMap queues them in order; mergeMap runs them concurrently in parallel.'
    },
    visualSteps: [
      { label: 'Event Emitted', sublabel: 'Search keystroke or Pay button click', accent: 'rose' },
      { label: 'Flattening Strategy', sublabel: 'switchMap / exhaustMap / concatMap', accent: 'purple' },
      { label: 'Concurrency Control', sublabel: 'Cancel stale or Ignore duplicates', accent: 'cyan' },
      { label: 'takeUntilDestroyed', sublabel: 'Auto-unsubscribes on teardown', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '💳', title: 'Credit Card Swiper', desc: 'Once inserted, swiper ignores second cards until transaction finishes (exhaustMap).' },
      { icon: '🔍', title: 'Google Search Bar', desc: 'Typing "Ang" then "Angular" discards "Ang" results immediately (switchMap).' },
      { icon: '📤', title: 'File Upload Queue', desc: 'Uploads 5 heavy photos strictly one-by-one in sequence (concatMap).' },
      { icon: '👥', title: 'Group Chat Sync', desc: 'Fetches avatars for 10 friends in parallel concurrently (mergeMap).' }
    ],
    teachingTakeaway: 'Always ask: "If the user triggers this event again while one is in flight, should I cancel the old one (switchMap), ignore the new one (exhaustMap), or queue it (concatMap)?"'
  },

  'signals-core-primitives': {
    title: 'The Excel Spreadsheet Formula vs The Hyperactive Security Guard ⚡',
    emoji: '📊',
    tagline: 'Why polling 500 rooms 60 times a second is wasteful, and how Signals recalculate on demand.',
    storyScenario: 'In an office building, a security guard (Zone.js) runs up and down 50 floors every time someone clicks a pen, checking if any window broke. In contrast, an Excel spreadsheet cell (Angular Signal) quietly sleeps until Cell A1 changes, instantly updating Cell C1 through pure electric dependency wires.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ ZONE.JS DIRTY CHECKING OVERHEAD:
// Every mousemove, setTimeout, and click triggers Zone.js
// to traverse the ENTIRE component tree from root to leaf!
function onUserClick() {
  this.counter++;
  // Zone.js intercepts: "Did ANY binding in the entire app change?!"
}`,
      description: 'Even if only one small number changed, Zone.js had to check hundreds of components across the tree to verify whether other bindings were affected.'
    },
    theSolution: {
      codeSnippet: `// ✅ SIGNALS FINE-GRAINED REACTIVITY:
const count = signal(0);
const double = computed(() => count() * 2);

// Only this EXACT text node in the DOM updates!
// Zero tree traversal!
<p>Double: {{ double() }}</p>`,
      description: 'Signals create an automatic dependency graph. When count updates, only computed nodes reading count and the exact DOM node bound to it are marked. The rest of the universe rests.'
    },
    visualSteps: [
      { label: 'Signal Mutates', sublabel: 'count.update(n => n + 1)', accent: 'rose' },
      { label: 'Dirty Flag Pushed', sublabel: 'Electric pulse sent to consumers', accent: 'purple' },
      { label: 'Lazy Pull', sublabel: 'computed() recalculates memoized val', accent: 'cyan' },
      { label: 'Surgical DOM Paint', sublabel: 'Exact text node updated', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📈', title: 'Stock Exchange Ticker', desc: 'When Tesla stock moves $1, only the TSLA badge updates; Apple and Amazon do not re-render.' },
      { icon: '🔋', title: 'Phone Battery Meter', desc: 'The battery percentage icon updates independently of the Spotify player below it.' },
      { icon: '🧮', title: 'Tax Calculator', desc: 'Changing deduction automatically calculates refund without refreshing the tax software.' },
      { icon: '🏎️', title: 'Speedometer Needle', desc: 'Pedal sensor pulses directly to speedometer needle with zero middleman lag.' }
    ],
    teachingTakeaway: 'Signals give you synchronous, glitch-free, memoized state. If a value changes over time, model it with signal(). If it is derived, use computed().'
  },

  'hierarchical-di-tree': {
    title: 'The Multi-Tiered Corporate Keycard & Diplomatic Pouch 🏢',
    emoji: '🏢',
    tagline: 'How Angular DI walks up the injector tree to resolve private vs global services.',
    storyScenario: 'You are an engineer at a high-tech aerospace corporation. In the company cafeteria (Root Injector), free coffee is available to all 5,000 employees. But when you step into the secret Rocket Propulsion Lab (Component Injector), your special biometric badge gives you access to a private rocket fuel synthesizer that only members of that lab can see.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ GLOBAL STATE POLLUTION:
// If every service is a global singleton, two tabs or two modals
// will overwrite each other's form state and dirty flags!
window.sharedFormState = { step: 1 };`,
      description: 'Without hierarchical scoping, opening two user editing modals or tabs causes data from modal A to bleed into modal B.'
    },
    theSolution: {
      codeSnippet: `// ✅ HIERARCHICAL INJECTOR RESOLUTION:
@Component({
  selector: 'app-rocket-editor',
  standalone: true,
  providers: [RocketDraftStore], // Private instance scoped to this component!
})
export class RocketEditorComponent {
  store = inject(RocketDraftStore); // Isolated!
}`,
      description: 'Angular checks the component\'s own injector first. If found, it uses that private instance. If not, it walks up the DOM parent tree all the way to root.'
    },
    visualSteps: [
      { label: 'Child Requests Dependency', sublabel: 'inject(MyStore)', accent: 'rose' },
      { label: 'Check Element Injector', sublabel: 'Is it in local providers: []?', accent: 'purple' },
      { label: 'Walk Up Parent Chain', sublabel: 'Check Parent -> Route -> Root', accent: 'cyan' },
      { label: 'Resolve or NullInjector', sublabel: 'Returns singleton or throws NG0201', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏨', title: 'Hotel Master Key', desc: 'Reception has the master key (Root), but each guest room card only opens room 304 (Scoped).' },
      { icon: '💼', title: 'Department Budget', desc: 'Marketing has its own budget pool, separate from Engineering.' },
      { icon: '🧪', title: 'Cleanroom Quarantine', desc: 'Dangerous experiments stay inside isolated containment chambers.' },
      { icon: '🛍️', title: 'Checkout Session', desc: 'Each checkout modal keeps its own promo code draft without polluting other tabs.' }
    ],
    teachingTakeaway: 'Use `providedIn: "root"` for 90% of services. Use component `providers: [...]` when you explicitly want an isolated instance tied to a UI widget lifecycle.'
  },

  'deferrable-views-defer': {
    title: 'The Amazon Prime On-Demand Drone Delivery 🚁',
    emoji: '🚁',
    tagline: 'Why loading 50MB of heavy charts on initial page load is crazy, and how @defer saves data.',
    storyScenario: 'You visit a news website on your phone with a weak 4G connection. At the very bottom of the article is a heavy 3D interactive globe showing earthquake faults. Why should your phone download 8 Megabytes of Three.js 3D graphics JavaScript before you even read the article headline? With @defer (on viewport), the globe bundle stays in the cloud until your finger scrolls down to it.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ MONOLITHIC INITIAL BUNDLE:
// Heavy 3D chart, rich text editor, and comments engine
// all loaded in main.js, tanking Lighthouse performance!
import { Heavy3DGlobe } from './globe';
import { RichTextEditor } from './quill';`,
      description: 'Your user waits 4 seconds on a white screen while the browser downloads megabytes of code they might never even scroll down to see.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ DECLARATIVE @defer CHUNK SPLITTING: -->
@defer (on viewport; prefetch on idle) {
  <app-heavy-3d-globe [data]="faults()" />
} @placeholder {
  <div class="globe-skeleton">🌍 [Interactive Globe Loads on Scroll]</div>
} @loading (minimum 300ms) {
  <div class="spinner">Streaming 3D Engine...</div>
}`,
      description: 'Angular automatically code-splits the component into an on-demand bundle. It only downloads when scrolled into view or hovered, with zero routing config.'
    },
    visualSteps: [
      { label: 'Initial Page Load', sublabel: 'Lightweight HTML + Placeholder', accent: 'rose' },
      { label: 'User Scrolls Down', sublabel: 'IntersectionObserver triggers', accent: 'purple' },
      { label: 'Chunk Downloaded', sublabel: 'Dynamic import() fetches JS', accent: 'cyan' },
      { label: 'Hydrated & Interactive', sublabel: 'Component seamlessly renders', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎥', title: 'YouTube Comments', desc: 'Comment section JavaScript only downloads when you scroll past the video player.' },
      { icon: '📊', title: 'PDF Invoice Generator', desc: 'Heavy PDF generation engine only downloads when user clicks "Export PDF".' },
      { icon: '🗺️', title: 'Interactive Map', desc: 'Google Map chunk loads when customer opens "Store Locator" tab.' },
      { icon: '🎨', title: 'Color Palette Picker', desc: 'Advanced color picker widget only loads on input click.' }
    ],
    teachingTakeaway: 'Wrap every heavy, below-the-fold, or conditional component in `@defer (on viewport)`. It is the single highest-impact performance optimization in modern Angular.'
  },

  'testing-signals-production-shipping': {
    title: 'The Aerospace Wind Tunnel & Payload Budget ✈️',
    emoji: '🏆',
    tagline: 'Instant synchronous Signal tests, HttpTestingController mocks, and bundle budgets.',
    storyScenario: 'Before a new commercial jet takes flight with passengers, it goes into a wind tunnel (TestBed). Flight computers simulate simulated engine faults (HttpTestingController) to ensure auto-pilot responds flawlessly. Finally, the plane is weighed on high-precision scales against strict fuel budgets before receiving FAA certification.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ FLAKY ASYNC TESTING NIGHTMARE:
it('tests count', (done) => {
  setTimeout(() => {
    fixture.detectChanges();
    // Timing race conditions! Test fails randomly in CI!
    expect(comp.count).toBe(1);
    done();
  }, 100);
});`,
      description: 'Testing asynchronous Zone.js code was full of fakeAsync ticks, timing bugs, and intermittent CI pipeline failures.'
    },
    theSolution: {
      codeSnippet: `// ✅ SYNCHRONOUS SIGNAL TESTING:
it('should increment signal state', () => {
  expect(comp.count()).toBe(0);
  comp.increment();
  // Signals update synchronously and immediately in memory!
  expect(comp.count()).toBe(1);
});`,
      description: 'Signals update synchronously. Testing Signal state requires 0 ticks and 0 setTimeout hacks. Pair with HttpTestingController to verify every HTTP call was mocked and flushed.'
    },
    visualSteps: [
      { label: 'TestBed Config', sublabel: 'TestBed.configureTestingModule()', accent: 'rose' },
      { label: 'Synchronous Assert', sublabel: 'expect(comp.signal()).toBe(val)', accent: 'purple' },
      { label: 'HTTP Flush Mock', sublabel: 'httpTesting.expectOne().flush(data)', accent: 'cyan' },
      { label: 'Production Ready', sublabel: 'Bundle budget passes in CI/CD', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏎️', title: 'F1 Dyno Test', desc: 'Testing the engine on a static test rig before hitting the Grand Prix track.' },
      { icon: '⚖️', title: 'Luggage Scale', desc: 'Ensuring your carry-on luggage meets the airline\'s exact weight budget.' },
      { icon: '🧪', title: 'Pharma Lab Trial', desc: 'Testing medicine formulations in sterile petri dishes before human trials.' },
      { icon: '🚦', title: 'Pre-Flight Checklist', desc: 'Pilots inspecting flaps, hydraulics, and fuel gauges before takeoff.' }
    ],
    teachingTakeaway: 'Treat testing and bundle budgets as core architectural features. Signal components are a joy to test synchronously—write tests early and automate them in CI.'
  }
};

export function getStoryForTopic(topicId: string, topicTitle: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }

  return {
    title: `${topicTitle} In Plain English 💡`,
    emoji: '🚀',
    tagline: `Mastering ${topicTitle} with visual intuition and real-world clarity.`,
    storyScenario: analogy || `Imagine building an enterprise system where ${topicTitle} ensures rock-solid stability and high developer productivity.`,
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE FRAGILE APPROACH WITHOUT IT:
// Writing manual, error-prone boilerplate that causes
// difficult-to-debug state inconsistencies and maintenance debt.`,
      description: 'Without this architectural pattern, your application suffers from tight coupling, unexpected side-effects, and difficult-to-test logic.'
    },
    theSolution: {
      codeSnippet: `// ✅ THE MODERN ANGULAR SOLUTION:
// Clean, declarative, type-safe implementation
// following Angular 19/20+ best practices.`,
      description: 'Modern Angular provides dedicated declarative primitives that handle synchronization, cleanup, and performance optimizations under the hood.'
    },
    visualSteps: [
      { label: '1. Declare Intent', sublabel: 'Explicit contracts & types', accent: 'rose' },
      { label: '2. Angular Compiler', sublabel: 'Optimizes template & bytecode', accent: 'purple' },
      { label: '3. Reactive Pipeline', sublabel: 'Synchronous glitch-free updates', accent: 'cyan' },
      { label: '4. Production Ready', sublabel: 'Peak performance & zero memory leaks', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛡️', title: 'Enterprise Banking', desc: 'Ensures data integrity during high-volume financial transactions.' },
      { icon: '⚡', title: 'Real-Time Dashboards', desc: 'Updates telemetry at 60 frames per second without UI stutter.' },
      { icon: '📱', title: 'Mobile Responsiveness', desc: 'Optimizes CPU and battery usage on mobile devices.' },
      { icon: '🧪', title: 'Automated Testing', desc: 'Isolated architecture makes unit and integration tests effortless.' }
    ],
    teachingTakeaway: `Master the mental model of ${topicTitle} first. Syntax is easy to look up; architectural intuition is what makes an exceptional senior Angular engineer.`
  };
}
