// Deterministic SVG & Interactive Puzzle Engines for "60 Days of Brain Gains"
// Every engine returns { html, answer } so the Parent Quick-Peek Answer Key is 100% verified.

const PALETTE = {
  navy: '#1E293B',
  coral: '#E07A5F',
  gold: '#E9B44C',
  teal: '#3D8B7D',
  berry: '#8E5572',
  sky: '#4A90E2',
  cream: '#FDFBF6',
  sand: '#EFE9DD',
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

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ============================================================================
// 1. MAZE ENGINE (Recursive Backtracker + Shortest BFS Path Verification)
// ============================================================================
export function renderMazePuzzle({ seed, cols, rows, startLabel, endLabel, themeColor = PALETTE.teal }) {
  const rng = mulberry32(seed);
  // Grid cells: walls [N, E, S, W]
  const grid = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({ visited: false, walls: [true, true, true, true] }))
  );

  const dirs = [
    [0, -1, 0, 2], // N
    [1, 0, 1, 3],  // E
    [0, 1, 2, 0],  // S
    [-1, 0, 3, 1], // W
  ];

  const stack = [[0, 0]];
  grid[0][0].visited = true;
  while (stack.length > 0) {
    const [cx, cy] = stack[stack.length - 1];
    const neighbors = [];
    for (const [dx, dy, w1, w2] of dirs) {
      const nx = cx + dx;
      const ny = cy + dy;
      if (nx >= 0 && nx < cols && ny >= 0 && ny < rows && !grid[ny][nx].visited) {
        neighbors.push([nx, ny, w1, w2]);
      }
    }
    if (neighbors.length === 0) {
      stack.pop();
    } else {
      const [nx, ny, w1, w2] = neighbors[Math.floor(rng() * neighbors.length)];
      grid[cy][cx].walls[w1] = false;
      grid[ny][nx].walls[w2] = false;
      grid[ny][nx].visited = true;
      stack.push([nx, ny]);
    }
  }

  // BFS for exact path length & checkpoint direction summary
  const queue = [[[0, 0]]];
  const seen = Array.from({ length: rows }, () => Array(cols).fill(false));
  seen[0][0] = true;
  let solutionPath = [];
  while (queue.length > 0) {
    const path = queue.shift();
    const [cx, cy] = path[path.length - 1];
    if (cx === cols - 1 && cy === rows - 1) {
      solutionPath = path;
      break;
    }
    for (const [dx, dy, w1] of dirs) {
      if (!grid[cy][cx].walls[w1]) {
        const nx = cx + dx;
        const ny = cy + dy;
        if (!seen[ny][nx]) {
          seen[ny][nx] = true;
          queue.push([...path, [nx, ny]]);
        }
      }
    }
  }

  const maxW = 540;
  const maxH = 260;
  const cell = Math.floor(Math.min(maxW / cols, maxH / rows));
  const w = cols * cell;
  const h = rows * cell;
  const pad = 26;

  let wallsSvg = '';
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const x1 = pad + x * cell;
      const y1 = pad + y * cell;
      const x2 = x1 + cell;
      const y2 = y1 + cell;
      const [N, E, S, W] = grid[y][x].walls;
      // Leave entry at top-left (west wall open) and exit at bottom-right (east wall open)
      if (N) wallsSvg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y1}" />`;
      if (E && !(x === cols - 1 && y === rows - 1)) wallsSvg += `<line x1="${x2}" y1="${y1}" x2="${x2}" y2="${y2}" />`;
      if (S) wallsSvg += `<line x1="${x1}" y1="${y2}" x2="${x2}" y2="${y2}" />`;
      if (W && !(x === 0 && y === 0)) wallsSvg += `<line x1="${x1}" y1="${y1}" x2="${x1}" y2="${y2}" />`;
    }
  }

  // Subtle decorative path dots inside cells for visual warmth
  const startCx = pad + cell * 0.5;
  const startCy = pad + cell * 0.5;
  const endCx = pad + (cols - 0.5) * cell;
  const endCy = pad + (rows - 0.5) * cell;

  // Compress path turns for parent answer hint
  const turns = [];
  for (let i = 1; i < solutionPath.length; i++) {
    const dx = solutionPath[i][0] - solutionPath[i - 1][0];
    const dy = solutionPath[i][1] - solutionPath[i - 1][1];
    const dir = dx === 1 ? 'R' : dx === -1 ? 'L' : dy === 1 ? 'D' : 'U';
    if (turns.length && turns[turns.length - 1].dir === dir) {
      turns[turns.length - 1].n++;
    } else {
      turns.push({ dir, n: 1 });
    }
  }
  const dirSummary = turns.map((t) => `${t.dir}${t.n}`).join(' ');

  const html = `
    <div class="puzzle-box maze-box">
      <div class="maze-badges">
        <span class="pill-badge" style="background:${themeColor};color:#fff;">START: ${escapeHtml(startLabel)}</span>
        <span class="maze-tip">Use a pencil first—dead ends build brain muscles!</span>
        <span class="pill-badge" style="background:${PALETTE.coral};color:#fff;">FINISH: ${escapeHtml(endLabel)}</span>
      </div>
      <svg viewBox="0 0 ${w + pad * 2} ${h + pad * 2}" class="maze-svg" aria-label="Maze">
        <rect x="${pad}" y="${pad}" width="${w}" height="${h}" rx="6" fill="#FFFFFF" />
        <g stroke="${PALETTE.navy}" stroke-width="${cols > 10 ? 2.6 : 3.2}" stroke-linecap="round">
          ${wallsSvg}
        </g>
        <circle cx="${startCx}" cy="${startCy}" r="${Math.max(6, cell * 0.28)}" fill="${themeColor}" />
        <text x="${pad - 6}" y="${startCy + 4}" text-anchor="end" font-size="11" font-weight="800" fill="${themeColor}">IN</text>
        <polygon points="${endCx},${endCy - cell * 0.28} ${endCx + cell * 0.28},${endCy} ${endCx},${endCy + cell * 0.28} ${endCx - cell * 0.28},${endCy}" fill="${PALETTE.coral}" />
        <text x="${pad + w + 6}" y="${endCy + 4}" text-anchor="start" font-size="11" font-weight="800" fill="${PALETTE.coral}">OUT</text>
      </svg>
    </div>
  `;

  return {
    html,
    answer: `${solutionPath.length - 1}-step path (${dirSummary})`,
  };
}

