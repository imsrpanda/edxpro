import { VisualStory } from '../types';

export const visualStories: Record<string, VisualStory> = {
  // ==================== CHAPTER 1: RESTFUL API ENGINEERING ====================
  'http-anatomy-status-codes': {
    title: 'The Diner Order Slip & The Waiter Who Spoke Only Status Codes 🧾',
    emoji: '🧾',
    tagline: 'Why returning 200 OK for every success, creation, and catastrophic failure is gaslighting your clients.',
    storyScenario: 'Imagine walking into a diner and ordering pancakes. The waiter hands you a slip: "200 OK" when your food arrives, "201 Created" + table number (Location) when a new reservation is booked, "204 No Content" when your table is wiped clean, "401" when you forgot your ID, "403" when you try to enter the kitchen, and "422" when you ask for -3 pancakes! Learning HTTP status codes, headers, and Content-Type negotiation turns chaotic guesswork into crisp diner etiquette.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE MYSTERY 200-FOR-EVERYTHING API:
app.post('/users', (req, res) => {
  if (!req.body.email) return res.status(200).json({ err: 'bad email' });
  if (!req.user) return res.status(200).json({ err: 'login first' });
  res.status(200).json({ created: true }); // No Location header, wrong code!
});`,
      description: 'Returning 200 OK for validation errors, missing auth, or resource creation confuses monitoring dashboards, CDNs, and client retry logic.'
    },
    theSolution: {
      codeSnippet: `// ✅ CRISP HTTP ANATOMY & STATUS SEMANTICS:
// Request:  POST /v1/users | Accept: application/json | Content-Type: application/json
// 401 -> Not logged in | 403 -> Logged in, no permission | 422 -> Invalid email
// 201 Created + Location: /v1/users/usr_42
res.status(201)
   .set('Location', '/v1/users/usr_42')
   .json({ id: 'usr_42', email: 'ada@edxpro.in' });`,
      description: 'Every HTTP message separates metadata (Method, Path, Headers) from payload (Body). Status codes communicate exact outcomes before a single byte of JSON is parsed.'
    },
    visualSteps: [
      { label: 'Request Line & Headers', sublabel: 'Method + URI + Content-Type / Accept', accent: 'cyan' },
      { label: 'Content Negotiation', sublabel: '415 bad upload type • 406 bad Accept', accent: 'purple' },
      { label: 'Auth & Validation Gate', sublabel: '401 AuthN • 403 AuthZ • 409/422 Rules', accent: 'amber' },
      { label: 'Accurate 2xx Outcome', sublabel: '200 Read • 201+Location • 204 Delete', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚦', title: '2xx vs 4xx vs 5xx Traffic Lights', desc: '2xx = All good! 4xx = Client messed up (stop retrying!). 5xx = Server messed up (safe to retry with backoff).' },
      { icon: '🪪', title: '401 vs 403 Club Door', desc: '401 = "Show me an ID." 403 = "I see your ID, Bob, and you’re STILL not getting into VIP."' },
      { icon: '🌐', title: 'Accept Language Menu', desc: 'Accept: application/json tells the waiter which language/format to serve (406 if unavailable).' },
      { icon: '🗑️', title: '204 No Content', desc: 'After deleting a draft, nodding quietly (204 empty body) is cleaner than handing back a blank sheet.' }
    ],
    teachingTakeaway: 'Master HTTP anatomy (Request Line, Headers, Body) and status semantics: 2xx = Success, 4xx = Client Error (401/403/404/409/422/429), 5xx = Server Fault.'
  },

  'http-verbs-idempotency': {
    title: 'The Panic-Clicking Customer & The Double-Charged Pizza 🍕',
    emoji: '🍕',
    tagline: 'Why smashing "Order Now" on flaky subway Wi-Fi shouldn’t deliver 47 pepperoni pizzas to your doorstep.',
    storyScenario: 'You are starving on a train with 1-bar Wi-Fi. You tap "Pay $20 for Pizza". The spinner freezes. You panic and tap it 4 more times! Without an Idempotency-Key, your naive POST /orders endpoint dutifully charges your card $100 and summons an entire fleet of confused delivery scooters. With Idempotency-Key, the server recognizes the same receipt number and calmly returns the first pizza order without baking four extra pies!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE PIZZA BANKRUPTCY ENDPOINT:
app.post('/orders', async (req, res) => {
  // Client retried 3 times because Wi-Fi blinked!
  await stripe.charges.create({ amount: 2000, card: req.body.card });
  const order = await db.orders.insert(req.body);
  res.status(201).json(order); // Customer now owns 3 pizzas & -$60!
});`,
      description: 'POST is NOT idempotent by default. Mobile retries, load-balancer timeouts, and impatient thumbs duplicate payments, emails, and database rows.'
    },
    theSolution: {
      codeSnippet: `// ✅ THE IDEMPOTENT RECEIPT GUARD:
app.post('/orders', async (req, res) => {
  const key = req.headers['idempotency-key'];
  if (!key) return res.status(400).json({ error: 'Idempotency-Key required' });

  const cached = await redis.get(\`idem:\${key}\`);
  if (cached) return res.status(200).json(JSON.parse(cached)); // Replay!

  const order = await createOrderSafely(req.body);
  await redis.set(\`idem:\${key}\`, JSON.stringify(order), { EX: 86400 });
  res.status(201).json(order);
});`,
      description: 'Attach a client-generated UUID in the Idempotency-Key header. The server caches the response for 24h and replays it safely on every network retry.'
    },
    visualSteps: [
      { label: 'Client Generates UUID', sublabel: 'Idempotency-Key: 9b1deb4d...', accent: 'cyan' },
      { label: 'Retry Storm Hits Gateway', sublabel: '3 duplicate POST requests arrive', accent: 'amber' },
      { label: 'Redis Atomic Lock Check', sublabel: 'Key found -> skip payment gateway!', accent: 'purple' },
      { label: 'Single Charge Guaranteed', sublabel: 'Replays exact 201 JSON receipt', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛗', title: 'Elevator Floor Button', desc: 'Pressing "Floor 5" 19 times does not take you to Floor 95. That is idempotency.' },
      { icon: '💡', title: 'Light Switch OFF vs Toggle', desc: 'PUT /light {state:"off"} is idempotent. POST /light/toggle is NOT.' },
      { icon: '🧾', title: 'Coat Check Ticket', desc: 'Showing the same claim ticket twice gets you your coat once, not two coats.' },
      { icon: '🚦', title: 'Crosswalk Button', desc: 'Mashing the walk button only registers one crossing request per cycle.' }
    ],
    teachingTakeaway: 'GET, PUT, and DELETE are naturally idempotent; POST is not. Always guard money/state-mutating POST endpoints with an Idempotency-Key header.'
  },

  'resource-modeling-urls': {
    title: 'The Verb-Hoarder & The /doGetAllUsersNowPleaseV2 Disaster 🛑',
    emoji: '🗂️',
    tagline: 'Your URL path is a noun address, not a dramatic Shakespearean monologue.',
    storyScenario: 'Imagine mailing a letter where instead of writing "123 Main St", you wrote "GoWalkToTheHouseAndCheckIfBobIsHomeAndGiveHimSoup.php". That is what RPC-style REST URLs like POST /createNewUserAccountOrUpdateIfExists look like! Good REST models plural nouns (/users/42/orders) and lets HTTP verbs (GET, POST, PATCH, DELETE) express the action cleanly.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ RPC SOUP DISGUISED AS REST:
POST /api/getUserById?id=42
GET  /api/deleteUserAccount/42   // 😱 Googlebot just deleted your user!
POST /api/doUpdateUserEmailAddressNow
GET  /api/fetch_all_active_orders_list_v2`,
      description: 'Putting verbs in URLs causes chaotic route explosion, breaks HTTP caching, and lets web crawlers or link-prefetchers accidentally trigger GET /delete!'
    },
    theSolution: {
      codeSnippet: `// ✅ CLEAN RESOURCE NOUNS + HTTP VERBS:
GET    /v1/users/42               // Read user 42
PATCH  /v1/users/42               // Partially update email
DELETE /v1/users/42               // Remove user 42
POST   /v1/users/42/orders        // Create order for user 42
GET    /v1/users/42/orders?status=shipped`,
      description: 'Use plural nouns for collections, nested paths for ownership (max 2-3 levels deep), and query strings strictly for filtering, sorting, and pagination.'
    },
    visualSteps: [
      { label: 'Identify Core Nouns', sublabel: '/users, /orders, /invoices', accent: 'cyan' },
      { label: 'Assign HTTP Verb', sublabel: 'GET / POST / PATCH / DELETE', accent: 'emerald' },
      { label: 'Add Query Filters', sublabel: '?status=open&sort=-createdAt', accent: 'purple' },
      { label: 'Predictable Surface', sublabel: 'Self-documenting for every client', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📬', title: 'Postal Street Address', desc: 'The envelope says the house address (noun); the stamp/instructions say deliver or return (verb).' },
      { icon: '📁', title: 'File System Folders', desc: '/projects/2026/invoices/99.pdf — clean hierarchy, no verbs in folder names.' },
      { icon: '📚', title: 'Library Call Numbers', desc: 'Shelves organize books by subject noun; you read (GET) or borrow (POST) them.' },
      { icon: '🏪', title: 'Supermarket Aisles', desc: 'Aisle 4 is /bakery/bread — you don’t rename the aisle /buyFreshBreadNow.' }
    ],
    teachingTakeaway: 'Nouns in URLs, verbs in HTTP methods, filters in query parameters. Never mutate state on GET — unless you enjoy browser pre-fetching deleting your database.'
  },

  'pagination-filtering-sorting': {
    title: 'The Infinite Buffet & The Cursor Conveyor Belt 🍣',
    emoji: '🍣',
    tagline: 'Why SELECT * FROM logs OFFSET 5000000 makes your DBA cry into their coffee.',
    storyScenario: 'Imagine asking a waiter for "dishes #1,000,000 through #1,000,020" by having the chef cook the first million dishes and throw them in the trash just to count up to your plate! That is OFFSET pagination on big tables — plus if a new item arrives mid-scroll, you get duplicate items. Keyset (Cursor) pagination hands you a bookmark ("give me 20 items after sushi_id=842") and jumps straight there in O(1) index time!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE O(N) OFFSET MELTDOWN:
// GET /feed?page=50000&limit=20
SELECT * FROM posts
ORDER BY created_at DESC
LIMIT 20 OFFSET 1000000; -- DB scans & discards 1,000,000 rows!
-- Also: new post inserted -> Page 2 repeats items from Page 1!`,
      description: 'Deep OFFSET scans millions of discarded rows and drifts whenever new rows are inserted, causing duplicate or skipped items in infinite scroll feeds.'
    },
    theSolution: {
      codeSnippet: `// ✅ KEYSET / CURSOR PAGINATION:
// GET /feed?cursor=eyJpZCI6OTAwfQ&limit=20
SELECT id, title, created_at FROM posts
WHERE (created_at, id) < ($1, $2)
ORDER BY created_at DESC, id DESC
LIMIT 21; -- Fetch limit+1 to know if hasNextPage is true!`,
      description: 'Opaque Base64 cursors use a composite B-tree index (created_at, id) to seek directly to the next slice in <2ms regardless of depth, with zero duplicate drift.'
    },
    visualSteps: [
      { label: 'Decode Opaque Cursor', sublabel: 'cursor -> { createdAt, id }', accent: 'cyan' },
      { label: 'B-Tree Index Seek', sublabel: 'Jumps directly past cursor in O(log N)', accent: 'emerald' },
      { label: 'Fetch limit + 1', sublabel: 'Extra row proves hasMore without COUNT(*)', accent: 'purple' },
      { label: 'Return nextCursor', sublabel: 'Zero duplicate rows on live inserts', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔖', title: 'Book Ribbon Bookmark', desc: 'You open straight to your bookmark instead of re-reading pages 1–499 every night.' },
      { icon: '🍣', title: 'Conveyor Belt Sushi', desc: 'You grab the next 5 plates passing your seat; you don’t recount from plate #1.' },
      { icon: '💬', title: 'Chat App History', desc: '"Load 50 messages older than msg_8821" never shifts even when new messages arrive.' },
      { icon: '🎬', title: 'Streaming Resume', desc: 'Netflix resumes at 01:14:22 instead of fast-forwarding from 00:00:00.' }
    ],
    teachingTakeaway: 'Use Cursor/Keyset pagination for feeds, logs, and large datasets; reserve Offset pagination only for small admin tables that require "Jump to Page 7".'
  },

  'http-caching-etags': {
    title: 'The Fridge Sticky Note & The 304 Jedi Mind Trick 🧊',
    emoji: '🧊',
    tagline: 'The fastest API response is the 0-byte payload your server didn’t even have to serialize.',
    storyScenario: 'Every morning you text your roommate: "Did the milk expire? Send me a 4K photo of the fridge." Your roommate sends a 12MB photo every single day even though nothing changed! With ETags, your roommate slaps a version sticker ("v99") on the fridge. You text: "If-None-Match: v99". Roommate replies: "304 Not Modified" in 1 millisecond — zero wasted bandwidth!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ RE-DOWNLOADING THE UNIVERSE ON EVERY POLL:
app.get('/catalog', async (req, res) => {
  const products = await db.products.findAll(); // 4MB JSON!
  res.json(products); // No Cache-Control, no ETag -> 200 OK every time!
});`,
      description: 'Without Cache-Control and ETag headers, mobile apps and CDNs re-fetch megabytes of unchanged JSON on every screen focus, burning cloud egress bills.'
    },
    theSolution: {
      codeSnippet: `// ✅ CONDITIONAL 304 + CDN CACHE-CONTROL:
app.get('/catalog', async (req, res) => {
  const etag = await getCatalogEtag(); // e.g. '"v42-9f8a"'
  res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
  res.setHeader('ETag', etag);

  if (req.headers['if-none-match'] === etag) {
    return res.status(304).end(); // 0 bytes body!
  }
  res.json(await getCatalogData());
});`,
      description: 'ETags validate freshness with tiny 304 responses, while Cache-Control + stale-while-revalidate lets CDNs serve instant hits while refreshing in the background.'
    },
    visualSteps: [
      { label: 'First GET /catalog', sublabel: 'Server returns 200 + ETag: "v42"', accent: 'cyan' },
      { label: 'Client Caches Locally', sublabel: 'Stores JSON + ETag tag', accent: 'purple' },
      { label: 'Conditional Re-Check', sublabel: 'Sends If-None-Match: "v42"', accent: 'amber' },
      { label: '304 Not Modified', sublabel: '0-byte body, instant UI render!', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '📰', title: 'Newspaper Edition Date', desc: 'You glance at the date on the front page; if it is still Tuesday’s edition, you don’t buy another copy.' },
      { icon: '🏷️', title: 'Menu Chalkboard Version', desc: 'Restaurant posts "Menu v14" outside; regulars know instantly if anything changed.' },
      { icon: '📦', title: 'Git Commit Hash', desc: 'If HEAD SHA matches local SHA, git pull returns "Already up to date."' },
      { icon: '🛡️', title: 'Optimistic Locking (If-Match)', desc: 'PUT /doc with If-Match: "v42" prevents overwriting your coworker’s edit (returns 412)!' }
    ],
    teachingTakeaway: 'Combine Cache-Control (max-age + stale-while-revalidate) with ETag / If-None-Match for reads, and If-Match for race-free optimistic writes.'
  },

  'async-jobs-bulk-sparse-fields': {
    title: 'The 400-Page Passport Application & The Ticket Counter Receipt 🎫',
    emoji: '🎫',
    tagline: 'Why holding an HTTP connection open for 45 seconds to export a CSV is a guaranteed gateway timeout.',
    storyScenario: 'Imagine walking up to a passport counter to print a 50,000-row annual tax report. If everyone waits at the window while the printer grinds for 45 seconds, the entire line blocks and Nginx hangs up with 504 Gateway Timeout! Instead, the clerk hands you a claim ticket (`202 Accepted` + `Location: /v1/jobs/job_88`) so you can poll `/v1/jobs/job_88` (or receive a Webhook) — and when you only want 3 columns of a huge object, sparse fieldsets (`?fields=id,name,status`) keep responses tiny.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ HOLDING HTTP CONNECTIONS HOSTAGE FOR 45 SECONDS:
app.post('/v1/reports/export', async (req, res) => {
  const csv = await crunchFiveMillionRows(); // Takes 45s!
  // Load balancer kills connection at 30s -> 504 Gateway Timeout!
  res.send(csv);
});`,
      description: 'Synchronous HTTP handlers for slow batch imports or report exports exhaust worker pools, trigger 504 proxy timeouts, and cause clients to retry heavy jobs blindly.'
    },
    theSolution: {
      codeSnippet: `// ✅ 202 ACCEPTED + LOCATION POLLING + SPARSE FIELDSETS:
app.post('/v1/reports/export', async (req, res) => {
  const job = await jobsQueue.enqueue('export-csv', req.body);
  res.status(202)
     .set('Location', \`/v1/jobs/\${job.id}\`)
     .set('Retry-After', '5')
     .json({ jobId: job.id, status: 'queued', statusUrl: \`/v1/jobs/\${job.id}\` });
});
// Plus sparse fieldsets on reads: GET /v1/users?fields=id,name,plan`,
      description: 'Return 202 Accepted immediately with a polling Location URL (and optional webhook callback). Support sparse fieldsets and per-item batch status reports for bulk ops.'
    },
    visualSteps: [
      { label: 'Client Requests Heavy Job', sublabel: 'POST /exports or POST /users/bulk', accent: 'cyan' },
      { label: '202 Accepted + Location', sublabel: 'Enqueue work, reply in <30ms', accent: 'purple' },
      { label: 'Poll or Webhook Callback', sublabel: 'GET /jobs/88 -> 200 pending | 303 done', accent: 'amber' },
      { label: 'Sparse & Bulk Results', sublabel: '?fields=id,status trims JSON bloat', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🍔', title: 'Restaurant Buzzer Puck', desc: 'Cashier takes your order in 10 seconds and hands you a buzzer (202 Accepted) instead of blocking the register until fries finish.' },
      { icon: '🧺', title: 'Dry Cleaning Claim Stub', desc: 'Come back with stub #88 (GET /v1/jobs/88) or get an SMS text (Webhook) when ready.' },
      { icon: '✂️', title: 'Sparse Fieldsets (?fields=)', desc: 'Asking for just your name and badge number instead of photocopying your entire 60-page personnel folder.' },
      { icon: '📦', title: 'Bulk Partial Success', desc: 'Shipping 100 items where 98 succeeded and 2 had bad ZIP codes — return structured per-item results instead of crashing all 100.' }
    ],
    teachingTakeaway: 'Never block HTTP connections >5s: return `202 Accepted` with a `Location` job URL + `Retry-After`, and use `?fields=` sparse fieldsets to trim heavy payloads.'
  },

  'hateoas-richardson-maturity': {
    title: 'The 4-Level Boss Tower & Polite Problem Envelopes 🏰',
    emoji: '🏰',
    tagline: 'From Level 0 "Everything is POST /api" caveman days to RFC 9457 error envelopes & hypermedia links.',
    storyScenario: 'Level 0 APIs are like a restaurant with one button: POST /food { action: "getMenuOrPayOrComplain" } returning HTTP 200 { "error": "kitchen on fire" }. Richardson Maturity climbs from Level 1 (Resources), Level 2 (HTTP Verbs + real status codes + RFC 9457 Problem Details), up to Level 3 (HATEOAS: the receipt itself tells you which next actions are legal, like _links.cancel or _links.pay!).',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ LEVEL 0 HTTP-200 LIE + MYSTERY ERRORS:
// POST /api  ->  HTTP 200 OK (even when it crashed!)
{
  "ok": false,
  "err": "something went wrong lol",
  "code": -99
}`,
      description: 'Returning HTTP 200 for errors breaks monitoring, CDNs, and client SDKs. Cryptic custom error shapes force every frontend team to guess error parsing.'
    },
    theSolution: {
      codeSnippet: `// ✅ RFC 9457 PROBLEM DETAILS + HATEOAS LINKS:
// HTTP 409 Conflict | Content-Type: application/problem+json
{
  "type": "https://api.edxpro.in/errors/order-already-shipped",
  "title": "Cannot cancel shipped order",
  "status": 409,
  "detail": "Order #991 left the warehouse at 09:12Z.",
  "_links": {
    "self": { "href": "/v1/orders/991" },
    "return": { "href": "/v1/orders/991/returns", "method": "POST" }
  }
}`,
      description: 'Standardize error responses with RFC 9457 (type, title, status, detail) and include state-driven _links so clients discover valid next transitions dynamically.'
    },
    visualSteps: [
      { label: 'Level 0: Swamp of POX', sublabel: '1 URL + POST + HTTP 200 lies', accent: 'rose' },
      { label: 'Level 1: Resources', sublabel: 'Distinct /orders, /users URLs', accent: 'amber' },
      { label: 'Level 2: Verbs & Codes', sublabel: 'GET/POST/DELETE + 201/404/409/422', accent: 'cyan' },
      { label: 'Level 3: Hypermedia', sublabel: '_links + RFC 9457 Problem JSON', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎮', title: 'RPG Action Menu', desc: 'When your character is out of mana, "Cast Fireball" isn’t shown — only legal actions appear.' },
      { icon: '🏧', title: 'ATM Screen Buttons', desc: 'After inserting your card, the machine dynamically shows Withdraw, Balance, or Deposit links.' },
      { icon: '📦', title: 'Tracking Page Buttons', desc: 'Delivered package shows "Start Return"; in-transit package shows "Track Truck".' },
      { icon: '🩺', title: 'Standardized Lab Report', desc: 'Every hospital uses the same structured blood-test sheet (RFC 9457) instead of sticky notes.' }
    ],
    teachingTakeaway: 'Aim for Richardson Level 2 + RFC 9457 Problem Details as your baseline for every REST API, and add Level 3 HATEOAS _links for complex state-machine workflows.'
  },

  // ==================== CHAPTER 2: GRAPHQL SCHEMAS & DATALOADER ====================
  'graphql-sdl-queries': {
    title: 'The Picky Eater vs The All-You-Can-Eat JSON Buffet 🍽️',
    emoji: '🍽️',
    tagline: 'Why mobile apps on 3G hate receiving 95 unused database columns just to render a user’s first name.',
    storyScenario: 'You walk into a REST restaurant and ask for a single blueberry (/users/42). The waiter slams down a 40-course banquet: your billing address, 12 preference flags, avatar metadata, and your cousin’s cat’s birthday (Over-Fetching) — yet forgets your latest 3 posts, forcing 3 extra trips (Under-Fetching)! GraphQL hands the client an exact checklist: "Just name and latest 3 post titles, please."',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ OVER-FETCHING + WATERFALL ROUND-TRIPS:
const user = await fetch('/api/users/42');      // Returns 84 fields (45KB)!
const posts = await fetch('/api/users/42/posts'); // Trip #2
const avatar = await fetch('/api/media/991');     // Trip #3
// Mobile user on subway waits 1.8s just to see "Hi, Maya!"`,
      description: 'Fixed REST payloads bloat mobile bandwidth with unused fields and cause slow sequential waterfall requests when screens need nested data.'
    },
    theSolution: {
      codeSnippet: `# ✅ DECLARATIVE GRAPHQL SDL & EXACT QUERY:
type User {
  id: ID!
  name: String!
  posts(limit: Int = 3): [Post!]!
}

query ProfileHeader {
  user(id: "42") {
    name
    posts(limit: 3) { title }
  }
}`,
      description: 'Strongly typed GraphQL SDL defines an explicit graph contract; clients request the exact shape they need in a single network round-trip.'
    },
    visualSteps: [
      { label: 'Client Sends Query AST', sublabel: 'Specifies exact fields & nesting', accent: 'cyan' },
      { label: 'Schema Type Validation', sublabel: 'Checked against SDL before running', accent: 'purple' },
      { label: 'Field Resolvers Execute', sublabel: 'Only requested fields are fetched', accent: 'amber' },
      { label: 'Exact JSON Shape', sublabel: 'Zero over-fetching, 1 round-trip', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🥗', title: 'Custom Salad Bar', desc: 'Pick spinach, avocado, and chickpeas — skip the 30 toppings you didn’t want.' },
      { icon: '📝', title: 'À La Carte Order', desc: 'Order only espresso instead of the mandatory 5-course breakfast combo.' },
      { icon: '🧭', title: 'Single-Trip Errand', desc: 'Send one grocery list instead of driving back and forth three times.' },
      { icon: '🎯', title: 'Laser Cutter vs Shotgun', desc: 'Carve out the exact JSON shape your React/Mobile view needs.' }
    ],
    teachingTakeaway: 'GraphQL shines when diverse clients (web, iOS, watch, partner apps) consume deeply connected graphs and need exact field selection.'
  },

  'graphql-n-plus-one-dataloader': {
    title: 'The N+1 Horror: 1,001 Trips to the Fridge 😱',
    emoji: '😱',
    tagline: 'How one innocent 12-line GraphQL query accidentally DDoS’d your own PostgreSQL database.',
    storyScenario: 'Imagine making 50 sandwiches. Instead of grabbing the cheese block once, you walk to the fridge, grab 1 slice, walk back, make 1 sandwich, walk back to the fridge, grab slice #2... 50 times! That is a naive GraphQL field resolver: 1 query fetches 50 posts, and then Post.author fires 50 separate SELECT * FROM users WHERE id = ? queries. DataLoader waits 1 event-loop tick, collects all 50 IDs, and executes ONE batched IN (...) query!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE N+1 DATABASE STAMPEDE:
const resolvers = {
  Query: { posts: () => db.query('SELECT * FROM posts LIMIT 50') }, // 1 query
  Post: {
    author: (post) => db.query('SELECT * FROM users WHERE id = $1', [post.authorId])
    // Runs 50 SEPARATE TIMES! 1 + 50 = 51 DB round-trips!
  }
};`,
      description: 'Nested GraphQL resolvers invoke per-item queries independently, multiplying database connections and hammering Postgres under moderate traffic.'
    },
    theSolution: {
      codeSnippet: `// ✅ PER-REQUEST DATALOADER BATCHING:
const createUserLoader = () => new DataLoader(async (userIds) => {
  const rows = await db.query('SELECT * FROM users WHERE id = ANY($1)', [userIds]);
  const byId = new Map(rows.map(u => [u.id, u]));
  return userIds.map(id => byId.get(id) ?? null); // MUST preserve input order!
});

// Inside resolver:
Post: { author: (post, _, ctx) => ctx.loaders.user.load(post.authorId) }
// Total SQL queries for 50 posts: 2! (1 posts + 1 batched users)`,
      description: 'DataLoader coalesces all .load(id) calls from the same microtask tick into a single batch SQL call and caches duplicates per request.'
    },
    visualSteps: [
      { label: '50 Posts Resolved', sublabel: '50 Post.author resolvers fire .load(id)', accent: 'cyan' },
      { label: 'Microtask Tick Coalescing', sublabel: 'DataLoader queues all unique IDs', accent: 'purple' },
      { label: '1 Batched SQL Query', sublabel: 'WHERE id = ANY([1,2,7,...])', accent: 'amber' },
      { label: 'Order-Aligned Dispatch', sublabel: 'Each Promise resolves its matching user', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚌', title: 'School Bus Pickup', desc: 'One bus picks up 40 kids along one route instead of 40 separate taxis.' },
      { icon: '🛒', title: 'Combined Shopping Cart', desc: 'Checkout once with 15 items instead of 15 separate Amazon orders.' },
      { icon: '☕', title: 'Office Coffee Run', desc: 'Collect everyone’s order on one sticky note before walking to the café.' },
      { icon: '📦', title: 'Consolidated Freight', desc: 'Wait until 5 PM to ship one pallet instead of dispatching a truck per envelope.' }
    ],
    teachingTakeaway: 'Always instantiate DataLoaders per HTTP request (never globally, or you’ll leak user data across requests!) and always return results in the exact order of input keys.'
  },

  'graphql-mutations-errors': {
    title: 'The Poker-Faced Waiter & Typed Union Errors 🎭',
    emoji: '🎭',
    tagline: 'Why GraphQL always whispers "200 OK" even when everything inside is mildly on fire.',
    storyScenario: 'In GraphQL, the HTTP layer almost always returns 200 OK — even when your coupon code is expired or your username is already taken! Beginners throw raw JavaScript exceptions into the top-level errors[] array, forcing frontends to parse fragile strings. Pros model predictable domain failures right inside the schema as Union return types (CheckoutSuccess | CouponExpiredError | OutOfStockError)!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ UNTYPED EXCEPTION SOUP:
Mutation: {
  applyCoupon: async (_, { code }) => {
    throw new Error('COUPON_EXPIRED_42'); // Unstructured string in errors[]!
  }
}
// Frontend ends up writing: if (err.message.includes('EXPIRED')) 😢`,
      description: 'Throwing generic errors for expected business rules breaks type safety and hides helpful recovery fields (like alternative coupons or remaining stock).'
    },
    theSolution: {
      codeSnippet: `# ✅ TYPED UNION RESULT (ERRORS AS DATA):
type ApplyCouponSuccess { cart: Cart! discountCents: Int! }
type CouponExpiredError { message: String! expiredAt: String! }
type InvalidCouponError { message: String! suggestion: String }

union ApplyCouponResult = ApplyCouponSuccess | CouponExpiredError | InvalidCouponError

type Mutation {
  applyCoupon(code: String!): ApplyCouponResult!
}`,
      description: 'Modelling expected business errors as GraphQL Union types gives TypeScript/Swift/Kotlin clients exhaustive, compiler-checked error handling.'
    },
    visualSteps: [
      { label: 'Client Mutates With Fragments', sublabel: '... on ApplyCouponSuccess / Error', accent: 'cyan' },
      { label: 'Domain Rule Check', sublabel: 'Distinguish system crash vs business rule', accent: 'purple' },
      { label: '__typename Discriminator', sublabel: 'Returns typed error payload safely', accent: 'amber' },
      { label: 'Type-Safe UI Recovery', sublabel: 'Client switches exhaustively on __typename', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧾', title: 'Declined Card Receipt', desc: 'Cashier hands you a structured slip: "Insufficient Funds" vs "Expired Card" — not a fire alarm.' },
      { icon: '🚦', title: 'Clear Traffic Signs', desc: '"Detour Ahead" (expected domain outcome) vs "Bridge Collapsed" (system error).' },
      { icon: '🕹️', title: 'Game Quest Outcomes', desc: 'RewardScreen | NotEnoughGold | LevelLocked — each has its own UI.' },
      { icon: '🏥', title: 'Lab Result Categories', desc: 'Negative | Positive | Inconclusive — typed outcomes instead of generic failure.' }
    ],
    teachingTakeaway: 'Reserve top-level GraphQL errors[] for unexpected crashes/auth failures; model expected business outcomes as typed Schema Unions.'
  },

  'graphql-federation-stitching': {
    title: 'The Avengers Assembly of Microservice Subgraphs 🦸',
    emoji: '🦸',
    tagline: 'How 12 independent backend teams expose ONE unified Supergraph without stepping on each other’s toes.',
    storyScenario: 'The Users team speaks Go, the Orders team speaks Python, and the Reviews team speaks Node.js. If you force all 3 teams into one monolithic GraphQL server, merge conflicts become an Olympic sport! With Apollo Federation, each team owns their own tiny Subgraph, marks shared entities with @key(fields: "id"), and a Supergraph Router stitches them into one seamless API.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE MONOLITHIC SCHEMA BOTTLENECK:
// 80 engineers editing ONE giant schema.graphql file!
// Every deploy requires coordinating 6 teams.
// Or worse: 6 separate GraphQL URLs -> frontend stitches joins manually!`,
      description: 'A single GraphQL monolith slows deployments to a crawl, while exposing 6 separate GraphQL endpoints forces clients back into manual data stitching.'
    },
    theSolution: {
      codeSnippet: `# ✅ FEDERATED SUBGRAPHS (@key + extend):
# Users Subgraph (Go):
type User @key(fields: "id") {
  id: ID!
  email: String!
}

# Reviews Subgraph (Node.js) extends User without owning User DB!
extend type User @key(fields: "id") {
  id: ID! @external
  reviews: [Review!]!
}`,
      description: 'A Federated Router composes independent subgraphs at build time, generates a distributed query plan, and resolves cross-service entities transparently.'
    },
    visualSteps: [
      { label: 'Subgraph Schema Checks', sublabel: 'CI verifies composition compatibility', accent: 'cyan' },
      { label: 'Supergraph Published', sublabel: 'Unified schema loaded by Edge Router', accent: 'purple' },
      { label: 'Query Planner Splits AST', sublabel: 'Routes sub-selections to Go/Node/Python', accent: 'amber' },
      { label: 'Seamless Single Response', sublabel: 'Client sees 1 unified graph API', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏬', title: 'Department Store Concierge', desc: 'One checkout counter seamlessly pulls shoes from Floor 2 and watches from Floor 4.' },
      { icon: '✈️', title: 'Airline Codeshare Booking', desc: 'One itinerary combines flights from three partner airlines seamlessly.' },
      { icon: '🧩', title: 'Modular LEGO Baseplate', desc: 'Each builder snaps their castle wing onto shared connector studs (@key).' },
      { icon: '📰', title: 'Magazine Editorial Desk', desc: 'Sports, Tech, and Finance writers file independently; layout editor compiles one issue.' }
    ],
    teachingTakeaway: 'Use Federation when multiple independent service teams need to contribute fields to shared entities under a single unified client graph.'
  },

  'graphql-security-depth': {
    title: 'Blocking the 99-Level Nested Doom Query 🛡️',
    emoji: '🛡️',
    tagline: 'One malicious cyclic query ({ user { friends { friends { friends ... } } } }) can melt your CPU in 2 seconds.',
    storyScenario: 'In REST, endpoints have fixed shapes. In GraphQL, you gave users an expressive query language — and some joker just sent a query nested 50 levels deep: author -> posts -> comments -> author -> posts... turning 10 records into 10^15 resolver calls! Defend your gateway with Depth Limits, Query Cost Complexity scoring, and Persisted Queries (allowlisted query hashes in production).',
    theProblemWithoutIt: {
      codeSnippet: `# ❌ THE EXPONENTIAL GRAPHQL BOMB:
query MeltTheServer {
  user(id: "1") {
    friends { friends { friends { friends {
      posts { comments { author { friends { name } } } }
    } } } }
  }
} # 1 HTTP request -> 4,000,000 database lookups & OOM crash!`,
      description: 'Unbounded GraphQL queries allow trivial DoS attacks via recursive cycles, alias amplification (user1: user, user2: user...), and schema introspection leaks.'
    },
    theSolution: {
      codeSnippet: `// ✅ DEPTH LIMIT + COMPLEXITY COST + PERSISTED QUERIES:
const server = new ApolloServer({
  schema,
  introspection: process.env.NODE_ENV !== 'production',
  validationRules: [
    depthLimit(6),
    costLimitRule({ maximumCost: 1000 })
  ],
  persistedQueries: { ttl: 900 } // Production allowlist by SHA-256 hash!
});`,
      description: 'Reject queries exceeding depth/cost thresholds before execution, cap list arguments (first <= 100), and enforce Persisted Query allowlists for first-party apps.'
    },
    visualSteps: [
      { label: 'Incoming Query Parsed', sublabel: 'AST built before any DB touch', accent: 'cyan' },
      { label: 'Depth & Alias Check', sublabel: 'Depth > 6? Rejected immediately!', accent: 'rose' },
      { label: 'Complexity Cost Score', sublabel: 'posts(100) * comments(50) > max? 400', accent: 'amber' },
      { label: 'Persisted Hash Match', sublabel: 'Approved production queries execute fast', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏧', title: 'Daily Withdrawal Cap', desc: 'Even with a valid PIN, the ATM refuses to dispense $50,000,000 in one transaction.' },
      { icon: '🎢', title: 'Rollercoaster Height Bar', desc: 'Checks safety limits at the entrance gate before the ride starts.' },
      { icon: '🍜', title: 'All-You-Can-Eat Time Limit', desc: 'Prevents one customer from ordering 400 lobster tails on a $15 buffet.' },
      { icon: '🔐', title: 'Stored SQL Procedures', desc: 'Persisted Queries only let clients invoke pre-vetted query hashes.' }
    ],
    teachingTakeaway: 'Never expose a raw public GraphQL endpoint without depth limiting, complexity cost budgeting, pagination caps, and disabled production introspection.'
  },

  // ==================== CHAPTER 3: gRPC, PROTOBUF & REAL-TIME ====================
  'protobuf-binary-encoding': {
    title: 'Vacuum-Sealed Bricks vs Gift-Wrapped JSON Boxes 📦',
    emoji: '📦',
    tagline: 'Why sending {"first_name":"Ada"} 50 million times a day is basically shipping bubble-wrapped air.',
    storyScenario: 'Imagine shipping 10,000 screws between two factories. JSON wraps every single screw in a giant cardboard box labeled "THIS_IS_A_SCREW_OF_TYPE_STEEL: 42". Protocol Buffers (Protobuf) agrees on the blueprint (.proto) ahead of time, assigns field #1 = id, and ships tiny vacuum-sealed binary tags: `08 2a` (2 bytes instead of 18!). Zero repeated field names, 5–10x faster serialization!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ CHATTY INTERNAL SERVICE JSON TAX:
// Sent 50,000 times/sec between microservices (~112 bytes):
{
  "user_identifier": 42,
  "is_premium_subscriber": true,
  "account_balance_cents": 9500
}
// Every service wastes 40% CPU just parsing text quotes & field names!`,
      description: 'Text-based JSON repeats verbose field keys in every message and burns huge CPU cycles converting numbers/booleans to and from UTF-8 strings.'
    },
    theSolution: {
      codeSnippet: `// ✅ COMPACT PROTOBUF SCHEMA (.proto):
syntax = "proto3";
message AccountSnapshot {
  int64 user_identifier = 1;     // Tag 1 -> varint encoded!
  bool is_premium_subscriber = 2;// Tag 2 -> 2 bytes total!
  int64 account_balance_cents = 3;
}
// Wire payload: ~10 bytes binary instead of 112 bytes JSON!`,
      description: 'Protobuf encodes field numbers + wire types using variable-length varints, preserving strict backward/forward compatibility as schemas evolve.'
    },
    visualSteps: [
      { label: 'Shared .proto Contract', sublabel: 'Field numbers (1, 2, 3) locked in', accent: 'cyan' },
      { label: 'Varint Bit Packing', sublabel: 'Small ints compress to 1–2 bytes', accent: 'purple' },
      { label: 'Zero Key Overhead', sublabel: 'No string keys sent on the wire', accent: 'amber' },
      { label: 'Typed SDK Codegen', sublabel: 'Go, TS, Rust, Java generated cleanly', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🧳', title: 'Vacuum Compression Bag', desc: 'Squeezes fluffy winter coats down to 15% of their suitcase volume.' },
      { icon: '🔢', title: 'Diner Order Codes', desc: 'Kitchen shouts "#4, #12" instead of reciting the full menu description every plate.' },
      { icon: '🧬', title: 'Morse / Shorthand', desc: 'Pre-agreed compact symbols transmit high-density information fast.' },
      { icon: '📼', title: 'Never Reuse Field Tags', desc: 'Retiring field #2? Mark `reserved 2;` so old binaries don’t misread new fields!' }
    ],
    teachingTakeaway: 'Use Protobuf for high-throughput service-to-service APIs and mobile telemetry; never renumber or reuse retired .proto field tags (use `reserved`).'
  },

  'grpc-http2-multiplexing': {
    title: 'The 16-Lane Hyperloop vs Single-Lane HTTP/1.1 Tollbooth 🚄',
    emoji: '🚄',
    tagline: 'How gRPC multiplexes 100 concurrent RPC calls down ONE TCP socket without head-of-line traffic jams.',
    storyScenario: 'HTTP/1.1 is a single-lane bridge: if a giant slow truck (heavy SQL request) enters, the 99 sports cars behind it sit honking in Head-of-Line blocking — forcing browsers to open 6 separate TCP bridges! gRPC rides on HTTP/2: one long-lived TLS/TCP connection carries hundreds of interleaved binary frames simultaneously, with HPACK header compression and built-in deadline propagation.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ HTTP/1.1 CONNECTION CHURN & MISSING DEADLINES:
// Service A opens 500 TCP/TLS connections to Service B under load.
// Service A times out at 2s, but Service B keeps crunching for 30s!
await fetch('http://billing-svc/charge', { method: 'POST', body });`,
      description: 'HTTP/1.1 wastes handshakes, stalls on Head-of-Line blocking, and forgets to tell downstream services when the caller already gave up (deadline propagation).'
    },
    theSolution: {
      codeSnippet: `// ✅ gRPC OVER HTTP/2 WITH DEADLINE PROPAGATION:
const deadline = new Date(Date.now() + 1500); // 1.5s end-to-end budget
client.ChargeCard(
  { orderId: 'ord_99', amountCents: 2000 },
  { deadline },
  (err, resp) => { /* Multiplexed on shared HTTP/2 socket! */ }
);`,
      description: 'gRPC multiplexes binary streams over persistent HTTP/2 channels and forwards `grpc-timeout` deadlines so downstream services abort work immediately on expiry.'
    },
    visualSteps: [
      { label: 'Single TLS/HTTP2 Channel', sublabel: 'Opened once, reused for 1000s of RPCs', accent: 'cyan' },
      { label: 'HPACK Header Shrink', sublabel: 'Repeated auth headers sent as 1-byte IDs', accent: 'purple' },
      { label: 'Interleaved Stream IDs', sublabel: 'Streams 1, 3, 5 fly simultaneously', accent: 'amber' },
      { label: 'Deadline Propagation', sublabel: 'Cancelled requests stop downstream work', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚄', title: 'Multi-Track Metro Tunnel', desc: 'Multiple trains share one underground corridor simultaneously via separate tracks (streams).' },
      { icon: '⏱️', title: 'Relay Race Baton Timer', desc: 'If the race clock hits zero, the final runner stops immediately instead of running uselessly.' },
      { icon: '📦', title: 'L4 vs L7 Load Balancing', desc: 'Careful! HTTP/2 keeps 1 TCP connection — you need L7 gRPC-aware load balancing (Envoy), not naive L4!' },
      { icon: '☎️', title: 'Multiplexed Fiber Cable', desc: 'Thousands of phone calls ride on one glass strand using different wavelengths.' }
    ],
    teachingTakeaway: 'Always set gRPC deadlines on every call and use L7-aware load balancing (like Envoy/Linkerd) since HTTP/2 pins connections at L4.'
  },

  'grpc-streaming-modes': {
    title: 'Walkie-Talkies, Megaphones & Live Stock Radios 📡',
    emoji: '📡',
    tagline: 'Mastering Unary, Server-Streaming, Client-Streaming, and Bidirectional gRPC pipes.',
    storyScenario: 'Regular REST is a polite postcard exchange: send 1 letter, wait for 1 reply. What if you are uploading a 2GB drone video, or streaming live crypto prices, or running an AI voice agent that listens AND talks at the same time? gRPC gives you 4 native modes: Unary (1:1), Server Streaming (1:∞), Client Streaming (∞:1), and Bidirectional Streaming (∞:∞) — all strongly typed!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ POLLING EVERY 500ms LIKE A TODDLER IN THE BACKSEAT:
setInterval(async () => {
  const status = await fetch('/api/ride/99/location'); // "Are we there yet?"
}, 500); // 99% empty responses, 100% server headache!`,
      description: 'Short-polling wastes massive CPU/battery asking "anything new?" thousands of times, while giant uploads in a single JSON body blow memory limits.'
    },
    theSolution: {
      codeSnippet: `// ✅ FOUR NATIVE gRPC STREAMING MODES (.proto):
service TelemetryService {
  rpc GetStatus (Req) returns (Resp);                  // 1. Unary
  rpc WatchPrices (TickerReq) returns (stream Price);  // 2. Server Stream
  rpc UploadChunks (stream Chunk) returns (Summary);   // 3. Client Stream
  rpc LiveVoiceChat (stream Audio) returns (stream Audio); // 4. Bi-Di!
}`,
      description: 'gRPC HTTP/2 streams provide built-in flow control, backpressure, and cancellation across all 4 directional patterns.'
    },
    visualSteps: [
      { label: 'Unary (1 ⇄ 1)', sublabel: 'Classic fast request-response RPC', accent: 'cyan' },
      { label: 'Server Stream (1 ➔ ∞)', sublabel: 'Live ticks, logs, LLM token stream', accent: 'emerald' },
      { label: 'Client Stream (∞ ➔ 1)', sublabel: 'Chunked uploads & IoT sensor batches', accent: 'purple' },
      { label: 'Bi-Directional (∞ ⇄ ∞)', sublabel: 'Full-duplex chat, gaming, voice AI', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '📻', title: 'Weather Radio (Server Stream)', desc: 'Tune in once, receive continuous storm updates.' },
      { icon: '🪣', title: 'Coin Jar (Client Stream)', desc: 'Drop 500 coins one by one; machine prints 1 total receipt at the end.' },
      { icon: '📞', title: 'Phone Call (Bidirectional)', desc: 'Both sides speak and interrupt simultaneously in real time.' },
      { icon: '💌', title: 'Registered Letter (Unary)', desc: 'Send one request, get one signed confirmation.' }
    ],
    teachingTakeaway: 'Pick the streaming mode that matches data flow direction, and remember HTTP/2 backpressure automatically pauses fast senders when receivers slow down.'
  },

  'webhooks-hmac-retries': {
    title: 'The Doorbell Prank & The Secret Wax Seal 🔐',
    emoji: '🔐',
    tagline: 'How to receive Stripe/GitHub webhooks without letting hackers fake "$1,000,000 Paid" events.',
    storyScenario: 'Imagine leaving your pizza shop’s back door unlocked so anyone can yell "HEY, BOB PAID $500 ONLINE, SEND THE LOBSTER!" Some mischievous teenager WILL yell that from the alley. Webhooks need TWO protections: (1) An HMAC-SHA256 signature with a timestamp (rejecting fake callers and replay attacks), and (2) Returning 202 Accepted immediately to a queue so slow DB work doesn’t trigger retry storms!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ TRUSTING ANY RANDOM POST + BLOCKING FOR 12 SECONDS:
app.post('/webhooks/stripe', async (req, res) => {
  // 1. Never checked Stripe-Signature! Anyone with curl is now rich!
  await generateHugePdfAndSendEmail(req.body); // Takes 12s -> Stripe times out at 5s!
  res.send('ok'); // Stripe thinks it failed & retries 15 times!
});`,
      description: 'Skipping HMAC verification allows spoofed payment events, while doing heavy work inline causes webhook timeouts and duplicate retry storms.'
    },
    theSolution: {
      codeSnippet: `// ✅ TIMING-SAFE HMAC + ASYNC QUEUE ACK:
app.post('/webhooks/stripe', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  if (!verifyHmacTimingSafe(req.body, sig, SECRET, MAX_AGE_300S)) {
    return res.status(401).send('Invalid signature');
  }
  await queue.enqueue('webhook-events', { eventId: req.event.id, payload: req.body });
  res.status(202).json({ received: true }); // Ack in <20ms!
});`,
      description: 'Verify the raw body HMAC with crypto.timingSafeEqual, validate the timestamp window (<5 min), enqueue the event idempotently, and return 202 immediately.'
    },
    visualSteps: [
      { label: 'Read Raw Bytes Body', sublabel: 'Hash exact bytes before JSON.parse!', accent: 'cyan' },
      { label: 'Timing-Safe HMAC Check', sublabel: 'Prevents forgery & timing side-channels', accent: 'purple' },
      { label: 'Timestamp & Event Dedupe', sublabel: 'Rejects >5m replays & duplicate event.id', accent: 'amber' },
      { label: 'Fast 202 + Worker Queue', sublabel: 'Exponential backoff handled cleanly', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🕯️', title: 'Royal Wax Seal', desc: 'Only someone holding the shared secret signet ring can stamp a valid message.' },
      { icon: '📮', title: 'Night Drop Mailbox', desc: 'Sign for the parcel at the door in 2 seconds; unpack the box later inside.' },
      { icon: '⏰', title: 'Expiring Passcode', desc: 'Even a valid signature from 3 hours ago is rejected to block replay thieves.' },
      { icon: '🔁', title: 'Polite Doorbell Knock', desc: 'Wait 1s, 2s, 4s, 8s + jitter before knocking again if nobody answered.' }
    ],
    teachingTakeaway: 'Always verify webhook HMAC signatures on the RAW request bytes using timingSafeEqual, check timestamp freshness, deduplicate event IDs, and ACK with 202 via a queue.'
  },

  'websockets-sse-realtime': {
    title: 'The AI Megaphone, Two-Way Walkie-Talkie & Agent-Friendly Errors 🤖',
    emoji: '🤖',
    tagline: 'SSE & JSONL token streaming for AI Agents, WebSockets for multiplayer, and designing APIs that LLMs can actually call!',
    storyScenario: 'Two things happened in 2026: (1) Developers stopped spinning up heavy WebSocket clusters just to stream AI tokens one-way — SSE (`text/event-stream`) and JSON Lines (`application/jsonl`) over HTTP/2 handle it natively with `Last-Event-ID` resume. (2) Your biggest API consumers are now AI Agents & MCP tools! If your API returns cryptic `"ERR_42"` instead of semantic tool descriptions and self-correcting error hints (`"invalid currency \'usd\', expected ISO-4217 uppercase like \'USD\'"`), the LLM loops in confusion and burns your token budget!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ WEBSOCKET OVERKILL + CRYPTIC AGENT-HOSTILE ERRORS:
// 1. Sticky WebSockets for 1-way LLM token output -> drops on mobile proxies!
// 2. Cryptic error returned to an AI Tool / MCP Agent:
{ "code": "E_BAD_INPUT", "msg": "Validation failed" }
// AI agent has zero clue which field failed or what format to retry!`,
      description: 'Using stateful WebSockets for one-way streams complicates infra, while vague error messages cause AI tool-calling agents to hallucinate or burn retry loops.'
    },
    theSolution: {
      codeSnippet: `// ✅ SSE / JSONL STREAMING + AGENT-READY ERROR HINTS:
// Stream tokens: Content-Type: text/event-stream (or application/jsonl)
res.write(\`id: 42\\nevent: delta\\ndata: {"token":"Hello!"}\\n\\n\`);

// When an AI agent calls a tool with bad input, give actionable hints:
res.status(422).json({
  type: 'https://api.edxpro.in/errors/invalid-parameter',
  title: 'Invalid date range',
  invalidFields: [{ field: 'from', hint: 'Use ISO-8601 UTC e.g. 2026-12-09T00:00:00Z' }],
  retryable: true
});`,
      description: 'Use SSE or JSONL for one-way AI & event streams, WebSockets for true 2-way gaming/collab, and give AI/MCP tool callers clear parameter descriptions and self-healing error hints.'
    },
    visualSteps: [
      { label: 'Pick Transport Mode', sublabel: '1-Way AI/Feed -> SSE/JSONL • 2-Way -> WS', accent: 'cyan' },
      { label: 'Resumable Stream IDs', sublabel: 'Last-Event-ID replays missed chunks', accent: 'emerald' },
      { label: 'Agent / MCP Tool Specs', sublabel: 'Rich semantic field descriptions', accent: 'purple' },
      { label: 'Self-Correcting Hints', sublabel: 'Actionable 422 hints help AI recover', accent: 'amber' }
    ],
    realLifeExamples: [
      { icon: '📢', title: 'Stadium Megaphone (SSE / JSONL)', desc: 'Server streams AI tokens & alerts cleanly over standard HTTP/2.' },
      { icon: '☎️', title: 'Walkie-Talkie Duo (WebSocket)', desc: 'Both players send coordinates 60 times/sec in both directions.' },
      { icon: '🤖', title: 'Polite GPS Recalculation', desc: 'Instead of yelling "WRONG!", tell the AI agent "expected uppercase USD, retry with currency=USD".' },
      { icon: '🔖', title: 'Last-Event-ID Resume', desc: 'If your tunnel drops mid-stream, SSE tells the server the exact event ID you missed.' }
    ],
    teachingTakeaway: 'Default to SSE or `application/jsonl` for AI token streaming, use WebSockets only for bidirectional low-latency messaging, and add rich semantic hints so AI/MCP agents self-correct.'
  },

  // ==================== CHAPTER 4: AUTHENTICATION, OAUTH2 & JWT ====================
  'oauth2-pkce-flows': {
    title: 'The Hotel Valet Key That Can’t Open Your Trunk 🚗',
    emoji: '🚗',
    tagline: 'Why nobody should ever type their Google password into a third-party app (and why Implicit Flow was retired).',
    storyScenario: 'In the Dark Ages of 2008, apps literally asked: "Hey, give us your Gmail password so we can import your contacts!" That’s like handing a restaurant valet your house keys, ATM PIN, and passport. OAuth 2.1 with Authorization Code + PKCE gives the app a scoped valet key that only opens the driver door — and PKCE ensures even if a thief intercepts the auth code mid-air, it’s useless without the secret code_verifier!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ DEPRECATED IMPLICIT FLOW (#access_token IN URL!):
// Browser history, referrer headers, and extensions steal the token!
https://app.example.com/callback#access_token=eyJhbGci...&expires_in=3600`,
      description: 'Legacy OAuth Implicit Flow leaked raw access tokens into browser URL fragments, logs, and history, while Password Grant trained users to hand over raw credentials.'
    },
    theSolution: {
      codeSnippet: `// ✅ OAUTH 2.1 AUTHORIZATION CODE + PKCE:
// 1. Client generates random code_verifier -> SHA256 -> code_challenge
GET /authorize?response_type=code&client_id=edx
  &code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
  &code_challenge_method=S256&scope=openid%20profile

// 2. Backend/SPA exchanges one-time code + raw code_verifier:
POST /token { grant_type: 'authorization_code', code, code_verifier }`,
      description: 'PKCE cryptographically binds the authorization request to the token exchange, eliminating client-secret exposure in SPAs/mobile apps and killing Implicit Flow forever.'
    },
    visualSteps: [
      { label: 'Create PKCE Verifier', sublabel: 'Client hashes verifier -> code_challenge', accent: 'cyan' },
      { label: 'User Consents at IdP', sublabel: 'IdP returns short-lived one-time ?code=', accent: 'purple' },
      { label: 'Exchange + Verifier', sublabel: 'POST /token proves same client initiated', accent: 'amber' },
      { label: 'Scoped Tokens Issued', sublabel: 'Access Token + ID Token safely granted', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔑', title: 'Car Valet Key', desc: 'Starts the ignition and parks the car, but cannot open the glovebox or trunk.' },
      { icon: '🎟️', title: 'One-Time Coat Claim', desc: 'PKCE verifier is the secret PIN required alongside the claim stub at pickup.' },
      { icon: '🏨', title: 'Limited Guest Keycard', desc: 'Opens the gym and room 402, not the hotel manager’s safe.' },
      { icon: '🆔', title: 'OAuth vs OIDC', desc: 'OAuth 2.1 = Authorization ("can you access my calendar?"); OIDC = Authentication ("who is this user?").' }
    ],
    teachingTakeaway: 'Always use Authorization Code + PKCE (S256) for modern web and mobile apps. Never use Implicit Flow or Resource Owner Password Grant.'
  },

  'jwt-signing-rs256': {
    title: 'The Wax-Sealed Passport & The "alg: none" Scandal 🛂',
    emoji: '🛂',
    tagline: 'Remember: JWTs are signed, NOT encrypted — anyone can Base64-decode your payload in 2 seconds!',
    storyScenario: 'A rookie developer puts `"ssn": "123-45-6789"` inside a JWT thinking it is "encrypted", when really it is just Base64-encoded — like writing secrets in pig latin on a postcard! Worse, a classic bug accepted `{"alg": "none"}` in the JWT header, letting attackers forge `{"role": "admin"}` with zero signature! Use RS256/EdDSA asymmetric keys and ALWAYS pin the allowed algorithm server-side.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ TWO CLASSIC JWT DISASTERS:
// 1. Sensitive secrets inside unencrypted JWT claims:
{ "sub": "u42", "role": "user", "dbPassword": "hunter2" } // Base64 != Encryption!

// 2. Trusting the token's own header algorithm:
jwt.verify(token, publicKey); // Attacker sets alg: "none" or HS256 with publicKey!`,
      description: 'Putting secrets in JWS claims exposes them to anyone with atob(). Failing to pin allowed algorithms permits signature-bypass and key-confusion attacks.'
    },
    theSolution: {
      codeSnippet: `// ✅ ASYMMETRIC RS256 + STRICT ALGORITHM PINNING:
// Auth server signs with PRIVATE key; microservices verify via JWKS PUBLIC key!
const payload = jwt.verify(token, jwksPublicKey, {
  algorithms: ['RS256'], // Never trust token.header.alg blindly!
  issuer: 'https://auth.edxpro.in',
  audience: 'https://api.edxpro.in'
});`,
      description: 'Keep JWTs tiny (sub, scope, exp, iss, aud), sign with asymmetric RS256/ES256 keys via JWKS, and strictly validate algorithms, iss, aud, and exp.'
    },
    visualSteps: [
      { label: 'Header.Payload.Signature', sublabel: 'Base64URL-encoded, NOT encrypted', accent: 'cyan' },
      { label: 'Asymmetric Signing', sublabel: 'Auth signs Private; API verifies Public', accent: 'purple' },
      { label: 'Strict Verify Options', sublabel: 'Pin algorithms:["RS256"], iss, aud, exp', accent: 'amber' },
      { label: 'Stateless Verification', sublabel: 'Zero auth-DB hit per API request', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛂', title: 'Stamped Passport', desc: 'Anyone can read your name on the page (Base64), but only the government can forge the holographic stamp (Signature).' },
      { icon: '📮', title: 'Clear Ziploc Bag', desc: 'Tamper-evident seal proves nobody swapped the contents, even though everyone can see through it.' },
      { icon: '🗝️', title: 'HS256 vs RS256', desc: 'HS256 shares 1 secret key with every service; RS256 lets only the Auth service sign while anyone verifies with the public key.' },
      { icon: '⏳', title: 'Short Expiry (5–15 min)', desc: 'Because stateless JWTs cannot be easily un-issued, keep Access Tokens short-lived!' }
    ],
    teachingTakeaway: 'Never store secrets in JWT payloads, always enforce `algorithms`, `iss`, and `aud` during verification, and prefer RS256/EdDSA over shared HS256 secrets in microservices.'
  },

  'refresh-token-rotation': {
    title: 'The Self-Destructing VIP Pass & Theft Trap 🔥',
    emoji: '🔥',
    tagline: 'How to make stolen Refresh Tokens blow up the hacker’s session automatically on first use.',
    storyScenario: 'Access Tokens expire every 10 minutes so stolen ones don’t last long. So how do users stay logged in for 30 days? Refresh Tokens! But if a Refresh Token is static and gets stolen, the attacker has a 30-day master key. With Refresh Token Rotation + Reuse Detection, every refresh burns the old token and mints a fresh one. If a stolen old token is ever replayed, the server instantly nukes the ENTIRE token family!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ IMMORTAL STATIC REFRESH TOKEN:
// 1. User logs in -> gets 1-year Refresh Token.
// 2. Malware steals it on Day 2.
// 3. Even if user refreshes on Day 3, stolen token STILL works for 363 days!`,
      description: 'Non-rotating, long-lived refresh tokens create silent, permanent session hijacking windows that cannot even detect token theft.'
    },
    theSolution: {
      codeSnippet: `// ✅ ROTATION + REUSE DETECTION:
app.post('/auth/refresh', async (req, res) => {
  const tokenRecord = await db.refreshTokens.findByHash(sha256(req.cookies.rt));
  if (tokenRecord.usedAt) {
    // 🚨 REUSE DETECTED! Thief or victim replayed a burned token!
    await db.refreshTokens.revokeFamily(tokenRecord.familyId);
    return res.status(401).json({ error: 'Token reuse detected; re-login required' });
  }
  const next = await rotateRefreshToken(tokenRecord); // Mark old used, issue new
  res.cookie('rt', next.raw, { httpOnly: true, secure: true, sameSite: 'strict' });
  res.json({ accessToken: mintShortJwt(tokenRecord.userId) });
});`,
      description: 'Store refresh tokens in HttpOnly, Secure cookies, hash them in DB, rotate on every use, and immediately revoke the whole token family if a burned token is replayed.'
    },
    visualSteps: [
      { label: 'Token R1 Used', sublabel: 'Marks R1 as spent, mints R2', accent: 'cyan' },
      { label: 'Hacker Replays Stolen R1', sublabel: 'Server sees R1.usedAt !== null!', accent: 'rose' },
      { label: 'Family Kill Switch', sublabel: 'All tokens in family (R1, R2...) revoked', accent: 'amber' },
      { label: 'Hijack Stopped Cold', sublabel: 'Legit user prompted to re-authenticate', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🎫', title: 'Single-Use Tear Ticket', desc: 'Once torn at the gate, you get a fresh stub for re-entry; showing the torn stub triggers security.' },
      { icon: '🕵️', title: 'Tripwire Alarm', desc: 'You don’t just lock the safe — the moment a copied key turns, all locks re-key automatically.' },
      { icon: '🍪', title: 'HttpOnly Cookie Vault', desc: 'Keeping refresh tokens out of localStorage stops XSS scripts from reading them.' },
      { icon: '🧬', title: 'Token Family Tree', desc: 'Every login starts one familyId; one compromise revokes the whole branch.' }
    ],
    teachingTakeaway: 'Combine short-lived Access JWTs (5–15m) with rotating HttpOnly Refresh Tokens and automatic reuse detection to neutralize session hijacking.'
  },

  'api-keys-scopes-rbac': {
    title: 'Why Changing /users/42 to /users/43 Shouldn’t Leak Bob’s Salary 🕵️',
    emoji: '🕵️',
    tagline: 'Authentication ("Who are you?") is NOT Authorization ("Can you touch THIS specific record?").',
    storyScenario: 'The #1 API vulnerability in the OWASP API Security Top 10 is BOLA (Broken Object Level Authorization, aka IDOR). Imagine an apartment building where the front lobby scanner verifies you live in Apartment 42... and then unlocks ALL 200 apartment doors just because you walked up to door #43! Checking a valid JWT is step 1; verifying `order.ownerId === req.user.id` on EVERY single object lookup is step 2!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ OWASP API1:2023 BOLA / IDOR VULNERABILITY:
app.get('/v1/invoices/:id', requireAuth, async (req, res) => {
  // Checked JWT is valid... NEVER checked if this user owns this invoice!
  const invoice = await db.invoices.findById(req.params.id);
  res.json(invoice); // Hacker loops 1..10000 and downloads everyone's PDFs!
});`,
      description: 'Verifying a user is logged in without checking object ownership lets any authenticated user enumerate sequential IDs and steal every customer’s private data.'
    },
    theSolution: {
      codeSnippet: `// ✅ OBJECT-LEVEL OWNERSHIP + SCOPES + OPAQUE IDS:
app.get('/v1/invoices/:id', requireAuth, requireScope('invoices:read'), async (req, res) => {
  const invoice = await db.invoices.findOne({
    id: req.params.id,
    tenantId: req.user.tenantId, // Enforced in the DB WHERE clause!
  });
  if (!invoice) return res.status(404).json({ title: 'Invoice not found' });
  res.json(invoice);
});`,
      description: 'Enforce least-privilege scopes (invoices:read), bind tenant/owner checks directly into database queries, and prefer UUIDv7/ULIDs over guessable integer IDs.'
    },
    visualSteps: [
      { label: 'AuthN (Who?)', sublabel: 'Valid JWT or scoped API key verified', accent: 'cyan' },
      { label: 'Scope & Role Check', sublabel: 'Has invoices:read permission?', accent: 'purple' },
      { label: 'BOLA Ownership Filter', sublabel: 'WHERE id=$1 AND tenant_id=$2', accent: 'amber' },
      { label: 'Zero Cross-Tenant Leak', sublabel: 'Returns 404/403 on unauthorized IDs', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏨', title: 'Hotel Room Keycard', desc: 'Proving you are a registered hotel guest shouldn’t open Room 501 when you booked Room 204.' },
      { icon: '🔐', title: 'Scoped API Keys', desc: 'Give CI/CD `deploy:write` only — never a god-mode root API key.' },
      { icon: '🙈', title: '404 vs 403 Privacy', desc: 'Returning 404 for unauthorized IDs prevents attackers from even probing if an ID exists.' },
      { icon: '🆔', title: 'ULID / UUIDv7 vs 1,2,3', desc: 'Random entropy stops trivial ID scraping while remaining database-index friendly.' }
    ],
    teachingTakeaway: 'Never rely on sequential ID obscurity or login checks alone. Enforce scopes AND object-level tenant/owner predicates inside every data query.'
  },

  'mtls-zero-trust': {
    title: 'The Two-Way Secret Handshake at the Vault Door 🤝',
    emoji: '🤝',
    tagline: 'Why "anything inside our VPC network is safe" is a fairytale, and how mTLS secures service-to-service APIs.',
    storyScenario: 'Normal HTTPS/TLS is a one-way ID check: your browser checks the bank’s certificate, while the bank has no cryptographic proof who the caller is at the transport layer. Inside Kubernetes, if one pod gets compromised, an attacker inside the cluster could call internal admin APIs! Mutual TLS (mTLS) makes BOTH client and server present signed X.509 certificates during the TLS handshake before a single HTTP byte flows.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ CASTLE-AND-MOAT NAIVE INTERNAL TRUST:
// Service B trusts plain HTTP inside cluster without caller identity:
http://payments-internal:8080/refund?amount=99999
// One compromised marketing pod can call internal payment endpoints!`,
      description: 'Implicitly trusting internal cluster traffic allows lateral movement if any single container, sidecar, or dependency is breached.'
    },
    theSolution: {
      codeSnippet: `// ✅ ZERO-TRUST mTLS + SPIFFE IDENTITY:
// Envoy / Istio / Node TLS enforces client certificate verification:
const server = https.createServer({
  cert: fs.readFileSync('/certs/service.crt'),
  key: fs.readFileSync('/certs/service.key'),
  ca: fs.readFileSync('/certs/mesh-ca.crt'),
  requestCert: true,
  rejectUnauthorized: true // Drop non-mTLS callers at handshake!
}, handler);`,
      description: 'Service meshes (Istio, Linkerd) automate short-lived X.509 cert rotation and enforce mTLS + SPIFFE workload identities across every internal API hop.'
    },
    visualSteps: [
      { label: 'ClientHello + ServerCert', sublabel: 'Client verifies server certificate', accent: 'cyan' },
      { label: 'Server Requests ClientCert', sublabel: 'Caller presents SPIFFE X.509 cert', accent: 'purple' },
      { label: 'Mutual CA Verification', sublabel: 'Unauthorized pods dropped at TLS layer', accent: 'amber' },
      { label: 'Zero-Trust Encrypted Pipe', sublabel: 'Identity-bound service authorization', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🕵️', title: 'Two-Way Spy Badges', desc: 'Both agents flash their encrypted badges before exchanging the briefcase.' },
      { icon: '🏦', title: 'Bank Armored Courier', desc: 'The vault verifies the courier’s badge AND the courier verifies it is actually the bank.' },
      { icon: '🕸️', title: 'Service Mesh Autopilot', desc: 'Sidecar proxies handle mTLS cert rotation every few hours so app code stays clean.' },
      { icon: '🧱', title: 'Zero Trust Motto', desc: '"Never trust, always verify" — even on localhost or private VPC subnets.' }
    ],
    teachingTakeaway: 'Use mTLS (ideally via a service mesh or SPIFFE/SPIRE) for high-security B2B partner APIs and zero-trust microservice communication.'
  },

  // ==================== CHAPTER 5: GATEWAYS, RATE LIMITING & RESILIENCY ====================
  'api-gateway-edge-cors': {
    title: 'The Nightclub Velvet Rope, The Preflight Clipboard & The Oversized Backpack 🚧',
    emoji: '🚧',
    tagline: 'Reverse Proxy vs API Gateway vs Service Mesh, why CORS OPTIONS fails in prod, and stopping 500MB payload bombs.',
    storyScenario: 'Three edge bouncers guard modern APIs: a Reverse Proxy (Nginx/Caddy) directs traffic, an API Gateway (Kong/Envoy/AWS API GW) checks IDs, enforces rate limits, and caps payload sizes (`413 Content Too Large`), while a Service Mesh (Istio/Linkerd) secures east-west service chatter inside the club. Meanwhile, browsers send a sneaky `OPTIONS` CORS preflight before allowing custom headers like `Authorization` or `Idempotency-Key` — forget to list them in `Access-Control-Allow-Headers` and your SPA dies mysteriously!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ CORS PREFLIGHT TRAP + UNBOUNDED PAYLOADS:
// 1. Browser sends OPTIONS preflight for Idempotency-Key header
//    Gateway returns 401 before CORS headers attach -> blocked by browser!
// 2. Attacker POSTs a 900MB JSON body -> Express/Node buffers it & OOMs!
app.use(cors({ origin: '*' })); // Still fails with credentials: true!`,
      description: 'Misconfigured CORS preflight rules break browsers on custom headers/credentials, while missing edge payload limits allow trivial memory-exhaustion attacks.'
    },
    theSolution: {
      codeSnippet: `// ✅ HARDENED API GATEWAY EDGE POLICY:
app.use(cors({
  origin: ['https://edxpro.in', 'https://app.edxpro.in'], // Explicit allowlist!
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Idempotency-Key'],
  credentials: true,
  maxAge: 86400 // Cache preflight 24h so mobile doesn't double-trip!
}));
app.use(express.json({ limit: '256kb' })); // Reject 413 Content Too Large at edge!`,
      description: 'Separate North-South API Gateways from East-West Service Meshes, allowlist exact CORS origins/headers with Max-Age caching, and enforce strict payload/timeout caps at the edge.'
    },
    visualSteps: [
      { label: 'Reverse Proxy (Edge TLS)', sublabel: 'Nginx / Caddy terminates TLS & routes', accent: 'cyan' },
      { label: 'API Gateway (North-South)', sublabel: 'Auth, CORS preflight, 256KB limit & RL', accent: 'purple' },
      { label: 'CORS Preflight Cache', sublabel: 'Access-Control-Max-Age: 86400', accent: 'amber' },
      { label: 'Service Mesh (East-West)', sublabel: 'Istio/Linkerd mTLS + retries inside K8s', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🚧', title: 'Airport Security vs Gate Agent', desc: 'API Gateway checks external visitors entering the building (North-South); Service Mesh checks staff moving between internal rooms (East-West).' },
      { icon: '📋', title: 'CORS Preflight Clipboard', desc: 'Browser asks OPTIONS: "Will you accept Idempotency-Key from app.edxpro.in?" Cache the YES for 24h with Max-Age!' },
      { icon: '🎒', title: '413 Baggage Sizer', desc: 'Reject a 50MB JSON suitcase at the door (`413`) instead of dragging it into your database worker.' },
      { icon: '🚫', title: 'Origin * + Credentials Trap', desc: 'Browsers strictly forbid `Access-Control-Allow-Origin: *` when sending cookies or credentials.' }
    ],
    teachingTakeaway: 'Use API Gateways for North-South edge auth, CORS, payload caps (`413`), and rate limits; use a Service Mesh for East-West mTLS and telemetry.'
  },

  'rate-limiting-token-bucket': {
    title: 'The Arcade Bouncer & The Token Bucket Jar 🎟️',
    emoji: '🎟️',
    tagline: 'Why Fixed Windows get gamed at 11:59:59, and how Token Bucket + 429 Retry-After keeps APIs alive.',
    storyScenario: 'Suppose you allow 100 requests/minute using a naive Fixed Window (12:00–12:01). A clever bot fires 100 requests at 12:00:59 AND 100 requests at 12:01:01 — slamming you with 200 requests in 2 seconds! Token Bucket gives each user a jar of max N tokens that refills smoothly at R tokens/sec: allowing healthy bursts while capping sustained abuse, and returning polite `429 Too Many Requests` with `Retry-After` and `RateLimit-*` headers.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ NO RATE LIMIT (OR NAIVE IN-MEMORY COUNTER):
const hits = {}; // Resets on restart, useless across 10 pods!
app.get('/search', (req, res) => {
  // 1 runaway while(true) script melts Elasticsearch for all customers!
});`,
      description: 'Without distributed rate limiting, a single buggy loop or scraper saturates database pools, spikes cloud bills, and causes collateral outages for paying users.'
    },
    theSolution: {
      codeSnippet: `// ✅ DISTRIBUTED REDIS TOKEN BUCKET + STANDARD HEADERS:
// Atomic Lua script in Redis checks & refills tokens in 1 round-trip!
res.setHeader('RateLimit-Limit', '100');
res.setHeader('RateLimit-Remaining', remaining);
res.setHeader('RateLimit-Reset', resetSeconds);

if (!allowed) {
  res.setHeader('Retry-After', String(retryAfterSec));
  return res.status(429).json({ title: 'Too Many Requests', retryAfterSec });
}`,
      description: 'Execute Token Bucket or Sliding Window Log atomically in Redis via Lua, expose standard IETF RateLimit headers, and always return `Retry-After` on 429.'
    },
    visualSteps: [
      { label: 'Request Hits API Gateway', sublabel: 'Keyed by userId, API key, or IP', accent: 'cyan' },
      { label: 'Redis Lua Refill & Take', sublabel: 'Atomic check: tokens >= 1?', accent: 'purple' },
      { label: 'Emit RateLimit Headers', sublabel: 'Remaining & Reset sent on every reply', accent: 'amber' },
      { label: 'Polite 429 Shedding', sublabel: 'Retry-After protects downstream DB', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🕹️', title: 'Arcade Token Cup', desc: 'Cup holds up to 10 tokens; you get 1 new token every second. You can burst 10 plays, then steady pace.' },
      { icon: '🎢', title: 'Theme Park Turnstile', desc: 'Lets a small family burst in together, then meters entry to match ride capacity.' },
      { icon: '🚦', title: 'Freeway On-Ramp Meter', desc: 'Green light ticks once every 2 seconds so the highway never gridlocks.' },
      { icon: '📋', title: 'Transparent Fuel Gauge', desc: 'RateLimit-Remaining tells good SDKs to slow down BEFORE hitting 429!' }
    ],
    teachingTakeaway: 'Use Redis-backed Token Bucket (or Sliding Window) at your API Gateway, always emit RateLimit headers, and return `429` + `Retry-After` so clients back off cleanly.'
  },

  'circuit-breaker-retries': {
    title: 'Stop Punching a Knocked-Out Database ⚡',
    emoji: '⚡',
    tagline: 'Why naive retries turn a 5-second hiccup into a full 3-hour cascading thundering-herd outage.',
    storyScenario: 'Imagine your payments database gets overloaded and slows down. 10,000 callers time out after 30s and ALL retry immediately at the exact same millisecond — hammering the crippled DB 3x harder so it NEVER recovers! A Circuit Breaker trips from CLOSED to OPEN when failures spike (failing fast in 1ms with fallback/503), then tests 1 probe request in HALF-OPEN. And retries ALWAYS use Exponential Backoff + Random Jitter!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ THE THUNDERING HERD RETRY STORM:
for (let i = 0; i < 5; i++) {
  try { return await callInventoryService(); } // No timeout! No jitter!
  catch { await sleep(1000); } // 10,000 servers ALL retry at t=1.000s!
}`,
      description: 'Fixed-interval retries synchronize thousands of callers into synchronized waves (thundering herd), starving thread pools and killing recovering services.'
    },
    theSolution: {
      codeSnippet: `// ✅ CIRCUIT BREAKER + EXPONENTIAL BACKOFF WITH FULL JITTER:
// Wait = random(0, min(cap, base * 2^attempt))
const delay = Math.random() * Math.min(10000, 100 * 2 ** attempt);

// Circuit Breaker States:
// CLOSED (normal) --[error rate > 50%]--> OPEN (fail fast in <1ms)
// OPEN --[cooldown 15s]--> HALF-OPEN (allow 1 canary probe) --[ok]--> CLOSED`,
      description: 'Pair strict per-hop timeouts with Circuit Breakers to fail fast when dependencies are down, and add Full Jitter to retries so traffic spreads smoothly.'
    },
    visualSteps: [
      { label: 'CLOSED (Healthy)', sublabel: 'Requests flow, error rate monitored', accent: 'emerald' },
      { label: 'OPEN (Tripped!)', sublabel: 'Fails fast in 1ms, protects dying DB', accent: 'rose' },
      { label: 'HALF-OPEN (Canary)', sublabel: 'Sends 1 test probe after cooldown', accent: 'amber' },
      { label: 'Jittered Recovery', sublabel: 'Random spread prevents thundering herd', accent: 'cyan' }
    ],
    realLifeExamples: [
      { icon: '🔌', title: 'Home Fuse Box Breaker', desc: 'Trips power instantly before an overloaded wire burns your house down.' },
      { icon: '🚗', title: 'Staggered Concert Exit', desc: 'If 20,000 cars leave at the exact same second, gridlock; jittered exits keep traffic moving.' },
      { icon: '🏥', title: 'ER Triage / Graceful Degrade', desc: 'Recommendations service down? Return cached popular items instead of crashing checkout!' },
      { icon: '🥊', title: 'Ref Stepping In', desc: 'Give the groggy service 15 seconds to catch its breath instead of throwing 10,000 punches.' }
    ],
    teachingTakeaway: 'Never retry without a timeout, an idempotency guarantee, exponential backoff, and random jitter — and wrap fragile downstream calls in a Circuit Breaker.'
  },

  'api-versioning-deprecation': {
    title: 'Renovating the Airplane Mid-Flight ✈️',
    emoji: '✈️',
    tagline: 'How to evolve API schemas without breaking 40,000 iOS apps that haven’t updated since 2023.',
    storyScenario: 'You rename `"fullName"` to `"displayName"` and ship to production. Five minutes later, customer support explodes because mobile apps already installed on phones cannot magically update overnight! Smart API teams embrace Additive Evolution (add new fields without deleting old ones), reserve major `/v1` -> `/v2` URI or header versions only for breaking overhauls, and announce retirements politely using RFC 8594 `Deprecation` and `Sunset` headers.',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ BREAKING FIELD RENAME IN-PLACE:
// Monday: { "id": 1, "price": 19.99 }
// Tuesday: { "id": 1, "amountCents": 1999 } // Deleted "price"!
// Result: Every mobile app & partner webhook crashes with NaN!`,
      description: 'Renaming fields, changing types (string to int), or making optional fields required breaks existing consumers instantaneously.'
    },
    theSolution: {
      codeSnippet: `// ✅ ADDITIVE EVOLUTION + RFC 8594 SUNSET HEADERS:
// 1. Expand-Contract: emit BOTH during migration window!
{ "id": 1, "price": 19.99, "amountCents": 1999 }

// 2. Polite deprecation headers on /v1 responses:
res.setHeader('Deprecation', 'true');
res.setHeader('Sunset', 'Wed, 01 Jul 2027 00:00:00 GMT');
res.setHeader('Link', '</v2/orders>; rel="successor-version"');`,
      description: 'Use Expand-and-Contract for smooth migrations, version only on true breaking semantics (`/v1` vs `API-Version`), and signal end-of-life with Sunset headers.'
    },
    visualSteps: [
      { label: 'Expand (Additive)', sublabel: 'Add new fields; keep old fields alive', accent: 'cyan' },
      { label: 'Emit Sunset Headers', sublabel: 'Deprecation + Sunset + Link headers', accent: 'amber' },
      { label: 'Monitor v1 Telemetry', sublabel: 'Track straggler clients by User-Agent', accent: 'purple' },
      { label: 'Contract Safely', sublabel: 'Retire v1 only when traffic hits ~0%', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🔌', title: 'Dual-Voltage Adapter', desc: 'Support both old and new plugs during transition before retiring the old outlet.' },
      { icon: '🛣️', title: 'New Bridge Alongside Old', desc: 'Build the new highway bridge while cars still drive across the old one.' },
      { icon: '📅', title: 'Store Closing Countdown', desc: 'Posting "Moving to Suite 200 on July 1st" (`Sunset` + `Link`) instead of locking doors overnight.' },
      { icon: '📦', title: 'Stripe Date-Pinned Versions', desc: 'Stripe pins API behavior per account date (`2025-02-24`) using response transformers.' }
    ],
    teachingTakeaway: 'Additive changes never require a new version. Save `/v2` for true breaking changes, use Expand-and-Contract, and always ship `Deprecation` + `Sunset` headers.'
  },

  'openapi-contract-testing': {
    title: 'The OpenAPI 3.2 Blueprint, AsyncAPI Events & Pact Handshake 📜',
    emoji: '📜',
    tagline: 'OpenAPI 3.2 streaming (`itemSchema`) + `QUERY` method, AsyncAPI for Kafka/WS, SDK generation & Pact contract tests!',
    storyScenario: 'The backend team promises `totalPrice` is a float; the frontend expects `"$19.99"`; the Kafka consumer expects `amount_cents`; and an AI stream emits JSONL chunks! Contract-First API Design unifies ALL of them: OpenAPI 3.2 documents REST + native `text/event-stream`/`application/jsonl` via `itemSchema`, adds the idempotent `QUERY` method, hierarchical `tags`, and `deviceAuthorization`. Meanwhile, AsyncAPI 3.0 contracts govern Kafka/RabbitMQ/WebSocket events, `openapi-typescript` generates typed SDKs, and Pact verifies consumer expectations in CI!',
    theProblemWithoutIt: {
      codeSnippet: `// ❌ CODE-FIRST DOC DRIFT + SILENT BREAKING CHANGES:
// Wiki docs from 2024 say: { "userId": "u_1" }
// Production API in 2026 returns: { "account_uuid": 9912 }
// Kafka event producer renamed "orderPaid" -> "order_settled" silently!
// Zero CI contract checks -> frontend & downstream consumers break on deploy!`,
      description: 'Hand-maintained docs always drift out of sync, REST specs ignore async Kafka/SSE streams, and without automated `oasdiff` + Pact gates, breaking changes reach production.'
    },
    theSolution: {
      codeSnippet: `# ✅ OPENAPI 3.2 (STREAMING itemSchema + QUERY + HIERARCHICAL TAGS):
openapi: 3.2.0
tags:
  - name: ai-stream
    summary: AI Streaming
    parent: intelligence
paths:
  /v1/orders/search:
    query: # Idempotent QUERY method with rich filter body!
      operationId: searchOrders
  /v1/ai/tokens:
    get:
      responses:
        '200':
          content:
            text/event-stream:
              itemSchema: { $ref: '#/components/schemas/TokenDelta' }
# + AsyncAPI 3.0 for Kafka/WS + oasdiff breaking + Pact consumer tests!`,
      description: 'Adopt OpenAPI 3.2 for REST & streaming contracts and AsyncAPI for event brokers; auto-generate SDKs and gate CI merges with Spectral, `oasdiff`, and Pact.'
    },
    visualSteps: [
      { label: 'OpenAPI 3.2 + AsyncAPI', sublabel: 'REST, QUERY, itemSchema streams & Kafka', accent: 'cyan' },
      { label: 'Spectral + oasdiff CI', sublabel: 'Lint rules & block breaking PR diffs', accent: 'rose' },
      { label: 'Generate Typed SDKs', sublabel: 'TS / Go / Python clients auto-built', accent: 'purple' },
      { label: 'Pact Consumer Contracts', sublabel: 'Verify real consumer expectations in CI', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🏗️', title: 'OpenAPI 3.2 Blueprint', desc: 'Native `itemSchema` even blueprints streaming SSE/JSONL chunks cleanly.' },
      { icon: '🔍', title: 'The HTTP QUERY Method', desc: 'Send a complex 50-line JSON filter body idempotently without abusing POST or overflowing URL length!' },
      { icon: '📨', title: 'AsyncAPI 3.0 for Events', desc: 'Like OpenAPI, but specifically for Kafka topics, RabbitMQ queues, and WebSocket channels.' },
      { icon: '🤝', title: 'Pact Consumer Tests', desc: 'Frontend/consumer records exact fields it relies on; provider CI verifies it never breaks them.' }
    ],
    teachingTakeaway: 'Use OpenAPI 3.2 (with `itemSchema`, `QUERY`, hierarchical tags) + AsyncAPI 3.0 as your Single Source of Truth, generate typed SDKs, and gate CI with `oasdiff` and Pact.'
  }
};

