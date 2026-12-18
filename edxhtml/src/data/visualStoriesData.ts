import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  'why-html-meet-skeletor-web-builder': {
    title: 'Meet "Taggy" the Web Builder: Bricks, Paint & Electricity 🏗️',
    emoji: '🏗️',
    imageUrl: '/images/taggy-blueprint-intro.jpg',
    tagline: 'Why HTML exists: the raw structural foundation of the web, and how a 30-second text file turns into a live webpage.',
    storyScenario: 'Meet Taggy, the master web builder! To build any modern home, you need three distinct crafts: HTML lays the bricks, builds the solid walls, and cuts the doorways (structure). CSS paints the walls, hangs curtains, and adjusts lighting (presentation). JavaScript wires the live electricity, chimes the doorbell, and powers the smart garage door (behavior). If a storm cuts the electricity and paint peels off, the house still stands strong because of HTML.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ RAW TEXT FILE (.txt) WITHOUT HTML TAGS: -->
Welcome to my house about me I am a builder features: 3 bedrooms, 2 balconies click here to ring doorbell
<!-- The browser engine has no idea what is a heading, what is a paragraph, -->
<!-- or what is a clickable button! Everything mushes into one unreadable line. -->`,
      description: 'Without HTML tags, text has no structure. The browser cannot tell where headings begin, paragraphs end, or interactive buttons live.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ TAGGED HTML MARKUP (HyperText Markup Language): -->
<h1>Taggy's Web Estate</h1>
<p>Master Builder of the World Wide Web.</p>

<h2>Architectural Specs:</h2>
<ul>
  <li>3 Solid Bedrooms</li>
  <li>2 Sun Balconies</li>
</ul>

<button>Ring Smart Doorbell 🔔</button>`,
      description: 'HTML elements wrap raw text in meaningful tags (<tag>...</tag>). The browser parses these tags to construct the DOM tree, rendering clear headings, bulleted lists, and interactive buttons.'
    },
    visualSteps: [
      { label: 'Raw Text File', sublabel: 'Plain text stream with no tags', accent: 'orange' },
      { label: 'Wrap in HTML Tags', sublabel: 'Add <h1>, <p>, <ul>, and <button>', accent: 'amber' },
      { label: 'Browser Parser', sublabel: 'Constructs Document Object Model (DOM)', accent: 'flame' },
      { label: 'Rendered Webpage', sublabel: 'Live readable page in under 30 seconds', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🧱', title: 'The Brickwork', desc: 'HTML represents the walls, floors, and doorways that define the house.' },
      { icon: '🎨', title: 'The Paint & Decor', desc: 'CSS handles colors, fonts, spacing, and responsive layout.' },
      { icon: '⚡', title: 'The Electricity', desc: 'JavaScript powers dynamic doorbells, light switches, and interactive logic.' },
      { icon: '📄', title: 'The Plain Text File', desc: 'Saving any text file as .html lets you double-click and open it in Chrome immediately.' }
    ],
    teachingTakeaway: 'Always remember: HTML is for structure and meaning, CSS is for styling, and JavaScript is for behavior. A great website remains readable even if CSS and JS fail to load.'
  },

  'anatomy-of-html-page-and-basic-tags': {
    title: 'Anatomy of an HTML Page: The Digital Visiting Card 📇',
    emoji: '📇',
    imageUrl: '/images/taggy-anatomy-visiting-card.jpg',
    tagline: 'Mastering doctype declarations, head/body separation, and essential content tags to craft a personal developer card.',
    storyScenario: 'Taggy is carving an official developer identity badge on his workbench. Every HTML document has a skull and brain (<head> for metadata, title, and stylesheets) and a living, breathing body (<body> for headings, paragraphs, and emphasis).',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ MISSING ROOT SKELETON: Quirks Mode Trap! -->
My Bio Page
I am a web builder.
<!-- Without <!DOCTYPE html> and <html><head><body>, the browser drops into legacy Quirks Mode! -->`,
      description: 'Omitting standard doctype and document wrappers triggers ancient Quirks Mode, breaking modern CSS box sizing and font rendering.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ PRODUCTION HTML5 BOILERPLATE: Standard Mode -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Taggy — Web Builder Bio</title>
</head>
<body>
  <h1>Taggy the Builder</h1>
  <p>Building <strong>accessible</strong> and <em>performant</em> web platforms.</p>
</body>
</html>`,
      description: 'A complete HTML5 document outline signals Standards Mode, sets language for assistive technology, and establishes clean content hierarchy.'
    },
    visualSteps: [
      { label: '<!DOCTYPE html>', sublabel: 'Signals modern standards mode', accent: 'orange' },
      { label: '<head> Metadata', sublabel: 'Charset, title, and viewport', accent: 'amber' },
      { label: '<body> Content', sublabel: 'Visible text, headings, and tags', accent: 'flame' },
      { label: 'Living Web Page', sublabel: 'Perfect cross-browser rendering', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🪪', title: 'The Identity Card', desc: 'The <!DOCTYPE html> is the passport stamp declaring modern web standards.' },
      { icon: '🧠', title: 'The Brain (<head>)', desc: 'Invisible thoughts: page title, character encoding, and social metadata.' },
      { icon: '💪', title: 'The Body (<body>)', desc: 'The visible physical form: text, buttons, and media.' }
    ],
    teachingTakeaway: 'Always write <!DOCTYPE html> as the very first line. It guarantees modern Standards Mode in every browser.'
  },

  'links-images-and-paths-connecting-the-web': {
    title: 'Links, Images & Paths: The Web Highway 🔗',
    emoji: '🔗',
    imageUrl: '/images/taggy-hyperlink-anchor.jpg',
    tagline: 'Connecting pages and media with accessible anchor tags, optimized image formats, and bulletproof pathing.',
    storyScenario: 'The World Wide Web is not isolated islands—it is an interconnected galaxy of bridges! Taggy holds the glowing anchor chain connecting your portfolio to social networks, section jumps (#contact), and high-resolution photos.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ BROKEN BRIDGES: Accessible & Security Pitfalls -->
<a onclick="navigate()">Click me</a>
<img src="photo.jpg">
<!-- Missing href makes links inaccessible via keyboard Tab. Missing alt breaks screen readers. -->`,
      description: 'Faux links without real href attributes prevent keyboard navigation. Images without alt leave blind users hearing unreadable filenames.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ ACCESSIBLE & SECURE WEB HYPERLINKS: -->
<a href="https://github.com/edxpro" target="_blank" rel="noopener noreferrer">
  Visit GitHub Profile
</a>

<a href="#contact">Jump to Contact Form</a>

<img src="/images/taggy.jpg" alt="Taggy the cute robot builder wearing a yellow hardhat" width="600" height="400" loading="lazy">`,
      description: 'Real anchor tags enable browser right-click, bookmarking, and keyboard tabs. The rel="noopener noreferrer" attribute prevents reverse tabnabbing security vulnerabilities.'
    },
    visualSteps: [
      { label: '<a href="...">', sublabel: 'Specifies destination URL or hash', accent: 'orange' },
      { label: 'rel="noopener"', sublabel: 'Secures external new-tab targets', accent: 'amber' },
      { label: '<img alt="...">', sublabel: 'Provides screen reader descriptions', accent: 'flame' },
      { label: 'loading="lazy"', sublabel: 'Defers offscreen image network load', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🌉', title: 'The Suspension Bridge', desc: 'Anchor links (<a href>) bridge two distinct servers across the globe.' },
      { icon: '🖼️', title: 'The Art Frame', desc: 'The <img> tag embeds external visual media into the DOM document.' },
      { icon: '🛡️', title: 'The Security Gate', desc: 'rel="noopener noreferrer" prevents malicious new tabs from hijacking window.opener.' }
    ],
    teachingTakeaway: 'Never use <div> with an onclick for navigation. Always use real <a href> so users can open in new tabs, bookmark, and navigate with keyboards.'
  },

  'lists-and-navigation-menus': {
    title: 'Lists & Navigation Menus: The Bistro Menu & Navbar 📋',
    emoji: '📋',
    imageUrl: '/images/taggy-lists-restaurant-menu.jpg',
    tagline: 'Crafting semantic unordered, ordered, and definition lists for accessible navigation bars and restaurant menus.',
    storyScenario: 'Chef Taggy is curating the evening bistro menu board! Some items have no particular order (bulleted appetizer items <ul>), some follow strict sequential steps (recipe steps <ol>), and some define key-value terms (dish descriptions <dl>). When wrapped in a <nav>, screen readers announce "Navigation landmark, 4 items", letting users jump straight to dinner.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ FAKE NAVBAR WITH SPANS: Screen Reader Nightmare -->
<div class="menu">
  <span>Appetizers</span> | <span>Entrees</span> | <span>Desserts</span>
</div>
<!-- Screen readers cannot announce item counts or let blind users step through items! -->`,
      description: 'Using generic spans for menus strips the structural count. Screen reader users cannot tell how many items exist or jump between them efficiently.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ SEMANTIC NAVIGATION & DEFINITION LISTS: -->
<nav aria-label="Main Bistro Navigation">
  <ul>
    <li><a href="#appetizers">Appetizers</a></li>
    <li><a href="#entrees">Entrees</a></li>
    <li><a href="#desserts">Desserts</a></li>
  </ul>
</nav>

<dl>
  <dt>Truffle Risotto</dt>
  <dd>Arborio rice infused with black truffle butter and parmesan.</dd>
</dl>`,
      description: 'Wrapping <ul> inside <nav> creates an accessible landmark that announces list item counts and allows rapid shortcut stepping.'
    },
    visualSteps: [
      { label: '<nav> Landmark', sublabel: 'Identifies major site navigation area', accent: 'orange' },
      { label: '<ul> Unordered List', sublabel: 'Bullet points with no strict sequence', accent: 'amber' },
      { label: '<ol> Ordered List', sublabel: 'Numbered sequential steps (1, 2, 3)', accent: 'flame' },
      { label: '<dl> Definition List', sublabel: 'Key-value term and description pairs', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '📜', title: 'The Restaurant Menu', desc: 'Dishes and categories structured in clean unordered bullet groups.' },
      { icon: '👨‍🍳', title: 'The Recipe Steps', desc: 'Sequential ordered steps (1. Chop, 2. Sauté, 3. Simmer).' },
      { icon: '📖', title: 'The Glossary (<dl>)', desc: 'Dictionary terms (<dt>) followed by their definitions (<dd>).' }
    ],
    teachingTakeaway: 'Always nest <ul> and <ol> inside a <nav> for site menus. Screen readers will announce "Navigation, 4 items", giving blind users immediate spatial orientation.'
  },

  'clean-structure-semantic-tags-vs-div-soup': {
    title: 'Clean Structure: Semantic Tags vs <div> Soup 🏛️',
    emoji: '🏛️',
    imageUrl: '/images/taggy-semantic-shelves.jpg',
    problemImageUrl: '/images/taggy-div-soup-chaos.jpg',
    solutionImageUrl: '/images/taggy-semantic-shelves.jpg',
    tagline: 'Why scattering generic <div> tags destroys accessibility and SEO, and how semantic HTML5 landmarks build the Accessibility Tree.',
    storyScenario: 'Taggy the Builder was once buried under a dizzying avalanche of unlabeled, identical cardboard boxes (div soup). Neither he nor his assistant could tell which box held the blueprints or the tools. By building labeled, illuminated storage shelves (<header>, <nav>, <main>, <article>, <aside>, <footer>), every tool is found in milliseconds.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ UNLABELED DIV SOUP: Zero Accessibility Semantics! -->
<div class="header">
  <div class="nav">
    <div class="nav-item" onclick="goHome()">Home</div>
  </div>
</div>
<div class="body">
  <div class="title">My Article</div>
  <!-- Screen reader announces: "Group, Group, Group..." Blind users cannot jump to content! -->
</div>`,
      description: 'To a browser and screen reader, a <div> is completely invisible and generic. Using <div> soup strips the Accessibility Tree, destroying screen reader rotor navigation and search engine crawling.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ CLEAN SEMANTIC LANDMARKS: The HTML5 Standard -->
<header>
  <nav aria-label="Main Navigation">
    <a href="/">Home</a>
  </nav>
</header>

<main>
  <article>
    <h1>Clean Architecture</h1>
    <p>Accessible by default with zero custom JavaScript hacks.</p>
  </article>
</main>

<footer>
  <p>&copy; 2026 HTMLverse Masterclass</p>
</footer>`,
      description: 'Semantic landmarks (<header>, <nav>, <main>, <article>, <footer>) automatically create landmark regions in the browser Accessibility Tree. Blind users can press "D" to jump straight into the <main> content.'
    },
    visualSteps: [
      { label: '<header> Landmark', sublabel: 'Banner with brand identity and nav', accent: 'orange' },
      { label: '<nav> Landmark', sublabel: 'Navigation links with aria-label', accent: 'amber' },
      { label: '<main> Landmark', sublabel: 'Primary unique content of the page', accent: 'flame' },
      { label: '<footer> Landmark', sublabel: 'Copyright, secondary links, and legal', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '📦', title: 'Unlabeled Cardboard Boxes', desc: '<div> soup is like a warehouse where every box has no label. Nobody knows what is inside.' },
      { icon: '🗄️', title: 'Illuminated Neon Shelves', desc: 'Semantic tags are clearly labeled sections where browsers, bots, and screen readers find exact content.' },
      { icon: '⌨️', title: 'Screen Reader Rotor (D key)', desc: 'Screen reader users press "D" to skip headers and jump straight into <main> in one keystroke.' }
    ],
    teachingTakeaway: 'Before you reach for a <div>, ask yourself: is this a <main>? An <article>? A <section>? An <aside>? Use <div> only as a last resort for purely visual styling wrappers.'
  },

  'native-dialog-and-backdrop': {
    title: 'The Top Layer Vault vs Heavy JavaScript Modal Hacks 🪟',
    emoji: '🪟',
    imageUrl: '/images/taggy-ch2-interactive-dialog.jpg',
    tagline: 'How native <dialog> with .showModal() eliminates z-index fighting, traps focus, and dims the screen with ::backdrop.',
    storyScenario: 'Building a custom modal with <div> tags is like building a bank vault out of cardboard. You have to manually write JavaScript to lock the background scroll, listen for the Escape key, prevent Tab key focus from escaping into the navbar, and fight z-index: 99999 wars. Native <dialog> is an authentic steel bank vault: the browser promotes it into the native Top Layer automatically.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ FRAGILE CUSTOM DIV MODAL (Requires 200 lines of JS!): -->
<div class="overlay" style="z-index: 9999;">
  <div class="modal">
    <!-- ⚠️ Tab key leaks focus outside into background buttons! -->
    <!-- ⚠️ Parent overflow: hidden clips the modal! -->
    <!-- ⚠️ Escape key handler must be manually bound and cleaned up! -->
  </div>
</div>`,
      description: 'Custom <div> modals suffer from focus leaks (keyboard users can tab into hidden background inputs), z-index stacking wars, and parent overflow: hidden clipping bugs.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ NATIVE HTML5 <dialog> WITH .showModal(): -->
<dialog id="vault-modal">
  <form method="dialog">
    <h3>Secure Vault Confirmation</h3>
    <button value="cancel">Cancel</button>
    <button value="confirm">Confirm</button>
  </form>
</dialog>

<script>
// Native Top Layer, Focus Trap & Escape key handling in 1 line!
document.getElementById('vault-modal').showModal();
</script>

<style>
dialog::backdrop { background: rgba(0,0,0,0.7); backdrop-filter: blur(8px); }
</style>`,
      description: 'dialog.showModal() places the element into the browser Top Layer above all z-index stacking contexts, traps keyboard focus, listens for the Esc key, and styles overlays cleanly with ::backdrop.'
    },
    visualSteps: [
      { label: 'dialog.showModal()', sublabel: 'Promotes element to browser Top Layer', accent: 'orange' },
      { label: 'Inert Backdrop', sublabel: 'Dims background with ::backdrop and locks scroll', accent: 'amber' },
      { label: 'Native Focus Trap', sublabel: 'Tab key is locked within dialog boundary', accent: 'flame' },
      { label: 'Light Dismiss', sublabel: 'Escape key or <form method="dialog"> closes cleanly', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '💳', title: 'Payment Confirmation', desc: 'Secure checkout modal that locks background interactions.' },
      { icon: '⚠️', title: 'Destructive Action Alert', desc: 'Confirm deletion dialog with automatic Escape key dismissal.' },
      { icon: '🔐', title: 'Two-Factor Auth Modal', desc: 'Native focus trap prevents password autofill leaks.' },
      { icon: '📝', title: 'Quick Feedback Survey', desc: 'Styled with CSS ::backdrop blur for stunning visual polish.' }
    ],
    teachingTakeaway: 'Always use <dialog>.showModal() for modal popups. It solves z-index, accessibility, focus trapping, and backdrop rendering natively in the browser.'
  },

  'the-popover-api': {
    title: 'The Zero-JS Popover Magic Cape 🎯',
    emoji: '🎯',
    imageUrl: '/images/taggy-ch2-popover-api.jpg',
    tagline: 'Native tooltips, dropdown menus, and action sheets with popover="auto" and zero JavaScript.',
    storyScenario: 'For decades, building a simple dropdown menu required attaching click listeners, writing document.addEventListener("click") to detect clicking outside (light dismiss), and recalculating z-index. The HTML Popover API gives any element a native Top Layer cape: add popover="auto" and popovertarget, and the browser handles display, stacking, and light dismissal automatically.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ MANUAL JAVASCRIPT DROPDOWN: -->
<button onclick="toggleMenu()">Profile</button>
<div id="menu" style="display: none;">...</div>

<script>
// ⚠️ Fragile document click listener to close when clicking outside:
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) menu.style.display = 'none';
});
// ⚠️ Doesn't handle Escape key or Top Layer stacking!
</script>`,
      description: 'Handwritten dropdowns require tedious outside-click listeners that frequently leak memory, break inside iframes, and get clipped by parent overflow: hidden containers.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ ZERO-JAVASCRIPT HTML POPOVER API: -->
<!-- 1. Trigger Button -->
<button popovertarget="user-dropdown">Profile ▾</button>

<!-- 2. Declarative Popover -->
<div id="user-dropdown" popover="auto" class="card">
  <a href="/settings">Settings</a>
  <a href="/logout">Logout</a>
</div>
<!-- Built-in Top Layer + Automatic Light Dismiss (click outside or Esc)! -->`,
      description: 'The Popover API promotes elements to the Top Layer with native light dismiss: clicking outside the popover or pressing Escape automatically closes it with zero lines of JavaScript.'
    },
    visualSteps: [
      { label: 'popover="auto"', sublabel: 'Element defaults to hidden Top Layer', accent: 'orange' },
      { label: 'popovertarget', sublabel: 'Button declares relationship without JS', accent: 'amber' },
      { label: 'Click Trigger', sublabel: 'Element appears in Top Layer above all z-index', accent: 'flame' },
      { label: 'Light Dismiss', sublabel: 'Click outside or press Esc to close automatically', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '👤', title: 'User Account Menu', desc: 'Dropdown avatar menu that auto-closes when clicking elsewhere.' },
      { icon: '💡', title: 'Contextual Tooltip', desc: 'Informational popups next to form labels.' },
      { icon: '🔔', title: 'Notification Bell', desc: 'Activity feed panel appearing over top header.' },
      { icon: '🎨', title: 'Theme Palette Picker', desc: 'Color selection popup with native top-layer elevation.' }
    ],
    teachingTakeaway: 'Use the Popover API for dropdowns, tooltips, and action menus. It eliminates external JavaScript dependencies and guarantees perfect Top Layer stacking.'
  },

  'details-summary-exclusive-accordions': {
    title: 'The Interlocking Accordion Filing Latch 📂',
    emoji: '📂',
    imageUrl: '/images/taggy-ch2-details-accordion.jpg',
    tagline: 'Zero-JS accessible disclosures and exclusive accordions with the modern name="" attribute.',
    storyScenario: 'Taggy the Builder designed a workshop blueprint rack with interlocking latches. When you open one blueprint drawer (<details name="blueprints">), the mechanical latch automatically and silently closes the other drawers so Taggy never trips over open drawers on the workshop floor.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ 100 LINES OF CUSTOM ACCORDION JAVASCRIPT: -->
<div class="accordion-item" onclick="toggleItem(this)">
  <div class="accordion-header">What is HTML5?</div>
  <div class="accordion-body" style="display: none;">A web standard.</div>
</div>
<!-- Manual aria-expanded sync, Enter/Space key listeners, and height animation bugs! -->`,
      description: 'Custom accordions require endless boilerplate to manage aria-expanded, bind Enter and Space key listeners, and coordinate mutual exclusivity.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ 100% NATIVE HTML EXCLUSIVE ACCORDION: -->
<details name="faq" open>
  <summary>What is HTML5?</summary>
  <p>The Living Standard of the World Wide Web.</p>
</details>

<details name="faq">
  <summary>Do I need JavaScript?</summary>
  <p>Zero! The name attribute groups details natively.</p>
</details>`,
      description: 'The native name attribute on <details> guarantees that opening one accordion item automatically closes all other items in that group, with complete keyboard accessibility.'
    },
    visualSteps: [
      { label: '<details name="group">', sublabel: 'Natively registers in exclusive group', accent: 'orange' },
      { label: '<summary> Click / Key', sublabel: 'Enter or Space toggles open state', accent: 'amber' },
      { label: 'Auto-Collapse Siblings', sublabel: 'Browser closes other details in group', accent: 'flame' },
      { label: 'Zero JS Required', sublabel: 'Native ARIA expanded announcements', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '❓', title: 'Help Center FAQs', desc: 'Single-open question disclosures.' },
      { icon: '⚙️', title: 'Advanced Settings', desc: 'Expandable developer options.' },
      { icon: '📜', title: 'Terms & Conditions', desc: 'Collapsible legal sections.' }
    ],
    teachingTakeaway: 'Always use <details name="..."> for FAQs and disclosures. It gives you free keyboard navigation, screen reader state announcements, and mutual exclusivity.'
  },

  'data-displays-meter-progress-tables': {
    title: 'The Fuel Tank Gauge vs The Long Road Trip 📊',
    emoji: '📊',
    imageUrl: '/images/taggy-ch2-meter-progress.jpg',
    tagline: 'Distinguishing scalar measurements (<meter>) from task progression (<progress>) and crafting accessible data grids.',
    storyScenario: 'On Taggy\'s electric construction truck, the dashboard has two distinct displays: a battery level gauge (<meter>) that measures current battery charge within a known 0-100% capacity with yellow/red reserve warnings, and a GPS route progress bar (<progress>) that tracks how far along the 50-mile journey the truck has traveled.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ CONFUSING GAUGES WITH PROGRESS BARS: -->
<div class="progress-bar" style="width: 75%;">75% Battery</div>
<!-- Screen readers have no idea if this is an active upload or a static capacity! -->`,
      description: 'Using generic styled <div> bars strips screen readers of scalar boundaries (min, max, optimum, low, high) and confuses active processes with static metrics.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ SEMANTIC DATA MEASUREMENTS: -->
<!-- 1. Scalar Gauge with Thresholds -->
<meter value="85" min="0" max="100" low="20" high="80" optimum="90">
  85% Battery
</meter>

<!-- 2. Active Task Progress -->
<progress value="45" max="100">45% Downloaded</progress>`,
      description: '<meter> informs screen readers of scalar measurements with thresholds. <progress> informs assistive tech of actively completing tasks.'
    },
    visualSteps: [
      { label: '<meter> Scalar', sublabel: 'Defines min, max, low, high, optimum', accent: 'orange' },
      { label: '<progress> Task', sublabel: 'Represents actively completing process', accent: 'amber' },
      { label: 'Browser Styling', sublabel: 'Native color changes on threshold breaches', accent: 'flame' },
      { label: 'Accessible AccName', sublabel: 'Screen readers speak exact fraction/percent', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🔋', title: 'Battery Indicator', desc: '<meter> with low="20" warning threshold.' },
      { icon: '💾', title: 'Disk Space Usage', desc: '<meter> showing used gigabytes.' },
      { icon: '📥', title: 'File Upload Status', desc: '<progress> advancing from 0 to 100%.' }
    ],
    teachingTakeaway: 'Use <meter> when measuring static values within a known boundary (disk, fuel, score). Use <progress> exclusively for active tasks moving towards completion.'
  },

  'canvas-element-vs-inline-svg': {
    title: 'The Chalkboard Artist vs Laser-Cut Acrylic Shapes 🎨',
    emoji: '🎨',
    imageUrl: '/images/taggy-ch2-canvas-vs-svg.jpg',
    tagline: 'Immediate-mode raster pixels with <canvas> vs retained-mode vector DOM nodes with inline <svg>.',
    storyScenario: 'Taggy visits an art workshop. On the chalkboard (<canvas>), an artist paints 10,000 dust particles at 60 FPS: once drawn, the chalkboard forgets what was drawn and holds only raw chalk dust pixels. Beside it, another craftsman laser-cuts acrylic geometric shapes (<svg>): every circle and polygon is a distinct physical object you can inspect, click, hover, and style.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ USING THE WRONG GRAPHICS ENGINE: -->
<!-- Using 10,000 SVG DOM elements causes browser lag & 5 FPS drops! -->
<!-- Using Canvas for UI icons makes them blurry on 4K retina displays! -->`,
      description: 'Choosing Canvas for simple UI icons ruins accessibility and crisp scaling. Choosing SVG for millions of particle physics simulations destroys DOM rendering performance.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ CRISP INLINE SVG FOR UI & BRANDING: -->
<svg viewBox="0 0 100 100" role="img" aria-labelledby="taggy-shield">
  <title id="taggy-shield">Architecture Security Shield</title>
  <path d="M50 10 L90 30 V60 C90 80 50 95 50 95 C50 95 10 80 10 60 V30 Z" fill="#ea580c" />
</svg>

<!-- ✅ IMMEDIATE-MODE CANVAS FOR 100,000 PARTICLES: -->
<canvas id="physics-sim" width="800" height="600">
  Particle simulation fallback text.
</canvas>`,
      description: 'Inline SVG creates interactive, responsive vector DOM nodes that never blur. <canvas> provides a raw hardware-accelerated 2D/WebGL raster canvas.'
    },
    visualSteps: [
      { label: 'Inline SVG Vector', sublabel: 'Resolution-independent DOM elements', accent: 'orange' },
      { label: 'Immediate Canvas', sublabel: 'Pixel array updated directly via JS/WebGL', accent: 'amber' },
      { label: 'CSS Transitions', sublabel: 'SVG shapes can be animated via CSS', accent: 'flame' },
      { label: 'Engine Selection', sublabel: 'SVG for <1,000 nodes; Canvas for 100,000+', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '📐', title: 'Brand Logos & Icons', desc: 'Inline SVG for pin-sharp retina rendering.' },
      { icon: '🎮', title: '2D/3D Web Games', desc: 'Hardware-accelerated <canvas> rendering.' },
      { icon: '📈', title: 'Interactive Charts', desc: 'SVG for tooltip hover on data points.' }
    ],
    teachingTakeaway: 'Rule of thumb: If you need to click individual shapes or scale UI icons crisply, choose SVG. If you are rendering thousands of physics particles or games at 60 FPS, choose <canvas>.'
  },

  'responsive-images-picture-art-direction': {
    title: 'The Art Director vs The Squished Mobile Poster 🖼️',
    emoji: '🖼️',
    imageUrl: '/images/taggy-ch4-responsive-media.jpg',
    tagline: 'How <picture> with media queries serves bespoke image crops on mobile and widescreen landscapes on desktop.',
    storyScenario: 'A film studio advertising an epic sci-fi movie. On a desktop monitor (widescreen), the poster displays a breathtaking panoramic galaxy with small astronauts standing on an asteroid. If you scale that exact image down to an iPhone screen, the astronauts become microscopic 2-pixel blurs! Art direction with <picture> delivers a tight, dramatic portrait crop on mobile and the panoramic landscape on desktop.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ ONE IMAGE FOR ALL DEVICES: -->
<img src="wide-landscape.jpg" alt="Space Movie Poster" style="width: 100%;" />
<!-- On mobile phone: The actor's face shrinks to 5 millimeters! -->
<!-- User cannot see the facial expression or detail! -->`,
      description: 'Simply shrinking an image with CSS width: 100% preserves the aspect ratio but destroys readability on small screens when details matter.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ ART DIRECTION WITH <picture>: -->
<picture>
  <!-- Mobile Screen: Tight Square/Portrait Crop of Actor's Face -->
  <source media="(max-width: 640px)" srcset="poster-portrait-crop.webp" />

  <!-- Desktop Screen: Wide Panoramic Galaxy -->
  <source media="(min-width: 641px)" srcset="poster-landscape.webp" />

  <!-- Fallback -->
  <img src="poster-fallback.jpg" alt="Space Movie Poster" width="1200" height="600" />
</picture>`,
      description: '<picture> evaluates <source media="..."> queries from top to bottom. The browser downloads ONLY the single matching image, saving mobile bandwidth while optimizing visual composition.'
    },
    visualSteps: [
      { label: 'Viewport Media Query', sublabel: 'Browser checks media="(max-width: 640px)"', accent: 'orange' },
      { label: 'Select Best Source', sublabel: 'Picks portrait crop for mobile, landscape for desktop', accent: 'amber' },
      { label: 'Single Network Request', sublabel: 'Only the selected image file is downloaded', accent: 'flame' },
      { label: 'Perfect Composition', sublabel: 'Flawless art direction across all viewports', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🎬', title: 'Movie Streaming Hero', desc: 'Vertical key art on mobile app, horizontal banner on smart TV.' },
      { icon: '🌙', title: 'Dark Mode Switching', desc: 'media="(prefers-color-scheme: dark)" swaps dark/light diagrams.' },
      { icon: '🛍️', title: 'E-Commerce Product', desc: 'Close-up fabric zoom on mobile, full model shot on desktop.' },
      { icon: '📰', title: 'News Journalism', desc: 'Cropping crowd shots to focal subject on mobile readers.' }
    ],
    teachingTakeaway: 'Use <picture> when you need Art Direction (different crops or formats). If you only need resolution density switching (1x/2x Retina), use standard <img> with srcset and sizes.'
  },

  'accessibility-tree-and-first-rule-of-aria': {
    title: 'The Braille Door Sign vs The Shouting Intern ♿',
    emoji: '♿',
    tagline: 'Why "No ARIA is better than bad ARIA", and how browsers compute the Accessibility Tree from native HTML.',
    storyScenario: 'An architect designing an airport bathroom. They can install an official tactile Braille sign (<button>). Or they can tape a blank piece of paper on the wall and hire an intern with a megaphone to shout every time someone walks past (adding role="button" to a <div>). Native HTML elements have built-in keyboard navigation, spacebar clicks, and screen reader roles. Fake ARIA divs fail constantly.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ FAKE BUTTON ANTI-PATTERN (Violates First Rule of ARIA!): -->
<div role="button" onclick="buyNow()" class="my-btn">Buy Now</div>
<!-- ⚠️ Blind user presses Tab: Focus skips right past this div! -->
<!-- ⚠️ Blind user presses Spacebar/Enter: Nothing happens! -->
<!-- ⚠️ Disabled state, aria-pressed, and focus ring are missing! -->`,
      description: 'Adding role="button" to a <div> merely tells the screen reader "this is a button", but provides ZERO keyboard events (Enter/Space), zero Tab focus, and zero native button mechanics.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ SENIOR BEST PRACTICE: Native HTML5 <button> -->
<button type="button" onclick="buyNow()" class="my-btn">
  Buy Now
</button>
<!-- Built-in Tab focus, Enter key, Spacebar click, disabled state, and a11y role! -->`,
      description: 'The First Rule of ARIA: If you can use a native HTML element with the semantics and behavior you require, do so instead of re-purposing an element and adding ARIA.'
    },
    visualSteps: [
      { label: 'Write Native HTML', sublabel: '<button>, <dialog>, <nav>, <details>', accent: 'orange' },
      { label: 'Browser a11y Engine', sublabel: 'Computes role, state, and accessible name', accent: 'amber' },
      { label: 'Built-in Keyboard UX', sublabel: 'Tab focus and Space/Enter clicks work natively', accent: 'flame' },
      { label: 'Zero Boilerplate', sublabel: 'Flawless WCAG 2.2 accessibility out of the box', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🛒', title: 'Checkout Button', desc: 'Native <button> supports Enter and Space keys out-of-the-box.' },
      { icon: '📂', title: 'FAQ Disclosure', desc: 'Native <details> announces expanded/collapsed state without ARIA.' },
      { icon: '🪟', title: 'Modal Window', desc: 'Native <dialog> traps keyboard focus without custom JavaScript.' },
      { icon: '📝', title: 'Form Input', desc: 'Native <input required> informs screen readers of mandatory fields.' }
    ],
    teachingTakeaway: 'The First Rule of ARIA: Always prefer native HTML5 elements over custom ARIA roles. Native tags have 30 years of browser accessibility baked in.'
  },

  'shadow-dom-and-custom-elements': {
    title: 'The Soundproof Black-Box Microchip ⚛️',
    emoji: '⚛️',
    tagline: 'Encapsulated Web Components with Shadow DOM, scoped CSS styling, and customElements.define().',
    storyScenario: 'Building a complex electronic motherboard. If you solder thousands of raw exposed wires across the board, any accidental static shock causes global circuit failure (global CSS class collisions and ID conflicts). Web Components with Shadow DOM are sealed, soundproof microchips: internal electricity cannot leak out, and external static cannot corrupt the component.',
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ GLOBAL CSS BLEED & NAMING COLLISIONS: -->
<style>
/* Page-level CSS accidentally overrides widget internals! */
button { background: red !important; border-radius: 0; }
</style>

<div class="user-widget">
  <!-- Widget's internal button is now ruined by page styles! -->
  <button>Widget Action</button>
</div>`,
      description: 'Global CSS cascades into nested widgets, breaking their internal layout. Naming collisions (like .card, .btn) force developers into complex BEM naming or CSS Modules.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ NATIVE WEB COMPONENT WITH SHADOW DOM: -->
<script>
class UserCard extends HTMLElement {
  connectedCallback() {
    const shadow = this.attachShadow({ mode: 'open' });
    shadow.innerHTML = \`
      <style>
        :host { display: block; }
        /* These styles are 100% soundproof! Cannot leak in or out! */
        button { background: #ea580c; color: #fff; border-radius: 8px; }
      </style>
      <button><slot>Default Action</slot></button>
    \`;
  }
}
customElements.define('user-card', UserCard);
</script>

<user-card>Click Me</user-card>`,
      description: 'Shadow DOM creates an encapsulated DOM sub-tree. Styles inside the shadow root do not affect the outer document, and page styles cannot accidentally break the component.'
    },
    visualSteps: [
      { label: 'customElements.define', sublabel: 'Registers custom tag with a hyphen (<app-badge>)', accent: 'orange' },
      { label: 'attachShadow()', sublabel: 'Creates encapsulated DOM boundary', accent: 'amber' },
      { label: 'Scoped :host CSS', sublabel: 'Styles apply only within shadow boundary', accent: 'flame' },
      { label: '<slot> Projection', sublabel: 'Projects outer light DOM into component template', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🎥', title: 'Native <video> Player', desc: 'The play/pause buttons on <video> are built with native Shadow DOM!' },
      { icon: '🧩', title: 'Design System Widgets', desc: 'Sharing buttons and cards across React, Vue, and Angular without CSS conflicts.' },
      { icon: '📦', title: 'Third-Party Embeds', desc: 'Chat widgets that look identical on any customer website.' },
      { icon: '🎛️', title: 'Slider Controls', desc: 'Encapsulated multi-range slider components.' }
    ],
    teachingTakeaway: 'Web Components are the native component standard of the web platform. Use Shadow DOM whenever you need absolute style encapsulation across diverse applications.'
  }
};

