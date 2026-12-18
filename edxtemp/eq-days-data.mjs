// Complete 60-Day EQ, Confidence & Bedtime-Calm Curriculum for Book 2:
// "60 Days of Big-Feelings Taming (So Nobody Cries Because the Toast Was Cut Wrong)"

export const EQ_PILLARS = {
  'Big-Feelings Radar': { color: '#E07A5F', tag: 'NAME TO TAME', tip: 'Spot where feelings hide in your body!' },
  'Body & Calm': { color: '#3D8B7D', tag: 'COOL DOWN', tip: 'Slow breath resets your upstairs brain!' },
  'Growth Mindset': { color: '#D99B26', tag: 'POWER OF YET', tip: 'Mistakes mean your brain is growing!' },
  'Bedtime Peace': { color: '#8E6C9E', tag: 'NIGHT SHIELD', tip: 'Shrink scary worries before sleep!' },
  'Kindness & Empathy': { color: '#4A90E2', tag: 'HEART EYES', tip: 'See how someone else feels too!' },
  'Brave Heart': { color: '#B56576', tag: 'COURAGE STEP', tip: 'Tiny brave steps beat big fears!' },
};

const MOOD_SCENARIOS = [
  { emotion: 'Volcano Frustration', scenario: 'Your grown-up cut your sandwich into squares instead of triangles.', bodyClues: ['Hot cheeks', 'Tight fists', 'Stompy feet', 'Loud voice'], calmTool: '3 Dragon Breaths + Ask nicely' },
  { emotion: 'Defeated Sadness', scenario: 'Your tall block tower crashed right before you put the flag on top.', bodyClues: ['Heavy shoulders', 'Watery eyes', 'Tummy knot', 'Sighing'], calmTool: 'Say "Oh well, Try #2!"' },
  { emotion: 'Nervous Jitters', scenario: 'It is your turn to walk into a noisy party or new classroom.', bodyClues: ['Butterfly tummy', 'Fast heart', 'Cold hands', 'Frozen feet'], calmTool: 'Hold a pocket stone + 4s inhale' },
  { emotion: 'Left-Out Sting', scenario: 'Two friends started playing a game without inviting you first.', bodyClues: ['Tight throat', 'Droopy eyes', 'Quiet voice', 'Chest ache'], calmTool: 'Ask "Can I play next round?"' },
  { emotion: 'Hyper Overload', scenario: 'After school your brain feels buzzier than a beehive and loud noises hurt.', bodyClues: ['Wiggly legs', 'Snappy words', 'Squirmy hands', 'Tired eyes'], calmTool: '10 wall push-ups + quiet water sip' },
  { emotion: 'Impatient Ants', scenario: 'Waiting in a super slow grocery line while holding your favorite snack.', bodyClues: ['Bouncy knees', 'Groaning', 'Grabby hands', 'Sighs'], calmTool: 'I-Spy 5 blue things around you' },
];

const YET_CASES = [
  { fixedThought: 'I am terrible at tying my shoes. I quit forever!', step1: 'Make two bunny ears slowly', step2: 'Cross & tuck once without rushing', step3: 'Try just ONE shoe today', yetTruth: 'I cannot tie fast YET, my fingers are learning!' },
  { fixedThought: 'Everyone else reads faster than me. My brain is broken!', step1: 'Sound out one tricky word', step2: 'Use my finger to track the line', step3: 'Read 1 page out loud to a toy', yetTruth: 'I am not a speed-reader YET, every word grows my brain!' },
  { fixedThought: 'My drawing looks messy! I am throwing it in the trash!', step1: 'Keep the paper out of the bin', step2: 'Turn one mistake line into a bird', step3: 'Color one favorite corner', yetTruth: 'I am not done practicing YET, artists make oopsies!' },
  { fixedThought: 'Math puzzles are too hard. I am just not a math kid!', step1: 'Draw dots or use my fingers', step2: 'Solve just the very first box', step3: 'Ask for 1 tiny clue, not the answer', yetTruth: 'I do not know this trick YET, my brain loves puzzles!' },
  { fixedThought: 'I fell off my bike/scooter, so I am never riding again!', step1: 'Check knees & take 2 slow breaths', step2: 'Practice balancing for 5 seconds', step3: 'Push off gently with a helper', yetTruth: 'I have not mastered balance YET, falls help me adjust!' },
  { fixedThought: 'I lost the board game—games are stupid and unfair!', step1: 'Freeze hands before flipping board', step2: 'Say "Good game" even if grumpy', step3: 'Ask to play a rematch later', yetTruth: 'Losing still stings, I am getting stronger at bouncing back!' },
];

