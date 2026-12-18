import { Chapter } from '../types';

export const chapters: Chapter[] = [
  {
    id: 'ch-semantic-architecture',
    number: 1,
    title: 'Web Foundations & HTML Basics: Meet Skeletor the Builder',
    subtitle: 'From Raw Text to Interactive Portfolios, Menus & Semantic Structure',
    description: 'Start your web development journey with zero jargon. Learn why HTML exists with Skeletor the Web Builder (Bricks, Paint, Electricity), construct your first personal digital visiting card, link pages and images into a portfolio, craft restaurant menus and navigation bars, and finally master clean semantic structure.',
    level: 'Beginner',
    iconName: 'Layers',
    color: '#E34F26',
    gradient: 'from-orange-500/20 via-amber-500/10 to-transparent',
    imageUrl: '/images/taggy-blueprint-intro.jpg',
    topics: [
      {
        id: 'why-html-meet-skeletor-web-builder',
        title: 'Why HTML? Meet "Taggy" the Web Builder',
        subtitle: 'Bricks & Structure (HTML) vs Paint (CSS) vs Electricity (JavaScript)',
        chapterId: 'ch-semantic-architecture',
        imageUrl: '/images/taggy-blueprint-intro.jpg',
        level: 'Beginner',
        estimatedMinutes: 7,
        summary: 'Meet Skeletor the Web Builder! Discover why HTML exists as the foundational skeleton of cyberspace. Understand the classic 3-pillar mental model: HTML provides the bricks and rooms, CSS applies the paint and styling, and JavaScript wires the live electricity and behavior. See how a simple raw text file becomes a live rendered webpage in 30 seconds.',
        realWorldScenarioTitle: 'The 3-Craft House Construction & The "Disable CSS" Experiment',
        realWorldScenarioDescription: 'Imagine hiring Skeletor to build a modern house. To complete the house, you need three distinct trades: 1) The Mason (HTML) lays the concrete foundation, brick walls, and room openings. 2) The Painter & Decorator (CSS) paints walls, hangs curtains, and adjusts lighting. 3) The Electrician (JavaScript) wires the live electricity, chimes the smart doorbell, and automates garage doors. If a storm cuts power and paint peels, the house still stands strong because of HTML.',
        mentalModelAnalogy: 'HTML is the physical skeleton; CSS is the clothing and makeup; JavaScript is the muscles and nervous system. If you strip away CSS and JS, the pure HTML skeleton remains 100% functional and readable.',
        underTheHoodNotes: [
          'Every webpage in the world begins as a plain .html text file transmitted across the internet.',
          'The browser HTML parser reads tags from top to bottom and constructs the Document Object Model (DOM).',
          'Even if CSS and JavaScript fail to load or are blocked by slow cellular networks, a valid HTML document remains 100% readable and accessible.',
          'HTML tags tell the browser what content IS (its meaning and role), not what it looks like.'
        ],
        keyTakeaways: [
          'HTML represents structure and content; CSS represents presentation; JavaScript represents behavior.',
          'HTML elements are formed with opening tags <p>, inner content, and closing tags </p>.',
          'Always separate content (HTML) from visual styling (CSS).',
          'A plain text file saved with a .html extension can be opened in any browser immediately.'
        ],
        codeSample: {
          title: 'Your First 30-Second Webpage',
          description: 'Comparing raw unformatted text with tagged HTML markup.',
          language: 'html',
          code: `<!-- 🧱 RAW TEXT vs TAGGED HTML: -->

<!-- ❌ Without HTML Tags (Raw Text File): -->
<!-- All text mushes together into one continuous line with no hierarchy! -->

<!-- ✅ With HTML Tags (Skeletor's Bricks): -->
<h1>Skeletor's Web Estate</h1>
<p>Welcome to the world of web building!</p>

<h2>What I am Building:</h2>
<ul>
  <li>Solid Brick Walls (HTML Structure)</li>
  <li>Vibrant Wall Paint (CSS Styles)</li>
  <li>Working Light Switches (JavaScript Logic)</li>
</ul>

<button>Ring the Smart Doorbell 🔔</button>`
        },
        quiz: [
          {
            id: 'skel-q1',
            question: 'In the classic 3-pillar analogy of web development, what role does HTML perform?',
            options: [
              'It provides the paint, fonts, and colorful visual decorations',
              'It acts as the bricks, concrete foundation, and room layout (structure and content)',
              'It handles database encryption on the server',
              'It connects the house to satellite Wi-Fi'
            ],
            correctIndex: 1,
            explanation: 'HTML provides the structural skeleton and meaningful content of the webpage (headings, paragraphs, lists, buttons). CSS provides the visual styling, and JavaScript provides the interactive behavior.'
          }
        ],
        badgeReward: '🧱 Master Mason'
      },
      {
        id: 'anatomy-of-html-page-and-basic-tags',
        title: 'Anatomy of an HTML Page & Basic Tags',
        subtitle: '<!DOCTYPE html>, <html>, <head>, <body>, <h1>–<h6> & <p>',
        chapterId: 'ch-semantic-architecture',
        imageUrl: '/images/taggy-anatomy-visiting-card.jpg',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'Every HTML file shares the exact same core anatomy. Master the essential skeleton: <!DOCTYPE html>, <html>, <head>, and <body>. Then build a hands-on Personal Bio / Digital Visiting Card using heading ranks (<h1> through <h6>), paragraphs (<p>), and text emphasis tags (<strong>, <em>, <mark>).',
        realWorldScenarioTitle: 'Building a Personal Bio / Digital Visiting Card',
        realWorldScenarioDescription: 'Creating your very first live web presence: a digital business card that displays your name as the primary title (<h1>), your profession and city (<p>), key skills with bold emphasis (<strong>), and personal philosophy in italics (<em>).',
        mentalModelAnalogy: 'An HTML document is a postal letter: <!DOCTYPE html> tells the post office it is modern express mail, <head> is the metadata written on the envelope (recipient, title, character encoding), and <body> is the actual letter inside that people read.',
        underTheHoodNotes: [
          '<!DOCTYPE html> is not an HTML tag; it is an instruction to the browser engine to render in Modern Standards Mode rather than legacy Quirks Mode.',
          '<head> contains invisible metadata for search engines and browsers; only content inside <body> is rendered visually on screen.',
          'Never skip heading levels (e.g. jumping from <h1> directly to <h4>); screen reader users navigate by heading ranks.',
          '<strong> conveys strong importance (announced with vocal inflection by screen readers), whereas <b> is purely visual bolding.'
        ],
        keyTakeaways: [
          'Always start every document with <!DOCTYPE html> on the first line.',
          'Place page title and character encoding inside <head>, visible content inside <body>.',
          'Use exactly one <h1> per page for the primary document subject.',
          'Use <strong> for semantic importance and <em> for verbal stress emphasis.'
        ],
        codeSample: {
          title: 'Personal Digital Visiting Card',
          description: 'A complete, valid HTML5 document structure with basic content tags.',
          language: 'html',
          code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Alex Rivera - Digital Visiting Card</title>
</head>
<body>
  <!-- Primary Document Heading (One per page) -->
  <h1>Alex Rivera</h1>
  <p><strong>Senior Web Architect</strong> based in <em>San Francisco, CA</em>.</p>

  <!-- Secondary Section Heading -->
  <h2>About Me</h2>
  <p>
    I build <mark>fast, accessible, and resilient</mark> web applications. 
    Passionate about clean HTML, Web Standards, and performance engineering.
  </p>

  <h2>Core Competencies</h2>
  <p>Semantic HTML5 &bull; CSS Architecture &bull; JavaScript &bull; Web Accessibility (WCAG)</p>

  <footer>
    <p><small>&copy; 2026 Alex Rivera. All rights reserved.</small></p>
  </footer>
</body>
</html>`
        },
        quiz: [
          {
            id: 'ana-q1',
            question: 'Why is `<!DOCTYPE html>` required on line 1 of every HTML document?',
            options: [
              'To connect the page to the Google search engine',
              'To instruct the browser to render the page in modern Standards Mode instead of buggy legacy Quirks Mode',
              'To load the JavaScript compiler',
              'To encrypt the document password'
            ],
            correctIndex: 1,
            explanation: '<!DOCTYPE html> prevents the browser engine from switching into legacy "Quirks Mode" (a 1990s compatibility mode) and ensures modern CSS and HTML standards work properly.'
          }
        ],
        badgeReward: '📇 Bio Architect'
      },
      {
        id: 'links-images-and-paths-connecting-the-web',
        title: 'Links, Images & Paths: Connecting the Web',
        subtitle: '<a>, <img> with alt, Relative vs Absolute Paths & #Section Jumps',
        chapterId: 'ch-semantic-architecture',
        imageUrl: '/images/taggy-hyperlink-anchor.jpg',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'Transform your digital visiting card into a multi-section Mini Portfolio! Learn how hyperlinks (<a>) knit billions of computers into the World Wide Web, embed images (<img>) with accessible alt descriptions, master relative (./images/photo.jpg) vs absolute (https://...) paths, and jump smoothly to page sections with hash anchors (#contact).',
        realWorldScenarioTitle: 'Upgrading the Bio Card into a Connected Mini Portfolio',
        realWorldScenarioDescription: 'Adding a professional headshot image (<img>), clickable links to your GitHub and LinkedIn profiles (<a> with target="_blank" and rel="noopener noreferrer"), and an in-page navigation jump directly to the "#contact" form.',
        mentalModelAnalogy: 'Hyperlinks (<a>) are wormholes connecting different rooms or different universes. The href is the destination address. The <img> tag is a picture frame hung on the wall, and the alt attribute is the braille label explaining what is in the frame when someone cannot see it.',
        underTheHoodNotes: [
          '<img> is a void (self-closing) element; it has no closing tag in HTML5.',
          'The alt attribute is mandatory: screen readers read it aloud, and browsers display it if the image fails to load.',
          'Relative paths (./avatar.jpg or ../images/photo.png) find files relative to the current folder.',
          'target="_blank" must always be paired with rel="noopener noreferrer" to prevent Reverse Tabnabbing security vulnerabilities.',
          'In-page anchor links (<a href="#contact">) scroll to any element with id="contact" without reloading.'
        ],
        keyTakeaways: [
          'Always provide meaningful alt text on images; use alt="" only for purely decorative dividers.',
          'Always include rel="noopener noreferrer" whenever opening external links with target="_blank".',
          'Use id="section-id" on headings and href="#section-id" on links to enable smooth in-page jumps.',
          'Specify width and height attributes on <img> to prevent Cumulative Layout Shift (CLS).'
        ],
        codeSample: {
          title: 'Connected Mini Portfolio with Links & Images',
          description: 'A portfolio with profile photo, external social links, and smooth section jumps.',
          language: 'html',
          code: `<!-- 1. Quick Navigation Bar with In-Page Section Jumps -->
<nav>
  <a href="#about">About</a> &bull;
  <a href="#projects">Projects</a> &bull;
  <a href="#contact">Contact Me</a>
</nav>

<!-- 2. Profile Photo with Accessible Alt Description -->
<section id="about">
  <img 
    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200" 
    alt="Headshot of Alex Rivera smiling in a navy blazer" 
    width="120" 
    height="120"
  />
  <h2>About Alex</h2>
  <p>Frontend engineer crafting accessible web experiences.</p>
</section>

<!-- 3. External Social Links with Security Best Practices -->
<section id="contact">
  <h2>Get In Touch</h2>
  <p>
    Connect with me on 
    <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub ↗</a> or 
    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>.
  </p>
  <p>Or send an email to <a href="mailto:alex@example.com">alex@example.com</a>.</p>
</section>`
        },
        quiz: [
          {
            id: 'link-q1',
            question: 'Why is the `alt` attribute on `<img>` elements critical for web development?',
            options: [
              'It makes the image download twice as fast',
              'It provides alternative text read aloud by screen readers for blind users and displayed if the image fails to load',
              'It applies an Instagram filter to the image',
              'It is only used by the Internet Explorer browser'
            ],
            correctIndex: 1,
            explanation: 'The `alt` attribute is the core accessibility requirement for images. It describes the image to visually impaired users using screen readers and displays fallback text if network requests fail.'
          }
        ],
        badgeReward: '🌐 Web Connector'
      },
      {
        id: 'lists-and-navigation-menus',
        title: 'Lists & Navigation Menus',
        subtitle: 'Unordered Lists (<ul>), Ordered Recipe Steps (<ol>) & Description Lists (<dl>)',
        chapterId: 'ch-semantic-architecture',
        imageUrl: '/images/taggy-lists-restaurant-menu.jpg',
        level: 'Beginner',
        estimatedMinutes: 7,
        summary: 'Build a Delicious Restaurant Menu & Top Navigation Bar! Learn when to choose unordered bullet lists (<ul>), numbered recipe steps (<ol>), and key-value description lists (<dl>). Understand how screen readers announce list item counts, and how lists form the structural backbone of modern site navigation.',
        realWorldScenarioTitle: 'Building an Italian Bistro Menu & Top Navigation Bar',
        realWorldScenarioDescription: 'An Italian bistro menu: Appetizers and pasta dishes are unordered bullet lists (<ul>) because order is arbitrary. The Chef\'s Secret Carbonara Recipe is an ordered list (<ol>) because the culinary steps must happen in exact chronological order. The Wine & Cheese pairings use description lists (<dl>, <dt>, <dd>) for key-value associations.',
        mentalModelAnalogy: 'Lists are supermarket receipts and recipe cards. They tell the browser and screen reader: "Here is a grouped sequence of related items, and there are 4 of them in total."',
        underTheHoodNotes: [
          'Screen readers announce "List, 4 items" upon entering a <ul> or <ol>, giving blind users immediate situational awareness of list length.',
          '<nav> elements should almost always contain a <ul> of links so keyboard users can tab item-by-item.',
          '<dl> (Description List) contains pairs of <dt> (Term) and <dd> (Details/Definition), ideal for menus, glossaries, and product specifications.',
          'Setting CSS list-style: none previously caused some screen readers to drop list announcements; using semantic tags ensures accessibility.'
        ],
        keyTakeaways: [
          'Use <ul> for unordered items where sequence does not alter meaning.',
          'Use <ol> whenever the sequence is numbered, chronological, or ranked.',
          'Use <dl>, <dt>, and <dd> for key-value data (e.g. Price: $18, Origin: Italy).',
          'Wrap top-level navigation links in <nav><ul><li><a href="...">...</a></li></ul></nav>.'
        ],
        codeSample: {
          title: 'Restaurant Bistro Menu & Navigation Architecture',
          description: 'A complete bistro menu featuring unordered, ordered, and description lists.',
          language: 'html',
          code: `<!-- 1. Semantic Navigation Bar with Unordered List -->
<nav aria-label="Restaurant Navigation">
  <ul>
    <li><a href="#starters">Antipasti</a></li>
    <li><a href="#mains">Primi &amp; Secondi</a></li>
    <li><a href="#recipe">Chef's Recipe</a></li>
  </ul>
</nav>

<!-- 2. Unordered Appetizers Menu (Order doesn't matter) -->
<section id="starters">
  <h2>Antipasti (Starters)</h2>
  <ul>
    <li>Bruschetta al Pomodoro</li>
    <li>Caprese di Bufala</li>
    <li>Calamari Fritti</li>
  </ul>
</section>

<!-- 3. Key-Value Description List for Wine Pairings -->
<section id="pairings">
  <h2>Wine Pairings (<dl>, <dt>, <dd>)</h2>
  <dl>
    <dt>Chianti Classico</dt>
    <dd>Vintage 2022 &bull; Pairs with Truffle Pasta &bull; $16</dd>

    <dt>Pinot Grigio</dt>
    <dd>Crisp white &bull; Pairs with Calamari &bull; $14</dd>
  </dl>
</section>

<!-- 4. Ordered Step-by-Step Recipe (Order strictly matters!) -->
<section id="recipe">
  <h2>Chef's Carbonara Steps (<ol>)</h2>
  <ol>
    <li>Boil pasta in salted water until al dente.</li>
    <li>Crisp the guanciale in a skillet.</li>
    <li>Whisk egg yolks with Pecorino Romano cheese.</li>
    <li>Toss pasta off the heat with egg mixture and pork.</li>
  </ol>
</section>`
        },
        quiz: [
          {
            id: 'list-q1',
            question: 'When should you choose `<ol>` (Ordered List) instead of `<ul>` (Unordered List)?',
            options: [
              'When displaying items with green checkmarks',
              'Whenever the order of items is numerically, chronologically, or procedurally significant (like cooking steps or ranking charts)',
              'When the list has more than 10 items',
              'Only when formatting mathematical equations'
            ],
            correctIndex: 1,
            explanation: '<ol> is specifically for lists where sequence matters—such as recipes, legal instructions, and top 10 rankings. <ul> is for lists where changing item order does not change the meaning.'
          }
        ],
        badgeReward: '📋 Menu Maestro'
      },
      {
        id: 'clean-structure-semantic-tags-vs-div-soup',
        title: 'Clean Structure: Semantic Tags vs. <div> Soup',
        subtitle: 'Refactoring Messy <div> Clutter into <header>, <nav>, <main>, <article> & <footer>',
        chapterId: 'ch-semantic-architecture',
        imageUrl: '/images/taggy-semantic-shelves.jpg',
        level: 'Beginner',
        estimatedMinutes: 9,
        summary: 'The Grand Payoff of Chapter 01! Now that you can write basic tags, images, links, and lists, witness what happens when developers build entire websites using only unlabelled <div> boxes (the notorious <div> soup). Learn how to refactor messy <div> spaghetti into clean, accessible HTML5 semantic landmarks (<header>, <nav>, <main>, <article>, <aside>, <footer>) that screen readers and search engines can navigate in a single keystroke.',
        realWorldScenarioTitle: 'Refactoring Broken <div> Soup into an Accessible Landmark Layout',
        realWorldScenarioDescription: 'An architectural floor plan with labeled Kitchen, Fire Exit, Elevator, and Restroom (semantic landmarks). If an architect labeled every room "Box" (div soup), emergency workers and visitors would be completely blind to where they are. Semantic HTML5 landmarks turn cardboard boxes into illuminated navigational signage.',
        mentalModelAnalogy: 'Semantic tags are universal illuminated airport signage. A <div> is an unlabelled cardboard box; an <article> is a self-contained newspaper clipping; a <nav> is an illuminated airport departure directory; a <main> is the central departure hall.',
        underTheHoodNotes: [
          'The browser parses HTML tags into two trees: the DOM (Document Object Model) and the Accessibility Tree (a11y tree).',
          'Semantic tags like <main>, <nav>, and <aside> automatically map to ARIA landmark roles (role="main", role="navigation", role="complementary") without manual ARIA attributes.',
          '<main> must be unique per document and represents the dominant central content of the body.',
          '<article> represents self-contained compositions (blog post, forum thread, product card) that make complete sense when syndicated independently.'
        ],
        keyTakeaways: [
          'Never use <div onclick="..."> when a <button> or <a> tag is required.',
          'Always provide exactly one visible <main> element per page.',
          'Use <section> for thematic grouping of content, typically accompanied by an <h2>-<h6> heading.',
          'Use <article> for reusable, distributable content units.'
        ],
        codeSample: {
          title: 'Refactoring <div> Soup into Modern Semantic Landmarks',
          description: 'A before-and-after comparison of <div> soup versus clean HTML5 landmarks.',
          language: 'html',
          code: `<!-- ❌ BEFORE: Unlabelled <div> Soup (Inaccessible & Confusing) -->
<div class="site-header">
  <div class="nav-bar">
    <div class="nav-link" onclick="goHome()">Home</div>
  </div>
</div>
<div class="content-body">
  <div class="blog-entry">
    <div class="title">My Journey Into Code</div>
  </div>
</div>

<!-- ✅ AFTER: Clean Semantic HTML5 Landmarks (Readable & Accessible!) -->
<header>
  <nav aria-label="Main Navigation">
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/topics">Topics</a></li>
    </ul>
  </nav>
</header>

<main id="main-content">
  <article>
    <header>
      <h1>My Journey Into Code</h1>
      <p>Published on <time datetime="2026-11-20">Nov 20, 2026</time></p>
    </header>
    <section>
      <h2>Starting With HTML</h2>
      <p>I began by learning why HTML structure matters with Skeletor the Builder!</p>
    </section>
  </article>
</main>

<aside aria-label="Related Articles">
  <h3>Recommended Reading</h3>
</aside>

<footer>
  <p>&copy; 2026 edxpro. Built with clean semantic web standards.</p>
</footer>`
        },
        quiz: [
          {
            id: 'sem-q1',
            question: 'What is the primary architectural advantage of `<main>` over `<div class="main-content">`?',
            options: [
              '<main> makes the page text bold by default',
              '<main> automatically registers as an official landmark in the browser Accessibility Tree, allowing screen reader users to jump directly to primary content in a single keystroke',
              '<main> can only be used on mobile devices',
              'There is no difference'
            ],
            correctIndex: 1,
            explanation: '<main> maps directly to `role="main"` in the Accessibility Tree. Screen reader users can press a single rotor key (like "D") to bypass repetitive headers and immediately begin reading the page content.'
          }
        ],
        badgeReward: '🏛️ Architecture Mason'
      }
    ]
  },
  {
    id: 'ch-interactive-elements',
    number: 2,
    title: 'Modern Built-in Interactive HTML Elements',
    subtitle: '<dialog>, The Popover API, <details> Accordions, <meter> & <canvas>',
    description: 'Ditch hundreds of kilobytes of heavy JavaScript UI libraries: master native browser dialogs with focus trapping and ::backdrop, the HTML Popover API with light dismiss, exclusive accordions with <details name="...">, and semantic data gauges.',
    level: 'Intermediate',
    iconName: 'Sparkles',
    color: '#F97316',
    gradient: 'from-orange-600/20 via-amber-600/10 to-transparent',
    imageUrl: '/images/taggy-ch2-interactive-dialog.jpg',
    topics: [
      {
        id: 'native-dialog-and-backdrop',
        title: 'Native <dialog>, ::backdrop & Invoker Commands API',
        subtitle: 'commandfor, command="show-modal", .showModal(), Focus Trapping & Zero-JS Modals',
        chapterId: 'ch-interactive-elements',
        imageUrl: '/images/taggy-ch2-interactive-dialog.jpg',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Building modal dialogs traditionally required JavaScript click handlers, focus management, ARIA roles, and z-index battles. Modern HTML5 gives you all of this natively with <dialog>, the ::backdrop pseudo-element, and the 2026 Baseline HTML Invoker Commands API (commandfor & command="show-modal" / "close") for 100% Zero-JS accessible modals.',
        realWorldScenarioTitle: 'Bank Vault Safety Airlock vs Cardboard Box',
        realWorldScenarioDescription: 'An airlocked bank security booth. When the vault door opens (.showModal() or command="show-modal"), the entire outside world is dimmed and locked (::backdrop). The guard cannot accidentally click buttons outside the vault until the door closes. Pressing Escape or the "close" command button unlocks the door safely.',
        mentalModelAnalogy: '<dialog> puts your element into the browser Top Layer. It lives above all CSS z-index stacking contexts and automatically confines Tab key navigation to within the dialog. Invoker Commands (commandfor) act as the remote keyfob that triggers the lock without writing JavaScript.',
        underTheHoodNotes: [
          'The HTML Invoker Commands API (commandfor="id" command="show-modal") provides native declarative invocation without addEventListener click handlers.',
          'commandfor automatically wires accessibility relationships, synchronizing aria-expanded and restoring focus to the invoker button on close.',
          'dialog.showModal() and command="show-modal" render the dialog in the browser Top Layer, rendering above all elements regardless of parent z-index or overflow: hidden.',
          'showModal() creates an inert document backdrop, automatically trapping keyboard focus and dismissing on the Escape key.',
          'Inside <dialog>, submitting a <form method="dialog"> or clicking <button commandfor="my-dialog" command="close"> automatically closes the dialog.'
        ],
        keyTakeaways: [
          'Use the Baseline Invoker Commands API (<button commandfor="dialog-id" command="show-modal">) for Zero-JS modal triggers.',
          'Inside the dialog, use <button commandfor="dialog-id" command="close"> or <form method="dialog"> to dismiss.',
          'Style the blurred dimming overlay using the ::backdrop CSS pseudo-element.',
          'Always invoke modals as modals (command="show-modal" or .showModal()), not inline popups.'
        ],
        codeSample: {
          title: 'Zero-JS Native Modal with HTML Invoker Commands',
          description: 'A native accessible modal triggered purely with HTML commandfor / command attributes.',
          language: 'html',
          code: `<!-- 1. Zero-JS Declarative Trigger with Invoker Commands API -->
<button commandfor="confirm-modal" command="show-modal" class="primary-btn">
  Delete Workspace (Zero-JS)
</button>

<!-- 2. Native Dialog in the Top Layer -->
<dialog id="confirm-modal" class="modal-box">
  <form method="dialog" class="dialog-form">
    <h3>Are you sure?</h3>
    <p>This action will permanently delete your workspace.</p>

    <div class="actions">
      <!-- Invoker Command Close Button -->
      <button commandfor="confirm-modal" command="close" class="secondary-btn">Cancel</button>
      <button value="confirm" class="danger-btn">Delete Permanently</button>
    </div>
  </form>
</dialog>

<style>
/* Native Top Layer Backdrop */
dialog::backdrop {
  background: rgba(2, 6, 23, 0.75);
  backdrop-filter: blur(8px);
}
dialog {
  border: 1px solid rgba(249, 115, 22, 0.4);
  border-radius: 1rem;
  background: #0f172a;
  color: #fff;
  padding: 1.5rem;
}
</style>`
        },
        quiz: [
          {
            id: 'dlg-q1',
            question: 'How does the HTML Invoker Commands API open a native `<dialog id="myModal">` without writing any JavaScript?',
            options: [
              'By adding `target="myModal"` to an anchor link',
              'By using `<button commandfor="myModal" command="show-modal">`',
              'By wrapping the button in `<script>` tags',
              'By setting `modal="true"` in CSS'
            ],
            correctIndex: 1,
            explanation: 'The modern Baseline Invoker Commands API uses the `commandfor="id"` and `command="show-modal"` attributes on `<button>` to declaratively open dialogs with zero JavaScript and automated focus management.'
          }
        ],
        badgeReward: '🪟 Dialog Engineer'
      },
      {
        id: 'the-popover-api',
        title: 'The HTML Popover API & Invoker Commands',
        subtitle: 'popover="auto|manual", commandfor="id" command="toggle-popover" & Light Dismiss',
        chapterId: 'ch-interactive-elements',
        imageUrl: '/images/taggy-ch2-popover-api.jpg',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'The modern Popover API brings native tooltips, dropdown menus, and action sheets directly to HTML with zero JavaScript. Master popover="auto", popovertarget, and the unified HTML Invoker Commands API (commandfor & command="toggle-popover" / "show-popover" / "hide-popover") with automatic light dismiss.',
        realWorldScenarioTitle: 'Automatic Flashlight Beam on User Click',
        realWorldScenarioDescription: 'A user clicking a profile icon in an application header. A user menu floats directly into view. When the user clicks anywhere else on the screen, the menu instantly dissolves (light dismiss). The Popover API does all of this declaratively with HTML attributes.',
        mentalModelAnalogy: 'popover is a magic cape. Add popover="auto" to any element, and clicking its commandfor or popovertarget button transports it into the Top Layer with built-in light-dismiss powers.',
        underTheHoodNotes: [
          'Elements with popover are hidden by default (display: none) and promoted to the Top Layer when opened.',
          'popover="auto" gives automatic light dismiss: clicking outside the popover or pressing Esc closes it.',
          'The HTML Invoker Commands API (commandfor="id" command="toggle-popover") unifies popover triggers with dialogs and custom element commands.',
          'Custom commands (<button commandfor="widget" command="--expand">) dispatch a CommandEvent (e.command) to JavaScript listeners.'
        ],
        keyTakeaways: [
          'Use popover="auto" for dropdown menus, navigation flyouts, and contextual tooltips.',
          'Use commandfor="targetId" command="toggle-popover" or popovertarget="targetId" for Zero-JS triggers.',
          'Combine with CSS anchor positioning for surgical UI placement next to the trigger button.',
          'Popovers escape all parent overflow: hidden and z-index clipping contexts.'
        ],
        codeSample: {
          title: 'Zero-JS Dropdown Menu with Popover & Invoker Commands',
          description: 'A floating menu with built-in light dismiss using commandfor and popover.',
          language: 'html',
          code: `<!-- 1. Invoker Command Trigger Button -->
<button commandfor="user-menu" command="toggle-popover" class="avatar-btn">
  My Profile ▾
</button>

<!-- 2. Declarative Popover in the Top Layer -->
<div id="user-menu" popover="auto" class="menu-popover">
  <nav>
    <a href="/profile">Account Settings</a>
    <a href="/billing">Billing & Plans</a>
    <hr>
    <!-- Invoker command to dismiss popover -->
    <button commandfor="user-menu" command="hide-popover">Log Out</button>
  </nav>
</div>

<style>
/* Styled directly in the Top Layer */
.menu-popover {
  border: 1px solid rgba(249, 115, 22, 0.3);
  border-radius: 0.75rem;
  background: #0f172a;
  color: #fff;
  padding: 1rem;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);
}
</style>`
        },
        quiz: [
          {
            id: 'pop-q1',
            question: 'What behavior does `popover="auto"` provide natively in modern web browsers?',
            options: [
              'It automatically submits the form',
              'It promotes the element to the Top Layer and provides automatic "light dismiss" (closes when clicking outside or pressing Escape)',
              'It forces the element to play an audio chime',
              'It converts the element into an iframe'
            ],
            correctIndex: 1,
            explanation: 'popover="auto" gives automatic light-dismiss behavior: clicking outside the popover, opening another auto popover, or pressing Esc automatically closes it.'
          }
        ],
        badgeReward: '🎯 Popover Pioneer'
      },
      {
        id: 'details-summary-exclusive-accordions',
        title: '<details> & <summary> + Exclusive Accordions',
        subtitle: 'Declarative Disclosures, CSS ::marker Customization & Modern name="" Accordions',
        chapterId: 'ch-interactive-elements',
        imageUrl: '/images/taggy-ch2-details-accordion.jpg',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'Create accessible FAQ accordions with zero JavaScript. Learn how <details> and <summary> work, customize disclosure triangles with CSS ::marker, and use the modern name attribute to create exclusive single-open accordions.',
        realWorldScenarioTitle: 'Accordion Filing Folders with Exclusive Latch',
        realWorldScenarioDescription: 'An office filing cabinet with labeled folder tabs (<summary>). When you pull open folder #2, a mechanical interlocking latch automatically closes folder #1 so only one folder is open on the desk at a time (name="faq").',
        mentalModelAnalogy: '<details> is a physical folded paper card. <summary> is the tab visible when folded. When the user taps the tab, the paper unfolds to reveal the inner content.',
        underTheHoodNotes: [
          '<details> has native keyboard accessibility: pressing Enter or Space on <summary> toggles the open attribute.',
          'In modern HTML, adding identical name attributes (<details name="faq">) creates exclusive accordions where opening one automatically closes siblings.',
          'CSS ::marker on <summary> allows changing or styling the disclosure arrow without JavaScript hacks.',
          'The toggle event fires on <details> whenever its open state changes.'
        ],
        keyTakeaways: [
          'Use <details> for FAQs, spoiler tags, and expandable technical details.',
          'Use name="group-name" to create exclusive single-open accordions without JavaScript.',
          'Style <summary>::marker with custom colors, or hide it using summary { list-style: none; }.',
          'Inspect details.open boolean in JavaScript when state tracking is needed.'
        ],
        codeSample: {
          title: 'Exclusive Accordion FAQ with name="" Attribute',
          description: 'Single-open accordion where expanding one item auto-closes others.',
          language: 'html',
          code: `<div class="faq-group">
  <!-- Exclusive Accordion #1 -->
  <details name="faq-group" open>
    <summary>What is HTML5 Living Standard?</summary>
    <p>A continuously updated specification maintained by WHATWG.</p>
  </details>

  <!-- Exclusive Accordion #2 -->
  <details name="faq-group">
    <summary>Do I need JavaScript for exclusive accordions?</summary>
    <p>No! The modern name="" attribute groups details natively.</p>
  </details>

  <!-- Exclusive Accordion #3 -->
  <details name="faq-group">
    <summary>Is this accessible to screen readers?</summary>
    <p>Yes, screen readers announce expanded/collapsed state out of the box.</p>
  </details>
</div>

<style>
details {
  border: 1px solid #334155;
  border-radius: 0.5rem;
  margin-bottom: 0.5rem;
  padding: 0.75rem;
  background: #090d16;
}
summary {
  font-weight: 700;
  cursor: pointer;
  color: #fb923c;
}
</style>`
        },
        quiz: [
          {
            id: 'det-q1',
            question: 'How do you create an exclusive accordion (where opening one item closes all others in the group) using modern HTML?',
            options: [
              'By writing 50 lines of custom JavaScript event listeners',
              'By giving all `<details>` elements the exact same `name="groupName"` attribute',
              'By wrapping them in `<exclusive>`',
              'HTML cannot do this without external libraries'
            ],
            correctIndex: 1,
            explanation: 'Modern HTML supports the name attribute on <details> elements. All <details> sharing the same name act as an exclusive accordion group automatically.'
          }
        ],
        badgeReward: '📂 Disclosure Specialist'
      },
      {
        id: 'data-displays-meter-progress-tables',
        title: 'Data Displays: <meter>, <progress> & Semantic Tables',
        subtitle: 'Gauges vs Task Progress, <thead>, <tbody>, <th scope="col|row"> & Accessible Grids',
        chapterId: 'ch-interactive-elements',
        imageUrl: '/images/taggy-ch2-meter-progress.jpg',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'Stop confusing gauges with progress bars. Master <meter> (known range measurement like disk usage or CPU temperature) vs <progress> (task completion like file uploads), and construct bulletproof accessible data tables with <th scope="...">.',
        realWorldScenarioTitle: 'Vehicle Fuel Gauge vs Road Trip Navigation',
        realWorldScenarioDescription: 'A car dashboard has a fuel tank gauge (<meter value="0.25" min="0" max="1">) that measures remaining gasoline capacity within a static range. Beside it is a GPS navigation bar (<progress value="60" max="100">) showing 60% of the journey completed.',
        mentalModelAnalogy: '<meter> is a thermometer (a static measurement with optimum/high/low thresholds). <progress> is an hourglass (time or completion moving toward 100%). A table is a mapped coordinate matrix with column and row headers.',
        underTheHoodNotes: [
          '<meter> supports low, high, and optimum attributes, enabling browser-native color coding (green/yellow/red).',
          '<progress> represents the completion progress of a task; omit value (<progress>) for an indeterminate loading spinner.',
          'In <table>, every header cell MUST have scope="col" or scope="row" so screen readers can announce cell coordinates.',
          'Never use <table> for CSS grid layouts; use CSS Flexbox or CSS Grid instead.'
        ],
        keyTakeaways: [
          'Use <meter> for measurements within a known range (battery level, disk usage, exam score).',
          'Use <progress> for task completion (file upload, download progress, quiz score progress).',
          'Always structure data tables with <thead>, <tbody>, and <th scope="col">.',
          'Add <caption> to data tables to give screen reader users an immediate overview.'
        ],
        codeSample: {
          title: 'Semantic Gauges and Accessible Data Tables',
          description: 'Meter gauges, progress indicators, and accessible data grids.',
          language: 'html',
          code: `<!-- 1. Disk Space Gauge with Thresholds -->
<label for="disk">SSD Storage:</label>
<meter id="disk" value="82" min="0" max="100" low="30" high="80" optimum="20">
  82% used
</meter>

<!-- 2. Task Download Progress -->
<label for="upload">Uploading Assets:</label>
<progress id="upload" value="65" max="100">65%</progress>

<!-- 3. Accessible Data Table with Scoped Headers -->
<table>
  <caption>Quarterly Platform Performance Metrics</caption>
  <thead>
    <tr>
      <th scope="col">Metric</th>
      <th scope="col">Target</th>
      <th scope="col">Actual</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">LCP (Largest Contentful Paint)</th>
      <td>&lt; 1.2s</td>
      <td>0.8s</td>
    </tr>
  </tbody>
</table>`
        },
        quiz: [
          {
            id: 'met-q1',
            question: 'When should you choose `<meter>` instead of `<progress>`?',
            options: [
              'When displaying a file upload percentage',
              'When displaying a measurement within a known range that has high/low/optimum points (like disk usage or battery percentage)',
              'When creating an indeterminate loading spinner',
              'When measuring video playback duration'
            ],
            correctIndex: 1,
            explanation: '<meter> represents a scalar measurement within a known range (such as storage capacity or battery percentage), while <progress> is strictly for task completion progress.'
          }
        ],
        badgeReward: '📊 Metric Analyst'
      },
      {
        id: 'canvas-element-vs-inline-svg',
        title: 'HTML <canvas> vs Inline SVG: The Graphics Matrix',
        subtitle: 'Immediate-Mode Pixel Rasterization vs Retained-Mode Vector DOM',
        chapterId: 'ch-interactive-elements',
        imageUrl: '/images/taggy-ch2-canvas-vs-svg.jpg',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'Understand the architectural divide in web graphics: <canvas> (immediate-mode raster graphics for games and millions of particles) vs inline <svg> (retained-mode resolution-independent vector graphics with CSS styling and accessibility).',
        realWorldScenarioTitle: 'Chalkboard Drawing vs Laser-Cut Acrylic Shapes',
        realWorldScenarioDescription: 'An artist with chalk on a blackboard (<canvas>): once you draw 10,000 dust specks, the blackboard remembers only raw pixels. You cannot click an individual dust speck. In contrast, laser-cut acrylic pieces (<svg>) are tangible objects you can pick up, style with CSS, and listen to click events on.',
        mentalModelAnalogy: '<canvas> is a TV screen: you paint pixels on each frame; the browser forgets objects. <svg> is XML in the DOM: every circle and path is a live DOM node you can style, animate, and inspect.',
        underTheHoodNotes: [
          '<canvas> creates a 2D or WebGL raster surface; the browser DOM does not track shapes drawn inside it.',
          'Fallback content inside <canvas>This text</canvas> is displayed only to non-supporting browsers and assistive software.',
          'Inline <svg> nodes live directly in the DOM tree, enabling CSS hover transitions, event listeners, and crisp scaling on 4K/8K retina screens.',
          'For 10,000+ interactive particles or games, use <canvas>; for logos, charts, UI icons, and responsive badges, use <svg>.'
        ],
        keyTakeaways: [
          'Choose inline <svg> for UI icons, company logos, and interactive charts with < 1,000 nodes.',
          'Choose <canvas> for high-frequency physics engines, video processing, and games.',
          'Always add aria-hidden="true" to decorative SVGs, or role="img" + <title> for informative SVGs.',
          'Always supply fallback accessibility text inside the <canvas> element tags.'
        ],
        codeSample: {
          title: 'Canvas 2D Rendering vs Inline Accessible SVG',
          description: 'A procedural canvas particle alongside an accessible inline vector SVG.',
          language: 'html',
          code: `<!-- 1. Inline Vector SVG with Accessibility Title -->
<svg 
  viewBox="0 0 100 100" 
  width="64" 
  height="64" 
  role="img" 
  aria-labelledby="svg-title"
>
  <title id="svg-title">Platform Security Shield</title>
  <circle cx="50" cy="50" r="45" fill="#ea580c" />
  <path d="M50 20 L75 35 V60 C75 75 50 85 50 85 C50 85 25 75 25 60 V35 Z" fill="#fff" />
</svg>

<!-- 2. Immediate-Mode Canvas with Fallback -->
<canvas id="particle-bench" width="400" height="200">
  <p>Your browser does not support HTML5 canvas graphics. Simulation unavailable.</p>
</canvas>`
        },
        quiz: [
          {
            id: 'canv-q1',
            question: 'Why is inline `<svg>` preferred over `<canvas>` for user interface icons and company logos?',
            options: [
              'SVG is compiled to C++',
              'SVG is resolution-independent vector graphics that scales infinitely without blurriness and can be styled directly with CSS and inspected in the DOM',
              'Canvas cannot display colors',
              'Canvas only works in Google Chrome'
            ],
            correctIndex: 1,
            explanation: 'Inline SVG creates vector DOM nodes that scale cleanly to any resolution, support CSS hover states, and integrate directly with the Accessibility Tree.'
          }
        ],
        badgeReward: '🎨 Vector & Pixel Master'
      }
    ]
  },
  {
    id: 'ch-forms-and-validation',
    number: 3,
    title: 'Advanced HTML Forms & Native Validation',
    subtitle: 'Input Types, ValidityState API, Grouping & Frictionless Autocomplete',
    description: 'Build enterprise-grade forms without bloated validation libraries: master HTML5 input types (date, color, range), native constraint validation, the ValidityState API, <fieldset> / <legend> grouping, and autocomplete tokens for one-time SMS passwords.',
    level: 'Intermediate',
    iconName: 'Shield',
    color: '#EA580C',
    gradient: 'from-orange-700/20 via-amber-700/10 to-transparent',
    imageUrl: '/images/taggy-ch3-forms-validation.jpg',
    topics: [
      {
        id: 'modern-form-controls-input-types',
        title: 'Modern Form Controls, Customizable <select> & Input Types',
        subtitle: 'appearance: base-select, <selectedcontent>, <datalist> & Specialized Inputs',
        chapterId: 'ch-forms-and-validation',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Choosing the right input type triggers optimized mobile keyboards (numeric keypad for telephone, @ key for email) and native date/color pickers. Discover how <datalist> provides search auto-suggestions, and how the 2026 Baseline Customizable <select> (<selectedcontent> and appearance: base-select) allows rich HTML icons and badges inside options with zero buggy JavaScript dropdown libraries.',
        realWorldScenarioTitle: 'Custom Smartphone Keyboards & Rich Native Select Menus',
        realWorldScenarioDescription: 'When a mobile user taps a credit card input, the phone displays a clean 10-digit number pad (inputmode="numeric"). When selecting a currency or account, a rich native dropdown displays national flags, currency symbols, and account balances (<select> with <selectedcontent>) without breaking keyboard focus.',
        mentalModelAnalogy: 'HTML input types are specialized tool slots. If you tell the browser "this is a date", it summons a native calendar. If you say "appearance: base-select", the browser unlocks the select picker into the Top Layer so you can style icons and avatars directly.',
        underTheHoodNotes: [
          'appearance: base-select (and ::picker(select)) unlocks native styling of <select>, allowing custom borders, padding, and layout.',
          '<selectedcontent> placed inside a <select> button mirrors the full HTML markup (icons, text, badges) of the currently selected <option>.',
          '<option> elements under base-select accept arbitrary HTML children: <img>, <svg>, <span>, and badges, while maintaining native keyboard navigation.',
          'inputmode="numeric" triggers a number keypad on mobile without the unwanted up/down arrow spinners of type="number".',
          '<datalist id="countries"> paired with <input list="countries"> provides native search auto-suggestions while permitting freeform user input.'
        ],
        keyTakeaways: [
          'Use modern customizable <select> (appearance: base-select & <selectedcontent>) instead of bloated JavaScript dropdown libraries.',
          'Use inputmode="numeric" for card numbers and verification codes.',
          'Pair inputs with <datalist> for searchable auto-complete dropdowns.',
          'Always provide an explicit id on input and for attribute on <label>.'
        ],
        codeSample: {
          title: 'Customizable <select> with <selectedcontent> & Specialized Inputs',
          description: 'Rich HTML option menus with appearance: base-select and mobile-optimized inputs.',
          language: 'html',
          code: `<!-- 1. 2026 Baseline Customizable <select> with Rich HTML -->
<label for="currency-select">Select Payment Currency:</label>
<select id="currency-select" class="custom-select">
  <button>
    <!-- Displays the selected option HTML markup! -->
    <selectedcontent></selectedcontent>
  </button>
  <option value="usd">
    <span class="flag">🇺🇸</span>
    <strong>USD</strong> - US Dollar ($)
  </option>
  <option value="eur">
    <span class="flag">🇪🇺</span>
    <strong>EUR</strong> - Euro (€)
  </option>
  <option value="inr" selected>
    <span class="flag">🇮🇳</span>
    <strong>INR</strong> - Indian Rupee (₹)
  </option>
</select>

<!-- 2. Mobile Numeric Keypad for Verification Code -->
<label for="otp">Security Code:</label>
<input type="text" id="otp" inputmode="numeric" pattern="[0-9]{6}" placeholder="123456" required />

<!-- 3. Native Datalist Search Suggestions -->
<label for="framework">Frontend Framework:</label>
<input list="framework-list" id="framework" placeholder="Type or select..." />
<datalist id="framework-list">
  <option value="React" />
  <option value="Vue.js" />
  <option value="Angular" />
</datalist>

<style>
/* 2026 Baseline: Unlocks complete styling of <select> */
.custom-select {
  appearance: base-select;
  background: #0f172a;
  color: #fff;
  border: 1px solid #f97316;
  border-radius: 0.75rem;
  padding: 0.5rem 1rem;
}
.custom-select option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
}
</style>`
        },
        quiz: [
          {
            id: 'inp-q1',
            question: 'What does modern HTML `<selectedcontent>` inside a customizable `<select>` do?',
            options: [
              'It submits the form to the server via WebSocket',
              'It mirrors the full rich HTML markup (icons, flags, badges) of the selected `<option>` into the select button',
              'It converts the select menu into an image',
              'It encrypts the user selection'
            ],
            correctIndex: 1,
            explanation: 'In the modern Customizable Select specification (`appearance: base-select`), `<selectedcontent>` displays the inner HTML markup of whichever `<option>` is currently selected, completely eliminating custom JavaScript dropdown widgets.'
          }
        ],
        badgeReward: '🎛️ Input Specialist'
      },
      {
        id: 'native-constraint-validation-validitystate',
        title: 'Native Constraint Validation & ValidityState API',
        subtitle: 'required, pattern, minlength, checkValidity() & setCustomValidity()',
        chapterId: 'ch-forms-and-validation',
        imageUrl: '/images/taggy-ch3-forms-validation.jpg',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'HTML5 has a complete client-side validation engine built directly into the browser. Master required, pattern regex, minlength, formnovalidate, and query the JavaScript ValidityState object (valueMissing, patternMismatch, stepMismatch) to display custom messages.',
        realWorldScenarioTitle: 'Airport Passport Scanner & Automated Gate Lock',
        realWorldScenarioDescription: 'An automated border gate. The scanner checks if the passport is expired (rangeUnderflow), whether the photo is present (valueMissing), and whether the barcode matches security algorithms (patternMismatch). If any check fails, the gate displays an exact customized error.',
        mentalModelAnalogy: 'HTML constraint validation is a built-in security checkpoint. Before any network request leaves the browser, HTML validates every input against its rules and blocks invalid submissions with zero JavaScript required.',
        underTheHoodNotes: [
          'input.validity returns a ValidityState object with boolean flags: valueMissing, patternMismatch, typeMismatch, rangeOverflow, and valid.',
          'input.checkValidity() returns true if valid, or false and fires the invalid event if invalid.',
          'input.setCustomValidity("Custom message") sets a bespoke error message; pass an empty string "" to mark it valid.',
          'CSS pseudo-classes :valid, :invalid, :user-valid, and :user-invalid style fields automatically based on validation state.'
        ],
        keyTakeaways: [
          'Use CSS :user-invalid instead of :invalid so fields do not scream red before the user finishes typing.',
          'Use pattern="[A-Z0-9]+" for custom regex constraints on text fields.',
          'Use formnovalidate on a "Save Draft" button to allow saving incomplete forms.',
          'Inspect input.validity in JavaScript to diagnose exactly why validation failed.'
        ],
        codeSample: {
          title: 'Customizing Native Validation with ValidityState',
          description: 'Leveraging input.validity and CSS :user-invalid for clean error feedback.',
          language: 'html',
          code: `<form id="auth-form">
  <label for="username">Username (5-12 Alphanumeric):</label>
  <input 
    type="text" 
    id="username" 
    minlength="5" 
    maxlength="12" 
    pattern="[a-zA-Z0-9]+" 
    required 
  />

  <button type="submit">Register</button>
  <button type="submit" formnovalidate class="draft-btn">Save Draft</button>
</form>

<script>
const usernameInput = document.getElementById('username');

usernameInput.addEventListener('input', () => {
  if (usernameInput.validity.patternMismatch) {
    usernameInput.setCustomValidity('Username may only contain letters and numbers.');
  } else if (usernameInput.validity.tooShort) {
    usernameInput.setCustomValidity('Must be at least 5 characters long.');
  } else {
    usernameInput.setCustomValidity(''); // Clear custom error!
  }
});
</script>

<style>
/* Modern CSS: Only show red border after user interacts and blurs! */
input:user-invalid {
  border-color: #f43f5e;
  background: rgba(244, 63, 94, 0.1);
}
input:user-valid {
  border-color: #10b981;
}
</style>`
        },
        quiz: [
          {
            id: 'val-q1',
            question: 'What is the purpose of the modern CSS `:user-invalid` pseudo-class over `:invalid`?',
            options: [
              'It turns the input into a password',
              ':user-invalid only matches after the user has interacted with the field and blurred away, preventing forms from looking broken before typing',
              'It disables form submission',
              'It requires WebAssembly'
            ],
            correctIndex: 1,
            explanation: ':user-invalid only flags an input as invalid after the user has attempted to fill it out and blurred away, solving the classic problem of forms screaming red on initial page load.'
          }
        ],
        badgeReward: '🛡️ Form Auditor'
      },
      {
        id: 'labels-grouping-and-association',
        title: 'Labels, Fieldsets & Form Association Architecture',
        subtitle: '<label for="">, <fieldset>, <legend> & The form="" Decoupling Attribute',
        chapterId: 'ch-forms-and-validation',
        level: 'Intermediate',
        estimatedMinutes: 7,
        summary: 'Never leave an input orphan. Learn how <label for="id"> expands click targets for checkboxes, how <fieldset> and <legend> group related radio buttons for screen readers, and how the form="form-id" attribute lets inputs live anywhere in the DOM.',
        realWorldScenarioTitle: 'Medical Patient Intake Questionnaire',
        realWorldScenarioDescription: 'A medical history form with a group of checkboxes under "Known Allergies: Penicillin, Peanuts, Latex". Without <fieldset> and <legend>, a blind patient hears only "Peanuts: Checkbox". With <legend>, the screen reader announces: "Known Allergies group. Peanuts: Checkbox."',
        mentalModelAnalogy: '<label> is a megaphone attached to an input: clicking the text clicks the input. <fieldset> is a physical security envelope with a wax seal (<legend>) keeping related questions together.',
        underTheHoodNotes: [
          'Clicking a <label> automatically focuses its associated <input> and toggles checkboxes/radio buttons, dramatically improving mobile tap usability.',
          '<fieldset> disables all child inputs simultaneously when you set <fieldset disabled>.',
          'The form="form-id" attribute allows an <input> or <button> located in a header or modal to submit a form located elsewhere in the DOM tree.',
          'Nesting inputs inside <label> provides implicit association, but explicit for="id" is the industry gold standard.'
        ],
        keyTakeaways: [
          'Always bind labels explicitly: <label for="email"> and <input id="email">.',
          'Group radio button sets and multi-checkbox options in <fieldset><legend>.',
          'Disable entire form sections in one stroke with <fieldset disabled>.',
          'Place submit buttons in sticky headers using <button form="my-form">.'
        ],
        codeSample: {
          title: 'Fieldset Radio Groups and Decoupled Form Association',
          description: 'Accessible radio button grouping and decoupled form buttons.',
          language: 'html',
          code: `<!-- 1. Decoupled Submit Button in Page Header -->
<header>
  <h2>Account Settings</h2>
  <!-- Submits the form below across DOM boundaries! -->
  <button form="settings-form" type="submit">Save Changes</button>
</header>

<main>
  <form id="settings-form">
    <!-- Grouped Radio Buttons with Fieldset and Legend -->
    <fieldset>
      <legend>Select Notification Frequency</legend>

      <div class="radio-option">
        <input type="radio" id="freq-instant" name="frequency" value="instant" checked />
        <label for="freq-instant">Instant Push Notifications</label>
      </div>

      <div class="radio-option">
        <input type="radio" id="freq-daily" name="frequency" value="daily" />
        <label for="freq-daily">Daily Digest Summary</label>
      </div>
    </fieldset>
  </form>
</main>`
        },
        quiz: [
          {
            id: 'lbl-q1',
            question: 'What does the `form="form-id"` attribute allow an `<input>` or `<button>` to do in HTML5?',
            options: [
              'It encrypts the form data with AES-256',
              'It associates the element with a `<form>` located anywhere else on the page, allowing inputs and buttons to live outside the form tag',
              'It turns the button into a PDF download',
              'It forces the form to submit over WebSockets'
            ],
            correctIndex: 1,
            explanation: 'The form attribute decouples elements from direct DOM hierarchy, allowing inputs and submit buttons to participate in a form located elsewhere in the document.'
          }
        ],
        badgeReward: '🏷️ Label Conductor'
      },
      {
        id: 'form-submission-encoding-formdata',
        title: 'Form Submission, Encoding & The FormData API',
        subtitle: 'GET vs POST, multipart/form-data, formaction & new FormData(form)',
        chapterId: 'ch-forms-and-validation',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'Understand what happens when a form submits: GET URL encoding vs POST body payloads, enctype="multipart/form-data" for file uploads, overriding submission targets with formaction, and parsing form data with the native JavaScript FormData API.',
        realWorldScenarioTitle: 'Post Office Mail Sorting & Cargo Shipping',
        realWorldScenarioDescription: 'Sending a postcard where the message is printed openly on the card for everyone to see (GET query string in the URL). When shipping a heavy package with passport photos and documents, you seal it in a reinforced cargo crate (POST with multipart/form-data).',
        mentalModelAnalogy: 'GET is shouting your query through a megaphone: great for bookmarks and search, disastrous for passwords. POST is handing a sealed envelope to the postal courier.',
        underTheHoodNotes: [
          'GET appends serialized inputs to the URL query string (?q=search&page=2); never use GET for sensitive passwords.',
          'multipart/form-data is required whenever a form contains an <input type="file">.',
          'The FormData API (const data = new FormData(form)) serializes all named inputs automatically, ready for fetch() requests.',
          'Buttons can override form behavior: formaction="/preview" and formmethod="POST".'
        ],
        keyTakeaways: [
          'Use method="GET" for search forms, filters, and bookmarkable state.',
          'Use method="POST" for payments, authentication, and state mutations.',
          'Always set enctype="multipart/form-data" when uploading files.',
          'Inputs without a name attribute will NOT be included in form submission payloads.'
        ],
        codeSample: {
          title: 'File Upload Form and JavaScript FormData Parsing',
          description: 'A multipart form handled natively and through modern fetch(FormData).',
          language: 'html',
          code: `<form id="upload-form" action="/api/upload" method="POST" enctype="multipart/form-data">
  <label for="doc-title">Document Title:</label>
  <input type="text" id="doc-title" name="title" required />

  <label for="file-input">Select Attachment:</label>
  <input type="file" id="file-input" name="attachment" accept=".pdf,.png" required />

  <button type="submit">Standard Submit</button>
  <button type="button" id="ajax-btn">Upload via Fetch</button>
</form>

<script>
document.getElementById('ajax-btn').addEventListener('click', async () => {
  const form = document.getElementById('upload-form');
  // Native FormData extracts all named fields and binary files in 1 line!
  const formData = new FormData(form);

  const res = await fetch('/api/upload', {
    method: 'POST',
    body: formData // Browser sets Content-Type boundary automatically!
  });
  console.log('Upload complete');
});
</script>`
        },
        quiz: [
          {
            id: 'sub-q1',
            question: 'What happens to an `<input>` element that does NOT have a `name` attribute during form submission?',
            options: [
              'The browser throws a JavaScript error',
              'Its value is omitted completely from the submission payload',
              'It is automatically named "unnamed"',
              'The page refreshes infinitely'
            ],
            correctIndex: 1,
            explanation: 'The HTML specification dictates that inputs must possess a name attribute to be considered "successful controls" and included in the submitted form data.'
          }
        ],
        badgeReward: '📦 Cargo Dispatcher'
      },
      {
        id: 'smart-autocomplete-and-autofill',
        title: 'Smart Autocomplete & Mobile Credential Autofill',
        subtitle: 'autocomplete="one-time-code", cc-number, new-password & Passkey Integration',
        chapterId: 'ch-forms-and-validation',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'Browser autofill and mobile password managers drive 80% of e-commerce conversions. Master standardized autocomplete tokens: one-time-code for automatic SMS OTP verification, cc-number for payments, and new-password for biometric password generation.',
        realWorldScenarioTitle: 'Airport VIP Biometric Fast-Track Lane',
        realWorldScenarioDescription: 'An airport biometric terminal. Instead of typing your name, address, passport number, and credit card manually on a touch screen, you place your finger on the sensor. The terminal auto-fills all 15 fields in 0.2 seconds because the HTML used standardized autocomplete tokens.',
        mentalModelAnalogy: 'Autocomplete tokens are universal standardized labels for browser password managers (1Password, iCloud Keychain, Google Password Manager). They tell the password manager: "This field expects an SMS two-factor code."',
        underTheHoodNotes: [
          'autocomplete="one-time-code" instructs iOS and Android keyboards to automatically grab the 6-digit SMS verification code and display it on the keyboard ribbon.',
          'autocomplete="new-password" signals password managers to suggest a secure random password and prevents autofilling existing credentials.',
          'autocomplete="current-password" and autocomplete="username" are required for frictionless credential manager logins.',
          'E-commerce tokens include cc-name, cc-number, cc-exp, cc-csc, and address-line1.'
        ],
        keyTakeaways: [
          'Always use autocomplete="one-time-code" on 2FA SMS verification inputs.',
          'Use autocomplete="new-password" on registration and password reset forms.',
          'Supply full autocomplete tokens on checkout forms to maximize conversion rates.',
          'Avoid autocomplete="off" on login forms (anti-pattern that frustrates users).'
        ],
        codeSample: {
          title: 'High-Conversion Checkout & Authentication Form',
          description: 'Leveraging standardized autocomplete tokens for biometric managers.',
          language: 'html',
          code: `<form class="checkout-form">
  <!-- 1. Identity & Credentials -->
  <label for="user-email">Email:</label>
  <input type="email" id="user-email" name="email" autocomplete="username" required />

  <!-- 2. Two-Factor Authentication with SMS Autofill -->
  <label for="otp-code">SMS 2FA Code:</label>
  <input 
    type="text" 
    id="otp-code" 
    name="otp" 
    inputmode="numeric" 
    autocomplete="one-time-code" 
    placeholder="Tap SMS code on keyboard" 
    required 
  />

  <!-- 3. Payment Autofill Tokens -->
  <label for="card-num">Card Number:</label>
  <input type="text" id="card-num" name="cardnumber" autocomplete="cc-number" required />

  <label for="card-exp">Exp Date (MM/YY):</label>
  <input type="text" id="card-exp" name="exp-date" autocomplete="cc-exp" required />

  <label for="card-cvc">CVC:</label>
  <input type="text" id="card-cvc" name="cvc" autocomplete="cc-csc" required />
</form>`
        },
        quiz: [
          {
            id: 'auto-q1',
            question: 'What does `autocomplete="one-time-code"` do on a mobile device when an SMS verification text arrives?',
            options: [
              'It deletes the SMS text',
              'It instructs the operating system keyboard (iOS / Android) to display the incoming verification code directly on the keyboard bar for one-tap entry',
              'It sends an email to the server',
              'It closes the browser window'
            ],
            correctIndex: 1,
            explanation: 'autocomplete="one-time-code" enables native OS keyboards to automatically detect incoming 2FA SMS messages and offer a one-tap autofill suggestion.'
          }
        ],
        badgeReward: '⚡ Autofill Vanguard'
      }
    ]
  },
  {
    id: 'ch-media-and-performance',
    number: 4,
    title: 'Media, Responsive Images & Performance',
    subtitle: '<picture>, Art Direction, srcset, AVIF/WebP, loading="lazy" & WebVTT',
    description: 'Images and video account for 75% of web page weight. Master responsive image art direction with <picture>, DPR pixel density switching with srcset/sizes, next-gen AVIF/WebP compression ladders, native lazy loading, and WebVTT video captions.',
    level: 'Advanced',
    iconName: 'Cpu',
    color: '#C2410C',
    gradient: 'from-orange-800/20 via-amber-800/10 to-transparent',
    imageUrl: '/images/taggy-ch4-responsive-media.jpg',
    topics: [
      {
        id: 'responsive-images-picture-art-direction',
        title: 'Responsive Images with <picture> & Art Direction',
        subtitle: 'Art Direction, Media Queries, Dark Mode Crops & Format Fallbacks',
        chapterId: 'ch-media-and-performance',
        imageUrl: '/images/taggy-ch4-responsive-media.jpg',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Art direction means changing the actual composition or crop of an image depending on viewport size or user preferences. Learn how <picture> with <source media="..."> delivers tight square crops to mobile screens and wide cinematic landscapes to desktops.',
        realWorldScenarioTitle: 'Cinematic Billboard vs Smartphone Portrait Poster',
        realWorldScenarioDescription: 'A movie advertisement. On a highway billboard (desktop widescreen), the actor is flanked by a wide panoramic cityscape. If you shrink that exact photo onto a phone screen, the actor’s face becomes a tiny unreadable speck. Art direction displays a tight headshot crop on mobile and the panoramic crop on desktop.',
        mentalModelAnalogy: '<picture> is an art gallery director with multiple frames. Depending on the visitor’s viewing distance and ambient room light (dark mode), the director swaps out the painting for the optimal version.',
        underTheHoodNotes: [
          '<picture> evaluates <source> tags from top to bottom; the first source whose media query matches is chosen.',
          'The inner <img> tag is required and acts as the actual rendered DOM node (styles applied to <img>, not <picture>).',
          '(prefers-color-scheme: dark) inside <source media="..."> lets you swap diagrams for dark mode without JavaScript.',
          '<picture> prevents the browser from downloading multiple image files: exactly one matching source is requested.'
        ],
        keyTakeaways: [
          'Use <picture> when you need Art Direction (different crops on mobile vs desktop).',
          'Always include an <img> inside <picture> as the fallback and rendering element.',
          'Leverage (prefers-color-scheme: dark) to serve dark-themed illustrations natively.',
          'Apply CSS styles (width, border-radius) directly to the <img> element.'
        ],
        codeSample: {
          title: 'Art Direction and Dark Mode Switching with <picture>',
          description: 'Serving mobile crops and dark mode diagrams natively in HTML.',
          language: 'html',
          code: `<picture class="hero-image">
  <!-- 1. Dark Mode User Preference -->
  <source 
    media="(prefers-color-scheme: dark)" 
    srcset="architecture-dark.avif" 
    type="image/avif" 
  />

  <!-- 2. Mobile Art Direction: Tight Portrait Crop -->
  <source 
    media="(max-width: 640px)" 
    srcset="hero-square-crop.webp" 
    type="image/webp" 
  />

  <!-- 3. Desktop Widescreen Cinematic Landscape -->
  <source 
    media="(min-width: 641px)" 
    srcset="hero-widescreen.avif" 
    type="image/avif" 
  />

  <!-- 4. Universal Fallback <img> Tag -->
  <img 
    src="hero-fallback.jpg" 
    alt="Platform architectural workflow overview" 
    width="1200" 
    height="675" 
    loading="lazy" 
    decoding="async" 
  />
</picture>`
        },
        quiz: [
          {
            id: 'pic-q1',
            question: 'What is the primary architectural purpose of "Art Direction" with `<picture>` over standard `srcset`?',
            options: [
              'To speed up CSS animations',
              'To serve completely different image crops or aspect ratios tailored to different screen sizes or device modes (e.g. tight portrait on phone, panoramic on desktop)',
              'To encrypt images for copyright protection',
              'To convert SVG to PNG'
            ],
            correctIndex: 1,
            explanation: 'Art direction refers to altering the actual visual composition, crop, or aspect ratio of an image for different viewing conditions, which is the primary reason to use <picture> over standard <img> srcset.'
          }
        ],
        badgeReward: '🖼️ Art Director'
      },
      {
        id: 'srcset-sizes-resolution-switching',
        title: 'Resolution Switching with srcset & sizes',
        subtitle: 'DPR (2x/3x Retina Displays), w-Descriptors & Browser Slot Calculation',
        chapterId: 'ch-media-and-performance',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Serving a 4K image to a mobile phone wastes mobile data; serving an 800px image to a 5K iMac looks blurry. Master srcset with width descriptors (1200w, 800w, 400w) and the sizes attribute so the browser downloads the exact optimal pixel density file.',
        realWorldScenarioTitle: 'Clothing Tailor Sizing Chart',
        realWorldScenarioDescription: 'Buying a suit. Instead of the store guessing your size, you provide your height and arm length (sizes="50vw"). The warehouse inventory catalog (srcset) looks up the exact tailor-fitted suit (800w) that fits you without dragging on the floor or suffocating your shoulders.',
        mentalModelAnalogy: 'srcset is a restaurant menu with 3 portion sizes (small, medium, large). sizes tells the waiter how hungry you are based on the table width. The browser (the waiter) picks the most economical meal.',
        underTheHoodNotes: [
          'Width descriptors (e.g. 800w) tell the browser the intrinsic pixel width of the file before downloading.',
          'sizes tells the browser the layout width of the image slot before CSS has even finished downloading!',
          'The browser calculates: (Slot Layout Width) × (Device Pixel Ratio) to pick the closest matching srcset candidate.',
          'Enables users on 3x Retina iPhones to receive crisp high-density images, while slow 3G devices receive smaller files.'
        ],
        keyTakeaways: [
          'Never use <picture> if you only need resolution switching; use <img> with srcset and sizes.',
          'Always specify sizes accurately (e.g., sizes="(max-width: 768px) 100vw, 50vw").',
          'Always provide width and height attributes to prevent Cumulative Layout Shift (CLS).',
          'Never hardcode pixel units in sizes without a responsive media query.'
        ],
        codeSample: {
          title: 'Resolution Switching with srcset and sizes',
          description: 'Optimal image selection across 1x, 2x Retina, and variable screen sizes.',
          language: 'html',
          code: `<img
  src="photo-800.jpg"
  srcset="
    photo-400.webp  400w,
    photo-800.webp  800w,
    photo-1200.webp 1200w,
    photo-1600.webp 1600w
  "
  sizes="
    (max-width: 640px) 100vw,
    (max-width: 1024px) 50vw,
    800px
  "
  alt="Modern cloud data center server rack"
  width="800"
  height="450"
  loading="lazy"
  decoding="async"
/>`
        },
        quiz: [
          {
            id: 'src-q1',
            question: 'Why must the `sizes` attribute be provided when using width descriptors (`400w`, `800w`) in `srcset`?',
            options: [
              'To tell CSS what color to render the image',
              'Because the browser parses HTML and starts downloading images before CSS is parsed; sizes tells the browser the layout slot size so it can pick the correct image resolution immediately',
              'To compress the JPEG file on the fly',
              'It is optional and never needed'
            ],
            correctIndex: 1,
            explanation: 'Browsers use speculative pre-parsers that download images before external CSS stylesheets are downloaded. sizes informs the pre-parser of the expected layout width so it can calculate the right file to fetch.'
          }
        ],
        badgeReward: '📐 Resolution Engineer'
      },
      {
        id: 'next-gen-formats-avif-webp-compression',
        title: 'Next-Gen Image Formats: AVIF & WebP Fallbacks',
        subtitle: '60% Bandwidth Savings, Modern Codecs & Format Ladders',
        chapterId: 'ch-media-and-performance',
        level: 'Advanced',
        estimatedMinutes: 8,
        summary: 'AVIF (AV1 Image File Format) and WebP deliver dramatic file size reductions over legacy JPEG and PNG while preserving high fidelity, transparency, and HDR color. Master format fallback ladders in <picture> to safely serve next-gen formats to modern browsers.',
        realWorldScenarioTitle: 'High-Speed Hyperloop Freight vs Steam Locomotive',
        realWorldScenarioDescription: 'Shipping a 10-ton container of freight. Traditional JPEG is a 1990s diesel freight train: heavy and slow. AVIF is an ultra-modern aerodynamic vacuum hyperloop: it compresses the exact same cargo down to 3 tons with zero loss of quality.',
        mentalModelAnalogy: 'A format ladder is an automatic upgrade negotiator. The browser asks: "Can you speak AVIF?" If yes, deliver the 30KB file. If not: "Can you speak WebP?" (45KB). If not: fall back to 100KB JPEG.',
        underTheHoodNotes: [
          'AVIF uses AV1 video keyframe compression, achieving up to 50% smaller files than JPEG at identical visual quality.',
          'WebP is universally supported across 98%+ of global browsers and supports alpha transparency with lossy compression.',
          'type="image/avif" on a <source> tag allows browsers that support AVIF to download it, while others cleanly skip to the next source.',
          'Never serve uncompressed PNGs for photographic content; convert to AVIF/WebP.'
        ],
        keyTakeaways: [
          'Place modern formats first in <picture>: AVIF ➔ WebP ➔ JPEG.',
          'AVIF supports 10-bit and 12-bit HDR wide color gamuts.',
          'WebP delivers superior transparency compression compared to bulky PNGs.',
          'Automate image conversion in your build pipeline using Vite plugins or Sharp.'
        ],
        codeSample: {
          title: 'Next-Gen AVIF & WebP Format Ladder',
          description: 'A bulletproof image fallback ladder serving AVIF to modern browsers.',
          language: 'html',
          code: `<picture>
  <!-- 1. Ultra-high efficiency AVIF (Smallest payload) -->
  <source srcset="product-shot.avif" type="image/avif" />

  <!-- 2. Universal Modern WebP (Second priority) -->
  <source srcset="product-shot.webp" type="image/webp" />

  <!-- 3. Legacy JPEG Fallback for Older Browsers -->
  <img 
    src="product-shot.jpg" 
    alt="Studio photography of hardware controller" 
    width="800" 
    height="600" 
    loading="lazy" 
  />
</picture>`
        },
        quiz: [
          {
            id: 'avif-q1',
            question: 'In what order should image formats be declared inside a `<picture>` element?',
            options: [
              'JPEG first, then WebP, then AVIF',
              'AVIF first (highest compression), followed by WebP, with legacy JPEG/PNG in the inner `<img>` fallback',
              'Alphabetical order only',
              'PNG must always be the first source'
            ],
            correctIndex: 1,
            explanation: 'Browsers choose the first <source> they support. Declaring AVIF first, followed by WebP, and ending with JPEG ensures modern browsers receive the highest compression format.'
          }
        ],
        badgeReward: '⚡ Codec Commander'
      },
      {
        id: 'native-lazy-loading-fetchpriority',
        title: 'Native Lazy Loading, Decoding & fetchpriority',
        subtitle: 'loading="lazy", decoding="async", fetchpriority="high" & LCP Optimization',
        chapterId: 'ch-media-and-performance',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Crush Google Core Web Vitals (LCP & CLS): learn why loading="lazy" on below-the-fold images saves megabytes of bandwidth, why you must NEVER lazy load your hero image, and how fetchpriority="high" accelerates Largest Contentful Paint.',
        realWorldScenarioTitle: 'VIP Express Baggage Handling vs Cargo Hold',
        realWorldScenarioDescription: 'An airplane flight. The pilot flight gear and first-class luggage are marked "High Priority" (fetchpriority="high") and loaded immediately into the cabin. General freight cargo is deferred (loading="lazy") until passengers have boarded. If you accidentally lazy-loaded the pilot flight gear, the plane cannot take off!',
        mentalModelAnalogy: 'loading="lazy" tells the browser: "Don’t download this image until the user scrolls within 500px of it." fetchpriority="high" tells the browser: "Download this hero image immediately before stylesheets and fonts."',
        underTheHoodNotes: [
          'loading="lazy" is built natively into modern browser engines, calculating viewport scroll thresholds with zero JavaScript IntersectionObservers.',
          'Lazy loading your Largest Contentful Paint (LCP) hero image degrades web performance audits by 500ms+ (severe anti-pattern!).',
          'fetchpriority="high" bumps the network request priority above lower-priority scripts and background images.',
          'decoding="async" moves image pixel decompression off the main browser thread, preventing dropped frames during scroll.'
        ],
        keyTakeaways: [
          'Always add loading="lazy" to all below-the-fold images.',
          'NEVER add loading="lazy" to your top hero image or logo.',
          'Add fetchpriority="high" to your primary LCP hero image.',
          'Always specify explicit width and height attributes to eliminate Cumulative Layout Shift (CLS).'
        ],
        codeSample: {
          title: 'Core Web Vitals Optimization for Hero & Below-the-Fold Images',
          description: 'Optimizing LCP hero images with fetchpriority and lazy loading footer images.',
          language: 'html',
          code: `<!-- 1. HERO IMAGE (Above the Fold) - OPTIMIZED FOR LCP -->
<img 
  src="hero-banner.avif" 
  alt="Main platform dashboard preview" 
  width="1200" 
  height="600" 
  fetchpriority="high" 
  decoding="sync" 
/>
<!-- ⚠️ NEVER put loading="lazy" on the hero image! -->

<!-- 2. BELOW THE FOLD IMAGE - LAZY LOADED -->
<img 
  src="customer-testimonials.webp" 
  alt="Customer rating logos" 
  width="800" 
  height="400" 
  loading="lazy" 
  decoding="async" 
/>`
        },
        quiz: [
          {
            id: 'lazy-q1',
            question: 'Why is putting `loading="lazy"` on your main hero image considered a critical Core Web Vitals anti-pattern?',
            options: [
              'It corrupts the image data',
              'It forces the browser to delay downloading the hero image until after layout calculation, significantly delaying the Largest Contentful Paint (LCP) metric',
              'It causes the page to crash in Safari',
              'It disables dark mode'
            ],
            correctIndex: 1,
            explanation: 'The hero image is usually the Largest Contentful Paint (LCP) element. Adding loading="lazy" delays the network request until layout is complete, directly damaging your site performance scores.'
          }
        ],
        badgeReward: '🏎️ Vitals Turbo'
      },
      {
        id: 'html5-video-audio-webvtt-subtitles',
        title: 'HTML5 Video, Audio & Accessible WebVTT Captions',
        subtitle: '<video>, <audio>, <track kind="subtitles">, Codec Fallbacks & Autoplay Policies',
        chapterId: 'ch-media-and-performance',
        level: 'Advanced',
        estimatedMinutes: 8,
        summary: 'Deliver professional media without third-party iframe trackers: master <video> and <audio> with MP4/WebM codec fallbacks, poster frames, and accessible multi-language captions using WebVTT (<track kind="subtitles">).',
        realWorldScenarioTitle: 'International Film Festival Translation Subtitles',
        realWorldScenarioDescription: 'A cinema screening an international film. Rather than hard-baking subtitles into the physical video tape (which ruins translation for other countries), the projector synchronizes external timed subtitle text files (WebVTT .vtt). Viewers can toggle English, Spanish, or Japanese captions on the fly.',
        mentalModelAnalogy: '<video> is the film projector. <source> are the available film reels (MP4, WebM). <track> is the multilingual caption translator reading timed text cues from a WebVTT file.',
        underTheHoodNotes: [
          'Modern browsers require the muted attribute before allowing autoplay: <video autoplay muted playsinline>.',
          'playsinline prevents iPhones from force-opening the native fullscreen player, keeping videos inline.',
          '<track kind="subtitles" src="captions.vtt" srclang="en" label="English"> provides accessible closed captions.',
          'WebVTT (Web Video Text Tracks) uses timestamped text blocks: 00:00:01.000 --> 00:00:04.000.'
        ],
        keyTakeaways: [
          'Always supply muted when using autoplay; unmuted autoplay is blocked by all major browsers.',
          'Always include playsinline for seamless iOS mobile video playback.',
          'Include at least one accessible <track kind="subtitles"> or <track kind="captions"> for accessibility compliance.',
          'Provide a poster="thumbnail.webp" image to prevent layout shifts while the video metadata loads.'
        ],
        codeSample: {
          title: 'Accessible HTML5 Video with WebVTT Captions',
          description: 'A multi-source video player with accessible English and Spanish subtitles.',
          language: 'html',
          code: `<video 
  controls 
  preload="metadata" 
  poster="/assets/video-poster.webp" 
  width="800" 
  height="450"
  playsinline
>
  <!-- 1. Codec Source Fallbacks -->
  <source src="keynote.webm" type="video/webm; codecs=vp9,opus" />
  <source src="keynote.mp4" type="video/mp4; codecs=hvc1" />

  <!-- 2. WebVTT Accessible Timed Captions -->
  <track 
    kind="subtitles" 
    src="captions-en.vtt" 
    srclang="en" 
    label="English Subtitles" 
    default 
  />
  <track 
    kind="subtitles" 
    src="captions-es.vtt" 
    srclang="es" 
    label="Subtítulos en Español" 
  />

  <p>Your browser does not support HTML5 video. <a href="keynote.mp4">Download video</a>.</p>
</video>`
        },
        quiz: [
          {
            id: 'vid-q1',
            question: 'Why will browsers block an HTML5 video with `autoplay` from playing automatically unless `muted` is also specified?',
            options: [
              'Because audio takes too much bandwidth',
              'Browser user experience and accessibility policies strictly block unprompted loud audio from disturbing users upon opening a webpage',
              'Because WebM does not support audio',
              'Because of copyright laws'
            ],
            correctIndex: 1,
            explanation: 'Modern browsers enforce strict autoplay policies to prevent disruptive audio playback. Videos can only autoplay if muted is set, or after explicit user gesture interaction.'
          }
        ],
        badgeReward: '🎬 Media Producer'
      }
    ]
  },
  {
    id: 'ch-accessibility-aria',
    number: 5,
    title: 'Web Accessibility (a11y) & WAI-ARIA Standards',
    subtitle: 'The Accessibility Tree, First Rule of ARIA, aria-live & Keyboard Traps',
    description: 'Build websites accessible to all 8 billion humans: understand how the browser computes the Accessibility Tree, master the First Rule of ARIA, manage dynamic announcements with aria-live regions, and orchestrate keyboard focus navigation.',
    level: 'Advanced',
    iconName: 'Shield',
    color: '#9A3412',
    gradient: 'from-orange-900/20 via-amber-900/10 to-transparent',
    imageUrl: '/images/taggy-ch5-accessibility-tree.jpg',
    topics: [
      {
        id: 'accessibility-tree-and-first-rule-of-aria',
        title: 'The Accessibility Tree & The First Rule of ARIA',
        subtitle: 'Accessible Name Computation (accname), Native Semantics vs ARIA Overuse',
        chapterId: 'ch-accessibility-aria',
        imageUrl: '/images/taggy-ch5-accessibility-tree.jpg',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Assistive software (screen readers, braille displays) never inspect raw CSS pixels: they read the Accessibility Tree (a11y tree). Master the Accessible Name Computation algorithm (accname) and learn why the First Rule of ARIA states: "If you can use native HTML, do not write ARIA."',
        realWorldScenarioTitle: 'Airport Braille Signage vs Cardboard Paper Note',
        realWorldScenarioDescription: 'An airport terminal. The architect could install an authentic tactile Braille door sign (<button>). Or they could stick a blank piece of paper on the wall and hire an intern with a megaphone to shout every time someone walks past (aria-role on a div). Native buttons have built-in keyboard events, focus states, and screen reader roles.',
        mentalModelAnalogy: 'The First Rule of ARIA: Don’t use ARIA when native HTML can do the job. A <button> has keyboard support, spacebar activation, and accessible roles built in. A <div role="button"> requires 40 lines of JavaScript to match it.',
        underTheHoodNotes: [
          'The browser converts the DOM tree into an Accessibility Tree containing roles, states, properties, and computed accessible names.',
          'Accessible Name Computation (accname) inspects: aria-labelledby ➔ aria-label ➔ native text content ➔ title attribute.',
          'Adding role="button" to a <div> does NOT give it keyboard accessibility (Tab focus or Enter/Space click events).',
          'ARIA can hide elements from screen readers using aria-hidden="true" (ideal for decorative icons).'
        ],
        keyTakeaways: [
          'Follow the First Rule of ARIA: Always prefer native HTML tags (<button>, <dialog>, <nav>) over ARIA roles.',
          'Never add role="button" to a <div> when you can write <button>.',
          'Use aria-label only when an element lacks visible text (e.g., an icon-only button).',
          'Use aria-hidden="true" on purely decorative graphics and icons.'
        ],
        codeSample: {
          title: 'Native Semantics vs Fragile ARIA Anti-Pattern',
          description: 'Comparing accessible native HTML against an over-engineered div soup.',
          language: 'html',
          code: `<!-- ❌ ANTI-PATTERN: Fragile Div Soup with Fake ARIA -->
<!-- Missing tabindex, missing Enter key, missing Space key, missing disabled state! -->
<div role="button" onclick="checkout()" class="fake-btn">
  Checkout
</div>

<!-- ✅ SENIOR BEST PRACTICE: Native HTML5 Button -->
<!-- Has built-in Tab focus, Space/Enter click events, and a11y role out of the box! -->
<button type="button" class="real-btn" onclick="checkout()">
  Checkout
</button>

<!-- Accessible Icon-Only Button -->
<button type="button" aria-label="Close dialog window" class="icon-btn">
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
    <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2"/>
  </svg>
</button>`
        },
        quiz: [
          {
            id: 'aria-q1',
            question: 'What is the official "First Rule of ARIA" documented by the W3C?',
            options: [
              'Add ARIA attributes to every single HTML element on the page',
              'If you can use a native HTML element or attribute with the semantics and behavior you require, then do so instead of re-purposing an element and adding ARIA',
              'ARIA must only be used in JavaScript frameworks',
              'Never use ARIA under any circumstances'
            ],
            correctIndex: 1,
            explanation: 'The First Rule of ARIA emphasizes that native HTML5 elements (<button>, <details>, <input>) have built-in accessibility, keyboard handling, and roles. Adding ARIA to non-semantic elements is fragile and error-prone.'
          }
        ],
        badgeReward: '🌐 a11y Evangelist'
      },
      {
        id: 'landmarks-and-aria-roles',
        title: 'Landmarks & Navigation Roles for Screen Readers',
        subtitle: 'role="banner|navigation|main|complementary|contentinfo" & Region Labelling',
        chapterId: 'ch-accessibility-aria',
        level: 'Advanced',
        estimatedMinutes: 8,
        summary: 'Blind and low-vision users navigate websites by opening their screen reader Rotor Menu (VoiceOver, NVDA, JAWS) to browse Landmark Regions. Learn how HTML5 landmarks map to ARIA roles and how to label multiple navigations using aria-label.',
        realWorldScenarioTitle: 'Shopping Mall Directory Map & Wayfinding Beacons',
        realWorldScenarioDescription: 'An enormous multi-story shopping mall. Overhead illuminated signs indicate "Main Plaza" (main), "Food Court" (navigation 1), "Restrooms" (complementary), and "Emergency Exit" (banner). Without these signs, shoppers are forced to walk into every single store just to find the exit.',
        mentalModelAnalogy: 'Landmarks are the geopolitical continents on a globe. Screen reader users don’t read every single pixel sequentially; they jump straight to the "Main" continent or "Navigation" continent with a single keystroke.',
        underTheHoodNotes: [
          '<header> at body level maps to role="banner".',
          '<nav> maps to role="navigation". When multiple <nav> elements exist, distinguish them with aria-label="Main" and aria-label="Footer".',
          '<main> maps to role="main".',
          '<aside> maps to role="complementary".',
          '<footer> at body level maps to role="contentinfo".'
        ],
        keyTakeaways: [
          'Differentiate multiple <nav> elements with aria-label="Primary" and aria-label="Breadcrumb".',
          'Avoid wrapping the entire page in a generic <div> that breaks landmark discovery.',
          'Ensure all primary page content lives inside a landmark (no orphan content).',
          'Test landmark navigation in screen readers by opening the Landmark rotor (Cmd+F5 or Insert+F7).'
        ],
        codeSample: {
          title: 'Proper Landmark Architecture with Disambiguated Navigation',
          description: 'Multi-landmark document with differentiated aria-label attributes.',
          language: 'html',
          code: `<!-- Banner Landmark -->
<header>
  <div class="brand">HTMLverse</div>

  <!-- Primary Site Nav -->
  <nav aria-label="Primary Navigation">
    <ul>
      <li><a href="/docs">Docs</a></li>
      <li><a href="/showcase">Showcase</a></li>
    </ul>
  </nav>
</header>

<!-- Main Landmark -->
<main id="main">
  <!-- Breadcrumb Nav (Differentiated by aria-label) -->
  <nav aria-label="Breadcrumbs">
    <ol>
      <li><a href="/">Home</a></li>
      <li><a href="/docs" aria-current="page">Docs</a></li>
    </ol>
  </nav>

  <article>
    <h1>Landmark Engineering</h1>
  </article>
</main>

<!-- Contentinfo Landmark -->
<footer>
  <nav aria-label="Legal Navigation">
    <ul>
      <li><a href="/privacy">Privacy</a></li>
    </ul>
  </nav>
</footer>`
        },
        quiz: [
          {
            id: 'land-q1',
            question: 'If a webpage has two `<nav>` elements (one in header and one in footer), what should you do to assist screen reader users?',
            options: [
              'Delete one of the navigation tags',
              'Provide unique labels using `aria-label` (e.g. `aria-label="Main Navigation"` and `aria-label="Footer Links"`) so users can distinguish them in the rotor menu',
              'Set tabindex="-1" on the footer navigation',
              'Convert the footer navigation into a table'
            ],
            correctIndex: 1,
            explanation: 'When multiple navigation landmarks exist, screen readers announce "Navigation" twice. Adding aria-label="Main Navigation" and aria-label="Footer Navigation" allows blind users to identify their intended destination immediately.'
          }
        ],
        badgeReward: '🧭 Landmark Navigator'
      },
      {
        id: 'aria-live-regions-polite-assertive',
        title: 'Live Regions: aria-live="polite" vs "assertive"',
        subtitle: 'Dynamic Screen Reader Announcements, aria-atomic & Notification Toasts',
        chapterId: 'ch-accessibility-aria',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'When a web app updates content asynchronously (like a toast notification, form error, or stock ticker), sighted users see the visual change, but blind users hear nothing! Master aria-live="polite" and aria-live="assertive" to announce dynamic updates.',
        realWorldScenarioTitle: 'Flight Delay Airport Intercom Announcement',
        realWorldScenarioDescription: 'An airport boarding gate. A routine announcement ("Boarding Group B may now proceed") plays gently between music tracks (aria-live="polite"). An emergency announcement ("Fire in Terminal 2, evacuate immediately") cuts off all ongoing audio instantly (aria-live="assertive").',
        mentalModelAnalogy: 'aria-live="polite" raises its hand and waits for the screen reader to finish reading the current sentence before speaking. aria-live="assertive" interrupts whatever the screen reader is saying right now.',
        underTheHoodNotes: [
          'The live region element MUST exist in the DOM on initial page load; inserting a brand-new element with aria-live dynamically is often ignored by screen reader software.',
          'aria-live="polite" queues announcements until the user pauses typing or the reader is idle.',
          'aria-live="assertive" interrupts speech immediately: reserve strictly for emergency warnings, timer expirations, or critical validation failures.',
          'aria-atomic="true" instructs the screen reader to read the entire live region contents, not just the changed text fragment.'
        ],
        keyTakeaways: [
          'Place a permanent <div aria-live="polite" aria-atomic="true" class="sr-only"> in your base layout.',
          'Inject notification messages into this container to announce status updates.',
          'Use assertive only for critical time-sensitive alerts (e.g. session timeout in 60s).',
          'role="status" is semantic shorthand for aria-live="polite"; role="alert" is shorthand for aria-live="assertive".'
        ],
        codeSample: {
          title: 'Dynamic Toast Notification Announcer with Live Regions',
          description: 'A permanent live region that reliably announces async state changes.',
          language: 'html',
          code: `<!-- 1. Permanent Live Region in Base HTML (Hidden visually) -->
<div 
  id="a11y-announcer" 
  role="status" 
  aria-live="polite" 
  aria-atomic="true" 
  class="sr-only"
></div>

<!-- 2. Action Button -->
<button onclick="addToCart('Enterprise Architecture Guide')">
  Add to Cart
</button>

<script>
function addToCart(itemName) {
  // Visual toast UI appears...
  showVisualToast(itemName + ' added to shopping cart');

  // Accessible voice announcement triggered!
  const announcer = document.getElementById('a11y-announcer');
  announcer.textContent = ''; // Clear previous message
  setTimeout(() => {
    announcer.textContent = itemName + ' added to your shopping cart.';
  }, 50);
}
</script>

<style>
/* CSS class that hides elements visually while preserving screen reader access */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
</style>`
        },
        quiz: [
          {
            id: 'live-q1',
            question: 'When should `aria-live="assertive"` be used instead of `aria-live="polite"`?',
            options: [
              'On standard button clicks',
              'Strictly for critical, time-sensitive emergency alerts that require immediate user attention (like session timeouts or server errors) because it interrupts the screen reader mid-sentence',
              'On all image alt tags',
              'Never; assertive is deprecated'
            ],
            correctIndex: 1,
            explanation: 'aria-live="assertive" interrupts speech immediately. Overusing it is disorienting and frustrating for blind users, so it should be reserved strictly for critical, urgent alerts.'
          }
        ],
        badgeReward: '📢 Live Announcer'
      },
      {
        id: 'keyboard-navigation-and-focus-management',
        title: 'Keyboard Navigation, Focus Management & The inert Attribute',
        subtitle: 'The inert Attribute, tabindex="0" vs "-1", Skip Links & Focus Containment',
        chapterId: 'ch-accessibility-aria',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Millions of power users, motor-impaired individuals, and blind engineers navigate solely with a keyboard. Master tabindex="0" (adding custom elements to natural tab order), tabindex="-1" (programmatic focus via element.focus()), Skip-to-Content links, and the native HTML inert attribute—the 2026 standard for completely locking background DOM trees during active modals and off-canvas drawers.',
        realWorldScenarioTitle: 'Wheelchair Ramp, Elevator Keycards & The inert Airlock',
        realWorldScenarioDescription: 'An office building entrance. A revolving door without an elevator ramp blocks wheelchair users entirely. A "Skip to Main Content" link is an express elevator directly to the conference room. When a confidential meeting occurs in an off-canvas room, the entire rest of the building is sealed behind a soundproof barrier (inert)—nobody outside can hear, click, or tab into it.',
        mentalModelAnalogy: 'tabindex="0" invites an element to the Tab parade. tabindex="-1" gives it a VIP programmatic keycard. The inert attribute is a freeze ray: it turns an entire section of your HTML completely untouchable and invisible to screen readers until unfrozen.',
        underTheHoodNotes: [
          'The native HTML inert boolean attribute completely removes an element and its children from both user interactions (clicks, keyboard focus) and the Accessibility Tree.',
          'Setting <main inert> or element.inert = true eliminates hundreds of lines of fragile focus-trap libraries and replaces manual aria-hidden="true" toggling.',
          'Never use positive tabindex (e.g. tabindex="1", "5"): it disrupts natural DOM tab order and creates disorienting navigation jumps.',
          'Skip Links (<a href="#main" class="skip-link">Skip to Content</a>) let keyboard users bypass repetitive navigation menus.',
          'tabindex="-1" allows non-interactive elements to receive programmatic focus after modal closure or route transitions.',
          'Ensure :focus-visible outlines are prominent; never write :focus { outline: none; } without a custom visible indicator.'
        ],
        keyTakeaways: [
          'Use the native inert attribute on background containers whenever an off-canvas drawer or custom modal is open.',
          'Never use positive tabindex (> 0); it causes severe focus order bugs.',
          'Use tabindex="0" only when creating custom interactive widgets.',
          'Use tabindex="-1" for programmatically focused target containers.',
          'Always provide a visible Skip-to-Content link as the first child of <body>.'
        ],
        codeSample: {
          title: 'Native inert Attribute & Accessible Focus Containment',
          description: 'Using inert to freeze background content for an off-canvas drawer, plus Skip Links.',
          language: 'html',
          code: `<body>
  <!-- 1. Skip Link: Slides into view on Tab focus -->
  <a href="#main-content" class="skip-link">Skip to Main Content ↵</a>

  <!-- 2. Main Page Content: Marked INERT when drawer is open! -->
  <!-- Screen readers and Tab keys CANNOT enter here while inert is active! -->
  <div id="page-wrapper" inert>
    <header>
      <button onclick="toggleDrawer(true)">Open Mobile Drawer</button>
    </header>
    <main id="main-content" tabindex="-1">
      <h1>Dashboard Content</h1>
      <p>Background content frozen by native HTML inert attribute.</p>
    </main>
  </div>

  <!-- 3. Active Off-Canvas Drawer (Non-inert) -->
  <aside id="side-drawer" role="dialog" aria-modal="true" aria-label="Navigation Drawer">
    <button onclick="toggleDrawer(false)">Close Drawer (Esc)</button>
    <nav>
      <a href="/profile">Profile</a>
      <a href="/settings">Settings</a>
    </nav>
  </aside>
</body>

<script>
function toggleDrawer(open) {
  const page = document.getElementById('page-wrapper');
  // Toggle the native inert attribute!
  page.inert = open;
}
</script>

<style>
/* Elements inside [inert] are automatically ignored by pointer and keyboard */
[inert] {
  opacity: 0.5;
  pointer-events: none;
  user-select: none;
}
.skip-link:focus {
  top: 1rem;
  outline: 3px solid #fff;
}
</style>`
        },
        quiz: [
          {
            id: 'foc-q1',
            question: 'What happens when you add the native `inert` boolean attribute to an HTML container (`<div inert>`)?',
            options: [
              'It encrypts all text inside the element with AES-256',
              'It completely disables clicks, prevents keyboard Tab focus to all children, and removes the entire subtree from the Accessibility Tree',
              'It sets CSS display: none',
              'It reloads the webpage'
            ],
            correctIndex: 1,
            explanation: 'The native HTML `inert` attribute tells the browser to treat the entire subtree as non-interactive: pointer events are disabled, keyboard navigation skips all children, and assistive technologies (screen readers) completely ignore it.'
          }
        ],
        badgeReward: '⌨️ Focus Tactician'
      }
    ]
  },
  {
    id: 'ch-head-seo-social',
    number: 6,
    title: 'HTML <head>, Metadata, SEO & Social Graph',
    subtitle: 'Viewport, Open Graph, Twitter Cards, JSON-LD Structured Data & Resource Hints',
    description: 'Transform your web page into a high-visibility social and search engine asset: master the viewport meta tag, Open Graph protocol (<meta property="og:...">), JSON-LD Schema.org rich snippets, and resource hints (preload, preconnect, dns-prefetch).',
    level: 'Advanced',
    iconName: 'Compass',
    color: '#7C2D12',
    gradient: 'from-orange-950/20 via-amber-950/10 to-transparent',
    imageUrl: '/images/taggy-ch6-seo-speculation-rules.jpg',
    topics: [
      {
        id: 'critical-head-architecture-viewport',
        title: 'The Critical <head> Architecture & Viewport Meta',
        subtitle: 'meta charset, viewport width=device-width, theme-color & Canonical URLs',
        chapterId: 'ch-head-seo-social',
        level: 'Advanced',
        estimatedMinutes: 8,
        summary: 'The <head> element contains machine-readable instructions that dictate how the browser renders the page. Master charset="utf-8" placement (must be within first 1024 bytes), responsive viewport scaling, mobile browser theme-color, and canonical link deduplication.',
        realWorldScenarioTitle: 'Smartphone Viewport Scaling & Browser Bar Tinting',
        realWorldScenarioDescription: 'Opening a website on an iPhone. Without <meta name="viewport" content="width=device-width, initial-scale=1.0">, the phone assumes the website is a 1998 desktop page and shrinks the entire layout down to micro-text size. With the viewport tag, the mobile browser renders responsive CSS cleanly at 100% scale.',
        mentalModelAnalogy: 'The <head> is the control room of the document. The visitor never directly sees it, but it controls the radar, the window tinting (theme-color), the language dictionary (charset), and the camera lens zoom (viewport).',
        underTheHoodNotes: [
          '<meta charset="UTF-8"> MUST appear within the first 1024 bytes of the HTML document to prevent character-encoding sniffing attacks.',
          'width=device-width sets the layout viewport width to the physical device screen width in CSS pixels.',
          '<meta name="theme-color" content="#431407"> tints the browser address bar on mobile Chrome and Safari to match your brand.',
          '<link rel="canonical" href="..."> instructs search engines which URL is the authoritative master copy, preventing duplicate content SEO penalties.'
        ],
        keyTakeaways: [
          'Always put <meta charset="UTF-8"> as the very first child of <head>.',
          'Always include <meta name="viewport" content="width=device-width, initial-scale=1.0">.',
          'Never use user-scalable=no or maximum-scale=1.0 (anti-pattern that prevents visually impaired users from zooming).',
          'Specify a canonical URL (<link rel="canonical">) on every single public page.'
        ],
        codeSample: {
          title: 'Production <head> Skeleton for Modern Web Apps',
          description: 'A performance-optimized, secure head architecture template.',
          language: 'html',
          code: `<!doctype html>
<html lang="en">
<head>
  <!-- 1. Charset MUST be first (within first 1024 bytes) -->
  <meta charset="UTF-8" />

  <!-- 2. Responsive Viewport (Never disable user-scalable!) -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <!-- 3. Mobile Address Bar Branding -->
  <meta name="theme-color" content="#431407" />

  <!-- 4. Primary SEO Identity -->
  <title>HTMLverse Masterclass — Modern Web Platform Architecture</title>
  <meta name="description" content="Master modern semantic HTML5, native <dialog> & Popover APIs, Accessibility, Web Components, and performance." />
  <link rel="canonical" href="https://html.edxpro.in/" />

  <!-- 5. Favicon with Inline SVG (Zero network request!) -->
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
</head>
<body>
  <h1>Platform Core</h1>
</body>
</html>`
        },
        quiz: [
          {
            id: 'vp-q1',
            question: 'Why should you NEVER include `user-scalable=no` or `maximum-scale=1.0` in your viewport meta tag?',
            options: [
              'It consumes excessive CPU power',
              'It blocks users with low vision from zooming into text and images on mobile devices, violating WCAG accessibility guidelines',
              'It breaks the Vite bundler',
              'It causes search engines to de-index the page'
            ],
            correctIndex: 1,
            explanation: 'Disabling user zooming with user-scalable=no creates a severe accessibility barrier for low-vision users who need to magnify text to read comfortably.'
          }
        ],
        badgeReward: '📡 Headmaster'
      },
      {
        id: 'open-graph-and-twitter-cards',
        title: 'Social Graph Protocols: Open Graph & Twitter Cards',
        subtitle: 'og:title, og:image, og:url, twitter:card & WhatsApp/Slack Previews',
        chapterId: 'ch-head-seo-social',
        level: 'Advanced',
        estimatedMinutes: 8,
        summary: 'When someone shares your URL in Slack, WhatsApp, Twitter/X, or iMessage, the chat app scrapes Open Graph tags to display a high-conversion visual preview card. Master og:title, og:image (1200x630px standard), og:type, and twitter:card="summary_large_image".',
        realWorldScenarioTitle: 'Social Media Billboard Preview Card',
        realWorldScenarioDescription: 'Sharing a blog link in a company Slack channel. If you have no Open Graph meta tags, Slack displays an ugly bare blue link. With Open Graph, Slack renders a gorgeous rich preview card with a customized banner image, headline, and summary.',
        mentalModelAnalogy: 'Open Graph is your webpage’s business card for social media bots. When Facebook, Twitter, or Slack robots visit your link, they read the card to assemble the thumbnail preview.',
        underTheHoodNotes: [
          'Open Graph protocol was created by Facebook and is the universal standard across Slack, Discord, LinkedIn, and WhatsApp.',
          'og:image must be an absolute URL (https://html.edxpro.in/og.png); relative paths fail on most social platforms.',
          'The ideal dimension for og:image is 1200 × 630 pixels (1.91:1 ratio) under 1MB in size.',
          'Twitter Cards fall back to Open Graph tags if twitter:title or twitter:image are omitted.'
        ],
        keyTakeaways: [
          'Always use absolute URLs for og:url and og:image.',
          'Use 1200x630px image dimensions for social share cards.',
          'Include twitter:card with content="summary_large_image" for prominent layout.',
          'Test URLs with the Facebook Sharing Debugger or Twitter Card Validator before publishing.'
        ],
        codeSample: {
          title: 'Complete Open Graph and Twitter Card Metadata',
          description: 'Production social sharing tags for viral link previews.',
          language: 'html',
          code: `<!-- Open Graph / Facebook / WhatsApp / LinkedIn / Slack -->
<meta property="og:type" content="website" />
<meta property="og:url" content="https://html.edxpro.in/" />
<meta property="og:title" content="HTMLverse Masterclass — Modern Web Platform Architecture" />
<meta property="og:description" content="Interactive visual stories, animated architectures, and scenario laboratories for modern HTML5 engineering." />
<meta property="og:image" content="https://html.edxpro.in/assets/og-banner.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:site_name" content="HTMLverse edxpro" />

<!-- Twitter / X Cards -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:url" content="https://html.edxpro.in/" />
<meta name="twitter:title" content="HTMLverse Masterclass — Modern Web Platform Architecture" />
<meta name="twitter:description" content="Master modern semantic HTML5, native <dialog> & Popover APIs, and Accessibility." />
<meta name="twitter:image" content="https://html.edxpro.in/assets/og-banner.png" />`
        },
        quiz: [
          {
            id: 'og-q1',
            question: 'Why must the `og:image` URL always be an absolute URL (`https://...`) rather than a relative path (`/og.png`)?',
            options: [
              'Because relative paths are deprecated in HTML5',
              'Because social crawlers (Slack, WhatsApp, Facebook) execute external HTTP requests from their own servers and cannot resolve relative paths without origin context',
              'Because images only work over HTTPS',
              'To speed up CSS compilation'
            ],
            correctIndex: 1,
            explanation: 'Social media scrapers (like the Facebook or Slack crawler) run from remote servers. They cannot resolve relative paths like /banner.png, so an absolute URL (https://domain.com/banner.png) is strictly required.'
          }
        ],
        badgeReward: '🌐 Social Graphist'
      },
      {
        id: 'json-ld-structured-data-schema',
        title: 'JSON-LD Structured Data & Schema.org Rich Snippets',
        subtitle: '<script type="application/ld+json">, Rich Google Snippets & Knowledge Graph',
        chapterId: 'ch-head-seo-social',
        level: 'Advanced',
        estimatedMinutes: 8,
        summary: 'Earn star ratings, recipe cards, FAQ drop-downs, and breadcrumbs in Google Search results. Master JSON-LD (JavaScript Object Notation for Linked Data) embedded inside <script type="application/ld+json"> using the Schema.org vocabulary.',
        realWorldScenarioTitle: 'Google Search 5-Star Rating & FAQ Dropdown Snippets',
        realWorldScenarioDescription: 'Searching for a recipe or technical book on Google. Standard results show a blue link and 2 lines of text. The top result shows a rich card with 5 gold stars, "4.9/5 (1,240 votes)", a cooking time of "25 mins", and interactive FAQ dropdowns right on the search page.',
        mentalModelAnalogy: 'JSON-LD is a classified passport for Google’s search robot. While human visitors read HTML paragraphs, Google’s search bot reads the JSON-LD payload to understand exact prices, reviews, authors, and FAQ questions.',
        underTheHoodNotes: [
          'JSON-LD is the official Google-recommended format for structured data over older Microdata or RDFa formats.',
          'Embedded in the document using <script type="application/ld+json"> and ignored by regular browser JavaScript parsers.',
          'Schema types include Article, Course, FAQPage, Product, BreadcrumbList, and Organization.',
          'Test and validate structured data using the Google Rich Results Test tool.'
        ],
        keyTakeaways: [
          'Embed structured data using <script type="application/ld+json"> in <head> or <body>.',
          'Always use the official Schema.org vocabulary (@context: "https://schema.org").',
          'Use FAQPage schema to display expandable questions directly in Google search results.',
          'Ensure data in JSON-LD matches what is visibly rendered on the page to avoid Google penalties.'
        ],
        codeSample: {
          title: 'Course & FAQPage JSON-LD Structured Data',
          description: 'Rich search snippet metadata for Google Knowledge Graph.',
          language: 'html',
          code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "HTMLverse: Modern Web Platform Masterclass",
  "description": "Zero to Senior Architect: Modern Semantic HTML5, Web Components & a11y Architecture.",
  "provider": {
    "@type": "Organization",
    "name": "edxpro",
    "sameAs": "https://edxpro.in"
  },
  "hasCourseInstance": {
    "@type": "CourseInstance",
    "courseMode": "Online",
    "courseWorkload": "PT10H"
  }
}
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is modern HTML5 sufficient without JavaScript for dialogs?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Native <dialog> and the Popover API handle light dismiss and top layer modals natively."
      }
    }
  ]
}
</script>`
        },
        quiz: [
          {
            id: 'json-q1',
            question: 'What is the primary benefit of embedding JSON-LD (`application/ld+json`) structured data into your web pages?',
            options: [
              'It turns the website into a desktop app',
              'It enables search engines (like Google) to generate Rich Snippets (star ratings, FAQ accordions, breadcrumbs) in search results',
              'It compresses JavaScript files',
              'It encrypts user passwords'
            ],
            correctIndex: 1,
            explanation: 'JSON-LD provides structured machine-readable semantics that Google uses to generate Rich Results, such as star ratings, FAQ accordions, and knowledge graph panels in search results.'
          }
        ],
        badgeReward: '💎 Schema Virtuoso'
      },
      {
        id: 'resource-hints-preload-prefetch-preconnect',
        title: 'Resource Hints & The Speculation Rules API',
        subtitle: '<script type="speculationrules">, preload, preconnect & Zero-Latency Prerendering',
        chapterId: 'ch-head-seo-social',
        imageUrl: '/images/taggy-ch6-seo-speculation-rules.jpg',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Every millisecond spent waiting for DNS lookups, font downloads, or page navigations delays rendering. Master resource hints: preconnect to warm up external origins, preload to fetch critical fonts before CSS finishes parsing, and the 2026 Baseline Speculation Rules API (<script type="speculationrules">)—the modern successor to <link rel="prefetch"> that provides instant 0ms transitions via background prerendering.',
        realWorldScenarioTitle: 'Airport Pre-Clearance & Instant Teleportation',
        realWorldScenarioDescription: 'An express flight. Rather than arriving at the terminal and waiting 45 minutes in line (cold DNS/TLS handshake), travelers complete passport pre-clearance before boarding (preconnect). When you tap the departure gate, the plane has already landed at the destination (prerender via Speculation Rules)—your transition is instantaneous!',
        mentalModelAnalogy: 'preconnect shakes hands with the server in advance. preload orders your food before you arrive at the restaurant. Speculation Rules prerender has the food already plated and waiting on your table the microsecond you walk in.',
        underTheHoodNotes: [
          'The Speculation Rules API (<script type="speculationrules">) is the modern standard replacing <link rel="prefetch"> with declarative JSON rules.',
          'Unlike prefetch which only caches raw assets, "prerender" runs an invisible background tab that fully executes HTML, CSS, and JS for 0ms navigations.',
          'Document rules match links automatically: { "where": { "href_matches": "/*" }, "eagerness": "moderate" } triggers on hover/pointerdown.',
          'dns-prefetch resolves only the IP address of an external domain (low overhead).',
          'preconnect performs DNS lookup + TCP handshake + TLS negotiation, saving 100-300ms on external origins (like Google Fonts).'
        ],
        keyTakeaways: [
          'Adopt the Speculation Rules API (<script type="speculationrules">) for near-instant (0ms) same-origin page transitions.',
          'Preconnect to external API or font domains: <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>.',
          'Preload critical web fonts with crossorigin attribute: <link rel="preload" as="font" ...>.',
          'Avoid overusing preload for non-critical assets; let the Speculation Rules API handle page journeys.'
        ],
        codeSample: {
          title: 'Speculation Rules API & Modern Resource Hints',
          description: 'Instant prerendering with speculation rules alongside preconnect and font preload.',
          language: 'html',
          code: `<head>
  <!-- 1. Speculation Rules API: Near-instant 0ms page navigations -->
  <script type="speculationrules">
  {
    "prerender": [
      {
        "source": "document",
        "where": {
          "and": [
            { "href_matches": "/*" },
            { "not": { "href_matches": "/logout" } }
          ]
        },
        "eagerness": "moderate"
      }
    ],
    "prefetch": [
      {
        "source": "list",
        "urls": ["/topics/web-components", "/topics/aria-live"]
      }
    ]
  }
  </script>

  <!-- 2. Preconnect: Warm up DNS, TCP, and TLS for Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />

  <!-- 3. Preload: High-priority font download before CSS is parsed -->
  <link 
    rel="preload" 
    href="/fonts/jetbrains-mono.woff2" 
    as="font" 
    type="font/woff2" 
    crossorigin 
  />
