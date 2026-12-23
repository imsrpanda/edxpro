import { Chapter } from '../types';

export const ch2Steps: Chapter = {
  id: 'ch-bdd-steps',
  number: 2,
  title: 'Step Definitions, Cucumber Expressions & Data Tables',
  subtitle: 'Cucumber Expressions, Scenario Outlines, DataTableType, Doc Strings & collision safety',
  description:
    'Bind expressive Gherkin cleanly to Java, TypeScript, or Python code using modern Cucumber Expressions, strongly typed DataTable converters, multi-line Doc Strings, and custom `@ParameterType` enums.',
  level: 'Intermediate',
  iconName: 'Code2',
  color: '#10b981',
  gradient: 'from-emerald-500 to-teal-600',
  topics: [
    {
      id: 'step-defs-cucumber-expressions',
      title: 'Binding Gherkin to Code: Step Definitions & Regex vs. Cucumber Expressions',
      subtitle: 'Replacing unreadable regex with clean `{int}`, `{float}`, `{string}`, and `{word}` tokens',
      chapterId: 'ch-bdd-steps',
      level: 'Intermediate',
      estimatedMinutes: 12,
      summary:
        'Step Definitions connect each Gherkin line to executable code. Prefer modern **Cucumber Expressions** (`{int}`, `{string}`, `{float}`, `{word}`, optional `(s)`) over cryptic regex unless you genuinely need advanced pattern anchors.',
      realWorldScenarioTitle: 'Unreadable Capture-Group Regex Nobody Wanted to Touch',
      realWorldScenarioDescription:
        'A legacy step used `^I add (\\d+) "([^"]*)" item(?:s)? at \\$(\\d+\\.\\d{2})$`. Converting it to `I add {int} {string} item(s) at ${float}` made it instantly readable.',
      mentalModelAnalogy:
        'Cucumber Expressions are human-friendly fill-in-the-blank templates; regex is assembly code reserved for edge cases.',
      underTheHoodNotes: [
        'Note: Cucumber matches step text **regardless of keyword** (`Given`, `When`, `Then` share one registry!).',
        'Use `{string}` for quoted values (`"foo"` or `\'foo\'`) — quotes are stripped automatically.',
        'Avoid overly generic catch-all regexes like `^(.*)$` which hijack unrelated steps.'
      ],
      keyTakeaways: [
        'Default to Cucumber Expressions (`{int}`, `{string}`, `{float}`, `{word}`).',
        'Use optional text `(s)` and alternatives `is/are` cleanly to cut duplicate step defs.',
        'Remember that step bindings are keyword-agnostic across `Given`/`When`/`Then`.'
      ],
      codeSample: {
        title: 'Clean Cucumber Expression Step Definition',
        description: 'Automatic type conversion without brittle regex groups.',
        language: 'java',
        code: `@When("I add {int} {string} item(s) for {float}")
public void addItems(int qty, String productName, float unitPrice) {
    cartActions.addProduct(productName, qty, unitPrice);
}`
      },
      quiz: [
        {
          id: 'q-bdd-2-1',
          question: 'Why are Cucumber Expressions preferred over raw regular expressions?',
          options: [
            'Regex is deprecated in Java',
            'They are far easier to read, provide built-in type conversion (`{int}`, `{string}`), and support optional text cleanly',
            'They skip executing assertions',
            'They only work in XML'
          ],
          correctIndex: 1,
          explanation: 'Cucumber Expressions simplify both authoring and code review while staying type-safe.'
        },
        {
          id: 'q-bdd-2-2',
          question: 'What happens if you define both `@Given("user is active")` and `@When("user is active")`?',
          options: [
            'They stay completely separate',
            'Cucumber throws a `DuplicateStepDefinitionException` because step matching ignores the keyword',
            'The second one silently wins',
            'Both execute twice'
          ],
          correctIndex: 1,
          explanation: 'Cucumber indexes step patterns globally without distinguishing `Given`/`When`/`Then`.'
        }
      ],
      badgeReward: 'Glue Binder',
      playgroundType: 'expressions'
    },
    {
      id: 'scenario-outline-examples',
      title: 'Scenario Outline & Examples Tables for Parameterized Testing',
      subtitle: 'Testing boundary matrices concisely — and naming Examples tables by intent',
      chapterId: 'ch-bdd-steps',
      level: 'Intermediate',
      estimatedMinutes: 12,
      summary:
        '**`Scenario Outline:`** paired with **`Examples:`** generates an independent scenario execution for each row. Use **multiple named `Examples:` blocks** to separate valid, boundary, and error cases cleanly.',
      realWorldScenarioTitle: 'A 40-Row Unlabeled Examples Table',
      realWorldScenarioDescription:
        'A giant flat `Examples:` table mixed valid codes, expired codes, and malformed strings. Splitting it into three named `Examples:` blocks made failures self-documenting.',
      mentalModelAnalogy:
        'Think of a mail-merge template: one clean scenario body stamped with each row’s exact values.',
      underTheHoodNotes: [
        'Each row runs independently with fresh hooks (`@Before` / `@After`) and fresh DI state.',
        'You can attach **tags** directly to individual `Examples:` tables (e.g. `@smoke` on happy-path, `@regression` on edge cases).',
        'Don’t test 100 math permutations in slow UI outlines — push massive matrices to unit/API tests.'
      ],
      keyTakeaways: [
        'Group `Examples:` blocks under descriptive titles (`Valid coupons`, `Expired coupons`).',
        'Place `@tags` directly above specific `Examples:` blocks to keep smoke suites tiny.',
        'Keep columns minimal — only values that change behavior.'
      ],
      codeSample: {
        title: 'Multiple Named Examples Blocks With Tagging',
        description: 'Run happy-path in smoke and full boundary matrix in regression.',
        language: 'gherkin',
        code: `Scenario Outline: Promo code validation
  Given a cart subtotal of "$100.00"
  When I apply promo code "<code>"
  Then the discount should be "<discount>"

  @smoke
  Examples: Valid coupons
    | code   | discount |
    | SAVE20 | $20.00   |

  @regression
  Examples: Invalid or expired coupons
    | code    | discount |
    | EXPIRED | $0.00    |
    | NOPE    | $0.00    |`
      },
      quiz: [
        {
          id: 'q-bdd-2-3',
          question: 'How does Cucumber execute a `Scenario Outline` with 5 rows in `Examples:`?',
          options: [
            'Once, checking only the first row',
            'As 5 independent scenario runs, each with its own `@Before`/`@After` lifecycle hooks',
            'As a single shared browser session',
            'Randomly skipping 2 rows'
          ],
          correctIndex: 1,
          explanation: 'Each row becomes a fully isolated executable scenario.'
        },
        {
          id: 'q-bdd-2-4',
          question: 'Can you tag individual `Examples:` blocks inside one `Scenario Outline`?',
          options: [
            'No — tags only work on `Feature:`',
            'Yes — placing `@smoke` above one `Examples:` block lets you run just that subset in fast PR gates',
            'Only in Python',
            'Only with regex'
          ],
          correctIndex: 1,
          explanation: 'Tagging `Examples:` tables lets you keep PR smoke suites lean without duplicating scenarios.'
        }
      ],
      badgeReward: 'Matrix Designer',
      playgroundType: 'expressions'
    },
    {
      id: 'datatable-parsing-types',
      title: 'Inline DataTable Parsing: asMaps(), asLists() & @DataTableType',
      subtitle: 'Turning multi-row step data cleanly into strongly typed domain records',
      chapterId: 'ch-bdd-steps',
      level: 'Intermediate',
      estimatedMinutes: 13,
      summary:
        'When a single step needs a structured list of items (users, cart items, permissions), pass an inline **`DataTable`**. Register **`@DataTableType`** converters so your step definitions receive clean typed objects (`List<CartItem>`) instead of raw string maps.',
      realWorldScenarioTitle: 'Scattered `Integer.parseInt(row.get("qty"))` Across 15 Steps',
      realWorldScenarioDescription:
        'Renaming a Gherkin column `"qty"` to `"quantity"` broke 15 step methods because every step parsed raw maps manually. Centralizing one `@DataTableType` converter made it a 1-line update.',
      mentalModelAnalogy:
        'Think of `@DataTableType` like a customs desk converting raw luggage manifests (`Map<String, String>`) into verified typed objects (`CartItem`).',
      underTheHoodNotes: [
        '`asLists()` suits headerless tables; `asMaps()` uses the top header row as keys.',
        '`@DataTableType` runs automatically when your step declares `List<CartItem>`.',
        'Handle optional/blank cells explicitly so unexpected nulls fail with readable messages.'
      ],
      keyTakeaways: [
        'Prefer `@DataTableType` over repeating `row.get("...")` parsing in every step.',
        'Use `asMaps()` for tables with column headers and `asLists()` for simple grids.',
        'Keep inline tables small and relevant to the scenario rule.'
      ],
      codeSample: {
        title: 'Strongly Typed @DataTableType Converter',
        description: 'Map Gherkin table rows directly into immutable Java records.',
        language: 'java',
        code: `public record CartItem(String sku, int qty, BigDecimal price) {}

@DataTableType
public CartItem cartItemEntry(Map<String, String> row) {
    return new CartItem(
        row.get("sku"),
        Integer.parseInt(row.get("qty")),
        new BigDecimal(row.get("price"))
    );
}

@Given("my cart contains:")
public void cartContains(List<CartItem> items) {
    items.forEach(item -> cartApi.add(item));
}`
      },
      quiz: [
        {
          id: 'q-bdd-2-5',
          question: 'What is the main advantage of registering a `@DataTableType` converter?',
          options: [
            'It turns tests into SQL',
            'It centralizes parsing and gives step definitions clean, strongly typed domain objects',
            'It skips column validation',
            'It disables parallel mode'
          ],
          correctIndex: 1,
          explanation: 'Centralized conversion eliminates duplicated string parsing across step methods.'
        },
        {
          id: 'q-bdd-2-6',
          question: 'Which DataTable method treats the first row as column names?',
          options: ['`asLists()`', '`asMaps()`', '`asFlat()`', '`toCsv()`'],
          correctIndex: 1,
          explanation: '`asMaps()` maps each subsequent row’s values by the header row keys.'
        }
      ],
      badgeReward: 'Table Parser',
      playgroundType: 'expressions'
    },
    {
      id: 'doc-strings-custom-parameter-type',
      title: 'Doc Strings ("""), Multi-Line Payloads & Custom @ParameterType',
      subtitle: 'Passing clean JSON/GraphQL payloads and strict custom enum tokens into steps',
      chapterId: 'ch-bdd-steps',
      level: 'Intermediate',
      estimatedMinutes: 12,
      summary:
        'When an API scenario needs a multi-line JSON, XML, or Markdown body, wrap it in a triple-quoted **Doc String (`"""`)**. Pair that with **`@ParameterType`** to convert domain words like `USD | EUR | INR` into real enums automatically.',
      realWorldScenarioTitle: 'Unreadable Escaped JSON Inside One Quoted Step Line',
      realWorldScenarioDescription:
        'Escaping `{\\"user\\":\\"maya\\",\\"role\\":\\"admin\\"}` inside a single step string caused constant syntax errors. Switching to a `"""json` Doc String made API features effortless to read.',
      mentalModelAnalogy:
        'Doc Strings are clean code-fenced attachments inside your feature file; `@ParameterType` is a custom vocabulary word taught to Cucumber.',
      underTheHoodNotes: [
        'Doc Strings support optional media-type hints (e.g. `"""json`, `"""graphql`) for syntax highlighting.',
        'Leading indentation matching the opening `"""` is stripped automatically by the Gherkin parser.',
        '`@ParameterType` rejects invalid values at parse time before launching a browser!'
      ],
      keyTakeaways: [
        'Use `"""json` Doc Strings for multi-line request/response payloads.',
        'Create `@ParameterType` converters for recurring domain enums (currency, role, tier).',
        'Don’t paste giant 200-line payloads inline — load external fixture files by name.'
      ],
      codeSample: {
        title: 'Doc String Payload + Custom @ParameterType',
        description: 'Parse JSON bodies and typed enums cleanly in Java.',
        language: 'java',
        code: `@ParameterType("USD|EUR|INR")
public Currency currency(String code) {
    return Currency.getInstance(code);
}

@When("I charge {float} {currency} with payload:")
public void charge(float amount, Currency currency, String jsonBody) {
    apiClient.post("/charges", jsonBody);
}`
      },
      quiz: [
        {
          id: 'q-bdd-2-7',
          question: 'When should you use a Gherkin Doc String (`"""`)?',
          options: [
            'For every single-word parameter',
            'For readable multi-line payloads like JSON, GraphQL, email templates, or error messages',
            'To replace `Feature:`',
            'To write comments'
          ],
          correctIndex: 1,
          explanation: 'Doc Strings preserve formatting cleanly without ugly escaped quotes.'
        },
        {
          id: 'q-bdd-2-8',
          question: 'What does `@ParameterType("USD|EUR|INR")` guarantee?',
          options: [
            'Faster network latency',
            'Only valid currency codes match, converting them directly into a typed `Currency` object',
            'Automatic currency conversion math',
            'Skipping `@Before` hooks'
          ],
          correctIndex: 1,
          explanation: 'Custom parameter types give crisp domain validation and typed step arguments.'
        }
      ],
      badgeReward: 'Type Specialist',
      playgroundType: 'expressions'
    },
    {
      id: 'avoiding-step-coupling-collisions',
      title: 'Avoiding Step Definition Coupling & Duplicate Step Collisions',
      subtitle: 'Organizing glue by domain concept instead of giant overlapping regex buckets',
      chapterId: 'ch-bdd-steps',
      level: 'Intermediate',
      estimatedMinutes: 12,
      summary:
        'Because all Cucumber step definitions share a **single global namespace**, careless step naming leads to `DuplicateStepDefinitionException`, ambiguous matches, and brittle step-calling-step chains.',
      realWorldScenarioTitle: 'Adding One Step Broke 12 Unrelated Features',
      realWorldScenarioDescription:
        'Someone wrote `@When("I click {string}")` globally, colliding with 3 domain-specific steps and triggering `AmbiguousStepDefinitionsException` across the whole suite.',
      mentalModelAnalogy:
        'Organize step classes like clean library shelves (`OrderSteps`, `AuthSteps`, `BillingSteps`) with distinct, unambiguous labels.',
      underTheHoodNotes: [
        'Never call one step-definition method directly from another — extract shared logic into a **service / Page Object / helper** class!',
        'Group step classes by **domain entity** (`CartSteps`, `CheckoutSteps`), NOT by feature file name or keyword (`GivenSteps.java`).',
        'Use `dryRun = true` in CI/dev checks to verify zero undefined or ambiguous steps in under 1 second.'
      ],
      keyTakeaways: [
        'Never call step methods from other step methods — share code in Page Objects or API helpers.',
        'Organize glue files by domain concept (`Orders`, `Payments`), not by `Given`/`When`/`Then`.',
        'Run `dryRun` checks to catch missing or ambiguous bindings instantly.'
      ],
      codeSample: {
        title: 'Clean Shared Helper Instead of Step-Calling-Step',
        description: 'Delegate both steps to a reusable domain helper/service.',
        language: 'java',
        code: `// ✅ Both steps delegate cleanly to shared CartService
@Given("a cart with {int} {string}")
public void seedCart(int qty, String sku) {
    cartService.addAndVerify(sku, qty);
}

@When("I add {int} more {string}")
public void addMore(int qty, String sku) {
    cartService.addAndVerify(sku, qty);
}`
      },
      quiz: [
        {
          id: 'q-bdd-2-9',
          question: 'Why should step definitions never call other step definition methods directly?',
          options: [
            'Java forbids calling annotated methods',
            'It tightly couples glue code; extract shared behavior into a Page Object, API client, or service helper instead',
            'It disables Doc Strings',
            'It prevents logging'
          ],
          correctIndex: 1,
          explanation: 'Shared domain helpers keep step definitions thin, independent, and easy to refactor.'
        },
        {
          id: 'q-bdd-2-10',
          question: 'What does Cucumber’s `dryRun = true` option check quickly?',
          options: [
            'Production database performance',
            'Whether every Gherkin step maps unambiguously to a step definition without launching browsers',
            'CSS contrast ratios',
            'Docker memory limits'
          ],
          correctIndex: 1,
          explanation: '`dryRun` validates all bindings instantaneously before running slow browser tests.'
        }
      ],
      badgeReward: 'Clean Glue Lead',
      playgroundType: 'expressions'
    }
  ]
};