export function getChapterImageForTopic(topicId: string): string {
  // Chapter 1: Foundations & Skeletor/Taggy
  if (topicId === 'why-html-meet-skeletor-web-builder') return '/images/taggy-blueprint-intro.jpg';
  if (topicId === 'anatomy-of-html-page-and-basic-tags') return '/images/taggy-anatomy-visiting-card.jpg';
  if (topicId === 'links-images-and-paths-connecting-the-web') return '/images/taggy-hyperlink-anchor.jpg';
  if (topicId === 'lists-and-navigation-menus') return '/images/taggy-lists-restaurant-menu.jpg';
  if (topicId === 'clean-structure-semantic-tags-vs-div-soup') return '/images/taggy-semantic-shelves.jpg';

  // Chapter 2: Interactive Primitives (<dialog>, popover, details)
  if (topicId === 'native-dialog-and-backdrop') return '/images/taggy-ch2-interactive-dialog.jpg';
  if (topicId === 'the-popover-api') return '/images/taggy-ch2-popover-api.jpg';
  if (topicId === 'details-summary-exclusive-accordions') return '/images/taggy-ch2-details-accordion.jpg';
  if (topicId === 'data-displays-meter-progress-tables') return '/images/taggy-ch2-meter-progress.jpg';
  if (topicId === 'canvas-element-vs-inline-svg') return '/images/taggy-ch2-canvas-vs-svg.jpg';
  if (
    topicId.includes('dialog') || 
    topicId.includes('popover') || 
    topicId.includes('details') || 
    topicId.includes('meter') || 
    topicId.includes('canvas') ||
    topicId.includes('interactive')
  ) {
    return '/images/taggy-ch2-interactive-dialog.jpg';
  }

  // Chapter 3: Forms & Constraint Validation
  if (
    topicId.includes('form') || 
    topicId.includes('validation') || 
    topicId.includes('autocomplete') || 
    topicId.includes('input') ||
    topicId.includes('datalist')
  ) {
    return '/images/taggy-ch3-forms-validation.jpg';
  }

  // Chapter 4: Responsive Media & Performance
  if (
    topicId.includes('picture') || 
    topicId.includes('image') || 
    topicId.includes('video') || 
    topicId.includes('media') || 
    topicId.includes('resource') || 
    topicId.includes('font')
  ) {
    return '/images/taggy-ch4-responsive-media.jpg';
  }

  // Chapter 5: Accessibility, ARIA & Keyboard Focus
  if (
    topicId.includes('aria') || 
    topicId.includes('keyboard') || 
    topicId.includes('accessible') || 
    topicId.includes('contrast') || 
    topicId.includes('focus') ||
    topicId.includes('inert')
  ) {
    return '/images/taggy-ch5-accessibility-tree.jpg';
  }

  // Chapter 6: Metadata, SEO & Speculation Rules
  if (
    topicId.includes('meta') || 
    topicId.includes('graph') || 
    topicId.includes('json') || 
    topicId.includes('favicon') || 
    topicId.includes('canonical') || 
    topicId.includes('seo') ||
    topicId.includes('speculation')
  ) {
    return '/images/taggy-ch6-seo-speculation-rules.jpg';
  }

  // Chapter 7: Web Components & Platform Security
  if (
    topicId.includes('component') || 
    topicId.includes('shadow') || 
    topicId.includes('sanitize') || 
    topicId.includes('iframe') || 
    topicId.includes('pwa') ||
    topicId.includes('security')
  ) {
    return '/images/taggy-ch7-web-components-security.jpg';
  }

  return '/images/taggy-blueprint-intro.jpg';
}

