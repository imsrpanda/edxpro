import { Chapter } from '../types';

export const chapters: Chapter[] = [
  {
    id: 'chapter-1',
    number: 1,
    title: 'The Core Mental Model',
    subtitle: 'Foundations, Props, & The Virtual DOM Machine',
    description: 'Master how React fundamentally differs from traditional DOM scripting, how JSX compiles, component composition, and how reconciliation & keys preserve or reset state.',
    level: 'Beginner',
    iconName: 'Cpu',
    color: 'from-blue-500 to-cyan-400',
    gradient: 'text-cyan-400',
    topics: [
      {
        id: 'declarative-vs-imperative',
        title: 'Declarative vs Imperative UI',
        subtitle: 'The Paradigm Shift: UI = f(state)',
        chapterId: 'chapter-1',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'In Imperative UI (vanilla JS), you tell the browser step-by-step how to mutate the DOM. In Declarative React, you describe WHAT the UI should look like for a given state, and React guarantees the DOM matches.',
        realWorldScenarioTitle: 'Airport Flight Boarding Gate Control',
        realWorldScenarioDescription: 'Experience the disaster of imperative DOM code when rapid passenger check-ins desynchronize button states, vs React’s mathematical guarantee where UI is a deterministic snapshot of data state.',
        mentalModelAnalogy: 'Imperative is giving turn-by-turn driving instructions ("Turn left in 100m, brake, change gear"). Declarative is entering the destination coordinates into GPS and letting autopilot calculate the route.',
        underTheHoodNotes: [
          'Imperative programming creates tight coupling with DOM layout and is prone to synchronization bugs.',
          'Declarative programming enables purity: given the same state, the render function always returns the exact same JSX representation.',
          'React batches state updates and computes the minimal set of real DOM operations behind the scenes.'
        ],
        keyTakeaways: [
          'Never manually manipulate document.getElementById or querySelector inside React components.',
          'Define the state variables that represent application conditions.',
          'Derive your UI elements directly from state using JSX expressions.'
        ],
        codeSample: {
          title: 'Comparing Approaches in Code',
          description: 'Vanilla JS manual queries vs React pure state projection.',
          language: 'javascript',
          code: `// ✅ DECLARATIVE (React): UI is a pure projection of state
function FlightGate() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={isOpen ? 'bg-red-500' : 'bg-emerald-500'}
      >
        {isOpen ? 'Close Gate' : 'Open Gate'}
      </button>
      
      {isOpen && <div className="alert">Gate 42B is BOARDING!</div>}
    </div>
  );
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the core mathematical formula that represents React’s declarative model?',
            options: ['DOM = State + Events', 'UI = f(State)', 'Component = HTML(CSS)', 'VirtualDOM = BrowserDOM.clone()'],
            correctIndex: 1,
            explanation: 'UI = f(State) defines that the user interface is a pure function of application state.'
          }
        ],
        badgeReward: 'Declarative Pioneer'
      },
      {
        id: 'jsx-under-the-hood',
        title: 'JSX Under the Hood',
        subtitle: 'Syntactic Sugar Compiling to React Elements',
        chapterId: 'chapter-1',
        level: 'Beginner',
        estimatedMinutes: 10,
        summary: 'JSX is NOT HTML. JSX is an XML-like syntax extension that transpilers convert into React.createElement() function calls, producing plain JavaScript objects called React Elements.',
        realWorldScenarioTitle: 'Live AST & Element Inspector',
        realWorldScenarioDescription: 'Type or modify JSX in real-time and observe the exact JavaScript AST tree and React Element object output containing $$typeof, type, props, and children.',
        mentalModelAnalogy: 'JSX is like a fast-food ordering menu item ("Deluxe Burger"). When processed, it converts to a kitchen receipt ticket specifying the bun, patty, and sauces (the React Element object descriptor).',
        underTheHoodNotes: [
          'Every JSX tag compiles to React.createElement(type, props, ...children).',
          'A React element is an immutable plain object with properties: type, key, ref, props, and a security symbol $$typeof: Symbol(react.element) to prevent XSS attacks.',
          'React elements are extremely lightweight compared to heavy browser DOM nodes.'
        ],
        keyTakeaways: [
          'JSX must always return a single root element or Fragment (<> ... </>) because functions return one value.',
          'HTML attributes use camelCase in JSX (className, htmlFor, tabIndex).',
          'Curly braces {} evaluate any valid JavaScript expression inside JSX.'
        ],
        codeSample: {
          title: 'JSX Transpilation Breakdown',
          description: 'How Babel and Vite transform JSX tags into function calls.',
          language: 'javascript',
          code: `// JSX:
const badge = <div className="badge">Commander</div>;

// Transpiles to:
const badgeElement = React.createElement('div', { className: 'badge' }, 'Commander');

// Evaluates to Object:
// { $$typeof: Symbol(react.element), type: 'div', props: { className: 'badge', children: 'Commander' } }`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the special property $$typeof: Symbol(react.element) primarily used for?',
            options: [
              'To speed up CSS animations',
              'Security: to prevent Cross-Site Scripting (XSS) via fake JSON server responses',
              'To allocate memory in V8',
              'To tell TypeScript the component props type'
            ],
            correctIndex: 1,
            explanation: 'JSON cannot contain Symbols. React verifies $$typeof === Symbol(react.element) to protect against malicious injected JSON objects.'
          }
        ],
        badgeReward: 'Syntax Alchemist'
      },
      {
        id: 'components-and-props',
        title: 'Components & Props Contract',
        subtitle: 'Unidirectional Flow, Pure Functions & Children Slots',
        chapterId: 'chapter-1',
        level: 'Beginner',
        estimatedMinutes: 9,
        summary: 'Components are pure functions that accept inputs ("props") and return UI descriptors. Props are strictly read-only: a component must never mutate its own props (Unidirectional Data Flow).',
        realWorldScenarioTitle: 'Modular Mars Exploration Rover',
        realWorldScenarioDescription: 'Assemble rover telemetry instruments by passing configuration props down to radar, battery, and laser sub-components. Try mutating a prop and watch React’s immutability shield protect component integrity.',
        mentalModelAnalogy: 'Props are like electrical power cables plugged into an appliance. The vacuum cleaner receives 120V from the outlet, but it cannot change the power station’s voltage output.',
        underTheHoodNotes: [
          'React enforces the "Pure Function" contract: components must not modify their input arguments.',
          'Data flows downward (from parent to child). Children communicate back up via callback functions.',
          'The special prop "children" enables component composition (slots/inversion of control).'
        ],
        keyTakeaways: [
          'Props are immutable (Object.freeze in development mode).',
          'Use props.children to build flexible container components.',
          'Prefer composition over complex inheritance hierarchies.'
        ],
        codeSample: {
          title: 'Component Composition with Props & Children',
          description: 'Passing data down and using children slots.',
          language: 'javascript',
          code: `function CyberCard({ title, badge, children }) {
  return (
    <div className="card">
      <div className="card-header">{title} {badge && <span>{badge}</span>}</div>
      <div className="card-body">{children}</div>
    </div>
  );
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Why are props considered strictly immutable in React?',
            options: [
              'Because JavaScript doesn’t allow objects to be edited',
              'To preserve predictable unidirectional data flow and ensure components behave as pure functions',
              'Because the browser deletes props after the first paint',
              'To reduce CSS file size'
            ],
            correctIndex: 1,
            explanation: 'Immutability ensures parents retain authority over their state without unexpected child side-effects.'
          }
        ],
        badgeReward: 'Composition Architect'
      },
      {
        id: 'virtual-dom-and-diffing',
        title: 'Virtual DOM & Diffing Algorithm',
        subtitle: 'Reconciliation, Heuristics, & Element Identity',
        chapterId: 'chapter-1',
        level: 'Beginner',
        estimatedMinutes: 12,
        summary: 'Direct real DOM manipulations cause browser reflows and repaints. React keeps a lightweight virtual tree in memory. When state updates, React diffs the old and new trees with an O(n) heuristic reconciliation algorithm and patches only the changed DOM attributes.',
        realWorldScenarioTitle: 'Live Reconciliation Diff Radar',
        realWorldScenarioDescription: 'Manipulate dynamic list nodes (prepend, reverse, delete) and watch the reconciler compare Old Tree vs New Tree and highlight patch calculations.',
        mentalModelAnalogy: 'Think of Git version control. You don’t rewrite the entire repository on every commit; Git generates a diff (patch file) of only modified lines.',
        underTheHoodNotes: [
          'Generic tree diffing algorithms have O(n^3) complexity. React achieves O(n) linear complexity using type and key heuristics.',
          'Changing element types (<div> to <section>) completely tears down the old subtree.',
          'Keys give elements a persistent identity across renders.'
        ],
        keyTakeaways: [
          'Virtual DOM diffing guarantees optimal, batched real DOM mutations.',
          'Always supply stable unique keys when rendering dynamic lists.',
          'Changing component keys forces React to unmount the old instance and mount a fresh one.'
        ],
        codeSample: {
          title: 'Heuristic Tree Diffing',
          description: 'How element types determine tree replacement.',
          language: 'javascript',
          code: `// Different types tear down the tree:
// Old: <div className="card"><Counter /></div>
// New: <section className="card"><Counter /></section>
// Result: <Counter /> unmounts, losing all internal state!`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the time complexity of React’s heuristic reconciliation diffing algorithm?',
            options: ['O(n^3)', 'O(n^2)', 'O(n)', 'O(log n)'],
            correctIndex: 2,
            explanation: 'React’s diffing algorithm operates in linear O(n) time by comparing elements level-by-level.'
          }
        ],
        badgeReward: 'Reconciliation Maestro'
      },
      {
        id: 'keys-and-state-reset',
        title: 'Lists, Keys & State Reset Mechanics',
        subtitle: 'State Preservation vs Clean Component Reset with `key`',
        chapterId: 'chapter-1',
        level: 'Beginner',
        estimatedMinutes: 11,
        summary: 'Keys do more than optimize lists: they define component identity. By default, React preserves a component’s local state if it renders in the same position in the tree. To force React to discard an instance and reset its state (e.g. switching between user profiles or chat drafts), give it a dynamic key={userId}.',
        realWorldScenarioTitle: 'Multi-User Chat Messenger Switcher',
        realWorldScenarioDescription: 'Type a private draft message for User A, then switch to User B. Observe how omitting a key dangerously leaks private drafts between users, whereas key={user.id} forces a clean, idiomatic state reset without useEffect!',
        mentalModelAnalogy: 'Imagine hotel room lockers. If a locker has no assigned name tag, the next guest who opens it finds the previous guest’s left-behind luggage. Assigning a unique key tag guarantees hotel staff clear and reset the locker for each new guest.',
        underTheHoodNotes: [
          'React matches component instances by their position in the component tree and their key.',
          'Using array index as key causes inputs to stay anchored to the position rather than the data item when items are reordered or prepended.',
          'Passing key={id} to a component tells React: "When this id changes, treat this as a completely different component instance and reset all local state."'
        ],
        keyTakeaways: [
          'Never use array indices as keys if the list can be sorted, filtered, or prepended.',
          'Use key={userId} to reset form fields, draft boxes, or media players when switching records.',
          'Avoid redundant useEffect(() => { resetForm() }, [id]) code by using key={id} instead.'
        ],
        codeSample: {
          title: 'Resetting State with Keys vs Redundant Effects',
          description: 'Using keys to reset component state cleanly.',
          language: 'javascript',
          code: `// ❌ Messy & bug-prone: Manual reset in useEffect
function ProfileEditor({ user }) {
  const [bio, setBio] = useState(user.bio);
  useEffect(() => {
    setBio(user.bio); // Extra render, flash of old content!
  }, [user.id]);
  return <textarea value={bio} onChange={e => setBio(e.target.value)} />;
}

// ✅ Idiomatic React: Force clean state reset with key
function App({ currentUser }) {
  // When currentUser.id changes, React destroys old ProfileEditor and creates fresh state!
  return <ProfileEditor key={currentUser.id} user={currentUser} />;
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the most idiomatic way in React to completely reset a component’s state when an active ID prop changes?',
            options: [
              'Call window.location.reload()',
              'Pass key={activeId} to the component so React automatically creates a fresh instance',
              'Write a useEffect that calls setState for every single variable',
              'Mutate the props directly'
            ],
            correctIndex: 1,
            explanation: 'Changing the key prop instructs React to tear down the previous component instance and mount a fresh one with initial state.'
          }
        ],
        badgeReward: 'Key Master'
      }
    ]
  },
  {
    id: 'chapter-2',
    number: 2,
    title: 'State & Interactivity',
    subtitle: 'useState, Immutability, Batching, & Form Architecture',
    description: 'Understand how state works across render snapshots, master immutable state updates for objects and nested arrays, lift state cleanly, and master form architectures.',
    level: 'Beginner',
    iconName: 'Zap',
    color: 'from-cyan-400 to-teal-400',
    gradient: 'text-teal-400',
    topics: [
      {
        id: 'usestate-and-batching',
        title: 'useState & Automatic Batching',
        subtitle: 'State as a Snapshot & Queued Updates',
        chapterId: 'chapter-2',
        level: 'Beginner',
        estimatedMinutes: 10,
        summary: 'useState declares a state variable preserved between renders. Setting state requests a re-render with a new snapshot. All updates—even inside promises and timeouts—are automatically batched into a single re-render.',
        realWorldScenarioTitle: 'Flash Sale Inventory & ATM Balance Counter',
        realWorldScenarioDescription: 'Click the rapid withdraw button. Discover the snapshot trap when doing setCount(count + 1) three times vs the functional updater setCount(prev => prev + 1).',
        mentalModelAnalogy: 'Setting state is like ordering at a restaurant. Calling setState hands an order ticket to the kitchen. The kitchen (React) prepares all orders together and serves the finished dish (new render snapshot).',
        underTheHoodNotes: [
          'State inside a render cycle is a fixed constant snapshot.',
          'To queue sequential transformations, pass an updater function: setCount(prev => prev + 1).',
          'Automatic batching saves CPU cycles by combining multiple state updates into a single render pass.'
        ],
        keyTakeaways: [
          'State variables are constant values within the scope of a single render.',
          'Use functional updates whenever next state depends on previous state.',
          'React batches multiple updates inside timeouts and promises.'
        ],
        codeSample: {
          title: 'Direct Assignment vs Functional Updater',
          description: 'Why count + 1 fails when called sequentially.',
          language: 'javascript',
          code: `function Counter() {
  const [count, setCount] = useState(0);

  function handleAdd() {
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    // count becomes 3!
  }
  return <button onClick={handleAdd}>Count: {count}</button>;
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'If count is 5, what will count be after executing: setCount(count + 2); setCount(count + 1); in the same event handler?',
            options: ['8', '6', '7', 'Undefined'],
            correctIndex: 1,
            explanation: 'Both calls refer to snapshot count = 5. The second call replaces the queue with 5 + 1 = 6.'
          }
        ],
        badgeReward: 'State Master'
      },
      {
        id: 'immutable-state-updates',
        title: 'Immutable State Updates (Objects & Arrays)',
        subtitle: 'Reference Equality, Nested Spreads, and Why arr.push() Breaks',
        chapterId: 'chapter-2',
        level: 'Beginner',
        estimatedMinutes: 12,
        summary: 'React determines whether to re-render by comparing the old and new state references using Object.is(prev, next). If you mutate an object or array in place (e.g. arr.push() or obj.name = "X"), the memory reference does not change, causing React to silently skip rendering!',
        realWorldScenarioTitle: 'Starship Shields & Crew Manifest Customizer',
        realWorldScenarioDescription: 'Attempt a direct mutation like ship.shields.forward = 100. Watch React silently refuse to render. Then switch to immutable nested spreading ({ ...prev, shields: { ...prev.shields, forward: 100 } }) and observe instant state reactivity!',
        mentalModelAnalogy: 'Imagine submitting a revised manuscript to a publisher. If you take a red pen and scribble on the original copy in the publisher’s filing cabinet, they don’t know anything changed. If you submit a fresh new copy with a new version number, they immediately publish the update.',
        underTheHoodNotes: [
          'Primitive values (strings, numbers, booleans) are immutable by nature. Objects and arrays are mutable references.',
          'Direct mutations break time-travel debugging, shallow memoization (React.memo), and concurrent rendering.',
          'To update nested objects, every level from the root to the modified property must be shallow-copied.'
        ],
        keyTakeaways: [
          'Never mutate state directly: avoid arr.push(), arr.splice(), and obj.property = value.',
          'For arrays: use [...arr, new] (add), arr.filter() (remove), and arr.map() (update).',
          'For nested objects: spread each level ({ ...prev, nested: { ...prev.nested, val: x } }).'
        ],
        codeSample: {
          title: 'Immutable Array & Object Update Patterns',
          description: 'Safe operations for adding, removing, and updating nested state.',
          language: 'javascript',
          code: `// ❌ BROKEN: Direct mutation (No re-render!)
const handleBroken = () => {
  user.address.city = 'Neo Tokyo';
  items.push('Cyberdeck');
  setUser(user); // Same reference!
};

// ✅ CORRECT: Immutable spreads
const handleCorrect = () => {
  // Update nested object:
  setUser(prev => ({
    ...prev,
    address: { ...prev.address, city: 'Neo Tokyo' }
  }));

  // Add to array:
  setItems(prev => [...prev, 'Cyberdeck']);

  // Remove from array:
  setItems(prev => prev.filter(item => item.id !== removeId));

  // Update item in array:
  setItems(prev => prev.map(item => item.id === targetId ? { ...item, qty: item.qty + 1 } : item));
};`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Why does calling users.push(newUser); setUsers(users); fail to trigger a re-render in React?',
            options: [
              'Because push is not a valid JavaScript method',
              'Because setUsers compares the array reference with Object.is, sees the same pointer in memory, and bails out',
              'Because arrays cannot be stored in useState',
              'Because push is asynchronous'
            ],
            correctIndex: 1,
            explanation: 'React uses shallow reference equality. Mutating the array in place does not change the reference address, so React believes the state has not changed.'
          }
        ],
        badgeReward: 'Immutability Ninja'
      },
      {
        id: 'lifting-state-up',
        title: 'Lifting State Up',
        subtitle: 'Single Source of Truth & Sibling Synchronization',
        chapterId: 'chapter-2',
        level: 'Beginner',
        estimatedMinutes: 9,
        summary: 'When multiple sibling components need to reflect or manipulate the same changing data, lift the shared state up to their closest common ancestor.',
        realWorldScenarioTitle: 'DJ Audio Studio Dual-Deck Sync',
        realWorldScenarioDescription: 'Control two independent audio decks. Watch how adjusting the master tempo in the common parent coordinates both waveforms in real-time.',
        mentalModelAnalogy: 'Two clocks in adjacent rooms will drift if on separate batteries. Connecting both to a single master clock mechanism in the hallway keeps them in lockstep.',
        underTheHoodNotes: [
          'Avoid duplicate state between siblings.',
          'Identify the closest common parent component to host shared state.',
          'Pass setters down as descriptive callbacks.'
        ],
        keyTakeaways: [
          'Maintain a single source of truth for any changing data.',
          'Lift state rather than trying to sync sibling states with effects.',
          'Compute derived values on the fly.'
        ],
        codeSample: {
          title: 'Lifting Sibling State to Shared Ancestor',
          description: 'Shared master BPM controller driving two sound decks.',
          language: 'javascript',
          code: `function DJStudio() {
  const [bpm, setBpm] = useState(128);

  return (
    <div>
      <MasterController bpm={bpm} onBpmChange={setBpm} />
      <AudioDeck label="Deck Alpha" bpm={bpm} onBpmChange={setBpm} />
      <AudioDeck label="Deck Beta" bpm={bpm} onBpmChange={setBpm} />
    </div>
  );
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'When should you lift state up in React?',
            options: [
              'When styling buttons with CSS',
              'When two or more components need access to the same state to stay synchronized',
              'Whenever a file has more than 50 lines',
              'Only when using Redux'
            ],
            correctIndex: 1,
            explanation: 'Lifting state to the closest common ancestor creates a single source of truth for all dependent siblings.'
          }
        ],
        badgeReward: 'Sync Maestro'
      },
      {
        id: 'controlled-vs-uncontrolled',
        title: 'Controlled vs Uncontrolled Forms',
        subtitle: 'React State Truth vs Native DOM Ref Truth',
        chapterId: 'chapter-2',
        level: 'Intermediate',
        estimatedMinutes: 11,
        summary: 'In Controlled components, form data is handled by React component state. In Uncontrolled components, form data is handled by the browser DOM and accessed via useRef or FormData.',
        realWorldScenarioTitle: 'Cyber Security Terminal Form',
        realWorldScenarioDescription: 'Experience real-time password strength calculation and input masking in a controlled input vs one-off submission reading in an uncontrolled input.',
        mentalModelAnalogy: 'Controlled input is like a drone controller: every millimeter of joystick tilt is processed by flight software. Uncontrolled input is like dropping a letter in a mailbox: you only read it at collection time.',
        underTheHoodNotes: [
          'Controlled inputs enable instant validation and formatting on every keystroke.',
          'Controlled inputs cause a re-render on every keystroke.',
          'File inputs (<input type="file" />) are always uncontrolled in React.'
        ],
        keyTakeaways: [
          'Default to controlled inputs for interactive forms.',
          'Use uncontrolled inputs or FormData for large forms or file inputs.',
          'Never transition an input from uncontrolled to controlled by starting with undefined.'
        ],
        codeSample: {
          title: 'Controlled vs Uncontrolled Code Contrast',
          description: 'Comparing state-driven vs ref-driven input.',
          language: 'javascript',
          code: `// Controlled:
<input value={val} onChange={e => setVal(e.target.value)} />

// Uncontrolled:
<input ref={inputRef} defaultValue="admin" />`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Why is an <input type="file" /> always uncontrolled in React?',
            options: [
              'Because React doesn’t support files',
              'Because browser security prevents JavaScript from programmatically setting file input values',
              'Because file inputs don’t emit change events',
              'Because files are too large'
            ],
            correctIndex: 1,
            explanation: 'Browsers forbid scripts from programmatically setting file input values for security.'
          }
        ],
        badgeReward: 'Form Ninja'
      }
    ]
  },
  {
    id: 'chapter-3',
    number: 3,
    title: 'The Lifecycle & Side Effects Masterclass',
    subtitle: 'useEffect, Derived State, Portals, & Imperative Handles',
    description: 'Master the synchronization lifecycle, replace redundant effects with derived values, navigate useLayoutEffect, and master createPortal & useImperativeHandle.',
    level: 'Intermediate',
    iconName: 'Activity',
    color: 'from-emerald-400 to-teal-500',
    gradient: 'text-emerald-400',
    topics: [
      {
        id: 'useeffect-and-cleanup',
        title: 'useEffect Dependency Graph & Cleanup',
        subtitle: 'Synchronization, Subscriptions & Memory Leaks',
        chapterId: 'chapter-3',
        level: 'Intermediate',
        estimatedMinutes: 14,
        summary: 'useEffect lets you synchronize your component with external systems (APIs, WebSockets, DOM listeners). The returned cleanup function runs before re-execution and on unmount.',
        realWorldScenarioTitle: 'Live WebSocket Crypto Price Radar',
        realWorldScenarioDescription: 'Connect to a simulated real-time crypto ticker socket. Watch connection initialization, live price pulses, and the cleanup disconnection sequence preventing memory leaks.',
        mentalModelAnalogy: 'useEffect is like checking into a hotel room. Setup unpacks bags and connects Wi-Fi. Cleanup packs bags and returns the room key when checking out.',
        underTheHoodNotes: [
          'Effects run AFTER the browser paints the screen.',
          'In React Strict Mode (dev), effects run twice on mount to catch missing cleanups.',
          'Missing cleanup functions are the #1 cause of silent memory leaks.'
        ],
        keyTakeaways: [
          'Always return a cleanup function when subscribing to sockets, intervals, or listeners.',
          'Empty deps [] means run once on mount and clean up on unmount.',
          'Never omit variables used in the effect from the dependency array.'
        ],
        codeSample: {
          title: 'Safe WebSocket Connection with Cleanup',
          description: 'A bulletproof effect subscribing to real-time events.',
          language: 'javascript',
          code: `useEffect(() => {
  const socket = new WebSocket(\`wss://feed/\${symbol}\`);
  socket.onmessage = e => setPrice(JSON.parse(e.data).price);
  return () => socket.close(); // Clean up!
}, [symbol]);`
        },
        quiz: [
          {
            id: 'q1',
            question: 'When does the cleanup function returned by useEffect execute?',
            options: [
              'Only when the browser window closes',
              'Before the effect runs again with new dependencies, and when the component unmounts',
              'Immediately before JSX renders',
              'During HTML parsing'
            ],
            correctIndex: 1,
            explanation: 'Before every re-synchronization with new deps, React cleans up the previous effect, and cleans up completely on unmount.'
          }
        ],
        badgeReward: 'Lifecycle Commander'
      },
      {
        id: 'you-might-not-need-an-effect',
        title: '"You Might Not Need an Effect"',
        subtitle: 'Derived State, Calculated Values, and Event-Driven Logic',
        chapterId: 'chapter-3',
        level: 'Intermediate',
        estimatedMinutes: 12,
        summary: 'One of the most widespread React anti-patterns is using useEffect to sync state, transform data, or handle user events. If a value can be calculated from existing props or state, compute it directly during rendering! If logic is triggered by a specific user interaction, put it in the event handler.',
        realWorldScenarioTitle: 'E-Commerce Filter & Cart Calculation Lab',
        realWorldScenarioDescription: 'Observe how storing filtered items and cart totals in separate state with useEffect triggers redundant double-renders and stale flash bugs, vs computing them directly during render with zero extra renders!',
        mentalModelAnalogy: 'Using useEffect for derived state is like recalculating your grocery bill, saving it in a notebook, and then scheduling a meeting with yourself tomorrow to read the notebook. Just calculate the sum at the cash register!',
        underTheHoodNotes: [
          'Updating state inside useEffect triggers a second, cascading render pass in the browser.',
          'Calculating values during render runs synchronously, ensuring the UI is never displayed in a stale, intermediate state.',
          'Reserve useEffect strictly for synchronizing with external systems outside React control.'
        ],
        keyTakeaways: [
          'Do not use effects to transform data for rendering (e.g. filtering a list). Calculate it in the render body.',
          'Do not use effects to sync two pieces of state. Lift state up or derive the second value.',
          'Code that runs because a user clicked a button belongs in the onClick handler, not in an effect.'
        ],
        codeSample: {
          title: 'Anti-pattern vs Idiomatic Derived State',
          description: 'Eliminating redundant effects and extra render passes.',
          language: 'javascript',
          code: `// ❌ ANTI-PATTERN: Redundant state + redundant effect (2 renders!)
const [query, setQuery] = useState('');
const [filteredItems, setFilteredItems] = useState(items);
useEffect(() => {
  setFilteredItems(items.filter(i => i.name.includes(query)));
}, [query, items]);

// ✅ IDIOMATIC REACT: Derived value during render (1 render!)
const [query, setQuery] = useState('');
const filteredItems = items.filter(i => i.name.includes(query));`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Why is computing const filteredList = list.filter(...) directly in the component body better than storing filteredList in useState with a useEffect?',
            options: [
              'Because useEffect cannot read arrays',
              'It eliminates an unnecessary second re-render pass and prevents stale state visual flashes',
              'Because useState is deprecated',
              'It makes the JavaScript bundle smaller'
            ],
            correctIndex: 1,
            explanation: 'Calling setState inside useEffect forces React to render once with old data, and then immediately re-render a second time. Derived state computes instantly in a single render.'
          }
        ],
        badgeReward: 'Effect Purist'
      },
      {
        id: 'uselayouteffect-vs-useeffect',
        title: 'useLayoutEffect vs useEffect',
        subtitle: 'Painting Cycle & Eliminating Layout Flicker',
        chapterId: 'chapter-3',
        level: 'Intermediate',
        estimatedMinutes: 11,
        summary: 'useEffect runs asynchronously AFTER the browser paints pixels. useLayoutEffect runs synchronously BEFORE the browser paints. Use it to measure DOM layout before the user sees it.',
        realWorldScenarioTitle: 'Dynamic Tooltip Position & Layout Flicker Lab',
        realWorldScenarioDescription: 'Toggle between useEffect and useLayoutEffect while positioning a tooltip next to a fluctuating target. See the visible layout flicker with useEffect vs the instantaneous lock with useLayoutEffect.',
        mentalModelAnalogy: 'useLayoutEffect is adjusting stage lighting behind closed curtains before the audience sees the play. useEffect is opening the curtains first, then turning on the light.',
        underTheHoodNotes: [
          'Browser rendering cycle: React DOM commit -> useLayoutEffect (sync) -> Browser paints -> useEffect (async).',
          'useLayoutEffect blocks browser painting. Heavy computations in it freeze the UI.',
          '99% of effects should use standard useEffect.'
        ],
        keyTakeaways: [
          'Default to useEffect to avoid blocking browser paint.',
          'Switch to useLayoutEffect when you observe visual layout jumps or need DOM bounding rect measurements.',
          'useLayoutEffect warns in Server-Side Rendering (SSR).'
        ],
        codeSample: {
          title: 'Measuring Tooltip Coordinates with useLayoutEffect',
          description: 'Synchronous measurement before paint.',
          language: 'javascript',
          code: `useLayoutEffect(() => {
  const rect = targetRef.current.getBoundingClientRect();
  setCoords({ top: rect.top - 40, left: rect.left });
}, []);`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the critical timing difference between useLayoutEffect and useEffect?',
            options: [
              'useLayoutEffect runs after paint; useEffect runs before paint',
              'useLayoutEffect runs synchronously before browser paint; useEffect runs asynchronously after paint',
              'useLayoutEffect only runs in production',
              'useEffect only runs once'
            ],
            correctIndex: 1,
            explanation: 'useLayoutEffect executes synchronously after DOM mutations but before the browser paints pixels on screen.'
          }
        ],
        badgeReward: 'Paint Optimizer'
      },
      {
        id: 'useref-escape-hatch',
        title: 'useRef - The Render Escape Hatch',
        subtitle: 'Mutable Containers, DOM Access, & Silent Memory',
        chapterId: 'chapter-3',
        level: 'Intermediate',
        estimatedMinutes: 10,
        summary: 'useRef returns a mutable object { current: initialValue } that persists across renders without triggering a re-render when mutated. Perfect for DOM nodes, timer IDs, and tracking previous state.',
        realWorldScenarioTitle: 'High-Speed Precision Stopwatch & DOM Focus Lens',
        realWorldScenarioDescription: 'Run a 10ms stopwatch and interactive particle canvas without triggering 60 renders per second in React.',
        mentalModelAnalogy: 'useRef is like a secret pocket in your coat. You can slip notes in and out without changing what your coat looks like on the outside.',
        underTheHoodNotes: [
          'Mutating ref.current does NOT schedule a re-render.',
          'Do not read or write ref.current during the JSX render phase.',
          'Forwarding refs requires React.forwardRef.'
        ],
        keyTakeaways: [
          'If a value affects visual output, use useState.',
          'If a value is internal (timer IDs, scroll positions, cache), use useRef.',
          'Mutating ref.current is an instantaneous synchronous mutation.'
        ],
        codeSample: {
          title: 'Timer ID Stored in Ref',
          description: 'Clearing intervals across renders.',
          language: 'javascript',
          code: `const timerRef = useRef(null);
const start = () => timerRef.current = setInterval(tick, 1000);
const stop = () => clearInterval(timerRef.current);`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What happens when you update ref.current = 100?',
            options: [
              'React re-renders immediately',
              'The value changes silently in memory without triggering a re-render',
              'React resets component state',
              'The browser refreshes'
            ],
            correctIndex: 1,
            explanation: 'Updating a ref is a plain JavaScript mutation that React does not track for re-rendering.'
          }
        ],
        badgeReward: 'Ref Guardian'
      },
      {
        id: 'portals-and-imperative-handle',
        title: 'Portals & Imperative Handles',
        subtitle: 'Escaping CSS Stacking Contexts (createPortal) & useImperativeHandle',
        chapterId: 'chapter-3',
        level: 'Intermediate',
        estimatedMinutes: 13,
        summary: 'createPortal renders children into a different part of the DOM tree (like document.body) while preserving React event bubbling, escaping ancestor overflow: hidden and z-index clipping. useImperativeHandle customizes the instance value exposed when parents use a ref on your component.',
        realWorldScenarioTitle: 'Z-Index Stacking Context Trap & Audio Core Handle',
        realWorldScenarioDescription: 'Watch a modal get clipped inside an ancestor card with overflow: hidden and transform, then toggle createPortal to watch it break free and overlay the entire screen! Then invoke custom methods on an audio core component via useImperativeHandle.',
        mentalModelAnalogy: 'createPortal is like a wormhole: an astronaut enters a portal door in a small room on Earth and steps out directly onto the surface of the Moon, yet their radio communications still route back to Mission Control on Earth.',
        underTheHoodNotes: [
          'Even though a portal element lives elsewhere in the real DOM tree (e.g. document.body), it still behaves as a child in the React component tree (events bubble up as normal).',
          'useImperativeHandle(ref, createHandle, [deps]) prevents exposing raw DOM nodes to parents, providing an intentional, restricted API.',
          'Always pair useImperativeHandle with forwardRef in React 18 (in React 19, ref is passed directly as a standard prop).'
        ],
        keyTakeaways: [
          'Use createPortal for modals, tooltips, popovers, and floating dropdowns.',
          'Portals preserve React context and synthetic event propagation.',
          'Use useImperativeHandle sparingly for imperative actions (focus, play, scroll, reset).'
        ],
        codeSample: {
          title: 'Portal & Imperative Handle Patterns',
          description: 'Teleporting modals and exposing component handles.',
          language: 'javascript',
          code: `// 1. Teleporting modal with createPortal:
function Modal({ children, isOpen }) {
  if (!isOpen) return null;
  return createPortal(
    <div className="modal-backdrop">{children}</div>,
    document.body
  );
}

// 2. Custom handle with useImperativeHandle:
const VideoPlayer = forwardRef((props, ref) => {
  const videoRef = useRef(null);
  useImperativeHandle(ref, () => ({
    playVideo: () => videoRef.current.play(),
    seekTo: (sec) => { videoRef.current.currentTime = sec; }
  }));
  return <video ref={videoRef} src={props.src} />;
});`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What happens to synthetic React events (like onClick) triggered inside a createPortal element rendered in document.body?',
            options: [
              'They are lost and cannot be caught',
              'They bubble up through the React component tree to parent components as if the portal was rendered inline',
              'They crash the application',
              'They bubble only through native window event listeners'
            ],
            correctIndex: 1,
            explanation: 'Even though the real DOM node is placed in document.body, React event bubbling follows the React component tree hierarchy.'
          }
        ],
        badgeReward: 'Portal Master'
      }
    ]
  },
  {
    id: 'chapter-4',
    number: 4,
    title: 'Performance & Optimization Architecture',
    subtitle: 'Re-renders, Memoization, Virtualization, & Code Splitting',
    description: 'Diagnose wasted re-renders with flamegraphs, achieve referential stability with useCallback/useMemo, render 100,000 items with virtualization, and code-split bundles with React.lazy & useId.',
    level: 'Advanced',
    iconName: 'TrendingUp',
    color: 'from-amber-400 to-orange-500',
    gradient: 'text-amber-400',
    topics: [
      {
        id: 'rerender-cascades-and-memo',
        title: 'Re-render Cascades & React.memo',
        subtitle: 'Flamegraph Heatmaps & Shallow Prop Comparison',
        chapterId: 'chapter-4',
        level: 'Advanced',
        estimatedMinutes: 13,
        summary: 'When a parent component re-renders, all child components re-render recursively by default. React.memo wraps a component to skip re-rendering if its props are shallowly equal to the previous render.',
        realWorldScenarioTitle: 'Corporate Hierarchy Flamegraph Heatmap',
        realWorldScenarioDescription: 'Type in a CEO department update. Watch un-memoized branch nodes flash red from wasted re-renders vs React.memo protected nodes staying green and idle.',
        mentalModelAnalogy: 'A CEO sending an email: without memoization, every manager re-prints and distributes the entire manual to every employee. With memoization, only employees whose duties changed receive an update.',
        underTheHoodNotes: [
          'A component re-renders for 4 reasons: state change, parent re-render, context change, hook update.',
          'React.memo does a shallow comparison (Object.is) on props.',
          'Passing inline functions () => {} breaks React.memo unless stabilized with useCallback.'
        ],
        keyTakeaways: [
          'Parent re-renders cascade down by default.',
          'React.memo prevents child re-renders only if all props remain referentially identical.',
          'Do not wrap every component in memo prematurely; measure with profilers first.'
        ],
        codeSample: {
          title: 'Protecting Heavy Components with React.memo',
          description: 'Skipping renders when props are identical.',
          language: 'javascript',
          code: `const EmployeeCard = React.memo(function EmployeeCard({ name, department }) {
  return <div>{name} - {department}</div>;
});`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Why does passing an inline function <Child onClick={() => doWork()} /> break React.memo(Child)?',
            options: [
              'Because arrow functions are invalid in JSX',
              'Because a brand new function instance is created in memory on every parent render, failing shallow reference equality',
              'Because onClick is a reserved keyword',
              'Because React.memo only works on strings'
            ],
            correctIndex: 1,
            explanation: 'In JavaScript () => {} !== () => {}. Every parent render instantiates a new function reference, breaking shallow equality.'
          }
        ],
        badgeReward: 'Flamegraph Hunter'
      },
      {
        id: 'usecallback-and-usememo',
        title: 'useCallback & useMemo in Action',
        subtitle: 'Referential Stability & Heavy Computational Caching',
        chapterId: 'chapter-4',
        level: 'Advanced',
        estimatedMinutes: 14,
        summary: 'useMemo caches the result of an expensive calculation. useCallback caches a function definition between renders to preserve referential equality.',
        realWorldScenarioTitle: 'Physics Engine & Prime Number Stress Test',
        realWorldScenarioDescription: 'Run a calculation of 40,000 prime numbers while dragging an interactive particle slider. Feel the lag spikes disappear when useMemo & useCallback are enabled.',
        mentalModelAnalogy: 'useMemo is saving the result of a tax audit on paper rather than recalculating every receipt when asked. useCallback is keeping the same official notary stamp rather than manufacturing a new one each morning.',
        underTheHoodNotes: [
          'useMemo runs DURING rendering: do not perform side effects inside it.',
          'useCallback(fn, deps) is equivalent to useMemo(() => fn, deps).',
          'Use useMemo for expensive CPU loops and stabilizing object references in effect dependency arrays.'
        ],
        keyTakeaways: [
          'Measure before optimizing: don’t add useMemo for cheap operations.',
          'Use useCallback to stabilize functions passed to React.memo children.',
          'Stabilize non-primitive objects in useEffect dependency arrays with useMemo.'
        ],
        codeSample: {
          title: 'Stabilizing Values and Callbacks',
          description: 'Caching computations and function definitions.',
          language: 'javascript',
          code: `const filtered = useMemo(() => items.filter(heavyFilter), [items, query]);
const onSelect = useCallback((id) => handleSelect(id), []);`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the relationship between useCallback and useMemo?',
            options: [
              'They do opposite things',
              'useCallback(fn, deps) is syntactically equivalent to useMemo(() => fn, deps)',
              'useCallback is only for classes',
              'useMemo runs after paint'
            ],
            correctIndex: 1,
            explanation: 'useCallback caches a function instance, which is identical to passing a function factory to useMemo.'
          }
        ],
        badgeReward: 'Referential Master'
      },
      {
        id: 'virtualized-lists',
        title: 'Virtualized Lists & Windowing',
        subtitle: 'Rendering 100,000 Items at 60 FPS',
        chapterId: 'chapter-4',
        level: 'Advanced',
        estimatedMinutes: 12,
        summary: 'Rendering 10,000+ DOM nodes causes severe lag and high memory consumption. Virtualization (Windowing) solves this by creating DOM nodes only for items currently visible in the scroll viewport.',
        realWorldScenarioTitle: '50,000 Planetary Log Events Viewer',
        realWorldScenarioDescription: 'Scroll through 50,000 real-time log entries. Inspect the live viewport diagnostics scanner to see that only ~12 DOM nodes exist at any given time!',
        mentalModelAnalogy: 'Looking at a panoramic landscape through a window. You don’t need to project the entire 50-mile horizon inside your room; you only render the rectangle visible through your window pane.',
        underTheHoodNotes: [
          'Virtualization calculates startIndex = scrollTop / itemHeight and endIndex = (scrollTop + windowHeight) / itemHeight.',
          'A phantom spacer provides the native scrollbar track.',
          'Items are translated with CSS translateY to maintain correct positions.'
        ],
        keyTakeaways: [
          'Never render raw arrays with thousands of items directly to the DOM.',
          'Virtualization maintains a tiny, constant DOM footprint regardless of list size.',
          'Production libraries include TanStack Virtual and react-window.'
        ],
        codeSample: {
          title: 'Core Virtualization Math in React',
          description: 'Calculating visible slice and scroll offsets.',
          language: 'javascript',
          code: `const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight));
const endIndex = Math.min(items.length, Math.floor((scrollTop + windowHeight) / itemHeight));
const visibleItems = items.slice(startIndex, endIndex);`
        },
        quiz: [
          {
            id: 'q1',
            question: 'How many DOM nodes does a virtualized list of 100,000 items typically create in the browser?',
            options: ['100,000', '50,000', 'Only about 10-25 visible items + buffer', '0'],
            correctIndex: 2,
            explanation: 'Virtualization keeps only the visible window plus overscan in the DOM, keeping memory footprint constant.'
          }
        ],
        badgeReward: 'Windowing Wizard'
      },
      {
        id: 'code-splitting-and-useid',
        title: 'Code Splitting (React.lazy) & Accessible useId',
        subtitle: 'Dynamic Module Imports, Suspense Chunking, & Hydration-Safe IDs',
        chapterId: 'chapter-4',
        level: 'Advanced',
        estimatedMinutes: 13,
        summary: 'Shipping massive monolithic JavaScript bundles ruins mobile performance. React.lazy lets you dynamically import components on demand alongside Suspense. Pairing this with useId() generates unique, hydration-safe, collision-free accessibility IDs across server and client.',
        realWorldScenarioTitle: 'Bundle-Level Dynamic Chunk Loading & Form Accessibility',
        realWorldScenarioDescription: 'Simulate downloading a 580 kB analytics chunk on-demand with React.lazy and Suspense fallback. Then inspect how useId() generates deterministic IDs (:r0:, :r1:) binding inputs to labels across duplicate components with zero collisions.',
        mentalModelAnalogy: 'React.lazy is like streaming movies on Netflix rather than buying the entire physical DVD encyclopedia before watching the first episode. useId is like issuing unique passport numbers: no two citizens will ever share the same identifier even if they share the exact same name.',
        underTheHoodNotes: [
          'React.lazy takes a function that calls dynamic import(). It must return a Promise resolving to a module with a default export.',
          'useId generates a string containing : (e.g. :r1:) which is invalid in querySelector to prevent accidental manual DOM querying.',
          'useId guarantees identical IDs between Server-Side Rendering (SSR) and client hydration, eliminating hydration mismatch errors.'
        ],
        keyTakeaways: [
          'Code-split heavy modals, rich text editors, and routes with React.lazy.',
          'Always wrap React.lazy components inside a <Suspense fallback={<Skeleton />}> boundary.',
          'Use useId() for htmlFor/id accessibility bindings in reusable form components.'
        ],
        codeSample: {
          title: 'Code Splitting and Accessible useId in Action',
          description: 'Dynamic chunk importing and accessible form bindings.',
          language: 'javascript',
          code: `// 1. Dynamic Bundle Splitting
const HeavyDashboard = React.lazy(() => import('./HeavyDashboard'));

function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <HeavyDashboard />
    </Suspense>
  );
}

// 2. Hydration-safe accessible form binding
function AccessibleInput({ label }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} type="text" />
    </div>
  );
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Why should you use useId() instead of Math.random() to generate input IDs in reusable components?',
            options: [
              'Math.random() is deprecated in React',
              'Math.random() produces different IDs on the server and client, causing React SSR hydration mismatch errors',
              'useId() makes inputs load 50% faster',
              'Math.random() only works in class components'
            ],
            correctIndex: 1,
            explanation: 'useId() generates deterministic IDs based on component tree position, ensuring exact matching between server-rendered HTML and client hydration.'
          }
        ],
        badgeReward: 'Chunk Commander'
      }
    ]
  },
  {
    id: 'chapter-5',
    number: 5,
    title: 'State Architecture & Design Patterns',
    subtitle: 'Context Architecture, useReducer State Machines, & Custom Hooks',
    description: 'Structure scalable application state without prop drilling or render cascades. Model complex flows as deterministic State Machines and build a production-grade Custom Hook arsenal.',
    level: 'Advanced',
    iconName: 'Layers',
    color: 'from-purple-500 to-indigo-500',
    gradient: 'text-purple-400',
    topics: [
      {
        id: 'context-api-architecture',
        title: 'Context API: The Re-render Pitfall',
        subtitle: 'Splitting State & Dispatch to Stop Cascades',
        chapterId: 'chapter-5',
        level: 'Advanced',
        estimatedMinutes: 12,
        summary: 'React Context allows sharing data across the component tree without prop drilling. Any component calling useContext(Context) re-renders when the context value changes. Fix this by splitting State and Dispatch into separate contexts.',
        realWorldScenarioTitle: 'Smart Home IoT Automation Hub',
        realWorldScenarioDescription: 'Toggle devices in a smart home. Compare a monolithic unified context (where lighting changes trigger unnecessary camera re-renders) vs split contexts.',
        mentalModelAnalogy: 'Monolithic context is a loudspeaker in a town square: every announcement wakes up everyone. Split context is direct private radio channels: heating technicians only hear temperature alerts.',
        underTheHoodNotes: [
          'Context is dependency injection, not a complete state manager.',
          'When provider value object changes reference, all consumers re-render.',
          'Splitting StateContext and DispatchContext prevents action-only buttons from re-rendering.'
        ],
        keyTakeaways: [
          'Separate frequently changing data from rarely changing data.',
          'Separate state context from dispatch context.',
          'Memoize context provider values with useMemo.'
        ],
        codeSample: {
          title: 'Split Context Pattern',
          description: 'Separating state and dispatch contexts.',
          language: 'javascript',
          code: `const StateContext = createContext(null);
const DispatchContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, dispatch] = useReducer(authReducer, init);
  return (
    <DispatchContext.Provider value={dispatch}>
      <StateContext.Provider value={user}>{children}</StateContext.Provider>
    </DispatchContext.Provider>
  );
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What causes all consumers of a React Context to re-render?',
            options: [
              'When window dimensions change',
              'Whenever Context.Provider value receives a new reference that fails Object.is equality',
              'Only if React.memo is removed',
              'Whenever images load'
            ],
            correctIndex: 1,
            explanation: 'React compares provider value references using Object.is. When changed, every consuming component re-renders.'
          }
        ],
        badgeReward: 'Context Architect'
      },
      {
        id: 'usereducer-state-machine',
        title: 'useReducer as a Finite State Machine',
        subtitle: 'Predictable Transitions & Rocket Launchpad FSM',
        chapterId: 'chapter-5',
        level: 'Advanced',
        estimatedMinutes: 13,
        summary: 'When state logic becomes complex or when next state depends on previous state transitions, useReducer is superior to multiple useState hooks. Modeled as a Finite State Machine (FSM), it eliminates impossible states.',
        realWorldScenarioTitle: 'Falcon Orbital Rocket Launchpad Control',
        realWorldScenarioDescription: 'Execute a launch sequence (IDLE -> ARMED -> FUELING -> COUNTDOWN -> LAUNCH -> ORBIT). Attempt invalid operations (e.g. launching before fueling) and watch the state machine prevent failure.',
        mentalModelAnalogy: 'A subway turnstile: you can only push through after dropping a token. Trying to push without a token does nothing; dropping a token when already unlocked does not double-unlock.',
        underTheHoodNotes: [
          'Reducer functions must be pure: (state, action) => newState.',
          'Actions describe WHAT happened, not HOW state should mutate.',
          'FSMs eliminate impossible states like { loading: true, error: true }.'
        ],
        keyTakeaways: [
          'Prefer useReducer over multiple useState calls for interrelated state.',
          'Define explicit states (enums/strings) to prevent invalid transitions.',
          'Dispatch intentions, not mutations.'
        ],
        codeSample: {
          title: 'Mission Control FSM Reducer',
          description: 'Pure reducer enforcing valid stage transitions.',
          language: 'javascript',
          code: `function launchReducer(state, action) {
  switch (state) {
    case 'IDLE': return action.type === 'ARM' ? 'ARMED' : state;
    case 'ARMED': return action.type === 'FUEL' ? 'FUELING' : state;
    default: return state;
  }
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the key benefit of modeling state transitions with a reducer rather than multiple boolean useState flags?',
            options: [
              'It makes bundles smaller',
              'It prevents impossible states where conflicting booleans are true simultaneously',
              'It turns synchronous code into Web Workers',
              'It eliminates TypeScript'
            ],
            correctIndex: 1,
            explanation: 'State machines guarantee that impossible states cannot exist.'
          }
        ],
        badgeReward: 'FSM Commander'
      },
      {
        id: 'custom-hooks-arsenal',
        title: 'Custom Hooks Engineering',
        subtitle: 'Logic Encapsulation & Reusable Hook Factory',
        chapterId: 'chapter-5',
        level: 'Advanced',
        estimatedMinutes: 12,
        summary: 'Custom Hooks extract component logic into reusable functions. They share stateful LOGIC, not state itself: each component calling a custom hook gets its own isolated state.',
        realWorldScenarioTitle: 'Interactive Production Hook Armory',
        realWorldScenarioDescription: 'Test four custom hooks live: useDebounce (throttling queries), useLocalStorage (persistence), useWindowSize (viewport telemetry), and useOnlineStatus.',
        mentalModelAnalogy: 'Modular power tool attachments. The motor (React hook lifecycle) is standard, but you can plug in a drill, saw, or sander attachment (custom hook) to any project.',
        underTheHoodNotes: [
          'Custom hook names must start with "use" so linters enforce the Rules of Hooks.',
          'Hooks must only be called at top level (never in loops or conditions).',
          'Two components calling useDebounce() do NOT share debounced state.'
        ],
        keyTakeaways: [
          'Extract repetitive useEffect and useState patterns into clean custom hooks.',
          'Keep custom hooks focused on a single responsibility.',
          'Return tuples for flexible naming or objects for multiple values.'
        ],
        codeSample: {
          title: 'Building a Production useDebounce Hook',
          description: 'Delaying value propagation.',
          language: 'javascript',
          code: `function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'If ComponentA and ComponentB both call useLocalStorage("theme", "dark"), do they share the same internal React state variable?',
            options: [
              'Yes, custom hooks are singletons',
              'No, each component gets its own independent state instance',
              'Only if rendered in the same div',
              'Only with Redux'
            ],
            correctIndex: 1,
            explanation: 'Custom hooks share stateful logic, not state instances.'
          }
        ],
        badgeReward: 'Hook Alchemist'
      }
    ]
  },
  {
    id: 'chapter-6',
    number: 6,
    title: 'Concurrent Mode & Fiber Architecture',
    subtitle: 'useTransition, useDeferredValue, Suspense, & Fiber Work Loop',
    description: 'Master non-blocking concurrent rendering with useTransition and useDeferredValue, build resilient async UI with Suspense and Error Boundaries, and explore the internal Fiber work loop.',
    level: 'Master',
    iconName: 'Sparkles',
    color: 'from-rose-500 to-pink-500',
    gradient: 'text-rose-400',
    topics: [
      {
        id: 'concurrent-mode-and-usetransition',
        title: 'Concurrent Mode & useTransition',
        subtitle: 'Interruptible Rendering & Urgent vs Transition Updates',
        chapterId: 'chapter-6',
        level: 'Master',
        estimatedMinutes: 15,
        summary: 'Prior to React 18, rendering was synchronous and un-interruptible. Concurrent React introduces interruptible rendering. useTransition marks non-urgent updates as transitions that yield to urgent user keystrokes.',
        realWorldScenarioTitle: '10,000 Data Matrix: Blocking vs Non-Blocking UI',
        realWorldScenarioDescription: 'Filter 10,000 animated nodes in real-time. In Standard Blocking mode, typing freezes. In Concurrent useTransition mode, typing remains silky smooth 60fps!',
        mentalModelAnalogy: 'Standard React is a one-lane highway: an oversized truck blocks everyone. Concurrent React is a multi-lane highway: sports cars (keystrokes) overtake slow trucks (heavy list renders).',
        underTheHoodNotes: [
          'Urgent updates: Typing, clicking, pressing keys require instant feedback.',
          'Transition updates: Changing views or filtering tables can yield.',
          'React yields execution back to the browser every 5ms.'
        ],
        keyTakeaways: [
          'Wrap heavy updates in startTransition(() => setFilter(val)).',
          'Use isPending to show subtle loading indicators.',
          'Never wrap direct input bindings (e.g. e.target.value) in startTransition.'
        ],
        codeSample: {
          title: 'Non-blocking Filtering with useTransition',
          description: 'Separating urgent input from non-urgent heavy rendering.',
          language: 'javascript',
          code: `const [inputVal, setInputVal] = useState('');
const [filter, setFilter] = useState('');
const [isPending, startTransition] = useTransition();

const handleChange = e => {
  setInputVal(e.target.value); // Urgent!
  startTransition(() => setFilter(e.target.value)); // Non-urgent!
};`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the primary benefit of wrapping an update inside startTransition?',
            options: [
              'It runs in a Web Worker',
              'It marks the update as non-urgent so it can be interrupted if the user performs higher priority actions like typing',
              'It makes network requests faster',
              'It caches server responses'
            ],
            correctIndex: 1,
            explanation: 'Transitions mark state updates as interruptible, keeping user inputs responsive.'
          }
        ],
        badgeReward: 'Concurrency Master'
      },
      {
        id: 'usedeferredvalue',
        title: 'useDeferredValue',
        subtitle: 'Deferring Costly Subtrees & Latency Smoothing',
        chapterId: 'chapter-6',
        level: 'Master',
        estimatedMinutes: 12,
        summary: 'useDeferredValue accepts a value and returns a deferred copy that lags behind during high-priority updates. Similar to debouncing, but built into React’s concurrent scheduler with no fixed timeout delay.',
        realWorldScenarioTitle: 'High-Density Audio Harmonic Spectrum Analyzer',
        realWorldScenarioDescription: 'Drag an interactive frequency slider. The needle moves with 0 latency while the complex SVG harmonic graph catches up smoothly via useDeferredValue without dropping frames.',
        mentalModelAnalogy: 'A camera autofocus tracking a fast-moving athlete. The runner moves instantly; the lens adjusts focal plane smoothly without halting the race.',
        underTheHoodNotes: [
          'Unlike setTimeout debounce, useDeferredValue updates immediately after the initial urgent render completes.',
          'Check if deferredValue !== value to indicate stale content.',
          'Works best when child receiving deferred value is memoized with React.memo.'
        ],
        keyTakeaways: [
          'Use useDeferredValue when receiving values via props that you cannot wrap in startTransition yourself.',
          'Provide visual cues when deferredValue !== value (e.g. opacity 0.6).',
          'Far more responsive than traditional debouncing.'
        ],
        codeSample: {
          title: 'Deferring Heavy Graph Calculation',
          description: 'Instant slider paired with deferred rendering.',
          language: 'javascript',
          code: `function AudioSpectrum({ frequency }) {
  const deferredFrequency = useDeferredValue(frequency);
  const isStale = deferredFrequency !== frequency;
  return <div style={{ opacity: isStale ? 0.6 : 1 }}><HeavyPlot freq={deferredFrequency} /></div>;
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'How does useDeferredValue differ from a standard setTimeout debounce?',
            options: [
              'useDeferredValue is only for CSS',
              'useDeferredValue has no fixed millisecond delay; it updates as soon as the main thread is idle',
              'setTimeout debounce is part of React core',
              'useDeferredValue runs on the server'
            ],
            correctIndex: 1,
            explanation: 'useDeferredValue integrates with React’s scheduler and renders as fast as CPU allows.'
          }
        ],
        badgeReward: 'Latency Hunter'
      },
      {
        id: 'suspense-and-error-boundaries',
        title: 'Suspense & Error Boundaries',
        subtitle: 'Declarative Loading Fallbacks & Resilience Circuit Breakers',
        chapterId: 'chapter-6',
        level: 'Master',
        estimatedMinutes: 13,
        summary: 'Suspense lets you declaratively coordinate loading states for async components. Error Boundaries act as JavaScript circuit breakers in the React tree: catching errors anywhere in child hierarchies and displaying fallback UI.',
        realWorldScenarioTitle: 'Mars Rover Telemetry & Circuit Breaker',
        realWorldScenarioDescription: 'Simulate high-latency deep-space telemetry with declarative skeletons. Trigger a simulated solar flare error and observe the Error Boundary safely isolate the crashed module.',
        mentalModelAnalogy: 'An electrical circuit breaker in your house. If the microwave short-circuits, the kitchen breaker trips, but the living room lights and refrigerator keep running.',
        underTheHoodNotes: [
          'Error boundaries catch errors during the React render lifecycle.',
          'Suspense catches thrown Promises during render.',
          'Error boundaries do NOT catch errors inside event handlers or setTimeout.'
        ],
        keyTakeaways: [
          'Wrap independent modules in granular Error Boundaries.',
          'Use Suspense to coordinate multiple loading states.',
          'Always provide a "Try Again" recovery button.'
        ],
        codeSample: {
          title: 'Resilient Dashboard Architecture',
          description: 'Isolating flaky sub-trees with fallbacks.',
          language: 'javascript',
          code: `<ErrorBoundary fallback={<ErrorFallback />}>
  <Suspense fallback={<Skeleton />}>
    <MarsAtmosphericFeed />
  </Suspense>
</ErrorBoundary>`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What types of errors CANNOT be caught by a React Error Boundary?',
            options: [
              'Errors thrown during child rendering',
              'Errors in event handlers (e.g. onClick) and async timers',
              'Errors in child useEffect hooks',
              'Errors in useMemo'
            ],
            correctIndex: 1,
            explanation: 'Error boundaries catch errors during the render phase. Errors in event handlers occur outside render and need try/catch.'
          }
        ],
        badgeReward: 'Circuit Breaker'
      },
      {
        id: 'react-fiber-deep-dive',
        title: 'React Fiber & The Work Loop',
        subtitle: 'Reconciliation Lanes, Schedulers, & Time-Slicing',
        chapterId: 'chapter-6',
        level: 'Master',
        estimatedMinutes: 16,
        summary: 'React Fiber is the complete rewrite of React’s reconciliation engine. A Fiber is a JavaScript object representing a unit of work. It splits work into an interruptible Render phase and a synchronous Commit phase.',
        realWorldScenarioTitle: 'Interactive Fiber Work Loop Stepper',
        realWorldScenarioDescription: 'Step through the Fiber work loop in real-time. Watch the pointer traverse child, sibling, and return pointers, and observe the double-buffering pointer swap.',
        mentalModelAnalogy: 'Old React was an elevator that couldn’t be stopped. React Fiber is a smart elevator that pauses at intermediate floors to pick up emergency personnel before continuing.',
        underTheHoodNotes: [
          'Each Fiber holds child, sibling, and return pointers.',
          'Double Buffering: React maintains current and workInProgress trees, swapping the pointer atomically at commit time.',
          'Work is organized into 31 Priority Lanes.'
        ],
        keyTakeaways: [
          'Fiber turned React’s recursive call stack into an interruptible linked-list traversal loop.',
          'Double buffering ensures users never see partially updated DOM trees.',
          'Time-slicing yields control back to the browser every 5ms.'
        ],
        codeSample: {
          title: 'The Conceptual Fiber Work Loop',
          description: 'Iterating over work units while yielding to the host.',
          language: 'javascript',
          code: `function workLoopConcurrent() {
  while (workInProgress !== null && !shouldYieldToHost()) {
    performUnitOfWork(workInProgress);
  }
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Why does React Fiber use a singly linked list with child, sibling, and return pointers instead of a recursive call stack?',
            options: [
              'Linked lists use zero memory',
              'A recursive call stack cannot be paused or resumed, while a linked-list work loop can pause anytime and resume later',
              'Recursion was deprecated in ES6',
              'To avoid variables'
            ],
            correctIndex: 1,
            explanation: 'With a recursive call stack, execution cannot pause. A linked-list loop can check frame time after each node and yield back to the browser.'
          }
        ],
        badgeReward: 'Fiber Architect'
      }
    ]
  },
  {
    id: 'chapter-7',
    number: 7,
    title: 'Production Ecosystem & Architecture',
    subtitle: 'Routing, Lazy Loading, External Stores, TanStack Query, & Testing',
    description: 'Master the production architecture layer: client-side routing with nested layouts, bundle-level code splitting, external global stores (Zustand vs Redux Toolkit), server state caching, and high-performance forms with Vitest testing.',
    level: 'Master',
    iconName: 'Sparkles',
    color: 'from-cyan-400 via-emerald-400 to-indigo-500',
    gradient: 'text-emerald-400',
    topics: [
      {
        id: 'routing-and-protected-layouts',
        title: 'Client-Side Routing & Protected Layouts',
        subtitle: 'React Router, Nested <Outlet />, Dynamic :id Params, & Auth Guards',
        chapterId: 'chapter-7',
        level: 'Master',
        estimatedMinutes: 15,
        summary: 'Production single-page applications rely on client-side routing to coordinate multi-page experiences without browser full-page refreshes. Master persistent layout shells with <Outlet />, dynamic URL parameters (useParams), query string synchronization (useSearchParams), and route authentication guards.',
        realWorldScenarioTitle: 'Enterprise Mission Hub: Browser Navigation & Auth Guard',
        realWorldScenarioDescription: 'Navigate through a simulated browser address bar: test nested layouts where only the inner <Outlet /> re-renders, inspect dynamic URL params (/users/:id) and search filters (?filter=critical), and watch an authentication guard redirect unauthorized visitors to /login!',
        mentalModelAnalogy: 'Client-side routing is like an automated museum tour: you stay inside the same building (the single HTML page), while rotating stage sets and exhibitions roll smoothly in and out around you as you walk between rooms.',
        underTheHoodNotes: [
          'Client-side routers use the HTML5 History API (pushState, replaceState, popstate event) to manipulate the browser address bar without firing HTTP requests for a new HTML document.',
          '<Outlet /> acts as a placeholder slot where child route elements render inside their parent layout, preserving parent state across navigations.',
          'Protected route guards wrap sensitive components with an authentication check, redirecting with <Navigate to="/login" state={{ from: location }} replace />.'
        ],
        keyTakeaways: [
          'Use layout routes with <Outlet /> to avoid re-rendering navigation bars and sidebars on page transitions.',
          'Synchronize filter, sort, and pagination state to URL search parameters with useSearchParams so users can bookmark and share links.',
          'Always configure the web server (e.g. .htaccess or NGINX) to rewrite all non-file requests to index.html to prevent 404s on page refresh.'
        ],
        codeSample: {
          title: 'Protected Layout & Route Configuration',
          description: 'Production router tree with authentication guard and nested outlet.',
          language: 'javascript',
          code: `// 1. Protected Route Guard:
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}

// 2. Route Hierarchy:
const router = createBrowserRouter([
  { path: '/', element: <PublicLanding /> },
  { path: '/login', element: <LoginPage /> },
  {
    path: '/app',
    element: <ProtectedRoute><DashboardLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <Overview /> },
      { path: 'users/:userId', element: <UserProfile /> },
      { path: 'analytics', element: <AnalyticsView /> },
    ]
  }
]);`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is the purpose of the <Outlet /> component in modern React routers?',
            options: [
              'It turns an application into a progressive web app',
              'It acts as a placeholder slot within a parent layout where matching child routes render',
              'It connects React directly to SQL databases',
              'It only handles 404 error pages'
            ],
            correctIndex: 1,
            explanation: '<Outlet /> renders matching child routes inside parent layout chrome, preserving layout state across navigations.'
          }
        ],
        badgeReward: 'Router Navigator'
      },
      {
        id: 'route-and-component-lazy-loading',
        title: 'Route & Component Lazy Loading',
        subtitle: 'React.lazy, Suspense Skeletons, Chunk Splitting, & Hover Preloading',
        chapterId: 'chapter-7',
        level: 'Master',
        estimatedMinutes: 14,
        summary: 'Monolithic JavaScript bundles degrade Core Web Vitals and mobile startup times. Route-level code splitting with React.lazy and dynamic import() breaks apps into small, on-demand chunks. Pair with Suspense fallback skeletons and hover preloading to eliminate user latency completely.',
        realWorldScenarioTitle: 'Dynamic Bundle Chunk Waterfall & Hover Preloading',
        realWorldScenarioDescription: 'Observe bundle-splitting in action: initial page load downloads only 78 kB instead of 463 kB. Test hover-triggered preloading: hovering over a route link downloads its chunk in the background before the user even clicks, delivering instant 0ms navigation!',
        mentalModelAnalogy: 'Monolithic bundling is like shipping an entire department store to a customer who only ordered a pair of socks. Code splitting is delivering just the socks now, and delivering winter coats only when the customer walks into the winter apparel aisle.',
        underTheHoodNotes: [
          'Vite and Webpack detect dynamic import() calls and automatically generate separate .chunk.js files during build.',
          'Preloading on hover (calling Component.preload() or import("./Component")) warms the browser cache while the user is contemplating their click.',
          'Always place Error Boundaries above Suspense boundaries to catch network failure when downloading dynamic chunks.'
        ],
        keyTakeaways: [
          'Split apps by route (e.g. /dashboard, /admin, /settings) for maximum performance impact.',
          'Design skeleton screens for Suspense fallbacks that mirror final layout dimensions to eliminate visual layout shifts (CLS).',
          'Preload heavy route chunks on link hover or viewport intersection.'
        ],
        codeSample: {
          title: 'Route Splitting with Hover Preloading',
          description: 'On-demand chunking with hover-triggered prefetch.',
          language: 'javascript',
          code: `// Dynamic import factories:
const AnalyticsChunk = React.lazy(() => import('./routes/Analytics'));
const preloadAnalytics = () => import('./routes/Analytics');

function NavItem() {
  return (
    <Link 
      to="/analytics"
      onMouseEnter={preloadAnalytics} // Warms cache on hover!
    >
      Analytics Dashboard
    </Link>
  );
}

function App() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <Routes>
        <Route path="/analytics" element={<AnalyticsChunk />} />
      </Routes>
    </Suspense>
  );
}`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Why is preloading a React.lazy component on link hover (onMouseEnter) a powerful UX optimization?',
            options: [
              'Because the browser deletes cached files after hover',
              'The ~200-400ms human delay between hover and mouse click is used to download the chunk over the network, making navigation feel instantaneous',
              'It bypasses SSL certificate checks',
              'It disables CSS animations'
            ],
            correctIndex: 1,
            explanation: 'Users typically hover over a button 200-400ms before clicking. Downloading the chunk during this window hides network latency completely.'
          }
        ],
        badgeReward: 'Bundle Surgeon'
      },
      {
        id: 'zustand-vs-redux-toolkit',
        title: 'Global State at Scale: Zustand vs. Redux Toolkit',
        subtitle: 'Selector Subscriptions, Slice Architecture, & Time-Travel Debugging',
        chapterId: 'chapter-7',
        level: 'Master',
        estimatedMinutes: 16,
        summary: 'When global state changes frequently, React Context triggers widespread re-renders across all consumers. External store libraries solve this by using selector-based subscriptions outside React. Compare Zustand (minimal hook stores, useShallow, persist middleware) vs Redux Toolkit (predictable slices, async thunks, and DevTools time-travel debugging).',
        realWorldScenarioTitle: 'Global Mission Store & Redux DevTools Time-Travel',
        realWorldScenarioDescription: 'Experience fine-grained selector reactivity in Zustand (modifying cart items causes zero re-renders in sibling theme widgets). Then switch to Redux Toolkit: dispatch structured actions and drag the interactive Time-Travel slider to step backwards in time and watch state revert live!',
        mentalModelAnalogy: 'React Context is like a town crier shouting every announcement to the whole village. Zustand is like private mailboxes: you only receive letters addressed to you. Redux Toolkit is an official court notary who logs every transaction in an immutable ledger with timestamps.',
        underTheHoodNotes: [
          'External stores store state outside React’s fiber tree and integrate using React 18’s useSyncExternalStore hook to prevent tearing during concurrent rendering.',
          'Zustand uses Object.is on selector return values: (state) => state.cartCount triggers re-renders only when cartCount changes, ignoring other store updates.',
          'Redux Toolkit uses Immer under the hood, allowing developers to write "mutating" syntax (state.count += 1) that safely compiles to immutable copies.'
        ],
        keyTakeaways: [
          'Choose Zustand for rapid development, minimal boilerplate, and fast selector subscriptions.',
          'Choose Redux Toolkit for large enterprise teams requiring strict action traceability, time-travel auditing, and standardized conventions.',
          'Always use selectors (e.g. useStore(s => s.item)) instead of extracting the entire store object.'
        ],
        codeSample: {
          title: 'Comparing Zustand and Redux Toolkit Stores',
          description: 'Side-by-side store definitions and selector consumption.',
          language: 'javascript',
          code: `// --- 1. ZUSTAND (Hook-based, zero boilerplate) ---
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(persist((set) => ({
  items: [],
  addItem: (item) => set((s) => ({ items: [...s.items, item] })),
  clearCart: () => set({ items: [] }),
}), { name: 'cart-storage' }));

// Component only re-renders when items.length changes:
function CartBadge() {
  const count = useCartStore((s) => s.items.length);
  return <span>{count}</span>;
}

// --- 2. REDUX TOOLKIT (Strict slice & dispatch pipeline) ---
import { createSlice, configureStore } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addItem: (state, action) => { state.items.push(action.payload); },
    clearCart: (state) => { state.items = []; }
  }
});
export const { addItem, clearCart } = cartSlice.actions;`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Why do external store managers like Zustand and Redux perform better than a monolithic React Context for high-velocity state?',
            options: [
              'Because they don’t use JavaScript',
              'Because components subscribe only to specific state slices via selectors, avoiding re-renders when other unrelated store properties mutate',
              'Because they replace the browser DOM with WebAssembly',
              'Because they only support numbers'
            ],
            correctIndex: 1,
            explanation: 'With selectors, a component only re-renders when its selected value changes, completely bypassing the Context API re-render-all trap.'
          }
        ],
        badgeReward: 'Store Architect'
      },
      {
        id: 'server-state-caching-optimistic',
        title: 'Server State, Caching & Optimistic UI (TanStack Query)',
        subtitle: 'Why useEffect(fetch) Fails, Stale-While-Revalidate, & Optimistic Mutations',
        chapterId: 'chapter-7',
        level: 'Master',
        estimatedMinutes: 16,
        summary: 'In production apps, over 80% of application state originates from remote APIs. Writing raw fetch() inside useEffect is an anti-pattern prone to race conditions, missing caches, duplicate requests, and stale data. Modern apps rely on TanStack Query to manage the Stale-While-Revalidate lifecycle, automatic deduplication, and optimistic mutations.',
        realWorldScenarioTitle: 'Financial Market Terminal: Cache Hits & Deduplication',
        realWorldScenarioDescription: 'Experience Stale-While-Revalidate live: serve instant 0ms cached data upon window focus while background revalidation updates prices silently. Test Request Deduplication when 3 sibling components mount simultaneously, sharing a single HTTP promise with zero duplicate network calls!',
        mentalModelAnalogy: 'Raw fetch in useEffect is like making an international phone call to a warehouse every single time you want to check an item on your shelf. TanStack Query is like a computerized inventory system: it hands you the shelf item instantly, checks for supplier updates automatically in the background, and consolidates multiple orders into one delivery truck.',
        underTheHoodNotes: [
          'Separate Client UI State (modals, active tabs, draft text) from Server State (cached API data, remote records).',
          'Stale-While-Revalidate (SWR): UI renders cached data immediately (0ms latency), fires a background fetch, and updates UI only if server data changed.',
          'Request Deduplication: If 5 components request queryKey: ["user", 42] simultaneously, only ONE HTTP network call is made; all 5 components share the promise.'
        ],
        keyTakeaways: [
          'Never use raw useEffect for data fetching in production apps.',
          'Leverage query keys (e.g. ["todos", { status: "active" }]) for deterministic cache invalidation.',
          'Take advantage of automatic background refetch on window focus and network reconnect.'
        ],
        codeSample: {
          title: 'TanStack Query Data Fetching & Optimistic Mutation',
          description: 'Production query fetching and optimistic mutation with rollback.',
          language: 'javascript',
          code: `// 1. Data Fetching with Stale-While-Revalidate:
function ProductList() {
  const { data, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
    staleTime: 1000 * 60 * 5, // Fresh for 5 minutes
  });
  if (isLoading) return <Skeleton />;
  return <div>{data.map(p => <ProductCard key={p.id} item={p} />)}</div>;
}

// 2. Optimistic Mutation:
const mutation = useMutation({
  mutationFn: updateTodo,
  onMutate: async (newTodo) => {
    await queryClient.cancelQueries({ queryKey: ['todos'] });
    const previous = queryClient.getQueryData(['todos']);
    queryClient.setQueryData(['todos'], old => [...old, newTodo]); // Instant UI!
    return { previous };
  },
  onError: (err, newTodo, context) => {
    queryClient.setQueryData(['todos'], context.previous); // Rollback on failure!
  }
});`
        },
        quiz: [
          {
            id: 'q1',
            question: 'What is Request Deduplication in a modern server state manager like TanStack Query?',
            options: [
              'Deleting duplicate files from the disk',
              'Combining multiple simultaneous component requests for the same query key into a single HTTP network call',
              'Stopping users from submitting forms twice',
              'Removing duplicate CSS classes'
            ],
            correctIndex: 1,
            explanation: 'If multiple components on a page ask for the exact same query key at the same time, the query manager fires only one network request and shares the result.'
          }
        ],
        badgeReward: 'Cache Commander'
      },
      {
        id: 'production-forms-and-testing',
        title: 'Production Forms, Testing & Build Optimization',
        subtitle: 'React Hook Form, Zod Schema Validation, Vitest & SPA Deployment',
        chapterId: 'chapter-7',
        level: 'Master',
        estimatedMinutes: 16,
        summary: 'Controlled forms that store keystrokes in React state can cause unacceptable lag in large 50-field enterprise forms. Production apps pair React Hook Form (uncontrolled ref performance with 0 keystroke re-renders) with Zod TypeScript schemas, automated testing with Vitest & React Testing Library, and production SPA server rewrites (.htaccess / NGINX).',
        realWorldScenarioTitle: 'High-Performance Uncontrolled Form & Vitest Live Runner',
        realWorldScenarioDescription: 'Experience 0-keystroke re-renders using an uncontrolled form with real-time Zod schema validation (uppercase callsigns, numeric clearance, subdomain slugs). Then run the integrated Vitest test runner to observe real-time unit and integration test telemetry with 100% pass rates!',
        mentalModelAnalogy: 'Controlled forms are like a secretary writing a new memo for every single letter you type on your keyboard. React Hook Form is like typing a full letter privately in your office and handing over the completed document only when you are ready to mail it, with a strict legal notary (Zod) verifying every clause.',
        underTheHoodNotes: [
          'React Hook Form uses uncontrolled inputs registered via refs: values live in the browser DOM until submission, eliminating render cascades during typing.',
          'Zod schemas define runtime type validation: const schema = z.object({ email: z.string().email() }) parses and sanitizes inputs with end-to-end TypeScript inference.',
          'Vitest + React Testing Library tests behavior from the user’s perspective: screen.getByRole("button").click() rather than testing internal component state.',
          'Production SPA hosting requires URL rewrite rules (RewriteRule ^ index.html [L] in Apache .htaccess) so direct visits to deep links like /app/analytics do not return HTTP 404.'
        ],
        keyTakeaways: [
          'Use React Hook Form + Zod for enterprise forms to eliminate keystroke re-render lag.',
          'Adopt Vitest for ultra-fast, native ESM unit and integration testing.',
          'Always verify .htaccess or NGINX fallback rewrites before deploying SPAs to production subdomains.'
        ],
        codeSample: {
          title: 'React Hook Form with Zod Resolver & Vitest Test',
          description: 'Production form validation schema paired with an integration test.',
          language: 'javascript',
          code: `// 1. ZOD SCHEMA & REACT HOOK FORM:
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  username: z.string().min(3, "At least 3 characters"),
  email: z.string().email("Invalid email format"),
  clearance: z.number().min(1).max(5),
});

function UserForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema)
  });
  return (
    <form onSubmit={handleSubmit(data => console.log(data))}>
      <input {...register('username')} />
      {errors.username && <span>{errors.username.message}</span>}
      <button type="submit">Save (0 Re-renders on typing)</button>
    </form>
  );
}

// 2. VITEST INTEGRATION TEST:
import { render, screen, fireEvent } from '@testing-library/react';
import { expect, test } from 'vitest';

test('validates form submission', async () => {
  render(<UserForm />);
  fireEvent.click(screen.getByRole('button', { name: /save/i }));
  expect(await screen.findByText(/at least 3 characters/i)).toBeInTheDocument();
});`
        },
        quiz: [
          {
            id: 'q1',
            question: 'Why does React Hook Form achieve significantly better performance than traditional useState controlled inputs on massive forms?',
            options: [
              'Because it converts React into WebAssembly',
              'It uses uncontrolled inputs registered via refs, storing values in the DOM and eliminating re-renders on every keystroke',
              'Because it disables form validation',
              'It only works with static HTML files'
            ],
            correctIndex: 1,
            explanation: 'By using uncontrolled inputs managed through refs, React Hook Form isolates re-renders to only when errors or submission state change, keeping typing at silky smooth 60 FPS.'
          }
        ],
        badgeReward: 'Production Craftsman'
      }
    ]
  }
];
