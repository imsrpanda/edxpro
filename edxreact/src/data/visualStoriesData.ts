import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  'usestate-and-batching': {
    title: 'The Magic Biryani Shop 🍗',
    emoji: '🍛',
    tagline: 'Why plain variables fail and how useState keeps the digital sign board in sync.',
    storyScenario: 'Imagine you own a famous biryani shop in Hyderabad. Above your counter is a giant digital LED display showing how many plates are hot and ready. When a hungry customer orders 1 plate, the number must update immediately so the 50 people in queue outside don\'t riot.',
    theProblemWithoutIt: {
      codeSnippet: `let biryaniStock = 10;

function orderBiryani() {
  // You updated the paper register in your drawer...
  biryaniStock = biryaniStock - 1;
  console.log("Stock:", biryaniStock);
}`,
      description: 'You updated your paper notebook in the drawer, but you forgot to climb the ladder and change the LED sign board! Customers still see "10 Plates" and keep ordering. In JavaScript, changing a normal variable does NOT trigger React to re-paint the screen.'
    },
    theSolution: {
      codeSnippet: `const [stock, setStock] = useState(10);

function orderBiryani() {
  // React updates state AND repaints the LED sign board!
  setStock(prev => prev - 1);
}`,
      description: 'useState is your digital sign board manager. When you call setStock(9), React announces: "Attention kitchen and front counter! The stock has changed to 9. Let us repaint the screen now!"'
    },
    visualSteps: [
      { label: 'Initial State', sublabel: '10 Plates Ready', accent: 'green' },
      { label: 'User Action', sublabel: 'Click "Order Biryani"', accent: 'blue' },
      { label: 'React Engine ↻', sublabel: 'Schedules Re-render', accent: 'purple' },
      { label: 'Updated UI', sublabel: 'LED Board Shows 9', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🛒', title: 'Shopping Cart', desc: 'Adding a phone charger increments the badge from 0 to 1 immediately.' },
      { icon: '🌗', title: 'Dark / Light Theme', desc: 'Toggling the sun/moon icon flips the theme state across your app.' },
      { icon: '🔐', title: 'Show Password Eye', desc: 'Clicking the eye icon toggles the input type from "password" to "text".' },
      { icon: '🪟', title: 'Modal Popup Dialog', desc: 'Clicking "Delete Account" opens the warning modal overlay.' }
    ],
    teachingTakeaway: 'Never start by memorizing: "useState is a hook returning a tuple [S, Dispatch<SetStateAction<S>>]". Start by asking: "If this data changes, does the user need to see the screen update?" If yes, it belongs in state.'
  },

  'declarative-vs-imperative': {
    title: 'The Smart Microwave vs The Manual Campfire 🍕',
    emoji: '🍕',
    tagline: 'Telling React WHAT you want vs micromanaging the browser HOW to do it step-by-step.',
    storyScenario: 'You are starving at 2 AM and want hot pizza. With a manual campfire (imperative), you must collect twigs, strike flint, blow gently on embers, adjust the grill height, and fan the smoke. With a modern smart microwave (declarative), you press "Pizza: 2 Mins" and let the appliance handle the heating coils.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ IMPERATIVE (Vanilla JS DOM nightmare):
const btn = document.getElementById("gateBtn");
btn.addEventListener("click", () => {
  btn.classList.remove("bg-green-500");
  btn.classList.add("bg-red-500");
  btn.innerText = "Gate Closed";
  const alert = document.createElement("div");
  alert.innerText = "Closed!";
  document.body.appendChild(alert);
});`,
      description: 'You are manually commanding every microscopic step. If an event fires twice or an element was already removed, your code throws uncaught exceptions and the UI enters an impossible glitched state.'
    },
    theSolution: {
      codeSnippet: `// ✅ DECLARATIVE (React pure projection):
function FlightGate() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <button className={isOpen ? 'bg-green-500' : 'bg-red-500'}>
      {isOpen ? 'Gate Open' : 'Gate Closed'}
    </button>
  );
}`,
      description: 'You simply declare: "When isOpen is true, make it green. When false, make it red." React\'s reconciliation engine guarantees the DOM matches your state 100% of the time.'
    },
    visualSteps: [
      { label: 'Declare UI Shape', sublabel: 'UI = f(State)', accent: 'blue' },
      { label: 'Data Changes', sublabel: 'isOpen toggles', accent: 'amber' },
      { label: 'Virtual DOM Diff', sublabel: 'React computes changes', accent: 'purple' },
      { label: 'DOM Guaranteed', sublabel: 'Zero manual mutations', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '✈️', title: 'Airport Boarding Gate', desc: 'Displaying "Boarding", "Delayed", or "Departed" based on flight data.' },
      { icon: '🚦', title: 'Traffic Signals', desc: 'Green, Yellow, or Red lights governed purely by timer state.' },
      { icon: '🔋', title: 'Battery Percentage', desc: 'Battery bar color shifts from green to red when charge drops below 20%.' },
      { icon: '🎧', title: 'Play / Pause Button', desc: 'Showing the pause icon while audio is playing, play icon when stopped.' }
    ],
    teachingTakeaway: 'UI is a pure mathematical reflection of state: UI = f(state). Never touch document.querySelector inside React; change the state and let the engine paint.'
  },

  'jsx-under-the-hood': {
    title: 'The Fast-Food Menu vs Kitchen Order Ticket 🍔',
    emoji: '🍔',
    tagline: 'JSX looks like HTML, but it is actually secretly plain JavaScript objects.',
    storyScenario: 'When you go to a burger drive-thru, you look at a colorful photo of a Deluxe Double Cheese Burger on the menu. But when the cashier punches it in, the kitchen printer spits out a JSON-like receipt ticket specifying: Bun, 2x Beef Patty, Cheddar, Pickles. JSX is the photo menu; React Elements are the kitchen ticket.',
    theProblemWithoutIt: {
      codeSnippet: `// Without JSX, you would have to write this nightmare:
React.createElement(
  'div',
  { className: 'card' },
  React.createElement('h1', null, 'Hello World'),
  React.createElement('p', { className: 'desc' }, 'This is painful to read')
);`,
      description: 'Writing nested function calls for 100 DOM nodes would make developers quit software engineering within 3 days. It is verbose, unreadable, and impossible to nest intuitively.'
    },
    theSolution: {
      codeSnippet: `// Transpiler (Babel/Vite) turns this sweet JSX:
const element = (
  <div className="card">
    <h1>Hello World</h1>
    <p className="desc">This is clean & readable</p>
  </div>
);
// Into lightweight virtual descriptor objects!`,
      description: 'JSX is syntax sugar! Transpilers like Vite/esbuild convert your XML tags into React.createElement() calls that evaluate to lightweight, secure JavaScript objects with $$typeof: Symbol(react.element).'
    },
    visualSteps: [
      { label: 'Write JSX', sublabel: '<h1 className="title">', accent: 'blue' },
      { label: 'Babel / Vite', sublabel: 'React.createElement()', accent: 'amber' },
      { label: 'JS Object', sublabel: '{ type: "h1", props: ... }', accent: 'purple' },
      { label: 'Real DOM Node', sublabel: 'Browser renders HTML', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '📝', title: 'Dynamic User Welcome', desc: '<h1>Welcome back, {user.name}!</h1> evaluates the name expression cleanly.' },
      { icon: '🛡️', title: 'XSS Protection', desc: '$$typeof: Symbol(react.element) blocks malicious JSON payloads from spoofing elements.' },
      { icon: '📦', title: 'Component Composition', desc: '<UserProfile avatar={<Avatar />} /> lets you pass components like values.' },
      { icon: '🎨', title: 'Conditional Classes', desc: '<div className={`alert ${isError ? "error" : "success"}`} />' }
    ],
    teachingTakeaway: 'JSX is NOT HTML running in JavaScript. It is syntactic sugar producing plain objects that describe what DOM nodes React should assemble.'
  },

  'components-and-props': {
    title: 'The LEGO Space Cruiser Bricks 🚀',
    emoji: '🚀',
    tagline: 'Build massive enterprise apps by snapping together small, reusable, parameterized bricks.',
    storyScenario: 'Imagine building a massive 3,000-piece LEGO Millennium Falcon. If every single plastic piece was a custom molded 1-off shape with its own unique dimensions, building it would take years. Instead, LEGO makes reusable bricks that accept parameters (Color: Grey, Studs: 4x2, Angle: 45°).',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Duplicating 50 lines of HTML across 10 pages:
<div class="user-card">
  <img src="/avatar1.jpg" />
  <h3>Sarah Connor</h3>
  <button>Send Message</button>
</div>
<!-- Repeated 100 times with copy-paste bugs -->`,
      description: 'Copy-pasting HTML creates maintenance bankruptcy. If you want to change the button color tomorrow, you must edit 100 files, and you will miss three of them.'
    },
    theSolution: {
      codeSnippet: `// ✅ Write once, pass custom props anywhere:
function UserCard({ name, avatar, role = 'Member' }) {
  return (
    <div className="card">
      <img src={avatar} alt={name} />
      <h3>{name}</h3>
      <span className="badge">{role}</span>
    </div>
  );
}`,
      description: 'Components are custom reusable HTML tags. Props are read-only configuration inputs passed from parent to child, just like arguments passed into a pure math function.'
    },
    visualSteps: [
      { label: 'Define Blueprint', sublabel: 'function Card(props)', accent: 'blue' },
      { label: 'Pass Props', sublabel: '<Card name="Sarah" />', accent: 'amber' },
      { label: 'Pure Function', sublabel: 'Props are Read-Only', accent: 'purple' },
      { label: 'Render Anywhere', sublabel: 'Reusable 1,000x', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🔘', title: 'Button Systems', desc: '<Button variant="primary" size="lg">Save</Button> used across 200 screens.' },
      { icon: '💳', title: 'Product Cards', desc: 'E-commerce grids showing 50 products with price, rating, and image props.' },
      { icon: '🔔', title: 'Toast Notifications', desc: '<Toast type="error" message="Payment failed" />' },
      { icon: '📊', title: 'Metrics Widgets', desc: '<StatCard label="Revenue" value="$42,000" trend="+14%" />' }
    ],
    teachingTakeaway: 'Props are read-only (immutable) contracts. A child must never modify its own props—treat them like strict function arguments.'
  },

  'virtual-dom-and-diffing': {
    title: 'The Architect\'s Blueprint vs The Bulldozer 🏗️',
    emoji: '🏗️',
    tagline: 'Why calculating differences on paper is 1,000x faster than tearing down real brick walls.',
    storyScenario: 'Suppose you want to repaint one bedroom door in a 50-story skyscraper. A reckless contractor (imperative DOM) demolishes the entire 50-story building with a wrecking ball and rebuilds it from scratch just to change the door. The smart architect (Virtual DOM) compares two paper blueprints, spots the 1 changed door, and sends a painter with one brush.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Naive Real DOM Re-rendering:
const container = document.getElementById('list');
// Wiping the entire HTML triggers browser reflow, layout recalculation,
// and loses input focus, text selections, and scroll position:
container.innerHTML = generateNew1000ItemsHTML();`,
      description: 'Real browser DOM nodes have over 200 prototype properties. Creating, destroying, and recalculating browser layouts (reflow) is the slowest operation in modern web browsers.'
    },
    theSolution: {
      codeSnippet: `// ✅ React Virtual DOM Diffing:
// 1. Keeps lightweight JavaScript tree in memory
// 2. Compares Old Virtual DOM vs New Virtual DOM (Reconciliation)
// 3. Batches ONLY the 1 altered attribute into the real DOM!
element.setAttribute('data-status', 'active');`,
      description: 'React creates an in-memory Virtual DOM tree. When state changes, it generates a new Virtual tree, runs an O(n) diffing algorithm, and applies the absolute minimum mutations to the real browser DOM.'
    },
    visualSteps: [
      { label: 'Old Virtual DOM', sublabel: 'In-Memory Snapshot', accent: 'blue' },
      { label: 'State Changes', sublabel: 'New Virtual DOM created', accent: 'amber' },
      { label: 'Reconciliation Diff', sublabel: 'Find exact 1 changed node', accent: 'purple' },
      { label: 'Minimal Patch', sublabel: 'Only mutate real DOM delta', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '📈', title: 'Crypto Stock Tickers', desc: 'Updating 100 prices per second without freezing user scroll or animation.' },
      { icon: '💬', title: 'Live Chat Feed', desc: 'Appending new incoming messages without re-rendering past chat history.' },
      { icon: '⏱️', title: 'Stopwatch Counter', desc: 'Updating millisecond text without shaking or reflowing adjacent buttons.' },
      { icon: '📋', title: 'Kanban Boards', desc: 'Dragging cards between columns without stutter or dropped mouse frames.' }
    ],
    teachingTakeaway: 'The Virtual DOM isn\'t magic—it\'s an optimization strategy that turns heavy browser layout recalculations into fast, lightweight in-memory object comparisons.'
  },

  'keys-and-state-reset': {
    title: 'The Hotel Locker Key Mix-Up 🏨',
    emoji: '🏨',
    tagline: 'Why using array index as keys causes input values to stay stuck in the wrong rows.',
    storyScenario: 'A hotel gym has 3 lockers: Alice is in #1, Bob is in #2, Charlie is in #3. Alice checks out. The hotel manager simply shifts Bob to #1 and Charlie to #2 without moving their belongings! Now Bob opens his locker and finds Alice\'s shoes! That is what happens when you use array index as keys in React.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Disastrous: Using index as key:
{users.map((user, index) => (
  // When user[0] is deleted, index 0 now points to user[1]!
  // React preserves the input state from the old user[0]!
  <UserRow key={index} user={user} />
))}`,
      description: 'React matches components across renders using key. If you use index, deleting the top item shifts all indices down by 1. React thinks the same component stayed alive and preserves stale input state, checkboxes, and CSS transitions in the wrong item!'
    },
    theSolution: {
      codeSnippet: `// ✅ Stable Unique Identity:
{users.map((user) => (
  // React tracks Bob by his permanent passport ID:
  <UserRow key={user.id} user={user} />
))}`,
      description: 'A key gives an element permanent identity. When items reorder or delete, React knows exactly which DOM node to move, remove, or preserve.'
    },
    visualSteps: [
      { label: 'List with Keys', sublabel: 'key="user-42"', accent: 'blue' },
      { label: 'Item Deleted', sublabel: 'Array order shifts', accent: 'amber' },
      { label: 'Identity Matched', sublabel: 'React matches ID not index', accent: 'purple' },
      { label: 'State Preserved', sublabel: 'Inputs stay with right item', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '☑️', title: 'Todo Checklist', desc: 'Deleting an item doesn\'t cause checkboxes to unexpectedly jump to other tasks.' },
      { icon: '🔄', title: 'Forcing Form Reset', desc: '<UserProfile key={selectedUserId} /> forces state to cleanly wipe on user switch.' },
      { icon: '🔀', title: 'Sorting Tables', desc: 'Sorting rows by price animates the exact DOM elements into new positions.' },
      { icon: '🎬', title: 'Video Player Feed', desc: 'Ensures video playback position doesn\'t swap into another creator\'s video.' }
    ],
    teachingTakeaway: 'Never use array index for keys on lists that can be filtered, reordered, or deleted. Always use a stable database ID or crypto.randomUUID().'
  },

  'immutable-state-updates': {
    title: 'The Xerox Photocopy vs Permanent Marker 🖨️',
    emoji: '🖨️',
    tagline: 'Why direct array/object mutations silently fail to trigger React re-renders.',
    storyScenario: 'You are an attorney holding a legally binding contract. If a client asks to update a clause, you DO NOT scribble with black marker directly onto the original museum parchment! You make a Xerox photocopy, write the change on the clean copy, and replace the old binder with the new version.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ DIRECT MUTATION (Silent Failure):
const [user, setUser] = useState({ name: 'Alex', age: 25 });

function birthday() {
  user.age = 26; // Mutated the same object in-place!
  setUser(user); // React compares oldObj === newObj (TRUE!) -> SKIPS RENDER!
}`,
      description: 'React uses shallow equality (Object.is) to check if state changed. If you mutate the original object in place, the memory address didn\'t change! React thinks nothing happened and refuses to re-render the screen.'
    },
    theSolution: {
      codeSnippet: `// ✅ IMMUTABLE UPDATE (Copy with spread operator):
function birthday() {
  // Brand new object in memory with updated property:
  setUser(prev => ({ ...prev, age: prev.age + 1 }));
}`,
      description: 'By creating a new object reference, Object.is(old, new) evaluates to false. React detects the new snapshot instantly and schedules a re-render.'
    },
    visualSteps: [
      { label: 'Old Snapshot', sublabel: 'Memory Ref 0x001', accent: 'blue' },
      { label: 'Spread Copy', sublabel: '{ ...prev, age: 26 }', accent: 'amber' },
      { label: 'New Snapshot', sublabel: 'Memory Ref 0x002', accent: 'purple' },
      { label: 'React Re-renders', sublabel: '0x001 !== 0x002 (True!)', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '⏪', title: 'Undo / Redo History', desc: 'Keeping past immutable snapshots allows effortless Ctrl+Z time-travel.' },
      { icon: '🛒', title: 'Cart Item Quantities', desc: 'cart.map(item => item.id === id ? { ...item, qty: qty + 1 } : item)' },
      { icon: '🗑️', title: 'Filtering Lists', desc: 'items.filter(item => item.id !== deletedId) produces a fresh array.' },
      { icon: '⚡', title: 'PureComponent & memo', desc: 'Allows React.memo to quickly skip rendering when props haven\'t changed.' }
    ],
    teachingTakeaway: 'In React, treat state objects and arrays as if they are read-only stone tablets. Always clone first with spread (...) or .map()/.filter(), then update.'
  },

  'lifting-state-up': {
    title: 'The Two Walkie-Talkie Guards & Central Dispatch 📻',
    emoji: '📻',
    tagline: 'When two sibling components need to share data, move the state to their common parent.',
    storyScenario: 'Two security guards are posted at opposite ends of a football stadium (Gate A and Gate B). If Gate A has a runaway dog, the guard cannot whisper to the wall. Both guards must report to the Central Dispatch Tower so the tower can broadcast the alert to both gates at once.',
    theProblemWithoutIt: {
      codeSnippet: `// Sibling 1 cannot directly see Sibling 2's local useState!
function TemperatureInputCelsius() {
  const [celsius, setCelsius] = useState(0); // Trapped inside Celsius!
}

function TemperatureInputFahrenheit() {
  // How on earth does Fahrenheit get Celsius's value? It can't!
}`,
      description: 'Data in React flows downwards (unidirectional data flow). Sibling components have no secret underground tunnel to pass state directly to one another.'
    },
    theSolution: {
      codeSnippet: `// ✅ Lift state to common parent:
function WeatherDashboard() {
  const [tempCelsius, setTempCelsius] = useState(25);

  return (
    <>
      <CelsiusBox value={tempCelsius} onChange={setTempCelsius} />
      <FahrenheitBox value={(tempCelsius * 9/5) + 32} onChange={(f) => setTempCelsius((f - 32) * 5/9)} />
    </>
  );
}`,
      description: 'Lift the state variable to their closest common parent. The parent manages the single source of truth and passes values down as props, plus callback functions to update it.'
    },
    visualSteps: [
      { label: 'Identify Shared Need', sublabel: 'Siblings need same data', accent: 'amber' },
      { label: 'Lift to Parent', sublabel: 'Move useState up', accent: 'purple' },
      { label: 'Pass Down Props', sublabel: 'Parent sends value & callback', accent: 'blue' },
      { label: 'Single Source of Truth', sublabel: 'Both stay 100% in sync', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '💱', title: 'Currency Converter', desc: 'Typing $100 immediately recalculates and updates the €85 field.' },
      { icon: '🗺️', title: 'Search Bar & Map Pins', desc: 'Typing "Cafes" in the navbar filters pins shown on the interactive map below.' },
      { icon: '🛍️', title: 'Cart Counter in Navbar', desc: 'Clicking "Add to Cart" on a product card updates the cart badge in header.' },
      { icon: '📑', title: 'Multi-Step Checkout Form', desc: 'Step 1, 2, and 3 share a single checkout state managed by Wizard parent.' }
    ],
    teachingTakeaway: 'React has unidirectional data flow. If two components need the same information, move that state UP to their closest shared parent.'
  },

  'controlled-vs-uncontrolled': {
    title: 'The Live Speedometer vs Sealed Suggestion Box 🗳️',
    emoji: '🗳️',
    tagline: 'Letting React dictate form input values vs letting the browser DOM manage its own state.',
    storyScenario: 'A digital speedometer on a Tesla (Controlled) calculates and displays the exact speed on the dashboard every millisecond; React controls the needle. A sealed wooden suggestion box at a restaurant (Uncontrolled) sits in the corner until the manager unlocks it at the end of the shift to read the slips using a key (ref).',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Thinking React controls an uncontrolled input:
<input id="myInput" />
// If you want to validate uppercase letters in real-time,
// you have no state hook, no synchronization, and no reactive control!`,
      description: 'Without controlled state, you cannot enforce format masks (like credit cards 0000-0000), disable submit buttons when input is invalid, or sync input with other UI widgets.'
    },
    theSolution: {
      codeSnippet: `// ✅ Controlled: React is the single source of truth:
const [email, setEmail] = useState('');

<input 
  value={email} 
  onChange={(e) => setEmail(e.target.value.toLowerCase())} 
/>`,
      description: 'With controlled inputs, value is driven by React state, and onChange pushes updates into state. With uncontrolled inputs, useRef pulls values only when submitting (great for high-performance large forms).'
    },
    visualSteps: [
      { label: 'User Keystroke', sublabel: 'Key press event fires', accent: 'blue' },
      { label: 'onChange Handler', sublabel: 'State update requested', accent: 'amber' },
      { label: 'State Re-render', sublabel: 'React enforces value prop', accent: 'purple' },
      { label: 'Display Updated', sublabel: 'Strict validation guaranteed', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '💳', title: 'Credit Card Formatter', desc: 'Automatically inserting spaces every 4 digits as the user types.' },
      { icon: '🔍', title: 'Instant Live Search', desc: 'Filtering search results instantly with every character entered.' },
      { icon: '🚀', title: 'Uncontrolled File Uploads', desc: '<input type="file" ref={fileInputRef} /> since file inputs cannot be controlled.' },
      { icon: '🔒', title: 'Password Strength Meter', desc: 'Evaluating entropy and showing color bar based on controlled value.' }
    ],
    teachingTakeaway: 'Use Controlled inputs for instant validation, conditional UI, and dynamic formatting. Use Uncontrolled (React Hook Form / useRef) for massive forms requiring zero keystroke re-renders.'
  },

  'uselayouteffect-vs-useeffect': {
    title: 'The Broadway Theater Curtain vs Mid-Play Light Switch 🎭',
    emoji: '🎭',
    tagline: 'Why measuring DOM layout before paint prevents ugly visual flickering.',
    storyScenario: 'Imagine a Broadway play where stagehands must measure a 15-foot castle tower and adjust the spotlight. If they open the velvet curtain, let the audience see the tower in the wrong spot, and THEN suddenly jerk the spotlight across the stage, the audience gets annoyed by the visible flicker (useEffect)! If they keep the heavy curtain shut until the spotlight is aligned (useLayoutEffect), the audience only sees the final masterpiece.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Measuring DOM inside useEffect causes layout flicker:
useEffect(() => {
  const { height } = ref.current.getBoundingClientRect();
  // Browser ALREADY painted the screen at height=0!
  // Setting state now forces a second repaint -> VISIBLE FLICKER!
  setTooltipHeight(height);
}, []);`,
      description: 'useEffect is asynchronous and runs AFTER the browser has already painted pixels onto the monitor. Measuring and repositioning DOM elements inside useEffect causes elements to visibly jump or stutter.'
    },
    theSolution: {
      codeSnippet: `// ✅ useLayoutEffect runs BEFORE the browser repaints:
useLayoutEffect(() => {
  const { height } = ref.current.getBoundingClientRect();
  // Runs synchronously before the screen refreshes! Zero flicker!
  setTooltipHeight(height);
}, []);`,
      description: 'useLayoutEffect runs synchronously right after React mutates the DOM, but BEFORE the browser performs its visual layout and paint step. The user only ever sees the properly positioned final element.'
    },
    visualSteps: [
      { label: 'DOM Mutated', sublabel: 'React updates virtual tree', accent: 'blue' },
      { label: 'useLayoutEffect', sublabel: 'Measure DOM synchronously', accent: 'purple' },
      { label: 'Position Adjusted', sublabel: 'Co-ordinates set in RAM', accent: 'amber' },
      { label: 'Browser Paints', sublabel: 'Zero flicker on monitor', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '💬', title: 'Tooltips & Popovers', desc: 'Calculating whether a tooltip fits above or below an element before showing it.' },
      { icon: '📐', title: 'Canvas & Chart Sizing', desc: 'Reading exact container width before drawing vector chart lines.' },
      { icon: '📜', title: 'Auto-Scroll Chat Feeds', desc: 'Restoring exact scroll position before the user sees the page jump.' },
      { icon: '✨', title: 'Smooth FLIP Animations', desc: 'Reading initial and final bounding client rects for seamless transitions.' }
    ],
    teachingTakeaway: '99% of the time, reach for useEffect because it doesn\'t block browser painting. Only use useLayoutEffect when you need to read DOM measurements and mutate layout before the user sees a visual flicker.'
  },

  'portals-and-imperative-handle': {
    title: 'The Rooftop Drone Launcher & VIP Intercom 🚁',
    emoji: '🚁',
    tagline: 'Escape CSS overflow:hidden stacking prisons and expose clean imperator handles.',
    storyScenario: 'You live in a basement apartment with 6-foot ceilings and a strict rule: nothing can leave your room (overflow: hidden; z-index: 1). If you try to inflate a 10-foot hot air balloon, it gets clipped by the ceiling and suffocates! createPortal teleports the balloon directly to the building\'s rooftop garden (document.body) so it floats freely above all 50 floors. And useImperativeHandle is giving your landlord a simple 2-button remote control ("Ring", "Unlock") instead of giving them the keys to your private diary.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Trapped inside parent CSS constraints:
<div style={{ overflow: 'hidden', height: 200 }}>
  {/* The modal dropdown gets cut off at 200px! */}
  <ModalDialog />
</div>`,
      description: 'Modals, tooltips, and floating menus get clipped, hidden, or squished by parent CSS rules (overflow: hidden, transform, opacity) that create isolated stacking contexts.'
    },
    theSolution: {
      codeSnippet: `// ✅ createPortal renders anywhere in the real DOM:
function Modal({ children }) {
  // Teleports directly to <body> while keeping React event bubbling intact!
  return createPortal(
    <div className="modal-backdrop">{children}</div>,
    document.body
  );
}`,
      description: 'createPortal renders a component into a different DOM node (like document.body) while preserving the natural React component hierarchy and event bubbling.'
    },
    visualSteps: [
      { label: 'React Tree Child', sublabel: 'Stays part of component logic', accent: 'blue' },
      { label: 'createPortal Call', sublabel: 'createPortal(jsx, document.body)', accent: 'purple' },
      { label: 'DOM Relocation', sublabel: 'Mounted directly at document.body', accent: 'amber' },
      { label: 'Stacking Escaped', sublabel: 'Floats on top of all z-indexes', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🪟', title: 'Global Modal Dialogs', desc: 'Escaping all parent overflow wrappers to render full-screen overlays.' },
      { icon: '🔔', title: 'Toast Notification Stacks', desc: 'Floating fixed at the bottom-right corner of the viewport.' },
      { icon: '🧭', title: 'Dropdown Menus', desc: 'Preventing table row overflow from clipping open dropdown menus.' },
      { icon: '🎮', title: 'Game Canvas HUDs', desc: 'Rendering UI heads-up displays above WebGL game contexts.' }
    ],
    teachingTakeaway: 'Use createPortal whenever a visual element needs to escape physical DOM positioning constraints (modals, toasts, tooltips). Use useImperativeHandle when a parent genuinely needs imperative control over child methods.'
  },

  'code-splitting-and-useid': {
    title: 'The Moving Truck vs Amazon Courier & Universal Citizen ID 📦',
    emoji: '📦',
    tagline: 'Load heavy bundles on demand and generate hydration-safe accessible form IDs.',
    storyScenario: 'When moving into a studio apartment, you don\'t load a 20-ton crane and an airplane into your small moving van just in case you want to visit France next year! You bring only your bed, and order specialty items when needed. And when 10 different government agencies issue ID cards, you need a Universal Citizen ID (useId) so two people never end up with the same driver\'s license number.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Hardcoded IDs causing duplicate ID collisions:
function FormInput({ label }) {
  // If this component is rendered twice on the page:
  // Both inputs have id="email" -> Screen readers get confused!
  return (
    <>
      <label htmlFor="email">{label}</label>
      <input id="email" />
    </>
  );
}`,
      description: 'Hardcoded IDs create invalid HTML when components are reused, breaking accessibility and screen readers. Generating Math.random() causes SSR hydration mismatches.'
    },
    theSolution: {
      codeSnippet: `// ✅ useId generates guaranteed unique, SSR-safe IDs:
function FormInput({ label }) {
  const id = useId(); // Generates ":r0:", ":r1:" consistently!

  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input id={id} />
    </>
  );
}`,
      description: 'useId produces unique identifiers that are identical on server render and client hydration, making accessible forms robust and clash-free.'
    },
    visualSteps: [
      { label: 'Component Calls', sublabel: 'const id = useId()', accent: 'blue' },
      { label: 'Hierarchical ID', sublabel: 'Generates ":r0:" based on tree', accent: 'purple' },
      { label: 'SSR Matching', sublabel: 'Identical on server & browser', accent: 'green' },
      { label: '100% Accessible', sublabel: 'ARIA & labels linked perfectly', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '♿', title: 'Accessible Form Labels', desc: '<label htmlFor={id}> perfectly bound to <input id={id}>.' },
      { icon: '🏷️', title: 'aria-describedby Links', desc: 'Connecting input errors and help text to input elements safely.' },
      { icon: '📋', title: 'Dynamic Form Array Items', desc: 'Adding 10 address fields without ever worrying about ID collisions.' },
      { icon: '🧩', title: 'Reusable Design Systems', desc: 'Publishing UI component libraries used across hundreds of pages.' }
    ],
    teachingTakeaway: 'Never use hardcoded strings or Math.random() for DOM element IDs in React. useId is built directly into React to guarantee SSR-safe, clash-free accessibility.'
  },

  'useeffect-and-cleanup': {
    title: 'The Hotel Room Keycard & Free Wi-Fi 🧳',
    emoji: '🧳',
    tagline: 'Synchronizing with the outside world, and why cleanup functions prevent memory leaks.',
    storyScenario: 'When you check into a modern smart hotel room, you insert your keycard into the wall slot: lights turn on, AC spins up, and Wi-Fi connects. When you check out, you remove the keycard: the AC must turn off and the Wi-Fi disconnect. If you left without removing the keycard, the hotel would run the AC for 3 years, causing a massive electrical disaster (Memory Leak)!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Forgetting the Cleanup Function:
useEffect(() => {
  const timer = setInterval(() => {
    console.log("Ping server every 1s");
  }, 1000);
  // Missing return () => clearInterval(timer)!
}, []);`,
      description: 'Every time this component mounts and unmounts (e.g. navigating pages), an orphan interval stays alive in browser memory forever! After 10 page switches, you have 10 zombie timers firing simultaneously, draining battery and crashing the tab.'
    },
    theSolution: {
      codeSnippet: `// ✅ Always return a cleanup function:
useEffect(() => {
  const timer = setInterval(() => tick(), 1000);

  // The cleanup function removes the hotel keycard:
  return () => {
    clearInterval(timer);
  };
}, []);`,
      description: 'The return function inside useEffect runs right before the component unmounts, and before re-running the effect on dependency change, ensuring past subscriptions are cleanly terminated.'
    },
    visualSteps: [
      { label: 'Component Mounts', sublabel: 'Setup effect runs', accent: 'blue' },
      { label: 'Dependencies Change', sublabel: 'Cleanup old effect first!', accent: 'amber' },
      { label: 'Run New Effect', sublabel: 'Sync with new parameters', accent: 'purple' },
      { label: 'Component Unmounts', sublabel: 'Final cleanup terminates all', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '📡', title: 'WebSocket Subscriptions', desc: 'Disconnecting from a stock price stream when the user leaves the trading screen.' },
      { icon: '🎧', title: 'Window Event Listeners', desc: 'window.removeEventListener("resize", handler) on unmount.' },
      { icon: '⏱️', title: 'Chat Polling Intervals', desc: 'Stopping 5-second chat refresh timers when switching chats.' },
      { icon: '🛑', title: 'AbortController Fetch', desc: 'Cancelling pending network requests if user clicks away before response arrives.' }
    ],
    teachingTakeaway: 'useEffect is not a lifecycle hook; it is a synchronization tool. Always ask: "Does this effect create a subscription, timer, or listener?" If so, return a cleanup function.'
  },

  'you-might-not-need-an-effect': {
    title: 'The Over-Complicated Mirror Butler 🪞',
    emoji: '🪞',
    tagline: 'Why writing useEffect to calculate derived state causes slow renders and visual glitches.',
    storyScenario: 'Imagine you hire a personal butler to stand beside your bathroom mirror. Every morning, you put on a green winter jacket. Instead of simply looking in the mirror to see you are wearing a green jacket, you wait for your butler to write a letter saying "You are wearing a jacket!", send it via postal mail, and read it 2 hours later! That is what using useEffect for derived state does.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE ANTI-PATTERN: Redundant useEffect chain:
const [items, setItems] = useState([]);
const [total, setTotal] = useState(0);

useEffect(() => {
  // Causes an unnecessary extra re-render on every item change!
  setTotal(items.reduce((sum, item) => sum + item.price, 0));
}, [items]);`,
      description: 'You trigger render #1 for items change, then useEffect runs and calls setTotal, which immediately triggers render #2! This causes screen stutter, jank, and impossible state sync bugs.'
    },
    theSolution: {
      codeSnippet: `// ✅ Calculate directly during render:
const [items, setItems] = useState([]);

// Pure calculation! Zero extra re-renders!
const total = items.reduce((sum, item) => sum + item.price, 0);`,
      description: 'If a value can be computed from existing props or state, compute it directly during render. It is faster, synchronous, and mathematically impossible to get out of sync.'
    },
    visualSteps: [
      { label: 'State Changes', sublabel: 'items updated', accent: 'blue' },
      { label: 'Compute in Render', sublabel: 'const total = sum(items)', accent: 'purple' },
      { label: 'Render Once', sublabel: 'Zero secondary re-renders', accent: 'green' },
      { label: 'Instant Sync', sublabel: 'Flawless performance', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🔍', title: 'Filtered Search Lists', desc: 'const filtered = items.filter(i => i.title.includes(query))' },
      { icon: '🏷️', title: 'Full Name Derivation', desc: 'const fullName = `${firstName} ${lastName}` instead of a separate fullName state.' },
      { icon: '🔢', title: 'Selected Item Lookup', desc: 'const selectedItem = items.find(i => i.id === selectedId)' },
      { icon: '📊', title: 'Cart Tax & Total', desc: 'Deriving subtotal, VAT tax, and final cost in pure render arithmetic.' }
    ],
    teachingTakeaway: 'You do not need an effect to transform data for rendering, or to handle user clicks. Keep state minimal and calculate everything else on the fly.'
  },

  'useref-escape-hatch': {
    title: 'The Spy\'s Secret Trench Coat Pocket 🕵️',
    emoji: '🕵️',
    tagline: 'Hold mutable values that survive re-renders without triggering a screen redraw.',
    storyScenario: 'A secret agent goes to a glamorous red-carpet gala surrounded by 500 paparazzi flash cameras. Every time a celebrity changes their outfit (state update), all 500 cameras flash and re-photograph the scene (re-render). But the spy slides a microchip into their secret trench coat pocket (useRef): nobody notices, and not a single camera flashes!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ If you used useState for an interval ID:
const [timerId, setTimerId] = useState(null);

function startTimer() {
  const id = setInterval(tick, 1000);
  setTimerId(id); // TRIGGERS UNNECESSARY RE-RENDER of the whole UI!
}`,
      description: 'You just wanted to remember a timer number in the background, but useState forced React to re-calculate and re-paint the entire component tree for zero visible reason.'
    },
    theSolution: {
      codeSnippet: `// ✅ useRef: Persistent storage without re-renders:
const timerIdRef = useRef(null);
const inputDomRef = useRef(null);

function startTimer() {
  timerIdRef.current = setInterval(tick, 1000); // 0 re-renders!
}

function focusInput() {
  inputDomRef.current.focus(); // Direct DOM access escape hatch!
}`,
      description: 'useRef returns a plain JavaScript object { current: initialValue }. Mutating .current does NOT notify React, so it never triggers a re-render. It is also your escape hatch to reference real DOM nodes directly.'
    },
    visualSteps: [
      { label: 'Initialize Ref', sublabel: 'useRef(initialValue)', accent: 'blue' },
      { label: 'Mutate .current', sublabel: 'ref.current = newValue', accent: 'amber' },
      { label: 'Silent Persistence', sublabel: 'Survives all re-renders', accent: 'purple' },
      { label: 'Zero Re-renders', sublabel: 'UI stays rock solid', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🎯', title: 'Focusing Input on Load', desc: 'inputRef.current?.focus() when a modal or search drawer slides open.' },
      { icon: '⏱️', title: 'Storing Timer & Interval IDs', desc: 'Holding clearInterval references without disturbing UI render tree.' },
      { icon: '📐', title: 'Measuring DOM Dimensions', desc: 'containerRef.current.getBoundingClientRect() for custom canvas or tooltips.' },
      { icon: '⏮️', title: 'Tracking Previous Prop Value', desc: 'Remembering what prevProps were in the last render cycle.' }
    ],
    teachingTakeaway: 'Use state when a value is rendered on the screen. Use ref when a value is only needed behind the scenes by event handlers or timers.'
  },

  'rerender-cascades-and-memo': {
    title: 'The Domino Falling Factory 🀄',
    emoji: '🀄',
    tagline: 'Why parent re-renders cascade down to children, and how React.memo acts as a rubber stopper.',
    storyScenario: 'In a massive automated assembly line, 1,000 robotic arms are building cars. If the foreman at the entrance sneezes (parent component re-renders), all 1,000 robotic arms stop, reset their position, and reboot from step 1—even if the part they are working on hasn\'t changed at all! React.memo is the smart rubber stopper that keeps the machines running.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ The Cascade: Parent renders -> ALL children re-render:
function Dashboard() {
  const [ticker, setTicker] = useState(0); // Updates every second

  return (
    <div>
      <Ticker count={ticker} />
      {/* HeavyChart re-renders 60 times a minute even though data is identical! */}
      <HeavyChart data={staticChartData} />
    </div>
  );
}`,
      description: 'By default in React, when a parent component re-renders, EVERY child component inside it re-renders recursively down the tree, regardless of whether its props changed.'
    },
    theSolution: {
      codeSnippet: `// ✅ React.memo: Skip render if props are shallowly equal:
const HeavyChart = React.memo(function HeavyChart({ data }) {
  // Only re-renders if 'data' prop reference actually changes!
  return <ExpensiveSvgPlot data={data} />;
});`,
      description: 'React.memo wraps your component. Before re-rendering, React checks: "Are newProps === prevProps?" If yes, it skips re-rendering the child entirely and reuses the previous rendered output.'
    },
    visualSteps: [
      { label: 'Parent Re-renders', sublabel: 'Foreman sneezes', accent: 'amber' },
      { label: 'React.memo Check', sublabel: 'Shallow props comparison', accent: 'blue' },
      { label: 'Props Unchanged', sublabel: 'oldProps === newProps', accent: 'green' },
      { label: 'Bailout (Skip)', sublabel: 'Zero CPU spent on child', accent: 'purple' }
    ],
    realLifeExamples: [
      { icon: '📊', title: 'Heavy SVG Data Charts', desc: 'Preventing 5,000 data point scatterplots from re-rendering on sidebar toggle.' },
      { icon: '📋', title: '1,000-Row Virtual Grids', desc: 'Only re-rendering the 1 row that was edited, keeping 999 rows idle.' },
      { icon: '🗺️', title: 'Interactive Vector Maps', desc: 'Keeping continent polygons memoized while hover tooltip updates coordinates.' },
      { icon: '🎮', title: 'Canvas Game Overlays', desc: 'Preserving game canvas frame rates while chat overlay updates messages.' }
    ],
    teachingTakeaway: 'Don\'t wrap every single <div> in memo—shallow comparison has a small cost. Use React.memo on components that are genuinely expensive to re-render or render with static props.'
  },

  'usecallback-and-usememo': {
    title: 'The Master Chef\'s Recipe Memory Box 👨‍🍳',
    emoji: '👨‍🍳',
    tagline: 'Preserving function references and expensive calculation results between renders.',
    storyScenario: 'Chef Gordon has spent 15 hours calculating the exact ratio of flour, butter, and Madagascar vanilla for a 7-tier royal wedding cake. If a waiter walks in and asks "Chef, what time is it?", Chef Gordon DOES NOT throw his recipe in the incinerator and spend another 15 hours recalculating from scratch! He pulls the finished recipe card from his memory box (useMemo).',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Recreating functions & recalculating on every breath:
function ProductList({ products }) {
  const [filter, setFilter] = useState('');

  // 1. Expensive loop runs on EVERY single keypress:
  const sorted = products.sort((a, b) => complexMath(a, b));

  // 2. Brand new function created at new memory address every render:
  const handleClick = () => console.log('clicked');
  // Breaking React.memo on child components!
}`,
      description: 'In JavaScript, () => {} !== () => {}. Every render generates fresh function references, causing children wrapped in React.memo to think their props changed and re-render anyway.'
    },
    theSolution: {
      codeSnippet: `// ✅ useMemo for expensive values, useCallback for functions:
const sorted = useMemo(() => {
  return products.sort((a, b) => complexMath(a, b));
}, [products]); // Only recalculate if products array changes!

const handleClick = useCallback(() => {
  console.log('clicked');
}, []); // Stable memory reference across all renders!`,
      description: 'useMemo caches the RESULT of a function call. useCallback caches the FUNCTION DEFINITION itself to keep prop references stable.'
    },
    visualSteps: [
      { label: 'Render Fires', sublabel: 'Component runs again', accent: 'blue' },
      { label: 'Check Dependencies', sublabel: 'Did [products] change?', accent: 'amber' },
      { label: 'Cache Hit', sublabel: 'Reuse previous memory box', accent: 'green' },
      { label: 'Skip Work', sublabel: '0ms spent recalculating', accent: 'purple' }
    ],
    realLifeExamples: [
      { icon: '🔢', title: 'Sorting 10,000 Records', desc: 'useMemo(() => sortBigData(items), [items]) prevents 200ms lag on filter typing.' },
      { icon: '🎛️', title: 'Passing Handlers to memo Children', desc: 'useCallback prevents memoized list rows from re-rendering.' },
      { icon: '📐', title: 'Regular Expression Compilation', desc: 'useMemo(() => new RegExp(pattern, "gi"), [pattern])' },
      { icon: '🌐', title: 'useEffect Dependency Stability', desc: 'Passing stable functions to useEffect dependency arrays.' }
    ],
    teachingTakeaway: 'useMemo caches a calculated value; useCallback caches a function instance. Use them primarily to maintain referential equality for memoized children and dependency arrays.'
  },

  'virtualized-lists': {
    title: 'The Infinite Papyrus Scroll vs The Spyglass Window 📜',
    emoji: '📜',
    tagline: 'Render 100,000 items at 60fps by mounting only the 15 rows visible in the viewport.',
    storyScenario: 'Suppose an ancient king has a 10-mile-long papyrus scroll listing all 100,000 citizens in the kingdom. If the king tries to unroll all 10 miles of paper at once across the palace floor, the palace collapses under the weight. Instead, the king looks through a small brass spyglass window (Virtualizer) that only shows the 10 citizens right in front of his eyes.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Rendering 10,000 Real DOM Nodes:
<div>
  {hugeList.map(item => (
    // 10,000 DOM elements * 200 properties = 2,000,000 JS objects!
    // Result: Tab freezes, fan spins, browser runs out of memory!
    <div key={item.id} className="row">{item.name}</div>
  ))}
</div>`,
      description: 'The browser cannot handle 10,000 heavy DOM elements at once. Scrolling stutters, memory skyrockets to 2GB, and mobile phones crash instantly.'
    },
    theSolution: {
      codeSnippet: `// ✅ Virtualization (Windowing):
// Calculate: Container height = 500px, Row height = 50px
// Visible rows = 10 rows + 2 buffer rows = ONLY 12 DOM NODES IN TOTAL!
<div style={{ height: totalHeight, position: 'relative' }}>
  {virtualItems.map(virtualRow => (
    <div style={{ transform: \`translateY(\${virtualRow.start}px)\` }}>
      {items[virtualRow.index].name}
    </div>
  ))}
</div>`,
      description: 'Virtualization calculates the user\'s scroll offset and mounts only the 10-15 rows currently on screen. As you scroll down, top rows are recycled and moved to the bottom seamlessly.'
    },
    visualSteps: [
      { label: '100,000 Items in Memory', sublabel: 'Lightweight array data', accent: 'blue' },
      { label: 'Compute Viewport', sublabel: 'Only 500px tall window', accent: 'amber' },
      { label: 'Mount 12 Nodes', sublabel: 'Only visible rows created', accent: 'green' },
      { label: 'Recycle on Scroll', sublabel: 'Silky smooth 60fps performance', accent: 'purple' }
    ],
    realLifeExamples: [
      { icon: '📱', title: 'Twitter / X Feed', desc: 'Infinite scrolling through 50,000 tweets with zero memory leakage.' },
      { icon: '📊', title: 'Financial Spreadsheets', desc: 'Excel-like grids displaying 500,000 transaction rows instantly.' },
      { icon: '💬', title: 'Discord / Slack Chat', desc: 'Seamlessly jumping back to messages from 3 years ago without lag.' },
      { icon: '📇', title: 'Company Address Books', desc: 'Searching and scrolling through 80,000 corporate employees.' }
    ],
    teachingTakeaway: 'The DOM is not a storage unit. If the user can only see 10 items on their screen, never force the browser to render 10,000.'
  },

  'context-api-architecture': {
    title: 'The Megaphone in the Apartment Complex 📢',
    emoji: '📢',
    tagline: 'Why broadcasting frequent state updates through Context causes the entire building to re-render.',
    storyScenario: 'Imagine a 50-unit apartment building. The building manager installs a giant loudspeaker in the courtyard (React Context). When the weather forecast changes from 22°C to 23°C, the manager blasts the loudspeaker at 120 decibels. Every single resident in all 50 apartments is woken up, has to drop what they are doing, and check the sky—even the resident who was asleep with earplugs!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ The Context Re-render Trap:
const AppContext = createContext();

function AppProvider({ children }) {
  const [user, setUser] = useState({ name: 'Alex' }); // Rarely changes
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 }); // Changes 60 times/sec!

  // EVERY consumer of AppContext re-renders on every single mouse wiggle!
  return (
    <AppContext.Provider value={{ user, mousePos }}>
      {children}
    </AppContext.Provider>
  );
}`,
      description: 'Any component calling useContext(AppContext) will re-render whenever ANY property in the provider value changes, even if it only cares about user and not mousePos.'
    },
    theSolution: {
      codeSnippet: `// ✅ Split Contexts by Update Frequency:
const UserContext = createContext(); // Infrequent
const MouseContext = createContext(); // High frequency

// Or use selector-based stores (Zustand) for frequent changes!
const userName = useUserStore(state => state.user.name);`,
      description: 'Split broad global contexts into small, focused contexts (e.g. ThemeContext, AuthContext), or use external stores with fine-grained selectors (Zustand/Redux) for rapid data.'
    },
    visualSteps: [
      { label: 'Provider Value Changes', sublabel: 'mousePos updates', accent: 'amber' },
      { label: 'Context Broadcasts', sublabel: 'Notifies all subscribers', accent: 'purple' },
      { label: 'Indiscriminate Render', sublabel: 'Every useContext() runs', accent: 'blue' },
      { label: 'Split Architecture', sublabel: 'Only affected subscribers run', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🌗', title: 'Theme Provider', desc: 'Dark / Light theme is perfect for Context because it updates once per session.' },
      { icon: '👤', title: 'Auth User Session', desc: 'Current user profile & permissions shared safely across the whole app.' },
      { icon: '🌐', title: 'Localization (i18n)', desc: 'Current language locale ("en", "es", "hi") read by header and footer.' },
      { icon: '❌', title: 'What NOT to Put in Context', desc: 'High-speed stock tickers, video playback position, or form inputs.' }
    ],
    teachingTakeaway: 'Context is for dependency injection and low-frequency global data (Theme, Auth, Language). Do NOT use Context as a high-frequency event stream.'
  },

  'usereducer-state-machine': {
    title: 'The NASA Rocket Launchpad Sequence 🚀',
    emoji: '🚀',
    tagline: 'Replace scattered useState flags with predictable, deterministic finite state machines.',
    storyScenario: 'At NASA Kennedy Space Center, launching a Saturn V rocket is governed by strict flight protocols. You can only move from IDLE -> COUNTDOWN -> IGNITION -> LIFTOFF. You can NEVER trigger IGNITION while the rocket is still in REFUELING state. If NASA used 8 scattered useState flags (isCounting, isFueling, isIgnited, isLaunched), an engineer could accidentally set isFueling=true AND isIgnited=true at the same time, blowing up the launchpad!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Impossible state combinations with scattered booleans:
const [isLoading, setIsLoading] = useState(false);
const [isSuccess, setIsSuccess] = useState(false);
const [isError, setIsError] = useState(false);

// Bug: You forgot to reset isError when retrying:
// Now isLoading=true AND isError=true AND isSuccess=true simultaneously!`,
      description: 'Scattered booleans create 2^n possible state permutations, leading to impossible UI states where a spinner, an error alert, and a success card all display at the same time.'
    },
    theSolution: {
      codeSnippet: `// ✅ Deterministic Reducer State Machine:
function launchReducer(state, action) {
  switch (action.type) {
    case 'START_COUNTDOWN':
      return state.status === 'IDLE' ? { status: 'COUNTING', tMinus: 10 } : state;
    case 'ABORT':
      return { status: 'ABORTED', reason: action.payload };
    default:
      return state;
  }
}
const [state, dispatch] = useReducer(launchReducer, { status: 'IDLE' });`,
      description: 'useReducer centralizes all state transitions into one pure reducer function. Actions describe WHAT happened, and the reducer deterministically calculates the NEXT valid state.'
    },
    visualSteps: [
      { label: 'Current State', sublabel: '{ status: "IDLE" }', accent: 'blue' },
      { label: 'Dispatch Action', sublabel: 'dispatch({ type: "LAUNCH" })', accent: 'amber' },
      { label: 'Pure Reducer', sublabel: '(state, action) => newState', accent: 'purple' },
      { label: 'Guaranteed Valid', sublabel: 'Impossible states prevented', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '💳', title: 'Payment Checkout Pipeline', desc: 'IDLE -> PROCESSING -> 3D_SECURE -> PAID or FAILED.' },
      { icon: '🎧', title: 'Media Audio Player', desc: 'STOPPED -> BUFFERING -> PLAYING -> PAUSED.' },
      { icon: '📦', title: 'Complex Form Wizard', desc: 'Step-by-step validation where Step 3 cannot be entered before Step 2.' },
      { icon: '🎮', title: 'Turn-Based Game Logic', desc: 'PLAYER_TURN -> ROLLING_DICE -> MOVING_PIECE -> ENEMY_TURN.' }
    ],
    teachingTakeaway: 'When state logic involves multiple sub-values or the next state depends on the previous state, reach for useReducer instead of tangled useState flags.'
  },

  'custom-hooks-arsenal': {
    title: 'The Swiss Army Pocket Knife 🗡️',
    emoji: '🗡️',
    tagline: 'Extract repetitive component logic into reusable, shareable custom hook functions.',
    storyScenario: 'Suppose you are a camper in the wild forest. Instead of carrying a 50-pound iron toolbox with individual screwdrivers, scissors, bottle openers, and magnifying glasses into every single tent, you clip a lightweight Swiss Army knife to your belt. Custom hooks are the Swiss Army tools of React development.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Duplicating 30 lines of window resize logic in 8 components:
function Header() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handle = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handle);
    return () => window.removeEventListener('resize', handle);
  }, []);
}
// Repeated inside Sidebar, Modal, Canvas, Footer...`,
      description: 'Copy-pasting useEffect, event listeners, and state management logic across components creates massive code bloat and bugs when requirements change.'
    },
    theSolution: {
      codeSnippet: `// ✅ Extract once into a custom hook:
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handle = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handle);
    return () => window.removeEventListener('resize', handle);
  }, []);
  return width;
}

// Now use in ANY component with 1 clean line!
const width = useWindowWidth();`,
      description: 'A custom hook is simply a JavaScript function whose name starts with "use" and that can call other React hooks. It extracts stateful logic, not UI markup.'
    },
    visualSteps: [
      { label: 'Spot Repetitive Logic', sublabel: 'Same useEffect in 3 files', accent: 'amber' },
      { label: 'Create useHook()', sublabel: 'Encapsulate state & effects', accent: 'blue' },
      { label: 'Return Clean API', sublabel: 'Return values & helpers', accent: 'purple' },
      { label: 'Consume with 1 Line', sublabel: 'const { data } = useFetch()', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🌐', title: 'useOnlineStatus()', desc: 'Detects if the user lost internet connectivity (navigator.onLine).' },
      { icon: '💾', title: 'useLocalStorage("theme", "dark")', desc: 'Syncs state automatically with browser localStorage.' },
      { icon: '⌨️', title: 'useKeyPress("Escape", onClose)', desc: 'Binds global keyboard shortcuts for modals and menus.' },
      { icon: '⏳', title: 'useDebounce(searchTerm, 300)', desc: 'Delays expensive API search calls until user pauses typing.' }
    ],
    teachingTakeaway: 'Custom hooks share stateful logic, NOT state itself. Each component that calls a custom hook gets its own completely isolated copy of that state.'
  },

  'concurrent-mode-and-usetransition': {
    title: 'The Airport VIP Fast-Track vs Heavy Cargo Lane ✈️',
    emoji: '✈️',
    tagline: 'Keep typing and clicks instantaneous while heavy filtering renders in the background.',
    storyScenario: 'At an international airport, business travelers carrying only a passport must board their flight in 2 minutes (Urgent UI: typing in an input). Meanwhile, a 40-ton cargo container of heavy machinery needs to be loaded onto the plane (Non-urgent UI: filtering 20,000 search results). If the airport forces the VIP traveler to stand behind the 40-ton cargo crane, the traveler misses their flight and screams at the staff! useTransition creates the VIP fast-track lane.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Urgent and Heavy renders block each other:
function SearchApp() {
  const [query, setQuery] = useState('');
  
  function handleChange(e) {
    // Typing keystroke AND 10,000-item filter render simultaneously!
    // Result: User types "react", but keystrokes lag and drop frames!
    setQuery(e.target.value);
  }
}`,
      description: 'Without Concurrent Mode, JavaScript is single-threaded. If filtering 10,000 items takes 150ms, the browser completely freezes and user typing stutters visibly.'
    },
    theSolution: {
      codeSnippet: `// ✅ useTransition marks the heavy work as interruptible:
const [isPending, startTransition] = useTransition();

function handleChange(e) {
  // 1. VIP Urgent Lane: Input field updates INSTANTLY!
  setInputValue(e.target.value);

  // 2. Heavy Cargo Lane: Non-urgent, interruptible background work:
  startTransition(() => {
    setSearchQuery(e.target.value);
  });
}`,
      description: 'startTransition tells React: "This update is non-urgent. If the user presses another key while this is rendering, interrupt it and handle the keypress first!"'
    },
    visualSteps: [
      { label: 'User Keystroke', sublabel: 'Urgent priority', accent: 'blue' },
      { label: 'Input Paints 60fps', sublabel: 'Zero lag on typing', accent: 'green' },
      { label: 'Background Transition', sublabel: 'startTransition(filterList)', accent: 'amber' },
      { label: 'Interruptible Work', sublabel: 'React pauses if user clicks again', accent: 'purple' }
    ],
    realLifeExamples: [
      { icon: '🔍', title: 'Filter Large Catalogs', desc: 'Typing smoothly while 5,000 e-commerce products filter in the background.' },
      { icon: '📑', title: 'Tab Switching', desc: 'Clicking between heavy dashboard tabs without freezing the hover state.' },
      { icon: '📊', title: 'Data Visualizations', desc: 'Slider controls stay responsive while chart redraws complex axes.' },
      { icon: '⏳', title: 'isPending Spinners', desc: 'Showing a subtle translucent opacity or mini spinner while transition computes.' }
    ],
    teachingTakeaway: 'Urgent updates reflect direct physical interactions (typing, clicking, hovering). Non-urgent transitions reflect transitions from one view to another (filtering, searching).'
  },

  'usedeferredvalue': {
    title: 'The 60fps Video Game Camera vs Ray-Tracing Shadows 🎮',
    emoji: '🎮',
    tagline: 'Defer heavy child computations so high-frequency user interactions remain silky smooth.',
    storyScenario: 'You are playing a high-speed racing video game on PlayStation 5. The physics engine and steering wheel (user input) must run at a rock-solid 60 frames per second with zero latency. Meanwhile, ultra-photorealistic ray-traced shadows and water reflections on puddles can afford to render 1 frame later without ruining the driving experience.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Passing rapid props to a sluggish child:
function App() {
  const [text, setText] = useState('');

  return (
    <>
      <input value={text} onChange={e => setText(e.target.value)} />
      {/* HeavyList chokes the CPU on every single letter! */}
      <SlowList text={text} />
    </>
  );
}`,
      description: 'The parent controls the input, but the child takes 80ms to render. Every keystroke is held hostage by the slowest component on the screen.'
    },
    theSolution: {
      codeSnippet: `// ✅ useDeferredValue gives the child a lagged snapshot:
function App() {
  const [text, setText] = useState('');
  // deferredText lags behind text during rapid typing:
  const deferredText = useDeferredValue(text);

  return (
    <>
      <input value={text} onChange={e => setText(e.target.value)} />
      <SlowList text={deferredText} />
    </>
  );
}`,
      description: 'useDeferredValue accepts a value and returns a deferred copy. When rapid updates arrive, React renders the urgent UI first with the old value, then updates the deferred value in the background.'
    },
    visualSteps: [
      { label: 'Direct Input (Urgent)', sublabel: 'text = "cat"', accent: 'green' },
      { label: 'Deferred Copy', sublabel: 'deferredText = "ca" (for 1 frame)', accent: 'amber' },
      { label: 'Background Sync', sublabel: 'deferredText catches up to "cat"', accent: 'purple' },
      { label: 'Butter-Smooth UI', sublabel: 'Input never stutters', accent: 'blue' }
    ],
    realLifeExamples: [
      { icon: '⌨️', title: 'Live Markdown Previewer', desc: 'Typing raw text in left pane while complex HTML preview renders deferred on right.' },
      { icon: '🎨', title: 'Color Palette Sliders', desc: 'Dragging RGB sliders smoothly while thousands of UI elements repaint with lag.' },
      { icon: '📈', title: 'Analytics Heatmaps', desc: 'Filtering date ranges without locking up datepicker dropdown animations.' },
      { icon: '🌐', title: 'Third-Party Components', desc: 'Optimizing components whose internal code you cannot rewrite with useTransition.' }
    ],
    teachingTakeaway: 'useTransition is used when you control the state update code. useDeferredValue is used when you receive a value from props and want to defer rendering heavy children.'
  },

  'suspense-and-error-boundaries': {
    title: 'The Movie Theater Standby Screen & Emergency Parachute 🍿',
    emoji: '🍿',
    tagline: 'Declarative loading states with Suspense and graceful crash isolation with Error Boundaries.',
    storyScenario: 'At an IMAX cinema, if the projection reel runs out of film, the theater doesn\'t blow up the entire building! The screen displays a fun cartoon "Please hold your popcorn, reel 2 loading..." (Suspense). And if the audio amplifier blows a fuse in Theater 3, Theaters 1, 2, and 4 keep playing their movies safely behind fireproof acoustic doors (Error Boundary).',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ The old manual boolean nightmare in every component:
if (isLoading) return <Spinner />;
if (isError) return <ErrorAlert />;
return <RealData />;
// Repeated across 50 components, causing cascading spinner waterfalls!`,
      description: 'Scattered loading spinners cause jarring layout shifts (waterfall flashes), and a single uncaught JavaScript TypeError in an unread comment crashes the entire white screen of death.'
    },
    theSolution: {
      codeSnippet: `// ✅ Declarative Boundaries:
<ErrorBoundary fallback={<ErrorBanner />}>
  <Suspense fallback={<MovieSkeletonLoader />}>
    <MoviePlayer id={movieId} />
  </Suspense>
</ErrorBoundary>`,
      description: 'Suspense lets components suspend during data/code loading and shows a fallback skeleton. Error Boundaries catch JavaScript errors in children, log them, and display a fallback UI instead of crashing the app.'
    },
    visualSteps: [
      { label: 'Component Suspends', sublabel: 'Waiting for async promise', accent: 'blue' },
      { label: 'Suspense Fallback', sublabel: 'Displays clean skeleton', accent: 'amber' },
      { label: 'Promise Resolves', sublabel: 'Swaps in real UI smoothly', accent: 'green' },
      { label: 'Error Isolation', sublabel: 'Catches crashes safely', accent: 'purple' }
    ],
    realLifeExamples: [
      { icon: '📦', title: 'React.lazy Code Splitting', desc: '<Suspense fallback={<PageSpinner />}><SettingsPage /></Suspense>' },
      { icon: '💳', title: 'Payment Widget Crash Protection', desc: 'An error in a third-party payment widget doesn\'t bring down the shopping cart.' },
      { icon: '💬', title: 'Chat Message Feed', desc: 'Broken markdown in one chat bubble doesn\'t crash the entire conversation.' },
      { icon: '🖼️', title: 'Media & Image Galleries', desc: 'Showing shimmer placeholders until high-res images and metadata arrive.' }
    ],
    teachingTakeaway: 'Wrap critical functional zones in Error Boundaries so a failure in a non-essential widget never destroys the core application screen.'
  },

  'react-fiber-deep-dive': {
    title: 'The Master Chef Who Pauses Chopping Onions 🧅',
    emoji: '🧅',
    tagline: 'How React Fiber replaced the blocking Stack Reconciler with cooperative multitasking.',
    storyScenario: 'In old React 15 (The Stack Reconciler), when a render began, it had to finish all 10,000 components in one unbroken recursive loop. Imagine a chef who starts chopping 500 onions and refuses to answer the front door, even if the building is on fire! React 16+ (Fiber) is a cooperative chef who chops 3 onions, pauses, asks "Did a customer click the mouse?", handles the click, and resumes chopping onions seamlessly.',
    theProblemWithoutIt: {
      codeSnippet: `// In React 15 (Stack Reconciler):
function reconcileTree(node) {
  // Synchronous recursion that cannot be paused!
  reconcileChildren(node);
  node.children.forEach(child => reconcileTree(child));
  // If this takes 200ms, the browser completely freezes!
}`,
      description: 'The JavaScript call stack cannot be interrupted once started. Heavy tree updates dropped frame rates from 60fps to 5fps, causing stuttering animations and unresponsive buttons.'
    },
    theSolution: {
      codeSnippet: `// React Fiber Work Loop (Linked List):
while (workInProgress !== null && !shouldYield()) {
  workInProgress = performUnitOfWork(workInProgress);
}
// shouldYield() checks performance.now() or MessageChannel:
// If frame budget (5ms) expires, Fiber yields execution back to browser!`,
      description: 'Fiber converted the component tree into a singly-linked list of fiber nodes (child, sibling, return). Each fiber is a unit of work that can be scheduled, paused, prioritized, aborted, or reused.'
    },
    visualSteps: [
      { label: 'Unit of Work', sublabel: 'Process 1 Fiber node', accent: 'blue' },
      { label: 'Time Check', sublabel: 'shouldYield() called', accent: 'amber' },
      { label: 'Yield to Browser', sublabel: 'Browser handles user events', accent: 'green' },
      { label: 'Resume Work Loop', sublabel: 'Picks up next sibling node', accent: 'purple' }
    ],
    realLifeExamples: [
      { icon: '🧵', title: 'Cooperative Scheduling', desc: 'Breaking 16ms animation frames into bite-sized units so mouse clicks never lag.' },
      { icon: '⚡', title: 'Concurrent Transitions', desc: 'Aborting stale search renders when a user types a new character.' },
      { icon: '🪢', title: 'Double Buffering', desc: 'Building the workInProgress tree in memory before flipping it to current DOM.' },
      { icon: '🎯', title: 'Priority Lanes', desc: 'Assigning 31 distinct bitmask priority lanes (SyncLane, InputContinuous, Idle).' }
    ],
    teachingTakeaway: 'React Fiber is an engine rewrite that turned React from a rigid synchronous renderer into a cooperative virtual operating system with its own scheduler and priority queues.'
  },

  'routing-and-protected-layouts': {
    title: 'The Airport Terminal with Passport Control Gates 🛂',
    emoji: '🛂',
    tagline: 'Single Page App client routing, nested layouts with Outlet, and protected authentication gates.',
    storyScenario: 'At an international airport, everyone enters through the Public Check-In Hall (Root Layout: Header, Info Screens, Cafes). But to enter the VIP International Boarding Lounge (Protected Route), you must pass through the Passport Control Gate. If your passport is invalid, the security guard redirects you back to the ticket counter (Redirect to /login).',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Traditional Multi-Page Web Apps:
// Clicking <a href="/dashboard"> triggers a full browser reload!
// White screen flashes, CSS reloads, state is completely lost!`,
      description: 'Full page refreshes are jarring, reset client-side state, and re-download bundles repeatedly.'
    },
    theSolution: {
      codeSnippet: `// ✅ Declarative React Router Layouts:
<Routes>
  <Route element={<MainLayout />}>
    <Route path="/" element={<Home />} />
    {/* Protected Route checks auth token before showing Outlet: */}
    <Route element={<ProtectedRoute isAuthenticated={user.isAuth} />}>
      <Route path="/dashboard" element={<Dashboard />} />
    </Route>
  </Route>
</Routes>`,
      description: 'Client-side routing intercepts URL changes via HTML5 History API without reloading the page. Nested layouts preserve navigation headers while swapping child page content inside <Outlet />.'
    },
    visualSteps: [
      { label: 'URL Changes', sublabel: 'history.pushState("/users")', accent: 'blue' },
      { label: 'Router Matches', sublabel: 'Evaluates route path', accent: 'amber' },
      { label: 'Auth Gate Check', sublabel: 'isLoggedIn ? <Outlet /> : <Navigate />', accent: 'purple' },
      { label: 'Instant Page Swap', sublabel: '0ms full page reloads', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🛡️', title: 'Protected Admin Portals', desc: 'Redirecting non-admin users to /login if role !== "ADMIN".' },
      { icon: '📑', title: 'Tabbed Account Settings', desc: '/settings/profile, /settings/billing sharing common sidebar navigation.' },
      { icon: '🔍', title: 'URL Search Filters', desc: 'useSearchParams(?category=shoes&sort=price_asc) bookmarkable in browser.' },
      { icon: '🆔', title: 'Dynamic URL Parameters', desc: 'useParams() extracting /orders/:orderId for detail views.' }
    ],
    teachingTakeaway: 'Routing in SPAs is simply state mapped to the browser URL address bar. Use <Outlet /> for shared layouts, and wrap routes in guards for security.'
  },

  'route-and-component-lazy-loading': {
    title: 'The Bakery That Bakes Cakes On-Demand 🎂',
    emoji: '🎂',
    tagline: 'Shrink initial bundle size by code-splitting heavy routes and importing them only when visited.',
    storyScenario: 'Imagine you open a small boutique bakery at 6:00 AM. If you insist on baking 50 giant 5-tier wedding cakes and 200 fruit tarts before unlocking the front door, you won\'t open until 3:00 PM! Instead, you bake fresh croissants for opening, and only whisk eggs for a wedding cake when a customer walks in and orders dessert (React.lazy).',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Giant monolithic bundle:
import HeavyAdminDashboard from './pages/AdminDashboard';
import ThreeJs3dViewer from './components/ThreeJsViewer';
// All 5 Megabytes bundled into bundle.js!
// 95% of users only view the landing page, but must download 5MB!`,
      description: 'Monolithic bundles destroy mobile load times and hurt Google Lighthouse Core Web Vitals (Largest Contentful Paint).'
    },
    theSolution: {
      codeSnippet: `// ✅ Code Splitting with dynamic import():
const AdminDashboard = React.lazy(() => import('./pages/AdminDashboard'));

<Suspense fallback={<LoadingSpinner />}>
  <Routes>
    <Route path="/admin" element={<AdminDashboard />} />
  </Routes>
</Suspense>`,
      description: 'React.lazy separates the component into an independent JavaScript chunk (e.g. AdminDashboard-chunk.js). The browser only requests and executes that chunk when the user navigates to /admin.'
    },
    visualSteps: [
      { label: 'Initial Visit', sublabel: 'Download tiny 80KB core bundle', accent: 'green' },
      { label: 'User Navigates', sublabel: 'Click /analytics route', accent: 'blue' },
      { label: 'Fetch Chunk', sublabel: 'import("./Analytics.js")', accent: 'amber' },
      { label: 'Suspense Resolves', sublabel: 'Page mounts seamlessly', accent: 'purple' }
    ],
    realLifeExamples: [
      { icon: '⚡', title: 'Lighthouse 100/100', desc: 'Slashing initial page load from 4.2 seconds down to 0.4 seconds.' },
      { icon: '📊', title: 'Lazy Chart Libraries', desc: 'Loading heavy Chart.js/D3 packages only when the "Analytics" tab opens.' },
      { icon: '📝', title: 'Rich Text Editors', desc: 'Loading massive WYSIWYG editors (TipTap/Quill) only when clicking "Write Article".' },
      { icon: '📱', title: 'Mobile Data Savings', desc: 'Preventing cellular users from burning mobile data on pages they never visit.' }
    ],
    teachingTakeaway: 'Always code-split at the route level with React.lazy. For 90% of apps, lazy loading your major pages provides the single biggest performance boost.'
  },

  'zustand-vs-redux-toolkit': {
    title: 'The Drive-Thru Speaker vs The Supreme Court Ledger 🍔',
    emoji: '🍔',
    tagline: 'When to choose minimal hook-based stores (Zustand) vs strict enterprise action pipelines (Redux Toolkit).',
    storyScenario: 'If you want a burger at 11 PM, you pull up to the drive-thru window, speak into the mic, and get your food in 30 seconds (Zustand: fast, zero boilerplate, 1 file). But if a trillion-dollar international bank executes a $50,000,000 currency wire transfer, they require 4 notarized signatures, an immutable audit log, and time-travel replay debugging (Redux Toolkit: strict, unidirectional, enterprise-grade).',
    theProblemWithoutIt: {
      codeSnippet: `// In traditional Redux (2018):
// 5 separate files for 1 button click:
// types.js, actions.js, reducer.js, store.js, selectors.js!
// "I just wanted to toggle a boolean drawer and I wrote 70 lines of code!"`,
      description: 'Legacy Redux boilerplate alienated thousands of developers. Modern React requires selecting the right tool for team size and architectural complexity.'
    },
    theSolution: {
      codeSnippet: `// ⚡ ZUSTAND (Zero boilerplate, fine selectors):
const useCartStore = create((set) => ({
  items: [],
  addItem: (item) => set((s) => ({ items: [...s.items, item] }))
}));

// 🏛️ REDUX TOOLKIT (Strict slice + DevTools time travel):
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addItem: (state, action) => { state.items.push(action.payload); }
  }
});`,
      description: 'Zustand is minimal, fast, and uses fine-grained selectors (useShallow) with no Provider wrapper. Redux Toolkit provides strict conventions, Immer immutability, RTK Query, and battle-tested enterprise debugging.'
    },
    visualSteps: [
      { label: 'Evaluate Needs', sublabel: 'Small/Medium vs Fortune 500', accent: 'blue' },
      { label: 'Zustand Choice', sublabel: '1-hook store, 0-wrapper', accent: 'green' },
      { label: 'Redux Choice', sublabel: 'createSlice, DevTools audit', accent: 'purple' },
      { label: 'Selective Render', sublabel: 'Components only re-render on slice change', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '🛒', title: 'E-commerce Shopping Cart', desc: 'Zustand persist middleware saving cart to localStorage in 2 lines.' },
      { icon: '🏦', title: 'Banking Transactions', desc: 'Redux DevTools time-travel debugging inspecting past 200 user actions.' },
      { icon: '🎮', title: 'Game State Managers', desc: 'Zustand getState() reading state outside React in requestAnimationFrame loop.' },
      { icon: '🏢', title: 'Large Engineering Teams', desc: 'RTK standardizing state structure across 50 frontend engineers.' }
    ],
    teachingTakeaway: 'For modern React apps: start with Zustand for its simplicity and selector performance. Reach for Redux Toolkit when enterprise teams require strict action tracing and time-travel auditing.'
  },

  'server-state-caching-optimistic': {
    title: 'The Instant Heart Like & Satellite Cache ❤️',
    emoji: '❤️',
    tagline: 'Why server state differs from client state, and how TanStack Query eliminates useEffect fetching.',
    storyScenario: 'When you tap the heart icon on Instagram, the heart turns bright red with a celebratory pop animation in 1 millisecond (Optimistic Update)! Instagram DOES NOT show a 3-second spinning hourglass waiting for the satellite server in California to reply. If the cell tower dropped connection, Instagram snaps the heart back with an alert.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ Spaghetti raw useEffect fetching:
useEffect(() => {
  let isMounted = true;
  setIsLoading(true);
  fetch('/api/users')
    .then(res => res.json())
    .then(data => { if (isMounted) setData(data); })
    .catch(err => { if (isMounted) setError(err); })
    .finally(() => { if (isMounted) setIsLoading(false); });
  return () => { isMounted = false; };
}, []);`,
      description: 'Raw useEffect fetch has NO caching, NO request deduplication, NO background refetch on tab focus, and NO retry logic. Navigating back and forth hammers the database 50 times.'
    },
    theSolution: {
      codeSnippet: `// ✅ TanStack Query (Automatic Caching & Background Sync):
const { data, isLoading, error } = useQuery({
  queryKey: ['users'],
  queryFn: fetchUsers,
  staleTime: 1000 * 60 * 5, // Cache valid for 5 mins
});`,
      description: 'TanStack Query treats server data as a cache. It displays cached data instantly, refetches in the background when the user focuses the window, and synchronizes state effortlessly.'
    },
    visualSteps: [
      { label: 'Cache Lookup', sublabel: 'Instant display from RAM', accent: 'green' },
      { label: 'Background Sync', sublabel: 'Stale-while-revalidate', accent: 'blue' },
      { label: 'Optimistic UI', sublabel: 'Update screen before API responds', accent: 'purple' },
      { label: 'Auto Rollback', sublabel: 'Reverts seamlessly on error', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '❤️', title: 'Social Media Likes', desc: 'Instant optimistic UI feedback with automated rollback on network timeout.' },
      { icon: '🔄', title: 'Auto Refresh on Tab Focus', desc: 'Switching back to your browser tab immediately fetches the latest data.' },
      { icon: '📄', title: 'Infinite Scroll Feeds', desc: 'useInfiniteQuery fetching page 2, 3, 4 with scroll position preserved.' },
      { icon: '⚡', title: 'Request Deduplication', desc: '5 components requesting current user at the same time results in only 1 HTTP call.' }
    ],
    teachingTakeaway: 'Server state belongs to the server, not your client state. Never store raw API responses in useState when TanStack Query handles caching, deduplication, and retries automatically.'
  },

  'production-forms-and-testing': {
    title: 'The Airport Passport Barcode Scanner & Crash-Test Dummy 🧪',
    emoji: '🧪',
    tagline: 'Validate 50-field forms with zero keystroke lag using React Hook Form + Zod, and test with Vitest.',
    storyScenario: 'At airport customs, you don\'t want an agent typing your entire 20-digit passport number character by character while the line waits (controlled re-renders). An optical laser scanner reads the barcode instantly with zero delay (uncontrolled ref). And before aircraft take flight, aerospace engineers run automated stress-tests and crash simulations (Vitest + React Testing Library).',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ 50 controlled fields causing 50 keystroke re-renders:
function BigForm() {
  const [f1, setF1] = useState('');
  const [f2, setF2] = useState('');
  // Every letter typed re-renders 50 fields, slowing down low-end laptops!
  // Manual if/else validation spans 300 messy lines!
}`,
      description: 'Large forms with controlled state choke low-end mobile devices, and untested forms silently break checkout flows in production.'
    },
    theSolution: {
      codeSnippet: `// ✅ React Hook Form + Zod Schema Validation:
const schema = z.object({
  email: z.string().email('Invalid email address'),
  age: z.number().min(18, 'Must be 18+')
});

const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(schema)
});`,
      description: 'React Hook Form isolates re-renders to the exact field being edited using uncontrolled inputs and ref subscriptions. Zod guarantees complete end-to-end TypeScript validation.'
    },
    visualSteps: [
      { label: 'Zod Schema', sublabel: 'Define type-safe contract', accent: 'blue' },
      { label: 'Uncontrolled Register', sublabel: '{ ...register("email") }', accent: 'amber' },
      { label: '0 Keystroke Lag', sublabel: 'Isolated input state', accent: 'green' },
      { label: 'Automated Vitest', sublabel: 'fireEvent.click & expect()', accent: 'purple' }
    ],
    realLifeExamples: [
      { icon: '📋', title: 'Mortgage Loan Applications', desc: '60-field financial questionnaires running silky smooth without keystroke lag.' },
      { icon: '🛡️', title: 'Type-Safe Runtime Validation', desc: 'Zod rejecting malformed JSON payloads and showing precise field errors.' },
      { icon: '🤖', title: 'CI/CD Automated Tests', desc: 'Vitest testing login success and error states before deployment to production.' },
      { icon: '🌐', title: 'Production .htaccess Rewrites', desc: 'Configuring Apache rewrites so deep links like /dashboard/settings never 404.' }
    ],
    teachingTakeaway: 'In production React applications: pair React Hook Form with Zod for scalable, zero-lag forms, and verify critical user workflows with Vitest and React Testing Library.'
  }
};

