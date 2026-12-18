import { Chapter } from '../types';

export const chapters: Chapter[] = [
  // ==================== CHAPTER 1: FOUNDATIONS & THE CASCADE ====================
  {
    id: 'ch-foundations',
    number: 1,
    title: 'CSS Foundations & The Cascade Engine',
    subtitle: 'From browser default stylesheets to declarative rule evaluation',
    description: 'Master the core mechanics of how browsers parse, calculate, and resolve CSS rules: Declaration blocks, Origin Precedence, Specificity 4-tuple calculations, and Value Processing.',
    level: 'Beginner',
    iconName: 'Shield',
    color: 'from-blue-500 to-cyan-600',
    gradient: 'from-blue-500/20 via-cyan-500/10 to-transparent',
    topics: [
      {
        id: 'css-anatomy-rules',
        title: 'CSS Anatomy, Selectors & Declaration Blocks',
        subtitle: 'The Anatomy of a Style Rule: How browsers parse declarations into property-value tokens',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'A CSS rule consists of a selector and a declaration block enclosed in curly braces. Each declaration contains a property and a value separated by a colon and terminated by a semicolon.',
        realWorldScenarioTitle: 'Global Design System Tokens',
        realWorldScenarioDescription: 'When architecting modern design systems across hundreds of components, understanding exact rule structures and property validation prevents silent browser discard errors.',
        mentalModelAnalogy: 'Think of a CSS rule like an official postal address and delivery instructions. The Selector is the recipient address (e.g., "All primary buttons in the checkout form"), while the Declaration Block contains the package handling instructions ("Wrap in blue background, add 16px internal padding"). If an instruction is unrecognized by the courier, it politely ignores that single instruction without dropping the entire package.',
        underTheHoodNotes: [
          'CSS Parsing is fault-tolerant: invalid properties or values are skipped by the browser parser without halting execution.',
          'The CSSOM (CSS Object Model) is a tree of style rules parsed in parallel with the HTML DOM.',
          'Whitespace outside property names and values is disregarded by the tokenizer.'
        ],
        keyTakeaways: [
          'Every CSS rule pairs one or more selectors with a declaration block.',
          'Browsers skip unrecognized properties gracefully (progressive enhancement).',
          'Declarations are parsed into typed CSSOM objects accessible via JavaScript.'
        ],
        codeSample: {
          title: 'Basic CSS Rule & Declaration Syntax',
          description: 'Targeting button components with semantic CSS properties',
          language: 'css',
          code: `/* Selector: targets all button elements with .btn-primary */
button.btn-primary {
  /* Declarations: property: value; */
  background-color: #2563eb;
  color: #ffffff;
  padding: 12px 24px;
  border-radius: 8px;
  border: 1px solid transparent;
  cursor: pointer;
  font-family: inherit;
}`
        },
        quiz: [
          {
            id: 'q1-1',
            question: 'What happens when a browser encounters an unrecognized CSS property in a declaration block?',
            options: [
              'It throws a fatal CSS syntax exception in the console and halts page rendering',
              'It ignores only the invalid declaration and continues parsing the remaining valid rules',
              'It rolls back the entire stylesheet to the browser default User Agent styles',
              'It applies a fallback red outline around the affected element'
            ],
            correctIndex: 1,
            explanation: 'CSS is intentionally designed with graceful degradation: browsers discard unsupported properties and continue parsing without errors.'
          },
          {
            id: 'q1-2',
            question: 'What is the resulting data structure when the browser engine parses CSS stylesheets?',
            options: [
              'The Document Object Model (DOM)',
              'The CSS Object Model (CSSOM)',
              'The Render Tree Layer Cache',
              'The Virtual Style Matrix'
            ],
            correctIndex: 1,
            explanation: 'The browser builds the CSSOM (CSS Object Model) tree representing all computed style rules before combining it with the DOM to form the Render Tree.'
          }
        ],
        badgeReward: 'CSS Foundation Badge',
        playgroundType: 'cascade'
      },
      {
        id: 'the-cascade-precedence',
        title: 'The Cascade & Origin Precedence',
        subtitle: 'The Court of Styles: How browsers resolve conflicts across author, user, and agent origins',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 10,
        summary: 'The Cascade resolves conflicting styles by evaluating rule Origin, Importance (!important), Specificity, and Source Order. The browser algorithm guarantees every element has a single winning computed value.',
        realWorldScenarioTitle: 'Overriding Stubborn Third-Party Widgets',
        realWorldScenarioDescription: 'When integrating an external chat widget or analytics banner that injects its own styles, understanding origin precedence allows you to cleanly override them without littering !important everywhere.',
        mentalModelAnalogy: 'Imagine a supreme court where multiple parties argue over how a room should be decorated: the Landlord (Browser User-Agent defaults), the Tenant (User accessibility preferences), and the Interior Designer (Author developer styles). By default, the Designer wins over the Landlord. However, if the Tenant presents an emergency accessibility decree (!important User style), the supreme court grants it absolute priority!',
        underTheHoodNotes: [
          'Precedence order (lowest to highest): User Agent normal < User normal < Author normal < CSS Animations < Author !important < User !important < User Agent !important < CSS Transitions.',
          '!important reverses origin precedence: User !important beats Author !important to preserve accessibility.',
          'Active CSS transitions temporarily override even !important declarations during animation.'
        ],
        keyTakeaways: [
          'Author styles override User-Agent (browser default) styles.',
          '!important flips the priority hierarchy in favor of accessibility user settings.',
          'Specificity only breaks ties between rules within the exact same origin level.'
        ],
        codeSample: {
          title: 'Cascade Resolution in Action',
          description: 'Conflict resolution between source order and importance',
          language: 'css',
          code: `/* Rule 1: Author style */
p.intro {
  color: #334155;
  font-size: 16px;
}

/* Rule 2: Later in source order - WINS for color */
p.intro {
  color: #0284c7;
}

/* Rule 3: High importance - WINS over normal author styles */
.text-danger {
  color: #dc2626 !important;
}`
        },
        quiz: [
          {
            id: 'q1-3',
            question: 'When two conflicting normal author CSS rules have identical specificity, which rule wins?',
            options: [
              'The rule written first in the stylesheet',
              'The rule written last (latest source order)',
              'Neither; the browser reverts to User Agent defaults',
              'The rule targeting the class with the longest name'
            ],
            correctIndex: 1,
            explanation: 'When origin, importance, and specificity are tied, the Cascade selects the rule that appears latest in source order.'
          },
          {
            id: 'q1-4',
            question: 'Why does user !important override author !important in the CSS cascade algorithm?',
            options: [
              'Because user stylesheets load after the HTML DOM is parsed',
              'To ensure accessibility requirements (high-contrast, large fonts) cannot be hijacked by websites',
              'It is a legacy bug in modern browser engines',
              'Because user styles have higher specificity'
            ],
            correctIndex: 1,
            explanation: 'The CSS specification intentionally gives user !important styles priority over author styles so users with visual impairments can always enforce accessible contrast or font sizes.'
          }
        ],
        badgeReward: 'Cascade Arbiter Badge',
        playgroundType: 'cascade'
      },
      {
        id: 'specificity-hierarchy',
        title: 'Specificity Hierarchy & 4-Tuple Mathematics',
        subtitle: 'The Specificity Scorecard: Inline (a), IDs (b), Classes (c), Elements (d)',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 10,
        summary: 'Specificity is represented as a 4-tuple (a, b, c, d): inline styles, ID selectors, class/attribute/pseudo-class selectors, and element/pseudo-element selectors. Higher-level categories always outweigh lower categories regardless of count.',
        realWorldScenarioTitle: 'Eliminating the CSS !important Epidemic',
        realWorldScenarioDescription: 'Large frontend codebases often suffer from an !important war caused by high-specificity ID selectors like #header #nav .btn. Calculating exact specificity allows teams to keep selectors flat and modular.',
        mentalModelAnalogy: 'Think of specificity like Olympic medal tallies (Gold, Silver, Bronze): 1 Gold medal (ID) always defeats 100 Silver medals (Classes). And 1 Platinum medal (Inline style) defeats 10 Gold medals. No amount of Bronze medals (HTML element tags) can ever overpower a single Silver medal (Class).',
        underTheHoodNotes: [
          'Specificity 4-tuple: (inline, ID, class/pseudo-class/attribute, element/pseudo-element).',
          ':is(), :not(), and :has() adopt the specificity of their highest-specificity argument.',
          ':where() always has exactly 0-0-0 specificity, making it ideal for base resets and design system defaults.'
        ],
        keyTakeaways: [
          'Specificity comparisons are done column-by-column, from left to right.',
          'Ten classes (0,0,10,0) will NEVER beat a single ID (0,1,0,0).',
          ':where() zeroes out selector specificity completely.'
        ],
        codeSample: {
          title: 'Specificity Comparison',
          description: 'Evaluating conflicting selectors on the same element',
          language: 'css',
          code: `/* Specificity: (0, 0, 0, 1) - Element only */
button { color: gray; }

/* Specificity: (0, 0, 1, 1) - Class + Element */
button.primary { color: blue; }

/* Specificity: (0, 1, 0, 0) - ID (WINS over all classes) */
#checkout-btn { color: green; }

/* Specificity: (0, 0, 0, 0) - Zero specificity with :where() */
:where(#checkout-btn) { color: red; }`
        },
        quiz: [
          {
            id: 'q1-5',
            question: 'What is the specificity weight of the selector ":where(.card-header a)"?',
            options: [
              '(0, 0, 1, 1)',
              '(0, 0, 0, 0)',
              '(0, 1, 0, 0)',
              '(0, 0, 2, 0)'
            ],
            correctIndex: 1,
            explanation: 'The modern :where() pseudo-class has zero specificity (0-0-0-0), making everything inside it easily overridable.'
          },
          {
            id: 'q1-6',
            question: 'Can 100 stacked class selectors (.btn.large.primary...) override a single ID selector (#submit)?',
            options: [
              'Yes, once class count exceeds 256 in old browsers or 10 in modern browsers',
              'No, because ID is a higher-order column in the specificity 4-tuple',
              'Yes, if written later in source code order',
              'Only inside Shadow DOM roots'
            ],
            correctIndex: 1,
            explanation: 'Columns are compared from left to right. Any non-zero count in a higher column (e.g. ID column b=1) strictly beats any number in column c, no matter how large.'
          }
        ],
        badgeReward: 'Specificity Math Master',
        playgroundType: 'specificity'
      },
      {
        id: 'inheritance-value-processing',
        title: 'Inheritance, initial, inherit, unset & revert',
        subtitle: 'The Family Tree of CSS: Which properties flow down and how to reset values',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'Not all CSS properties inherit by default: typography and color inherit naturally, while box model properties (margin, padding, border) do not. CSS provides universal keywords: initial, inherit, unset, and revert.',
        realWorldScenarioTitle: 'Resetting Nested Component Contexts',
        realWorldScenarioDescription: 'When inserting user-generated Markdown or rich text content inside an application card, parent text color or font sizes might leak in. Using all: unset or revert creates a clean isolation boundary.',
        mentalModelAnalogy: 'Think of inheritance like family traits. Eye color and accent (typography, color, font-family) pass down naturally from parent to child elements. But a backpack or winter coat (border, padding, margin) does not duplicate onto the child—each box must define its own clothing!',
        underTheHoodNotes: [
          'Value processing pipeline: Declared Value → Cascaded Value → Specified Value → Computed Value → Used Value → Actual Value.',
          'unset behaves like inherit for inheritable properties, and like initial for non-inheritable properties.',
          'revert rolls the property back to the User-Agent or previous cascade layer value.'
        ],
        keyTakeaways: [
          'Text properties (color, font, line-height) inherit by default.',
          'Layout and box model properties (margin, padding, border) do NOT inherit.',
          'all: revert resets all properties back to browser defaults.'
        ],
        codeSample: {
          title: 'Using Universal CSS Value Keywords',
          description: 'Explicitly controlling property inheritance',
          language: 'css',
          code: `/* Force non-inheriting border to inherit from parent */
.child-box {
  border: inherit;
}

/* Reset element back to CSS initial specification default */
.reset-title {
  color: initial;
}

/* Revert back to browser User-Agent default list bullets */
.article ul {
  all: revert;
}`
        },
        quiz: [
          {
            id: 'q1-7',
            question: 'Which of the following CSS properties is inherited by child elements by default?',
            options: [
              'padding',
              'margin',
              'font-family',
              'border'
            ],
            correctIndex: 2,
            explanation: 'Typography properties like font-family, color, font-size, and line-height inherit naturally down the DOM tree, whereas box model properties do not.'
          },
          {
            id: 'q1-8',
            question: 'How does the "unset" keyword behave on an inherited property like color?',
            options: [
              'It acts like initial (black)',
              'It acts like inherit (takes parent value)',
              'It removes the element from rendering',
              'It resets to browser User Agent default'
            ],
            correctIndex: 1,
            explanation: 'The unset keyword acts as inherit for naturally inherited properties (like color) and initial for non-inherited properties (like margin).'
          }
        ],
        badgeReward: 'Inheritance Master',
        playgroundType: 'cascade'
      },
      {
        id: 'units-responsive-scaling',
        title: 'Modern CSS Units: rem, em, ch, svh, lvh, dvh & cq',
        subtitle: 'Beyond Pixels: Designing with elastic, accessible, and device-aware measurement units',
        chapterId: 'ch-foundations',
        level: 'Beginner',
        estimatedMinutes: 9,
        summary: 'Modern responsive CSS relies on relative units: rem (relative to root font size), em (relative to current font size), ch (character width), and modern dynamic viewport units (svh, lvh, dvh) that eliminate mobile URL bar jumps.',
        realWorldScenarioTitle: 'The Dreaded Mobile 100vh Cutoff Bug',
        realWorldScenarioDescription: 'Setting height: 100vh on mobile Safari or Chrome caused bottom action buttons to hide behind the retractable URL address bar. Replacing 100vh with 100dvh (dynamic viewport height) fixes mobile modal viewports permanently.',
        mentalModelAnalogy: 'Think of px like a rigid metal ruler—it never stretches, even if a user adjusts their phone’s default reading glasses (font zoom). Think of rem like an elastic band tied to the root font setting: when a user increases their device font size for accessibility, your entire design scales gracefully in proportion!',
        underTheHoodNotes: [
          '1rem is 16px by default in all browsers (unless user changes OS or browser settings).',
          'svh = Small Viewport Height (address bar visible); lvh = Large Viewport Height (address bar hidden); dvh = Dynamic Viewport Height (adapts continuously).',
          'ch unit is the advance width of the "0" (zero) character, perfect for max-width reading comfort (e.g., max-width: 65ch).'
        ],
        keyTakeaways: [
          'Use rem for font sizes, padding, and layout spacing for user accessibility.',
          'Use dvh / svh instead of legacy vh on mobile layouts.',
          'Use 60ch-75ch for optimal ergonomic paragraph line lengths.'
        ],
        codeSample: {
          title: 'Modern Accessible CSS Units',
          description: 'Mobile-safe modal viewports and readable text bounds',
          language: 'css',
          code: `/* Fullscreen mobile modal without address-bar cutoff */
.mobile-modal {
  height: 100dvh;
  width: 100dvw;
  padding: 1.5rem;
}

/* Ideal typographical reading width */
article p {
  max-width: 68ch;
  font-size: 1.125rem; /* 18px */
  line-height: 1.7;
}`
        },
        quiz: [
          {
            id: 'q1-9',
            question: 'Why should you use 100dvh instead of 100vh for fullscreen mobile components?',
            options: [
              'dvh uses hardware acceleration on modern GPUs',
              'dvh dynamically resizes when the mobile browser address bar expands or collapses',
              'vh is deprecated in CSS3 specifications',
              'dvh converts directly into density-independent pixels'
            ],
            correctIndex: 1,
            explanation: 'Dynamic Viewport Height (dvh) accounts for the expansion and retraction of mobile browser interface elements (like Safari/Chrome URL navigation bars).'
          },
          {
            id: 'q1-10',
            question: 'What is 1rem equal to in standard browser default configurations?',
            options: [
              '10px',
              '12px',
              '16px',
              '20px'
            ],
            correctIndex: 2,
            explanation: 'The default browser root font size is 16px, making 1rem equal to 16px unless modified on the :root / html element or by user preferences.'
          }
        ],
        badgeReward: 'Dynamic Units Architect',
        playgroundType: 'boxmodel'
      }
    ]
  },

  // ==================== CHAPTER 2: THE BOX MODEL & FORMATTING CONTEXTS ====================
  {
    id: 'ch-box-model',
    number: 2,
    title: 'The Box Model, Flow & Formatting Contexts',
    subtitle: 'Block formatting contexts, margin collapsing, stacking contexts and z-index',
    description: 'Deconstruct how browsers calculate geometry and layering: Content, Padding, Border, Margin, Block Formatting Contexts (BFC), positioning coordinates, and 3D stacking contexts.',
    level: 'Beginner',
    iconName: 'Box',
    color: 'from-amber-500 to-orange-600',
    gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
    topics: [
      {
        id: 'box-sizing-border-box',
        title: 'The Standard vs Alternative Box Model (box-sizing)',
        subtitle: 'The Universal Fix: Why box-sizing: border-box saved web development',
        chapterId: 'ch-box-model',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'In the standard box model (content-box), padding and border add to the declared width, causing unexpected overflow. With border-box, padding and border are absorbed inside the declared width.',
        realWorldScenarioTitle: 'Multi-Column Layout Overflow Cures',
        realWorldScenarioDescription: 'Two 50% width columns with 10px padding will wrap onto two lines under content-box because (50% + 20px) * 2 exceeds 100%. box-sizing: border-box ensures 50% means exactly 50% of the parent.',
        mentalModelAnalogy: 'Imagine ordering a 50cm square wooden crate (border-box). When you glue 5cm of protective foam inside (padding), the outer crate still measures exactly 50cm on the courier scale. Under content-box, gluing 5cm of foam pushes the wooden walls outward, turning your 50cm crate into a 60cm monster that no longer fits into your truck!',
        underTheHoodNotes: [
          'Universal reset standard: *, *::before, *::after { box-sizing: border-box; }',
          'content-box formula: Total Width = width + padding-left + padding-right + border-left + border-right.',
          'border-box formula: Total Width = width (content width shrinks to accommodate padding and border).'
        ],
        keyTakeaways: [
          'Always use box-sizing: border-box across your entire stylesheet.',
          'border-box includes padding and border within the declared width.',
          'Margins are always outside the box model width calculation.'
        ],
        codeSample: {
          title: 'Universal Box Sizing Reset',
          description: 'Standard production CSS reset for predictable layouts',
          language: 'css',
          code: `/* Standard modern CSS box-sizing reset */
*,
*::before,
*::after {
  box-sizing: border-box;
}

/* Now a 300px card with 24px padding remains strictly 300px wide */
.card {
  width: 300px;
  padding: 24px;
  border: 2px solid #e2e8f0;
}`
        },
        quiz: [
          {
            id: 'q2-1',
            question: 'Under box-sizing: content-box, what is the total rendered width of an element with width: 200px, padding: 20px, and border: 5px?',
            options: [
              '200px',
              '225px',
              '250px',
              '240px'
            ],
            correctIndex: 2,
            explanation: 'Total width = 200px (width) + 40px (left/right padding) + 10px (left/right border) = 250px.'
          },
          {
            id: 'q2-2',
            question: 'What is the main benefit of box-sizing: border-box?',
            options: [
              'It makes padding transparent',
              'Width and height specify the final outer size including padding and borders',
              'It accelerates paint rendering by bypassing compositing passes',
              'It prevents margins from collapsing'
            ],
            correctIndex: 1,
            explanation: 'With border-box, the declared width and height represent the exact visible dimensions of the element, including its padding and border.'
          }
        ],
        badgeReward: 'Box Model Architect',
        playgroundType: 'boxmodel'
      },
      {
        id: 'margin-collapsing-bfc',
        title: 'Margin Collapsing & Block Formatting Contexts (BFC)',
        subtitle: 'The Phantom Spacing Mystery: Why adjoining vertical margins merge',
        chapterId: 'ch-box-model',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Adjoining vertical margins of block-level elements collapse into a single margin equal to the largest of the two. Margin collapsing does not occur on horizontal margins, flex/grid items, or across Block Formatting Contexts.',
        realWorldScenarioTitle: 'The Drifting Header Bug',
        realWorldScenarioDescription: 'Placing an <h1> with margin-top: 30px inside a <header> with no padding causes the header itself to move down 30px from the top of the page. Establishing a BFC or adding 1px of padding fixes it immediately.',
        mentalModelAnalogy: 'Imagine two polite travelers standing in line. Traveler A demands a 2-meter personal comfort bubble (margin-bottom: 2m), while Traveler B behind demands a 1.5-meter bubble (margin-top: 1.5m). They do not stand 3.5 meters apart! They simply stand 2 meters apart, because Traveler B’s smaller bubble is completely contained inside Traveler A’s larger bubble.',
        underTheHoodNotes: [
          'Margins only collapse vertically between in-flow block boxes.',
          'Margins do NOT collapse between: Flex items, Grid items, Absolute/Fixed elements, or elements in different BFCs.',
          'Creating a Block Formatting Context (BFC): display: flow-root, overflow: hidden, display: flex/grid, or position: absolute.'
        ],
        keyTakeaways: [
          'Vertical margins collapse to the maximum value of the two margins.',
          'Use display: flow-root to establish a clean BFC without overflow clipping side-effects.',
          'Modern layouts prefer gap in Flex/Grid over legacy vertical margins.'
        ],
        codeSample: {
          title: 'Preventing Margin Collapsing with BFC',
          description: 'Creating a Block Formatting Context with display: flow-root',
          language: 'css',
          code: `/* Margin collapsing occurs here: gap will be 30px, not 50px */
.heading { margin-bottom: 30px; }
.paragraph { margin-top: 20px; }

/* Establish modern BFC to prevent parent-child margin leakage */
.card-container {
  display: flow-root; /* Clean, modern BFC creation */
  background-color: #0f172a;
}`
        },
        quiz: [
          {
            id: 'q2-3',
            question: 'If two sibling paragraphs have margin-bottom: 30px and margin-top: 40px respectively, what is the distance between them?',
            options: [
              '70px',
              '40px',
              '30px',
              '10px'
            ],
            correctIndex: 1,
            explanation: 'Due to margin collapsing, the adjoining vertical margins collapse into a single margin equal to the larger value (40px).'
          },
          {
            id: 'q2-4',
            question: 'Which modern CSS declaration creates a Block Formatting Context (BFC) without side-effects like clipping scrollbars?',
            options: [
              'overflow: hidden',
              'display: flow-root',
              'float: left',
              'position: relative'
            ],
            correctIndex: 1,
            explanation: 'display: flow-root is the modern W3C standard specifically designed to establish a new Block Formatting Context without unintended overflow clipping.'
          }
        ],
        badgeReward: 'BFC Navigator',
        playgroundType: 'boxmodel'
      },
      {
        id: 'display-modes-pairings',
        title: 'Display Modes: Block, Inline, Inline-Block & Two-Value Syntax',
        subtitle: 'The Flow Director: Understanding outer formatting context vs inner layout engine',
        chapterId: 'ch-box-model',
        level: 'Beginner',
        estimatedMinutes: 8,
        summary: 'The display property controls both how an element interacts with its surrounding siblings (outer display) and how it organizes its direct children (inner display). Modern CSS formalizes this with multi-keyword syntax like display: inline flex.',
        realWorldScenarioTitle: 'Inline Icons Next to Button Text',
        realWorldScenarioDescription: 'An SVG icon placed inside a button needs vertical alignment and width/height controls without breaking onto a new line. Using inline-flex or inline-block provides dimensional control within the horizontal text flow.',
        mentalModelAnalogy: 'Think of display modes like train passengers. A Block element is a VIP passenger who demands an entire row to themselves—no one can sit beside them. An Inline element is a commuter who sits comfortably shoulder-to-shoulder with other passengers in the flow of text. An Inline-Block element is a commuter carrying a rigid briefcase (defined width/height) who still sits in the row beside others.',
        underTheHoodNotes: [
          'Inline elements ignore vertical width, height, margin-top, and margin-bottom.',
          'Modern two-value syntax: display: block flex vs display: inline flex.',
          'display: contents removes the element container from the box tree while keeping its children rendered in place.'
        ],
        keyTakeaways: [
          'Block elements take 100% available width and break onto new lines.',
          'Inline elements only wrap text and ignore top/bottom margins.',
          'display: contents is powerful for semantic wrappers and CSS grid flattening.'
        ],
        codeSample: {
          title: 'Display Modes in Practice',
          description: 'Comparing inline, inline-block, and modern display syntax',
          language: 'css',
          code: `/* Inline element with dimension control */
.badge {
  display: inline-block;
  padding: 4px 8px;
  width: auto;
  border-radius: 9999px;
}

/* Modern 2-value syntax: inline outer, flex inner */
.button-with-icon {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

/* Invisible semantic wrapper in layout tree */
.semantic-wrapper {
  display: contents;
}`
        },
        quiz: [
          {
            id: 'q2-5',
            question: 'Which box model properties are ignored by a standard display: inline element?',
            options: [
              'color and font-size',
              'top/bottom padding and background-color',
              'width, height, and top/bottom margins',
              'left/right margin and padding'
            ],
            correctIndex: 2,
            explanation: 'Inline elements flow strictly with text and ignore explicit width, height, margin-top, and margin-bottom.'
          },
          {
            id: 'q2-6',
            question: 'What does "display: contents" do to an element?',
            options: [
              'It hides the element and all of its children completely',
              'It makes the element act as if its container does not exist, promoting children to its parent layout',
              'It converts the element into an accessible iframe',
              'It enables content-visibility optimizations'
            ],
            correctIndex: 1,
            explanation: 'display: contents causes an element container not to generate any box of its own, so its children are laid out directly inside the element parent.'
          }
        ],
        badgeReward: 'Display Flow Master',
        playgroundType: 'boxmodel'
      },
      {
        id: 'positioning-schemes',
        title: 'CSS Positioning: static, relative, absolute, fixed & sticky',
        subtitle: 'Coordinate Geometry: Placing elements in flow, out of flow, or anchored to the viewport',
        chapterId: 'ch-box-model',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'CSS positioning determines an element coordinate system: static (normal flow), relative (offset relative to self), absolute (offset relative to nearest positioned ancestor), fixed (anchored to viewport), and sticky (hybrid scrolling anchor).',
        realWorldScenarioTitle: 'Sticky Table Headers & Floating Action Buttons',
        realWorldScenarioDescription: 'Data tables with 500 rows require header rows to stay pinned while users scroll. position: sticky with top: 0 keeps table columns readable without JavaScript scroll listeners.',
        mentalModelAnalogy: 'Think of Positioning like a theatrical play. A static actor follows the script in normal stage order. A relative actor takes two steps left from their marked tape. An absolute actor leaves the stage floor entirely and hangs from a crane anchored to the closest lighting rig. A fixed actor is projected directly onto the audience goggles. A sticky actor walks normally across the stage until they reach the stage apron, where they freeze in place!',
        underTheHoodNotes: [
          'position: absolute elements are removed from document flow; siblings act as if the element does not exist.',
          'Nearest positioned ancestor: any ancestor with position other than static, OR with a transform, filter, or perspective applied.',
          'position: sticky requires an active scroll parent and an explicit threshold like top: 0 to activate.'
        ],
        keyTakeaways: [
          'absolute positions relative to the nearest ancestor with non-static position.',
          'fixed anchors to the viewport, unless an ancestor has a transform or filter applied.',
          'sticky toggles between relative and fixed depending on scroll offset.'
        ],
        codeSample: {
          title: 'Positioning Patterns',
          description: 'Sticky navigation headers and absolute badge anchors',
          language: 'css',
          code: `/* Sticky Navigation Bar */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(12px);
}

/* Parent anchor for absolute child */
.notification-bell {
  position: relative;
  display: inline-block;
}

/* Absolute notification badge counter */
.badge-count {
  position: absolute;
  top: -4px;
  right: -4px;
  background-color: #ef4444;
}`
        },
        quiz: [
          {
            id: 'q2-7',
            question: 'To which element is a position: absolute child element positioned relative to?',
            options: [
              'Always the <body> element',
              'Its immediate direct parent element, regardless of its styling',
              'The nearest ancestor with position other than static (or transform/filter)',
              'The browser viewport window'
            ],
            correctIndex: 2,
            explanation: 'An absolutely positioned element looks up the DOM tree for the nearest ancestor with a non-static position (e.g. relative, absolute, fixed, sticky) or containing transform.'
          },
          {
            id: 'q2-8',
            question: 'Why might position: sticky fail to stick when scrolling?',
            options: [
              'No threshold (e.g., top: 0) was specified, or an ancestor has overflow: hidden',
              'Sticky positioning only works inside <table> elements',
              'z-index was not explicitly set to 9999',
              'The element must have display: flex'
            ],
            correctIndex: 0,
            explanation: 'position: sticky requires an explicit threshold like top: 0 and will fail to stick if an ancestor has overflow: hidden/auto or if the parent container is not taller than the sticky element.'
          }
        ],
        badgeReward: 'Positioning Navigator',
        playgroundType: 'position'
      },
      {
        id: 'stacking-contexts-zindex',
        title: 'Stacking Contexts, Paint Order & The z-index Trap',
        subtitle: 'The 3D Canvas: Why z-index: 9999 fails and how isolation: isolate solves stacking bugs',
        chapterId: 'ch-box-model',
        level: 'Intermediate',
        estimatedMinutes: 10,
        summary: 'z-index only operates within its local Stacking Context. An element with z-index: 9999 inside a lower parent stacking context will always render behind an element with z-index: 1 in a higher stacking context.',
        realWorldScenarioTitle: 'Modal Overlays Hidden Behind Page Cards',
        realWorldScenarioDescription: 'A dropdown menu inside a dashboard card gets cut off by a card below it, despite setting z-index: 99999. The card formed a new stacking context via opacity or transform, trapping the dropdown inside its low plane.',
        mentalModelAnalogy: 'Think of stacking contexts like multi-story office buildings. An employee on the 99th floor of Building A (z-index: 99) can shout all they want, but if Building A itself only has an altitude of 1 meter above sea level, while Building B is constructed on a 500-meter mountain, a janitor on the 1st floor of Building B (z-index: 1) stands physically higher in the sky than anyone in Building A!',
        underTheHoodNotes: [
          'Triggers for new Stacking Contexts: position with z-index, opacity < 1, transform != none, filter != none, will-change, or isolation: isolate.',
          'Paint order within a context: Background → Borders → Descendant blocks → Descendant in-flow inlines → z-index: 0 → z-index: > 0.',
          'isolation: isolate creates a clean stacking context boundary without requiring arbitrary transforms or positions.'
        ],
        keyTakeaways: [
          'z-index has zero effect on statically positioned elements.',
          'Stacking contexts form atomic sub-trees; child z-indexes cannot escape.',
          'Use isolation: isolate to contain component stacking contexts cleanly.'
        ],
        codeSample: {
          title: 'Stacking Context Isolation',
          description: 'Using isolation: isolate to prevent z-index leakage',
          language: 'css',
          code: `/* Component with internal layering */
.user-card {
  /* Creates an independent stacking context boundary */
  isolation: isolate;
  position: relative;
}

/* Dropdown stays above card content, but cannot leak out */
.user-card .dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 10;
}`
        },
        quiz: [
          {
            id: 'q2-9',
            question: 'Why does an element with z-index: 9999 still appear beneath an element with z-index: 2?',
            options: [
              'z-index only accepts values between 0 and 100',
              'The element parent has a separate stacking context with a lower stacking level than the second element',
              'The browser GPU ran out of layer memory',
              'z-index requires an active CSS transition'
            ],
            correctIndex: 1,
            explanation: 'z-index values are evaluated only within their own local Stacking Context. If the parent stacking context is ranked lower in the root context, no child z-index can ever break out.'
          },
          {
            id: 'q2-10',
            question: 'Which modern property safely establishes a new Stacking Context without unwanted visual side-effects?',
            options: [
              'opacity: 0.999',
              'transform: translateZ(0)',
              'isolation: isolate',
              'overflow: clip'
            ],
            correctIndex: 2,
            explanation: 'isolation: isolate is the official modern CSS property designed specifically to create a clean stacking context without hacky transforms or opacities.'
          }
        ],
        badgeReward: 'Stacking Master',
        playgroundType: 'position'
      }
    ]
  },

  // ==================== CHAPTER 3: FLEXBOX & CSS GRID ====================
  {
    id: 'ch-flexbox-grid',
    number: 3,
    title: 'Modern Layouts: Flexbox & CSS Grid Mastery',
    subtitle: 'From 1D directional alignment to 2D matrix blueprints and subgrid',
    description: 'Master modern fluid layout engines: Flexbox main/cross axes, flex-grow/shrink mathematics, CSS Grid template areas, minmax(), dynamic auto-fit repeats, and nested subgrids.',
    level: 'Intermediate',
    iconName: 'LayoutGrid',
    color: 'from-cyan-500 to-teal-600',
    gradient: 'from-cyan-500/20 via-teal-500/10 to-transparent',
    topics: [
      {
        id: 'flexbox-axis-mechanics',
        title: 'Flexbox 1D Axis Mechanics & flex-grow/shrink Math',
        subtitle: 'The Elastic Line: Main Axis vs Cross Axis and available space distribution',
        chapterId: 'ch-flexbox-grid',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'Flexbox is a one-dimensional layout system that distributes space along a primary Main Axis and aligns items along a perpendicular Cross Axis. Item sizing is governed by flex-basis, flex-grow, and flex-shrink.',
        realWorldScenarioTitle: 'Sticky Navigation Bars & Centering Holy Grails',
        realWorldScenarioDescription: 'Centering a hero call-to-action both vertically and horizontally used to require negative margins or table hacks. In Flexbox, display: flex; justify-content: center; align-items: center accomplishes it in 3 lines.',
        mentalModelAnalogy: 'Imagine passengers sharing a park bench. flex-basis is each person’s natural seated width. If the bench has empty room left over, flex-grow dictates who gets to stretch their legs into the extra space. If the bench is too crowded, flex-shrink dictates who must tuck in their shoulders and squeeze down proportionally!',
        underTheHoodNotes: [
          'Main Axis is determined by flex-direction (row = horizontal, column = vertical).',
          'flex-grow distributes positive free space proportionally to the grow factor ratio.',
          'flex-shrink calculates negative space absorption scaled by both shrink factor and initial basis size.'
        ],
        keyTakeaways: [
          'justify-content aligns along the Main Axis.',
          'align-items aligns along the Cross Axis.',
          'flex: 1 is shorthand for flex: 1 1 0%.'
        ],
        codeSample: {
          title: 'The Perfect Flexbox Center & Space Distribution',
          description: 'Responsive card header with flex alignment',
          language: 'css',
          code: `/* Ultimate 2-axis centering */
.hero-center {
  display: flex;
  justify-content: center; /* Main axis */
  align-items: center;     /* Cross axis */
  min-height: 50vh;
}

/* Flexible content with fixed sidebar */
.layout {
  display: flex;
  gap: 24px;
}
.sidebar { flex: 0 0 260px; } /* Don't grow, don't shrink, exact 260px */
.content { flex: 1 1 auto; }  /* Absorb remaining space */`
        },
        quiz: [
          {
            id: 'q3-1',
            question: 'When flex-direction is set to "column", which property aligns items horizontally across the container?',
            options: [
              'justify-content',
              'align-items',
              'text-align',
              'flex-wrap'
            ],
            correctIndex: 1,
            explanation: 'When flex-direction is column, the Main Axis runs vertically, which makes the Cross Axis horizontal. align-items always governs alignment along the Cross Axis.'
          },
          {
            id: 'q3-2',
            question: 'What is the shorthand "flex: 1" equivalent to in full CSS notation?',
            options: [
              'flex: 1 0 auto',
              'flex: 1 1 0%',
              'flex: 0 1 100%',
              'flex: 1 1 auto'
            ],
            correctIndex: 1,
            explanation: 'In the W3C Flexbox specification, flex: 1 expands to flex-grow: 1, flex-shrink: 1, and flex-basis: 0%.'
          }
        ],
        badgeReward: 'Flexbox Champion',
        playgroundType: 'flexbox'
      },
      {
        id: 'flexbox-wrapping-gap',
        title: 'Flexbox Wrapping, gap & Multi-Line Alignment (align-content)',
        subtitle: 'The Multi-Line Matrix: Managing line breaks with gap and align-content',
        chapterId: 'ch-flexbox-grid',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'By default, flex containers force items onto a single line (nowrap). Setting flex-wrap: wrap allows items to break into multiple rows. When multi-line wrapping occurs, align-content controls the distribution of the lines themselves.',
        realWorldScenarioTitle: 'Dynamic Tag Clouds & Pill Filters',
        realWorldScenarioDescription: 'An e-commerce filter section displays dozens of tag pills with varying text lengths. flex-wrap: wrap with gap: 8px lets pills flow naturally across multiple lines without margin hack arithmetic.',
        mentalModelAnalogy: 'Think of flex-wrap like writing sentences on ruled notebook paper. If wrapping is off, you keep writing off the edge of the desk onto the wall. When wrapping is turned on, once a word hits the right margin, your pen drops to the next line. align-content controls how widely spaced the lines of the notebook paper are from top to bottom.',
        underTheHoodNotes: [
          'The gap property works natively in Flexbox in all modern browsers without negative margin wrappers.',
          'align-content only takes effect when there is extra space on the cross axis AND multiple flex lines exist.',
          'align-items aligns items within each individual line; align-content aligns the lines themselves.'
        ],
        keyTakeaways: [
          'Use flex-wrap: wrap to prevent items from squishing or overflowing.',
          'Use gap for clean row and column gutter spacing.',
          'align-content controls spacing between wrapped lines.'
        ],
        codeSample: {
          title: 'Responsive Multi-Line Tag Cloud',
          description: 'Fluid wrapped badges with native gap',
          language: 'css',
          code: `.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 12px; /* row-gap: 10px, column-gap: 12px */
  align-content: flex-start;
}

.tag-pill {
  padding: 6px 14px;
  background-color: #1e293b;
  border-radius: 9999px;
  white-space: nowrap;
}`
        },
        quiz: [
          {
            id: 'q3-3',
            question: 'What is the key difference between align-items and align-content in Flexbox?',
            options: [
              'align-items is for grid; align-content is for flexbox',
              'align-items aligns items within their single line; align-content aligns multiple lines across the container',
              'align-content only works when flex-direction is column',
              'There is no difference; they are aliases'
            ],
            correctIndex: 1,
            explanation: 'align-items aligns items within each line along the cross axis. align-content distributes extra space between multiple wrapped lines.'
          },
          {
            id: 'q3-4',
            question: 'Why is the native "gap" property superior to margin for flex items?',
            options: [
              'gap only applies spacing between adjacent siblings, eliminating unwanted outer edges',
              'gap renders on the GPU compositor thread',
              'gap prevents images from lazy loading',
              'gap enables subgrid support'
            ],
            correctIndex: 0,
            explanation: 'gap strictly applies gutters between items, removing the need for :first-child / :last-child margin resets or negative margin container compensations.'
          }
        ],
        badgeReward: 'Flex Wrap Specialist',
        playgroundType: 'flexbox'
      },
      {
        id: 'css-grid-2d-blueprint',
        title: 'CSS Grid 2D Blueprint: Tracks, fr Unit & Grid Areas',
        subtitle: 'The 2-Dimensional Architect: Defining rows and columns simultaneously',
        chapterId: 'ch-flexbox-grid',
        level: 'Intermediate',
        estimatedMinutes: 10,
        summary: 'CSS Grid is the only native 2D layout system in CSS, managing rows and columns concurrently. The fractional fr unit represents a fraction of free space in the grid container.',
        realWorldScenarioTitle: 'Magazine & Newspaper Dashboard Layouts',
        realWorldScenarioDescription: 'A modern SaaS analytics dashboard features a top metric bar, a large 2-span telemetry chart, and a side activity feed. grid-template-areas makes the entire page structure readable at a single glance in plain text.',
        mentalModelAnalogy: 'Think of CSS Grid like an architectural floor plan. You draw a grid of vertical walls (columns) and horizontal floors (rows). You name the rooms (grid-template-areas: "header header" "sidebar main" "footer footer"). Then you place your furniture into rooms by name (grid-area: header)—no coordinate math required!',
        underTheHoodNotes: [
          'fr units are calculated after all non-flexible tracks (px, rem, auto) and gaps are subtracted.',
          'Grid lines are indexed starting at 1 (not 0); negative indexes count backward from the end (-1).',
          'grid-template-areas automatically generates named grid line identifiers like header-start and header-end.'
        ],
        keyTakeaways: [
          'Grid coordinates rows and columns at the same time.',
          '1fr represents 1 share of remaining free space.',
          'Use grid-template-areas for expressive ASCII-art layouts.'
        ],
        codeSample: {
          title: 'Dashboard Grid with Named Areas',
          description: 'Semantic 2D layout with grid-template-areas',
          language: 'css',
          code: `.dashboard {
  display: grid;
  grid-template-columns: 240px 1fr 300px;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "nav    header  header"
    "nav    main    aside"
    "nav    footer  footer";
  min-height: 100vh;
  gap: 16px;
}

.sidebar { grid-area: nav; }
.main-chart { grid-area: main; }
.feed-aside { grid-area: aside; }`
        },
        quiz: [
          {
            id: 'q3-5',
            question: 'What does the fractional unit "1fr" represent in CSS Grid?',
            options: [
              '1% of the total container width',
              'One fraction of the available free space after fixed tracks and gaps are deducted',
              'The height of one standard font row',
              'A frame in an active CSS animation'
            ],
            correctIndex: 1,
            explanation: 'The fr unit represents a fraction of remaining free space after fixed dimensions (like pixels or rems) and gaps have been allocated.'
          },
          {
            id: 'q3-6',
            question: 'In CSS Grid line numbering, what does line index "-1" signify?',
            options: [
              'An invalid grid error',
              'The very last grid line at the trailing edge of the grid',
              'The first line before the grid starts',
              'A sticky grid line'
            ],
            correctIndex: 1,
            explanation: 'Negative grid line numbers count backward from the end; -1 represents the final track line of the grid.'
          }
        ],
        badgeReward: 'Grid Blueprint Master',
        playgroundType: 'grid'
      },
      {
        id: 'responsive-grid-auto-fit-fill',
        title: 'Responsive Grid Without Media Queries (repeat, auto-fit, minmax)',
        subtitle: 'The Holy Grail Grid Formula: Fluid column scaling without writing a single breakpoint',
        chapterId: 'ch-flexbox-grid',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'By combining repeat(), auto-fit or auto-fill, and minmax(), you can create completely fluid, multi-column card grids that automatically break into fewer or more columns based on container width—without a single @media query.',
        realWorldScenarioTitle: 'Fluid E-Commerce Product Catalog',
        realWorldScenarioDescription: 'An online store catalog displays product cards on screens from 320px mobile to 4K monitors. Using repeat(auto-fit, minmax(280px, 1fr)) guarantees cards are never squished below 280px while filling 100% of the screen.',
        mentalModelAnalogy: 'Imagine an accordion organizer rack. You tell the rack: "Every pocket must be at least 280px wide (minmax), but if there is extra space on the shelf, stretch them equally (1fr). When the shelf gets too narrow, wrap the extra pockets onto the shelf below (auto-fit)." The rack adjusts automatically whether it sits on a desk or a dining table!',
        underTheHoodNotes: [
          'auto-fit collapses empty tracks down to 0px, allowing filled tracks to stretch to fill the full container.',
          'auto-fill preserves empty tracks, creating empty phantom columns if space permits.',
          'minmax(min, max) clamps track sizes between minimum and maximum bounds.'
        ],
        keyTakeaways: [
          'repeat(auto-fit, minmax(280px, 1fr)) is the ultimate responsive card pattern.',
          'auto-fit stretches active items to occupy all remaining row space.',
          'Eliminates dozens of redundant @media screen breakpoints.'
        ],
        codeSample: {
          title: 'The Universal Auto-Responsive Grid Pattern',
          description: 'Responsive product card grid with zero media queries',
          language: 'css',
          code: `.product-grid {
  display: grid;
  /* Auto-responsive columns: minimum 280px, maximum 1fr */
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.product-card {
  background-color: #0f172a;
  border-radius: 12px;
  padding: 20px;
}`
        },
        quiz: [
          {
            id: 'q3-7',
            question: 'What is the key difference between auto-fit and auto-fill in repeat(auto-..., minmax(...))?',
            options: [
              'auto-fit only works with pixels; auto-fill works with rem',
              'auto-fit collapses empty tracks to 0px so filled items stretch; auto-fill maintains empty phantom tracks',
              'auto-fill is deprecated in modern CSS specifications',
              'auto-fit requires media queries'
            ],
            correctIndex: 1,
            explanation: 'auto-fit collapses unfilled tracks to zero width so existing items expand to fill the full container width, whereas auto-fill preserves empty tracks.'
          },
          {
            id: 'q3-8',
            question: 'What happens if a screen is 300px wide in a grid with "repeat(auto-fit, minmax(280px, 1fr))"?',
            options: [
              'The grid overflows by 20px',
              'The grid generates exactly 1 column that spans the full 300px',
              'The grid breaks onto two 150px columns',
              'It throws a layout warning'
            ],
            correctIndex: 1,
            explanation: 'Because 300px can only fit one 280px minimum track, exactly 1 column is created, which then expands to 1fr (the full 300px width).'
          }
        ],
        badgeReward: 'Auto-Grid Alchemist',
        playgroundType: 'grid'
      },
      {
        id: 'css-subgrid',
        title: 'CSS Subgrid: Aligning Nested Children Across Cards',
        subtitle: 'The Perfect Card Alignment: Inheriting parent grid tracks into nested children',
        chapterId: 'ch-flexbox-grid',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'CSS Subgrid (grid-template-rows: subgrid or grid-template-columns: subgrid) allows nested child elements to align directly with their parent grid tracks, solving the age-old problem of mismatched card headers, images, and button footers.',
        realWorldScenarioTitle: 'Pricing Tables with Perfectly Aligned Feature Lists',
        realWorldScenarioDescription: 'In a 3-tier pricing table, Tier 2 has a long 3-line description, pushing its buy button down while Tiers 1 and 3 buttons sit higher. With subgrid, all card titles, descriptions, and CTA buttons lock into shared horizontal lines.',
        mentalModelAnalogy: 'Imagine a multi-tier bookcase where the outer frame has shelves built into the wall. Without subgrid, each cardboard box placed on a shelf has its own internal divider glued inside at random heights. With subgrid, the cardboard boxes have slots cut into their sides that lock directly into the master bookcase shelves!',
        underTheHoodNotes: [
          'Subgrid items must span the required number of tracks in the parent grid (e.g. grid-row: span 3).',
          'Subgrid inherits the track sizing, line names, and gaps of the parent grid tracks it covers.',
          'Supported across all modern evergreen browsers (Chrome, Edge, Firefox, Safari).'
        ],
        keyTakeaways: [
          'Subgrid aligns nested items directly to parent track lines.',
          'Perfect for card designs with uneven title lengths and bottom-aligned buttons.',
          'Declare grid-template-rows: subgrid on child cards spanning multiple rows.'
        ],
        codeSample: {
          title: 'Pricing Card Grid with Subgrid',
          description: 'Locking card titles, bodies, and footers across rows',
          language: 'css',
          code: `.pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  /* Parent defines row templates for all cards */
  grid-auto-rows: auto 1fr auto;
  gap: 24px;
}

.pricing-card {
  display: grid;
  /* Span 3 parent rows and inherit their track sizes */
  grid-row: span 3;
  grid-template-rows: subgrid;
  background-color: #0f172a;
  border-radius: 16px;
}`
        },
        quiz: [
          {
            id: 'q3-9',
            question: 'What problem does CSS Subgrid primarily solve in web layout design?',
            options: [
              'It allows flexbox to render 3D perspective',
              'It enables nested children inside separate cards to align to a shared parent grid track',
              'It eliminates the need for HTML DOM elements',
              'It automatically generates responsive font sizes'
            ],
            correctIndex: 1,
            explanation: 'Subgrid allows nested child components (like card headers, content bodies, and footer buttons) to align to the outer parent grid tracks, keeping sibling cards perfectly synchronized.'
          },
          {
            id: 'q3-10',
            question: 'What must a child element do to use "grid-template-rows: subgrid"?',
            options: [
              'It must span multiple tracks on the parent grid (e.g., grid-row: span 3)',
              'It must have position: absolute applied',
              'It must declare display: flex',
              'It must be the first child of the document'
            ],
            correctIndex: 0,
            explanation: 'To participate in the parent grid tracks, the subgridded child must declare how many parent tracks it spans (e.g. grid-row: span 3).'
          }
        ],
        badgeReward: 'Subgrid Architect',
        playgroundType: 'grid'
      }
    ]
  },

  // ==================== CHAPTER 4: RESPONSIVE & CONTAINER QUERIES ====================
  {
    id: 'ch-responsive-cq',
    number: 4,
    title: 'Responsive Design & Container Queries',
    subtitle: 'From viewport queries to component-driven container autonomy',
    description: 'Transition from legacy screen-width thinking to component container autonomy: Modern range media queries, fluid typography with clamp(), and CSS Container Queries (@container).',
    level: 'Intermediate',
    iconName: 'Smartphone',
    color: 'from-emerald-500 to-green-600',
    gradient: 'from-emerald-500/20 via-green-500/10 to-transparent',
    topics: [
      {
        id: 'modern-media-queries-range',
        title: 'Mobile-First Design & Modern Range Media Queries',
        subtitle: 'The Mathematical Upgrade: Replacing min-width boilerplate with mathematical range syntax',
        chapterId: 'ch-responsive-cq',
        level: 'Intermediate',
        estimatedMinutes: 8,
        summary: 'Media queries allow styles to adapt based on device characteristics. Modern CSS introduces mathematical range syntax (@media (width >= 768px)) and user-preference queries (prefers-color-scheme, prefers-reduced-motion).',
        realWorldScenarioTitle: 'Accessible Motion & Dark Mode Theming',
        realWorldScenarioDescription: 'Users with vestibular disorders can experience nausea from fast parallax animations. Checking @media (prefers-reduced-motion: reduce) disables jarring motion for sensitive users automatically.',
        mentalModelAnalogy: 'Think of Mobile-First CSS like packing a compact backpack for a trip. You pack only the lightweight essentials first (mobile styles). As you gain access to a larger suitcase (tablet) or a moving van (desktop monitor), you unpack extra luxuries and wide multi-column features.',
        underTheHoodNotes: [
          'Modern range syntax: @media (600px <= width <= 1024px) replaces clunky and (min-width: 600px) and (max-width: 1024px).',
          'prefers-color-scheme: dark queries user OS theme settings directly.',
          'prefers-reduced-motion: reduce is an essential WCAG accessibility requirement.'
        ],
        keyTakeaways: [
          'Write mobile-first default styles, then layer desktop enhancements with width >=.',
          'Modern range syntax (width >= 768px) is cleaner and less error-prone.',
          'Always respect prefers-reduced-motion for user accessibility.'
        ],
        codeSample: {
          title: 'Modern Range & Preference Media Queries',
          description: 'Mathematical syntax and reduced motion accessibility',
          language: 'css',
          code: `/* Modern range media query syntax */
@media (width >= 768px) {
  .hero-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}

/* Specific viewport window bounds */
@media (480px <= width <= 900px) {
  .tablet-banner { display: block; }
}

/* Accessibility: Honor reduced motion preferences */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}`
        },
        quiz: [
          {
            id: 'q4-1',
            question: 'What is the modern CSS equivalent of "@media (min-width: 768px)"?',
            options: [
              '@media (width >= 768px)',
              '@media (width == 768px)',
              '@media [min: 768px]',
              '@media (screen: 768px)'
            ],
            correctIndex: 0,
            explanation: 'Modern CSS media queries support mathematical comparison operators: (width >= 768px) replaces the legacy (min-width: 768px).'
          },
          {
            id: 'q4-2',
            question: 'Why should you include "@media (prefers-reduced-motion: reduce)" in your stylesheets?',
            options: [
              'To speed up CPU benchmarks on low-end laptops',
              'To prevent motion sickness and vertigo in users with vestibular disorders',
              'To reduce mobile network data consumption',
              'It is required for Google AdSense compliance'
            ],
            correctIndex: 1,
            explanation: 'Honoring prefers-reduced-motion protects users with vestibular and motion-sensitivity conditions from experiencing dizziness or nausea.'
          }
        ],
        badgeReward: 'Responsive Specialist',
        playgroundType: 'boxmodel'
      },
      {
        id: 'container-queries-architecture',
        title: 'Container Queries (@container & container-type)',
        subtitle: 'The Component Revolution: Styling components based on their parent box width, not the screen',
        chapterId: 'ch-responsive-cq',
        level: 'Advanced',
        estimatedMinutes: 10,
        summary: 'Container Queries (@container) allow components to adapt based on the size of their immediate parent container rather than the global viewport window, enabling truly reusable, self-contained design system components.',
        realWorldScenarioTitle: 'The Universal Card Component',
        realWorldScenarioDescription: 'A user profile card is displayed in a narrow 300px sidebar AND in a wide 900px main content feed. With media queries, the card cannot know where it lives. With container queries, the card formats itself as a horizontal banner in the main feed and a vertical stack in the sidebar automatically!',
        mentalModelAnalogy: 'Imagine a chameleon. A traditional media query chameleon only looks out the window at the weather in the entire city (the viewport width). A Container Query chameleon looks directly at the branch it is sitting on (its parent container)! If placed on a small twig (narrow sidebar), it tucks in; if placed on a wide branch (main feed), it spreads out.',
        underTheHoodNotes: [
          'To create a query container, set container-type: inline-size (or container: name / inline-size).',
          'Setting container-type creates an independent containment context, preventing layout feedback loops.',
          'Container Query Units: 1cqi = 1% of container inline size; 1cqb = 1% of container block size.'
        ],
        keyTakeaways: [
          'Declare container-type: inline-size on the parent wrapper.',
          'Write @container (min-width: 400px) to style child components.',
          'Components become 100% portable across any layout position.'
        ],
        codeSample: {
          title: 'Container Queries in Action',
          description: 'Self-responsive card adapting to its container width',
          language: 'css',
          code: `/* 1. Establish the container context on the parent */
.card-wrapper {
  container-type: inline-size;
  container-name: product-card;
}

/* 2. Default: Mobile/narrow vertical layout */
.card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* 3. When parent container is 450px or wider: Switch to horizontal banner */
@container product-card (min-width: 450px) {
  .card {
    flex-direction: row;
    align-items: center;
  }
  .card-image {
    width: 140px;
  }
}`
        },
        quiz: [
          {
            id: 'q4-3',
            question: 'What declaration must be added to a parent element to enable "@container" queries on its children?',
            options: [
              'contain: layout paint',
              'container-type: inline-size (or normal / size)',
              'display: container',
              'position: relative'
            ],
            correctIndex: 1,
            explanation: 'A parent element must declare container-type (typically inline-size) to register itself as a valid query container.'
          },
          {
            id: 'q4-4',
            question: 'What does the container query unit "1cqi" represent?',
            options: [
              '1% of the global viewport width',
              '1% of the query container inline size (width in horizontal writing modes)',
              '1 character width in the container',
              '1 container query iteration count'
            ],
            correctIndex: 1,
            explanation: '1cqi represents 1% of the container inline size (width in standard horizontal writing modes).'
          }
        ],
        badgeReward: 'Container Query Pioneer',
        playgroundType: 'boxmodel'
      },
      {
        id: 'fluid-typography-clamp',
        title: 'Fluid Typography & Math: clamp(), min(), max() & calc()',
        subtitle: 'The Smooth Scale: Continuously adapting font sizes and spacing without step breakpoints',
        chapterId: 'ch-responsive-cq',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'CSS mathematical functions (clamp, min, max, calc) allow fluid scaling of typography, margins, and layouts. clamp(MIN, VAL, MAX) smooths font sizes across viewport changes without jumping at breakpoints.',
        realWorldScenarioTitle: 'Hero Headline Responsive Typography',
        realWorldScenarioDescription: 'An h1 headline must not look microscopic on an iPhone (minimum 2rem) or monstrously huge on an ultrawide 4K monitor (maximum 5rem). clamp(2rem, 5vw + 1rem, 5rem) smoothly scales in-between.',
        mentalModelAnalogy: 'Imagine a smart hydraulic shock absorber. You set a lower safety bumper (minimum value) and an upper ceiling bumper (maximum value). In between, the spring flexes smoothly with the road bumps (viewport width). It never compresses below the floor or punches through the ceiling!',
        underTheHoodNotes: [
          'clamp(MIN, PREFERRED, MAX) is equivalent to max(MIN, min(PREFERRED, MAX)).',
          'Combining relative units like rem with viewport units (vw) ensures font scaling honors accessibility user font zoom settings.',
          'calc() handles mixed units naturally (e.g. calc(100% - 32px)).'
        ],
        keyTakeaways: [
          'Use clamp() for fluid font sizes that never exceed minimum or maximum bounds.',
          'Always include rem in the preferred calculation to respect user accessibility font zoom.',
          'min() and max() select the smallest or largest of comma-separated expressions.'
        ],
        codeSample: {
          title: 'Fluid Typography with clamp()',
          description: 'Smoothly scaling headline from 32px to 72px',
          language: 'css',
          code: `/* Fluid heading: 
   - Minimum: 2rem (32px)
   - Preferred: 4vw + 1rem (grows with screen)
   - Maximum: 4.5rem (72px)
*/
h1.hero-title {
  font-size: clamp(2rem, 4vw + 1rem, 4.5rem);
  line-height: 1.1;
}

/* Fluid responsive padding */
.page-container {
  padding-inline: clamp(1rem, 5vw, 4rem);
}`
        },
        quiz: [
          {
            id: 'q4-5',
            question: 'What are the three arguments of the CSS clamp() function in order?',
            options: [
              'clamp(PREFERRED, MIN, MAX)',
              'clamp(MIN, PREFERRED, MAX)',
              'clamp(MAX, PREFERRED, MIN)',
              'clamp(INITIAL, STEP, TARGET)'
            ],
            correctIndex: 1,
            explanation: 'clamp() takes exactly three parameters: clamp(minimum, preferred value, maximum).'
          },
          {
            id: 'q4-6',
            question: 'Why should you include "rem" in the preferred value of clamp() rather than pure "vw" (e.g., clamp(2rem, 4vw + 1rem, 4rem))?',
            options: [
              'Because pure vw crashes mobile Safari',
              'To ensure the font size responds when visually impaired users zoom their default browser font settings',
              'Because calc() requires rem',
              'To enable subpixel rendering'
            ],
            correctIndex: 1,
            explanation: 'Using pure vw causes the text to ignore the user browser font size zoom settings, violating WCAG accessibility guidelines.'
          }
        ],
        badgeReward: 'Fluid Math Wizard',
        playgroundType: 'boxmodel'
      }
    ]
  },

  // ==================== CHAPTER 5: MODERN SELECTORS & CASCADE LAYERS ====================
  {
    id: 'ch-selectors-layers',
    number: 5,
    title: 'Modern Selectors, Scoping & Cascade Layers',
    subtitle: 'The new era of CSS architecture: :has(), :is(), @layer, and @scope',
    description: 'Explore the modern selector engine: The :has() relational parent selector, forgiving selectors with :is() and :where(), specificity reset layers with @layer, and native style encapsulation with @scope.',
    level: 'Advanced',
    iconName: 'Sparkles',
    color: 'from-purple-500 to-violet-600',
    gradient: 'from-purple-500/20 via-violet-500/10 to-transparent',
    topics: [
      {
        id: 'the-has-parent-selector',
        title: 'The Relational Parent Selector (:has())',
        subtitle: 'The Holy Grail of CSS: Styling parents based on their children and sibling states',
        chapterId: 'ch-selectors-layers',
        level: 'Advanced',
        estimatedMinutes: 10,
        summary: 'The :has() pseudo-class acts as a parent and relational selector. It allows developers to style an element based on whether it contains certain descendants or is followed by matching sibling elements without JavaScript.',
        realWorldScenarioTitle: 'Form Validation & Dynamic Card Modifiers',
        realWorldScenarioDescription: 'Highlighting a form card with a red border when ANY nested input is invalid used to require JavaScript state listeners. In modern CSS: form:has(input:invalid) styles the parent form instantly!',
        mentalModelAnalogy: 'For 25 years, CSS selectors could only look forward and downward—a parent element could never know what children were inside its house. The :has() selector gave parents security cameras! A parent card can now check: "Do I have an image inside me? If so, paint my background dark blue and adjust my layout."',
        underTheHoodNotes: [
          'Previous performance concerns were solved by browser engines indexing relational links in the DOM tree.',
          'Specificity of :has() is the specificity of its highest-weight selector argument.',
          ':has() cannot be nested inside another :has().'
        ],
        keyTakeaways: [
          ':has() is the native CSS parent selector.',
          'Style containers conditionally based on children states (e.g. :has(:focus)).',
          'Supported natively across 100% of modern evergreen browsers.'
        ],
        codeSample: {
          title: ':has() Relational Selectors in Practice',
          description: 'Parent styling based on child states',
          language: 'css',
          code: `/* Style the entire card when it contains a hero image */
.card:has(img.hero) {
  grid-template-rows: 200px 1fr auto;
  border-color: #38bdf8;
}

/* Highlight form container when an input inside is invalid */
form:has(input:user-invalid) {
  border-left: 4px solid #ef4444;
}

/* Darken page backdrop when a modal is open */
body:has(dialog[open]) {
  overflow: hidden;
}`
        },
        quiz: [
          {
            id: 'q5-1',
            question: 'What does the selector "article:has(figure)" target?',
            options: [
              'All <figure> elements that have an <article> ancestor',
              'All <article> elements that contain at least one <figure> descendant',
              'All sibling figures directly next to an article',
              'Only figures that have captions'
            ],
            correctIndex: 1,
            explanation: 'article:has(figure) targets the <article> element itself, specifically when it contains one or more <figure> elements.'
          },
          {
            id: 'q5-2',
            question: 'Can you nest a :has() pseudo-class inside another :has() (e.g., :has(:has(.x)))?',
            options: [
              'Yes, up to 3 levels deep',
              'No, pseudo-class nesting of :has() inside :has() is strictly forbidden to prevent infinite loops',
              'Only when using CSS preprocessors like Sass',
              'Yes, but only inside @layer blocks'
            ],
            correctIndex: 1,
            explanation: 'The CSS Selectors Level 4 specification explicitly forbids nesting :has() inside :has() to prevent catastrophic recursion and parser loops.'
          }
        ],
        badgeReward: 'Parent Selector Master',
        playgroundType: 'has-selector'
      },
      {
        id: 'cascade-layers-layer',
        title: 'Cascade Layers (@layer): Architecting Specificity',
        subtitle: 'The Specificity Firewall: Organizing styles into layered priority strata',
        chapterId: 'ch-selectors-layers',
        level: 'Advanced',
        estimatedMinutes: 10,
        summary: 'Cascade Layers (@layer) introduce an explicit priority ordering for styles that supersedes selector specificity. Styles in a higher layer always override styles in a lower layer, regardless of selector weight.',
        realWorldScenarioTitle: 'Overriding Heavy Third-Party UI Frameworks',
        realWorldScenarioDescription: 'A third-party component library uses high-specificity selectors like #app .theme-dark .btn-primary. By importing it inside @layer vendor, your single un-layered .btn { color: white; } override wins effortlessly without !important!',
        mentalModelAnalogy: 'Think of Cascade Layers like geological strata in rock formations. The bottom layer is Reset/Base, the middle is Components, and the top layer is Utilities. A single grain of sand (low-specificity class) placed on the top layer physically sits above a massive boulder (high-specificity ID selector) buried in the bottom layer!',
        underTheHoodNotes: [
          'Layer order is established by declaration order: @layer reset, base, components, utilities.',
          'Styles NOT in any layer (un-layered styles) have higher priority than all layered styles for normal declarations.',
          '!important in layers reverses priority: lower layers with !important beat higher layers with !important.'
        ],
        keyTakeaways: [
          'Layer order beats selector specificity for normal rules.',
          'Declare layer order upfront at the top of your main CSS bundle.',
          'Un-layered styles win over layered styles, making overrides trivial.'
        ],
        codeSample: {
          title: 'Cascade Layers Architecture',
          description: 'Organizing reset, components, and utility layers',
          language: 'css',
          code: `/* 1. Define explicit priority order upfront (lowest to highest) */
@layer reset, base, components, utilities;

/* 2. Low priority reset */
@layer reset {
  h1, h2, p { margin: 0; }
}

/* 3. Component layer */
@layer components {
  /* High specificity ID inside components layer */
  #main-nav .menu-item {
    color: #94a3b8;
  }
}

/* 4. Utilities layer - WINS over components even with a simple class! */
@layer utilities {
  .text-white {
    color: #ffffff;
  }
}`
        },
        quiz: [
          {
            id: 'q5-3',
            question: 'Between a high-specificity selector in a lower @layer and a single class in a higher @layer, which rule wins?',
            options: [
              'The high-specificity selector in the lower layer',
              'The single class in the higher layer',
              'The browser flips a coin',
              'The rule written first in source order'
            ],
            correctIndex: 1,
            explanation: 'Layer order takes precedence before specificity in the cascade algorithm. Normal rules in a higher layer always defeat rules in a lower layer regardless of specificity.'
          },
          {
            id: 'q5-4',
            question: 'Where do un-layered styles (styles written outside any @layer) sit in the cascade priority hierarchy?',
            options: [
              'Below all layers',
              'Between reset and components',
              'Above all layered styles for normal declarations',
              'Un-layered styles are invalid in modern CSS'
            ],
            correctIndex: 2,
            explanation: 'Un-layered styles have higher priority than all layered styles, ensuring quick developer overrides or legacy styles can always override layered design systems.'
          }
        ],
        badgeReward: 'Cascade Layer Architect',
        playgroundType: 'cascade'
      }
    ]
  },

  // ==================== CHAPTER 6: COLORS, THEMING & VISUAL EFFECTS ====================
  {
    id: 'ch-colors-theming',
    number: 6,
    title: 'Colors, Theming, Custom Properties & Effects',
    subtitle: 'Modern color spaces (OKLCH), dynamic design tokens and visual shaders',
    description: 'Design with cutting-edge color models: OKLCH perceptual uniformity, color-mix(), runtime theming with CSS Custom Properties (--variables), and backdrop filters.',
    level: 'Advanced',
    iconName: 'Palette',
    color: 'from-pink-500 to-rose-600',
    gradient: 'from-pink-500/20 via-rose-500/10 to-transparent',
    topics: [
      {
        id: 'oklch-modern-color-spaces',
        title: 'Modern Color Spaces: OKLCH, Display-P3 & color-mix()',
        subtitle: 'Perceptual Uniformity: Eliminating muddy gradient dead zones with OKLCH',
        chapterId: 'ch-colors-theming',
        level: 'Advanced',
        estimatedMinutes: 9,
        summary: 'Legacy sRGB colors (hex, rgb, hsl) distort perceived brightness across hues. OKLCH (Lightness, Chroma, Hue) provides perceptually uniform color creation with access to wide-gamut Display-P3 monitors.',
        realWorldScenarioTitle: 'Accessible Brand Color Palette Generation',
        realWorldScenarioDescription: 'In HSL, yellow and blue at 50% lightness have drastically different perceived brightness, making contrast compliance painful. In OKLCH, a lightness of 0.7 has identical perceived luminance across all hues.',
        mentalModelAnalogy: 'Imagine tuning a musical instrument. In legacy sRGB, playing note C makes the volume blast at 100dB, but playing note G drops the volume down to a whisper at 20dB. OKLCH is like a professional studio compressor: every hue sings at the exact same perceived volume (luminance)!',
        underTheHoodNotes: [
          'OKLCH formula: oklch(L C H / alpha) where L is lightness (0-1), C is chroma (saturation), and H is hue angle (0-360).',
          'color-mix(in oklch, var(--primary) 70%, white) blends colors with mathematically smooth gradients without muddy gray midpoints.',
          'Display-P3 displays 25% more vibrant green and red shades than standard sRGB.'
        ],
        keyTakeaways: [
          'OKLCH guarantees identical perceived brightness across all hues.',
          'color-mix() allows dynamic tint and shade generation at runtime.',
          'Eliminates gray/muddy gradient dead zones.'
        ],
        codeSample: {
          title: 'OKLCH Theming & Dynamic Mixing',
          description: 'Wide-gamut colors and programmatic tints',
          language: 'css',
          code: `:root {
  /* OKLCH: Lightness (70%), Chroma (0.19), Hue (250 - Royal Blue) */
  --brand-primary: oklch(0.7 0.19 250);
  
  /* Create an accessible lighter tint dynamically */
  --brand-tint: color-mix(in oklch, var(--brand-primary) 30%, white);
  
  /* Create an accessible dark shade dynamically */
  --brand-shade: color-mix(in oklch, var(--brand-primary) 60%, black);
}

.button {
  background-color: var(--brand-primary);
  color: white;
}`
        },
        quiz: [
          {
            id: 'q6-1',
            question: 'What is the primary advantage of the OKLCH color space over legacy HSL or RGB?',
            options: [
              'It uses fewer bytes of memory',
              'It is perceptually uniform, meaning identical lightness values have identical perceived brightness across all hues',
              'It only works with SVG elements',
              'It does not require alpha channels'
            ],
            correctIndex: 1,
            explanation: 'OKLCH is designed based on human visual perception: two colors with the same lightness value will actually look equally bright to the human eye, preventing contrast anomalies.'
          },
          {
            id: 'q6-2',
            question: 'What does "color-mix(in oklch, blue 40%, white)" accomplish in CSS?',
            options: [
              'It creates an animated color transition',
              'It blends 40% blue with 60% white inside the OKLCH color space',
              'It checks if the monitor supports HDR',
              'It resets the color back to browser default'
            ],
            correctIndex: 1,
            explanation: 'color-mix() blends two colors together according to the specified percentage and interpolation color space (in this case, OKLCH).'
          }
        ],
        badgeReward: 'Color Space Master',
        playgroundType: 'cascade'
      },
      {
        id: 'css-custom-properties-theming',
        title: 'CSS Custom Properties (Variables) & Runtime Theming',
        subtitle: 'Dynamic Design Tokens: Cascading variables, scopes, and instant theme swaps',
        chapterId: 'ch-colors-theming',
        level: 'Intermediate',
        estimatedMinutes: 9,
        summary: 'CSS Custom Properties (--custom-name) are dynamic, cascading variables that can be modified at runtime via CSS rules or JavaScript. Unlike Sass variables, CSS Custom Properties participate in the DOM cascade.',
        realWorldScenarioTitle: 'Zero-Recompile Dark Mode Toggle',
        realWorldScenarioDescription: 'Switching an entire enterprise application from Light to Dark mode by simply toggling a data-theme="dark" attribute on the <html> tag, updating thousands of colors instantaneously.',
        mentalModelAnalogy: 'Think of compile-time variables (like Sass $color) like ink printed on paper—once printed, it can never change without reprinting the whole book. CSS Custom Properties (--color) are like dynamic digital LED billboards—change a single master power switch, and every display in the entire stadium updates in a millisecond!',
        underTheHoodNotes: [
          'CSS variables are resolved during the computed value stage of the rendering pipeline.',
          'Custom properties can store anything: colors, pixel values, grid templates, or even CSS functions.',
          'CSS @property rule allows registering custom properties with typed syntax and default fallbacks.'
        ],
        keyTakeaways: [
          'CSS Custom Properties cascade down the DOM tree naturally.',
          'Toggle themes instantly by overriding variables on parent scopes.',
          'Use var(--name, fallback) to provide resilient fallbacks.'
        ],
        codeSample: {
          title: 'Dynamic Theme Switching with CSS Variables',
          description: 'Dark/Light mode token architecture',
          language: 'css',
          code: `:root {
  --bg-primary: #ffffff;
  --text-primary: #0f172a;
  --border-subtle: #e2e8f0;
}

/* Dark mode theme token override */
[data-theme="dark"] {
  --bg-primary: #070b16;
  --text-primary: #f8fafc;
  --border-subtle: #1e293b;
}

body {
  background-color: var(--bg-primary);
  color: var(--text-primary);
}`
        },
        quiz: [
          {
            id: 'q6-3',
            question: 'What is the key difference between CSS Custom Properties (--var) and Sass variables ($var)?',
            options: [
              'CSS Custom Properties participate in the runtime DOM cascade and can be modified live by JavaScript; Sass variables are static compile-time replacements',
              'Sass variables can store colors while CSS variables can only store numbers',
              'CSS Custom Properties are deprecated in CSS3',
              'There is no difference'
            ],
            correctIndex: 0,
            explanation: 'CSS Custom Properties are live browser runtime tokens that cascade down the DOM and can be read/updated dynamically with document.documentElement.style.setProperty().'
          },
          {
            id: 'q6-4',
            question: 'What does the second argument in "var(--accent-color, #38bdf8)" provide?',
            options: [
              'A transition duration',
              'A fallback value if --accent-color is undefined or invalid',
              'A dark-mode alternative',
              'The opacity multiplier'
            ],
            correctIndex: 1,
            explanation: 'The second parameter in var() is an optional fallback value used when the referenced custom property has not been defined in scope.'
          }
        ],
        badgeReward: 'Tokens Architect',
        playgroundType: 'cascade'
      }
    ]
  },

  // ==================== CHAPTER 7: ANIMATIONS & RENDERING PERFORMANCE ====================
  {
    id: 'ch-animations-perf',
    number: 7,
    title: 'Transitions, Animations & Rendering Performance',
    subtitle: 'From CSS keyframes to GPU compositor pipelines and 60fps animations',
    description: 'Master hardware-accelerated motion: CSS transitions, timing curves (cubic-bezier), multi-step @keyframes, scroll-driven animations, and the browser Critical Rendering Path.',
    level: 'Master',
    iconName: 'Zap',
    color: 'from-amber-400 to-rose-500',
    gradient: 'from-amber-400/20 via-rose-500/10 to-transparent',
    topics: [
      {
        id: 'browser-rendering-pipeline',
        title: 'The Critical Rendering Path: Layout (Reflow), Paint & Composite',
        subtitle: 'The 60fps Rule: Why animating transform and opacity prevents jank',
        chapterId: 'ch-animations-perf',
        level: 'Master',
        estimatedMinutes: 10,
        summary: 'The browser rendering pipeline consists of JavaScript/CSS → Recalculate Styles → Layout (Reflow) → Paint → Composite. Animating top, left, width, or height triggers expensive Layout and Paint recalculations, causing animation jank.',
        realWorldScenarioTitle: 'Silky Smooth Mobile Hamburger Menus',
        realWorldScenarioDescription: 'Animating a mobile drawer with left: -300px to left: 0px causes dropped frames and stutter on low-end smartphones. Replacing it with transform: translateX(...) offloads rendering to the GPU compositor thread at 60fps.',
        mentalModelAnalogy: 'Imagine building a brick house. If you change the width of a pillar on the first floor (Layout/Reflow), you must recalculate the stability of the entire house and repaint every wall (Paint). But if you simply shine a light projector through a colored lens onto the wall (Composite via transform/opacity), you get instant motion without moving a single brick!',
        underTheHoodNotes: [
          'Layout (Reflow) calculates the exact geometry and position of all render objects.',
          'Paint fills pixels with colors, text, borders, and shadows into raster bitmap layers.',
          'Compositing merges layers onto the screen via the GPU without recalculating CPU layout or paint.',
          'The 4 Cheap Properties: transform (translate, scale, rotate), opacity, filter (sometimes), and clip-path.'
        ],
        keyTakeaways: [
          'Only animate transform and opacity for guaranteed 60fps.',
          'Never animate width, height, top, or left on interactive components.',
          'Use will-change sparingly to hint layer promotion to the browser.'
        ],
        codeSample: {
          title: 'High-Performance 60fps Animations',
          description: 'Compositor-only transforms vs expensive reflows',
          language: 'css',
          code: `/* BAD: Triggers expensive Layout (Reflow) on every frame */
.drawer-slow {
  transition: left 0.3s ease;
  left: -280px;
}
.drawer-slow.open {
  left: 0;
}

/* GOOD: 60fps GPU Composited - Zero Layout or Paint costs */
.drawer-fast {
  transform: translateX(-100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
}
.drawer-fast.open {
  transform: translateX(0);
}`
        },
        quiz: [
          {
            id: 'q7-1',
            question: 'Which pair of CSS properties can the browser animate strictly on the GPU compositor thread without triggering Layout or Paint?',
            options: [
              'width and height',
              'top and left',
              'transform and opacity',
              'margin and padding'
            ],
            correctIndex: 2,
            explanation: 'transform and opacity are handled directly on the compositor thread by the GPU, bypassing expensive CPU-based Layout (reflow) and Paint operations.'
          },
          {
            id: 'q7-2',
            question: 'What is a dangerous consequence of applying "will-change: transform" indiscriminately to hundreds of elements?',
            options: [
              'It causes the CSS parser to fail',
              'Excessive GPU VRAM consumption leading to browser crashes and memory thrashing',
              'It forces all fonts to fall back to Times New Roman',
              'It disables user touch scrolling'
            ],
            correctIndex: 1,
            explanation: 'will-change promotes elements to separate GPU memory backing layers. Overusing it exhausts GPU video memory and actually harms performance.'
          }
        ],
        badgeReward: 'Compositor Guru',
        playgroundType: 'animations'
      },
      {
        id: 'scroll-driven-animations',
        title: 'Scroll-Driven Animations (animation-timeline: scroll() & view())',
        subtitle: 'Zero-JavaScript Parallax: Linking CSS animations directly to scroll progress',
        chapterId: 'ch-animations-perf',
        level: 'Master',
        estimatedMinutes: 9,
        summary: 'Scroll-Driven Animations link @keyframes progress directly to scroll offsets using animation-timeline: scroll() or view(). This eliminates bulky JavaScript window scroll event listeners and IntersectionObservers.',
        realWorldScenarioTitle: 'Top Reading Progress Indicators',
        realWorldScenarioDescription: 'An article reading progress bar that stretches across the top of the window as the user reads down the page can now be authored in 4 lines of pure declarative CSS with zero JavaScript overhead.',
        mentalModelAnalogy: 'Traditional CSS animations are like playing a movie tape on a timer (duration: 3s). Scroll-Driven Animations turn the user scroll wheel into the hand crank of a projector: when the user scrolls down, the movie frames advance; when they scroll up, the movie rewinds!',
        underTheHoodNotes: [
          'scroll() links animation progress to scroll depth of a scroll container.',
          'view() links animation progress to an element visibility as it enters and leaves the scrollport.',
          'Executes on the compositor thread, meaning scroll animations never stutter even when the main JavaScript thread is busy.'
        ],
        keyTakeaways: [
          'Link @keyframes directly to scroll position with animation-timeline: scroll().',
          'Use view() for scroll-triggered entrance and reveal effects.',
          'Completely eliminates scroll event listeners and IntersectionObserver JavaScript.'
        ],
        codeSample: {
          title: 'Pure CSS Scroll Progress Bar',
          description: 'Zero-JS article scroll progress indicator',
          language: 'css',
          code: `/* Reading progress bar linked to page scroll */
.reading-progress-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background-color: #38bdf8;
  transform-origin: left;
  
  /* Link animation directly to root document scroll */
  animation: grow-progress auto linear;
  animation-timeline: scroll(root block);
}

@keyframes grow-progress {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}`
        },
        quiz: [
          {
            id: 'q7-3',
            question: 'What does "animation-timeline: scroll()" do in modern CSS?',
            options: [
              'It forces the page to auto-scroll at a set interval',
              'It ties the progress of a @keyframes animation directly to the scroll offset of a scroll container',
              'It records user scrolling analytics',
              'It enables smooth mouse wheel scrolling'
            ],
            correctIndex: 1,
            explanation: 'animation-timeline: scroll() links the timeline of an animation to the physical scroll position of a scroll container instead of clock time.'
          },
          {
            id: 'q7-4',
            question: 'What is the main performance benefit of native CSS scroll-driven animations over JavaScript scroll listeners?',
            options: [
              'They can run asynchronously on the browser compositor thread without main-thread blocking',
              'They bypass CSS specificity',
              'They compress images automatically',
              'They prevent ad-blockers from running'
            ],
            correctIndex: 0,
            explanation: 'Native scroll-driven animations can run off-thread on the GPU compositor, ensuring silky 60fps/120fps motion even during heavy JavaScript garbage collection or CPU tasks.'
          }
        ],
        badgeReward: 'Scroll Motion Master',
        playgroundType: 'animations'
      }
    ]
  }
];

export function getTopicById(id: string) {
  for (const ch of chapters) {
    const found = ch.topics.find((t) => t.id === id);
    if (found) return { topic: found, chapter: ch };
  }
  return null;
}

export function getAllTopics() {
  return chapters.flatMap((c) => c.topics);
}
