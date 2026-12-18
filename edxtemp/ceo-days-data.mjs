// Complete 60-Day Real-World Skills, Money, Habits & Manners Curriculum for Book 3:
// "60 Days of Little CEO Training (So They Don't Move Back In at 32)"

export const CEO_PILLARS = {
  'Money Smarts': { color: '#2D7A6E', tag: '3-JAR CEO', tip: 'Spend, Save, and Share intentionally!' },
  'Smart Shopper': { color: '#D99B26', tag: 'NEED VS WANT', tip: 'Pause before impulse-buying!' },
  'Mini Founder': { color: '#E07A5F', tag: 'PROFIT MATH', tip: 'Learn cost, price, and real profit!' },
  'Life Habits': { color: '#3B82F6', tag: 'INDEPENDENCE', tip: 'Handle daily routines without nagging!' },
  'Classy Manners': { color: '#8E5572', tag: 'RESPECT', tip: 'Polite words open every door!' },
  'Wise Decisions': { color: '#475569', tag: 'FUTURE SELF', tip: 'Think ahead before choosing now!' },
};

const JAR_CASES = [
  { earnedFrom: 'Helping sweep the porch & driveway', totalDollars: 10, saveGoal: 'LEGO Rocket' },
  { earnedFrom: 'Birthday card from Grandma', totalDollars: 12, saveGoal: 'Art Marker Set' },
  { earnedFrom: 'Selling painted rocks to neighbors', totalDollars: 8, saveGoal: 'Soccer Ball' },
  { earnedFrom: 'Folding two baskets of towels', totalDollars: 6, saveGoal: 'Chapter Book' },
  { earnedFrom: 'Washing the family car tires', totalDollars: 15, saveGoal: 'Skateboard Helmet' },
  { earnedFrom: 'Returning empty bottles & cans', totalDollars: 10, saveGoal: 'Science Kit' },
];

const WANTS_CASES = [
  {
    items: [
      { label: 'Warm winter coat for snowy days', kind: 'need' },
      { label: 'Glow-in-the-dark slime bucket', kind: 'want' },
      { label: 'Healthy apples & carrots for lunch', kind: 'need' },
      { label: 'Shiny video game dragon skin', kind: 'want' },
    ],
    trapNote: 'Wait 48 hours before buying any WANT—half the time you forget you wanted it!',
  },
  {
    items: [
      { label: 'Sneakers that fit your growing feet', kind: 'need' },
      { label: 'Giant 5-pound gummy bear', kind: 'want' },
      { label: 'Toothbrush and mint toothpaste', kind: 'need' },
      { label: 'Surprise mystery plastic egg toy', kind: 'want' },
    ],
    trapNote: 'Ask: "Will I still love this toy next Tuesday, or will it sit under my bed?"',
  },
  {
    items: [
      { label: 'Clean water bottle for school', kind: 'need' },
      { label: 'Light-up musical spinning wand', kind: 'want' },
      { label: 'Bandages for scraped knees', kind: 'need' },
      { label: 'Extra pack of glitter stickers', kind: 'want' },
    ],
    trapNote: 'Needs keep us safe and healthy; Wants are awesome treats we save for!',
  },
  {
    items: [
      { label: 'Backpack with working zipper', kind: 'need' },
      { label: 'Electric bubble-blaster gun', kind: 'want' },
      { label: 'Warm dinner soup & bread', kind: 'need' },
      { label: 'Collector holographic trading card', kind: 'want' },
    ],
    trapNote: 'Smart CEOs check their Save Jar BEFORE buying any shiny impulse item!',
  },
  {
    items: [
      { label: 'Bike helmet for safe riding', kind: 'need' },
      { label: 'Neon purple sunglasses for indoors', kind: 'want' },
      { label: 'Notebook & pencils for class', kind: 'need' },
      { label: 'Cotton candy cloud machine', kind: 'want' },
    ],
    trapNote: 'Never spend your whole Save Jar on a 5-minute toy!',
  },
  {
    items: [
      { label: 'Rain boots for muddy puddles', kind: 'need' },
      { label: 'Mini vending-machine bouncy ball', kind: 'want' },
      { label: 'Warm bed blanket', kind: 'need' },
      { label: 'Golden slime unicorn keychain', kind: 'want' },
    ],
    trapNote: 'Saying "Not today!" to a small Want gets you closer to a BIG goal!',
  },
];

