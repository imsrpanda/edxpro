// Complete 60-Day Cognitive Curriculum for "60 Days of Brain Gains (So You Can Drink Your Coffee Hot)"

export const PILLARS = {
  'Working Memory': { color: '#4A90E2', tag: 'MEMORY VAULT', tip: 'Hold clues in your mind without peeking!' },
  'Impulse Control': { color: '#E07A5F', tag: 'BRAKE PEDAL', tip: 'Pause, check the rule, then act!' },
  'Flexible Thinking': { color: '#3D8B7D', tag: 'RULE SHIFTER', tip: 'Switch gears smoothly when rules flip!' },
  'Spatial Radar': { color: '#8E5572', tag: '3D MAPPER', tip: 'Flip, mirror, and navigate space!' },
  'Logic Detective': { color: '#D99B26', tag: 'CLUE CRACKER', tip: 'Eliminate what cannot be true!' },
  'Creative Spark': { color: '#6B705C', tag: 'IDEA INVENTOR', tip: 'Invent weird, wonderful solutions!' },
};

const MIRROR_SHAPES = [
  {
    title: 'Blast-Off Rocket',
    gridSize: 6,
    color: '#E07A5F',
    leftHalfRows: ['..#', '.##', '.##', '###', '.##', '#.#'],
  },
  {
    title: 'Happy Owl',
    gridSize: 6,
    color: '#8E5572',
    leftHalfRows: ['#..', '###', '#.#', '###', '.##', '.#.'],
  },
  {
    title: 'Royal Crown',
    gridSize: 6,
    color: '#E9B44C',
    leftHalfRows: ['#..', '#.#', '###', '###', '###', '...'],
  },
  {
    title: 'Friendly Robot',
    gridSize: 8,
    color: '#4A90E2',
    leftHalfRows: ['..#.', '..#.', '.###', '.#.#', '.###', '####', '.###', '.#..'],
  },
  {
    title: 'Flutter Butterfly',
    gridSize: 8,
    color: '#E07A5F',
    leftHalfRows: ['..#.', '###.', '####', '.###', '###.', '###.', '.#..', '...#'],
  },
  {
    title: 'Castle Tower',
    gridSize: 8,
    color: '#3D8B7D',
    leftHalfRows: ['#.#.', '####', '.###', '.#.#', '.###', '####', '###.', '###.'],
  },
  {
    title: 'Space Alien',
    gridSize: 8,
    color: '#3D8B7D',
    leftHalfRows: ['.#..', '..#.', '.###', '##.#', '####', '.###', '.#.#', '#...'],
  },
  {
    title: 'Sailboat',
    gridSize: 6,
    color: '#4A90E2',
    leftHalfRows: ['..#', '.##', '###', '..#', '###', '.##'],
  },
];

const LOGIC_CASES = [
  {
    title: 'The Missing Lunchbox Snacks',
    people: ['Mia', 'Leo', 'Sam'],
    items: ['Apple', 'Pretzel', 'Muffin'],
    clues: [
      'Mia did NOT bring the Apple or the Muffin.',
      'Leo is saving the round red Apple for recess.',
    ],
    solutionPairs: { Mia: 'Pretzel', Leo: 'Apple', Sam: 'Muffin' },
  },
  {
    title: 'Pet Dragon Sleepover',
    people: ['Zoe', 'Max', 'Eli'],
    items: ['Sparky', 'Puff', 'Ember'],
    clues: [
      'Zoe’s dragon does NOT breathe bubbles (Puff) or wear a scarf (Ember).',
      'Max’s dragon is Puff.',
    ],
    solutionPairs: { Zoe: 'Sparky', Max: 'Puff', Eli: 'Ember' },
  },
  {
    title: 'The Sock Monster Mystery',
    people: ['Ava', 'Ben', 'Kai'],
    items: ['Polka Dot', 'Striped', 'Rocket'],
    clues: [
      'Kai loves space, so he always wears Rocket socks.',
      'Ben refuses to wear Polka Dots.',
    ],
    solutionPairs: { Ava: 'Polka Dot', Ben: 'Striped', Kai: 'Rocket' },
  },
  {
    title: 'Ice Cream Truck Mix-Up',
    people: ['Nora', 'Toby', 'Uma', 'Gus'],
    items: ['Vanilla', 'Berry', 'Mint', 'Choco'],
    clues: [
      'Toby only eats green Mint ice cream.',
      'Nora is allergic to Choco and does not like Berry.',
      'Gus grabbed the Choco cone before anyone else.',
    ],
    solutionPairs: { Nora: 'Vanilla', Toby: 'Mint', Uma: 'Berry', Gus: 'Choco' },
  },
  {
    title: 'Secret Treehouse Passwords',
    people: ['Ruby', 'Owen', 'Jade', 'Finn'],
    items: ['Pickle', 'Cloud', 'Acorn', 'Comet'],
    clues: [
      'Owen’s password grows on an oak tree (Acorn).',
      'Ruby never uses food words (not Pickle) and did not pick Comet.',
      'Finn’s password shoots across the night sky (Comet).',
    ],
    solutionPairs: { Ruby: 'Cloud', Owen: 'Acorn', Jade: 'Pickle', Finn: 'Comet' },
  },
  {
    title: 'Robot Chore Champions',
    people: ['Beep', 'Boop', 'Zing', 'Whir'],
    items: ['Dishes', 'Toys', 'Beds', 'Plants'],
    clues: [
      'Whir waters the Plants every Tuesday.',
      'Beep hates soapy water (not Dishes) and never makes Beds.',
      'Zing’s favorite job is stacking Toys.',
    ],
    solutionPairs: { Beep: 'Toys? Wait—check!', Boop: 'Dishes', Zing: 'Toys', Whir: 'Plants' },
  },
];