</head>`
        },
        quiz: [
          {
            id: 'res-q1',
            question: 'How is the modern Speculation Rules API (`<script type="speculationrules">`) superior to legacy `<link rel="prefetch">`?',
            options: [
              'It only works with JavaScript disabled',
              'It supports full background "prerender" (executing DOM and styles in advance for 0ms transitions) and automatic document-wide link pattern matching',
              'It reduces image resolutions',
              'It converts the website to an offline PDF'
            ],
            correctIndex: 1,
            explanation: 'Unlike `<link rel="prefetch">` which only downloads files to the HTTP cache, Speculation Rules API allows the browser to prerender entire pages in the background with configurable eagerness (e.g. pointerdown or hover) for truly instant 0ms page navigations.'
          }
        ],
        badgeReward: '⚡ Speculation Virtuoso'
      }
    ]
  },
  {
    id: 'ch-web-components-modern-platform',
    number: 7,
    title: 'Web Components, Security & The Modern Platform',
    subtitle: '<template>, Shadow DOM, Custom Elements, iframe Sandboxing & PWA Manifests',
    description: 'Master the native component architecture of the web platform: inert <template> elements, style encapsulation with Shadow DOM, custom element lifecycle callbacks, declarative shadow DOM, iframe security sandboxing, and PWA web app manifests.',
    level: 'Master',
    iconName: 'Zap',
    color: '#431407',
    gradient: 'from-orange-950/20 via-amber-950/10 to-transparent',
    imageUrl: '/images/taggy-ch7-web-components-security.jpg',
    topics: [
      {
        id: 'template-and-slot-primitives',
        title: 'HTML <template> & <slot> Primitives',
        subtitle: 'Inert DOM Cloning, Declarative Shadow DOM (<template shadowrootmode="open">)',
        chapterId: 'ch-web-components-modern-platform',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'The <template> tag holds HTML that is completely inert upon page load: images do not download, scripts do not run, and styles do not apply until cloned into the active document. Discover template cloning and modern Declarative Shadow DOM (shadowrootmode="open") for server-rendered web components.',
        realWorldScenarioTitle: 'Architectural Blueprint Stamp & Stencil',
        realWorldScenarioDescription: 'An architect’s rubber stamp stencil. The stencil holds the blueprint pattern for an office desk (<template>). You can stamp it 100 times onto the paper (cloneNode(true)) to instantiate desks on demand, without the rubber stencil itself taking up room on the floor.',
        mentalModelAnalogy: '<template> is frozen DNA. Inside the template, everything is in suspended animation. When you call importNode() or cloneNode(true), the DNA is activated into a living DOM tree.',
        underTheHoodNotes: [
          'Contents of <template> are stored in a DocumentFragment accessible via template.content.',
          'Declarative Shadow DOM: <template shadowrootmode="open"> attaches shadow roots directly during HTML parsing without JavaScript, enabling SSR for Web Components.',
          '<slot> provides template projection outlets where parent content can be projected into component shadow DOM.',
          'Images inside <template> do not trigger network requests until cloned.'
        ],
        keyTakeaways: [
          'Use <template> to store reusable HTML structures instantiated via JavaScript.',
          'Clone templates efficiently using template.content.cloneNode(true).',
          'Use <template shadowrootmode="open"> for SSR-ready Declarative Shadow DOM.',
          'Use named slots (<slot name="header">) for multi-slot component composition.'
        ],
        codeSample: {
          title: 'Cloning Inert Templates & Declarative Shadow DOM',
          description: 'Cloning client-side templates and SSR Declarative Shadow DOM.',
          language: 'html',
          code: `<!-- 1. Inert Client-Side Template -->