const BIZ_CASES = [
  { bizName: 'Sunny Corner Lemonade Stand', itemWord: 'Cups', costPer: 1, pricePer: 3, qtySold: 5, bonusQ: 'What polite greeting makes customers smile & tip?' },
  { bizName: 'Happy Paws Dog-Walk Helper', itemWord: 'Walks', costPer: 1, pricePer: 4, qtySold: 4, bonusQ: 'Why must you always ask a dog owner before giving treats?' },
  { bizName: 'Bookmark & Comic Booth', itemWord: 'Bookmarks', costPer: 1, pricePer: 2, qtySold: 8, bonusQ: 'If 1 bookmark rips, how do you make the buyer happy?' },
  { bizName: 'Backyard Bubble-Car Wash', itemWord: 'Bikes/Cars', costPer: 2, pricePer: 5, qtySold: 4, bonusQ: 'How should you divide profits if a friend helped wash?' },
  { bizName: 'Cookie & Cocoa Winter Cart', itemWord: 'Mugs', costPer: 1, pricePer: 3, qtySold: 7, bonusQ: 'Why do smart founders save half their profit for more supplies?' },
  { bizName: 'Leaf-Raking Crew Co.', itemWord: 'Lawns', costPer: 2, pricePer: 6, qtySold: 5, bonusQ: 'What does "under-promise and over-deliver" mean?' },
];

const HABIT_CASES = [
  {
    taskTitle: 'Morning School Launch (Zero Nagging!)',
    scrambledSteps: ['Put lunchbox & folder inside backpack', 'Eat breakfast & clear plate to sink', 'Brush teeth & put on shoes by door', 'Get dressed in clothes picked last night'],
    correctOrder: [4, 2, 3, 1],
  },
  {
    taskTitle: '5-Minute Bedroom Rescue',
    scrambledSteps: ['Pull blanket neatly up on bed', 'Line up shoes neatly in closet', 'Toss dirty clothes into hamper', 'Put toys/LEGOs back in bins'],
    correctOrder: [2, 4, 1, 3],
  },
  {
    taskTitle: 'Making Your Own Peanut-Butter Toast',
    scrambledSteps: ['Wash sticky knife & wipe crumbs', 'Toast bread safely until lightly crisp', 'Spread butter/jam evenly on plate', 'Put bread back and close twist-tie'],
    correctOrder: [4, 1, 2, 3],
  },
  {
    taskTitle: 'After-School Backpack Reset',
    scrambledSteps: ['Put dirty lunchbox straight in kitchen', 'Hang jacket on hook (not floor!)', 'Lay homework paper out on desk', 'Zip empty bag and park by door'],
    correctOrder: [2, 1, 3, 4],
  },
  {
    taskTitle: 'Sorting Laundry Like a Pro',
    scrambledSteps: ['Fold dry shirts neatly in stacks', 'Check pockets for rocks & crayons!', 'Separate dark shirts from white towels', 'Put folded clothes inside drawers'],
    correctOrder: [3, 1, 2, 4],
  },
  {
    taskTitle: 'Setting the Family Dinner Table',
    scrambledSteps: ['Pour water cups carefully halfway', 'Wipe table clean before setting', 'Place napkins, forks, and plates', 'Carry dirty plate back after eating'],
    correctOrder: [3, 1, 2, 4],
  },
];

const MANNERS_CASES = [
  {
    situation: 'A waiter brings your food at a restaurant while you are chatting.',
    options: ['Keep staring at the wall and ignore them', 'Look up, smile, and say "Thank you very much!"', 'Say "Finally! I was starving!"'],
    bestIdx: 1,
  },
  {
    situation: 'Your parent is on an important phone call and you really want a snack.',
    options: ['Scream "MOM! SNACK NOW!" right into the phone', 'Stand quietly, gently rest a hand on their arm, and wait for a nod', 'Pull on their shirt sleeve 15 times'],
    bestIdx: 1,
  },
  {
    situation: 'Aunt Clara gives you fuzzy purple socks instead of the toy you hoped for.',
    options: ['Say "Ugh, I hate socks!" and drop them', 'Smile kindly and say "Thank you for thinking of me, Aunt Clara!"', 'Throw them behind the couch'],
    bestIdx: 1,
  },
  {
    situation: 'You accidentally borrow a friend’s marker and lose the cap.',
    options: ['Sneak it back into their desk broken', 'Tell the truth, say sorry, and offer to share one of yours', 'Blame the dog'],
    bestIdx: 1,
  },
  {
    situation: 'You are walking through a store door and someone carrying groceries is behind you.',
    options: ['Let the heavy door slam in their face', 'Hold the door open for 3 extra seconds with a smile', 'Sprint away quickly'],
    bestIdx: 1,
  },
  {
    situation: 'You sneeze loudly near the snack table.',
    options: ['Sneeze straight onto the grapes', 'Catch it inside your elbow ("vampire sneeze") and wash hands!', 'Wipe your nose on the tablecloth'],
    bestIdx: 1,
  },
];

