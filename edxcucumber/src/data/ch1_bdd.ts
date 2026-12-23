import { Chapter } from '../types';

export const ch1Bdd: Chapter = {
  id: 'ch-bdd-core',
  number: 1,
  title: 'BDD Philosophy, Gherkin Syntax & Declarative Feature Files',
  subtitle: 'Three Amigos, Rule/Scenario anatomy, declarative behavior, Background & Example Mapping',
  description:
    'Learn why BDD is a collaboration practice — not just a test runner with English keywords. Write declarative `.feature` files using `Rule` and `Example Mapping` so Product, Dev, and QA share one living specification.',
  level: 'Beginner',
  iconName: 'BookMarked',
  color: '#84cc16',
  gradient: 'from-lime-500 to-green-600',
  topics: [
    {
      id: 'bdd-vs-tdd-three-amigos',
      title: 'BDD vs. TDD & The Three Amigos (Product, Dev, QA) Workflow',
      subtitle: 'Catching misunderstood requirements *before* anyone writes a single line of code',
      chapterId: 'ch-bdd-core',
      level: 'Beginner',
      estimatedMinutes: 11,
      summary:
        '**TDD** verifies *how* code works at the unit level (Red-Green-Refactor). **BDD** aligns **Product, Dev, and QA (the Three Amigos)** on *what* behavior the business actually expects — using concrete examples before coding begins.',
      realWorldScenarioTitle: 'Perfect Unit Tests, Wrong Business Rule',
      realWorldScenarioDescription:
        'A team shipped 100% unit-test coverage on a refund calculator, only to discover on launch day that Product expected prorated refunds excluding shipping fees.',
      mentalModelAnalogy:
        'TDD ensures the carpenter cuts straight boards; BDD makes sure the architect, carpenter, and inspector agreed on the blueprint *before* sawing.',
      underTheHoodNotes: [
        'BDD happens in **three stages**: Discovery (Three Amigos) → Formulation (Gherkin examples) → Automation (Cucumber glue).',
        'If QA writes `.feature` files alone *after* code is merged, you lose 80% of BDD’s value.',
        'Keep Three Amigos sessions short and focused: 15–25 minutes per story.'
      ],
      keyTakeaways: [
        'BDD is about **shared understanding** first and test automation second.',
        'Invite Product, Dev, and QA together during story discovery.',
        'TDD and BDD complement each other cleanly inside the test pyramid.'
      ],
      codeSample: {
        title: 'Living Story Example Agreed by the Three Amigos',
        description: 'Capture concrete business examples before writing implementation code.',
        language: 'gherkin',
        code: `Feature: Order Refunds
  Rule: Shipping fees are non-refundable after dispatch
    Example: Dispatched order returns item subtotal only
      Given an order of "$100" items and "$15" shipping was dispatched
      When the customer requests a full return
      Then the refund amount should be "$100"`
      },
      quiz: [
        {
          id: 'q-bdd-1-1',
          question: 'Who are the "Three Amigos" in a BDD discovery session?',
          options: [
            'Frontend, Backend, and DBA',
            'Product (Business), Developer, and QA/Tester',
            'Scrum Master, CEO, and HR',
            'Git, Docker, and Jenkins'
          ],
          correctIndex: 1,
          explanation: 'Product brings intent, Dev brings technical constraints, and QA brings edge cases.'
        },
        {
          id: 'q-bdd-1-2',
          question: 'When should teams ideally hold BDD discovery conversations?',
          options: [
            'After production deployment',
            'Before implementation starts, to uncover ambiguities early',
            'Only after CI fails',
            'During annual performance reviews'
          ],
          correctIndex: 1,
          explanation: 'Discovering missing rules before coding prevents expensive rework.'
        }
      ],
      badgeReward: 'Three Amigos Ally',
      playgroundType: 'gherkin'
    },
    {
      id: 'gherkin-feature-file-anatomy',
      title: 'Anatomy of a .feature File: Feature, Rule, Scenario, Given/When/Then',
      subtitle: 'Structuring executable specifications around business rules instead of flat lists',
      chapterId: 'ch-bdd-core',
      level: 'Beginner',
      estimatedMinutes: 12,
      summary:
        'A `.feature` file reads like a crisp domain document: **`Feature`** states the capability, **`Rule`** groups scenarios by business constraint, **`Given`** sets context, **`When`** triggers one action, and **`Then`** asserts the observable outcome.',
      realWorldScenarioTitle: 'A 400-Line Feature File With 35 Flat Scenarios',
      realWorldScenarioDescription:
        'Product managers stopped reading a flat dump of 35 unnamed scenarios. Grouping them under 4 explicit `Rule:` blocks made missing edge cases jump off the page instantly.',
      mentalModelAnalogy:
        'Think of a legal textbook: Chapter (`Feature`) → Law (`Rule`) → Concrete Case (`Scenario` / `Example`).',
      underTheHoodNotes: [
        'Each scenario should ideally have **one `When` event** — chaining multiple `When → Then → When → Then` signals two separate scenarios.',
        'In Gherkin 6+, `Example:` is a readable alias for `Scenario:` that pairs nicely with `Rule:`.',
        'Use present/past tense consistently: `Given` (state), `When` (action), `Then` (expected outcome).'
      ],
      keyTakeaways: [
        'Use `Rule:` blocks to organize business constraints clearly.',
        'Keep one clear action (`When`) per scenario.',
        'Write concise scenario titles that describe the outcome, not "Test 1".'
      ],
      codeSample: {
        title: 'Clean Gherkin 6+ Structure With Rule Blocks',
        description: 'Organize examples cleanly under explicit business rules.',
        language: 'gherkin',
        code: `Feature: Password Reset
  Rule: Reset links expire after 30 minutes
    Example: Expired link is rejected
      Given "alex@edxpro.in" requested a reset link 31 minutes ago
      When Alex opens the reset link
      Then Alex should see that the link has expired

    Example: Active link allows password change
      Given "alex@edxpro.in" requested a reset link 10 minutes ago
      When Alex submits a valid new password
      Then Alex should be able to sign in with the new password`
      },
      quiz: [
        {
          id: 'q-bdd-1-3',
          question: 'What is the purpose of the `Rule:` keyword in modern Gherkin?',
          options: [
            'To replace CSS selectors',
            'To group related `Scenario`/`Example` blocks under a clear business constraint',
            'To execute SQL migrations',
            'To skip failing tests'
          ],
          correctIndex: 1,
          explanation: '`Rule:` keeps feature files scannable and directly maps to Example Mapping rules.'
        },
        {
          id: 'q-bdd-1-4',
          question: 'What is the role of the `Given` step?',
          options: [
            'Perform the primary assertion',
            'Establish the initial preconditions/context before the action happens',
            'Delete CI artifacts',
            'Format HTML reports'
          ],
          correctIndex: 1,
          explanation: '`Given` sets the stage; `When` triggers the event; `Then` checks the outcome.'
        }
      ],
      badgeReward: 'Gherkin Author',
      playgroundType: 'gherkin'
    },
    {
      id: 'declarative-vs-imperative-gherkin',
      title: 'Declarative vs. Imperative Gherkin (Writing Behavior, Not Click Scripts)',
      subtitle: 'The #1 habit separating maintainable BDD suites from brittle UI noise',
      chapterId: 'ch-bdd-core',
      level: 'Beginner',
      estimatedMinutes: 14,
      summary:
        '**Imperative Gherkin** spells out every click, input ID, and URL — duplicating Page Object code in English. **Declarative Gherkin** captures *user intent and business outcome*, keeping feature files clean even when the entire frontend is redesigned.',
      realWorldScenarioTitle: 'Rewriting 90 Feature Files After a Login Redesign',
      realWorldScenarioDescription:
        'Every feature file said `And I type into "#email" And I click "#next-btn"`. Adding a 2-step login screen forced edits across 90 files — even though business behavior didn’t change!',
      mentalModelAnalogy:
        'Tell a taxi driver *"Take me to the airport"* (declarative), not *"Shift into drive, turn the wheel 14 degrees left, press pedal 2 inches..."* (imperative).',
      underTheHoodNotes: [
        'Push all UI mechanics (clicks, waits, locators, API seeding) down into **Step Definitions & Page Objects**.',
        'Good litmus test: *"Would a non-technical Product Manager care about this step?"* If not, push it into code.',
        'Declarative features stay reusable across Web, Mobile, *and* REST API test layers.'
      ],
      keyTakeaways: [
        'Write WHAT the user achieves, never HOW the browser clicks buttons.',
        'Never put CSS selectors, XPaths, or HTTP status codes inside business feature steps.',
        'One crisp declarative step replaces 6 noisy imperative click steps.'
      ],
      codeSample: {
        title: 'Imperative Anti-Pattern vs Declarative Gold Standard',
        description: 'Hide UI mechanics inside step glue and Page Objects.',
        language: 'gherkin',
        code: `# ❌ Imperative (duplicates Page Object in prose)
When I click "#cart-icon"
And I type "SAVE20" into "input[name=promo]"
And I click "button.apply"

# ✅ Declarative (describes business intent)
When she applies the promo code "SAVE20"
Then the order total should reflect a "20%" discount`
      },
      quiz: [
        {
          id: 'q-bdd-1-5',
          question: 'Which step is an example of DECLARATIVE Gherkin?',
          options: [
            'When I click "#submit-btn" and wait 2 seconds',
            'When I submit the shipping address for checkout',
            'And I type "560001" into "input.zip-code"',
            'Then div.toast-msg should have class "green"'
          ],
          correctIndex: 1,
          explanation: 'Declarative steps describe business intent rather than DOM selectors or mechanics.'
        },
        {
          id: 'q-bdd-1-6',
          question: 'Why does declarative Gherkin survive frontend redesigns?',
          options: [
            'It disables Playwright',
            'DOM mechanics stay isolated in Page Objects, so only glue/POM code changes when UI markup shifts',
            'It skips executing tests',
            'It converts UI to PDF'
          ],
          correctIndex: 1,
          explanation: 'Separating intent from implementation prevents UI churn from rippling into feature files.'
        }
      ],
      badgeReward: 'Declarative Purist',
      playgroundType: 'gherkin'
    },
    {
      id: 'background-and-but-readability',
      title: 'Reusable Context & Background vs. And / But Readability',
      subtitle: 'Factoring shared setup cleanly without turning Background into a hidden maze',
      chapterId: 'ch-bdd-core',
      level: 'Beginner',
      estimatedMinutes: 11,
      summary:
        'Use **`Background:`** to extract preconditions shared by *every* scenario in a feature (e.g. a signed-in tenant or active catalog). Use **`And` / `But`** to keep chained `Given`/`When`/`Then` steps reading like natural English.',
      realWorldScenarioTitle: 'A 12-Step Background Running Before Scenarios That Didn’t Need It',
      realWorldScenarioDescription:
        'Every scenario in `billing.feature` paid an 8-second setup penalty for a bloated `Background:` that only 4 out of 12 scenarios actually required.',
      mentalModelAnalogy:
        '`Background:` is the opening paragraph of a chapter — keep it short (2–3 lines) so readers never forget the setup while reading the scenarios below.',
      underTheHoodNotes: [
        '`Background` executes **before every single scenario** (and after `@Before` hooks!).',
        'If a `Background` grows past ~4 lines or doesn’t apply to every scenario, split the feature file into two focused files.',
        'Prefer `But` for highlighting negative exceptions (`Then the order is accepted / But no email is sent`).'
      ],
      keyTakeaways: [
        'Use `Background:` only for preconditions genuinely needed by ALL scenarios in the file.',
        'Keep `Background` crisp (≤ 3–4 steps) so scenarios stay self-contained on one screen.',
        'Use `And` and `But` for natural readable flow instead of repeating `Given Given Given`.'
      ],
      codeSample: {
        title: 'Crisp Background With And / But Readability',
        description: 'Share minimal context cleanly across related scenarios.',
        language: 'gherkin',
        code: `Feature: Invoice Downloads
  Background:
    Given "Maya" is signed in as an organization admin
    And her workspace has a paid invoice "#INV-104"

  Scenario: Admin downloads invoice PDF
    When she requests the PDF for "#INV-104"
    Then a valid PDF invoice should be downloaded
    But the invoice status should remain "PAID"`
      },
      quiz: [
        {
          id: 'q-bdd-1-7',
          question: 'When does a `Background:` section execute in Cucumber?',
          options: [
            'Once per test suite',
            'Before every individual scenario in that feature (after `@Before` hooks)',
            'Only when a scenario fails',
            'After `@After` hooks'
          ],
          correctIndex: 1,
          explanation: 'Keeping `Background` fast and universal is essential because it runs for every scenario in the file.'
        },
        {
          id: 'q-bdd-1-8',
          question: 'What is the best move if only half the scenarios in a feature need a `Background`?',
          options: [
            'Leave it and waste runtime',
            'Split the feature into separate focused feature files matching each context',
            'Add `Thread.sleep()`',
            'Comment out half the scenarios'
          ],
          correctIndex: 1,
          explanation: 'Splitting keeps each feature cohesive and avoids unnecessary setup overhead.'
        }
      ],
      badgeReward: 'Story Editor',
      playgroundType: 'gherkin'
    },
    {
      id: 'example-mapping-discovery',
      title: 'Example Mapping: Turning User Stories into Living Acceptance Criteria',
      subtitle: 'Using yellow stories, blue rules, green examples, and red questions in 20 minutes',
      chapterId: 'ch-bdd-core',
      level: 'Beginner',
      estimatedMinutes: 12,
      summary:
        '**Example Mapping** uses 4 colored cards before coding: **Story** (yellow), **Rules** (blue), **Concrete Examples** (green), and **Open Questions** (red). Too many red cards? The story isn’t ready to code yet!',
      realWorldScenarioTitle: 'Spotting 5 Unanswered Edge Cases in 15 Minutes',
      realWorldScenarioDescription:
        'A 20-minute Example Mapping session surfaced 5 red questions around expired gift cards and partial refunds — preventing a 3-day mid-sprint stall.',
      mentalModelAnalogy:
        'Four sticky-note colors on a table turn vague Jira paragraphs into crisp Gherkin `Rule:` + `Example:` specs immediately.',
      underTheHoodNotes: [
        'Each **blue card** becomes a Gherkin `Rule:`.',
        'Each **green card** becomes a concrete `Example:` / `Scenario:`.',
        'Each **red card** goes back to Product before the sprint commits — never guess silently during coding.'
      ],
      keyTakeaways: [
        'Map Rules (blue) → Examples (green) → Questions (red) in 20-minute timeboxes.',
        'Too many blue cards means the story should be split into smaller slices.',
        'Translating a finished Example Map into `.feature` files takes minutes.'
      ],
      codeSample: {
        title: 'Example Map Translated Directly Into Gherkin',
        description: 'Direct 1:1 mapping from blue/green cards to Rule/Example.',
        language: 'gherkin',
        code: `# [YELLOW] Story: Free shipping threshold
# [BLUE]   Rule: Orders >= $50 qualify for free standard shipping
# [GREEN]  $49.99 -> $5 shipping | $50.00 -> $0 shipping
# [RED]    Question: Do gift cards count toward the $50 minimum?

Feature: Shipping Calculation
  Rule: Orders of $50 or more qualify for free standard shipping
    Scenario Outline: Threshold boundary check
      Given a cart subtotal of "<subtotal>"
      When shipping is calculated
      Then the shipping fee should be "<fee>"
      Examples:
        | subtotal | fee   |
        | $49.99   | $5.00 |
        | $50.00   | $0.00 |`
      },
      quiz: [
        {
          id: 'q-bdd-1-9',
          question: 'In Example Mapping, what do RED cards represent?',
          options: [
            'Passing unit tests',
            'Unanswered questions or missing decisions that must be resolved before coding',
            'UI color palettes',
            'Deprecated features'
          ],
          correctIndex: 1,
          explanation: 'Red cards capture unknowns explicitly so teams don’t bake wrong assumptions into code.'
        },
        {
          id: 'q-bdd-1-10',
          question: 'Which Gherkin keyword corresponds directly to BLUE rule cards?',
          options: ['`Background:`', '`Rule:`', '`Examples:`', '`But`'],
          correctIndex: 1,
          explanation: 'Each business rule card maps directly to a Gherkin `Rule:` block.'
        }
      ],
      badgeReward: 'Discovery Coach',
      playgroundType: 'gherkin'
    }
  ]
};