export function getStoryForTopic(topicId: string, title: string, analogy: string): VisualStory {
  if (visualStories[topicId]) {
    return visualStories[topicId];
  }

  return {
    title: `${title} 🚀`,
    emoji: '🌐',
    tagline: `Mastering the protocol mechanics and production patterns of ${title}.`,
    storyScenario: analogy || `Imagine operating a high-throughput API gateway serving millions of requests per minute. ${title} is the architectural contract that prevents chaos across clients and microservices.`,
    theProblemWithoutIt: {
      codeSnippet: `// ❌ ANTI-PATTERN WITHOUT ${title.toUpperCase()}:
app.post('/doEverything', (req, res) => {
  res.status(200).json({ ok: false, msg: 'Oops' });
});`,
      description: `Without ${title}, APIs suffer from brittle integrations, duplicate side effects, security leaks, and cascading outages.`
    },
    theSolution: {
      codeSnippet: `// ✅ PRODUCTION CONTRACT WITH ${title.toUpperCase()}:
// Explicit HTTP semantics, strict validation & resilient boundaries`,
      description: `Applying ${title} gives consumers predictable contracts, rock-solid security, and graceful resiliency under load.`
    },
    visualSteps: [
      { label: 'Contract Ingress', sublabel: 'Validated at API Gateway boundary', accent: 'cyan' },
      { label: 'Protocol Execution', sublabel: 'Idempotent & strongly typed', accent: 'purple' },
      { label: 'Security & Guardrails', sublabel: 'AuthZ, scopes & rate limits enforced', accent: 'amber' },
      { label: 'Clean Response', sublabel: 'Standard status, headers & schema', accent: 'emerald' }
    ],
    realLifeExamples: [
      { icon: '🛂', title: 'Border Control', desc: 'Verifies identity and permissions before admitting traffic.' },
      { icon: '🚦', title: 'Traffic Signals', desc: 'Coordinates high-volume intersections without collisions.' },
      { icon: '🧾', title: 'Standardized Invoice', desc: 'Every partner reads the exact same fields predictably.' },
      { icon: '🔌', title: 'Circuit Breaker', desc: 'Protects fragile downstream appliances from surges.' }
    ],
    teachingTakeaway: `Master ${title} to build APIs that developers love consuming and attackers hate targeting.`
  };
}