const GROCERY_CASES = [
  {
    budget: 15,
    goalRule: 'Pick 1 Fruit, 1 Breakfast item, & 1 Milk/Bread—stay under $15!',
    shelfItems: [
      { name: 'Bananas', price: 2, tag: 'Fruit' },
      { name: 'Oat Cereal', price: 4, tag: 'Breakfast' },
      { name: 'Whole Milk', price: 3, tag: 'Dairy' },
      { name: 'Mega Candy Bag', price: 6, tag: 'Treat' },
      { name: 'Wheat Bread', price: 3, tag: 'Bakery' },
      { name: 'Toy Surprise', price: 8, tag: 'Impulse' },
    ],
  },
  {
    budget: 20,
    goalRule: 'Pack 3 healthy picnic items + 1 fun treat under $20!',
    shelfItems: [
      { name: 'Apples Bag', price: 4, tag: 'Fruit' },
      { name: 'Turkey Wrap', price: 6, tag: 'Protein' },
      { name: 'Carrot Sticks', price: 3, tag: 'Veggie' },
      { name: 'Pretzels', price: 3, tag: 'Snack' },
      { name: 'Fancy Soda Pack', price: 7, tag: 'Drink' },
      { name: 'Sparkle Slime', price: 9, tag: 'Toy' },
    ],
  },
  {
    budget: 12,
    goalRule: 'Buy pancake breakfast supplies for under $12!',
    shelfItems: [
      { name: 'Pancake Mix', price: 4, tag: 'Base' },
      { name: 'Eggs Carton', price: 3, tag: 'Protein' },
      { name: 'Blueberries', price: 3, tag: 'Fruit' },
      { name: 'Real Maple', price: 6, tag: 'Topping' },
      { name: 'Candy Sprinkles', price: 5, tag: 'Sugar' },
      { name: 'Milk', price: 2, tag: 'Dairy' },
    ],
  },
  {
    budget: 18,
    goalRule: 'Pick 4 school lunch items with at least $2 left to SAVE!',
    shelfItems: [
      { name: 'Grapes', price: 4, tag: 'Fruit' },
      { name: 'Cheese Cubes', price: 4, tag: 'Dairy' },
      { name: 'Crackers', price: 3, tag: 'Crunch' },
      { name: 'Yogurt Cups', price: 3, tag: 'Dairy' },
      { name: 'Energy Drink', price: 5, tag: 'No-Go' },
      { name: 'Plastic Figurine', price: 7, tag: 'Toy' },
    ],
  },
  {
    budget: 16,
    goalRule: 'Plan taco night with 4 real ingredients under $16!',
    shelfItems: [
      { name: 'Taco Shells', price: 3, tag: 'Grain' },
      { name: 'Black Beans', price: 2, tag: 'Protein' },
      { name: 'Shredded Cheese', price: 4, tag: 'Dairy' },
      { name: 'Salsa Jar', price: 3, tag: 'Veggie' },
      { name: 'Avocados', price: 4, tag: 'Fruit' },
      { name: 'Mystery Box', price: 9, tag: 'Toy' },
    ],
  },
  {
    budget: 20,
    goalRule: 'Build a Pet-Care kit (Food + Bowl + Toy) with max change!',
    shelfItems: [
      { name: 'Healthy Kibble', price: 7, tag: 'Food' },
      { name: 'Metal Bowl', price: 5, tag: 'Gear' },
      { name: 'Tennis Ball', price: 2, tag: 'Toy' },
      { name: 'Gold Collar', price: 11, tag: 'Luxury' },
      { name: 'Pet Brush', price: 4, tag: 'Care' },
      { name: 'Tuxedo Outfit', price: 12, tag: 'Fancy' },
    ],
  },
];