export function getStoryForTopic(topicId: string, topicTitle: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    const existing = visualStories[topicId];
    if (!existing.imageUrl) {
      existing.imageUrl = getChapterImageForTopic(topicId);
    }
    return existing;
  }

  const defaultImg = getChapterImageForTopic(topicId);

  return {
    title: `${topicTitle} In Plain English 💡`,
    emoji: '🚀',
    imageUrl: defaultImg,
    tagline: `Mastering ${topicTitle} with visual intuition and web platform clarity.`,
    storyScenario: analogy || `Imagine building an enterprise web application where ${topicTitle} guarantees clean architecture, high accessibility, and peak runtime performance.`,
    theProblemWithoutIt: {
      codeSnippet: `<!-- ❌ THE FRAGILE APPROACH WITHOUT IT: -->
<!-- Writing non-semantic markup or missing crucial attributes -->
<!-- that degrade accessibility, SEO, and browser rendering efficiency. -->`,
      description: 'Without this architectural pattern, your application suffers from accessibility barriers, poor search engine ranking, and fragile cross-device behavior.'
    },
    theSolution: {
      codeSnippet: `<!-- ✅ THE MODERN WEB PLATFORM STANDARD: -->
<!-- Clean, semantic, accessible implementation -->
<!-- following official HTML Living Standard and W3C guidelines. -->`,
      description: 'The modern HTML Living Standard provides dedicated semantic elements and native browser APIs that handle accessibility, responsive layout, and security under the hood.'
    },
    visualSteps: [
      { label: '1. Declare Intent', sublabel: 'Semantic HTML markup', accent: 'orange' },
      { label: '2. Browser Engine', sublabel: 'Computes DOM & Accessibility Tree', accent: 'amber' },
      { label: '3. Machine Clarity', sublabel: 'Screen readers & SEO bots index cleanly', accent: 'flame' },
      { label: '4. Enterprise Ship', sublabel: 'Universal compatibility & high speed', accent: 'green' }
    ],
    realLifeExamples: [
      { icon: '🌐', title: 'Universal Web', desc: 'Works cleanly across all browsers, screen readers, and operating systems.' },
      { icon: '📱', title: 'Mobile Optimization', desc: 'Responsive touch targets and optimized virtual keyboards.' },
      { icon: '⚡', title: 'High Performance', desc: 'Zero JavaScript overhead for native browser-accelerated primitives.' },
      { icon: '🛡️', title: 'Defensive Security', desc: 'Mitigates XSS, reverse tabnabbing, and iframe leaks.' }
    ],
    teachingTakeaway: 'Always harness the native power of the HTML Living Standard. The best code is often the code you do not have to write in JavaScript.'
  };
}