const BREATH_TRAILS = [
  { shape: 'infinity', title: 'Lazy-8 Calm Loop', inhaleSec: 4, holdSec: 0, exhaleSec: 4, cue: 'Smooth & steady like a butterfly!' },
  { shape: 'box', title: 'Square Astronaut Box', inhaleSec: 4, holdSec: 4, exhaleSec: 4, cue: 'Each corner slows your heartbeat!' },
  { shape: 'wave', title: 'Ocean Belly Wave', inhaleSec: 3, holdSec: 0, exhaleSec: 5, cue: 'Long exhale blows anger away!' },
  { shape: 'mountain', title: 'Mountain Peak Breath', inhaleSec: 4, holdSec: 2, exhaleSec: 5, cue: 'Climb calmly, slide down soft!' },
  { shape: 'infinity', title: 'Cocoa-Cup Cool Down', inhaleSec: 3, holdSec: 0, exhaleSec: 5, cue: 'Smell the cocoa, cool the mug!' },
  { shape: 'box', title: 'Bedtime Pillow Square', inhaleSec: 4, holdSec: 3, exhaleSec: 5, cue: 'Drop shoulders like melted butter!' },
];

const WORRY_SETS = [
  {
    thoughts: [
      { text: 'I forgot to put my library book in my backpack.', kind: 'real' },
      { text: 'There is a purple alligator hiding under my pillow.', kind: 'monster' },
      { text: 'What if I forget every word I ever learned tomorrow?', kind: 'monster' },
      { text: 'My nightlight bulb flickered and needs checking.', kind: 'real' },
    ],
    braveMantra: 'My bed is safe, my grown-up is near, and my brain rests at night.',
  },
  {
    thoughts: [
      { text: 'Shadows on my ceiling might turn into spooky giants.', kind: 'monster' },
      { text: 'My water cup is empty and I feel thirsty.', kind: 'real' },
      { text: 'If I fall asleep, I might miss something super fun!', kind: 'monster' },
      { text: 'My blanket feels scratchy and needs flipping.', kind: 'real' },
    ],
    braveMantra: 'Shadows are just shapes without lights on—nothing to fear!',
  },
  {
    thoughts: [
      { text: 'Nobody will ever sit next to me at lunch again.', kind: 'monster' },
      { text: 'I need to pack my sneakers for gym tomorrow.', kind: 'real' },
      { text: 'The creaky floorboard means a goblin is visiting.', kind: 'monster' },
      { text: 'I still need to brush my back teeth.', kind: 'real' },
    ],
    braveMantra: 'Houses stretch and creak at night just like sleepy trees.',
  },
  {
    thoughts: [
      { text: 'My alarm might not ring and we will sleep for 100 years!', kind: 'monster' },
      { text: 'I feel cold and want an extra cozy sock.', kind: 'real' },
      { text: 'A scary dream from last week is waiting in my closet.', kind: 'monster' },
      { text: 'My favorite stuffed animal fell behind the bed.', kind: 'real' },
    ],
    braveMantra: 'I am the boss of my dreams—I pick tonight’s story!',
  },
  {
    thoughts: [
      { text: 'I made a small mistake at school and everyone hates me.', kind: 'monster' },
      { text: 'My homework folder needs to go by the front door.', kind: 'real' },
      { text: 'Monsters eat children’s toes after 9:00 PM.', kind: 'monster' },
      { text: 'The hallway door is shut tighter than I like.', kind: 'real' },
    ],
    braveMantra: 'One tiny mistake never erases how kind and smart I am.',
  },
  {
    thoughts: [
      { text: 'What if a thundercloud sneaks inside my bedroom?', kind: 'monster' },
      { text: 'My pillow is flat and needs a quick fluff.', kind: 'real' },
      { text: 'If I close my eyes, mornings will come too fast!', kind: 'monster' },
      { text: 'I need one more hug before lights out.', kind: 'real' },
    ],
    braveMantra: 'Sleep recharges my superhero energy for tomorrow.',
  },
];