const AD_CASES = [
  { productName: 'MOON-JUMP SNEAKERS!', adClaims: 'Guaranteed to jump over your school bus! FREE* today only!', tricks: ['Fake Urgency Timer', 'Impossible Magic Claim', 'Sneaky Fine Print'] },
  { productName: 'GENIUS PILLOW 9000!', adClaims: 'Sleep on it once and pass every math test! 99% OFF* (*after $40 fee)!', tricks: ['Too-Good-To-Be-True Claim', 'Hidden Fee Fine Print', 'Fake Countdown'] },
  { productName: 'SUPER-DRAGON SLIME!', adClaims: 'Your friends will think you are uncool unless you buy NOW!', tricks: ['Peer-Pressure Trick', 'Urgency Panic', 'Tiny Disclaimer'] },
  { productName: 'INSTANT ROOM-CLEANER RAY!', adClaims: 'Zaps messy socks into neat drawers in 1 second! FREE*!', tricks: ['Magic Shortcut Lie', 'Hidden Cost Fine Print', 'Flash Sale Trap'] },
  { productName: 'DIAMOND GAME COINS!', adClaims: 'Buy 10,000 coins in 5 seconds or lose your level forever!!', tricks: ['Scare/Panic Timer', 'Digital Impulse Bait', 'Real-Money Masking'] },
  { productName: 'INVISIBILITY HOODIE!', adClaims: 'Makes you 100% invisible to chore lists! (*does not actually turn invisible)', tricks: ['Fine-Print Contradiction', 'Wild Exaggeration', 'Fake Scarcity'] },
];

const SAFETY_CASES = [
  {
    scenario: 'You get separated from your grown-up near the cereal aisle at a big store.',
    questionLabel: 'WRITE / MEMORIZE YOUR GROWN-UP’S 10-DIGIT PHONE NUMBER:',
    steps: ['STOP walking immediately—do NOT run into the parking lot', 'Find a store worker with a nametag OR a parent with kids', 'Ask them to call your grown-up’s phone number above'],
  },
  {
    scenario: 'A neighbor or helper needs to know where your family lives in an emergency.',
    questionLabel: 'PRACTICE YOUR HOME STREET & HOUSE NUMBER (ASK GROWN-UP):',
    steps: ['Know your house/apartment number & street name', 'Know your grown-up’s REAL first & last name (not just Mom/Dad!)', 'Never share home address with strangers online'],
  },
  {
    scenario: 'You see smoke or a small fire near the toaster or stove.',
    questionLabel: 'WRITE EMERGENCY NUMBER (9-1-1 IN US) + BACKUP NUMBER:',
    steps: ['NEVER hide under a bed or in a closet during smoke', 'Get outside fast to your family’s safe meeting tree', 'Tell a grown-up or call 911 from outside'],
  },
  {
    scenario: 'You are riding your bike or scooter down the sidewalk.',
    questionLabel: 'MEMORIZE YOUR BACKUP FAMILY CONTACT PHONE NUMBER:',
    steps: ['Buckle helmet flat on forehead (2-finger gap above eyebrows)', 'Stop at every driveway & look left-right-left', 'Wear bright colors so cars see you clearly'],
  },
  {
    scenario: 'Someone online or in a game asks for your real name, school, or photo.',
    questionLabel: 'WRITE YOUR SECRET FAMILY CODE-WORD (FOR SAFE PICKUPS):',
    steps: ['Keep real name, school, & address 100% private', 'If someone at school says Mom sent them, ask for the Code-Word!', 'Tell a trusted grown-up right away if a message feels weird'],
  },
  {
    scenario: 'A friend falls down hard at the park and hurts their arm.',
    questionLabel: 'MEMORIZE YOUR GROWN-UP’S PHONE NUMBER ONE MORE TIME:',
    steps: ['Stay calm and tell your friend "Help is coming!"', 'Do NOT try to pull or move an injured arm/leg', 'Sprint straight to the nearest trusted adult'],
  },
];

