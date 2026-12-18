import { Chapter } from '../types';

export const chapters: Chapter[] = [
  {
    id: 'ch-foundations',
    number: 1,
    title: 'The Modern Angular Mental Model & Standalone Era',
    subtitle: 'From NgModule Ceremony to Autonomous Standalone Components, Control Flow & @let',
    description: 'Master the fundamental paradigm shift of modern Angular: standalone components, clean declarative bindings, compiler-native control flow, content projection, pipes, modern @let variables, and type-safe signal inputs.',
    level: 'Beginner',
    iconName: 'Shield',
    color: '#DD0031',
    gradient: 'from-rose-500/20 via-red-500/10 to-transparent',
    topics: [
      {
        id: 'standalone-components-era',
        title: 'The Standalone Revolution (standalone: true)',
        subtitle: 'Farewell NgModule Ceremony: Autonomous, Tree-Shakable Architecture',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'Angular 14+ introduced Standalone Components, and Angular 17 made them the default. You no longer need giant NgModules to declare, import, and export components.',
        realWorldScenarioTitle: 'Airport Customs vs Direct Smart Passports',
        realWorldScenarioDescription: 'Legacy NgModules were like entering an airport where every passenger had to be registered in a giant central airline ledger (NgModule declarations) before stepping into a gate. Standalone components carry their own smart passport: they declare exactly what they import directly in their `@Component` decorator.',
        mentalModelAnalogy: 'Think of Standalone Components as modern ES modules (`import { Button } from "./button"`). They declare their dependencies directly in `imports: [CommonModule, ButtonComponent]`, enabling surgical tree-shaking and zero modular boilerplate.',
        underTheHoodNotes: [
          'In legacy Angular, Angular’s compiler had to construct a compilation scope via NgModule tables (`declarations`, `imports`, `exports`). Standalone components eliminate this intermediate metadata layer.',
          'Angular components now directly hold their own compilation context via the `imports` array in the `@Component` decorator.',
          'Standalone components are fully backwards-compatible: they can be imported directly into legacy NgModules and vice-versa.',
          'Bootstrapping is simplified from `platformBrowserDynamic().bootstrapModule(AppModule)` to `bootstrapApplication(AppComponent, appConfig)`.'
        ],
        keyTakeaways: [
          'Standalone is now the default in Angular 17+; NgModules are strictly optional legacy wrappers.',
          'Direct component-level imports make dependencies transparent and simplify testing drastically.',
          'Vite and esbuild can tree-shake unused code far more aggressively because there are no monolithic module boundaries.',
          'Lazy-loading a component is as simple as `loadComponent: () => import("./feature.component")`.'
        ],
        codeSample: {
          title: 'Modern Standalone Component (Angular 17+)',
          description: 'A clean, self-contained standalone counter component with direct imports and bootstrap.',
          language: 'typescript',
          code: `import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-counter',
  standalone: true, // Default in Angular 17+
  imports: [CommonModule],
  template: \`
    <div class="counter-card">
      <h3>Live Count: {{ count() }}</h3>
      <button (click)="increment()">+ Increment</button>
    </div>
  \`
})
export class CounterComponent {
  count = signal(0);

  increment() {
    this.count.update(n => n + 1);
  }
}

// In main.ts - Direct Application Bootstrap
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app.config';

bootstrapApplication(CounterComponent, appConfig);`
        },
        quiz: [
          {
            id: 'standalone-q1',
            question: 'What is the primary benefit of Standalone Components over traditional NgModules?',
            options: [
              'They bypass TypeScript compilation completely',
              'They eliminate NgModule boilerplate, enable granular tree-shaking, and simplify lazy-loading',
              'They force all CSS to be rendered inline in JavaScript',
              'They only work with RxJS Observables'
            ],
            correctIndex: 1,
            explanation: 'Standalone components eliminate the need for NgModules by allowing components, directives, and pipes to directly import their own dependencies, resulting in cleaner architecture and better tree-shaking.'
          },
          {
            id: 'standalone-q2',
            question: 'How do you bootstrap a modern Standalone Angular application in main.ts?',
            options: [
              'platformBrowserDynamic().bootstrapModule(AppModule)',
              'ReactDOM.render(<App />, document.getElementById("root"))',
              'bootstrapApplication(AppComponent, appConfig)',
              'Angular.mount(AppComponent)'
            ],
            correctIndex: 2,
            explanation: 'Modern Angular uses bootstrapApplication(RootComponent, appConfig) from @angular/platform-browser without any AppModule.'
          }
        ],
        badgeReward: '🛡️ Standalone Vanguard'
      },
      {
        id: 'template-syntax-bindings',
        title: 'Template Interpolation, Property & Event Binding',
        subtitle: 'The Core Contract: {{ interpolation }}, [property], (event), and [(two-way)]',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 9,
        summary: 'Angular has a strict and expressive template grammar. Learn the difference between DOM properties vs HTML attributes, event listeners, and two-way banana-in-a-box binding.',
        realWorldScenarioTitle: 'Smart Home Control Console',
        realWorldScenarioDescription: 'An interactive dashboard controlling room temperature, lights, and door locks. Interpolation reads the thermometer; property binding sends voltage to the dimmer switch; event binding catches the doorbell press; two-way binding keeps the thermostat slider in sync.',
        mentalModelAnalogy: 'Remember the direction of arrows: [property] flows inward (Component -> DOM), (event) flows outward (DOM -> Component), and [(banana-in-a-box)] flows both ways simultaneously.',
        underTheHoodNotes: [
          'Interpolation `{{ expr }}` is syntactic sugar for property binding to the element’s `textContent` or `innerHTML` property.',
          'Property binding `[disabled]="isDisabled"` binds to DOM element properties, NOT HTML attributes. Angular updates the live DOM node property directly.',
          'Event binding `(click)="handleClick($event)"` attaches a native event listener and provides the raw or custom `$event` object.',
          'Banana-in-a-box `[(ngModel)]="val"` is syntactic sugar for `[ngModel]="val" (ngModelChange)="val = $event"`.'
        ],
        keyTakeaways: [
          'Square brackets `[target]` = Inward data flow from component state to DOM.',
          'Parentheses `(target)` = Outward event notification from DOM to component method.',
          'Banana-in-a-box `[(value)]` = Bidirectional sync (Square brackets on outside, parens inside).',
          'Template reference variables `#myInput` let you grab direct handles to DOM nodes or child components.'
        ],
        codeSample: {
          title: 'Comprehensive Angular Template Bindings',
          description: 'Demonstrating property binding, event handling, template ref variable, and two-way binding.',
          language: 'typescript',
          code: `@Component({
  selector: 'app-smart-home',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: \`
    <!-- 1. Interpolation -->
    <h1>Welcome, {{ username }}!</h1>

    <!-- 2. Property Binding (Component -> DOM) -->
    <button [disabled]="isLocked" [class.active]="lightsOn">
      Door Status: {{ isLocked ? 'Locked' : 'Unlocked' }}
    </button>

    <!-- 3. Event Binding (DOM -> Component) -->
    <button (click)="toggleLights($event)">Toggle Lights</button>

    <!-- 4. Template Reference Variable (#) -->
    <input #guestNameInput type="text" placeholder="Visitor Name" />
    <button (click)="welcomeGuest(guestNameInput.value)">Admit</button>

    <!-- 5. Two-Way Binding [(ngModel)] -->
    <input [(ngModel)]="thermostatTemp" type="range" min="16" max="30" />
    <p>Target Temp: {{ thermostatTemp }}°C</p>
  \`
})
export class SmartHomeComponent {
  username = 'Sarah';
  isLocked = true;
  lightsOn = false;
  thermostatTemp = 22;

  toggleLights(event: MouseEvent) {
    this.lightsOn = !this.lightsOn;
  }

  welcomeGuest(name: string) {
    console.log('Admitting:', name);
  }
}`
        },
        quiz: [
          {
            id: 'bindings-q1',
            question: 'What is the syntactic expansion of the two-way banana-in-a-box syntax `[(count)]="myCount"`?',
            options: [
              '[count]="myCount" (countChange)="myCount = $event"',
              '{count: myCount} + (click)="myCount++"',
              '<two-way count="myCount" />',
              'count = ref(myCount)'
            ],
            correctIndex: 0,
            explanation: '[(count)]="myCount" is syntactic sugar for property binding [count]="myCount" paired with event binding (countChange)="myCount = $event".'
          },
          {
            id: 'bindings-q2',
            question: 'Does `[src]="imageUrl"` bind to an HTML attribute or a DOM property?',
            options: [
              'HTML attribute',
              'DOM property',
              'A global window variable',
              'A CSS selector'
            ],
            correctIndex: 1,
            explanation: 'Angular template property binding binds directly to DOM properties of the element instance, not HTML attributes.'
          }
        ],
        badgeReward: '⚡ Syntax Synchronizer'
      },
      {
        id: 'modern-control-flow',
        title: 'Built-in Control Flow (@if, @for, @switch)',
        subtitle: 'Native Compiler Directives vs Legacy *ngIf & *ngFor',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 10,
        summary: 'Angular 17 introduced built-in control flow using the `@` syntax. It completely replaces `*ngIf`, `*ngFor`, and `*ngSwitch` with faster compilation, zero CommonModule imports, and mandatory tracking.',
        realWorldScenarioTitle: 'Warehouse Inventory Conveyor Belt',
        realWorldScenarioDescription: 'An automated fulfillment warehouse sorting 10,000 packages. In legacy Angular without `trackBy`, moving one package forced the whole conveyor belt to halt and rebuild every cardboard box. Modern `@for (item of items; track item.id)` scans barcodes instantly with surgical DOM precision.',
        mentalModelAnalogy: 'Think of `@if`, `@for`, and `@switch` as native programming language keywords built directly into the Angular template compiler. No micro-syntax parser overhead, no need to import CommonModule!',
        underTheHoodNotes: [
          'Legacy `*ngIf` and `*ngFor` are structural directives that create hidden `<ng-template>` elements and require directive instantiation.',
          'Modern `@if` and `@for` compile directly into low-level instructions (`conditional()`, `repeater()`) inside the template function.',
          'In `@for`, the `track` expression is mandatory. This prevents silent performance traps where arrays without trackBy caused total DOM tear-downs.',
          'Built-in `@empty` eliminates the cumbersome `*ngIf="items.length === 0"` pattern forever.'
        ],
        keyTakeaways: [
          'No CommonModule needed: `@if`, `@for`, `@switch` are built directly into the Angular template compiler.',
          '`@for` requires `track item.id` (or `$index` for static lists), boosting rendering performance dramatically.',
          '`@empty` provides an elegant fallback block when an iterable has zero elements.',
          'Type narrowing works cleanly across `@if` branches, eliminating `undefined` checks in child templates.'
        ],
        codeSample: {
          title: 'Modern Built-in Control Flow in Action',
          description: 'Angular 17+ @if, @for with track and @empty, and @switch block.',
          language: 'typescript',
          code: `@Component({
  selector: 'app-orders-list',
  standalone: true,
  template: \`
    <!-- 1. Built-in @if / @else -->
    @if (isLoading()) {
      <div class="skeleton-loader">Loading shipment data...</div>
    } @else if (error()) {
      <div class="error-banner">⚠️ Failed to load orders: {{ error() }}</div>
    } @else {
      <div class="orders-board">
        <h2>Active Shipments ({{ orders().length }})</h2>

        <!-- 2. Built-in @for with mandatory track & @empty -->
        @for (order of orders(); track order.id; let idx = $index, let total = $count) {
          <div class="order-row">
            <span>#{{ idx + 1 }}/{{ total }} - ID: {{ order.id }}</span>
            <strong>{{ order.item }}</strong>

            <!-- 3. Built-in @switch / @case -->
            @switch (order.status) {
              @case ('PENDING') {
                <span class="badge yellow">🟡 In Queue</span>
              }
              @case ('SHIPPED') {
                <span class="badge blue">🚚 Out for Delivery</span>
              }
              @case ('DELIVERED') {
                <span class="badge green">✅ Arrived</span>
              }
              @default {
                <span class="badge gray">Unknown Status</span>
              }
            }
          </div>
        } @empty {
          <div class="empty-state">
            📦 No active orders found. Your cart is empty!
          </div>
        }
      </div>
    }
  \`
})
export class OrdersListComponent {
  isLoading = signal(false);
  error = signal<string | null>(null);
  orders = signal([
    { id: 'ORD-101', item: 'Quantum Keyboard', status: 'SHIPPED' },
    { id: 'ORD-102', item: '4K OLED Display', status: 'PENDING' },
    { id: 'ORD-103', item: 'USB-C Dock 100W', status: 'DELIVERED' }
  ]);
}`
        },
        quiz: [
          {
            id: 'controlflow-q1',
            question: 'Why is the `track` expression mandatory in `@for` blocks?',
            options: [
              'To encrypt the array elements in the browser',
              'To uniquely identify items so Angular updates only modified DOM nodes rather than re-creating the entire list',
              'Because TypeScript interfaces cannot be used without it',
              'It allows CSS animations to play in reverse'
            ],
            correctIndex: 1,
            explanation: 'Mandatory tracking guarantees efficient DOM reconciliation by mapping items by unique identity (like item.id), preventing expensive DOM node re-creations.'
          },
          {
            id: 'controlflow-q2',
            question: 'How do you render a message when a list in `@for` is completely empty?',
            options: [
              'Using a separate *ngIf="items.length === 0" wrapper',
              'Using the built-in `@empty` block immediately following `@for`',
              'Using `<ng-empty>` template tag',
              'Passing an empty fallback string in the track expression'
            ],
            correctIndex: 1,
            explanation: 'Modern Angular provides the `@empty { ... }` block directly inside `@for` to handle empty collections cleanly.'
          }
        ],
        badgeReward: '🎯 Flow Conductor'
      },
      {
        id: 'content-projection-pipes-let',
        title: 'Content Projection (ng-content), Pipes & Template @let Variables',
        subtitle: 'Multi-Slot Projection, Pure vs Impure Pipes, and Angular 18.1+ @let Declarations',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 10,
        summary: 'Learn how to author flexible container components using multi-slot `<ng-content>`, transform data cleanly with pure custom pipes, and eliminate template duplication with modern `@let` variable declarations.',
        realWorldScenarioTitle: 'Picture Frame with Interchangeable Mats & Currency Converter',
        realWorldScenarioDescription: 'An art gallery picture frame has dedicated cutouts: one slot for the photograph title (`[card-header]`), one for the artwork canvas (`[card-body]`), and one for the price tag. A currency converter pipe converts EUR to USD seamlessly without altering the original database record.',
        mentalModelAnalogy: 'Think of `<ng-content>` as reserved seating in an auditorium. `@let` is a sticky note in your template that stores a calculated formula so you don’t recalculate it 5 times across child tags.',
        underTheHoodNotes: [
          '`<ng-content select="[slotName]">` projects content into named slots. Unmatched elements fall into the default `<ng-content>` projection slot.',
          'Angular pipes are **pure** by default (`pure: true`): Angular only re-evaluates the pipe when its input reference changes (`Object.is`). Impure pipes run on every change detection cycle.',
          'The `@let` declaration (introduced in Angular 18.1) allows declaring local scoped template variables directly: `@let total = price() * qty()`.',
          'Unlike `as` variables in `*ngIf`, `@let` variables are strictly typed and scoped to the enclosing block and its children.'
        ],
        keyTakeaways: [
          'Use `<ng-content select="...">` for building reusable design systems (cards, modals, layouts).',
          'Pure pipes are memoized: they cache results and only recompute when input references change.',
          '`@let` eliminates duplicate formula calls in HTML templates without polluting component TypeScript classes.',
          'Prefer Signals or Pure Pipes over the legacy `async` pipe in modern Zoneless Angular.'
        ],
        codeSample: {
          title: 'Multi-Slot Card Component with @let and Custom Pipe',
          description: 'A complete example showing multi-slot projection, pure currency calculation, and modern @let template variables.',
          language: 'typescript',
          code: `import { Component, Pipe, PipeTransform, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

// 1. Pure Custom Pipe for Tax Calculation
@Pipe({ name: 'calcTax', standalone: true, pure: true })
export class CalcTaxPipe implements PipeTransform {
  transform(amount: number, taxRate: number = 0.08): number {
    return +(amount * taxRate).toFixed(2);
  }
}

// 2. Card Component with Multi-Slot Content Projection
@Component({
  selector: 'app-checkout-card',
  standalone: true,
  imports: [CommonModule, CalcTaxPipe],
  template: \`
    <div class="card">
      <header class="card-header">
        <ng-content select="[card-header]">
          <h4>Default Order Summary</h4> <!-- Fallback if omitted -->
        </ng-content>
      </header>

      <section class="card-body">
        <ng-content select="[card-body]" />
      </section>

      <!-- 3. Modern Template @let Declarations (Angular 18.1+) -->
      @let subtotal = qty() * price();
      @let tax = subtotal | calcTax:0.10;
      @let grandTotal = subtotal + tax;

      <footer class="card-footer">
        <p>Subtotal: {{ subtotal | currency:'USD' }}</p>
        <p>Tax (10%): {{ tax | currency:'USD' }}</p>
        <strong>Grand Total: {{ grandTotal | currency:'USD' }}</strong>
      </footer>
    </div>
  \`
})
export class CheckoutCardComponent {
  qty = signal(3);
  price = signal(49.99);
}`
        },
        quiz: [
          {
            id: 'projlet-q1',
            question: 'What is the primary performance advantage of a Pure Pipe (`pure: true`) in Angular?',
            options: [
              'It runs inside a Web Worker thread',
              'Angular only re-executes the pipe when the input value or argument reference changes, caching previous results',
              'It automatically converts HTML to Markdown',
              'It forces OnPush change detection on all parent components'
            ],
            correctIndex: 1,
            explanation: 'Pure pipes are memoized. Angular checks arguments by reference (Object.is) and only executes transform() when arguments change.'
          },
          {
            id: 'projlet-q2',
            question: 'What is the primary benefit of the `@let` template variable syntax introduced in Angular 18.1+?',
            options: [
              'It allows declaring local, strictly-typed template variables directly in HTML without boilerplate component properties or *ngIf workarounds',
              'It compiles JavaScript into Python at runtime',
              'It replaces CSS grid',
              'It allows mutating private TypeScript variables from the template'
            ],
            correctIndex: 0,
            explanation: '@let allows defining local scoped variables directly in HTML templates with strict TypeScript inference, preventing duplicate function calls.'
          }
        ],
        badgeReward: '🎨 Template Artisan'
      },
      {
        id: 'signal-inputs-outputs',
        title: 'Component Communication with Signal Inputs & Outputs',
        subtitle: 'The Death of @Input() & @Output(): input(), output(), and model()',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 9,
        summary: 'Angular 17.1 introduced signal-based component inputs (`input()`, `input.required()`) and functional outputs (`output()`). Learn how this unlocks seamless reactivity without `ngOnChanges` overhead.',
        realWorldScenarioTitle: 'Satellite Radio Transceiver',
        realWorldScenarioDescription: 'A base ground station communicating with deep-space probes. The probe receives mission commands through signal inputs that auto-compute telemetry, and reports discovery pulses back to Earth via output broadcasts.',
        mentalModelAnalogy: 'Legacy `@Input()` was like receiving a paper memo: you had to implement `ngOnChanges` or write boilerplate getters/setters to react to changes. A Signal `input()` is an electric cable wired straight to your `computed()` dashboard!',
        underTheHoodNotes: [
          '`input()` returns an `InputSignal<T>` which is a read-only Signal representing the bound property.',
          'Signal inputs automatically participate in Angular’s reactive graph: you can derive values from them using `computed()` without any lifecycle hooks.',
          '`input.required<T>()` guarantees at compile-time that parent templates cannot omit the binding.',
          '`output()` replaces `new EventEmitter()` with a lighter, memory-efficient callback dispatcher.'
        ],
        keyTakeaways: [
          '`input()` creates read-only signal inputs that seamlessly integrate with `computed()` and `effect()`.',
          '`input.required()` enforces mandatory parent bindings at compile-time.',
          '`output()` replaces `@Output() myEvent = new EventEmitter()` without needing RxJS under the hood.',
          '`model()` creates a two-way signal that child components can directly update with `.set()`.'
        ],
        codeSample: {
          title: 'Signal Inputs, Outputs & Model in Angular 17.1+',
          description: 'A reusable ProductCardComponent showing input(), output(), and model() in action.',
          language: 'typescript',
          code: `import { Component, input, output, model, computed } from '@angular/core';

@Component({
  selector: 'app-product-card',
  standalone: true,
  template: \`
    <div class="card" [class.selected]="isSelected()">
      <h4>{{ title() }}</h4>
      <p>Original: $\{{ price() }}</p>
      <p class="discount">Sale Price (20% off): $\{{ discountedPrice() }}</p>
      
      <!-- Two-way model signal binding -->
      <button (click)="toggleSelection()">
        {{ isSelected() ? '✓ In Cart' : '+ Add to Cart' }}
      </button>

      <!-- Output event -->
      <button (click)="notifyWishlist()">❤️ Save to Wishlist</button>
    </div>
  \`
})
export class ProductCardComponent {
  title = input.required<string>();
  price = input<number>(0);
  discountedPrice = computed(() => (this.price() * 0.8).toFixed(2));
  isSelected = model<boolean>(false);
  onWishlist = output<string>();

  toggleSelection() {
    this.isSelected.update(curr => !curr);
  }

  notifyWishlist() {
    this.onWishlist.emit(this.title());
  }
}`
        },
        quiz: [
          {
            id: 'signalinputs-q1',
            question: 'Can you use a Signal `input()` directly inside a `computed()` formula?',
            options: [
              'No, you must wait for ngOnInit',
              'Yes! Since input() returns a Signal, any computed() reading it will automatically re-evaluate when the parent updates the input',
              'Only if you use RxJS BehaviorSubject',
              'Only if ChangeDetectionStrategy is Default'
            ],
            correctIndex: 1,
            explanation: 'Yes! Signal inputs are native Signals. They participate in the reactive dependency graph automatically, enabling clean derived state via computed() without lifecycle hooks.'
          },
          {
            id: 'signalinputs-q2',
            question: 'What is the purpose of the new `model()` API in Angular 17+?',
            options: [
              'It defines database schema tables for MongoDB',
              'It creates a two-way bindable signal allowing both parent and child to write updates',
              'It replaces the CSS style attribute',
              'It defines machine learning models in Angular'
            ],
            correctIndex: 1,
            explanation: 'model() defines a two-way signal input/output pair, allowing parent and child components to read and write to the same state with [(prop)] syntax.'
          }
        ],
        badgeReward: '📡 Signal Communicator'
      }
    ]
  },
  {
    id: 'ch-signals',
    number: 2,
    title: 'The Signals Revolution & Reactive Primitives',
    subtitle: 'Fine-Grained Reactivity, Core RxJS Streams & Higher-Order Flattening Strategies',
    description: 'Explore the heart of modern Angular: Signals and RxJS streams. Master signal(), computed(), effect(), linkedSignal(), the 4 essential RxJS flattening operators (switchMap, exhaustMap, concatMap, mergeMap), and takeUntilDestroyed().',
    level: 'Beginner',
    iconName: 'Zap',
    color: '#FF007A',
    gradient: 'from-pink-500/20 via-rose-500/10 to-transparent',
    topics: [
      {
        id: 'signals-core-primitives',
        title: 'Angular Signals Core (signal, computed, effect)',
        subtitle: 'The Glitch-Free Push-Pull Reactive Graph',
        chapterId: 'ch-signals',
        level: 'Intermediate',
        estimatedMinutes: 12,
        summary: 'Signals represent values that can change over time and notify interested consumers. Discover why Signals eliminate unnecessary re-renders and form the foundation of Zoneless Angular.',
        realWorldScenarioTitle: 'Financial Spreadsheet Cell Formulas',
        realWorldScenarioDescription: 'In Microsoft Excel, Cell A1 has quantity 5, Cell B1 has price $20, and Cell C1 has `=A1*B1`. When you change A1 to 10, C1 instantly recalculates to $200. Cells D1 through Z100 do not waste CPU cycles. Angular Signals bring that exact precision to the DOM.',
        mentalModelAnalogy: 'Signals are a push-pull reactive graph. When a signal changes, it pushes a dirty flag down the dependency tree. Only when a consumer (like a template or computed) actually reads the value does it pull and memoize the fresh result.',
        underTheHoodNotes: [
          '`signal(initialValue)` creates a writable signal with `.set()`, `.update()`, and `.asReadonly()`.',
          '`computed(() => fn)` creates a lazily evaluated, memoized derived signal. If its dependencies do not change, it returns the cached result in O(1).',
          '`effect(() => fn)` runs side effects (DOM logging, canvas rendering, localStorage syncing) whenever tracked signals change.',
          'Glitch-free execution: Signals evaluate in topological order, preventing temporary inconsistent values that often plagued complex RxJS combineLatest chains.'
        ],
        keyTakeaways: [
          'Signals give Angular fine-grained reactivity: changing a signal only updates the exact DOM binding reading it.',
          'Read signals by invoking them like functions: `mySignal()`.',
          '`computed()` values are memoized: they only recompute when their signal dependencies actually emit new values.',
          '`effect()` must be created in an injection context (constructor or field initializer) or pass explicit `Injector`.'
        ],
        codeSample: {
          title: 'Mastering signal(), computed(), and effect()',
          description: 'A high-performance cart pricing calculator with signal reactivity and sound logging.',
          language: 'typescript',
          code: `import { Component, signal, computed, effect } from '@angular/core';

@Component({
  selector: 'app-cart-calculator',
  standalone: true,
  template: \`
    <div class="cart-box">
      <h3>Items in Cart: {{ quantity() }}</h3>
      <p>Unit Price: $\{{ unitPrice() }}</p>
      <p>Subtotal: $\{{ subtotal() }}</p>
      <p>Tax (8%): $\{{ tax() }}</p>
      <h4>Grand Total: $\{{ grandTotal() }}</h4>

      <div class="btn-group">
        <button (click)="decrement()">- Remove</button>
        <button (click)="increment()">+ Add</button>
        <button (click)="applyVipDiscount()">Apply VIP Discount ($10)</button>
      </div>
    </div>
  \`
})
export class CartCalculatorComponent {
  quantity = signal<number>(2);
  unitPrice = signal<number>(50);
  discount = signal<number>(0);

  subtotal = computed(() => this.quantity() * this.unitPrice());
  tax = computed(() => +(this.subtotal() * 0.08).toFixed(2));
  grandTotal = computed(() => Math.max(0, this.subtotal() + this.tax() - this.discount()));

  constructor() {
    effect(() => {
      console.log(\`[Audit Log] Grand total changed to: $\${this.grandTotal()}\`);
    });
  }

  increment() {
    this.quantity.update(q => q + 1);
  }

  decrement() {
    this.quantity.update(q => Math.max(1, q - 1));
  }

  applyVipDiscount() {
    this.discount.set(10);
  }
}`
        },
        quiz: [
          {
            id: 'signalscore-q1',
            question: 'When does a `computed()` signal re-evaluate its formula?',
            options: [
              'On every single JavaScript timer tick and mousemove',
              'Lazily, only when read AND at least one of its tracked dependency signals has changed',
              'Immediately on every component constructor call and never again',
              'Only when ChangeDetectorRef.detectChanges() is called'
            ],
            correctIndex: 1,
            explanation: 'computed() signals are lazy and memoized. They only recalculate when their value is read and one of their tracked signal dependencies has actually updated.'
          },
          {
            id: 'signalscore-q2',
            question: 'What is the correct way to update a writable signal based on its current value?',
            options: [
              'mySignal.set(mySignal() + 1)',
              'mySignal.update(val => val + 1)',
              'mySignal++ ',
              'Both A and B are valid, but .update() is more idiomatic and concise'
            ],
            correctIndex: 3,
            explanation: 'Both work, but .update(prev => next) is specifically designed to transform the current value cleanly and avoid race conditions.'
          }
        ],
        badgeReward: '⚡ Signal Architect'
      },
      {
        id: 'linked-signal-state',
        title: 'linkedSignal & Modern State Derivation',
        subtitle: 'Eliminating Redundant Effects: Dynamic Resets and Mutable Projections',
        chapterId: 'ch-signals',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Angular 19 introduced `linkedSignal`, solving the age-old problem of resetting local writable state whenever an upstream input changes without writing brittle manual `effect()` handlers.',
        realWorldScenarioTitle: 'E-Commerce Shoe Color & Size Selector',
        realWorldScenarioDescription: 'When browsing shoes on Nike, picking a sneaker model (e.g. Air Jordan) defaults your selected shoe size to "US 10". If the user manually picks "US 12", the component holds "US 12". But as soon as the user switches models to "Kids Cortez", the size must cleanly reset to the new model’s default size without race conditions.',
        mentalModelAnalogy: 'Think of `linkedSignal` as a smart bookmark that follows a book’s chapter changes, but lets you scribble your own notes until a new chapter is turned.',
        underTheHoodNotes: [
          'Before `linkedSignal`, developers had to write `effect()` to watch an input and reset a local `signal()`. This often triggered `NG0600: Writing to signals is prohibited in effects`.',
          '`linkedSignal` is writable: you can call `.set()` or `.update()` on it like any writable signal.',
          'Whenever the source signal emits a new value, `linkedSignal` re-computes its value using its computation function, seamlessly synchronizing state.',
          'It provides clean separation between upstream source of truth and user-modifiable drafts.'
        ],
        keyTakeaways: [
          '`linkedSignal` eliminates hacky `effect()` synchronizations that reset local state.',
          'It behaves as a writable signal (`.set()`, `.update()`) that resets when its upstream source changes.',
          'Ideal for form drafts, selected table rows, pagination resets, and modal editors.',
          'Avoids `allowSignalWrites: true` anti-patterns in Angular 19+.'
        ],
        codeSample: {
          title: 'Using linkedSignal in Angular 19',
          description: 'A shipping destination selector that auto-resets selected shipping option when country changes.',
          language: 'typescript',
          code: `import { Component, input, linkedSignal, signal } from '@angular/core';

@Component({
  selector: 'app-shipping-selector',
  standalone: true,
  template: \`
    <div class="shipping-box">
      <h3>Destination: {{ destinationCountry() }}</h3>
      <p>Selected Courier Method: <strong>{{ shippingMethod() }}</strong></p>
      
      <div class="options">
        <button (click)="shippingMethod.set('Standard (5-7 Days)')">Standard</button>
        <button (click)="shippingMethod.set('Express Air (2 Days)')">Express Air</button>
      </div>
    </div>
  \`
})
export class ShippingSelectorComponent {
  destinationCountry = input<string>('USA');

  shippingMethod = linkedSignal<string, string>({
    source: () => this.destinationCountry(),
    computation: (country) => country === 'USA' ? 'Standard Ground' : 'International Freight'
  });
}`
        },
        quiz: [
          {
            id: 'linkedsignal-q1',
            question: 'What major problem does `linkedSignal` solve in Angular 19?',
            options: [
              'It compiles TypeScript directly to WebAssembly',
              'It replaces the need for writing boilerplate effects to reset writable state when upstream inputs change',
              'It encrypts HTTP requests automatically',
              'It allows multi-threading in Node.js'
            ],
            correctIndex: 1,
            explanation: 'linkedSignal provides writable state linked to a source signal, automatically recalculating when the source changes without messy effect() synchronizations.'
          }
        ],
        badgeReward: '🔗 State Linker'
      },
      {
        id: 'rxjs-core-flattening-operators',
        title: 'RxJS Core Streams, Flattening Strategies & takeUntilDestroyed()',
        subtitle: 'Subject Types, Higher-Order switchMap vs exhaustMap vs concatMap, and Safe Teardown',
        chapterId: 'ch-signals',
        level: 'Intermediate',
        estimatedMinutes: 12,
        summary: 'Before bridging RxJS to Signals, you must master stream creation (`Subject`, `BehaviorSubject`) and the four higher-order flattening operators (`switchMap`, `exhaustMap`, `concatMap`, `mergeMap`) that prevent duplicate payment submits and search race conditions.',
        realWorldScenarioTitle: 'The Airport Ticket Counter vs Search Engine',
        realWorldScenarioDescription: 'At a search engine, if you type "A", "Ap", "App", you only want results for "App"—the first two requests must be cancelled immediately (`switchMap`). At an airport payment kiosk, if you click "Pay $500" 5 times in panic, the system MUST ignore the 4 extra clicks to prevent 5 credit card charges (`exhaustMap`).',
        mentalModelAnalogy: 'Think of flattening operators as traffic controllers at an intersection: switchMap directs the newest car and halts the previous one; exhaustMap blocks the gate until the car finishes crossing; concatMap makes them queue in a single file line.',
        underTheHoodNotes: [
          '`Subject` is an event multicaster with no memory. `BehaviorSubject` stores the current latest value and emits immediately to new subscribers.',
          '`switchMap`: Unsubscribes from the previous inner observable when a new outer emission arrives (avoids stale race conditions in search/route changes).',
          '`exhaustMap`: Ignores new outer emissions while the current inner observable is still running (essential for double-click prevention on submit/checkout).',
          '`concatMap`: Queues inner observables in strict sequential order (essential for file upload queues).',
          '`mergeMap`: Runs all inner observables concurrently in parallel without cancellation or queuing.',
          '`takeUntilDestroyed()` ties stream subscription lifecycle to the host component or service, eliminating memory leaks without `ngOnDestroy`.'
        ],
        keyTakeaways: [
          'Use `switchMap` for search typeaheads and route param switches where only the latest query matters.',
          'Use `exhaustMap` for login, payment checkout, and save buttons to prevent duplicate network submissions.',
          'Use `concatMap` when sequential order is critical (e.g. batch queue operations).',
          'Always use `takeUntilDestroyed()` when subscribing to long-lived streams inside components or services.'
        ],
        codeSample: {
          title: 'RxJS Flattening Strategies in Action with takeUntilDestroyed',
          description: 'Demonstrating switchMap for search, exhaustMap for submit, and clean destruction.',
          language: 'typescript',
          code: `import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Subject, switchMap, exhaustMap, debounceTime, distinctUntilChanged } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-user-search-checkout',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: \`
    <!-- 1. Search with switchMap -->
    <input [formControl]="searchInput" placeholder="Search products..." />

    <!-- 2. Checkout with exhaustMap to prevent double charges -->
    <button (click)="checkout$.next()">Pay $149 (Single Submit Guaranteed)</button>
  \`
})
export class UserSearchCheckoutComponent {
  private http = inject(HttpClient);
  searchInput = new FormControl('');
  checkout$ = new Subject<void>();

  constructor() {
    // 1. switchMap: Cancels previous in-flight search on keystrokes
    this.searchInput.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(term => this.http.get(\`/api/search?q=\${term}\`)),
      takeUntilDestroyed() // Leak-free!
    ).subscribe(results => console.log('Search Results:', results));

    // 2. exhaustMap: Ignores rapid subsequent button clicks until HTTP returns!
    this.checkout$.pipe(
      exhaustMap(() => this.http.post('/api/checkout', { plan: 'PRO' })),
      takeUntilDestroyed()
    ).subscribe(res => console.log('Payment processed once:', res));
  }
}`
        },
        quiz: [
          {
            id: 'rxjsflat-q1',
            question: 'Which RxJS flattening operator should you use on a checkout payment button to prevent charging the customer twice if they double-click rapidly?',
            options: [
              'mergeMap',
              'switchMap',
              'exhaustMap',
              'concatMap'
            ],
            correctIndex: 2,
            explanation: 'exhaustMap ignores all subsequent emissions while the current inner observable (the payment HTTP call) is still executing, preventing duplicate charges.'
          },
          {
            id: 'rxjsflat-q2',
            question: 'Why is `switchMap` preferred over `mergeMap` for search autocomplete typeaheads?',
            options: [
              'switchMap automatically converts strings to uppercase',
              'switchMap cancels the previous in-flight HTTP request when a new character is typed, preventing slower previous responses from overwriting newer ones',
              'switchMap runs in local storage',
              'switchMap is built into CSS'
            ],
            correctIndex: 1,
            explanation: 'switchMap cancels the previous inner observable upon a new emission, eliminating race conditions where an earlier network request finishes after a later one.'
          }
        ],
        badgeReward: '🌊 Stream Master'
      },
      {
        id: 'rxjs-signals-interop',
        title: 'RxJS Meets Signals (toSignal, toObservable)',
        subtitle: 'The Perfect Marriage: Streams for Events & Signals for UI State',
        chapterId: 'ch-signals',
        level: 'Intermediate',
        estimatedMinutes: 11,
        summary: 'Signals do not replace RxJS; they complement it! Learn the best-practice rule: Use RxJS for asynchronous event pipelines (debouncing, websockets, cancellation) and Signals for synchronous DOM presentation.',
        realWorldScenarioTitle: 'Live Stock Ticker & Search Autocomplete',
        realWorldScenarioDescription: 'An ultra-fast NASDAQ terminal. Keystrokes must be debounced (300ms) and discarded if superseded (switchMap with HTTP abort). Once the stock quote arrives, it converts into a Signal to render the live price in the DOM with 60 FPS smoothness.',
        mentalModelAnalogy: 'RxJS is the high-speed cargo conveyor belt moving packages over time; Signals are the display board in the control room showing the current number of packages on the shelf.',
        underTheHoodNotes: [
          '`toSignal(observable$, { initialValue })` subscribes to an RxJS Observable and exposes its latest value as a Signal.',
          '`toSignal()` automatically unsubscribes when the hosting component/service is destroyed, eliminating memory leaks.',
          '`toObservable(signal)` converts a Signal back into an RxJS Observable that emits on microtask ticks.',
          '`takeUntilDestroyed()` is modern Angular’s functional replacement for the tedious `takeUntil(this.destroy$)` subject pattern.'
        ],
        keyTakeaways: [
          'Use RxJS when you need time-based operators: `debounceTime`, `switchMap`, `filter`, `retry`.',
          'Use Signals when displaying state in HTML templates: `user()`, `total()`, `isLoading()`.',
          '`toSignal()` bridges the gap cleanly and automatically handles subscription disposal.',
          '`takeUntilDestroyed()` eliminates memory leaks in services and components without lifecycle boilerplate.'
        ],
        codeSample: {
          title: 'RxJS Search Pipeline to Reactive Signal',
          description: 'Debounced search query using RxJS switchMap converted to a Signal with toSignal().',
          language: 'typescript',
          code: `import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, switchMap, of, delay } from 'rxjs';

@Component({
  selector: 'app-live-search',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: \`
    <div class="search-container">
      <input [formControl]="searchControl" placeholder="Search tech stocks (AAPL, MSFT, TSLA)..." />

      <div class="results">
        @for (item of searchResults(); track item) {
          <div class="result-pill">{{ item }}</div>
        } @empty {
          <p class="text-muted">Type to search live stocks...</p>
        }
      </div>
    </div>
  \`
})
export class LiveSearchComponent {
  searchControl = new FormControl('');

  private results$ = this.searchControl.valueChanges.pipe(
    debounceTime(300),
    distinctUntilChanged(),
    switchMap(query => this.mockStockSearch(query || ''))
  );

  searchResults = toSignal(this.results$, { initialValue: [] });

  private mockStockSearch(query: string) {
    if (!query) return of([]);
    const all = ['AAPL - Apple', 'AMZN - Amazon', 'GOOGL - Alphabet', 'MSFT - Microsoft', 'NVDA - Nvidia', 'TSLA - Tesla'];
    return of(all.filter(s => s.toLowerCase().includes(query.toLowerCase()))).pipe(delay(200));
  }
}`
        },
        quiz: [
          {
            id: 'rxjsinterop-q1',
            question: 'When should you choose RxJS over Signals in an Angular application?',
            options: [
              'When rendering simple variables in an HTML template',
              'When coordinating complex asynchronous events over time, such as debouncing, cancellation (switchMap), or web sockets',
              'Signals should always replace RxJS in every scenario',
              'Only when using Internet Explorer'
            ],
            correctIndex: 1,
            explanation: 'RxJS excels at time-based asynchronous stream coordination (debouncing, merging, cancelling), while Signals excel at synchronous state storage and UI rendering.'
          },
          {
            id: 'rxjsinterop-q2',
            question: 'Do you need to manually unsubscribe from an Observable passed to `toSignal()`?',
            options: [
              'Yes, in ngOnDestroy',
              'No, toSignal automatically manages the subscription lifecycle and unsubscribes when the injection context is destroyed',
              'Only if you use HTTPClient',
              'You must call toSignal.unsubscribe()'
            ],
            correctIndex: 1,
            explanation: 'toSignal automatically cleans up its subscription when its parent injection context (component, directive, or service) is destroyed.'
          }
        ],
        badgeReward: '🌊 Stream Weaver'
      },
      {
        id: 'two-way-model-signals',
        title: 'Two-Way Binding with model() Signals',
        subtitle: 'The Ultimate Parent-Child Synchronization Primitive',
        chapterId: 'ch-signals',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'Explore `model()`, Angular’s native two-way signal binding primitive that eliminates custom EventEmitter boilerplate and unifies parent and child state updates.',
        realWorldScenarioTitle: 'Audio Mixer Fader Console',
        realWorldScenarioDescription: 'A studio audio mixing console. The master fader slider moves, and the volume on the digital audio workstation instantly tracks it. When the digital workstation applies an automated fade, the physical slider motor moves synchronously.',
        mentalModelAnalogy: 'Think of `model()` as a shared walkie-talkie channel: either side can speak or adjust the frequency, and both devices stay in lockstep without echoing.',
        underTheHoodNotes: [
          'Declaring `volume = model(50)` automatically creates both an input `volume` and an output `volumeChange`.',
          'Child components can update the model signal directly: `this.volume.set(80)`.',
          'The parent component binds using standard banana-in-a-box: `[(volume)]="masterVolume"`.',
          'Supports `model.required()` for mandatory parent synchronization.'
        ],
        keyTakeaways: [
          '`model()` creates a writable signal that synchronizes with a parent binding.',
          'Eliminates `@Input() prop` + `@Output() propChange = new EventEmitter()` pattern.',
          'Enables clean custom form-like controls and sliders with zero boilerplate.',
          'Fully reactive: child updates notify parent immediately.'
        ],
        codeSample: {
          title: 'Custom Toggle Switch with model()',
          description: 'A reusable ToggleSwitchComponent using model() for seamless two-way binding.',
          language: 'typescript',
          code: `@Component({
  selector: 'app-toggle-switch',
  standalone: true,
  template: \`
    <button class="switch" [class.active]="checked()" (click)="toggle()">
      <span class="knob"></span>
      <span class="label">{{ label() }}: {{ checked() ? 'ON' : 'OFF' }}</span>
    </button>
  \`
})
export class ToggleSwitchComponent {
  label = input<string>('Power');
  checked = model<boolean>(false);

  toggle() {
    this.checked.update(val => !val);
  }
}`
        },
        quiz: [
          {
            id: 'modelsignal-q1',
            question: 'What output event name is automatically generated when you define `checked = model(false)`?',
            options: [
              'checkedEmitter',
              'checkedChange',
              'onCheckedUpdated',
              'changeChecked'
            ],
            correctIndex: 1,
            explanation: 'Angular follows the convention of appending "Change" to the property name, so checked creates an implicit checkedChange output for [(checked)] binding.'
          }
        ],
        badgeReward: '🔄 Two-Way Maestro'
      }
    ]
  },
  {
    id: 'ch-di',
    number: 3,
    title: 'Dependency Injection & Services Arsenal',
    subtitle: 'Hierarchical Injector Trees, Modern inject(), and Multi-Providers',
    description: 'Master Angular’s industry-defining Dependency Injection engine. Understand how hierarchical injectors resolve dependencies, write composable utilities with inject(), and leverage multi-tokens.',
    level: 'Intermediate',
    iconName: 'Cpu',
    color: '#E040FB',
    gradient: 'from-purple-500/20 via-fuchsia-500/10 to-transparent',
    topics: [
      {
        id: 'hierarchical-di-tree',
        title: 'The Hierarchical Injector Tree',
        subtitle: 'Root, Platform, Environment & Element Injector Resolution',
        chapterId: 'ch-di',
        level: 'Intermediate',
        estimatedMinutes: 11,
        summary: 'Angular features a hierarchical injection tree. Learn how the injector walks up the component hierarchy to find a provider, and how to create isolated service instances.',
        realWorldScenarioTitle: 'Corporate Security Clearance & Diplomatic Pouches',
        realWorldScenarioDescription: 'An embassy building with different clearance zones. The lobby has general public Wi-Fi (Platform/Root injector). The executive floor has a departmental safe (Environment injector). The ambassador’s private office has a private biometric terminal (Element injector) that shadows everything outside.',
        mentalModelAnalogy: 'Angular DI resolves dependencies just like JavaScript scope chain: it checks local component providers first; if not found, it walks up parent components, then environment injector, and finally root.',
        underTheHoodNotes: [
          'Two main injector trees exist: the **ElementInjector** tree (components and directives) and the **EnvironmentInjector** tree (routes and root).',
          '`providedIn: "root"` registers a singleton service inside the application-wide root environment injector.',
          '`providers: [MyService]` on a `@Component` creates a fresh, isolated instance of the service for that component and all its DOM children.',
          'Resolution modifiers: `@Self()`, `@SkipSelf()`, `@Optional()`, and `@Host()` let you control injector traversal.'
        ],
        keyTakeaways: [
          '`providedIn: "root"` is the default and recommended way to create tree-shakable singletons.',
          'Component `providers: [...]` creates localized, scoped instances that are garbage-collected when the component destroys.',
          'Injectors search upward: Child -> Parent -> Environment -> Root -> NullInjector.',
          'Never put stateful singleton services in component `providers: []` unless you explicitly want isolated instances.'
        ],
        codeSample: {
          title: 'Singleton vs Scoped Component Injector',
          description: 'Contrasting a root singleton service with a component-scoped state store.',
          language: 'typescript',
          code: `import { Injectable, Component, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class GlobalAuthService {
  currentUser = signal({ name: 'Alex', role: 'Engineer' });
}

@Injectable()
export class TaskLocalStore {
  tasks = signal<string[]>([]);
  addTask(task: string) {
    this.tasks.update(list => [...list, task]);
  }
}

@Component({
  selector: 'app-task-board',
  standalone: true,
  providers: [TaskLocalStore],
  template: \`
    <div class="board">
      <h3>Active User: {{ auth.currentUser().name }}</h3>
      <h4>Private Board Tasks: ({{ store.tasks().length }})</h4>
      <button (click)="store.addTask('New Task')">+ Add Task</button>
    </div>
  \`
})
export class TaskBoardComponent {
  auth = inject(GlobalAuthService);
  store = inject(TaskLocalStore);
}`
        },
        quiz: [
          {
            id: 'hierarchicaldi-q1',
            question: 'What happens if you provide a service in the `providers` array of a `@Component` decorator?',
            options: [
              'It turns the service into a global browser window property',
              'Angular creates a new, isolated instance of the service specifically for that component and its children',
              'Angular throws a compilation error in standalone components',
              'It forces the service to be destroyed after every HTTP call'
            ],
            correctIndex: 1,
            explanation: 'Providing a service in a component creates a scoped instance bound to that component’s lifecycle, shadowing any parent or root instances.'
          }
        ],
        badgeReward: '🌳 Hierarchy Master'
      },
      {
        id: 'modern-inject-function',
        title: 'The Modern inject() Function vs Constructors',
        subtitle: 'Functional DI & Composable Injection Utilities',
        chapterId: 'ch-di',
        level: 'Intermediate',
        estimatedMinutes: 10,
        summary: 'The `inject()` function transforms how we write Angular code. Eliminate constructor parameter clutter, build reusable functional injection helpers, and write composable architecture.',
        realWorldScenarioTitle: 'Swiss Army Knife Extension Modules',
        realWorldScenarioDescription: 'Instead of carrying a giant toolbox where every screw and wrench has to be passed into a constructor factory, you carry a sleek Swiss Army knife: you unfold exactly the tool you need at the exact place you need it.',
        mentalModelAnalogy: 'Think of `inject()` like React hooks (`useContext`), but type-safe, synchronous, and backed by Angular’s robust hierarchical injector tree.',
        underTheHoodNotes: [
          '`inject()` can only be called in an **injection context** (property initializers, constructors, or factory functions).',
          'It completely solves constructor inheritance prop-drilling: derived classes no longer need `super(http, router, auth, store, fb)`.',
          'You can create custom composable helpers: `function injectQueryParams() { ... }` or `function injectDestroy() { ... }`.',
          'Pass flags like `inject(MyToken, { optional: true, self: true })`.'
        ],
        keyTakeaways: [
          '`inject(Service)` replaces constructor parameter injection with cleaner, more concise property syntax.',
          'Eliminates `super(...)` parameter forwarding when extending base classes.',
          'Enables custom functional injection composables that encapsulate multiple services.',
          'Must be called during component initialization.'
        ],
        codeSample: {
          title: 'Custom Composable Injection Helpers with inject()',
          description: 'Writing reusable injection utilities and clean component property wiring.',
          language: 'typescript',
          code: `import { inject, DestroyRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

export function injectRouteParam(paramName: string) {
  const route = inject(ActivatedRoute);
  return route.snapshot.paramMap.get(paramName);
}

export function injectAutoLogger(prefix: string) {
  const destroyRef = inject(DestroyRef);
  console.log(\`[\${prefix}] Initialized\`);
  destroyRef.onDestroy(() => console.log(\`[\${prefix}] Destroyed\`));
}

@Component({
  selector: 'app-user-detail',
  standalone: true,
  template: \`<h2>Viewing User ID: {{ userId }}</h2>\`
})
export class UserDetailComponent {
  private router = inject(Router);
  readonly userId = injectRouteParam('id');

  constructor() {
    injectAutoLogger('UserDetailComponent');
  }
}`
        },
        quiz: [
          {
            id: 'injectfn-q1',
            question: 'Where can the `inject()` function be legally invoked?',
            options: [
              'Inside any setTimeout callback anywhere in the app',
              'Only inside an active injection context (such as property initializers, constructors, or factory functions)',
              'Only inside template HTML files',
              'Inside ngOnDestroy lifecycle hook only'
            ],
            correctIndex: 1,
            explanation: 'inject() requires an active InjectionContext, meaning it must run during instance creation (property initializers, constructors, or factory providers).'
          }
        ],
        badgeReward: '💉 Functional Injector'
      },
      {
        id: 'injection-tokens-providers',
        title: 'InjectionToken & Multi-Providers',
        subtitle: 'Decoupled Contracts, Configuration Injection & Extensible Plugin Hooks',
        chapterId: 'ch-di',
        level: 'Advanced',
        estimatedMinutes: 10,
        summary: 'When you want to inject interfaces, configurations, primitives, or extensible plugin arrays, TypeScript types disappear at runtime. Learn how `InjectionToken` and `multi: true` power enterprise architecture.',
        realWorldScenarioTitle: 'Universal Electrical Adapter & Power Strips',
        realWorldScenarioDescription: 'An international airport power outlet hub. You cannot plug raw copper wires into the wall; you need a standardized socket token (`InjectionToken<AppConfig>`). With multi-providers (`multi: true`), a single power strip can host multiple independent plugs simultaneously.',
        mentalModelAnalogy: 'TypeScript interfaces don’t exist in JavaScript bundle output. An `InjectionToken` is a concrete runtime object that serves as a unique lookup key in Angular’s DI dictionary.',
        underTheHoodNotes: [
          '`new InjectionToken<T>("desc")` creates a unique runtime key.',
          'Tokens can define default self-providing factories: `new InjectionToken("API", { providedIn: "root", factory: () => "https://api.com" })`.',
          '`multi: true` tells the injector to collect all registered values for that token into an array: `T[]`.',
          'Angular internals use multi-providers extensively: `HTTP_INTERCEPTORS`, `APP_INITIALIZER`, `ENVIRONMENT_INITIALIZER`.'
        ],
        keyTakeaways: [
          'Use `InjectionToken` when injecting configurations, primitives, or interface abstractions.',
          '`multi: true` enables plugin pipelines: multiple independent providers contribute to a single array token.',
          '`APP_INITIALIZER` / `ENVIRONMENT_INITIALIZER` let you run async setup before the app renders.',
          'Tree-shakable tokens define a `factory` function directly inside their constructor options.'
        ],
        codeSample: {
          title: 'Config Token and Multi-Provider Plugin Pipeline',
          description: 'Creating an extensible AuditValidator plugin system using multi-providers.',
          language: 'typescript',
          code: `import { InjectionToken, inject, Injectable } from '@angular/core';

export interface AppApiConfig {
  baseUrl: string;
  timeoutMs: number;
}

export const API_CONFIG = new InjectionToken<AppApiConfig>('API_CONFIG', {
  providedIn: 'root',
  factory: () => ({ baseUrl: 'https://api.enterprise.io/v1', timeoutMs: 5000 })
});

export interface SecurityRule {
  validate(token: string): boolean;
}

export const SECURITY_RULES = new InjectionToken<SecurityRule[]>('SECURITY_RULES');

@Injectable({ providedIn: 'root' })
export class SecurityGatewayService {
  private config = inject(API_CONFIG);
  private rules = inject(SECURITY_RULES, { optional: true }) || [];

  verify(token: string): boolean {
    return this.rules.every(rule => rule.validate(token));
  }
}`
        },
        quiz: [
          {
            id: 'injectiontokens-q1',
            question: 'Why can you NOT use a TypeScript interface as a DI provider token directly (e.g., `constructor(service: IAuthService)`)?',
            options: [
              'Because Angular prohibits interfaces',
              'Because TypeScript interfaces are erased during compilation to JavaScript and do not exist at runtime',
              'Because interfaces require RxJS Observables',
              'Because interfaces are always global'
            ],
            correctIndex: 1,
            explanation: 'TypeScript interfaces are completely removed during compilation. An InjectionToken provides a real runtime object for the injector to index.'
          }
        ],
        badgeReward: '🔑 Token Master'
      },
      {
        id: 'service-scopes-lifecycles',
        title: 'Service Scopes & Lifecycles',
        subtitle: 'Singleton vs Transient vs Feature-Scoped Services and Cleanup',
        chapterId: 'ch-di',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Explore service lifecycles in depth. Learn how `DestroyRef` and `ngOnDestroy` ensure zero memory leaks when scoped services are torn down with routes or dialogs.',
        realWorldScenarioTitle: 'Rental Car with GPS vs Personal Smartphone',
        realWorldScenarioDescription: 'Your smartphone (Root singleton) stays with you everywhere. A rental car’s GPS unit (Component-scoped service) is initialized when you rent the car (modal/route open) and wiped clean when you return the car (modal destroy).',
        mentalModelAnalogy: 'A singleton service lives as long as the browser tab is open. A scoped service lives and dies precisely alongside the component or route tree that provided it.',
        underTheHoodNotes: [
          'Services provided at component level are destroyed automatically when the component is removed from the DOM.',
          'Injectable classes can implement `OnDestroy` or use the modern `DestroyRef.onDestroy(() => ...)` callback.',
          'Avoid storing user session data in root singletons without providing an explicit logout clearing mechanism.',
          'Route-level providers (`providers: [...]` in route config) live as long as that route branch is active.'
        ],
        keyTakeaways: [
          'Scoped services prevent cross-contamination between different instances of the same feature or modal dialog.',
          '`DestroyRef` allows any service or helper to register cleanup callbacks without implementing lifecycle interfaces.',
          'Route-level providers scope services to an entire navigation sub-tree.',
          'Clean up intervals, websocket sockets, and manual event listeners on destruction.'
        ],
        codeSample: {
          title: 'Scoped Audio Player Service with DestroyRef Cleanup',
          description: 'A component-scoped service that auto-disposes its audio context on component teardown.',
          language: 'typescript',
          code: `import { Injectable, inject, DestroyRef, Component } from '@angular/core';

@Injectable()
export class AudioSynthesizerService {
  private destroyRef = inject(DestroyRef);
  private timerId: any;

  constructor() {
    this.timerId = setInterval(() => this.pulse(), 1000);
    this.destroyRef.onDestroy(() => {
      clearInterval(this.timerId);
    });
  }

  private pulse() {
    console.log('Synthesizer beat tick...');
  }
}

@Component({
  selector: 'app-track-player',
  standalone: true,
  providers: [AudioSynthesizerService],
  template: \`<div>Playing audio track...</div>\`
})
export class TrackPlayerComponent {
  private audio = inject(AudioSynthesizerService);
}`
        },
        quiz: [
          {
            id: 'servicescopes-q1',
            question: 'What is the modern way for a service to register cleanup logic without implementing the `OnDestroy` interface?',
            options: [
              'window.onunload',
              'inject(DestroyRef).onDestroy(() => { ... })',
              'this.finalize()',
              'setTimeout(cleanup, 0)'
            ],
            correctIndex: 1,
            explanation: 'inject(DestroyRef).onDestroy() allows any function or service in an injection context to register teardown callbacks cleanly.'
          }
        ],
        badgeReward: '🧹 Lifecycle Guardian'
      }
    ]
  },
  {
    id: 'ch-change-detection',
    number: 4,
    title: 'Lifecycle Hooks & Modern Change Detection',
    subtitle: 'From ngOnInit to Zoneless Angular, afterNextRender & Host Directives',
    description: 'Demystify Angular’s change detection engine. Compare Zone.js dirty checking with blazing-fast Zoneless Signal reactivity, master OnPush strategy, and compose UI with hostDirectives.',
    level: 'Intermediate',
    iconName: 'Activity',
    color: '#00E5FF',
    gradient: 'from-cyan-500/20 via-sky-500/10 to-transparent',
    topics: [
      {
        id: 'signals-lifecycle-hooks',
        title: 'Component Lifecycle in the Signal Era',
        subtitle: 'ngOnInit, afterRender, afterNextRender & afterRenderEffect',
        chapterId: 'ch-change-detection',
        level: 'Intermediate',
        estimatedMinutes: 10,
        summary: 'With Signals and modern Angular, classic lifecycle hooks like `ngOnChanges` and `ngDoCheck` are largely obsolete. Learn where `afterRender`, `afterNextRender`, and `afterRenderEffect` fit when interacting with the DOM.',
        realWorldScenarioTitle: 'Architectural Blueprint vs Final Concrete Pour',
        realWorldScenarioDescription: 'Constructor and initialization are the blueprint stage (setting up state and inputs). The DOM render is the concrete pour. If you try to measure the height of the ceiling before the concrete dries, your tape measure reads zero. `afterNextRender` guarantees the concrete has set.',
        mentalModelAnalogy: 'Signals handle state synchronization continuously. Lifecycle hooks are reserved for external boundaries: fetching initial HTTP data (`ngOnInit`) or measuring physical DOM dimensions (`afterNextRender`).',
        underTheHoodNotes: [
          'Signal inputs (`input()`) are available immediately during initial property evaluation, making `ngOnChanges` redundant.',
          '`afterRender` runs after every change detection cycle when the DOM has finished updating.',
          '`afterNextRender` runs exactly once after the very next DOM render cycle. Ideal for initializing third-party canvas, D3, or Chart.js libraries.',
          '`afterRender` and `afterNextRender` only execute in browser environments, making them automatically SSR-safe!'
        ],
        keyTakeaways: [
          'Signal inputs eliminate the need for `ngOnChanges` boilerplate.',
          '`afterNextRender` is the modern, SSR-safe way to run DOM-measuring operations (like Chart.js or canvas).',
          '`DestroyRef.onDestroy` replaces verbose `ngOnDestroy` implementations.',
          'Never modify signals inside `afterRender` without extreme care, or you risk cyclic re-renders.'
        ],
        codeSample: {
          title: 'DOM Measurement with afterNextRender',
          description: 'Safely initializing a canvas or measuring DOM dimensions after render.',
          language: 'typescript',
          code: `import { Component, ElementRef, viewChild, afterNextRender } from '@angular/core';

@Component({
  selector: 'app-canvas-chart',
  standalone: true,
  template: \`
    <div class="chart-wrapper">
      <canvas #chartCanvas width="400" height="200"></canvas>
      <p>Render Status: {{ renderStatus }}</p>
    </div>
  \`
})
export class CanvasChartComponent {
  canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('chartCanvas');
  renderStatus = 'Initializing...';

  constructor() {
    afterNextRender(() => {
      const canvas = this.canvasRef().nativeElement;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#DD0031';
        ctx.fillRect(20, 20, 150, 100);
        this.renderStatus = 'Canvas Painted Successfully!';
      }
    });
  }
}`
        },
        quiz: [
          {
            id: 'lifecycle-q1',
            question: 'What is the primary advantage of `afterNextRender()` over `ngAfterViewInit()` when measuring DOM elements?',
            options: [
              'It runs before the HTML template is created',
              'It guarantees the browser has completed the paint cycle and is guaranteed not to run during Server-Side Rendering (SSR)',
              'It turns the component into a Web Worker',
              'It automatically converts CSS into SCSS'
            ],
            correctIndex: 1,
            explanation: 'afterNextRender guarantees the browser has finished layout/paint, and because it only runs in browser contexts, it avoids SSR crashes on Node.js.'
          }
        ],
        badgeReward: '⏱️ Lifecycle Chrono'
      },
      {
        id: 'change-detection-onpush',
        title: 'Change Detection: Default vs OnPush Strategy',
        subtitle: 'Eliminating Wasteful Tree Traversals with Immutability and Signals',
        chapterId: 'ch-change-detection',
        level: 'Intermediate',
        estimatedMinutes: 11,
        summary: 'By default, Angular checks every single component in the entire tree on any event. Learn how `ChangeDetectionStrategy.OnPush` trims unnecessary checks by 95% and guarantees peak 60 FPS performance.',
        realWorldScenarioTitle: 'Mail Delivery: Checking Every Door vs Mailbox Flag',
        realWorldScenarioDescription: 'Default change detection is a mail carrier knocking on every single apartment door in a 100-story skyscraper on every delivery. OnPush is looking up at the outside of the building: only if a specific apartment’s mailbox flag is raised does the mail carrier enter that apartment.',
        mentalModelAnalogy: 'Default = Check everything, everywhere, all at once. OnPush = Only check this component if its input reference changed, an event originated inside it, or an internal Signal updated.',
        underTheHoodNotes: [
          'In Default strategy, any asynchronous event (click, timer, HTTP response) triggers a top-down tree walk checking every template binding.',
          '`OnPush` skips a component and its entire sub-tree unless: 1) An input reference changes (`Object.is`), 2) A DOM event handler in the template fires, 3) A signal bound in the template updates, or 4) `ChangeDetectorRef.markForCheck()` is called.',
          'Signals work natively with `OnPush`: when a signal changes, Angular marks that exact component dirty for check.',
          'Using OnPush universally across your application is considered an enterprise best practice.'
        ],
        keyTakeaways: [
          'Always use `changeDetection: ChangeDetectionStrategy.OnPush` on all modern Angular components.',
          'OnPush prevents wasteful top-down re-checking across your component tree.',
          'Signal updates automatically mark OnPush components for check with surgical precision.',
          'Combine OnPush with immutable data structures to avoid stale UI bugs.'
        ],
        codeSample: {
          title: 'High Performance Component with OnPush',
          description: 'Configuring OnPush with immutable inputs and Signals.',
          language: 'typescript',
          code: `import { Component, ChangeDetectionStrategy, input, signal } from '@angular/core';

export interface UserProfile {
  id: string;
  name: string;
  reputation: number;
}

@Component({
  selector: 'app-user-row',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <div class="user-row">
      <span>{{ user().name }} (Rep: {{ user().reputation }})</span>
      <button (click)="boostReputation()">+ Boost Local</button>
      <span>Local Clicks: {{ localClicks() }}</span>
    </div>
  \`
})
export class UserRowComponent {
  user = input.required<UserProfile>();
  localClicks = signal(0);

  boostReputation() {
    this.localClicks.update(c => c + 1);
  }
}`
        },
        quiz: [
          {
            id: 'onpush-q1',
            question: 'Which of the following will trigger change detection in an `OnPush` component?',
            options: [
              'A setTimeout callback in a completely unrelated sibling component',
              'A new object reference passed into an Input, a template event firing, or a bound Signal updating',
              'Mutating an object property with user.name = "New" without changing the object reference',
              'A console.log statement'
            ],
            correctIndex: 1,
            explanation: 'OnPush components check only when input references change, an event originates within their template, an attached Signal updates, or markForCheck() is invoked.'
          }
        ],
        badgeReward: '⚡ OnPush Architect'
      },
      {
        id: 'zoneless-angular',
        title: 'Zoneless Angular & Signal-Driven Reactivity',
        subtitle: 'Disabling Zone.js Monkey-Patching for Featherweight Performance',
        chapterId: 'ch-change-detection',
        level: 'Advanced',
        estimatedMinutes: 12,
        summary: 'For a decade, Angular relied on `zone.js` to monkey-patch all browser async APIs (`addEventListener`, `setTimeout`, `fetch`). Angular 18+ unlocks experimental Zoneless mode: no monkey patching, smaller bundle, and instantaneous microtask scheduling.',
        realWorldScenarioTitle: 'Wiretapping the Whole City vs Direct Pager Alert',
        realWorldScenarioDescription: 'Zone.js is like tapping every telephone line and traffic light in the entire city just to know when any resident leaves their house. Zoneless Angular gives every citizen a direct personal pager: when a Signal updates, it notifies Angular’s scheduler directly without inspecting the whole city.',
        mentalModelAnalogy: 'Zone.js asks: "Did something, anything, happen in the browser? If yes, check the entire application!" Zoneless asks: "Which specific Signal notified me? Schedule a microtask for that specific view!"',
        underTheHoodNotes: [
          'Zone.js patches ~30 global browser APIs. This added ~100KB of unminified bundle weight and overhead to every microtask.',
          'In Zoneless mode, `provideExperimentalZonelessChangeDetection()` removes `zone.js` from `polyfills` entirely.',
          'Change detection is triggered purely by Signals, manual `ChangeDetectorRef.markForCheck()`, template events, and async pipes.',
          'Stack traces become clean and readable: no more 50-frame deep `zone.js` stack traces when debugging exceptions!'
        ],
        keyTakeaways: [
          'Zoneless Angular removes `zone.js`, significantly shrinking initial bundle size.',
          'Debugging is dramatically improved with standard, human-readable JavaScript call stacks.',
          'Signals are the primary engine making Zoneless possible.',
          'Enable with `provideExperimentalZonelessChangeDetection()` in your `app.config.ts`.'
        ],
        codeSample: {
          title: 'Configuring Zoneless Angular in app.config.ts',
          description: 'Enabling experimental Zoneless change detection in Angular 18+.',
          language: 'typescript',
          code: `import { ApplicationConfig, provideExperimentalZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideExperimentalZonelessChangeDetection(),
    provideRouter(routes)
  ]
};`
        },
        quiz: [
          {
            id: 'zoneless-q1',
            question: 'What happens to browser stack traces when you switch an Angular app to Zoneless mode?',
            options: [
              'Stack traces are disabled entirely',
              'Stack traces become clean native JavaScript call stacks, eliminating the dozens of zone.js wrapper frames',
              'Errors are automatically silenced and sent to Google Cloud',
              'Stack traces are converted into XML'
            ],
            correctIndex: 1,
            explanation: 'Without zone.js monkey-patching async primitives, call stacks reflect actual application code without dozens of confusing zone wrapper frames.'
          }
        ],
        badgeReward: '🌟 Zoneless Alchemist'
      },
      {
        id: 'host-directives-composition',
        title: 'Host Directives (hostDirectives) & Attributes',
        subtitle: 'Component Composition Without Class Inheritance Hell',
        chapterId: 'ch-change-detection',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Angular 15 introduced `hostDirectives`. Instead of forcing components to inherit from complex base classes (`extends BaseComponent`), you compose modular directives directly on host elements.',
        realWorldScenarioTitle: 'Video Game Character Armor Enchantments',
        realWorldScenarioDescription: 'In an RPG, a warrior character doesn’t inherit all their skills from a monolithic `MegaWarrior` parent class. Instead, they equip armor enchantments: Ring of Invisibility (TooltipDirective), Boots of Speed (RippleEffectDirective), and Shield of Thorns (HighlightDirective).',
        mentalModelAnalogy: 'Favor composition over inheritance. A component equips `hostDirectives: [TooltipDirective, RippleDirective]`, gaining all their behaviors, inputs, and outputs instantly.',
        underTheHoodNotes: [
          '`hostDirectives: [MyDirective]` applies the directive directly to the component’s host DOM element.',
          'You can expose directive inputs and outputs to the parent template: `inputs: ["tooltipText: hint"]`.',
          'Eliminates fragile multi-level TypeScript class inheritance chains.',
          'Directive lifecycles (`ngOnInit`, `DestroyRef`) run harmoniously alongside the host component.'
        ],
        keyTakeaways: [
          '`hostDirectives` enables clean behavioral composition on any component.',
          'Allows remapping inputs/outputs from the directive to the host component interface.',
          'Directives can be reused across buttons, cards, and input fields effortlessly.',
          'Replaces verbose `@HostBinding` and `@HostListener` annotations.'
        ],
        codeSample: {
          title: 'Host Directives in Action',
          description: 'Equipping a RippleDirective and TooltipDirective on a custom ButtonComponent.',
          language: 'typescript',
          code: `import { Directive, Component } from '@angular/core';

@Directive({ selector: '[appTooltip]', standalone: true })
export class TooltipDirective {}

@Directive({ selector: '[appRipple]', standalone: true })
export class RippleDirective {}

@Component({
  selector: 'app-primary-button',
  standalone: true,
  hostDirectives: [
    RippleDirective,
    {
      directive: TooltipDirective,
      inputs: ['tooltipText: buttonHint']
    }
  ],
  template: \`<button class="btn"><ng-content /></button>\`
})
export class PrimaryButtonComponent {}`
        },
        quiz: [
          {
            id: 'hostdirectives-q1',
            question: 'What software design principle do `hostDirectives` promote in Angular?',
            options: [
              'Deep class inheritance hierarchies',
              'Composition over inheritance',
              'Global singleton mutation',
              'Direct manual DOM innerHTML replacements'
            ],
            correctIndex: 1,
            explanation: 'hostDirectives promote composition over inheritance, allowing components to assemble behaviors from small, focused directives without fragile class inheritance.'
          }
        ],
        badgeReward: '🧩 Composition Master'
      }
    ]
  },
  {
    id: 'ch-forms-http',
    number: 5,
    title: 'Forms, Validation & HTTP Pipeline',
    subtitle: 'Typed Reactive Forms, 401 Token Refresh Queue, DomSanitizer & Resource API',
    description: 'Build enterprise-grade data entry pipelines. Master Typed Forms, dynamic FormArrays, custom asynchronous uniqueness validators, functional HTTP interceptors with silent 401 refresh queuing, DomSanitizer XSS defense, and the modern Resource API.',
    level: 'Advanced',
    iconName: 'FileCheck',
    color: '#10B981',
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    topics: [
      {
        id: 'reactive-typed-forms',
        title: 'Typed Reactive Forms Architecture',
        subtitle: 'Strongly Typed FormGroup, FormControl, and Dynamic FormArray',
        chapterId: 'ch-forms-http',
        level: 'Intermediate',
        estimatedMinutes: 11,
        summary: 'Angular 14 brought strictly-typed Reactive Forms. No more `any` casting on form values! Master `FormGroup`, `FormControl`, `FormBuilder`, and dynamic `FormArray` collections with 100% type safety.',
        realWorldScenarioTitle: 'International Flight Passenger Manifest Form',
        realWorldScenarioDescription: 'Booking an airline ticket for a family. The main booking (FormGroup) has lead passenger details. But you can dynamically add 1 to 8 additional passengers (FormArray). Every passenger must have passport number, date of birth, and meal preference, validated with strict compile-time types.',
        mentalModelAnalogy: 'Think of a Typed FormGroup as a TypeScript interface backed by a reactive event stream. If you rename or misspell a field, TypeScript catches it immediately before your code ever runs.',
        underTheHoodNotes: [
          '`new FormGroup<{ name: FormControl<string> }>` guarantees `.value.name` is typed as `string | undefined`.',
          '`{ nonNullable: true }` ensures that `.reset()` resets the control to its initial default value rather than `null`.',
          '`FormArray` provides an observable list of FormGroups/FormControls that can grow or shrink dynamically.',
          'Forms expose reactive streams: `control.valueChanges` and `control.statusChanges`.'
        ],
        keyTakeaways: [
          'Typed forms prevent runtime bugs by catching typo errors in form control accessors at compile time.',
          'Use `nonNullable: true` to prevent controls from reverting to `null` on reset.',
          '`FormArray` manages dynamic lists of repeated inputs (e.g., invoice line items).',
          'Use `FormBuilder.nonNullable.group(...)` for clean, concise form definitions.'
        ],
        codeSample: {
          title: 'Strictly Typed Passenger Booking Form',
          description: 'A complete Typed FormGroup with FormArray for adding dynamic passengers.',
          language: 'typescript',
          code: `import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: \`
    <form [formGroup]="flightForm" (ngSubmit)="submitBooking()">
      <h3>Flight Contact: {{ flightForm.controls.contactEmail.value }}</h3>
      <input formControlName="contactEmail" placeholder="Contact Email" />

      <h4>Additional Passengers ({{ passengers.length }})</h4>
      <div formArrayName="passengers">
        @for (p of passengers.controls; track $index; let idx = $index) {
          <div [formGroupName]="idx" class="passenger-row">
            <input formControlName="name" placeholder="Passenger Full Name" />
            <input formControlName="passport" placeholder="Passport Number" />
            <button type="button" (click)="removePassenger(idx)">✕ Remove</button>
          </div>
        }
      </div>

      <button type="button" (click)="addPassenger()">+ Add Passenger</button>
      <button type="submit" [disabled]="flightForm.invalid">Confirm Booking</button>
    </form>
  \`
})
export class BookingFormComponent {
  private fb = inject(FormBuilder).nonNullable;

  flightForm = this.fb.group({
    contactEmail: ['', [Validators.required, Validators.email]],
    passengers: this.fb.array([this.createPassengerGroup()])
  });

  get passengers() {
    return this.flightForm.controls.passengers;
  }

  createPassengerGroup() {
    return this.fb.group({
      name: ['', Validators.required],
      passport: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  addPassenger() {
    this.passengers.push(this.createPassengerGroup());
  }

  removePassenger(index: number) {
    this.passengers.removeAt(index);
  }

  submitBooking() {
    if (this.flightForm.valid) {
      console.log('Booked Payload:', this.flightForm.getRawValue());
    }
  }
}`
        },
        quiz: [
          {
            id: 'typedforms-q1',
            question: 'What is the purpose of passing `{ nonNullable: true }` to a FormControl in Angular Typed Forms?',
            options: [
              'It forces the user to type all uppercase letters',
              'It guarantees the control value will reset to its initial default value instead of reverting to null',
              'It turns the form into an immutable Redux store',
              'It disables HTML5 validation'
            ],
            correctIndex: 1,
            explanation: 'By default, formControl.reset() sets value to null. nonNullable: true keeps the type strict and resets to the provided initial value.'
          }
        ],
        badgeReward: '📋 Form Architect'
      },
      {
        id: 'custom-async-validators',
        title: 'Custom & Async Validators',
        subtitle: 'Real-time Server Uniqueness Checks and Cross-Field Validation',
        chapterId: 'ch-forms-http',
        level: 'Advanced',
        estimatedMinutes: 10,
        summary: 'Synchronous validation handles format rules (min length, regex), but business rules like "Is this username already claimed on the server?" require Async Validators. Learn how to craft debounced, leak-free async validators.',
        realWorldScenarioTitle: 'Government Citizen ID Verification Portal',
        realWorldScenarioDescription: 'Registering a new passport or tax identifier. As you finish typing, the system checks the National Registry database. If the ID is already registered to someone else, an immediate warning appears with the exact conflict error code.',
        mentalModelAnalogy: 'A synchronous validator is a spell-checker inside your text editor. An asynchronous validator is a query sent to the central registry database returning a Promise or Observable with validation errors.',
        underTheHoodNotes: [
          'Async validators return an `Observable<ValidationErrors | null>` or `Promise<ValidationErrors | null>`.',
          'Always debounce async validators to prevent flooding backend servers on every keystroke.',
          'Angular pauses `status` at `"PENDING"` while an async validator is in flight.',
          'Cross-field validation (e.g. `password === confirmPassword`) is attached to the parent `FormGroup` rather than individual controls.'
        ],
        keyTakeaways: [
          'Async validators must return `Observable<ValidationErrors | null>` or `Promise`.',
          'Return `null` when valid; return an error object `{ usernameTaken: true }` when invalid.',
          'Attach cross-field validators to the parent `FormGroup` to inspect multiple sibling controls.',
          'Check `formControl.pending` to show a spinning loader icon to users.'
        ],
        codeSample: {
          title: 'Debounced Username Availability Async Validator',
          description: 'Creating an async validator that queries a backend service with debounce and switchMap.',
          language: 'typescript',
          code: `import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { Observable, of, timer } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

export function usernameAvailableValidator(checkService: { isTaken(u: string): Observable<boolean> }): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value) {
      return of(null);
    }

    return timer(400).pipe(
      switchMap(() => checkService.isTaken(control.value)),
      map(isTaken => (isTaken ? { usernameTaken: { suggested: control.value + '_pro' } } : null))
    );
  };
}`
        },
        quiz: [
          {
            id: 'asyncval-q1',
            question: 'What value does an Angular validator (sync or async) return when the input is 100% VALID?',
            options: [
              'true',
              'null',
              '{ valid: true }',
              '0'
            ],
            correctIndex: 1,
            explanation: 'Angular validation convention strictly expects null when valid, and an error map object (e.g. { required: true }) when invalid.'
          }
        ],
        badgeReward: '🛡️ Validation Sentinel'
      },
      {
        id: 'functional-http-interceptors',
        title: 'Functional HTTP Interceptors, 401 Token Refresh & DomSanitizer',
        subtitle: 'JWT Refresh Queuing, Retry Policies, and XSS Security Defense',
        chapterId: 'ch-forms-http',
        level: 'Advanced',
        estimatedMinutes: 12,
        summary: 'Learn production-grade HTTP middleware with `HttpInterceptorFn`: Bearer token injection, the real-world 401 Silent Token Refresh queue pattern, and Angular’s built-in XSS defense with `DomSanitizer`.',
        realWorldScenarioTitle: 'Expired Embassy Pass & Security Sanitization Chamber',
        realWorldScenarioDescription: 'At a secure facility, your badge expires mid-meeting (401 Unauthorized). The security guard intercepts your request, asks you to wait in a queue, calls the central security desk to issue a renewed badge, and lets your pending requests pass through seamlessly without disrupting the meeting.',
        mentalModelAnalogy: 'Think of interceptors as an automated assembly line. When an expired token error appears, the conveyor belt pauses, swaps the old credential with a fresh token, and restarts the queue.',
        underTheHoodNotes: [
          '`HttpInterceptorFn` is a pure function: `(req, next) => next(req)`.',
          'In a 401 Token Refresh pattern, multiple concurrent requests that fail with 401 must be held in a queue (e.g. using a `BehaviorSubject` or shared refresh observable) to prevent firing 5 refresh requests at once.',
          'HttpRequest instances in Angular are strictly immutable: you must call `req.clone({ setHeaders: { ... } })`.',
          'Angular has built-in XSS protection that automatically sanitizes values bound to `[innerHTML]`. Use `DomSanitizer.bypassSecurityTrustHtml` only when the content is guaranteed trusted.'
        ],
        keyTakeaways: [
          'Functional interceptors are registered via `provideHttpClient(withInterceptors([authInterceptor, errorInterceptor]))`.',
          'Handle 401 by triggering a single refresh call, queuing concurrent requests, and retrying them with the fresh token.',
          'Always use `req.clone()` when adding headers or modifying query parameters.',
          'Angular automatically sanitizes untrusted HTML; never bypass DomSanitizer on untrusted user input.'
        ],
        codeSample: {
          title: 'Complete 401 Token Refresh Queue Interceptor',
          description: 'A production interceptor handling Bearer token injection, catching 401, refreshing JWT, and replaying queued requests.',
          language: 'typescript',
          code: `import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getAccessToken();

  // 1. Clone request with current token
  const authReq = token ? req.clone({
    setHeaders: { Authorization: \`Bearer \${token}\` }
  }) : req;

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      // 2. Catch 401 Unauthorized & trigger silent refresh
      if (error.status === 401 && !req.url.includes('/auth/refresh')) {
        return authService.refreshToken().pipe(
          switchMap(newToken => {
            // 3. Retry original request with new token!
            const retryReq = req.clone({
              setHeaders: { Authorization: \`Bearer \${newToken}\` }
            });
            return next(retryReq);
          }),
          catchError(refreshErr => {
            authService.logout();
            return throwError(() => refreshErr);
          })
        );
      }
      return throwError(() => error);
    })
  );
};`
        },
        quiz: [
          {
            id: 'httpinterceptor-q1',
            question: 'Why must you use `req.clone()` when adding headers in an Angular HTTP Interceptor?',
            options: [
              'Because HTTP requests are executed in parallel Web Workers',
              'Because HttpRequest instances in Angular are strictly immutable to prevent race conditions during retries and multiple passes',
              'Because TypeScript does not allow modifying objects with the "any" keyword',
              'Because Angular will crash if you use Object.assign'
            ],
            correctIndex: 1,
            explanation: 'HttpRequest instances are immutable in Angular to ensure predictable retries and prevent side-effect bugs across multiple interceptor passes.'
          },
          {
            id: 'httpinterceptor-q2',
            question: 'When should you use `DomSanitizer.bypassSecurityTrustHtml(untrustedHtml)`?',
            options: [
              'On every user comment input field in a blog',
              'Only when the HTML comes from a trusted internal source (like your own trusted CMS or static template) and not untrusted end-user input',
              'Whenever a style attribute is missing',
              'To speed up change detection'
            ],
            correctIndex: 1,
            explanation: 'Bypassing sanitization disables Angular’s XSS security boundary. It should only be used when the HTML source is 100% verified and free of malicious user-injected scripts.'
          }
        ],
        badgeReward: '🌐 Pipeline Gatekeeper'
      },
      {
        id: 'angular-resource-api',
        title: 'Declarative Data Fetching with resource & rxResource',
        subtitle: 'Modern Async Loader States, Cache Integration, and Signal Bridges',
        chapterId: 'ch-forms-http',
        level: 'Master',
        estimatedMinutes: 10,
        summary: 'Angular 19 introduced the experimental `resource()` and `rxResource()` APIs. Declaratively load data directly into Signals with built-in `status`, `value`, `isLoading`, and `.reload()` controls.',
        realWorldScenarioTitle: 'Smart Kitchen Automated Pantry Restocker',
        realWorldScenarioDescription: 'An automated pantry camera. Whenever the user selects a new recipe (parameter signal), the pantry system automatically assesses the recipe inventory, sets a "Checking Stock..." indicator, loads the ingredients asynchronously, and reports any supplier out-of-stock errors.',
        mentalModelAnalogy: 'Think of `resource()` as Angular’s native equivalent to React Query or TanStack Query, built directly into the core framework using Signals.',
        underTheHoodNotes: [
          '`resource({ request: () => params(), loader: async ({ request }) => ... })` returns a `ResourceRef`.',
          '`rxResource()` connects to RxJS Observables (such as `HttpClient.get()`).',
          'Exposes signals: `res.value()`, `res.isLoading()`, `res.status()`, `res.error()`.',
          'Automatically aborts and re-fetches when any signal read in the `request` function changes.'
        ],
        keyTakeaways: [
          '`resource` bridges async network fetching directly into synchronous Signal state.',
          'Provides built-in loading and error signals: `isLoading()`, `error()`, `value()`.',
          'Automatically tracks parameter signals and re-triggers fetching when parameters change.',
          'Call `.reload()` to manually re-fetch fresh data on demand.'
        ],
        codeSample: {
          title: 'Fetching Data with rxResource in Angular 19',
          description: 'A user profile viewer using rxResource for automatic parameter tracking and loader signals.',
          language: 'typescript',
          code: `import { Component, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-user-viewer',
  standalone: true,
  template: \`
    <div class="user-box">
      <div class="controls">
        <button (click)="userId.set(1)">User 1</button>
        <button (click)="userId.set(2)">User 2</button>
        <button (click)="userResource.reload()">🔄 Refresh</button>
      </div>

      @if (userResource.isLoading()) {
        <div class="spinner">Fetching user data...</div>
      } @else if (userResource.error()) {
        <div class="error">Failed to load: {{ userResource.error() }}</div>
      } @else {
        <div class="profile-card">
          <h4>{{ userResource.value()?.name }}</h4>
          <p>Email: {{ userResource.value()?.email }}</p>
        </div>
      }
    </div>
  \`
})
export class UserViewerComponent {
  private http = inject(HttpClient);
  userId = signal<number>(1);

  userResource = rxResource({
    request: () => ({ id: this.userId() }),
    loader: ({ request }) => this.http.get<{ name: string; email: string }>(
      \`https://jsonplaceholder.typicode.com/users/\${request.id}\`
    )
  });
}`
        },
        quiz: [
          {
            id: 'resourceapi-q1',
            question: 'What happens when a signal referenced inside the `request` function of `resource()` changes its value?',
            options: [
              'Angular throws a circular dependency error',
              'The resource automatically re-executes its loader with the new request parameters',
              'The entire browser tab is reloaded',
              'It does nothing until the user clicks refresh'
            ],
            correctIndex: 1,
            explanation: 'resource tracks all signals read inside request() and automatically triggers a new loader execution whenever any of those signals emit a new value.'
          }
        ],
        badgeReward: '📦 Resource Navigator'
      }
    ]
  },
  {
    id: 'ch-routing-lazy',
    number: 6,
    title: 'Routing, Lazy Loading & Deferrable Views',
    subtitle: 'Standalone Lazy Routing, withComponentInputBinding, @defer & Signal Queries',
    description: 'Build lightning-fast Single Page Applications. Master Standalone route lazy loading (loadComponent / loadChildren), binding URL params directly into signal inputs, functional guards, @defer deferrable views, and modern Signal Queries.',
    level: 'Advanced',
    iconName: 'Route',
    color: '#F59E0B',
    gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
    topics: [
      {
        id: 'standalone-routing-input-guards',
        title: 'Standalone Lazy Routing, Input Binding & Functional Guards',
        subtitle: 'loadComponent, withComponentInputBinding(), and Functional CanActivateFn',
        chapterId: 'ch-routing-lazy',
        level: 'Advanced',
        estimatedMinutes: 11,
        summary: 'Discover how modern Angular routes without NgModules: dynamic chunk splitting with `loadComponent`, binding route and query params directly into `input()` signals with `withComponentInputBinding()`, and securing pages with pure functional `CanActivateFn` guards.',
        realWorldScenarioTitle: 'VIP Lounge Security Door & Automatic Room Keys',
        realWorldScenarioDescription: 'An airport executive lounge. You walk up to `/admin/dashboard/:userId`. The functional guard (CanActivateFn) checks your RFID boarding pass. If valid, you enter, and the room automatically configures your name on the door display directly from the URL parameter without manual route extraction.',
        mentalModelAnalogy: 'Think of `withComponentInputBinding()` as an automated translator that maps URL path parameters like `:id` directly into your component’s `id = input<string>()` with zero ActivatedRoute subscription boilerplate.',
        underTheHoodNotes: [
          '`loadComponent: () => import("./comp").then(m => m.Comp)` splits the component into an isolated dynamic JavaScript chunk.',
          '`loadChildren: () => import("./routes").then(m => m.FEATURE_ROUTES)` allows lazy-loading entire routing sub-trees.',
          '`provideRouter(routes, withComponentInputBinding())` maps path parameters, query parameters, and resolved data directly into component `@Input()` or `input()` signals.',
          '`CanActivateFn` is a pure function: `(route, state) => boolean | UrlTree | Observable<boolean | UrlTree>`. Return a `UrlTree` to safely redirect unauthorized users.'
        ],
        keyTakeaways: [
          'Standalone routing eliminates `RouterModule` and module declarations completely.',
          '`withComponentInputBinding()` allows component inputs (`input()`) to receive route params (`:id`) directly.',
          'Always return a `UrlTree` from functional guards rather than booleans when redirecting.',
          '`CanMatchFn` allows feature-flag routing where two different components share the exact same URL path.'
        ],
        codeSample: {
          title: 'Modern Standalone Lazy Routes with Input Binding and Guard',
          description: 'A complete standalone route definition with loadComponent, route input binding, and CanActivateFn.',
          language: 'typescript',
          code: `import { Routes, provideRouter, withComponentInputBinding, CanActivateFn, Router } from '@angular/router';
import { inject, Component, input } from '@angular/core';
import { AuthService } from './auth.service';

// 1. Functional Auth Guard
export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isLoggedIn() ? true : router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};

// 2. Standalone Route Configuration
export const routes: Routes = [
  {
    path: 'flight/:flightId',
    canActivate: [authGuard],
    loadComponent: () => import('./flight-detail.component').then(m => m.FlightDetailComponent)
  }
];

// 3. In FlightDetailComponent:
@Component({
  selector: 'app-flight-detail',
  standalone: true,
  template: \`<h2>Viewing Flight: {{ flightId() }}</h2>\`
})
export class FlightDetailComponent {
  // Automatically bound from URL :flightId parameter via withComponentInputBinding!
  flightId = input.required<string>();
}`
        },
        quiz: [
          {
            id: 'guards-q1',
            question: 'What configuration flag in `provideRouter()` binds URL parameters like `:id` directly into component `input()` signals?',
            options: [
              'withComponentInputBinding()',
              'enableUrlInputMapping()',
              'withHashLocation()',
              'useUrlSignals()'
            ],
            correctIndex: 0,
            explanation: 'withComponentInputBinding() informs Angular Router to map route parameters, query parameters, and resolve data directly into component inputs.'
          }
        ],
        badgeReward: '🚪 Security Warden'
      },
      {
        id: 'deferrable-views-defer',
        title: 'Deferrable Views (@defer, @placeholder, @loading, @error)',
        subtitle: 'Declarative Next-Generation Sub-Component Code Splitting',
        chapterId: 'ch-routing-lazy',
        level: 'Master',
        estimatedMinutes: 12,
        summary: 'Angular 17 introduced Deferrable Views (`@defer`). Defer loading heavy components (charts, rich-text editors, video players) until they scroll into view, are hovered, or interact with zero boilerplate.',
        realWorldScenarioTitle: 'Amazon On-Demand Warehouse Drone Dispatch',
        realWorldScenarioDescription: 'When visiting an e-commerce page, loading heavy reviews, interactive 3D model viewers, and comments for 1,000 products up front slows down page load. With `@defer (on viewport)`, the 3D viewer JavaScript chunk is not even downloaded until the customer scrolls down to that section of the page.',
        mentalModelAnalogy: 'Think of `@defer` as a smart lazy loader built directly into your HTML template. You describe the condition (`on viewport`, `on hover`, `when condition`), and Angular’s compiler automatically splits that component into a separate JavaScript bundle!',
        underTheHoodNotes: [
          'Angular compiler automatically moves components inside `@defer` into separate asynchronous JavaScript chunks.',
          '`@placeholder` renders lightweight HTML while the deferred block has not been triggered yet.',
          '`@loading(minimum 500ms)` displays a spinner during chunk download, with minimum time to prevent visual flash.',
          '`@error` catches network failure if the chunk fails to load (e.g. offline user).',
          'Triggers include: `on viewport`, `on interaction`, `on hover`, `on idle`, `on timer(5s)`, and `when booleanCondition`.'
        ],
        keyTakeaways: [
          '`@defer` splits sub-components into standalone chunks without any routing configuration.',
          'Provides 4 harmonious states: `@defer`, `@placeholder`, `@loading`, and `@error`.',
          '`on viewport` utilizes IntersectionObserver to load code only when the user scrolls near the element.',
          'Drastically improves Core Web Vitals, LCP (Largest Contentful Paint), and bundle size.'
        ],
        codeSample: {
          title: 'Heavy Analytics Dashboard with @defer Blocks',
          description: 'Deferring a heavy Chart.js component on viewport with placeholder and loading minimums.',
          language: 'typescript',
          code: `@Component({
  selector: 'app-analytics-page',
  standalone: true,
  imports: [HeavyChartComponent],
  template: \`
    <div class="page-layout">
      <h1>Company Financial Highlights</h1>
      <p>Scroll down to inspect quarterly revenue projections...</p>

      <div class="spacer" style="height: 1200px"></div>

      @defer (on viewport; on hover(chartPlaceholder); prefetch on idle) {
        <app-heavy-chart [data]="revenueData()" />
      } @placeholder (minimum 300ms) {
        <div #chartPlaceholder class="chart-skeleton">
          📊 [Scroll into view to load interactive 3D Financial Matrix]
        </div>
      } @loading (after 100ms; minimum 400ms) {
        <div class="spinner">Downloading Analytics Bundle (esbuild chunk)...</div>
      } @error {
        <div class="error-banner">⚠️ Failed to load analytics chart. Check network connection.</div>
      }
    </div>
  \`
})
export class AnalyticsPageComponent {
  revenueData = signal([10, 25, 45, 80, 120]);
}`
        },
        quiz: [
          {
            id: 'defer-q1',
            question: 'What happens behind the scenes during build time for components placed inside a `@defer` block?',
            options: [
              'Angular inlines them as base64 strings into index.html',
              'Angular’s compiler automatically extracts them into separate dynamically imported JavaScript chunks',
              'They are converted into server-rendered PHP files',
              'They are excluded from the build'
            ],
            correctIndex: 1,
            explanation: 'Angular compiler automatically code-splits dependencies inside @defer blocks into distinct dynamic JS chunks loaded on-demand via import().'
          }
        ],
        badgeReward: '⚡ Deferral Pioneer'
      },
      {
        id: 'route-resolvers-prefetch',
        title: 'Route Resolvers & Preloading Strategies',
        subtitle: 'Eliminating UI Waterfalls and Zero-Latency Route Transitions',
        chapterId: 'ch-routing-lazy',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Nothing ruins user experience like navigating to a page only to stare at blank spinners while 3 cascading HTTP calls finish. Master functional route resolvers (`ResolveFn`) and intelligent background preloading.',
        realWorldScenarioTitle: 'Pre-Warming the Oven Before the Pizza Arrives',
        realWorldScenarioDescription: 'You order a frozen gourmet pizza. You don’t wait until the delivery driver rings your doorbell to turn on the oven and wait 20 minutes for it to heat up. You pre-heat the oven in advance so the meal is ready the millisecond the box is opened.',
        mentalModelAnalogy: 'A route resolver fetches critical mission data in parallel while the router is processing the route transition, handing the populated data straight to the component upon activation.',
        underTheHoodNotes: [
          '`ResolveFn<T>` is a pure function that returns `T | Observable<T> | Promise<T>`.',
          'Resolved data is accessible in the component via `ActivatedRoute.snapshot.data` or mapped via `withComponentInputBinding()`.',
          '`PreloadAllModules` downloads lazy chunks in the background during idle browser time.',
          'Custom preloading strategies can selectively preload only high-priority routes.'
        ],
        keyTakeaways: [
          'Resolvers eliminate jarring layout shifts and loading cascades on page transitions.',
          '`PreloadAllModules` downloads lazy bundles during idle browser time after the initial paint.',
          'With `withComponentInputBinding()`, resolved data flows directly into `input()` signals.',
          'If a resolver fails, navigation can be aborted or redirected to an error page.'
        ],
        codeSample: {
          title: 'Functional Route Resolver with Selective Preloading',
          description: 'Writing a ResolveFn and configuring selective route preloading.',
          language: 'typescript',
          code: `import { ResolveFn, Routes, PreloadingStrategy, Route } from '@angular/router';
import { inject, Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import { FlightService } from './flight.service';

export const flightResolver: ResolveFn<any> = (route) => {
  const flightId = route.paramMap.get('id');
  return inject(FlightService).getFlightDetails(flightId!);
};

@Injectable({ providedIn: 'root' })
export class SelectivePreloadStrategy implements PreloadingStrategy {
  preload(route: Route, load: () => Observable<any>): Observable<any> {
    return route.data?.['preload'] === true ? load() : of(null);
  }
}

export const routes: Routes = [
  {
    path: 'flight/:id',
    resolve: { flight: flightResolver },
    data: { preload: true },
    loadComponent: () => import('./flight-detail.component')
  }
];`
        },
        quiz: [
          {
            id: 'resolvers-q1',
            question: 'What is the primary architectural advantage of using Route Resolvers?',
            options: [
              'They bypass CSS styling rules',
              'They guarantee that necessary data is fetched before the component view is activated, preventing blank spinners and UI layout shifts',
              'They eliminate the need for an internet connection',
              'They replace backend databases'
            ],
            correctIndex: 1,
            explanation: 'Resolvers fetch necessary data during the navigation phase before the route component mounts, providing instant populated views.'
          }
        ],
        badgeReward: '🚀 Velocity Navigator'
      },
      {
        id: 'signal-queries-dynamic-components',
        title: 'Signal Queries (viewChild, contentChild) & Dynamic Components',
        subtitle: 'Replacing @ViewChild Decorators and Managing ViewContainerRef Slots',
        chapterId: 'ch-routing-lazy',
        level: 'Master',
        estimatedMinutes: 10,
        summary: 'Learn how modern Angular accesses DOM elements and child components safely without `@ViewChild` decorator timing bugs using `viewChild()`, `viewChildren()`, `contentChild()`, and dynamic component loading with `ViewContainerRef`.',
        realWorldScenarioTitle: 'Modular Space Station Docking Ports & Smart Telescopes',
        realWorldScenarioDescription: 'The space station has universal docking bays (`ViewContainerRef`) where capsules dock dynamically at runtime (`createComponent`). Meanwhile, internal robotic sensors (`viewChild`) continuously track the exact physical status of the docking clamps without human manual inspection.',
        mentalModelAnalogy: 'Legacy `@ViewChild` was checking a mail slot before the postman arrived (causing `undefined` errors in `ngOnInit`). Signal Queries return live Signals that update reactively as soon as the DOM renders.',
        underTheHoodNotes: [
          '`viewChild("ref")` returns a `Signal<ElementRef | undefined>`.',
          '`viewChild.required("ref")` guarantees at compile-time that the element must exist in the template.',
          'Signal queries resolve before `afterNextRender()`, completely eliminating `ExpressionChangedAfterItHasBeenCheckedError`.',
          '`ViewContainerRef.createComponent(Comp)` instantiates components dynamically for modals, toast systems, and widget dashboards.'
        ],
        keyTakeaways: [
          'Signal Queries (`viewChild`, `contentChild`) replace legacy `@ViewChild` and `@ContentChild` decorators.',
          'Queries return Signals, meaning you can derive values from DOM references using `computed()`.',
          'Use `afterNextRender()` to safely inspect physical DOM dimensions or initialize Chart.js/Canvas.',
          'Always call `.destroy()` on dynamically created `ComponentRef` instances to prevent memory leaks.'
        ],
        codeSample: {
          title: 'Signal Queries and Dynamic Component Instantiation',
          description: 'Accessing DOM elements with viewChild and dynamically spawning modals with ViewContainerRef.',
          language: 'typescript',
          code: `import { Component, ElementRef, viewChild, ViewContainerRef, afterNextRender } from '@angular/core';

@Component({
  selector: 'app-dynamic-dashboard',
  standalone: true,
  template: \`
    <div class="dashboard">
      <!-- 1. Signal View Query Target -->
      <canvas #chartCanvas width="300" height="150"></canvas>

      <!-- 2. Dynamic Insertion Slot -->
      <div #dynamicSlot></div>
      <button (click)="openDynamicModal()">Spawn Modal</button>
    </div>
  \`
})
export class DynamicDashboardComponent {
  // Modern Signal Queries!
  canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('chartCanvas');
  slotRef = viewChild.required('dynamicSlot', { read: ViewContainerRef });

  constructor() {
    // Safe DOM access after paint
    afterNextRender(() => {
      const canvas = this.canvasRef().nativeElement;
      console.log('Canvas ready with width:', canvas.width);
    });
  }

  openDynamicModal() {
    const container = this.slotRef();
    // Dynamic component creation:
    // const comp = container.createComponent(ModalComponent);
  }
}`
        },
        quiz: [
          {
            id: 'sigquery-q1',
            question: 'What type does the modern `viewChild()` query return in Angular?',
            options: [
              'A Promise',
              'A Signal holding the element or component reference (Signal<T | undefined>)',
              'A raw HTMLElement',
              'An RxJS Subject'
            ],
            correctIndex: 1,
            explanation: 'viewChild() returns a Signal representing the query result, allowing seamless integration with computed() and the reactive graph.'
          }
        ],
        badgeReward: '🌌 Portal Dockmaster'
      }
    ]
  },
  {
    id: 'ch-enterprise-ngrx',
    number: 7,
    title: 'Enterprise Architecture, Performance & Production Shipping',
    subtitle: 'SignalStore (@ngrx/signals), ComponentStore, NgOptimizedImage, SSR & Testing',
    description: 'Scale Angular to millions of users. Master modern lightweight SignalStore, RxJS state machines, Core Web Vitals with NgOptimizedImage, SSR hydration with event replay, and unit testing Signal components with TestBed.',
    level: 'Master',
    iconName: 'Layers',
    color: '#881337',
    gradient: 'from-rose-900/30 via-red-950/20 to-transparent',
    topics: [
      {
        id: 'ngrx-signals-store',
        title: 'SignalStore (@ngrx/signals)',
        subtitle: 'The Modern Lightweight Enterprise Store: withState, withMethods, withComputed',
        chapterId: 'ch-enterprise-ngrx',
        level: 'Master',
        estimatedMinutes: 13,
        summary: 'Traditional NgRx required massive boilerplate (Actions, Reducers, Effects, Selectors). Modern `@ngrx/signals` changes everything: a functional, composable, zero-boilerplate SignalStore built for the Signals era.',
        realWorldScenarioTitle: 'Mission Control Center Telemetry Bank',
        realWorldScenarioDescription: 'NASA Mars Rover mission control. Every subsystem (propulsion, battery, thermal, navigation) is managed through a central telemetry console. With SignalStore, commands (`withMethods`) send driving orders, and computed telemetry (`withComputed`) calculates power consumption in real time with zero latency.',
        mentalModelAnalogy: 'Legacy Redux was filling out 4 different duplicate forms in triplicate just to move a package across a room. SignalStore is a sleek, typed JavaScript object where state, computed signals, and methods live together harmoniously.',
        underTheHoodNotes: [
          '`signalStore(withState(...), withComputed(...), withMethods(...))` creates a tree-shakable, strongly-typed store.',
          '`patchState(store, (state) => ({ ... }))` provides atomic state transitions without Reducer ceremony.',
          'Stores can be provided at root (`providedIn: "root"`) or scoped to individual feature components.',
          'Extensible with custom plugins using `signalStoreFeature`.'
        ],
        keyTakeaways: [
          'SignalStore replaces verbose Redux boilerplate with clean functional extensions.',
          '`withState` defines reactive state signals.',
          '`withComputed` creates memoized derived signals.',
          '`withMethods` exposes action handlers that mutate state via `patchState()`.',
          'Compatible with Zoneless Angular and zero RxJS required for basic operations.'
        ],
        codeSample: {
          title: 'Complete Enterprise SignalStore with @ngrx/signals',
          description: 'A production TodoStore with state, computed counters, and asynchronous methods.',
          language: 'typescript',
          code: `import { signalStore, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
import { computed } from '@angular/core';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export interface TodosState {
  todos: Todo[];
  filter: 'ALL' | 'ACTIVE' | 'COMPLETED';
}

const initialState: TodosState = {
  todos: [
    { id: 1, text: 'Master Angular Signals', completed: true },
    { id: 2, text: 'Deploy to Cloudflare Pages', completed: false }
  ],
  filter: 'ALL'
};

export const TodosStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ todos, filter }) => ({
    filteredTodos: computed(() => {
      const current = todos();
      const activeFilter = filter();
      if (activeFilter === 'ACTIVE') return current.filter(t => !t.completed);
      if (activeFilter === 'COMPLETED') return current.filter(t => t.completed);
      return current;
    }),
    completedCount: computed(() => todos().filter(t => t.completed).length)
  })),
  withMethods((store) => ({
    addTodo(text: string) {
      patchState(store, (state) => ({
        todos: [...state.todos, { id: Date.now(), text, completed: false }]
      }));
    },
    toggleTodo(id: number) {
      patchState(store, (state) => ({
        todos: state.todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
      }));
    }
  }))
);`
        },
        quiz: [
          {
            id: 'signalstore-q1',
            question: 'What function is used to perform atomic state updates in an `@ngrx/signals` store?',
            options: [
              'store.dispatch(new Action())',
              'patchState(store, updateFnOrPartial)',
              'setState()',
              'this.store = Object.assign({}, next)'
            ],
            correctIndex: 1,
            explanation: 'patchState(store, ...) is the primary primitive in @ngrx/signals for updating state slices cleanly and immutably.'
          }
        ],
        badgeReward: '💎 SignalStore Architect'
      },
      {
        id: 'ngrx-component-store',
        title: 'NgRx ComponentStore & RxJS State Machines',
        subtitle: 'Managing Complex Local Component State, Streams & Effect Cancellation',
        chapterId: 'ch-enterprise-ngrx',
        level: 'Master',
        estimatedMinutes: 11,
        summary: 'When building complex interactive widgets (data grids, audio waveforms, video editors), state belongs to that specific component instance, not a global store. Learn `ComponentStore` for isolated reactive state machines.',
        realWorldScenarioTitle: 'Flight Simulator Cockpit Local Avionics',
        realWorldScenarioDescription: 'An Airbus A350 cockpit flight computer. While the air traffic tower tracks flight position globally, the cockpit’s local avionics (radar sweep, flap position, throttle lever) operate independently on a dedicated sub-second computer bus.',
        mentalModelAnalogy: 'Global Redux is the company headquarters database. ComponentStore is the local tablet computer used on the factory floor by a single technician.',
        underTheHoodNotes: [
          '`ComponentStore<T>` manages local state bound directly to a component lifecycle.',
          'Provides `select()` for memoized reactive selectors.',
          'Provides `updater()` for pure state transitions.',
          'Provides `effect()` to coordinate async streams, debouncing, and automatic cancellation on component destroy.'
        ],
        keyTakeaways: [
          'ComponentStore is ideal for complex components that have multiple async events and rich local state.',
          'Automatically cleans up all effects and subscriptions when the host component is destroyed.',
          'Keeps components dumb and declarative by moving state logic into a dedicated service.',
          'Perfect middle ground between simple Signals and massive global stores.'
        ],
        codeSample: {
          title: 'Pagination and Search with ComponentStore',
          description: 'A localized search and pagination state machine using NgRx ComponentStore.',
          language: 'typescript',
          code: `import { Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { pipe, switchMap } from 'rxjs';

export interface TableState {
  page: number;
  pageSize: number;
  query: string;
}

@Injectable()
export class TableStore extends ComponentStore<TableState> {
  constructor() {
    super({ page: 1, pageSize: 10, query: '' });
  }

  readonly page$ = this.select(s => s.page);
  readonly query$ = this.select(s => s.query);

  readonly setPage = this.updater((state, page: number) => ({ ...state, page }));

  readonly fetchItems = this.effect<string>(
    pipe(
      switchMap(query => {
        console.log('Fetching table items for query:', query);
        return [];
      })
    )
  );
}`
        },
        quiz: [
          {
            id: 'componentstore-q1',
            question: 'When is an NgRx ComponentStore destroyed and its internal subscriptions cancelled?',
            options: [
              'When the user logs out',
              'When the component providing it is removed from the DOM and destroyed',
              'Never, it stays in memory indefinitely',
              'After every HTTP call completes'
            ],
            correctIndex: 1,
            explanation: 'ComponentStore implements OnDestroy. When provided at component level, it is automatically destroyed when that component unmounts.'
          }
        ],
        badgeReward: '🎛️ Avionics Pilot'
      },
      {
        id: 'image-asset-optimization',
        title: 'Image & Asset Optimization (NgOptimizedImage)',
        subtitle: 'Eliminating Layout Shift (CLS), Priority Hints & Responsive Srcset',
        chapterId: 'ch-enterprise-ngrx',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'Images are the #1 cause of slow web performance and poor Core Web Vitals. Angular’s `NgOptimizedImage` directive enforces modern best practices: aspect ratios, priority hints, automatic srcset, and CDN loaders.',
        realWorldScenarioTitle: 'Billboard Printing Press & Digital Jumbotron',
        realWorldScenarioDescription: 'A Times Square digital billboard. You wouldn’t send an uncompressed 50MB raw TIFF image over a cellular hotspot. You resize the canvas to exact physical dimensions, preload the headline banner immediately (priority), and compress with modern WebP/AVIF format.',
        mentalModelAnalogy: 'A raw `<img>` tag is an uninspected package dumped on a doorstep. `NgOptimizedImage` is white-glove courier delivery that inspects dimensions, warns about layout shifts, and chooses the optimal resolution for the device screen.',
        underTheHoodNotes: [
          'Using `ngSrc` instead of `src` prevents raw un-optimized image loading.',
          'Requires explicit `width` and `height` or `fill` to eliminate Cumulative Layout Shift (CLS).',
          '`priority` attribute automatically sets `fetchpriority="high"` and generates pre-load link tags in document head for LCP images.',
          'Built-in CDN loaders for Cloudinary, Imgix, Cloudflare, and custom image APIs.'
        ],
        keyTakeaways: [
          'Always use `ngSrc` on images to enforce performance standards.',
          'Add `priority` to your hero / banner image to optimize Largest Contentful Paint (LCP).',
          'Guarantees zero Cumulative Layout Shift (CLS) by requiring dimensions.',
          'Integrates seamlessly with modern cloud CDNs for automated WebP/AVIF conversions.'
        ],
        codeSample: {
          title: 'High-Performance Image with NgOptimizedImage',
          description: 'Optimizing a hero banner and thumbnail list with NgOptimizedImage.',
          language: 'typescript',
          code: `import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-hero-showcase',
  standalone: true,
  imports: [NgOptimizedImage],
  template: \`
    <div class="hero-container">
      <img 
        ngSrc="heroes/space-station.jpg" 
        width="1200" 
        height="600" 
        priority 
        alt="Orbital Station in Deep Space"
      />
    </div>
  \`
})
export class HeroShowcaseComponent {}`
        },
        quiz: [
          {
            id: 'ngoptimg-q1',
            question: 'What attribute should you add to the primary above-the-fold hero image to optimize Largest Contentful Paint (LCP)?',
            options: [
              'lazy="true"',
              'priority',
              'defer="always"',
              'async'
            ],
            correctIndex: 1,
            explanation: 'The priority attribute instructs Angular to generate a pre-load link header and set fetchpriority="high", ensuring the hero image downloads immediately.'
          }
        ],
        badgeReward: '🖼️ Visual Optimizer'
      },
      {
        id: 'ssr-hydration-islands',
        title: 'SSR, Non-Destructive Hydration & Event Replay',
        subtitle: 'Server-Side Rendering, Instant First Paint, and Zero Flicker',
        chapterId: 'ch-enterprise-ngrx',
        level: 'Master',
        estimatedMinutes: 12,
        summary: 'In legacy SSR, when JavaScript loaded on the client, it completely destroyed the server-rendered DOM and rebuilt it from scratch (causing awful visual white flash and lost user clicks). Modern Angular features non-destructive hydration with Event Replay.',
        realWorldScenarioTitle: 'The Relay Race Baton Hand-Off',
        realWorldScenarioDescription: 'An Olympic 4x100m relay race. The server sprinter runs the first leg (rendering HTML to the browser at lightspeed). Instead of tripping the runner and restarting the race, the client sprinter matches the exact velocity and smoothly grabs the baton (hydration), replaying any clicks the user made during the hand-off!',
        mentalModelAnalogy: 'Legacy hydration was tearing down a brick house built by the server and rebuilding it with fresh bricks. Non-destructive hydration walks into the pre-built house and turns on the electrical switches.',
        underTheHoodNotes: [
          '`provideClientHydration()` enables non-destructive hydration across the entire application.',
          '`withEventReplay()` captures clicks and inputs made while client JavaScript was still downloading, and replays them once the app becomes interactive!',
          'Angular attaches DOM annotations (`ngh` attributes) during server render to map DOM nodes directly to client component views.',
          'Zero DOM flicker, perfect SEO, and top-tier Google PageSpeed scores.'
        ],
        keyTakeaways: [
          'Non-destructive hydration preserves server-rendered DOM nodes, eliminating white flash.',
          '`withEventReplay()` prevents lost user clicks before JavaScript hydration finishes.',
          'Enable with `provideClientHydration(withEventReplay())` in your application providers.',
          'Keep components SSR-safe by guarding direct DOM APIs (`window`, `localStorage`) with `isPlatformBrowser()`.'
        ],
        codeSample: {
          title: 'Configuring Modern Non-Destructive Hydration with Event Replay',
          description: 'Enabling client hydration and event replay in Angular 18+ application config.',
          language: 'typescript',
          code: `import { ApplicationConfig } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideClientHydration(withEventReplay())
  ]
};`
        },
        quiz: [
          {
            id: 'hydration-q1',
            question: 'What is the purpose of `withEventReplay()` in Angular’s modern hydration engine?',
            options: [
              'It records video screencasts of user visits for telemetry',
              'It captures user clicks and keystrokes that occurred while client JavaScript was still downloading, replaying them once hydration finishes',
              'It restarts failed animations from frame 0',
              'It replays failed database transactions'
            ],
            correctIndex: 1,
            explanation: 'withEventReplay ensures no user interactions are lost during the gap between initial server HTML display and client JavaScript download completion.'
          }
        ],
        badgeReward: '🌊 Hydration Sorcerer'
      },
      {
        id: 'testing-signals-production-shipping',
        title: 'Testing Signal Components, Interceptors & Production Shipping',
        subtitle: 'TestBed with Signals, HttpTestingController, Environment Files & Bundle Budgets',
        chapterId: 'ch-enterprise-ngrx',
        level: 'Master',
        estimatedMinutes: 12,
        summary: 'Take your code from development to enterprise production. Learn how to write unit tests for Signal components with `TestBed`, mock HTTP pipelines with `HttpTestingController`, manage `environment.ts` replacements, and enforce bundle budgets with `ng build --stats-json`.',
        realWorldScenarioTitle: 'Aerospace Wind Tunnel & Pre-Flight Checklist',
        realWorldScenarioDescription: 'Before a commercial aircraft takes flight, it undergoes wind tunnel testing (TestBed unit testing) and radar telemetry simulation (HttpTestingController). Its payload weight is measured down to the kilogram against strict fuel budgets (Bundle Budget analyzer) before final takeoff approval.',
        mentalModelAnalogy: 'Writing tests for Signals is simpler than legacy Angular: because Signals are synchronous and glitch-free, you don’t need messy `fakeAsync()` or `tick()` wrappers for simple state checks—you mutate the signal and test the output immediately!',
        underTheHoodNotes: [
          'Signal state is synchronous: `component.increment(); expect(component.count()).toBe(1)` passes without `fixture.detectChanges()` unless testing DOM rendering.',
          '`HttpTestingController` intercepts HTTP requests dispatched during tests, verifying URLs, methods, headers, and returning mock payloads via `req.flush(data)`.',
          'Production build budgets in `angular.json` guard against bundle bloat (e.g. `maximumWarning: 300kb`, `maximumError: 500kb`).',
          'Modern Vite / esbuild Angular uses `fileReplacements` in `angular.json` to swap `environment.ts` with `environment.prod.ts`.'
        ],
        keyTakeaways: [
          'Testing Signals with `TestBed` is fast and synchronous: mutate signal and assert immediately.',
          'Use `HttpTestingController` to test happy paths, network errors, and token refresh interceptors.',
          'Set strict bundle budgets in `angular.json` to ensure Core Web Vitals stay green in CI/CD.',
          'Generate `--stats-json` to visualize dependency weights with `source-map-explorer`.'
        ],
        codeSample: {
          title: 'Complete TestBed Unit Test for Signal Component and HTTP Mock',
          description: 'A production unit test using TestBed and HttpTestingController.',
          language: 'typescript',
          code: `import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { Component, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  template: \`<button (click)="loadUser()">Load</button><span>{{ user() }}</span>\`
})
export class UserProfileComponent {
  private http = inject(HttpClient);
  user = signal<string>('Guest');

  loadUser() {
    this.http.get<{ name: string }>('/api/user').subscribe(res => {
      this.user.set(res.name);
    });
  }
}

describe('UserProfileComponent', () => {
  let fixture: ComponentFixture<UserProfileComponent>;
  let component: UserProfileComponent;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserProfileComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    fixture = TestBed.createComponent(UserProfileComponent);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify(); // Guarantees no outstanding requests
  });

  it('should update signal with mocked HTTP response', () => {
    expect(component.user()).toBe('Guest');

    component.loadUser();

    const req = httpTesting.expectOne('/api/user');
    expect(req.request.method).toBe('GET');
    req.flush({ name: 'Sarah Connor' }); // Flush mock response!

    expect(component.user()).toBe('Sarah Connor');
  });
});`
        },
        quiz: [
          {
            id: 'testing-q1',
            question: 'Why is unit testing Signal-based component state simpler than testing legacy RxJS/Zone.js state in Angular?',
            options: [
              'Signals disable the TypeScript compiler',
              'Signals update synchronously and immediately without requiring asynchronous tick() or fakeAsync() wrappers for basic state assertions',
              'TestBed is not required for Signals',
              'Signals only run in production'
            ],
            correctIndex: 1,
            explanation: 'Signals are synchronous and glitch-free. Mutating a signal updates its value immediately in memory, allowing direct assertion without fakeAsync or timing ticks.'
          },
          {
            id: 'testing-q2',
            question: 'What method on `HttpTestingController` must you call in `afterEach()` to verify that no unexpected extra HTTP requests were fired?',
            options: [
              'httpTesting.close()',
              'httpTesting.verify()',
              'httpTesting.destroy()',
              'httpTesting.flushAll()'
            ],
            correctIndex: 1,
            explanation: 'httpTesting.verify() ensures that every HTTP request made during the test was explicitly handled by expectOne() and flushed, catching unexpected requests.'
          }
        ],
        badgeReward: '🏆 Production Ship Captain'
      }
    ]
  }
];