const EMPATHY_CASES = [
  {
    scene: 'Maya accidentally bumped Leo’s tray and spilled his apple slices on the floor.',
    charA: 'Maya',
    charB: 'Leo',
    feelingA: 'Embarrassed / Sorry',
    feelingB: 'Shocked / Sad',
    kindOptions: ['Laugh loudly and run away', 'Help pick them up and say "I’m sorry, are you okay?"', 'Blame the floor for being slippery'],
    bestIdx: 1,
  },
  {
    scene: 'Sam won first place in the race, while his best buddy Kai tripped and came in last.',
    charA: 'Sam',
    charB: 'Kai',
    feelingA: 'Proud / Worried for Kai',
    feelingB: 'Embarrassed / Disappointed',
    kindOptions: ['Brag for 20 minutes straight', 'Check on Kai first and give him a high-five for finishing', 'Pretend you did not see him fall'],
    bestIdx: 1,
  },
  {
    scene: 'Little sister Nora scribbled on Eli’s favorite spaceship drawing because she wanted to draw too.',
    charA: 'Eli',
    charB: 'Nora',
    feelingA: 'Angry / Hurt',
    feelingB: 'Curious / Scared',
    kindOptions: ['Yell and grab her crayons', 'Take 3 breaths, show her HER own paper, and ask to draw together', 'Hide all paper forever'],
    bestIdx: 1,
  },
  {
    scene: 'A new kid, Ruby, is standing alone by the swings looking at her shoes.',
    charA: 'You',
    charB: 'Ruby',
    feelingA: 'Shy / Brave',
    feelingB: 'Lonely / Nervous',
    kindOptions: ['Walk over and ask "Want to swing next to me?"', 'Stare from across the playground', 'Tell everyone she looks weird'],
    bestIdx: 0,
  },
  {
    scene: 'Grandpa forgot the ending of the bedtime story he was making up and looks embarrassed.',
    charA: 'You',
    charB: 'Grandpa',
    feelingA: 'Playful / Loving',
    feelingB: 'Silly / Flustered',
    kindOptions: ['Say "You ruined the story!"', 'Giggle kindly and say "Let’s invent a crazy dragon ending together!"', 'Walk out of the room'],
    bestIdx: 1,
  },
  {
    scene: 'Your friend drops their shiny birthday cupcake upside down in the grass.',
    charA: 'You',
    charB: 'Friend',
    feelingA: 'Caring / Helpful',
    feelingB: 'Heartbroken / Teary',
    kindOptions: ['Offer to share half of your cupcake', 'Say "Haha, 5-second rule!"', 'Ignore them and eat yours fast'],
    bestIdx: 0,
  },
];