const TIME_CASES = [
  { blockTitle: 'After-School Power Hour', totalMins: 60, activities: [{ label: 'Snack & Water Reset', mins: 10 }, { label: 'Homework / Reading', mins: 20 }, { label: 'Backpack & Room Tidy', mins: 10 }, { label: 'Free Play / Outside', mins: 20 }] },
  { blockTitle: 'Saturday Morning Boss', totalMins: 120, activities: [{ label: 'Make Bed & Brush Teeth', mins: 15 }, { label: 'Outdoor Bike / Park', mins: 45 }, { label: 'Creative Build / Draw', mins: 30 }, { label: 'Screen / Show Time', mins: 30 }] },
  { blockTitle: 'Peaceful Bedtime Countdown', totalMins: 45, activities: [{ label: 'PJs & Brush Teeth', mins: 10 }, { label: 'Pack Clothes for Morning', mins: 5 }, { label: 'Storybook Reading', mins: 20 }, { label: 'Lights Out & Calm Breath', mins: 10 }] },
  { blockTitle: 'Rainy-Day Adventure Block', totalMins: 90, activities: [{ label: 'Help Prep Lunch/Snack', mins: 20 }, { label: 'Board Game / Puzzle', mins: 30 }, { label: '5-Min Toy Rescue', mins: 10 }, { label: 'Movie / Audiobook', mins: 30 }] },
  { blockTitle: 'Morning Launch Before Bus', totalMins: 40, activities: [{ label: 'Get Dressed Fast', mins: 10 }, { label: 'Healthy Breakfast', mins: 15 }, { label: 'Teeth, Hair & Shoes', mins: 10 }, { label: 'Check Bag & Hug!', mins: 5 }] },
  { blockTitle: 'Weekend Helper Sprint', totalMins: 60, activities: [{ label: 'Sort & Fold Socks', mins: 15 }, { label: 'Water Plants / Feed Pet', mins: 10 }, { label: 'Draw Thank-You Card', mins: 15 }, { label: 'Earned Backyard Play', mins: 20 }] },
];

const DECISION_CASES = [
  {
    dilemma: 'You have $5 right now. A cheap plastic slime costs $5, OR a cool $15 LEGO set is waiting if you save 2 more weeks.',
    choiceA: { label: 'Buy the $5 slime today.', later: 'Slime dries out on the carpet in 2 days; $0 left.' },
    choiceB: { label: 'Drop the $5 into your Save Jar.', later: 'In 2 weeks you own the awesome $15 LEGO set!' },
    wiseChoice: 'Option B (Delayed gratification builds real savings!)',
  },
  {
    dilemma: 'You accidentally knocked over Mom’s plant pot while nobody was watching.',
    choiceA: { label: 'Hide the dirt under the rug and blame the cat.', later: 'Double trouble when Mom finds it—broken trust.' },
    choiceB: { label: 'Tell the truth right away and grab the broom.', later: 'Mom respects your honesty and helps clean up!' },
    wiseChoice: 'Option B (Integrity = owning mistakes fast)',
  },
  {
    dilemma: 'It is 8:45 PM. You want to watch ONE more cartoon even though soccer practice is at 8 AM.',
    choiceA: { label: 'Beg for 30 more minutes of screens.', later: 'Grumpy, sleepy legs at morning soccer.' },
    choiceB: { label: 'Turn off screen now & go to sleep.', later: 'Wake up energized and score goals!' },
    wiseChoice: 'Option B (Protecting tomorrow’s energy)',
  },
  {
    dilemma: 'Your friend forgot their snack at lunch and looks super hungry.',
    choiceA: { label: 'Eat all your crackers fast before they ask.', later: 'Your tummy is full, but your friend stays sad.' },
    choiceB: { label: 'Share half your crackers with a smile.', later: 'Both kids feel happy and friendship grows!' },
    wiseChoice: 'Option B (Generosity & community care)',
  },
  {
    dilemma: 'You see a messy pile of shoes in the hallway right before Grandma visits.',
    choiceA: { label: 'Step over them—not my problem!', later: 'Everyone trips over shoes at the door.' },
    choiceB: { label: 'Take 30 seconds to line them up neatly.', later: 'Family feels proud & Grandma says "Whoa, helpful!"' },
    wiseChoice: 'Option B (CEO ownership mindset)',
  },
  {
    dilemma: 'A tricky puzzle or math page takes longer than 3 minutes.',
    choiceA: { label: 'Crumple the paper and quit.', later: 'Nothing learned and you feel frustrated.' },
    choiceB: { label: 'Take 1 deep breath and solve 1 small piece.', later: 'Brain grows stronger and you feel proud!' },
    wiseChoice: 'Option B (Grit & smart persistence)',
  },
];