// ============================================================================
// 2. SECRET AGENT CIPHER ENGINE
// ============================================================================
const CIPHER_ICONS = [
  { name: 'Star', svg: (c) => `<polygon points="12,2 15,9 22,9 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9 9,9" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.3"/>` },
  { name: 'Moon', svg: (c) => `<path d="M15 3a9 9 0 1 0 6 15.6A7.5 7.5 0 0 1 15 3z" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.3"/>` },
  { name: 'Heart', svg: (c) => `<path d="M12 20s-7.5-4.8-7.5-10a4.2 4.2 0 0 1 7.5-2.6A4.2 4.2 0 0 1 19.5 10c0 5.2-7.5 10-7.5 10z" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.3"/>` },
  { name: 'Bolt', svg: (c) => `<polygon points="13,2 5,13 11,13 9,22 19,10 13,10" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.3"/>` },
  { name: 'Crown', svg: (c) => `<polygon points="3,18 4,7 9,12 12,5 15,12 20,7 21,18" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.3"/>` },
  { name: 'Leaf', svg: (c) => `<path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15zm0 0l7-7" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.3"/>` },
  { name: 'Diamond', svg: (c) => `<polygon points="12,2 21,12 12,22 3,12" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.3"/>` },
  { name: 'Sun', svg: (c) => `<circle cx="12" cy="12" r="5" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.3"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19" stroke="${PALETTE.navy}" stroke-width="1.5" stroke-linecap="round"/>` },
  { name: 'Triangle', svg: (c) => `<polygon points="12,3 21,20 3,20" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.3"/>` },
  { name: 'Cloud', svg: (c) => `<path d="M6 18h12a4 4 0 0 0 .5-7.9A5.5 5.5 0 0 0 8 9a4.5 4.5 0 0 0-2 9z" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.3"/>` },
  { name: 'Hex', svg: (c) => `<polygon points="12,2 20,7 20,17 12,22 4,17 4,7" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.3"/>` },
  { name: 'Flag', svg: (c) => `<path d="M6 21V4m0 0h12l-2.5 4L18 12H6" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.5" stroke-linecap="round"/>` },
  { name: 'Drop', svg: (c) => `<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 1 1-13 0C5.5 10 12 3 12 3z" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.3"/>` },
  { name: 'Clover', svg: (c) => `<circle cx="9" cy="9" r="4" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.2"/><circle cx="15" cy="9" r="4" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.2"/><circle cx="12" cy="14" r="4" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.2"/><line x1="12" y1="18" x2="12" y2="22" stroke="${PALETTE.navy}" stroke-width="1.5"/>` },
  { name: 'Bell', svg: (c) => `<path d="M18 16H6l1.5-2.5V10a4.5 4.5 0 0 1 9 0v3.5L18 16zm-7.5 2a1.5 1.5 0 0 0 3 0" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.3"/>` },
  { name: 'Spiral', svg: (c) => `<circle cx="12" cy="12" r="8.5" fill="${c}" stroke="${PALETTE.navy}" stroke-width="1.3"/><path d="M12 12a1.5 1.5 0 1 1 2 1.4 3.5 3.5 0 1 1-4-3.4 5.5 5.5 0 1 1 6 5.5" fill="none" stroke="${PALETTE.navy}" stroke-width="1.3"/>` },
];

const ICON_COLORS = [PALETTE.gold, PALETTE.coral, PALETTE.teal, PALETTE.sky, PALETTE.berry, '#84A98C'];