const PROBLEM_SETS = [
  [
    { text: 'Your blue crayon snapped in half.', size: 1 },
    { text: 'You got the wrong colored cup at dinner.', size: 1 },
    { text: 'You scraped your knee on the sidewalk.', size: 3 },
    { text: 'Someone gets lost in a crowded store.', size: 5 },
  ],
  [
    { text: 'Your sock has an annoying seam near your toes.', size: 1 },
    { text: 'Rain canceled the backyard soccer game.', size: 2 },
    { text: 'You forgot your lunchbox at home.', size: 3 },
    { text: 'A small kitchen pan catches fire.', size: 5 },
  ],
  [
    { text: 'Your sister got 1 more blueberry than you.', size: 1 },
    { text: 'Your tablet ran out of battery.', size: 1 },
    { text: 'You lost your favorite library book.', size: 3 },
    { text: 'A friend fell off the monkey bars and cannot stand.', size: 5 },
  ],
  [
    { text: 'You have to turn off the TV in 5 minutes.', size: 1 },
    { text: 'You spilled water near your coloring page.', size: 2 },
    { text: 'Two kids are arguing over who goes first.', size: 2 },
    { text: 'A stranger tries to take a kid to their car.', size: 5 },
  ],
  [
    { text: 'Your toast has a tiny burnt spot on the corner.', size: 1 },
    { text: 'You missed a spelling word on practice quiz.', size: 2 },
    { text: 'Your pet dog slipped out the front gate.', size: 4 },
    { text: 'You forgot where you put your left shoe.', size: 1 },
  ],
  [
    { text: 'Someone accidentally bumped your elbow while drawing.', size: 1 },
    { text: 'You do not like what is for dinner tonight.', size: 2 },
    { text: 'You feel super dizzy or feverish at school.', size: 4 },
    { text: 'Your favorite puzzle is missing 1 piece.', size: 2 },
  ],
];

const SELFTALK_CASES = [
  { criticLine: 'I ALWAYS MESS EVERYTHING UP!', coachPhrase: 'MISTAKES HELP ME LEARN' },
  { criticLine: 'NOBODY WANTS TO PLAY WITH ME!', coachPhrase: 'I AM A KIND FRIEND' },
  { criticLine: 'I AM TOO SCARED TO TRY!', coachPhrase: 'BRAVE IS TRYING ANYWAY' },
  { criticLine: 'EVERYONE IS BETTER THAN ME!', coachPhrase: 'MY BRAIN GROWS DAILY' },
  { criticLine: 'IF IT IS HARD, I SHOULD QUIT!', coachPhrase: 'I CAN DO HARD THINGS' },
  { criticLine: 'I AM A BAD KID WHEN I CRY!', coachPhrase: 'ALL FEELINGS ARE SAFE' },
];

const CALM_WHEELS = [
  { triggerName: 'After-School Meltdown', tools: ['Drink Water', 'Hug Plushie', 'Wall Pushups', '3 Deep Breaths', 'Quiet Corner', 'Draw Feelings'] },
  { triggerName: 'Homework Frustration', tools: ['Stretch Arms', 'Ask 1 Clue', 'Count to 10', 'Wiggle Break', 'Say YET!', 'Sip Tea/Water'] },
  { triggerName: 'Sibling Toy Fight', tools: ['Set 2m Timer', 'Trade Turns', 'Step Back', 'Use I-Feel', 'Cool Breath', 'Pick New Toy'] },
  { triggerName: 'Bedtime Brain Buzz', tools: ['Belly Breath', '3 Good Things', 'Tight Squeeze', 'Cozy Socks', 'Night Mantra', 'Hug Grownup'] },
  { triggerName: 'Losing a Game', tools: ['Shake Hands', 'Dragon Breath', 'Smile & Claps', 'Rematch Plan', 'Walk It Off', 'Kind Words'] },
  { triggerName: 'Loud Noisy Room', tools: ['Cover Ears', 'Find Corner', 'Square Breath', 'Squeeze Hands', 'Ask Break', 'Look at Sky'] },
];

const BRAVE_LADDERS = [
  { fearGoal: 'Sleeping in My Own Bed', rungs: ['Pick cozy pajamas & plushie', 'Practice 3 breaths with nightlight on', 'Stay tucked in for 10 calm minutes', 'Fall asleep in my own bed all night!'] },
  { fearGoal: 'Trying a New Food', rungs: ['Look at its color & smell it', 'Touch a tiny crumb with my tongue', 'Take 1 mouse-sized bite', 'Finish a kid-sized bite & rate it!'] },
  { fearGoal: 'Speaking Up in Class', rungs: ['Whisper the answer to myself', 'Raise my hand halfway up', 'Ask one small question to teacher', 'Share my idea out loud proudly!'] },
  { fearGoal: 'Saying Sorry After a Mistake', rungs: ['Take 3 cool-down breaths first', 'Look at the person’s eyes', 'Say "I am sorry I..." clearly', 'Ask "How can I help fix it?"'] },
  { fearGoal: 'Asking New Kids to Play', rungs: ['Smile and wave from nearby', 'Walk within 5 steps of the group', 'Say "Hi, my name is..."', 'Ask "Can I have a turn next?"'] },
  { fearGoal: 'Finishing Tricky Homework', rungs: ['Set up pencils with zero clutter', 'Finish just problem #1 first', 'Use 1 calm breath when stuck', 'Complete the page & celebrate!'] },
];