const CEO_DRAW_PROMPTS = [
  'Design your own 3-Jar Bank (Save, Spend, Share) with awesome stickers on each jar!',
  'Draw a goofy cartoon of a "Want Monster" trying to trick you in the toy aisle.',
  'Design the storefront sign & menu for your dream kid-run weekend business!',
  'Draw a superhero comic of yourself packing your backpack all by yourself!',
  'Sketch yourself politely thanking a friendly cashier, baker, or mail carrier.',
  'Draw a healthy $15 grocery cart packed with your favorite colorful foods!',
  'Invent a funny "Ad-Buster Helmet" that zaps sneaky fine-print tricks!',
  'Draw a map of your street with your house & a safe neighbor’s house starred.',
  'Sketch a pizza pie clock showing your ideal fun + chores Saturday afternoon!',
  'Draw "Future You" high-fiving "Today You" for saving money instead of wasting it!',
  'Design a brand-new $100 bill featuring YOUR face and a funny animal!',
  'Draw the difference between a real NEED (raincoat) and a silly WANT (disco shoes)!',
  'Invent a robot dog-walking service logo and price tag!',
  'Draw your bedroom BEFORE and AFTER a 5-minute CEO tidy-up!',
  'Sketch a comic of a kid holding a door open for someone carrying 10 giant pies.',
  'Design a restaurant menu where every healthy food costs $1 and candy costs $99!',
  'Draw a magnifying glass spotting tiny invisible fine print on a cereal box!',
  'Draw a "Safety Backpack" filled with 4 smart emergency items.',
  'Sketch a rocket timer counting down a super-fast morning launch!',
  'Draw a treasure chest inside a piggy bank growing into a giant money tree!',
  'Invent a kid product people would actually pay $5 for (draw the box!).',
  'Draw a messy table turning sparkling clean in 3 comic panels!',
  'Sketch two kids trading toys fairly with big smiles.',
  'Draw a "48-Hour Pause Button" sitting between you and a shiny toy shelf.',
  'Design your own business card with your name, job title, and cool doodle!',
  'Draw a smart shopper comparing a $12 brand-name box vs. a $3 tasty box.',
  'Sketch a funny commercial for "Broccoli-Flavored Bubblegum"—spot the fake hype!',
  'Draw a brave helper wearing a fluorescent safety vest directing bike traffic.',
  'Design a visual morning routine poster you can tape to your bedroom door!',
  'Draw a bridge labeled "PATIENCE" leading to your biggest savings goal!',
  'Sketch a piggy bank wearing sunglasses relaxing at the beach because you saved!',
  'Draw a backpack with X-ray vision showing everything packed neatly inside!',
  'Invent a lemonade flavor nobody has ever tried (watermelon-mint?!) and draw the cup!',
  'Draw yourself cheerfully helping set forks and napkins at dinner.',
  'Sketch a grocery receipt where you saved $4 change for your Save Jar!',
  'Draw a giant "NO THANKS!" shield blocking a pop-up game ad.',
  'Draw your family’s safe outdoor meeting spot near a favorite tree.',
  'Sketch a stopwatch racing you to put away 10 toys in 60 seconds!',
  'Draw a balance scale weighing "1 Tiny Candy Now" vs. "1 Giant Bike Later"!',
  'Design a "Thank-You Note" card for someone who helped you this week.',
  'Draw a lemonade stand with a "10% Donated to Animal Shelter" sign!',
  'Sketch yourself calmly folding a mountain of mismatched socks!',
  'Draw a sneaky fine-print magnifying glass revealing hidden shipping fees!',
  'Design a Kid Chef apron and draw one snack you can make safely yourself!',
  'Draw a polite restaurant dinner where nobody yells or throws peas!',
  'Sketch a $20 bill splitting into 4 quarters—where does each quarter go?',
  'Draw a "Truth Hero" admitting an accidental spill instead of blaming the dog!',
  'Design a pet-care checklist poster with water bowl, leash, and brush icons!',
  'Draw a calendar counting 4 weeks of allowance turning into your big goal!',
  'Sketch a cozy family meeting around the kitchen table planning weekend fun!',
  'Draw yourself teaching a younger kid how Save-Spend-Share jars work!',
  'Invent an eco-friendly chore service (like watering neighbor plants while they travel)!',
  'Draw a "Zero-Nagging Morning Trophy" sitting on your dresser!',
  'Sketch a superhero catching a runaway shopping cart with polite manners!',
  'Draw an invisible shield protecting your password & home address online!',
  'Design a "Half-Hour Hustle" timer gadget for quick homework!',
  'Draw two paths: "Messy Impulse Lane" vs. "Smart CEO Highway"!',
  'Sketch a real-world certificate for the best manners you showed this month!',
  'Draw a giant piggy bank launching into orbit because you hit Day 59!',
  'Draw YOUR portrait as a Certified Little CEO (so you never move back in at 32)!',
];