export function renderCipherPuzzle({ seed, phrase, clueLabel }) {
  const rng = mulberry32(seed);
  const cleanPhrase = phrase.toUpperCase();
  const letters = [...new Set(cleanPhrase.replace(/[^A-Z]/g, '').split(''))];

  // Add 2–3 decoy letters so kids actually inspect the legend
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const unused = alphabet.filter((ch) => !letters.includes(ch));
  const decoys = [];
  while (decoys.length < 3 && unused.length > 0 && letters.length + decoys.length < 15) {
    const idx = Math.floor(rng() * unused.length);
    decoys.push(unused.splice(idx, 1)[0]);
  }
  const legendLetters = [...letters, ...decoys].sort();

  // Shuffle icons deterministically
  const iconPool = [...CIPHER_ICONS];
  for (let i = iconPool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [iconPool[i], iconPool[j]] = [iconPool[j], iconPool[i]];
  }

  const map = {};
  legendLetters.forEach((ch, idx) => {
    const icon = iconPool[idx % iconPool.length];
    const color = ICON_COLORS[idx % ICON_COLORS.length];
    map[ch] = `<svg viewBox="0 0 24 24" width="22" height="22">${icon.svg(color)}</svg>`;
  });

  const legendHtml = legendLetters
    .map(
      (ch) => `
      <div class="cipher-key-item">
        ${map[ch]}
        <span class="cipher-letter">${ch}</span>
      </div>`
    )
    .join('');

  const words = cleanPhrase.split(' ');
  const phraseHtml = words
    .map((word) => {
      const chars = word
        .split('')
        .map((ch) => {
          if (!/[A-Z]/.test(ch)) {
            return `<div class="cipher-punct">${escapeHtml(ch)}</div>`;
          }
          return `
            <div class="cipher-cell">
              <div class="cipher-sym">${map[ch]}</div>
              <div class="cipher-blank"></div>
            </div>`;
        })
        .join('');
      return `<div class="cipher-word">${chars}</div>`;
    })
    .join('');

  const html = `
    <div class="puzzle-box cipher-box">
      <div class="sub-label">DECODER KEY (${escapeHtml(clueLabel || 'Match each symbol to its letter')}):</div>
      <div class="cipher-legend">${legendHtml}</div>
      <div class="sub-label" style="margin-top:8px;">CRACK THE SECRET MESSAGE:</div>
      <div class="cipher-phrase">${phraseHtml}</div>
    </div>
  `;
  return { html, answer: cleanPhrase };
}