const STAR_PATTERNS = [
  { starName: 'Sleepy Crescent Moon', pts: [[95, 35], [65, 60], [58, 98], [72, 134], [108, 152], [138, 138], [105, 118], [98, 78]] },
  { starName: 'Cozy Tent', pts: [[105, 34], [46, 145], [164, 145], [105, 34], [105, 145]] },
  { starName: 'Heart Constellation', pts: [[105, 65], [75, 42], [45, 65], [55, 105], [105, 152], [155, 105], [165, 65], [135, 42]] },
  { starName: 'Shooting Star', pts: [[38, 135], [75, 105], [122, 85], [138, 52], [156, 82], [182, 92], [152, 110], [140, 142]] },
  { starName: 'Peace Crown', pts: [[45, 135], [45, 68], [80, 98], [105, 50], [130, 98], [165, 68], [165, 135]] },
  { starName: 'Dream Sailboat', pts: [[105, 36], [105, 118], [158, 118], [105, 36], [52, 128], [158, 128], [138, 152], [72, 152]] },
];

const EQ_DRAW_PROMPTS = [
  'Draw your "Angry Volcano" cooling down into a peaceful rainbow waterfall!',
  'Draw a goofy cartoon of your brain wearing boxing gloves and a "YET" cape.',
  'Sketch a cozy cave where your feelings go to take a nap.',
  'Draw the silly Bedtime Worry Monster wearing pink bunny slippers.',
  'Draw yourself wearing Invisible Kindness Glasses—what nice thing do you spot?',
  'Sketch a giant "Reaction Thermometer" and draw a tiny broken crayon next to #1.',
  'Draw your "Inner Coach" as a cheerful superhero cheering you on!',
  'Design your own Calm-Down Clubhouse—what 3 cozy pillows or toys are inside?',
  'Draw a staircase made of marshmallows leading up to your Brave Goal!',
  'Sketch tonight’s dream as a movie poster (write the funny movie title!).',
  'Draw what "After-School Grumpies" look like as a funny fuzzy monster.',
  'Draw yourself high-fiving yourself after NOT quitting on something tricky!',
  'Sketch an ocean wave carrying a grumpy thought gently out to sea.',
  'Draw a pajama-wearing owl guarding your bedroom door from bad dreams.',
  'Draw two friends sharing one umbrella in a silly rainstorm of marshmallows.',
  'Sketch a giant magnifying glass inspecting a tiny "Oopsie" vs. a big problem.',
  'Draw your Mean Inner Critic shrinking down to the size of an ant!',
  'Design a Calm-Down Backpack—what 4 calming gadgets fit inside?',
  'Draw yourself standing on top of Courage Mountain waving a flag!',
  'Sketch a jar filled with 5 glowing fireflies—each firefly is a happy memory.',
  'Draw a dragon blowing cool minty air to freeze an angry meltdown.',
  'Draw a bridge labeled "YET" connecting "I Can’t" Island to "I Did It!" City.',
  'Sketch your favorite slow-motion animal (turtle, sloth, whale) breathing calmly.',
  'Draw a nightlight shaped like your favorite animal chasing shadows away.',
  'Draw a comic strip of someone dropping books and a friend helping pick them up.',
  'Sketch a silly sandwich cut into 100 crazy shapes (stars, dinos, triangles)!',
  'Draw a trophy for "Best Mistake Fixer of the Week!"',
  'Design a "Calm Button" on your shirt—what happens when you press it?',
  'Draw a tiny mouse climbing up a giant stack of pancakes bravely!',
  'Sketch your favorite cozy blanket turning into a magic flying carpet.',
  'Draw a weather forecast for your mood today (sunny, breezy, rainbow!).',
  'Draw your brain lifting tiny dumbbells every time you try a second time.',
  'Sketch a cozy campfire where worries melt like marshmallows.',
  'Draw a funny robot who gets scared of bubbles until he pops one!',
  'Draw a "Kindness Boomerang"—when you throw kindness, it flies back!',
  'Sketch a giant eraser erasing a tiny grumpy mood.',
  'Draw a megaphone shouting nice words to yourself in the mirror.',
  'Design a Magic Potion bottle labeled "Instant Patience Juice"!',
  'Draw yourself walking across a wobbly rope bridge with a big brave grin.',
  'Sketch a constellation shaped like your favorite bedtime snack!',
  'Draw a traffic light inside your chest (Red=Pause, Yellow=Breathe, Green=Speak).',
  'Draw a skateboarder falling on a pillow pile and popping right back up!',
  'Sketch a calm turtle pulling inside its shell for 10 peaceful seconds.',
  'Draw a dream-catcher made of spaghetti catching silly worries!',
  'Draw a puppy sharing its last bone with a tiny kitten.',
  'Sketch a giant scale weighing a tiny sock-problem against an elephant!',
  'Draw your Inner Coach wearing a whistle and holding a hot cup of cocoa.',
  'Design a Calm-Down Remote Control with Pause, Rewind, and Chill buttons!',
  'Draw yourself shaking hands with a friendly shadow on your bedroom wall.',
  'Sketch 3 things that made you laugh this week inside big bubbles!',
  'Draw a superhero cape powered entirely by deep belly breaths.',
  'Draw a cracked flower pot with a giant sunflower still growing out of it!',
  'Sketch a sleepy whale humming a quiet lullaby under the stars.',
  'Draw a suitcase where you lock away daytime worries before dinner.',
  'Draw two grumpy cats turning into best buddies over a bowl of milk.',
  'Sketch a helmet that turns giant screaming problems into squeaky toys.',
  'Draw yourself giving your grown-up a "10-Minute Quiet Coffee Coupon"!',
  'Design a cozy Reading & Breathing Fort with fairy lights.',
  'Draw yourself climbing the final golden step of the 60-Day EQ Mountain!',
  'Draw YOUR portrait as a Certified Feelings Boss & Brave Heart!',
];