const CEO_WORDS = [
  'SAVE', 'EARN', 'GOAL', 'PLAN', 'WISE', 'WORK', 'KIND', 'SAFE', 'TIME', 'FAIR',
  'COIN', 'BANK', 'NEAT', 'HELP', 'TASK', 'COST', 'SELL', 'CARE', 'GROW', 'TRUE',
  'SMART', 'VALUE', 'SHARE', 'SPEND', 'PRICE', 'CLEAN', 'POLITE', 'TRUST', 'HABIT', 'ALERT',
  'BUDGET', 'PROFIT', 'THRIFT', 'HONEST', 'LEADER', 'FINISH', 'THANKS', 'SAFETY', 'FUTURE', 'WORTHY',
  'CHOICE', 'CHANGE', 'EFFORT', 'RESPECT', 'CREATE', 'INVEST', 'MINDED', 'STEADY', 'GIVING', 'EARNER',
  'FOUNDER', 'SAVINGS', 'HELPFUL', 'MANNERS', 'PATIENCE', 'SOLVER', 'CAPABLE', 'BRAVERY', 'SUCCESS', 'LEGEND',
];
// Keep every code <= 6 letters for clean 1-row display!
const CLEAN_CEO_WORDS = CEO_WORDS.map((w) => (w.length > 6 ? w.slice(0, 6) : w));
const FINAL_CEO_WORDS = [
  'SAVE', 'EARN', 'GOAL', 'PLAN', 'WISE', 'WORK', 'KIND', 'SAFE', 'TIME', 'FAIR',
  'COIN', 'BANK', 'NEAT', 'HELP', 'TASK', 'COST', 'SELL', 'CARE', 'GROW', 'TRUE',
  'SMART', 'VALUE', 'SHARE', 'SPEND', 'PRICE', 'CLEAN', 'POLITE', 'TRUST', 'HABIT', 'ALERT',
  'BUDGET', 'PROFIT', 'THRIFT', 'HONEST', 'LEADER', 'FINISH', 'THANKS', 'SAFETY', 'FUTURE', 'WORTHY',
  'CHOICE', 'CHANGE', 'EFFORT', 'RESPECT', 'CREATE', 'INVEST', 'STEADY', 'GIVING', 'EARNER', 'READY',
  'BOSS', 'SAVING', 'HELPER', 'CLASSY', 'GRITTY', 'SOLVER', 'ABLE', 'BRAVE', 'WINNER', 'LEGEND',
];

const CEO_TITLES = [
  'The 3-Jar Allowance Launch', 'Winter Coat vs. Slime Trap', 'Sunny Lemonade Profit Lab', 'Zero-Nagging Morning Launch',
  'The Polite Restaurant Rescue', '$15 Smart Breakfast Cart', 'Busting Moon-Jump Sneakers', 'Lost-In-Store Safety Drill',
  'The 60-Minute Power Hour', 'The $5 Slime vs. $15 LEGO Choice', 'Grandma Cash Jar Split', 'Sneakers vs. Giant Gummy Bear',
  'Happy Paws Dog-Walk Ledger', '5-Minute Bedroom Rescue', 'The Important Phone-Call Wait', '$20 Picnic Budget Dash',
  'Genius Pillow Scam Buster', 'Home Address & Privacy Drill', 'Saturday 2-Hour Boss Clock', 'The Broken Plant Truth Test',
  'Painted-Rock Payday Split', 'Water Bottle vs. Bubble Blaster', 'Bookmark Booth Profit Math', 'Make-Your-Own Toast Blueprint',
  'Aunt Clara’s Fuzzy Socks Test', '$12 Pancake Supply Challenge', 'Peer-Pressure Slime Ad Trap', 'Smoke-Escape Meeting Spot',
  'Bedtime 45-Min Countdown', 'Late Cartoon vs. Soccer Energy', 'Towel-Folding Jar Challenge', 'Working Zipper vs. Glitter Bomb',
  'Backyard Bike-Wash Crew', 'After-School Bag Reset', 'The Missing Marker Cap Honesty', '$18 School Lunch Challenge',
  '1-Second Room-Ray Scam Check', 'Bike Helmet & Driveway Check', 'Rainy-Day 90-Min Plan', 'Sharing Crackers Dilemma',
  'Car-Tire Wash Payday', 'Bike Helmet vs. Disco Glasses', 'Winter Cookie-Cart Profit', 'Laundry Pocket-Check Pro',
  'Hold-the-Door Store Kindness', '$16 Taco Night Smart Cart', 'Panic-Timer Game Coin Trap', 'Secret Family Code-Word Drill',
  '40-Minute Morning Bus Dash', 'The Hallway Shoe-Lineup Hero', 'Bottle-Return 3-Jar Split', 'Rain Boots vs. Bouncy Ball',
  'Leaf-Raking Crew Profit', 'Dinner-Table Setup Captain', 'The Vampire-Sneeze Etiquette', '$20 Pet-Care Kit Change',
  'Invisibility Hoodie Fine Print', 'Playground Injury Helper Plan', 'Weekend 60-Min Helper Sprint', 'CERTIFIED LITTLE CEO GRADUATION',
];