// ============================================================================
// 3. STROOP & OPPOSITE-BRAIN INHIBITORY CONTROL ENGINE
// ============================================================================
export function renderStroopPuzzle({ seed, variant, target }) {
  const rng = mulberry32(seed);

  if (variant === 'color-word') {
    const colors = [
      { name: 'RED', hex: '#D94E41' },
      { name: 'BLUE', hex: '#2B6CB0' },
      { name: 'GREEN', hex: '#2F855A' },
      { name: 'GOLD', hex: '#D69E2E' },
      { name: 'PURPLE', hex: '#7B4B94' },
    ];
    const items = [];
    let targetCount = 0;
    const matchPositions = [];
    for (let i = 0; i < 12; i++) {
      const wordObj = colors[Math.floor(rng() * colors.length)];
      // Ensure most are mismatches (Stroop conflict!)
      let inkObj = colors[Math.floor(rng() * colors.length)];
      if (i % 3 !== 0 && inkObj.name === wordObj.name) {
        inkObj = colors[(colors.indexOf(wordObj) + 1) % colors.length];
      }
      if (inkObj.name === target) {
        targetCount++;
        matchPositions.push(i + 1);
      }
      items.push({ word: wordObj.name, ink: inkObj.hex, inkName: inkObj.name, num: i + 1 });
    }
    // Guarantee at least 2 targets
    if (targetCount < 2) {
      const tObj = colors.find((c) => c.name === target) || colors[0];
      items[2].ink = tObj.hex;
      items[2].inkName = tObj.name;
      items[7].ink = tObj.hex;
      items[7].inkName = tObj.name;
    }
    const finalPositions = items.filter((x) => x.inkName === target).map((x) => x.num);

    const grid = items
      .map(
        (it) => `
      <div class="stroop-card">
        <span class="stroop-num">#${it.num}</span>
        <span class="stroop-word" style="color:${it.ink};">${it.word}</span>
        <span class="stroop-circle-hint">○</span>
      </div>`
      )
      .join('');

    const html = `
      <div class="puzzle-box stroop-box">
        <div class="stroop-rule-banner">
          <strong>BRAIN TRAP RULE:</strong> Out loud, say the <u>COLOR OF THE INK</u> (ignore what the word reads!).
          Then <strong>CIRCLE</strong> every card whose INK COLOR is <strong>${escapeHtml(target)}</strong>!
        </div>
        <div class="stroop-grid">${grid}</div>
        <div class="stroop-footer-q">Total ${escapeHtml(target)} ink cards I found: <span class="inline-blank"></span></div>
      </div>
    `;
    return {
      html,
      answer: `${finalPositions.length} cards (#${finalPositions.join(', #')})`,
    };
  }

  if (variant === 'size-number') {
    const pairs = [];
    const answers = [];
    for (let i = 0; i < 8; i++) {
      let a = Math.floor(rng() * 8) + 2;
      let b = Math.floor(rng() * 8) + 2;
      if (a === b) b = (a % 9) + 1;
      const bigVal = Math.max(a, b);
      // Make the SMALLER number look GIANT to create cognitive interference
      const leftIsBigVal = rng() > 0.5;
      const leftVal = leftIsBigVal ? bigVal : Math.min(a, b);
      const rightVal = leftIsBigVal ? Math.min(a, b) : bigVal;
      const leftSize = leftIsBigVal ? 14 : 34;
      const rightSize = leftIsBigVal ? 34 : 14;
      pairs.push({ leftVal, rightVal, leftSize, rightSize, idx: i + 1 });
      answers.push(`#${i + 1}: ${bigVal}`);
    }
    const html = `
      <div class="puzzle-box stroop-box">
        <div class="stroop-rule-banner">
          <strong>DON'T GET FOOLED!</strong> Circle the number with the <strong>BIGGER VALUE</strong>—even when it looks tiny!
        </div>
        <div class="size-pair-grid">
          ${pairs
            .map(
              (p) => `
            <div class="size-pair-card">
              <span class="stroop-num">#${p.idx}</span>
              <div class="size-nums">
                <span style="font-size:${p.leftSize}px;font-weight:900;color:${PALETTE.navy}">${p.leftVal}</span>
                <span class="vs-dot">vs</span>
                <span style="font-size:${p.rightSize}px;font-weight:900;color:${PALETTE.coral}">${p.rightVal}</span>
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>
    `;
    return { html, answer: answers.join(' | ') };
  }

  // Default: opposite-arrows
  const arrows = ['↑', '↓', '←', '→'];
  const opp = { '↑': '↓', '↓': '↑', '←': '→', '→': '←' };
  const seq = Array.from({ length: 8 }, () => arrows[Math.floor(rng() * arrows.length)]);
  const html = `
    <div class="puzzle-box stroop-box">
      <div class="stroop-rule-banner">
        <strong>OPPOSITE-DAY ROBOTS:</strong> Draw the <strong>OPPOSITE</strong> arrow in every blank box below! (Up ↔ Down, Left ↔ Right)
      </div>
      <div class="opp-arrow-grid">
        ${seq
          .map(
            (ar, idx) => `
          <div class="opp-col">
            <div class="opp-top"><span class="opp-idx">${idx + 1}</span>${ar}</div>
            <div class="opp-blank"></div>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `;
  return { html, answer: seq.map((a) => opp[a]).join(' ') };
}

// ============================================================================
// 4. MIRROR SYMMETRY PIXEL-GRID ENGINE
// ============================================================================
export function renderMirrorPuzzle({ title, gridSize, leftHalfRows, fillColor = PALETTE.sky }) {
  // leftHalfRows: array of strings of length gridSize/2 using '#' for filled and '.' for empty
  const half = gridSize / 2;
  const cell = Math.floor(210 / gridSize);
  const w = gridSize * cell;
  const h = gridSize * cell;
  const pad = 18;

  let rects = '';
  const mirrorCoords = [];
  for (let r = 0; r < gridSize; r++) {
    const rowStr = leftHalfRows[r] || '.'.repeat(half);
    for (let c = 0; c < gridSize; c++) {
      const isLeft = c < half;
      const filled = isLeft && rowStr[c] === '#';
      if (!isLeft && rowStr[gridSize - 1 - c] === '#') {
        mirrorCoords.push(`R${r + 1}C${c + 1}`);
      }
      rects += `<rect x="${pad + c * cell}" y="${pad + r * cell}" width="${cell}" height="${cell}" fill="${filled ? fillColor : '#FFFFFF'}" stroke="#CBD5E1" stroke-width="1.2" />`;
    }
  }
  const midX = pad + half * cell;

  const html = `
    <div class="puzzle-box mirror-box">
      <div class="mirror-layout">
        <div class="mirror-explain">
          <div class="sub-label">SYMMETRY CHALLENGE: <strong>${escapeHtml(title)}</strong></div>
          <p class="mini-note">Pretend the red dashed line is a mirror! Count the squares on the left side and color the exact matching squares on the right side.</p>
          <div class="mirror-tip-pill">Tip: Check one row at a time from top to bottom!</div>
        </div>
        <svg viewBox="0 0 ${w + pad * 2} ${h + pad * 2}" class="mirror-svg">
          ${rects}
          <rect x="${pad}" y="${pad}" width="${w}" height="${h}" fill="none" stroke="${PALETTE.navy}" stroke-width="2.2" />
          <line x1="${midX}" y1="${pad - 8}" x2="${midX}" y2="${pad + h + 8}" stroke="${PALETTE.coral}" stroke-width="3" stroke-dasharray="6,4" />
        </svg>
      </div>
    </div>
  `;
  return {
    html,
    answer: `Mirror cells on right (${mirrorCoords.length} squares): ${mirrorCoords.slice(0, 8).join(', ')}${mirrorCoords.length > 8 ? '...' : ''}`,
  };
}

// ============================================================================
// 5. DEDUCTIVE LOGIC GRID ENGINE
// ============================================================================
export function renderLogicGridPuzzle({ title, people, items, clues, solutionPairs }) {
  // people: ['Mia','Leo','Sam'], items: ['Rocket','Dino','Robot'], solutionPairs: { Mia:'Dino', ... }
  const cols = items.length;
  const rows = people.length;

  const headerCells = items.map((it) => `<th>${escapeHtml(it)}</th>`).join('');
  const bodyRows = people
    .map(
      (p) => `
      <tr>
        <td class="logic-row-head">${escapeHtml(p)}</td>
        ${items.map(() => `<td class="logic-cell"></td>`).join('')}
      </tr>`
    )
    .join('');

  const clueHtml = clues.map((c, idx) => `<li><strong>Clue ${idx + 1}:</strong> ${escapeHtml(c)}</li>`).join('');
  const writeLines = people
    .map((p) => `<div class="logic-match-line"><strong>${escapeHtml(p)}</strong> → <span class="inline-blank"></span></div>`)
    .join('');

  const html = `
    <div class="puzzle-box logic-box">
      <div class="sub-label">DETECTIVE CASE: <strong>${escapeHtml(title)}</strong> (Mark ✗ for NO and ✓ for YES!)</div>
      <div class="logic-split">
        <div class="logic-clues">
          <ul>${clueHtml}</ul>
          <div class="logic-write-area">${writeLines}</div>
        </div>
        <table class="logic-table">
          <thead><tr><th></th>${headerCells}</tr></thead>
          <tbody>${bodyRows}</tbody>
        </table>
      </div>
    </div>
  `;
  const ansText = Object.entries(solutionPairs)
    .map(([k, v]) => `${k}=${v}`)
    .join(', ');
  return { html, answer: ansText };
}

// ============================================================================
// 6. PATTERN MATRIX & RULE-SWITCH ENGINE
// ============================================================================
function drawShapeSvg(shape, color, count = 1, rot = 0, size = 44) {
  const cx = size / 2;
  const cy = size / 2;
  const single = (ox, oy, r) => {
    if (shape === 'circle') return `<circle cx="${ox}" cy="${oy}" r="${r}" fill="${color}" stroke="${PALETTE.navy}" stroke-width="1.5"/>`;
    if (shape === 'square') return `<rect x="${ox - r}" y="${oy - r}" width="${r * 2}" height="${r * 2}" rx="2" fill="${color}" stroke="${PALETTE.navy}" stroke-width="1.5"/>`;
    if (shape === 'triangle') return `<polygon points="${ox},${oy - r} ${ox + r},${oy + r} ${ox - r},${oy + r}" fill="${color}" stroke="${PALETTE.navy}" stroke-width="1.5"/>`;
    if (shape === 'diamond') return `<polygon points="${ox},${oy - r} ${ox + r},${oy} ${ox},${oy + r} ${ox - r},${oy}" fill="${color}" stroke="${PALETTE.navy}" stroke-width="1.5"/>`;
    if (shape === 'star') return `<polygon points="${ox},${oy - r} ${ox + r * 0.3},${oy - r * 0.3} ${ox + r},${oy - r * 0.2} ${ox + r * 0.45},${oy + r * 0.25} ${ox + r * 0.6},${oy + r} ${ox},${oy + r * 0.55} ${ox - r * 0.6},${oy + r} ${ox - r * 0.45},${oy + r * 0.25} ${ox - r},${oy - r * 0.2} ${ox - r * 0.3},${oy - r * 0.3}" fill="${color}" stroke="${PALETTE.navy}" stroke-width="1.4"/>`;
    return `<polygon points="${ox},${oy - r} ${ox + r * 0.85},${oy - r * 0.4} ${ox + r * 0.85},${oy + r * 0.4} ${ox},${oy + r} ${ox - r * 0.85},${oy + r * 0.4} ${ox - r * 0.85},${oy - r * 0.4}" fill="${color}" stroke="${PALETTE.navy}" stroke-width="1.5"/>`;
  };

  let inner = '';
  if (count === 1) inner = single(cx, cy, 13);
  else if (count === 2) inner = single(cx - 9, cy, 7.5) + single(cx + 9, cy, 7.5);
  else inner = single(cx, cy - 8, 6.2) + single(cx - 9, cy + 7, 6.2) + single(cx + 9, cy + 7, 6.2);

  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><g transform="rotate(${rot} ${cx} ${cy})">${inner}</g></svg>`;
}

export function renderMatrixPuzzle({ seed, mode = 'matrix' }) {
  const rng = mulberry32(seed);
  const shapes = ['circle', 'triangle', 'square', 'star', 'diamond', 'hex'];
  const colors = [
    { name: 'Coral', hex: PALETTE.coral },
    { name: 'Teal', hex: PALETTE.teal },
    { name: 'Gold', hex: PALETTE.gold },
    { name: 'Sky', hex: PALETTE.sky },
  ];

  // Pick 3 shapes & 3 colors
  const sPick = [...shapes].sort(() => rng() - 0.5).slice(0, 3);
  const cPick = [...colors].sort(() => rng() - 0.5).slice(0, 3);
  const counts = [1, 2, 3];

  // Row determines shape, Col determines color & count shift
  const cells = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const shape = sPick[r];
      const color = cPick[(r + c) % 3];
      const count = counts[c];
      cells.push({ shape, color, count });
    }
  }
  const target = cells[8]; // bottom-right

  // Build 3 distinct distractors + 1 correct option
  const options = [
    { ...target, isCorrect: true },
    { shape: sPick[0], color: target.color, count: target.count, isCorrect: false },
    { shape: target.shape, color: cPick[(2 + 1) % 3], count: target.count, isCorrect: false },
    { shape: target.shape, color: target.color, count: 2, isCorrect: false },
  ].sort(() => rng() - 0.5);

  const labels = ['A', 'B', 'C', 'D'];
  const correctLabel = labels[options.findIndex((o) => o.isCorrect)];

  const matrixHtml = cells
    .map((cell, idx) => {
      if (idx === 8) return `<div class="matrix-cell matrix-q">?</div>`;
      return `<div class="matrix-cell">${drawShapeSvg(cell.shape, cell.color.hex, cell.count)}</div>`;
    })
    .join('');

  const optionsHtml = options
    .map(
      (opt, idx) => `
      <div class="matrix-opt">
        <span class="opt-letter">${labels[idx]}</span>
        ${drawShapeSvg(opt.shape, opt.color.hex, opt.count)}
      </div>`
    )
    .join('');

  const html = `
    <div class="puzzle-box matrix-box">
      <div class="matrix-split">
        <div>
          <div class="sub-label">COMPLETE THE 3×3 BRAIN MATRIX:</div>
          <div class="matrix-grid">${matrixHtml}</div>
        </div>
        <div class="matrix-choices-col">
          <div class="sub-label">CIRCLE THE MISSING PIECE (?):</div>
          <div class="matrix-options">${optionsHtml}</div>
          <p class="mini-note">Hint: Watch how the <strong>shape</strong>, <strong>color</strong>, and <strong>number of shapes</strong> change across each row!</p>
        </div>
      </div>
    </div>
  `;
  return {
    html,
    answer: `Option ${correctLabel} (${target.count} ${target.color.name} ${target.shape}s)`,
  };
}

// ============================================================================
// 7. COORDINATE TREASURE MAP ENGINE
// ============================================================================
export function renderCoordsPuzzle({ seed, gridSize = 5, targetName = 'Golden Key' }) {
  const rng = mulberry32(seed);
  const cols = 'ABCDEF'.slice(0, gridSize).split('');
  const startX = Math.floor(rng() * gridSize);
  const startY = Math.floor(rng() * gridSize);

  const steps = [];
  let cx = startX;
  let cy = startY;
  const numMoves = gridSize === 5 ? 4 : 5;

  for (let i = 0; i < numMoves; i++) {
    const possible = [];
    if (cx > 0) possible.push({ dx: -1, dy: 0, label: 'West (←)' });
    if (cx < gridSize - 1) possible.push({ dx: 1, dy: 0, label: 'East (→)' });
    if (cy > 0) possible.push({ dx: 0, dy: -1, label: 'North (↑)' });
    if (cy < gridSize - 1) possible.push({ dx: 0, dy: 1, label: 'South (↓)' });

    const move = possible[Math.floor(rng() * possible.length)];
    const maxRun =
      move.dx === 1 ? gridSize - 1 - cx :
      move.dx === -1 ? cx :
      move.dy === 1 ? gridSize - 1 - cy : cy;
    const dist = Math.max(1, Math.min(2, maxRun));
    cx += move.dx * dist;
    cy += move.dy * dist;
    steps.push(`Move ${dist} square${dist > 1 ? 's' : ''} ${move.label}`);
  }

  const startCoord = `(${cols[startX]}, ${startY + 1})`;
  const endCoord = `(${cols[cx]}, ${cy + 1})`;

  // Place 3 decorative landmarks not on start or end
  const landmarks = ['⛰️', '🌲', '⛺', '🌋', '⛵', '🏰'];
  const decors = {};
  for (let k = 0; k < 3; k++) {
    const lx = Math.floor(rng() * gridSize);
    const ly = Math.floor(rng() * gridSize);
    if ((lx !== startX || ly !== startY) && (lx !== cx || ly !== cy)) {
      decors[`${lx},${ly}`] = landmarks[(seed + k) % landmarks.length];
    }
  }

  let table = `<table class="coord-table"><thead><tr><th></th>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>`;
  for (let r = 0; r < gridSize; r++) {
    table += `<tr><td class="coord-row-num">${r + 1}</td>`;
    for (let c = 0; c < gridSize; c++) {
      const isStart = c === startX && r === startY;
      const d = decors[`${c},${r}`] || '';
      table += `<td class="coord-cell">${isStart ? '<span class="start-pin">START</span>' : d}</td>`;
    }
    table += '</tr>';
  }
  table += '</tbody></table>';

  const html = `
    <div class="puzzle-box coords-box">
      <div class="coords-split">
        <div>${table}</div>
        <div class="coords-clues">
          <div class="sub-label">FIND THE ${escapeHtml(targetName.toUpperCase())}!</div>
          <ol class="coord-steps">
            <li>Put your pencil on <strong>START at ${startCoord}</strong>.</li>
            ${steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
          </ol>
          <div class="coord-answer-box">Draw an <strong>X</strong> on the map! Treasure square = ( <span class="mini-line"></span> , <span class="mini-line"></span> )</div>
        </div>
      </div>
    </div>
  `;

  return { html, answer: endCoord };
}

// ============================================================================
// 8. WORKING-MEMORY "PEEK, FOLD & RECALL" ENGINE
// ============================================================================
export function renderMemoryPuzzle({ seed, items, storyTheme }) {
  const rng = mulberry32(seed);
  // items: array of 5-6 short objects { label, iconName }
  const pickedIcons = [...items].map((it, idx) => ({
    ...it,
    svg: CIPHER_ICONS[(seed + idx * 3) % CIPHER_ICONS.length].svg(ICON_COLORS[(seed + idx) % ICON_COLORS.length]),
  }));

  // Create a 3x3 recall check grid containing original items + 3 distractors
  const distractors = [
    { label: 'PICKLE', svg: CIPHER_ICONS[(seed + 7) % CIPHER_ICONS.length].svg(PALETTE.teal) },
    { label: 'BANANA', svg: CIPHER_ICONS[(seed + 9) % CIPHER_ICONS.length].svg(PALETTE.gold) },
    { label: 'SOCK', svg: CIPHER_ICONS[(seed + 11) % CIPHER_ICONS.length].svg(PALETTE.coral) },
  ];
  const recallCards = [...pickedIcons.slice(0, 5), ...distractors.slice(0, 3)].sort(() => rng() - 0.5);

  const html = `
    <div class="puzzle-box memory-box">
      <div class="memory-peek-zone">
        <div class="sub-label">STEP 1 — STUDY THIS SECRET TRAY FOR 20 SECONDS (${escapeHtml(storyTheme)}):</div>
        <div class="memory-strip">
          ${pickedIcons
            .map(
              (it, idx) => `
            <div class="mem-card">
              <span class="mem-num">#${idx + 1}</span>
              <svg viewBox="0 0 24 24" width="24" height="24">${it.svg}</svg>
              <span class="mem-word">${escapeHtml(it.label)}</span>
            </div>`
            )
            .join('')}
        </div>
      </div>
      <div class="fold-line">✂ - - - - - - - - FOLD TOP STRIP BACK BEFORE STEP 2! - - - - - - - - ✂</div>
      <div class="memory-recall-zone">
        <div class="sub-label">STEP 2 — CIRCLE THE ITEMS YOU SAW ABOVE (DON'T PEEK!):</div>
        <div class="recall-grid">
          ${recallCards
            .map(
              (rc) => `
            <div class="recall-chip">
              <svg viewBox="0 0 24 24" width="18" height="18">${rc.svg}</svg>
              <span>${escapeHtml(rc.label)}</span>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </div>
  `;
  return {
    html,
    answer: `Items seen: ${pickedIcons.slice(0, 5).map((x) => x.label).join(', ')}`,
  };
}

// ============================================================================
// 9. BALANCE-SCALE MATH DETECTIVE ENGINE
// ============================================================================
export function renderBalancePuzzle({ starVal, triVal, cirVal }) {
  // Equation 1: Star + Star = 2 * starVal
  // Equation 2: Star + Tri = starVal + triVal
  // Equation 3: Tri + Cir = triVal + cirVal
  // Question: Star + Cir = ?
  const eq1 = starVal * 2;
  const eq2 = starVal + triVal;
  const eq3 = triVal + cirVal;
  const finalAns = starVal + cirVal;

  const badge = (shape, color) => drawShapeSvg(shape, color, 1, 0, 28);

  const html = `
    <div class="puzzle-box balance-box">
      <div class="sub-label">NUMBER DETECTIVE: EACH SHAPE HIDES A SECRET NUMBER!</div>
      <div class="balance-rows">
        <div class="bal-eq">
          <div class="bal-side">${badge('star', PALETTE.gold)} <span>+</span> ${badge('star', PALETTE.gold)}</div>
          <span class="bal-eq-sign">=</span>
          <div class="bal-num">${eq1}</div>
        </div>
        <div class="bal-eq">
          <div class="bal-side">${badge('star', PALETTE.gold)} <span>+</span> ${badge('triangle', PALETTE.coral)}</div>
          <span class="bal-eq-sign">=</span>
          <div class="bal-num">${eq2}</div>
        </div>
        <div class="bal-eq">
          <div class="bal-side">${badge('triangle', PALETTE.coral)} <span>+</span> ${badge('circle', PALETTE.teal)}</div>
          <span class="bal-eq-sign">=</span>
          <div class="bal-num">${eq3}</div>
        </div>
      </div>
      <div class="bal-solve-strip">
        <div class="bal-guess">${badge('star', PALETTE.gold)} = <span class="mini-line"></span></div>
        <div class="bal-guess">${badge('triangle', PALETTE.coral)} = <span class="mini-line"></span></div>
        <div class="bal-guess">${badge('circle', PALETTE.teal)} = <span class="mini-line"></span></div>
        <div class="bal-final">FINAL CODE: ${badge('star', PALETTE.gold)} + ${badge('circle', PALETTE.teal)} = <span class="mini-line"></span></div>
      </div>
    </div>
  `;
  return {
    html,
    answer: `★=${starVal}, ▲=${triVal}, ●=${cirVal} → Final=${finalAns}`,
  };
}

// ============================================================================
// 10. SHAPE-SPY & SPOT-THE-DIFFERENCES ENGINE
// ============================================================================
export function renderShapeSpyPuzzle({ seed, sceneName }) {
  const rng = mulberry32(seed);
  // Build a crisp geometric scene with known exact counts of Circles, Triangles, Squares
  const numCircles = 3 + Math.floor(rng() * 4);
  const numTriangles = 3 + Math.floor(rng() * 4);
  const numSquares = 2 + Math.floor(rng() * 4);

  const elemsA = [];
  const elemsB = [];

  for (let i = 0; i < numCircles; i++) {
    const cx = 25 + Math.floor(rng() * 170);
    const cy = 22 + Math.floor(rng() * 110);
    const r = 8 + Math.floor(rng() * 10);
    const col = ICON_COLORS[i % ICON_COLORS.length];
    elemsA.push({ type: 'c', cx, cy, r, col });
    elemsB.push({ type: 'c', cx, cy, r, col });
  }
  for (let i = 0; i < numTriangles; i++) {
    const cx = 25 + Math.floor(rng() * 170);
    const cy = 26 + Math.floor(rng() * 105);
    const r = 10 + Math.floor(rng() * 8);
    const col = ICON_COLORS[(i + 2) % ICON_COLORS.length];
    elemsA.push({ type: 't', cx, cy, r, col });
    elemsB.push({ type: 't', cx, cy, r, col });
  }
  for (let i = 0; i < numSquares; i++) {
    const cx = 25 + Math.floor(rng() * 165);
    const cy = 24 + Math.floor(rng() * 105);
    const r = 8 + Math.floor(rng() * 8);
    const col = ICON_COLORS[(i + 4) % ICON_COLORS.length];
    elemsA.push({ type: 's', cx, cy, r, col });
    elemsB.push({ type: 's', cx, cy, r, col });
  }

  // Introduce 3 clean visual differences in Scene B (color change, size/shift, extra star/flag)
  elemsB[0] = { ...elemsB[0], col: PALETTE.navy }; // Diff 1: first circle turns navy
  elemsB[numCircles] = { ...elemsB[numCircles], cy: Math.max(22, elemsB[numCircles].cy - 14), r: elemsB[numCircles].r + 5 }; // Diff 2: triangle grows & shifts
  elemsB.push({ type: 'star', cx: 202, cy: 18, r: 9, col: PALETTE.gold }); // Diff 3: bonus star in top-right corner

  const toSvg = (list) =>
    list
      .map((e) => {
        if (e.type === 'c') return `<circle cx="${e.cx}" cy="${e.cy}" r="${e.r}" fill="${e.col}" fill-opacity="0.82" stroke="${PALETTE.navy}" stroke-width="1.5"/>`;
        if (e.type === 't') return `<polygon points="${e.cx},${e.cy - e.r} ${e.cx + e.r},${e.cy + e.r} ${e.cx - e.r},${e.cy + e.r}" fill="${e.col}" fill-opacity="0.82" stroke="${PALETTE.navy}" stroke-width="1.5"/>`;
        if (e.type === 's') return `<rect x="${e.cx - e.r}" y="${e.cy - e.r}" width="${e.r * 2}" height="${e.r * 2}" fill="${e.col}" fill-opacity="0.82" stroke="${PALETTE.navy}" stroke-width="1.5"/>`;
        return `<polygon points="${e.cx},${e.cy - e.r} ${e.cx + 3},${e.cy - 3} ${e.cx + e.r},${e.cy - 2} ${e.cx + 4},${e.cy + 3} ${e.cx + 6},${e.cy + e.r} ${e.cx},${e.cy + 5} ${e.cx - 6},${e.cy + e.r} ${e.cx - 4},${e.cy + 3} ${e.cx - e.r},${e.cy - 2} ${e.cx - 3},${e.cy - 3}" fill="${e.col}" stroke="${PALETTE.navy}" stroke-width="1.4"/>`;
      })
      .join('');

  const html = `
    <div class="puzzle-box shapespy-box">
      <div class="sub-label">SHAPE-SPY (${escapeHtml(sceneName)}): 1) Count shapes in <strong>PICTURE A</strong>. 2) Circle <strong>3 differences</strong> in <strong>PICTURE B</strong>!</div>
      <div class="spy-panels">
        <div class="spy-panel">
          <div class="spy-tag">PICTURE A</div>
          <svg viewBox="0 0 220 155" class="spy-svg"><rect width="220" height="155" rx="8" fill="#FFF"/>${toSvg(elemsA)}</svg>
        </div>
        <div class="spy-panel">
          <div class="spy-tag" style="background:${PALETTE.coral};">PICTURE B</div>
          <svg viewBox="0 0 220 155" class="spy-svg"><rect width="220" height="155" rx="8" fill="#FFF"/>${toSvg(elemsB)}</svg>
        </div>
      </div>
      <div class="spy-counts">
        <span>In Picture A → Circles: <span class="mini-line"></span></span>
        <span>Triangles: <span class="mini-line"></span></span>
        <span>Squares: <span class="mini-line"></span></span>
      </div>
    </div>
  `;

  return {
    html,
    answer: `Picture A counts: ${numCircles} circles, ${numTriangles} triangles, ${numSquares} squares; Picture B has 3 changes (navy circle, bigger shifted triangle, extra top-right star)`,
  };
}