// Fix Robot Chore Champions clues to be 100% airtight!
LOGIC_CASES[5] = {
  title: 'Robot Chore Champions',
  people: ['Beep', 'Boop', 'Zing', 'Whir'],
  items: ['Dishes', 'Toys', 'Beds', 'Plants'],
  clues: [
    'Whir waters the Plants every Tuesday.',
    'Zing’s only job is stacking Toys.',
    'Boop is waterproof, so Boop always washes the Dishes.',
  ],
  solutionPairs: { Beep: 'Beds', Boop: 'Dishes', Zing: 'Toys', Whir: 'Plants' },
};

const MEMORY_SETS = [
  { theme: 'Backpack Check', items: [{ label: 'COMPASS' }, { label: 'APPLE' }, { label: 'FLASHLIGHT' }, { label: 'CRAYON' }, { label: 'WHISTLE' }] },
  { theme: 'Space Picnic', items: [{ label: 'HELMET' }, { label: 'CHEESE' }, { label: 'ROCKET' }, { label: 'SPOON' }, { label: 'STAR' }] },
  { theme: 'Pirate Pocket', items: [{ label: 'KEY' }, { label: 'COIN' }, { label: 'SHELL' }, { label: 'MAP' }, { label: 'FEATHER' }] },
  { theme: 'Wizard Desk', items: [{ label: 'WAND' }, { label: 'OWL' }, { label: 'POTION' }, { label: 'SCROLL' }, { label: 'HAT' }] },
  { theme: 'Camping Gear', items: [{ label: 'TENT' }, { label: 'MUG' }, { label: 'BOOT' }, { label: 'ACORN' }, { label: 'LANTERN' }] },
  { theme: 'Bakery Tray', items: [{ label: 'DONUT' }, { label: 'PRETZEL' }, { label: 'MUFFIN' }, { label: 'COOKIE' }, { label: 'PIE' }] },
];

const CIPHER_PHRASES = [
  'COFFEE IS HOT',
  'BRAIN POWER ON',
  'SMART COOKIE',
  'NO IPAD TODAY',
  'SECRET AGENT',
  'THINK LIKE OWL',
  'SUPER FOCUS',
  'PUZZLE MASTER',
  'MIND EXPLORER',
  'GENIUS AT WORK',
  'CRACK THE CODE',
  'LEVEL COMPLETE',
];

const MAZE_THEMES = [
  ['Rocket', 'Moon'],
  ['Squirrel', 'Acorn'],
  ['Pirate', 'Treasure'],
  ['Puppy', 'Bone'],
  ['Robot', 'Battery'],
  ['Knight', 'Castle'],
  ['Bee', 'Flower'],
  ['Astronaut', 'Earth'],
  ['Penguin', 'Igloo'],
  ['Dragon', 'Gold'],
  ['Submarine', 'Pearl'],
  ['Detective', 'Clue'],
];