const BRAVE_WORDS = [
  'CALM', 'BRAVE', 'KIND', 'SAFE', 'GROW', 'LOVE', 'TRY', 'WISE', 'HOPE', 'STAR',
  'GLOW', 'PEACE', 'GRIT', 'SOFT', 'COOL', 'WARM', 'GOOD', 'BOLD', 'CARE', 'HUG',
  'SMILE', 'HEART', 'TRUST', 'HAPPY', 'POWER', 'SHARE', 'CHILL', 'SHINE', 'STEADY', 'GENTLE',
  'STRONG', 'WORTHY', 'LISTEN', 'BREATHE', 'PATIENT', 'COURAGE', 'LOVELY', 'FRIEND', 'SECURE', 'BOUNCE',
  'RESTED', 'CALMER', 'BRAVER', 'KINDER', 'PROUD', 'SMART', 'STEADY', 'BRIGHT', 'JOYFUL', 'SERENE',
  'FEARLESS', 'MINDFUL', 'RESILIENT', 'COZY', 'DREAM', 'SPARK', 'MAGIC', 'HEROIC', 'UNSTOPPABLE', 'MASTER',
];

// Keep affirmation code words concise (4-6 letters) so all boxes fit cleanly on one row!
const CLEAN_BRAVE_WORDS = BRAVE_WORDS.map((w) => (w.length > 6 ? w.slice(0, 6) : w));
// Replace any truncated ones with real crisp 4-6 letter EQ words:
const FINAL_WORDS = [
  'CALM', 'BRAVE', 'KIND', 'SAFE', 'GROW', 'LOVE', 'TRY', 'WISE', 'HOPE', 'STAR',
  'GLOW', 'PEACE', 'GRIT', 'SOFT', 'COOL', 'WARM', 'GOOD', 'BOLD', 'CARE', 'HUG',
  'SMILE', 'HEART', 'TRUST', 'HAPPY', 'POWER', 'SHARE', 'CHILL', 'SHINE', 'STEADY', 'GENTLE',
  'STRONG', 'WORTHY', 'LISTEN', 'BREATH', 'RELAX', 'COZY', 'LOVED', 'FRIEND', 'SECURE', 'BOUNCE',
  'RESTED', 'CALMER', 'BRAVER', 'KINDER', 'PROUD', 'SMART', 'FOCUS', 'BRIGHT', 'JOYFUL', 'SERENE',
  'HERO', 'MINDS', 'GRITTY', 'DREAM', 'SPARK', 'MAGIC', 'WARMTH', 'WHOLE', 'READY', 'MASTER',
];