export const getStoryForTopic = (topicId: string, topicTitle: string, fallbackAnalogy?: string): VisualStory => {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }

  // Dynamic fallback story generator for any topic
  return {
    title: `The Story Behind ${topicTitle} 💡`,
    emoji: '✨',
    tagline: `Understand why ${topicTitle} exists through real-world intuition before memorizing code.`,
    storyScenario: fallbackAnalogy || `Imagine running a busy workshop where every tool has a specialized purpose. Using the wrong tool makes your work messy, but choosing ${topicTitle} gives you full control and zero bugs.`,
    theProblemWithoutIt: {
      codeSnippet: `// ❌ The Naive / Buggy Old Way:
// Attempting to manage this behavior manually without ${topicTitle}
// results in silent bugs, out-of-sync state, or performance bottlenecks!`,
      description: `Without ${topicTitle}, developers write tedious boilerplate code that is prone to race conditions, memory leaks, or UI inconsistencies.`
    },
    theSolution: {
      codeSnippet: `// ✅ The React Solution (${topicTitle}):
// Clean, declarative, and guaranteed by the React engine runtime!`,
      description: `${topicTitle} provides a clear mathematical contract that guarantees your UI stays in sync with application state without manual DOM hacking.`
    },
    visualSteps: [
      { label: 'User Trigger', sublabel: 'Interaction occurs', accent: 'blue' },
      { label: 'React Processes', sublabel: 'Applies algorithm', accent: 'amber' },
      { label: 'Engine Diffing', sublabel: 'Computes minimal update', accent: 'purple' },
      { label: 'Clean Screen', sublabel: 'UI updated predictably', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🚀', title: 'Modern Web Apps', desc: 'Used in mission-critical customer workflows.' },
      { icon: '⚡', title: 'High Performance', desc: 'Prevents dropped frames and laggy interactions.' },
      { icon: '🛡️', title: 'Zero Race Conditions', desc: 'Ensures deterministic behavior across async states.' },
      { icon: '📱', title: 'Cross-Device Reliability', desc: 'Performs consistently on desktop and mobile browsers.' }
    ],
    teachingTakeaway: `Never start with dry academic definitions. Understand WHY ${topicTitle} exists, what problem it solves in real software, and how it simplifies your mental model.`
  };
};