const DRAW_PROMPTS = [
  'Invent a cereal box for sleepy dinosaurs. What is it called?',
  'Draw a superhero whose ONLY superpower is tying shoes super fast.',
  'Design a treehouse with 3 secret rooms (label each room!).',
  'Draw what a dog dreams about when it twitches its paws.',
  'Invent a robot that cleans up LEGO bricks without stepping on them.',
  'Draw an underwater pizza shop and its weirdest sea-creature customer.',
  'Design a rocket ship powered by broccoli and giggles.',
  'Draw a monster who is terrified of tiny ladybugs.',
  'Sketch a new planet where the clouds rain marshmallows.',
  'Draw your own Secret Agent ID badge with a cool code name.',
  'Invent a bicycle that can also turn into a submarine.',
  'Draw a sleepy dragon using a teacup as a bathtub.',
  'Design the ultimate pillow fort blueprint with a snack tunnel.',
  'Draw a squirrel wearing sunglasses riding a skateboard.',
  'Create a brand-new animal by combining two animals (write its name!).',
  'Draw what lives inside the fridge after everyone goes to bed.',
  'Sketch a treasure map of your bedroom or living room.',
  'Design a pair of magic sneakers—what special trick do they do?',
  'Draw a penguin trying to order hot cocoa at a tropical beach.',
  'Invent a machine that turns rainy clouds into rainbows.',
  'Draw an octopus trying to put on 8 mittens at the same time.',
  'Design a wacky rollercoaster that goes through a giant bowl of jelly.',
  'Draw a cat dressed as a detective searching for a missing tuna can.',
  'Invent a backpack with 4 ridiculous gadgets for school.',
  'Draw a friendly alien visiting a grocery store for the first time.',
  'Sketch a floating castle carried by 10 giant balloons.',
  'Draw a giraffe wearing a very long polka-dot scarf.',
  'Invent a flavor of ice cream nobody has ever tasted—draw the cone!',
  'Draw a hamster driving a tiny racecar made out of a carrot.',
  'Design a cozy underground burrow for a family of hedgehogs.',
  'Draw a snowman trying to survive a summer vacation.',
  'Invent a hat that automatically solves tricky homework.',
  'Draw a pirate ship sailed entirely by silly ducks.',
  'Sketch a tiny village built inside an old boot.',
  'Draw a grumpy cloud who finally learns how to smile.',
  'Design a robot dog that fetches snacks from the kitchen.',
  'Draw what you would pack in a suitcase to Mars.',
  'Invent a musical instrument made out of kitchen spoons and pots.',
  'Draw a frog jumping on lily pads shaped like pancakes.',
  'Sketch a secret doorway hidden behind your bookshelf.',
  'Draw a superhero cape with pockets for emergency snacks.',
  'Invent a bedtime bed that gently rocks like a sailboat.',
  'Draw a sleepy owl wearing cozy pajamas and fuzzy slippers.',
  'Design a zoo for imaginary creatures (label at least 2 cages!).',
  'Draw a llama trying to fit inside a tiny phone booth.',
  'Sketch a flying car with giant butterfly wings.',
  'Draw an ant carrying a slice of watermelon bigger than a house.',
  'Invent a pair of X-ray glasses—draw what they see!',
  'Draw a crab building the world’s tallest sandcastle.',
  'Design a skateboard park for mice.',
  'Draw a wizard accidentally turning a broom into a giant banana.',
  'Sketch a submarine shaped like a cheerful whale.',
  'Draw a bear trying to whisper a secret to a butterfly.',
  'Invent a lunchbox that keeps soup hot and ice cream frozen.',
  'Draw a knight riding a giant snail to a very slow battle.',
  'Design your dream backyard with one totally impossible slide.',
  'Draw a chameleon hiding on a striped rainbow rug.',
  'Sketch a trophy you invented for surviving 58 days of puzzles!',
  'Draw a giant coffee mug with a cozy hammock inside for tired parents.',
  'Draw YOUR portrait as a Certified Grand Brain Master!',
];

// Simple deterministic mini A=1..Z=26 secret code for every day's bonus box
const BONUS_WORDS = [
  'STAR', 'ZOOM', 'GLOW', 'MIND', 'HERO', 'BOLT', 'FROG', 'CAKE', 'JUMP', 'CLUE',
  'BOOK', 'GOLD', 'CUBE', 'LEAF', 'MOON', 'DUCK', 'KITE', 'RING', 'BEAR', 'WAVE',
  'CODE', 'FISH', 'LION', 'LAMP', 'SHIP', 'BIRD', 'TENT', 'COIN', 'TREE', 'MAPS',
  'PEARL', 'SPARK', 'BRAIN', 'QUEST', 'SMART', 'MAGIC', 'ROBOT', 'COMET', 'TRAIL', 'TIGER',
  'CROWN', 'ORBIT', 'SOLVE', 'NINJA', 'CHESS', 'PIZZA', 'OCEAN', 'CLOUD', 'FLASH', 'PRIZE',
  'GENIUS', 'ROCKET', 'PUZZLE', 'DRAGON', 'PLANET', 'WIZARD', 'MASTER', 'COFFEE', 'FINISH', 'LEGEND',
];