const EQ_TITLES = [
  'The Wrong-Cut Toast Rescue', 'The "I Quit!" Brain Rewire', 'Lazy-8 Volcano Cool-Down', 'Lock Up the Bedtime Monster',
  'The Spilled Apple Mystery', 'Tiny Glitch vs. Giant Emergency', 'Silencing the Mean Critic', 'After-School Meltdown Menu',
  'Sleeping-In-My-Bed Ladder', 'The Sleepy Moon Brain-Lock', 'Tower Crash Bounce-Back', 'The Reading-Speed Yet Flip',
  'Astronaut Box Breather', 'Shadow-Giant Night Clean-Up', 'Race-Day Heart Detective', 'The Snapped-Crayon Meter',
  'Play-With-Me Coach Code', 'Homework Calm Wheel', 'New-Food Courage Climb', 'Cozy Tent Gratitude Stars',
  'Party Jitters Body Radar', 'Messy-Drawing Recovery', 'Ocean Belly Wave Trail', 'Creaky-Floorboard Busting',
  'Little-Sister Crayon Peace', 'Missing-Lunchbox Scale', 'Try-Anyway Truth Decoder', 'Sibling Toy-Fight Reset',
  'Speak-Up Classroom Ladder', 'Heart Constellation Calm', 'Left-Out Sting Checkup', 'Math-Puzzle Yet Bridge',
  'Mountain Peak Cool-Down', 'Closet-Dream Myth Buster', 'New-Kid Swing Rescue', '5-Minute Screen-Off Gauge',
  'Daily Brain-Growth Cipher', 'Bedtime Buzz Control Wheel', 'Saying-Sorry Brave Steps', 'Shooting-Star Wins List',
  'After-School Bee-Brain Map', 'Bike-Balance Retry Plan', 'Cocoa-Cup Exhale Path', 'Mistake-Monster Bedtime Jar',
  'Grandpa Story Empathy', 'Burnt-Toast Reaction Check', 'Do-Hard-Things Decoder', 'Losing-a-Game Calm Kit',
  'Ask-To-Play Courage Climb', 'Peace-Crown Night Lock', 'Grocery-Line Ants Check', 'Game-Loss Bounce-Back',
  'Pillow-Square Sleep Trail', 'Thundercloud Worry Sort', 'Dropped-Cupcake Kindness', 'Elbow-Bump Problem Size',
  'Safe-Feelings Truth Code', 'Noisy-Room Quiet Menu', 'Tricky-Homework Ladder', 'CERTIFIED FEELINGS BOSS FINALE',
];

const PILLAR_ROT = [
  'Big-Feelings Radar',
  'Growth Mindset',
  'Body & Calm',
  'Bedtime Peace',
  'Kindness & Empathy',
  'Big-Feelings Radar',
  'Growth Mindset',
  'Body & Calm',
  'Brave Heart',
  'Bedtime Peace',
];

