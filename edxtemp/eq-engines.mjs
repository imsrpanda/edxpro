// 10 Interactive EQ, Confidence & Bedtime-Calm Engines for Book 2:
// "60 Days of Big-Feelings Taming (So Nobody Cries Because the Toast Was Cut Wrong)"

const P = {
  navy: '#1E293B',
  coral: '#E07A5F',
  gold: '#E9B44C',
  teal: '#3D8B7D',
  lavender: '#8E6C9E',
  sky: '#4A90E2',
  cream: '#FDF8F3',
  muted: '#64748B',
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ============================================================================
// 1. MOOD METER & BODY-SIGNAL MAP
// ============================================================================
export function renderMoodMeter({ emotion, scenario, bodyClues, calmTool }) {
  const html = `
    <div class="eq-box mood-box">
      <div class="eq-scenario-pill"><strong>TRIGGER STORY:</strong> ${esc(scenario)}</div>
      <div class="mood-split">
        <div class="body-map-col">
          <div class="sub-label">WHERE DOES "${esc(emotion.toUpperCase())}" HIDE IN YOUR BODY?</div>
          <svg viewBox="0 0 180 220" class="body-svg">
            <!-- Friendly Kid Body Outline -->
            <circle cx="90" cy="36" r="24" fill="#FFFDF9" stroke="${P.navy}" stroke-width="2.4"/>
            <circle cx="82" cy="33" r="2.3" fill="${P.navy}"/>
            <circle cx="98" cy="33" r="2.3" fill="${P.navy}"/>
            <path d="M83 43 Q90 48 97 43" fill="none" stroke="${P.navy}" stroke-width="2" stroke-linecap="round"/>
            <path d="M62 66 C56 66 50 74 44 108 L55 112 L63 82 L63 138 L117 138 L117 82 L125 112 L136 108 C130 74 124 66 118 66 Z" fill="#FFFDF9" stroke="${P.navy}" stroke-width="2.4"/>
            <rect x="66" y="138" width="19" height="62" rx="7" fill="#FFFDF9" stroke="${P.navy}" stroke-width="2.4"/>
            <rect x="95" y="138" width="19" height="62" rx="7" fill="#FFFDF9" stroke="${P.navy}" stroke-width="2.4"/>
            <!-- Click/Color target dots -->
            <circle cx="90" cy="36" r="10" fill="none" stroke="${P.coral}" stroke-dasharray="3,2" stroke-width="1.5"/>
            <circle cx="90" cy="88" r="11" fill="none" stroke="${P.coral}" stroke-dasharray="3,2" stroke-width="1.5"/>
            <circle cx="90" cy="116" r="11" fill="none" stroke="${P.coral}" stroke-dasharray="3,2" stroke-width="1.5"/>
            <text x="148" y="39" font-size="9" font-weight="700" fill="${P.muted}">Head</text>
            <text x="148" y="91" font-size="9" font-weight="700" fill="${P.muted}">Heart</text>
            <text x="148" y="119" font-size="9" font-weight="700" fill="${P.muted}">Tummy</text>
          </svg>
        </div>
        <div class="thermometer-col">
          <div class="sub-label">COLOR THE FEELINGS THERMOMETER (1=CALM, 5=EXPLODING):</div>
          <div class="thermo-bars">
            ${[5, 4, 3, 2, 1]
              .map(
                (lvl) => `
              <div class="thermo-row">
                <span class="thermo-num">${lvl}</span>
                <div class="thermo-bar"></div>
                <span class="thermo-desc">${lvl === 5 ? 'Volcano!' : lvl === 3 ? 'Wiggly / Upset' : lvl === 1 ? 'Cozy Calm' : ''}</span>
              </div>`
              )
              .join('')}
          </div>
          <div class="body-clues-box">
            <strong>Circle the body clues you notice:</strong><br/>
            ${bodyClues.map((c) => `<span class="clue-pill">○ ${esc(c)}</span>`).join(' ')}
          </div>
          <div class="calm-pick-line">My Best Helper Move: <strong>${esc(calmTool)}</strong></div>
        </div>
      </div>
    </div>
  `;
  return { html, answer: `Body awareness for ${emotion}; helper tool: ${calmTool}` };
}

// ============================================================================
// 2. POWER OF "YET" GROWTH MINDSET FLIP
// ============================================================================
export function renderYetFlip({ fixedThought, step1, step2, step3, yetTruth }) {
  const html = `
    <div class="eq-box yet-box">
      <div class="sub-label">BRAIN REWIRE CHALLENGE: UPGRADE AN "I QUIT!" THOUGHT WITH THE MAGIC WORD <u>YET</u>!</div>
      <div class="yet-grid">
        <div class="yet-card fixed-card">
          <div class="yet-badge" style="background:${P.coral};">GRUMPY FIXED BRAIN</div>
          <p class="yet-quote">“${esc(fixedThought)}”</p>
          <span class="yet-cross">Cross this out with a big X!</span>
        </div>
        <div class="yet-arrow">➜</div>
        <div class="yet-card bridge-card">
          <div class="yet-badge" style="background:${P.gold};color:${P.navy};">3 TINY RETRY STEPS</div>
          <ol class="yet-steps">
            <li><span class="chk-mini"></span> ${esc(step1)}</li>
            <li><span class="chk-mini"></span> ${esc(step2)}</li>
            <li><span class="chk-mini"></span> ${esc(step3)}</li>
          </ol>
        </div>
      </div>
      <div class="yet-upgrade-banner">
        <strong>MY NEW "POWER OF YET" SENTENCE (Trace or write in your own words!):</strong>
        <div class="yet-trace-line">“${esc(yetTruth)}”</div>
        <div class="write-blank-row">My own words: <span class="long-blank"></span></div>
      </div>
    </div>
  `;
  return { html, answer: `Growth reframe: "${yetTruth}"` };
}

// ============================================================================
// 3. FINGER-TRACE SOMATIC BREATHING PATH
// ============================================================================
export function renderBreathMaze({ shape, title, inhaleSec, holdSec, exhaleSec, cue }) {
  let svgPath = '';
  if (shape === 'infinity') {
    svgPath = `
      <path d="M120 110 C120 55 215 55 240 110 C265 165 360 165 360 110 C360 55 265 55 240 110 C215 165 120 165 120 110 Z" fill="none" stroke="${P.teal}" stroke-width="14" stroke-linecap="round" opacity="0.22"/>
      <path d="M120 110 C120 55 215 55 240 110 C265 165 360 165 360 110 C360 55 265 55 240 110 C215 165 120 165 120 110 Z" fill="none" stroke="${P.navy}" stroke-width="3" stroke-dasharray="8,6"/>
      <circle cx="240" cy="110" r="10" fill="${P.gold}" stroke="${P.navy}" stroke-width="2"/>
      <text x="150" y="45" font-size="11" font-weight="800" fill="${P.teal}">INHALE ${inhaleSec}s →</text>
      <text x="295" y="182" font-size="11" font-weight="800" fill="${P.coral}">← EXHALE ${exhaleSec}s</text>
    `;
  } else if (shape === 'box') {
    svgPath = `
      <rect x="145" y="34" width="190" height="145" rx="16" fill="none" stroke="${P.sky}" stroke-width="14" opacity="0.24"/>
      <rect x="145" y="34" width="190" height="145" rx="16" fill="none" stroke="${P.navy}" stroke-width="3" stroke-dasharray="8,6"/>
      <circle cx="145" cy="179" r="9" fill="${P.teal}"/>
      <text x="115" y="112" text-anchor="end" font-size="11" font-weight="800" fill="${P.teal}">↑ IN ${inhaleSec}s</text>
      <text x="240" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="${P.gold}">→ HOLD ${holdSec}s</text>
      <text x="348" y="112" font-size="11" font-weight="800" fill="${P.coral}">↓ OUT ${exhaleSec}s</text>
      <text x="240" y="198" text-anchor="middle" font-size="11" font-weight="800" fill="${P.lavender}">← HOLD ${holdSec}s</text>
    `;
  } else if (shape === 'wave') {
    svgPath = `
      <path d="M40 140 Q105 40 170 140 T300 140 T440 140" fill="none" stroke="${P.sky}" stroke-width="16" stroke-linecap="round" opacity="0.26"/>
      <path d="M40 140 Q105 40 170 140 T300 140 T440 140" fill="none" stroke="${P.navy}" stroke-width="3" stroke-dasharray="8,6"/>
      <circle cx="40" cy="140" r="9" fill="${P.teal}"/>
      <circle cx="440" cy="140" r="9" fill="${P.coral}"/>
      <text x="105" y="70" text-anchor="middle" font-size="11" font-weight="800" fill="${P.teal}">BREATHE IN (${inhaleSec}s)</text>
      <text x="235" y="175" text-anchor="middle" font-size="11" font-weight="800" fill="${P.coral}">WHOOSH OUT (${exhaleSec}s)</text>
      <text x="365" y="70" text-anchor="middle" font-size="11" font-weight="800" fill="${P.teal}">BREATHE IN (${inhaleSec}s)</text>
    `;
  } else {
    // Starfish / Triangle-Mountain
    svgPath = `
      <polygon points="240,28 380,175 100,175" fill="none" stroke="${P.lavender}" stroke-width="14" stroke-linejoin="round" opacity="0.25"/>
      <polygon points="240,28 380,175 100,175" fill="none" stroke="${P.navy}" stroke-width="3" stroke-dasharray="8,6"/>
      <circle cx="100" cy="175" r="9" fill="${P.teal}"/>
      <text x="150" y="96" text-anchor="end" font-size="11" font-weight="800" fill="${P.teal}">CLIMB UP: IN ${inhaleSec}s ↗</text>
      <text x="330" y="96" font-size="11" font-weight="800" fill="${P.coral}">↘ SLIDE DOWN: OUT ${exhaleSec}s</text>
      <text x="240" y="196" text-anchor="middle" font-size="11" font-weight="800" fill="${P.lavender}">← REST &amp; SMILE (${holdSec}s)</text>
    `;
  }

  const html = `
    <div class="eq-box breath-box">
      <div class="sub-label">SOMATIC CALM TRAIL — <strong>${esc(title)}</strong>: Trace slowly with your finger 3 times!</div>
      <svg viewBox="0 0 480 210" class="breath-svg">
        <rect width="480" height="210" rx="12" fill="#FFFDF9" stroke="#E2D9C8" stroke-width="1.5"/>
        ${svgPath}
      </svg>
      <div class="breath-rounds">
        <span>Round 1: ☐</span>
        <span>Round 2: ☐</span>
        <span>Round 3: ☐</span>
        <span class="breath-cue">${esc(cue)}</span>
      </div>
    </div>
  `;
  return { html, answer: `Completed 3 slow ${title} breath rounds (${inhaleSec}s in / ${exhaleSec}s out)` };
}

// ============================================================================
// 4. BEDTIME WORRY-MONSTER SHRINKER
// ============================================================================
export function renderWorryVault({ thoughts, braveMantra }) {
  // thoughts: array of 4 { text, kind: 'real' | 'monster' }
  const html = `
    <div class="eq-box worry-box">
      <div class="sub-label">BEDTIME BRAIN CLEAN-UP: Draw a line from each thought to the right jar!</div>
      <div class="worry-split">
        <div class="worry-list">
          ${thoughts
            .map(
              (t, i) => `
            <div class="worry-card">
              <span class="w-num">#${i + 1}</span>
              <span>${esc(t.text)}</span>
            </div>`
            )
            .join('')}
        </div>
        <div class="worry-jars">
          <div class="jar-card" style="border-color:${P.teal};background:#F0FDF9;">
            <strong>✅ REAL PROBLEM</strong>
            <span>(We can solve or check it in 10 seconds!)</span>
          </div>
          <div class="jar-card" style="border-color:${P.lavender};background:#F8F4FC;">
            <strong>👾 SNEAKY WORRY MONSTER</strong>
            <span>(A dramatic bedtime lie—lock it in the jar!)</span>
          </div>
        </div>
      </div>
      <div class="yet-upgrade-banner" style="margin-top:8px;">
        <strong>COZY NIGHTTIME SHIELD THOUGHT:</strong> “${esc(braveMantra)}”
      </div>
    </div>
  `;
  const ans = thoughts.map((t, i) => `#${i + 1}=${t.kind === 'real' ? 'Real' : 'Monster'}`).join(', ');
  return { html, answer: ans };
}

// ============================================================================
// 5. EMPATHY SOCIAL DETECTIVE
// ============================================================================
export function renderEmpathyDetective({ scene, charA, charB, feelingA, feelingB, kindOptions, bestIdx }) {
  const letters = ['A', 'B', 'C'];
  const html = `
    <div class="eq-box empathy-box">
      <div class="eq-scenario-pill"><strong>PLAYGROUND CASE:</strong> ${esc(scene)}</div>
      <div class="emp-chars">
        <div class="emp-card">
          <div class="emp-name" style="color:${P.coral};">${esc(charA)}'s Heart Feels:</div>
          <div class="emp-blank">______________________</div>
        </div>
        <div class="emp-card">
          <div class="emp-name" style="color:${P.sky};">${esc(charB)}'s Heart Feels:</div>
          <div class="emp-blank">______________________</div>
        </div>
      </div>
      <div class="sub-label" style="margin-top:8px;">CIRCLE THE KIND SUPERPOWER MOVE:</div>
      <div class="emp-opts">
        ${kindOptions
          .map(
            (opt, i) => `
          <div class="emp-opt">
            <span class="opt-circle">${letters[i]}</span>
            <span>${esc(opt)}</span>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `;
  return {
    html,
    answer: `${charA}: ${feelingA}; ${charB}: ${feelingB}; Best move: ${letters[bestIdx]} (${kindOptions[bestIdx]})`,
  };
}

// ============================================================================
// 6. TINY PROBLEM VS. GIANT PROBLEM REACTION METER
// ============================================================================
export function renderTriggerScale({ problems }) {
  // problems: array of 4 { text, size: 1..5 }
  const html = `
    <div class="eq-box scale-box">
      <div class="sub-label">PROBLEM SIZE DETECTIVE: Circle 1 (Glitch) to 5 (Emergency) so your reaction matches the problem!</div>
      <div class="prob-list">
        ${problems
          .map(
            (p, idx) => `
          <div class="prob-row">
            <div class="prob-text"><strong>#${idx + 1}:</strong> ${esc(p.text)}</div>
            <div class="prob-nums">
              ${[1, 2, 3, 4, 5].map((n) => `<span class="p-num">${n}</span>`).join('')}
            </div>
          </div>`
          )
          .join('')}
      </div>
      <div class="scale-legend">
        <span><strong>1–2:</strong> Tiny Glitch (Deep breath &amp; fix it!)</span>
        <span><strong>3:</strong> Medium Bump (Ask for help!)</span>
        <span><strong>4–5:</strong> Big Emergency (Get grown-up!)</span>
      </div>
    </div>
  `;
  const ans = problems.map((p, i) => `#${i + 1}=Size ${p.size}`).join(', ');
  return { html, answer: ans };
}

// ============================================================================
// 7. INNER CRITIC -> INNER COACH SECRET DECODER
// ============================================================================
const EQ_ICONS = [
  (c) => `<path d="M12 20s-7.5-4.8-7.5-10a4.2 4.2 0 0 1 7.5-2.6A4.2 4.2 0 0 1 19.5 10c0 5.2-7.5 10-7.5 10z" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<polygon points="12,2 15,9 22,9 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9 9,9" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<circle cx="12" cy="12" r="7" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<path d="M15 3a9 9 0 1 0 6 15.6A7.5 7.5 0 0 1 15 3z" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<polygon points="12,3 21,20 3,20" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<polygon points="12,2 21,12 12,22 3,12" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<path d="M6 18h12a4 4 0 0 0 .5-7.9A5.5 5.5 0 0 0 8 9a4.5 4.5 0 0 0-2 9z" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<polygon points="12,2 20,7 20,17 12,22 4,17 4,7" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<polygon points="3,18 4,7 9,12 12,5 15,12 20,7 21,18" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15zm0 0l7-7" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<polygon points="13,2 5,13 11,13 9,22 19,10 13,10" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<rect x="4" y="4" width="16" height="16" rx="3" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
];
const EQ_COLORS = [P.coral, P.gold, P.teal, P.lavender, P.sky];

export function renderSelfTalkDecoder({ seed, criticLine, coachPhrase }) {
  const rng = mulberry32(seed);
  const clean = coachPhrase.toUpperCase();
  const letters = [...new Set(clean.replace(/[^A-Z]/g, '').split(''))].sort();

  const pool = [...EQ_ICONS].sort(() => rng() - 0.5);
  const map = {};
  letters.forEach((ch, idx) => {
    const svg = `<svg viewBox="0 0 24 24" width="20" height="20">${pool[idx % pool.length](EQ_COLORS[idx % EQ_COLORS.length])}</svg>`;
    map[ch] = svg;
  });

  const legend = letters
    .map((ch) => `<div class="cipher-key-item">${map[ch]}<span class="cipher-letter">${ch}</span></div>`)
    .join('');

  const words = clean.split(' ').map((w) => {
    const chars = w
      .split('')
      .map((ch) => `<div class="cipher-cell"><div class="cipher-sym">${map[ch]}</div><div class="cipher-blank"></div></div>`)
      .join('');
    return `<div class="cipher-word">${chars}</div>`;
  });

  const html = `
    <div class="eq-box selftalk-box">
      <div class="critic-strip">🚫 <strong>MEAN INNER CRITIC SAYS:</strong> “${esc(criticLine)}”</div>
      <div class="sub-label">DECODE WHAT YOUR KIND <u>INNER COACH</u> SAYS BACK:</div>
      <div class="cipher-legend">${legend}</div>
      <div class="cipher-phrase">${words.join('')}</div>
    </div>
  `;
  return { html, answer: clean };
}

// ============================================================================
// 8. CALM-DOWN MENU WHEEL
// ============================================================================
export function renderCalmKitWheel({ triggerName, tools }) {
  // tools: 6 calm-down options around a wheel
  const cx = 135;
  const cy = 115;
  const r = 102;
  const fills = ['#FCE7DF', '#FEF3C7', '#E6F5F0', '#EDE9FE', '#E0F2FE', '#FDF2F8'];
  let slices = '';
  for (let i = 0; i < 6; i++) {
    const a1 = (i * 60 - 90) * (Math.PI / 180);
    const a2 = ((i + 1) * 60 - 90) * (Math.PI / 180);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const mid = ((i * 60 + 30) - 90) * (Math.PI / 180);
    const tx = cx + r * 0.65 * Math.cos(mid);
    const ty = cy + r * 0.65 * Math.sin(mid);
    const words = String(tools[i]).split(' ');
    const line1 = words.slice(0, Math.ceil(words.length / 2)).join(' ');
    const line2 = words.slice(Math.ceil(words.length / 2)).join(' ');
    const labelSvg = line2
      ? `<text x="${tx.toFixed(1)}" y="${(ty - 4).toFixed(1)}" text-anchor="middle" font-size="8.2" font-weight="800" fill="${P.navy}"><tspan x="${tx.toFixed(1)}" dy="0">${esc(line1)}</tspan><tspan x="${tx.toFixed(1)}" dy="10">${esc(line2)}</tspan></text>`
      : `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-size="8.4" font-weight="800" fill="${P.navy}">${esc(line1)}</text>`;
    slices += `
      <path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 0,1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${fills[i]}" stroke="${P.navy}" stroke-width="1.8"/>
      ${labelSvg}
    `;
  }

  const html = `
    <div class="eq-box wheel-box">
      <div class="wheel-split">
        <svg viewBox="0 0 270 230" class="wheel-svg">
          ${slices}
          <circle cx="${cx}" cy="${cy}" r="23" fill="#FFFFFF" stroke="${P.navy}" stroke-width="2"/>
          <text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle" font-size="8.5" font-weight="900" fill="${P.coral}">CALM</text>
        </svg>
        <div class="wheel-plan">
          <div class="sub-label">WHEN "${esc(triggerName.toUpperCase())}" HAPPENS:</div>
          <p class="mini-note">Color your <strong>TOP 3</strong> favorite calm slices on the wheel, then write your #1 emergency move below!</p>
          <div class="plan-card">
            <div>1st Choice: <span class="inline-blank"></span></div>
            <div>2nd Choice: <span class="inline-blank"></span></div>
            <div>3rd Choice: <span class="inline-blank"></span></div>
          </div>
        </div>
      </div>
    </div>
  `;
  return { html, answer: `Top calm choices from: ${tools.join(', ')}` };
}

// ============================================================================
// 9. BRAVE HEART CONFIDENCE LADDER
// ============================================================================
export function renderBraveLadder({ fearGoal, rungs }) {
  // rungs: array of 4 ascending steps [easiest -> boldest]
  const html = `
    <div class="eq-box ladder-box">
      <div class="sub-label">COURAGE CLIMB: Check each tiny step on your way to <strong>${esc(fearGoal.toUpperCase())}</strong>!</div>
      <div class="ladder-wrap">
        <div class="ladder-rung rung-4"><span class="r-badge" style="background:${P.gold};color:${P.navy};">STEP 4 (HERO!)</span><span>${esc(rungs[3])}</span><span class="chk-mini"></span></div>
        <div class="ladder-rung rung-3"><span class="r-badge" style="background:${P.coral};">STEP 3</span><span>${esc(rungs[2])}</span><span class="chk-mini"></span></div>
        <div class="ladder-rung rung-2"><span class="r-badge" style="background:${P.sky};">STEP 2</span><span>${esc(rungs[1])}</span><span class="chk-mini"></span></div>
        <div class="ladder-rung rung-1"><span class="r-badge" style="background:${P.teal};">STEP 1 (EASY!)</span><span>${esc(rungs[0])}</span><span class="chk-mini"></span></div>
      </div>
    </div>
  `;
  return { html, answer: `4-step ladder toward: ${fearGoal}` };
}

// ============================================================================
// 10. BEDTIME CONSTELLATION & 3-GOOD-THINGS
// ============================================================================
export function renderGratitudeStars({ starName, pts }) {
  // pts: array of [x, y] pairs for connect-the-dots 1..N
  const dots = pts
    .map(
      ([x, y], i) => `
      <circle cx="${x}" cy="${y}" r="4.5" fill="${P.gold}" stroke="${P.navy}" stroke-width="1.4"/>
      <text x="${x + 7}" y="${y - 5}" font-size="9.5" font-weight="900" fill="#FFF8E6">${i + 1}</text>`
    )
    .join('');

  const html = `
    <div class="eq-box star-box">
      <div class="star-split">
        <div class="star-canvas-wrap">
          <div class="sub-label">CONNECT STARS 1→${pts.length} (${esc(starName.toUpperCase())}):</div>
          <svg viewBox="0 0 210 185" class="night-svg">
            <rect width="210" height="185" rx="12" fill="#1E293B"/>
            <circle cx="28" cy="24" r="1.5" fill="#FFF" opacity="0.6"/>
            <circle cx="182" cy="30" r="1.8" fill="#FFF" opacity="0.7"/>
            <circle cx="170" cy="155" r="1.4" fill="#FFF" opacity="0.5"/>
            <circle cx="34" cy="150" r="1.6" fill="#FFF" opacity="0.5"/>
            ${dots}
          </svg>
        </div>
        <div class="grat-lines">
          <div class="sub-label">BEDTIME BRAIN-LOCK (CALMS NIGHTTIME WORRIES):</div>
          <div class="g-item">1. Today I felt proud when: <span class="write-line-full"></span></div>
          <div class="g-item">2. Someone kind to me today: <span class="write-line-full"></span></div>
          <div class="g-item">3. One mistake I forgive myself for: <span class="write-line-full"></span></div>
        </div>
      </div>
    </div>
  `;
  return { html, answer: `Connect dots 1-${pts.length} reveals ${starName} + 3 bedtime gratitude reflections` };
}