const PILLAR_ROT = [
  'Money Smarts', 'Smart Shopper', 'Mini Founder', 'Life Habits', 'Classy Manners',
  'Smart Shopper', 'Wise Decisions', 'Life Habits', 'Wise Decisions', 'Wise Decisions',
];

const ENGINE_ROT = [
  'spendSaveShare', 'wantsVsNeeds', 'lemonadeMath', 'habitStack', 'mannersCase',
  'groceryBudget', 'adDetective', 'emergencyMap', 'timeBudget', 'decisionMatrix',
];

function encodeA1Z26(w) {
  return w.toUpperCase().split('').map((c) => c.charCodeAt(0) - 64).join(' - ');
}

export function getAllCeoDays() {
  const days = [];
  for (let d = 1; d <= 60; d++) {
    const idx = d - 1;
    const cycle = Math.floor(idx / 10);
    const eType = ENGINE_ROT[idx % ENGINE_ROT.length];
    const pillar = PILLAR_ROT[idx % PILLAR_ROT.length];

    const phase =
      d <= 15
        ? 'Phase 1: Money & Basics'
        : d <= 30
        ? 'Phase 2: Habits & Manners'
        : d <= 45
        ? 'Phase 3: Smart Consumer'
        : 'Phase 4: Little CEO Master';

    let config = {};
    let instruction = '';

    if (eType === 'spendSaveShare') {
      config = JAR_CASES[cycle % JAR_CASES.length];
      instruction = 'Practice the 3-Jar Rule! Split today’s earnings fairly between Save, Spend, and Share.';
    } else if (eType === 'wantsVsNeeds') {
      config = WANTS_CASES[cycle % WANTS_CASES.length];
      instruction = 'Think like a smart buyer! Separate real NEEDS from fun WANTS before spending a dime.';
    } else if (eType === 'lemonadeMath') {
      config = BIZ_CASES[cycle % BIZ_CASES.length];
      instruction = 'Calculate your mini-business cash, subtract supply costs, and discover your REAL profit!';
    } else if (eType === 'habitStack') {
      config = HABIT_CASES[cycle % HABIT_CASES.length];
      instruction = 'Number the scrambled steps 1–4 in order, then try doing the routine with zero nagging!';
    } else if (eType === 'mannersCase') {
      config = MANNERS_CASES[cycle % MANNERS_CASES.length];
      instruction = 'Read the real-life situation and circle the polite, confident Little CEO response!';
    } else if (eType === 'groceryBudget') {
      config = GROCERY_CASES[cycle % GROCERY_CASES.length];
      instruction = 'Shop smart! Fill your cart following the food rule, stay under budget, and count your change.';
    } else if (eType === 'adDetective') {
      config = AD_CASES[cycle % AD_CASES.length];
      instruction = 'Don’t get tricked by flashy commercials! Spot and check off the 3 sneaky marketing tricks.';
    } else if (eType === 'emergencyMap') {
      config = SAFETY_CASES[cycle % SAFETY_CASES.length];
      instruction = 'Real-world independence means knowing what to do! Practice important info with a grown-up.';
    } else if (eType === 'timeBudget') {
      config = TIME_CASES[cycle % TIME_CASES.length];
      instruction = 'You are the boss of your clock! Budget your minutes wisely so fun AND chores both fit.';
    } else if (eType === 'decisionMatrix') {
      config = DECISION_CASES[cycle % DECISION_CASES.length];
      instruction = 'Compare what happens NOW vs. TOMORROW before making your smart Little CEO vote!';
    }

    const word = FINAL_CEO_WORDS[idx % FINAL_CEO_WORDS.length];
    days.push({
      day: d,
      phase,
      pillar,
      title: CEO_TITLES[idx],
      instruction,
      lifeWindow: d <= 20 ? '10 min CEO' : d <= 40 ? '12 min CEO' : '15 min CEO',
      engineType: eType,
      config,
      drawPrompt: CEO_DRAW_PROMPTS[idx],
      ceoCode: {
        prompt: `Code: ${encodeA1Z26(word)}`,
        wordLength: word.length,
        answer: word,
      },
    });
  }
  return days;
}