const MISSION_TITLES = [
  'The Hot Coffee Launchpad', 'Opposite-Day Warmup', 'Crack the Snack Cipher', 'Butterfly Wing Mirror',
  'The Missing Lunchbox Case', 'Brain Matrix Bootcamp', 'Pirate Coordinate Dash', '20-Second Backpack Recall',
  'Star-Triangle Scale Trap', 'Shape-Spy Submarine', 'Acorn Squirrel Run', 'The Sneaky Color Trap',
  'Secret Agent Passcode', 'Sailboat Symmetry Lab', 'Pet Dragon Sleepover', 'Rule-Shifter Grid',
  'Volcano Island Map', 'Space Picnic Memory', 'Number Ninja Balance', 'Spot-the-Diff Castle',
  'Pirate Gold Maze', 'Giant-vs-Tiny Number Trick', 'No-iPad Decoder', 'Royal Crown Mirror',
  'Sock Monster Mystery', 'Pattern Detective 3x3', 'Mountain Camp Compass', 'Pirate Pocket Recall',
  'Double-Shape Equations', 'Geometry Dino Spy', 'Puppy Bone Dash', 'Robot Opposite Arrows',
  'Owl Wisdom Cipher', 'Castle Tower Mirror', 'Ice Cream Truck Mix-Up', 'Color-Count Matrix',
  'Lighthouse Rescue Grid', 'Wizard Desk Memory', 'Scale Mystery #39', 'Twin-Scene Detective',
  'Battery Recharge Maze', 'Color-Word Brain Freeze', 'Focus Code Breaker', 'Blast-Off Rocket Mirror',
  'Treehouse Passwords', 'Master Switch Matrix', 'Jungle Bridge Map', 'Camping Gear Recall',
  'Balance Scale Boss', 'Rocket Factory Spy', 'Knight Castle Quest', 'Tiny Number Trap',
  'Genius Decoder Ring', 'Friendly Robot Mirror', 'Robot Chore Champions', 'Grand 3x3 Logic Matrix',
  'Sunken Treasure Map', 'Bakery Tray Memory', 'Final Equation Vault', 'THE GRAND BRAIN MASTER BOSS',
];

const PILLAR_ROTATION = [
  'Spatial Radar',
  'Impulse Control',
  'Logic Detective',
  'Spatial Radar',
  'Logic Detective',
  'Flexible Thinking',
  'Spatial Radar',
  'Working Memory',
  'Logic Detective',
  'Creative Spark',
];

const PUZZLE_ROTATION = [
  'maze',
  'stroop',
  'cipher',
  'mirror',
  'logic',
  'matrix',
  'coords',
  'memory',
  'balance',
  'shapespy',
];

function encodeA1Z26(word) {
  return word
    .toUpperCase()
    .split('')
    .map((ch) => ch.charCodeAt(0) - 64)
    .join(' - ');
}