<template id="user-card-template">
  <div class="user-card">
    <h3 class="card-name"></h3>
    <p class="card-role"></p>
  </div>
</template>

<!-- 2. Declarative Shadow DOM (SSR Web Component with Slot!) -->
<user-badge>
  <template shadowrootmode="open">
    <style>
      .badge-box { border: 2px solid #ea580c; border-radius: 8px; padding: 12px; }
    </style>
    <div class="badge-box">
      <!-- Slot projects content passed from outer light DOM -->
      <slot name="title">Default Title</slot>
    </div>
  </template>
  <span slot="title">Senior Platform Engineer</span>
</user-badge>

<script>
// Cloning client template
const template = document.getElementById('user-card-template');
const clone = template.content.cloneNode(true);
clone.querySelector('.card-name').textContent = 'Susmi';
clone.querySelector('.card-role').textContent = 'Architect';
document.body.appendChild(clone);
</script>`
        },
        quiz: [
          {
            id: 'tmpl-q1',
            question: 'What happens to `<img>` tags and `<script>` tags located inside an HTML `<template>` element on initial page load?',
            options: [
              'Images download immediately and scripts execute right away',
              'They remain completely inert: images do not trigger network downloads and scripts do not execute until the template content is cloned into the active document',
              'They cause a compiler error in Vite',
              'They are converted into Canvas elements'
            ],
            correctIndex: 1,
            explanation: 'The <template> tag holds inert markup. Scripts do not run, images do not fetch, and styles do not apply until its content DocumentFragment is explicitly cloned and attached to the DOM.'
          }
        ],
        badgeReward: '🧬 Template Cloner'
      },
      {
        id: 'shadow-dom-and-custom-elements',
        title: 'Shadow DOM & Custom Elements Architecture',
        subtitle: 'customElements.define(), attachShadow({ mode: "open" }), :host & ::slotted',
        chapterId: 'ch-web-components-modern-platform',
        imageUrl: '/images/taggy-ch7-web-components-security.jpg',
        level: 'Master',
        estimatedMinutes: 10,
        summary: 'Web Components are the native component model of the web, running natively without React or Vue. Master Custom Elements (customElements.define), Shadow DOM encapsulation (attachShadow), scoped CSS styling with :host and ::slotted, and lifecycle callbacks (connectedCallback, disconnectedCallback).',
        realWorldScenarioTitle: 'Pre-Packaged Microchip in Electronics Board',
        realWorldScenarioDescription: 'An electrical circuit board. Rather than soldering hundreds of loose wires onto the board (global CSS bleed and naming collisions), engineers plug in a sealed black-box microchip (Web Component with Shadow DOM). Outside voltage spikes cannot interfere with the microchip internal circuitry.',
        mentalModelAnalogy: 'Shadow DOM is an acoustic soundproof isolation booth. Global page CSS styles cannot leak inside, and internal component styles cannot leak out to pollute the rest of your website.',
        underTheHoodNotes: [
          'Custom Element tag names MUST contain a hyphen (e.g. <app-card>, <media-player>) to prevent collisions with future HTML tags.',
          'attachShadow({ mode: "open" }) creates an encapsulated DOM subtree accessible via element.shadowRoot.',
          ':host styles the custom element container from within its shadow DOM; ::slotted() styles projected light DOM elements.',
          'Lifecycle callbacks: connectedCallback (mounted), disconnectedCallback (unmounted), and attributeChangedCallback (props change).'
        ],
        keyTakeaways: [
          'Custom element tag names must always contain a hyphen (e.g. <site-header>).',
          'Shadow DOM prevents CSS leaks in both directions (inward and outward).',
          'Use :host(:hover) to style hover states of the component boundary.',
          'Web Components are framework-agnostic and work seamlessly inside React, Vue, Angular, or vanilla HTML.'
        ],
        codeSample: {
          title: 'Production Native Web Component with Scoped Shadow DOM',
          description: 'A reusable custom element with encapsulated styles and lifecycle hooks.',
          language: 'html',
          code: `<script>
class UserCardComponent extends HTMLElement {
  connectedCallback() {
    // 1. Create Encapsulated Shadow DOM
    const shadow = this.attachShadow({ mode: 'open' });

    // 2. Scoped CSS & Encapsulated Markup
    shadow.innerHTML = \`
      <style>
        :host {
          display: block;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .card {
          background: #0f172a;
          border: 1px solid #ea580c;
          border-radius: 12px;
          padding: 16px;
          color: #fff;
        }
        ::slotted(span) {
          color: #fb923c;
          font-weight: bold;
        }
      </style>
      <div class="card">
        <h4>User: <slot name="username">Anonymous</slot></h4>
        <p>Role: \${this.getAttribute('role') || 'Member'}</p>
      </div>
    \`;
  }
}

// Register Custom Element
customElements.define('user-card', UserCardComponent);
</script>

<!-- Using the Custom Element in HTML -->
<user-card role="Lead Architect">
  <span slot="username">Susmi</span>
</user-card>`
        },
        quiz: [
          {
            id: 'wc-q1',
            question: 'Why must custom element tag names always contain a hyphen (like `<app-modal>` or `<user-badge>`)?',
            options: [
              'Because JavaScript requires hyphens for classes',
              'To guarantee forward-compatibility: the HTML parser uses hyphens to distinguish custom elements from future official HTML tags (which are always single words)',
              'To enable CSS grid',
              'Because screen readers cannot parse single-word tags'
            ],
            correctIndex: 1,
            explanation: 'The HTML specification reserves all single-word tag names for future native HTML elements. Custom elements are required to contain a hyphen to guarantee they will never collide with future HTML standards.'
          }
        ],
        badgeReward: '⚛️ Component Alchemist'
      },
      {
        id: 'iframe-sandboxing-and-security',
        title: 'HTML Security Protections & <iframe> Sandboxing',
        subtitle: 'sandbox, allow, CSP Meta Tags, rel="noopener" & Cross-Origin Security',
        chapterId: 'ch-web-components-modern-platform',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'Securing the front-end perimeter: master the sandbox attribute on <iframe> (restricting scripts, popups, and top-navigation from third-party embeds), Permissions Policy (allow="camera; microphone"), and defensive Content Security Policy (CSP) meta tags.',
        realWorldScenarioTitle: 'High-Security Embassy Quarantine Airlock',
        realWorldScenarioDescription: 'An embassy visitor isolation chamber. A foreign diplomatic visitor is invited into the embassy building (embedded iframe). However, security locks all weapons, cameras, and network devices outside (sandbox="allow-scripts"). The visitor cannot walk into the Ambassador’s office (allow-top-navigation is blocked).',
        mentalModelAnalogy: 'An unsandboxed <iframe> has the same permissions as your own domain. Adding sandbox="" strips all privileges, locking the third-party embed in a maximum-security digital isolation booth.',
        underTheHoodNotes: [
          'A bare <iframe sandbox> applies the strictest restrictions: scripts, forms, popups, and parent navigation are completely disabled.',
          'Granular permissions: sandbox="allow-scripts allow-forms" allows JavaScript and form submissions while still blocking top-level navigation and modal popups.',
          'The allow attribute (Permissions Policy) explicitly grants or denies device access (e.g. allow="camera; microphone; geolocation").',
          'A Content Security Policy meta tag (<meta http-equiv="Content-Security-Policy">) restricts what domains scripts and images can load from.'
        ],
        keyTakeaways: [
          'Never embed untrusted third-party widgets without the sandbox attribute.',
          'Do not use sandbox="allow-scripts allow-same-origin" together (allows the iframe to remove its own sandbox!).',
          'Use loading="lazy" on iframes to prevent offscreen embeds from slowing initial load.',
          'Restrict sensor access using the allow attribute (allow="fullscreen").'
        ],
        codeSample: {
          title: 'Maximum-Security <iframe> Embed and CSP Policy',
          description: 'Sandboxed widget with restricted permissions and defense-in-depth CSP.',
          language: 'html',
          code: `<!-- 1. Content Security Policy Meta Tag -->
<meta 
  http-equiv="Content-Security-Policy" 
  content="default-src 'self'; img-src 'self' https: data:; script-src 'self' 'unsafe-inline';" 
/>

<!-- 2. Sandboxed Third-Party Widget Embed -->
<iframe
  src="https://third-party-analytics.com/widget"
  title="Third Party Analytics Widget"
  width="600"
  height="400"
  loading="lazy"
  sandbox="allow-scripts allow-forms"
  allow="fullscreen"
  referrerpolicy="no-referrer"
></iframe>
<!-- Notice: allow-same-origin and allow-top-navigation are OMITTED for security! -->`
        },
        quiz: [
          {
            id: 'sec-q1',
            question: 'Why is combining `allow-scripts` and `allow-same-origin` on an `<iframe>` sandbox considered a severe security risk?',
            options: [
              'Because the iframe will fail to load',
              'Because an attacker inside the iframe can access your origin localStorage and script cookies, or use DOM APIs to remove its own sandbox attribute',
              'Because it consumes double the RAM',
              'Because Google Chrome will block the domain'
            ],
            correctIndex: 1,
            explanation: 'If an iframe has both allow-scripts and allow-same-origin on the same domain, code inside the iframe can access the parent document and remove its own sandbox restrictions, defeating the sandbox entirely.'
          }
        ],
        badgeReward: '🛡️ Security Sentinel'
      },
      {
        id: 'pwa-manifest-and-offline-platform',
        title: 'PWA Web App Manifest & Offline Platforms',
        subtitle: 'manifest.webmanifest, Service Worker Registration & App Installability',
        chapterId: 'ch-web-components-modern-platform',
        level: 'Master',
        estimatedMinutes: 8,
        summary: 'Turn your HTML website into an installable mobile and desktop application. Learn how <link rel="manifest" href="manifest.webmanifest"> defines home screen icons, theme colors, and display="standalone", and register Service Workers to make HTML pages work 100% offline.',
        realWorldScenarioTitle: 'Satellite Navigation Working Without Internet Signal',
        realWorldScenarioDescription: 'An offline GPS navigator. Even when your vehicle travels through a mountain tunnel with zero cellular signal, the map application opens instantly, displays your speed, and reads local cached route data (Service Worker cache + PWA manifest).',
        mentalModelAnalogy: 'The Web App Manifest is your web app’s passport photo and passport details. It tells the operating system (Android, iOS, Windows, macOS): "I am an installable native application: here is my app icon, my splash screen color, and my standalone window mode."',
        underTheHoodNotes: [
          '<link rel="manifest" href="/manifest.webmanifest"> links the JSON manifest file declaring name, icons, start_url, and display mode.',
          'display: "standalone" removes the browser URL bar, giving your HTML application a true native app appearance.',
          'Service Workers act as client-side network proxies, intercepting fetch requests and serving cached HTML/CSS when offline.',
          'Modern PWAs support native OS capabilities: Web Share API, Badging API, and Local File System access.'
        ],
        keyTakeaways: [
          'Include a valid Web App Manifest with icons (192x192 and 512x512) for installability.',
          'Set display="standalone" for a borderless native app feel.',
          'Register a Service Worker on window load to enable offline caching.',
          'Ensure all PWA assets are served over secure HTTPS.'
        ],
        codeSample: {
          title: 'Web App Manifest Link and Service Worker Registration',
          description: 'Configuring manifest and registering a Service Worker for offline PWA.',
          language: 'html',
          code: `<!-- 1. Manifest Link in <head> -->
<link rel="manifest" href="/manifest.webmanifest" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

<!-- 2. Register Service Worker on Client -->
<script>
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('Service Worker Active! Scope:', reg.scope))
      .catch(err => console.error('Service Worker Registration Failed:', err));
  });
}
</script>`
        },
        quiz: [
          {
            id: 'pwa-q1',
            question: 'What does `display: "standalone"` inside a `manifest.webmanifest` file accomplish when a user installs your web app?',
            options: [
              'It turns the site into a WordPress theme',
              'It launches the web app without browser navigation bars (URL bar, tabs), making it look and feel like a native desktop or mobile application',
              'It disables JavaScript',
              'It forces the app to open in Safari only'
            ],
            correctIndex: 1,
            explanation: 'display: "standalone" hides the browser chrome (URL bar, forward/back buttons), allowing the installed web app to run in its own dedicated window like a native application.'
          }
        ],
        badgeReward: '📱 PWA Commander'
      }
    ]
  }
];