const ENGINE_ROT = [
  'moodmeter',
  'yetflip',
  'breathmaze',
  'worryvault',
  'empathy',
  'triggerscale',
  'selftalk',
  'calmkit',
  'braveladder',
  'gratitude',
];

function encodeA1Z26(word) {
  return word.toUpperCase().split('').map((ch) => ch.charCodeAt(0) - 64).join(' - ');
}

export function getAllEqDays() {
  const days = [];
  for (let d = 1; d <= 60; d++) {
    const idx = d - 1;
    const cycle = Math.floor(idx / 10);
    const eType = ENGINE_ROT[idx % ENGINE_ROT.length];
    const pillar = PILLAR_ROT[idx % PILLAR_ROT.length];

    const phase =
      d <= 15
        ? 'Phase 1: Name It to Tame It'
        : d <= 30
        ? 'Phase 2: Bounce-Back Grit'
        : d <= 45
        ? 'Phase 3: Empathy & Scale'
        : 'Phase 4: Zen & Bedtime Brave';

    let config = {};
    let instruction = '';

    if (eType === 'moodmeter') {
      config = MOOD_SCENARIOS[cycle % MOOD_SCENARIOS.length];
      instruction = 'Notice what happens in your body BEFORE a meltdown! Color the body spots and Thermometer.';
    } else if (eType === 'yetflip') {
      config = YET_CASES[cycle % YET_CASES.length];
      instruction = 'Cross out the grumpy fixed thought, check 3 tiny retry steps, and unlock the Power of YET!';
    } else if (eType === 'breathmaze') {
      config = BREATH_TRAILS[cycle % BREATH_TRAILS.length];
      instruction = 'Place your finger on the dot and trace the calm breathing trail 3 slow times!';
    } else if (eType === 'worryvault') {
      config = WORRY_SETS[cycle % WORRY_SETS.length];
      instruction = 'Sort real fixable things from sneaky Bedtime Worry Monster lies so your brain can sleep!';
    } else if (eType === 'empathy') {
      config = EMPATHY_CASES[cycle % EMPATHY_CASES.length];
      instruction = 'Put on your Heart Glasses! Guess what both kids feel, then circle the kindest superpower move.';
    } else if (eType === 'triggerscale') {
      config = { problems: PROBLEM_SETS[cycle % PROBLEM_SETS.length] };
      instruction = 'Rate each problem from 1 (tiny glitch) to 5 (real emergency) so your reaction fits the size!';
    } else if (eType === 'selftalk') {
      config = { seed: 8000 + d * 29, ...SELFTALK_CASES[cycle % SELFTALK_CASES.length] };
      instruction = 'Talk back to the grumpy voice in your head! Crack the symbol code to reveal your Inner Coach.';
    } else if (eType === 'calmkit') {
      config = CALM_WHEELS[cycle % CALM_WHEELS.length];
      instruction = 'Color your top 3 emergency calm moves on the wheel so your brain knows what to do fast!';
    } else if (eType === 'braveladder') {
      config = BRAVE_LADDERS[cycle % BRAVE_LADDERS.length];
      instruction = 'Big goals get easy when chopped into 4 tiny steps! Check each brave rung as you practice.';
    } else if (eType === 'gratitude') {
      config = STAR_PATTERNS[cycle % STAR_PATTERNS.length];
      instruction = 'Connect the starry dots to quiet nighttime worries, then lock in 3 good thoughts before sleep.';
    }

    const word = FINAL_WORDS[idx % FINAL_WORDS.length];
    days.push({
      day: d,
      phase,
      pillar,
      title: EQ_TITLES[idx],
      instruction,
      calmWindow: d <= 20 ? '10 min calm' : d <= 40 ? '12 min calm' : '15 min calm',
      engineType: eType,
      config,
      drawPrompt: EQ_DRAW_PROMPTS[idx],
      affirmationCode: {
        prompt: `Code: ${encodeA1Z26(word)}`,
        wordLength: word.length,
        answer: word,
      },
    });
  }
  return days;
}