export function getAllDays() {
  const days = [];
  for (let d = 1; d <= 60; d++) {
    const idx = d - 1;
    const phase =
      d <= 15
        ? 'Phase 1: Warm-Up & Spark'
        : d <= 30
        ? 'Phase 2: Focus & Flex'
        : d <= 45
        ? 'Phase 3: Master Detective'
        : 'Phase 4: Grand Brain Master';

    const pType = PUZZLE_ROTATION[idx % PUZZLE_ROTATION.length];
    const pillar = PILLAR_ROTATION[idx % PILLAR_ROTATION.length];
    const cycle = Math.floor(idx / 10); // 0..5

    let puzzleConfig = {};
    let instruction = '';

    if (pType === 'maze') {
      const mt = MAZE_THEMES[(cycle * 2 + d) % MAZE_THEMES.length];
      const cols = Math.min(13, 7 + cycle);
      const rows = Math.min(9, 5 + Math.floor(cycle * 0.8));
      puzzleConfig = { seed: 1000 + d * 37, cols, rows, startLabel: mt[0], endLabel: mt[1], themeColor: PILLARS[pillar].color };
      instruction = `Guide the ${mt[0]} to the ${mt[1]}! Look ahead with your eyes before your pencil moves.`;
    } else if (pType === 'stroop') {
      const variants = ['color-word', 'size-number', 'opposite-arrows'];
      const variant = variants[cycle % variants.length];
      const targets = ['RED', 'BLUE', 'GREEN', 'GOLD', 'PURPLE'];
      puzzleConfig = { seed: 2000 + d * 41, variant, target: targets[cycle % targets.length] };
      instruction =
        variant === 'color-word'
          ? 'Your eyes will try to trick you! Ignore what the word says and follow the INK COLOR rule.'
          : variant === 'size-number'
          ? 'Big-looking numbers might actually be small! Slow down and compare the real values.'
          : 'Pretend it is Opposite Day! Every arrow you draw must point the exact wrong way.';
    } else if (pType === 'cipher') {
      const phrase = CIPHER_PHRASES[(cycle + Math.floor(d / 10)) % CIPHER_PHRASES.length];
      puzzleConfig = { seed: 3000 + d * 53, phrase, clueLabel: `Agent Mission #${d}` };
      instruction = 'Use the Secret Symbol Key at the top to translate every icon into a letter and reveal the hidden message!';
    } else if (pType === 'mirror') {
      const ms = MIRROR_SHAPES[(cycle + d) % MIRROR_SHAPES.length];
      puzzleConfig = { ...ms };
      instruction = `Complete the ${ms.title}! Copy each colored square across the red mirror line to build the matching half.`;
    } else if (pType === 'logic') {
      const lc = LOGIC_CASES[cycle % LOGIC_CASES.length];
      puzzleConfig = { ...lc };
      instruction = 'Read every clue like a real detective! Cross out impossible boxes with ✗ and mark true matches with ✓.';
    } else if (pType === 'matrix') {
      puzzleConfig = { seed: 5000 + d * 61 };
      instruction = 'Spot the hidden pattern across the rows and columns, then circle which piece (A, B, C, or D) belongs in the ? box.';
    } else if (pType === 'coords') {
      const targets = ['Golden Key', 'Star Compass', 'Dragon Egg', 'Ruby Crown', 'Secret Map', 'Rocket Fuel'];
      puzzleConfig = { seed: 6000 + d * 67, gridSize: d > 30 ? 6 : 5, targetName: targets[cycle % targets.length] };
      instruction = 'Follow the compass directions step-by-step from START to discover the exact coordinates of the hidden treasure!';
    } else if (pType === 'memory') {
      const ms = MEMORY_SETS[cycle % MEMORY_SETS.length];
      puzzleConfig = { seed: 7000 + d * 71, items: ms.items, storyTheme: ms.theme };
      instruction = 'Train your working memory! Study the top tray for 20 seconds, fold it back, and circle only what you saw.';
    } else if (pType === 'balance') {
      const starVal = 2 + cycle;
      const triVal = 3 + ((cycle * 2) % 5);
      const cirVal = 1 + ((cycle + 3) % 6);
      puzzleConfig = { starVal, triVal, cirVal };
      instruction = 'Each shape stands for a secret number! Solve the top scale first, then unlock the shapes one by one.';
    } else if (pType === 'shapespy') {
      const scenes = ['Submarine Window', 'Castle Courtyard', 'Dino Meadow', 'Rocket Hangar', 'Robot Lab', 'Space Station'];
      puzzleConfig = { seed: 9000 + d * 83, sceneName: scenes[cycle % scenes.length] };
      instruction = 'Sharp eyes ready! Count every shape in Picture A, then spot and circle all 3 sneaky changes in Picture B.';
    }

    const bonusWord = BONUS_WORDS[idx % BONUS_WORDS.length];
    const bonusCode = encodeA1Z26(bonusWord);

    days.push({
      day: d,
      phase,
      pillar,
      title: MISSION_TITLES[idx],
      instruction,
      coffeeMin: d <= 20 ? '10–12 min' : d <= 40 ? '12–15 min' : '15–20 min',
      puzzleType: pType,
      puzzleConfig,
      drawPrompt: DRAW_PROMPTS[idx % DRAW_PROMPTS.length],
      miniCode: {
        prompt: `Mini A=1, B=2, C=3... Code: ${bonusCode}`,
        wordLength: bonusWord.length,
        answer: bonusWord,
      },
    });
  }
  return days;
}
