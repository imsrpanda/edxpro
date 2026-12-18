// Localized Hindi Interactive Engines for Books 1, 2, and 3
// Uses Intl.Segmenter('hi', { granularity: 'grapheme' }) for accurate Devanagari akshara handling.

const P = {
  navy: '#1E293B',
  coral: '#E07A5F',
  gold: '#E9B44C',
  teal: '#3D8B7D',
  berry: '#8E5572',
  lavender: '#8E6C9E',
  sky: '#4A90E2',
  muted: '#64748B',
};

const hiSeg = new Intl.Segmenter('hi', { granularity: 'grapheme' });
export function splitAksharas(str) {
  return [...hiSeg.segment(str)].map((s) => s.segment);
}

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
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const ICONS = [
  (c) => `<polygon points="12,2 15,9 22,9 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9 9,9" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<path d="M15 3a9 9 0 1 0 6 15.6A7.5 7.5 0 0 1 15 3z" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<path d="M12 20s-7.5-4.8-7.5-10a4.2 4.2 0 0 1 7.5-2.6A4.2 4.2 0 0 1 19.5 10c0 5.2-7.5 10-7.5 10z" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<polygon points="13,2 5,13 11,13 9,22 19,10 13,10" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<polygon points="3,18 4,7 9,12 12,5 15,12 20,7 21,18" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15zm0 0l7-7" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<polygon points="12,2 21,12 12,22 3,12" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<circle cx="12" cy="12" r="5" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19" stroke="${P.navy}" stroke-width="1.5" stroke-linecap="round"/>`,
  (c) => `<polygon points="12,3 21,20 3,20" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<path d="M6 18h12a4 4 0 0 0 .5-7.9A5.5 5.5 0 0 0 8 9a4.5 4.5 0 0 0-2 9z" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<polygon points="12,2 20,7 20,17 12,22 4,17 4,7" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 1 1-13 0C5.5 10 12 3 12 3z" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<rect x="4" y="4" width="16" height="16" rx="3" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
  (c) => `<circle cx="12" cy="12" r="8" fill="${c}" stroke="${P.navy}" stroke-width="1.3"/>`,
];
const ICON_COLS = [P.gold, P.coral, P.teal, P.sky, P.berry, '#84A98C'];

function drawShape(shape, color, count = 1, size = 44) {
  const cx = size / 2;
  const cy = size / 2;
  const one = (ox, oy, r) => {
    if (shape === 'circle') return `<circle cx="${ox}" cy="${oy}" r="${r}" fill="${color}" stroke="${P.navy}" stroke-width="1.5"/>`;
    if (shape === 'square') return `<rect x="${ox - r}" y="${oy - r}" width="${r * 2}" height="${r * 2}" rx="2" fill="${color}" stroke="${P.navy}" stroke-width="1.5"/>`;
    if (shape === 'triangle') return `<polygon points="${ox},${oy - r} ${ox + r},${oy + r} ${ox - r},${oy + r}" fill="${color}" stroke="${P.navy}" stroke-width="1.5"/>`;
    if (shape === 'diamond') return `<polygon points="${ox},${oy - r} ${ox + r},${oy} ${ox},${oy + r} ${ox - r},${oy}" fill="${color}" stroke="${P.navy}" stroke-width="1.5"/>`;
    if (shape === 'star') return `<polygon points="${ox},${oy - r} ${ox + r * 0.3},${oy - r * 0.3} ${ox + r},${oy - r * 0.2} ${ox + r * 0.45},${oy + r * 0.25} ${ox + r * 0.6},${oy + r} ${ox},${oy + r * 0.55} ${ox - r * 0.6},${oy + r} ${ox - r * 0.45},${oy + r * 0.25} ${ox - r},${oy - r * 0.2} ${ox - r * 0.3},${oy - r * 0.3}" fill="${color}" stroke="${P.navy}" stroke-width="1.4"/>`;
    return `<polygon points="${ox},${oy - r} ${ox + r * 0.85},${oy - r * 0.4} ${ox + r * 0.85},${oy + r * 0.4} ${ox},${oy + r} ${ox - r * 0.85},${oy + r * 0.4} ${ox - r * 0.85},${oy - r * 0.4}" fill="${color}" stroke="${P.navy}" stroke-width="1.5"/>`;
  };
  let inner = '';
  if (count === 1) inner = one(cx, cy, 13);
  else if (count === 2) inner = one(cx - 9, cy, 7.5) + one(cx + 9, cy, 7.5);
  else inner = one(cx, cy - 8, 6.2) + one(cx - 9, cy + 7, 6.2) + one(cx + 9, cy + 7, 6.2);
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">${inner}</svg>`;
}

// ============================================================================
// BOOK 1 (HINDI) ENGINES
// ============================================================================
export function hiRenderMaze({ seed, cols, rows, startLabel, endLabel, themeColor = P.teal }) {
  const rng = mulberry32(seed);
  const grid = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({ visited: false, walls: [true, true, true, true] }))
  );
  const dirs = [[0, -1, 0, 2], [1, 0, 1, 3], [0, 1, 2, 0], [-1, 0, 3, 1]];
  const stack = [[0, 0]];
  grid[0][0].visited = true;
  while (stack.length > 0) {
    const [cx, cy] = stack[stack.length - 1];
    const nb = [];
    for (const [dx, dy, w1, w2] of dirs) {
      const nx = cx + dx, ny = cy + dy;
      if (nx >= 0 && nx < cols && ny >= 0 && ny < rows && !grid[ny][nx].visited) nb.push([nx, ny, w1, w2]);
    }
    if (!nb.length) stack.pop();
    else {
      const [nx, ny, w1, w2] = nb[Math.floor(rng() * nb.length)];
      grid[cy][cx].walls[w1] = false; grid[ny][nx].walls[w2] = false; grid[ny][nx].visited = true;
      stack.push([nx, ny]);
    }
  }
  const q = [[[0, 0]]];
  const seen = Array.from({ length: rows }, () => Array(cols).fill(false));
  seen[0][0] = true;
  let sol = [];
  while (q.length) {
    const p = q.shift(), [cx, cy] = p[p.length - 1];
    if (cx === cols - 1 && cy === rows - 1) { sol = p; break; }
    for (const [dx, dy, w1] of dirs) {
      if (!grid[cy][cx].walls[w1]) {
        const nx = cx + dx, ny = cy + dy;
        if (!seen[ny][nx]) { seen[ny][nx] = true; q.push([...p, [nx, ny]]); }
      }
    }
  }
  const cell = Math.floor(Math.min(540 / cols, 250 / rows));
  const w = cols * cell, h = rows * cell, pad = 28;
  let wallsSvg = '';
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const x1 = pad + x * cell, y1 = pad + y * cell, x2 = x1 + cell, y2 = y1 + cell;
      const [N, E, S, W] = grid[y][x].walls;
      if (N) wallsSvg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y1}" />`;
      if (E && !(x === cols - 1 && y === rows - 1)) wallsSvg += `<line x1="${x2}" y1="${y1}" x2="${x2}" y2="${y2}" />`;
      if (S) wallsSvg += `<line x1="${x1}" y1="${y2}" x2="${x2}" y2="${y2}" />`;
      if (W && !(x === 0 && y === 0)) wallsSvg += `<line x1="${x1}" y1="${y1}" x2="${x1}" y2="${y2}" />`;
    }
  }
  const html = `
    <div class="puzzle-box maze-box">
      <div class="maze-badges">
        <span class="pill-badge" style="background:${themeColor};color:#fff;">शुरुआत: ${esc(startLabel)}</span>
        <span class="maze-tip">पहले आँखों से रास्ता खोजें, फिर पेंसिल चलाएँ!</span>
        <span class="pill-badge" style="background:${P.coral};color:#fff;">मंज़िल: ${esc(endLabel)}</span>
      </div>
      <svg viewBox="0 0 ${w + pad * 2} ${h + pad * 2}" class="maze-svg">
        <rect x="${pad}" y="${pad}" width="${w}" height="${h}" rx="6" fill="#FFFFFF" />
        <g stroke="${P.navy}" stroke-width="${cols > 10 ? 2.6 : 3.2}" stroke-linecap="round">${wallsSvg}</g>
        <circle cx="${pad + cell * 0.5}" cy="${pad + cell * 0.5}" r="${Math.max(6, cell * 0.28)}" fill="${themeColor}" />
        <text x="${pad - 5}" y="${pad + cell * 0.5 + 4}" text-anchor="end" font-size="10" font-weight="800" fill="${themeColor}">यहाँ से</text>
        <polygon points="${pad + (cols - 0.5) * cell},${pad + (rows - 0.5) * cell - cell * 0.28} ${pad + (cols - 0.5) * cell + cell * 0.28},${pad + (rows - 0.5) * cell} ${pad + (cols - 0.5) * cell},${pad + (rows - 0.5) * cell + cell * 0.28} ${pad + (cols - 0.5) * cell - cell * 0.28},${pad + (rows - 0.5) * cell}" fill="${P.coral}" />
        <text x="${pad + w + 5}" y="${pad + (rows - 0.5) * cell + 4}" text-anchor="start" font-size="10" font-weight="800" fill="${P.coral}">जीत</text>
      </svg>
    </div>`;
  return { html, answer: `${sol.length - 1} कदम का सही रास्ता` };
}

export function hiRenderCipher({ seed, phrase, clueLabel }) {
  const rng = mulberry32(seed);
  const words = phrase.trim().split(/\s+/);
  const allAk = [];
  for (const w of words) {
    for (const ak of splitAksharas(w)) {
      if (!allAk.includes(ak)) allAk.push(ak);
    }
  }
  const decoys = ['क', 'म', 'ल', 'स', 'त', 'र'].filter((x) => !allAk.includes(x)).slice(0, 2);
  const legendAk = [...allAk, ...decoys].sort();
  const pool = [...ICONS].sort(() => rng() - 0.5);
  const map = {};
  legendAk.forEach((ak, i) => {
    map[ak] = `<svg viewBox="0 0 24 24" width="21" height="21">${pool[i % pool.length](ICON_COLS[i % ICON_COLS.length])}</svg>`;
  });
  const legendHtml = legendAk.map((ak) => `<div class="cipher-key-item">${map[ak]}<span class="cipher-letter">${esc(ak)}</span></div>`).join('');
  const phraseHtml = words
    .map((w) => {
      const cells = splitAksharas(w).map((ak) => `<div class="cipher-cell"><div class="cipher-sym">${map[ak]}</div><div class="cipher-blank"></div></div>`).join('');
      return `<div class="cipher-word">${cells}</div>`;
    })
    .join('');
  const html = `
    <div class="puzzle-box cipher-box">
      <div class="sub-label">गुप्त कुंजी (${esc(clueLabel)}):</div>
      <div class="cipher-legend">${legendHtml}</div>
      <div class="sub-label" style="margin-top:8px;">हर चिह्न का अक्षर लिखकर गुप्त संदेश पढ़ें:</div>
      <div class="cipher-phrase">${phraseHtml}</div>
    </div>`;
  return { html, answer: phrase };
}

export function hiRenderStroop({ seed, variant, target }) {
  const rng = mulberry32(seed);
  if (variant === 'color-word') {
    const colors = [
      { name: 'लाल', hex: '#D94E41' },
      { name: 'नीला', hex: '#2B6CB0' },
      { name: 'हरा', hex: '#2F855A' },
      { name: 'पीला', hex: '#D69E2E' },
      { name: 'बैंगनी', hex: '#7B4B94' },
    ];
    const items = [];
    for (let i = 0; i < 12; i++) {
      const wObj = colors[Math.floor(rng() * colors.length)];
      let inkObj = colors[Math.floor(rng() * colors.length)];
      if (i % 3 !== 0 && inkObj.name === wObj.name) inkObj = colors[(colors.indexOf(wObj) + 1) % colors.length];
      items.push({ word: wObj.name, ink: inkObj.hex, inkName: inkObj.name, num: i + 1 });
    }
    if (items.filter((x) => x.inkName === target).length < 2) {
      const tObj = colors.find((c) => c.name === target) || colors[0];
      items[2].ink = tObj.hex; items[2].inkName = tObj.name;
      items[7].ink = tObj.hex; items[7].inkName = tObj.name;
    }
    const matches = items.filter((x) => x.inkName === target).map((x) => x.num);
    const html = `
      <div class="puzzle-box stroop-box">
        <div class="stroop-rule-banner">
          <strong>दिमाग़ी जाल नियम:</strong> शब्द मत पढ़ें—ज़ोर से <u>स्याही का रंग</u> बोलें! फिर हर उस कार्ड पर गोला लगाएँ जिसकी स्याही <strong>${esc(target)}</strong> है!
        </div>
        <div class="stroop-grid">${items.map((it) => `<div class="stroop-card"><span class="stroop-num">#${it.num}</span><span class="stroop-word" style="color:${it.ink};">${it.word}</span><span class="stroop-circle-hint">○</span></div>`).join('')}</div>
        <div class="stroop-footer-q">कुल ${esc(target)} स्याही वाले कार्ड मिले: <span class="inline-blank"></span></div>
      </div>`;
    return { html, answer: `${matches.length} कार्ड (#${matches.join(', #')})` };
  }
  if (variant === 'size-number') {
    const pairs = [], ans = [];
    for (let i = 0; i < 8; i++) {
      let a = Math.floor(rng() * 8) + 2, b = Math.floor(rng() * 8) + 2;
      if (a === b) b = (a % 9) + 1;
      const big = Math.max(a, b), leftBig = rng() > 0.5;
      pairs.push({ lv: leftBig ? big : Math.min(a, b), rv: leftBig ? Math.min(a, b) : big, ls: leftBig ? 14 : 34, rs: leftBig ? 34 : 14, idx: i + 1 });
      ans.push(`#${i + 1}: ${big}`);
    }
    const html = `
      <div class="puzzle-box stroop-box">
        <div class="stroop-rule-banner"><strong>आकार के धोखे में न आएँ!</strong> दोनों में से <strong>बड़ी संख्या</strong> (असली मान) पर गोला लगाएँ—भले ही वह छोटी लिखी हो!</div>
        <div class="size-pair-grid">${pairs.map((p) => `<div class="size-pair-card"><span class="stroop-num">#${p.idx}</span><div class="size-nums"><span style="font-size:${p.ls}px;font-weight:900;color:${P.navy}">${p.lv}</span><span class="vs-dot">या</span><span style="font-size:${p.rs}px;font-weight:900;color:${P.coral}">${p.rv}</span></div></div>`).join('')}</div>
      </div>`;
    return { html, answer: ans.join(' | ') };
  }
  const arrows = ['↑', '↓', '←', '→'], opp = { '↑': '↓', '↓': '↑', '←': '→', '→': '←' };
  const seq = Array.from({ length: 8 }, () => arrows[Math.floor(rng() * arrows.length)]);
  const html = `
    <div class="puzzle-box stroop-box">
      <div class="stroop-rule-banner"><strong>उल्टा-दिन रोबोट:</strong> नीचे के हर डिब्बे में ऊपर वाले तीर की <strong>बिल्कुल उल्टी दिशा</strong> का तीर बनाएँ! (ऊपर ↔ नीचे, बाएँ ↔ दाएँ)</div>
      <div class="opp-arrow-grid">${seq.map((ar, i) => `<div class="opp-col"><div class="opp-top"><span class="opp-idx">${i + 1}</span>${ar}</div><div class="opp-blank"></div></div>`).join('')}</div>
    </div>`;
  return { html, answer: seq.map((a) => opp[a]).join(' ') };
}

export function hiRenderMirror({ title, gridSize, leftHalfRows, fillColor = P.sky }) {
  const half = gridSize / 2, cell = Math.floor(210 / gridSize), w = gridSize * cell, h = gridSize * cell, pad = 18;
  let rects = '';
  const coords = [];
  for (let r = 0; r < gridSize; r++) {
    const rowStr = leftHalfRows[r] || '.'.repeat(half);
    for (let c = 0; c < gridSize; c++) {
      const isLeft = c < half, filled = isLeft && rowStr[c] === '#';
      if (!isLeft && rowStr[gridSize - 1 - c] === '#') coords.push(`प${r + 1}ख${c + 1}`);
      rects += `<rect x="${pad + c * cell}" y="${pad + r * cell}" width="${cell}" height="${cell}" fill="${filled ? fillColor : '#FFFFFF'}" stroke="#CBD5E1" stroke-width="1.2" />`;
    }
  }
  const midX = pad + half * cell;
  const html = `
    <div class="puzzle-box mirror-box">
      <div class="mirror-layout">
        <div class="mirror-explain">
          <div class="sub-label">आईना (Mirror) पहेली: <strong>${esc(title)}</strong></div>
          <p class="mini-note">लाल बिंदीदार रेखा को एक आईना मानें! बाईं ओर के रंगे हुए चौकोर गिनें और दाईं ओर बिल्कुल वैसी ही छवि में रंग भरें।</p>
          <div class="mirror-tip-pill">टिप: ऊपर से नीचे एक-एक पंक्ति गिनकर भरें!</div>
        </div>
        <svg viewBox="0 0 ${w + pad * 2} ${h + pad * 2}" class="mirror-svg">
          ${rects}
          <rect x="${pad}" y="${pad}" width="${w}" height="${h}" fill="none" stroke="${P.navy}" stroke-width="2.2" />
          <line x1="${midX}" y1="${pad - 8}" x2="${midX}" y2="${pad + h + 8}" stroke="${P.coral}" stroke-width="3" stroke-dasharray="6,4" />
        </svg>
      </div>
    </div>`;
  return { html, answer: `दाईं ओर ${coords.length} चौकोर रंगें (बाईं ओर की हूबहू परछाई)` };
}

export function hiRenderLogic({ title, people, items, clues, solutionPairs }) {
  const html = `
    <div class="puzzle-box logic-box">
      <div class="sub-label">जासूसी केस: <strong>${esc(title)}</strong> (नहीं के लिए ✗ और हाँ के लिए ✓ लिखें!)</div>
      <div class="logic-split">
        <div class="logic-clues">
          <ul>${clues.map((c, i) => `<li><strong>सुराग ${i + 1}:</strong> ${esc(c)}</li>`).join('')}</ul>
          <div class="logic-write-area">${people.map((p) => `<div class="logic-match-line"><strong>${esc(p)}</strong> → <span class="inline-blank"></span></div>`).join('')}</div>
        </div>
        <table class="logic-table">
          <thead><tr><th></th>${items.map((it) => `<th>${esc(it)}</th>`).join('')}</tr></thead>
          <tbody>${people.map((p) => `<tr><td class="logic-row-head">${esc(p)}</td>${items.map(() => `<td class="logic-cell"></td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
    </div>`;
  return { html, answer: Object.entries(solutionPairs).map(([k, v]) => `${k}=${v}`).join(', ') };
}

export function hiRenderMatrix({ seed }) {
  const rng = mulberry32(seed);
  const shapes = [['circle', 'गोले'], ['triangle', 'त्रिकोण'], ['square', 'चौकोर'], ['star', 'तारे'], ['diamond', 'हीरे'], ['hex', 'षट्कोण']];
  const colors = [['मूंगा', P.coral], ['हरा-नीला', P.teal], ['सुनहरा', P.gold], ['आसमानी', P.sky]];
  const sPick = [...shapes].sort(() => rng() - 0.5).slice(0, 3);
  const cPick = [...colors].sort(() => rng() - 0.5).slice(0, 3);
  const cells = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) cells.push({ shape: sPick[r], color: cPick[(r + c) % 3], count: c + 1 });
  const target = cells[8];
  const opts = [
    { ...target, ok: true },
    { shape: sPick[0], color: target.color, count: target.count, ok: false },
    { shape: target.shape, color: cPick[0], count: target.count, ok: false },
    { shape: target.shape, color: target.color, count: 2, ok: false },
  ].sort(() => rng() - 0.5);
  const labels = ['क', 'ख', 'ग', 'घ'];
  const okLbl = labels[opts.findIndex((o) => o.ok)];
  const html = `
    <div class="puzzle-box matrix-box">
      <div class="matrix-split">
        <div>
          <div class="sub-label">3×3 पैटर्न ग्रिड पूरा करें:</div>
          <div class="matrix-grid">${cells.map((cell, i) => i === 8 ? `<div class="matrix-cell matrix-q">?</div>` : `<div class="matrix-cell">${drawShape(cell.shape[0], cell.color[1], cell.count)}</div>`).join('')}</div>
        </div>
        <div class="matrix-choices-col">
          <div class="sub-label">सही टुकड़े (?) पर गोला लगाएँ:</div>
          <div class="matrix-options">${opts.map((o, i) => `<div class="matrix-opt"><span class="opt-letter">${labels[i]}</span>${drawShape(o.shape[0], o.color[1], o.count)}</div>`).join('')}</div>
          <p class="mini-note">संकेत: देखें हर पंक्ति में <strong>आकार</strong>, <strong>रंग</strong> और <strong>गिनती</strong> कैसे बदल रही है!</p>
        </div>
      </div>
    </div>`;
  return { html, answer: `विकल्प ${okLbl} (${target.count} ${target.color[0]} ${target.shape[1]})` };
}

export function hiRenderCoords({ seed, gridSize = 5, targetName }) {
  const rng = mulberry32(seed);
  const cols = ['क', 'ख', 'ग', 'घ', 'ङ', 'च'].slice(0, gridSize);
  const sx = Math.floor(rng() * gridSize), sy = Math.floor(rng() * gridSize);
  let cx = sx, cy = sy;
  const steps = [], nMoves = gridSize === 5 ? 4 : 5;
  for (let i = 0; i < nMoves; i++) {
    const poss = [];
    if (cx > 0) poss.push([-1, 0, 'बाएँ / पश्चिम (←)']);
    if (cx < gridSize - 1) poss.push([1, 0, 'दाएँ / पूर्व (→)']);
    if (cy > 0) poss.push([0, -1, 'ऊपर / उत्तर (↑)']);
    if (cy < gridSize - 1) poss.push([0, 1, 'नीचे / दक्षिण (↓)']);
    const [dx, dy, lbl] = poss[Math.floor(rng() * poss.length)];
    const maxR = dx === 1 ? gridSize - 1 - cx : dx === -1 ? cx : dy === 1 ? gridSize - 1 - cy : cy;
    const d = Math.max(1, Math.min(2, maxR));
    cx += dx * d; cy += dy * d;
    steps.push(`${d} खाने ${lbl} चलें`);
  }
  const startCoord = `(${cols[sx]}, ${sy + 1})`, endCoord = `(${cols[cx]}, ${cy + 1})`;
  let tbl = `<table class="coord-table"><thead><tr><th></th>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>`;
  for (let r = 0; r < gridSize; r++) {
    tbl += `<tr><td class="coord-row-num">${r + 1}</td>`;
    for (let c = 0; c < gridSize; c++) {
      tbl += `<td class="coord-cell">${c === sx && r === sy ? '<span class="start-pin">शुरू</span>' : ''}</td>`;
    }
    tbl += '</tr>';
  }
  tbl += '</tbody></table>';
  const html = `
    <div class="puzzle-box coords-box">
      <div class="coords-split">
        <div>${tbl}</div>
        <div class="coords-clues">
          <div class="sub-label">${esc(targetName)} खोजें!</div>
          <ol class="coord-steps"><li>पेंसिल <strong>शुरू ${startCoord}</strong> पर रखें।</li>${steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
          <div class="coord-answer-box">खज़ाने पर <strong>X</strong> बनाएँ! पता = ( <span class="mini-line"></span> , <span class="mini-line"></span> )</div>
        </div>
      </div>
    </div>`;
  return { html, answer: endCoord };
}

export function hiRenderMemory({ seed, items, theme }) {
  const rng = mulberry32(seed);
  const picked = items.map((label, i) => ({ label, svg: ICONS[(seed + i * 3) % ICONS.length](ICON_COLS[(seed + i) % ICON_COLS.length]) }));
  const dist = [
    { label: 'मोज़ा', svg: ICONS[(seed + 7) % ICONS.length](P.coral) },
    { label: 'केला', svg: ICONS[(seed + 9) % ICONS.length](P.gold) },
    { label: 'अचार', svg: ICONS[(seed + 11) % ICONS.length](P.teal) },
  ];
  const cards = [...picked.slice(0, 5), ...dist].sort(() => rng() - 0.5);
  const html = `
    <div class="puzzle-box memory-box">
      <div class="memory-peek-zone">
        <div class="sub-label">चरण 1 — इस ट्रे को 20 सेकंड ध्यान से देखें (${esc(theme)}):</div>
        <div class="memory-strip">${picked.map((it, i) => `<div class="mem-card"><span class="mem-num">#${i + 1}</span><svg viewBox="0 0 24 24" width="22" height="22">${it.svg}</svg><span class="mem-word">${esc(it.label)}</span></div>`).join('')}</div>
      </div>
      <div class="fold-line">✂ - - - - चरण 2 से पहले ऊपर का हिस्सा पीछे मोड़ लें! - - - - ✂</div>
      <div class="memory-recall-zone">
        <div class="sub-label">चरण 2 — बिना झाँके उन्हीं चीज़ों पर गोला लगाएँ जो ऊपर देखी थीं:</div>
        <div class="recall-grid">${cards.map((c) => `<div class="recall-chip"><svg viewBox="0 0 24 24" width="18" height="18">${c.svg}</svg><span>${esc(c.label)}</span></div>`).join('')}</div>
      </div>
    </div>`;
  return { html, answer: `देखी गई चीज़ें: ${items.slice(0, 5).join(', ')}` };
}

export function hiRenderBalance({ starVal, triVal, cirVal }) {
  const b = (sh, col) => drawShape(sh, col, 1, 28);
  const html = `
    <div class="puzzle-box balance-box">
      <div class="sub-label">संख्या जासूस: हर आकृति के पीछे एक गुप्त संख्या छिपी है!</div>
      <div class="balance-rows">
        <div class="bal-eq"><div class="bal-side">${b('star', P.gold)} <span>+</span> ${b('star', P.gold)}</div><span class="bal-eq-sign">=</span><div class="bal-num">${starVal * 2}</div></div>
        <div class="bal-eq"><div class="bal-side">${b('star', P.gold)} <span>+</span> ${b('triangle', P.coral)}</div><span class="bal-eq-sign">=</span><div class="bal-num">${starVal + triVal}</div></div>
        <div class="bal-eq"><div class="bal-side">${b('triangle', P.coral)} <span>+</span> ${b('circle', P.teal)}</div><span class="bal-eq-sign">=</span><div class="bal-num">${triVal + cirVal}</div></div>
      </div>
      <div class="bal-solve-strip">
        <div class="bal-guess">${b('star', P.gold)} = <span class="mini-line"></span></div>
        <div class="bal-guess">${b('triangle', P.coral)} = <span class="mini-line"></span></div>
        <div class="bal-guess">${b('circle', P.teal)} = <span class="mini-line"></span></div>
        <div class="bal-final">अंतिम कोड: ${b('star', P.gold)} + ${b('circle', P.teal)} = <span class="mini-line"></span></div>
      </div>
    </div>`;
  return { html, answer: `★=${starVal}, ▲=${triVal}, ●=${cirVal} → अंतिम=${starVal + cirVal}` };
}

export function hiRenderShapeSpy({ seed, sceneName }) {
  const rng = mulberry32(seed);
  const nC = 3 + Math.floor(rng() * 4), nT = 3 + Math.floor(rng() * 4), nS = 2 + Math.floor(rng() * 4);
  const eA = [], eB = [];
  for (let i = 0; i < nC; i++) { const o = { t: 'c', cx: 25 + Math.floor(rng() * 170), cy: 22 + Math.floor(rng() * 110), r: 8 + Math.floor(rng() * 10), col: ICON_COLS[i % ICON_COLS.length] }; eA.push(o); eB.push({ ...o }); }
  for (let i = 0; i < nT; i++) { const o = { t: 't', cx: 25 + Math.floor(rng() * 170), cy: 26 + Math.floor(rng() * 105), r: 10 + Math.floor(rng() * 8), col: ICON_COLS[(i + 2) % ICON_COLS.length] }; eA.push(o); eB.push({ ...o }); }
  for (let i = 0; i < nS; i++) { const o = { t: 's', cx: 25 + Math.floor(rng() * 165), cy: 24 + Math.floor(rng() * 105), r: 8 + Math.floor(rng() * 8), col: ICON_COLS[(i + 4) % ICON_COLS.length] }; eA.push(o); eB.push({ ...o }); }
  eB[0].col = P.navy;
  eB[nC].cy = Math.max(22, eB[nC].cy - 14); eB[nC].r += 5;
  eB.push({ t: 'star', cx: 202, cy: 18, r: 9, col: P.gold });
  const toSvg = (l) => l.map((e) => e.t === 'c' ? `<circle cx="${e.cx}" cy="${e.cy}" r="${e.r}" fill="${e.col}" fill-opacity="0.82" stroke="${P.navy}" stroke-width="1.5"/>` : e.t === 't' ? `<polygon points="${e.cx},${e.cy - e.r} ${e.cx + e.r},${e.cy + e.r} ${e.cx - e.r},${e.cy + e.r}" fill="${e.col}" fill-opacity="0.82" stroke="${P.navy}" stroke-width="1.5"/>` : e.t === 's' ? `<rect x="${e.cx - e.r}" y="${e.cy - e.r}" width="${e.r * 2}" height="${e.r * 2}" fill="${e.col}" fill-opacity="0.82" stroke="${P.navy}" stroke-width="1.5"/>` : `<polygon points="${e.cx},${e.cy - e.r} ${e.cx + 3},${e.cy - 3} ${e.cx + e.r},${e.cy - 2} ${e.cx + 4},${e.cy + 3} ${e.cx + 6},${e.cy + e.r} ${e.cx},${e.cy + 5} ${e.cx - 6},${e.cy + e.r} ${e.cx - 4},${e.cy + 3} ${e.cx - e.r},${e.cy - 2} ${e.cx - 3},${e.cy - 3}" fill="${e.col}" stroke="${P.navy}" stroke-width="1.4"/>`).join('');
  const html = `
    <div class="puzzle-box shapespy-box">
      <div class="sub-label">आकार-जासूस (${esc(sceneName)}): 1) चित्र क में आकार गिनें। 2) चित्र ख में 3 बदलाव ढूँढ़कर गोला लगाएँ!</div>
      <div class="spy-panels">
        <div class="spy-panel"><div class="spy-tag">चित्र क</div><svg viewBox="0 0 220 155" class="spy-svg"><rect width="220" height="155" rx="8" fill="#FFF"/>${toSvg(eA)}</svg></div>
        <div class="spy-panel"><div class="spy-tag" style="background:${P.coral};">चित्र ख</div><svg viewBox="0 0 220 155" class="spy-svg"><rect width="220" height="155" rx="8" fill="#FFF"/>${toSvg(eB)}</svg></div>
      </div>
      <div class="spy-counts"><span>चित्र क → गोले: <span class="mini-line"></span></span><span>त्रिकोण: <span class="mini-line"></span></span><span>चौकोर: <span class="mini-line"></span></span></div>
    </div>`;
  return { html, answer: `चित्र क: ${nC} गोले, ${nT} त्रिकोण, ${nS} चौकोर; चित्र ख में 3 बदलाव` };
}

// ============================================================================
// BOOK 2 (HINDI) EQ ENGINES
// ============================================================================
export function hiRenderMoodMeter({ emotion, scenario, bodyClues, calmTool }) {
  const html = `
    <div class="eq-box mood-box">
      <div class="eq-scenario-pill"><strong>स्थिति:</strong> ${esc(scenario)}</div>
      <div class="mood-split">
        <div class="body-map-col">
          <div class="sub-label">“${esc(emotion)}” शरीर में कहाँ छिपता है?</div>
          <svg viewBox="0 0 180 220" class="body-svg">
            <circle cx="90" cy="36" r="24" fill="#FFFDF9" stroke="${P.navy}" stroke-width="2.4"/>
            <circle cx="82" cy="33" r="2.3" fill="${P.navy}"/><circle cx="98" cy="33" r="2.3" fill="${P.navy}"/>
            <path d="M83 43 Q90 48 97 43" fill="none" stroke="${P.navy}" stroke-width="2" stroke-linecap="round"/>
            <path d="M62 66 C56 66 50 74 44 108 L55 112 L63 82 L63 138 L117 138 L117 82 L125 112 L136 108 C130 74 124 66 118 66 Z" fill="#FFFDF9" stroke="${P.navy}" stroke-width="2.4"/>
            <rect x="66" y="138" width="19" height="62" rx="7" fill="#FFFDF9" stroke="${P.navy}" stroke-width="2.4"/>
            <rect x="95" y="138" width="19" height="62" rx="7" fill="#FFFDF9" stroke="${P.navy}" stroke-width="2.4"/>
            <circle cx="90" cy="36" r="10" fill="none" stroke="${P.coral}" stroke-dasharray="3,2" stroke-width="1.5"/>
            <circle cx="90" cy="88" r="11" fill="none" stroke="${P.coral}" stroke-dasharray="3,2" stroke-width="1.5"/>
            <circle cx="90" cy="116" r="11" fill="none" stroke="${P.coral}" stroke-dasharray="3,2" stroke-width="1.5"/>
            <text x="148" y="39" font-size="9" font-weight="700" fill="${P.muted}">सिर</text>
            <text x="148" y="91" font-size="9" font-weight="700" fill="${P.muted}">दिल</text>
            <text x="148" y="119" font-size="9" font-weight="700" fill="${P.muted}">पेट</text>
          </svg>
        </div>
        <div class="thermometer-col">
          <div class="sub-label">भावनाओं का थर्मामीटर रंगें (1=शांत, 5=ज्वालामुखी):</div>
          <div class="thermo-bars">
            ${[5, 4, 3, 2, 1].map((l) => `<div class="thermo-row"><span class="thermo-num">${l}</span><div class="thermo-bar"></div><span class="thermo-desc">${l === 5 ? 'ज्वालामुखी!' : l === 3 ? 'चिड़चिड़ाहट' : l === 1 ? 'एकदम शांत' : ''}</span></div>`).join('')}
          </div>
          <div class="body-clues-box"><strong>शरीर के संकेतों पर गोला लगाएँ:</strong><br/>${bodyClues.map((c) => `<span class="clue-pill">○ ${esc(c)}</span>`).join(' ')}</div>
          <div class="calm-pick-line">मेरा शांत होने का उपाय: <strong>${esc(calmTool)}</strong></div>
        </div>
      </div>
    </div>`;
  return { html, answer: `${emotion} की पहचान; शांत उपाय: ${calmTool}` };
}

export function hiRenderYetFlip({ fixedThought, step1, step2, step3, yetTruth }) {
  const html = `
    <div class="eq-box yet-box">
      <div class="sub-label">दिमाग़ की री-वायरिंग: “मुझसे नहीं होगा” में जादुई शब्द <u>“अभी तक”</u> जोड़ें!</div>
      <div class="yet-grid">
        <div class="yet-card fixed-card"><div class="yet-badge" style="background:${P.coral};">नाराज़ अटका दिमाग़</div><p class="yet-quote">“${esc(fixedThought)}”</p><span class="yet-cross">इस पर बड़ा X लगाएँ!</span></div>
        <div class="yet-arrow">➜</div>
        <div class="yet-card bridge-card"><div class="yet-badge" style="background:${P.gold};color:${P.navy};">3 छोटे फिर-से-कोशिश कदम</div><ol class="yet-steps"><li><span class="chk-mini"></span> ${esc(step1)}</li><li><span class="chk-mini"></span> ${esc(step2)}</li><li><span class="chk-mini"></span> ${esc(step3)}</li></ol></div>
      </div>
      <div class="yet-upgrade-banner">
        <strong>मेरा नया “अभी तक” वाला मजबूत वाक्य:</strong>
        <div class="yet-trace-line">“${esc(yetTruth)}”</div>
        <div class="write-blank-row">अपने शब्दों में लिखें: <span class="long-blank"></span></div>
      </div>
    </div>`;
  return { html, answer: yetTruth };
}

export function hiRenderBreathMaze({ shape, title, inhaleSec, holdSec, exhaleSec, cue }) {
  let svgPath = '';
  if (shape === 'infinity') {
    svgPath = `<path d="M120 110 C120 55 215 55 240 110 C265 165 360 165 360 110 C360 55 265 55 240 110 C215 165 120 165 120 110 Z" fill="none" stroke="${P.teal}" stroke-width="14" opacity="0.22"/><path d="M120 110 C120 55 215 55 240 110 C265 165 360 165 360 110 C360 55 265 55 240 110 C215 165 120 165 120 110 Z" fill="none" stroke="${P.navy}" stroke-width="3" stroke-dasharray="8,6"/><circle cx="240" cy="110" r="10" fill="${P.gold}" stroke="${P.navy}" stroke-width="2"/><text x="150" y="42" font-size="11" font-weight="800" fill="${P.teal}">साँस अंदर ${inhaleSec}s →</text><text x="295" y="185" font-size="11" font-weight="800" fill="${P.coral}">← साँस बाहर ${exhaleSec}s</text>`;
  } else if (shape === 'box') {
    svgPath = `<rect x="145" y="34" width="190" height="145" rx="16" fill="none" stroke="${P.sky}" stroke-width="14" opacity="0.24"/><rect x="145" y="34" width="190" height="145" rx="16" fill="none" stroke="${P.navy}" stroke-width="3" stroke-dasharray="8,6"/><circle cx="145" cy="179" r="9" fill="${P.teal}"/><text x="132" y="112" text-anchor="end" font-size="11" font-weight="800" fill="${P.teal}">↑ अंदर ${inhaleSec}s</text><text x="240" y="23" text-anchor="middle" font-size="11" font-weight="800" fill="${P.gold}">→ रोकें ${holdSec}s</text><text x="348" y="112" font-size="11" font-weight="800" fill="${P.coral}">↓ बाहर ${exhaleSec}s</text><text x="240" y="198" text-anchor="middle" font-size="11" font-weight="800" fill="${P.lavender}">← आराम ${holdSec}s</text>`;
  } else if (shape === 'wave') {
    svgPath = `<path d="M40 140 Q105 40 170 140 T300 140 T440 140" fill="none" stroke="${P.sky}" stroke-width="16" stroke-linecap="round" opacity="0.26"/><path d="M40 140 Q105 40 170 140 T300 140 T440 140" fill="none" stroke="${P.navy}" stroke-width="3" stroke-dasharray="8,6"/><circle cx="40" cy="140" r="9" fill="${P.teal}"/><circle cx="440" cy="140" r="9" fill="${P.coral}"/><text x="105" y="70" text-anchor="middle" font-size="11" font-weight="800" fill="${P.teal}">अंदर खींचें (${inhaleSec}s)</text><text x="235" y="175" text-anchor="middle" font-size="11" font-weight="800" fill="${P.coral}">धीरे छोड़ें (${exhaleSec}s)</text><text x="365" y="70" text-anchor="middle" font-size="11" font-weight="800" fill="${P.teal}">अंदर खींचें (${inhaleSec}s)</text>`;
  } else {
    svgPath = `<polygon points="240,28 380,175 100,175" fill="none" stroke="${P.lavender}" stroke-width="14" stroke-linejoin="round" opacity="0.25"/><polygon points="240,28 380,175 100,175" fill="none" stroke="${P.navy}" stroke-width="3" stroke-dasharray="8,6"/><circle cx="100" cy="175" r="9" fill="${P.teal}"/><text x="150" y="96" text-anchor="end" font-size="11" font-weight="800" fill="${P.teal}">चढ़ाई: अंदर ${inhaleSec}s ↗</text><text x="330" y="96" font-size="11" font-weight="800" fill="${P.coral}">↘ फिसलें: बाहर ${exhaleSec}s</text><text x="240" y="196" text-anchor="middle" font-size="11" font-weight="800" fill="${P.lavender}">← शांत मुस्कुराहट (${holdSec}s)</text>`;
  }
  const html = `
    <div class="eq-box breath-box">
      <div class="sub-label">शांति पथ — <strong>${esc(title)}</strong>: अपनी उँगली से 3 बार धीरे-धीरे ट्रेस करें!</div>
      <svg viewBox="0 0 480 210" class="breath-svg"><rect width="480" height="210" rx="12" fill="#FFFDF9" stroke="#E2D9C8" stroke-width="1.5"/>${svgPath}</svg>
      <div class="breath-rounds"><span>दौर 1: ☐</span><span>दौर 2: ☐</span><span>दौर 3: ☐</span><span class="breath-cue">${esc(cue)}</span></div>
    </div>`;
  return { html, answer: `3 धीमे ${title} श्वास दौर पूरे किए` };
}

export function hiRenderWorryVault({ thoughts, braveMantra }) {
  const html = `
    <div class="eq-box worry-box">
      <div class="sub-label">सोने से पहले दिमाग़ की सफ़ाई: हर विचार को सही जार से रेखा खींचकर जोड़ें!</div>
      <div class="worry-split">
        <div class="worry-list">${thoughts.map((t, i) => `<div class="worry-card"><span class="w-num">#${i + 1}</span><span>${esc(t.text)}</span></div>`).join('')}</div>
        <div class="worry-jars">
          <div class="jar-card" style="border-color:${P.teal};background:#F0FDF9;"><strong>✅ असली काम / हल</strong><span>(जिसे हम 10 सेकंड में ठीक कर सकते हैं!)</span></div>
          <div class="jar-card" style="border-color:${P.lavender};background:#F8F4FC;"><strong>👾 चालाक चिंता-राक्षस</strong><span>(रात का झूठा डर—इसे जार में बंद कर दें!)</span></div>
        </div>
      </div>
      <div class="yet-upgrade-banner" style="margin-top:8px;"><strong>रात का बहादुर सुरक्षा मंत्र:</strong> “${esc(braveMantra)}”</div>
    </div>`;
  return { html, answer: thoughts.map((t, i) => `#${i + 1}=${t.kind === 'real' ? 'असली हल' : 'चिंता-राक्षस'}`).join(', ') };
}

export function hiRenderEmpathy({ scene, charA, charB, feelingA, feelingB, kindOptions, bestIdx }) {
  const letters = ['क', 'ख', 'ग'];
  const html = `
    <div class="eq-box empathy-box">
      <div class="eq-scenario-pill"><strong>कहानी:</strong> ${esc(scene)}</div>
      <div class="emp-chars">
        <div class="emp-card"><div class="emp-name" style="color:${P.coral};">${esc(charA)} के दिल में कैसा लग रहा होगा?</div><div class="emp-blank">______________________</div></div>
        <div class="emp-card"><div class="emp-name" style="color:${P.sky};">${esc(charB)} के दिल में कैसा लग रहा होगा?</div><div class="emp-blank">______________________</div></div>
      </div>
      <div class="sub-label" style="margin-top:8px;">सबसे दयालु और समझदार कदम पर गोला लगाएँ:</div>
      <div class="emp-opts">${kindOptions.map((o, i) => `<div class="emp-opt"><span class="opt-circle">${letters[i]}</span><span>${esc(o)}</span></div>`).join('')}</div>
    </div>`;
  return { html, answer: `${charA}: ${feelingA}; ${charB}: ${feelingB}; सही कदम: ${letters[bestIdx]}` };
}

export function hiRenderTriggerScale({ problems }) {
  const html = `
    <div class="eq-box scale-box">
      <div class="sub-label">समस्या-आकार जासूस: 1 (छोटी गड़बड़) से 5 (बड़ी आपात स्थिति) पर गोला लगाएँ!</div>
      <div class="prob-list">${problems.map((p, i) => `<div class="prob-row"><div class="prob-text"><strong>#${i + 1}:</strong> ${esc(p.text)}</div><div class="prob-nums">${[1, 2, 3, 4, 5].map((n) => `<span class="p-num">${n}</span>`).join('')}</div></div>`).join('')}</div>
      <div class="scale-legend"><span><strong>1–2:</strong> छोटी बात (गहरी साँस लें!)</span><span><strong>3:</strong> मध्यम (मदद माँगें!)</span><span><strong>4–5:</strong> बड़ी बात (बड़ों को बुलाएँ!)</span></div>
    </div>`;
  return { html, answer: problems.map((p, i) => `#${i + 1}=आकार ${p.size}`).join(', ') };
}

export function hiRenderSelfTalk({ seed, criticLine, coachPhrase }) {
  const rng = mulberry32(seed);
  const words = coachPhrase.trim().split(/\s+/);
  const allAk = [];
  for (const w of words) for (const ak of splitAksharas(w)) if (!allAk.includes(ak)) allAk.push(ak);
  const pool = [...ICONS].sort(() => rng() - 0.5);
  const map = {};
  allAk.forEach((ak, i) => {
    map[ak] = `<svg viewBox="0 0 24 24" width="20" height="20">${pool[i % pool.length](ICON_COLS[i % ICON_COLS.length])}</svg>`;
  });
  const legend = allAk.map((ak) => `<div class="cipher-key-item">${map[ak]}<span class="cipher-letter">${esc(ak)}</span></div>`).join('');
  const phraseHtml = words.map((w) => `<div class="cipher-word">${splitAksharas(w).map((ak) => `<div class="cipher-cell"><div class="cipher-sym">${map[ak]}</div><div class="cipher-blank"></div></div>`).join('')}</div>`).join('');
  const html = `
    <div class="eq-box selftalk-box">
      <div class="critic-strip">🚫 <strong>नाराज़ भीतरी आवाज़ कहती है:</strong> “${esc(criticLine)}”</div>
      <div class="sub-label">कोड खोलकर जानें कि आपका <u>प्यारा भीतरी कोच</u> क्या कहता है:</div>
      <div class="cipher-legend">${legend}</div>
      <div class="cipher-phrase">${phraseHtml}</div>
    </div>`;
  return { html, answer: coachPhrase };
}

export function hiRenderCalmWheel({ triggerName, tools }) {
  const cx = 135, cy = 115, r = 102;
  const fills = ['#FCE7DF', '#FEF3C7', '#E6F5F0', '#EDE9FE', '#E0F2FE', '#FDF2F8'];
  let slices = '';
  for (let i = 0; i < 6; i++) {
    const a1 = (i * 60 - 90) * (Math.PI / 180), a2 = ((i + 1) * 60 - 90) * (Math.PI / 180);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1), x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    const mid = ((i * 60 + 30) - 90) * (Math.PI / 180), tx = cx + r * 0.65 * Math.cos(mid), ty = cy + r * 0.65 * Math.sin(mid);
    const ws = String(tools[i]).split(' ');
    const l1 = ws.slice(0, Math.ceil(ws.length / 2)).join(' '), l2 = ws.slice(Math.ceil(ws.length / 2)).join(' ');
    const txt = l2
      ? `<text x="${tx.toFixed(1)}" y="${(ty - 4).toFixed(1)}" text-anchor="middle" font-size="8.4" font-weight="800" fill="${P.navy}"><tspan x="${tx.toFixed(1)}" dy="0">${esc(l1)}</tspan><tspan x="${tx.toFixed(1)}" dy="11">${esc(l2)}</tspan></text>`
      : `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-size="8.6" font-weight="800" fill="${P.navy}">${esc(l1)}</text>`;
    slices += `<path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 0,1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${fills[i]}" stroke="${P.navy}" stroke-width="1.8"/>${txt}`;
  }
  const html = `
    <div class="eq-box wheel-box">
      <div class="wheel-split">
        <svg viewBox="0 0 270 230" class="wheel-svg">${slices}<circle cx="${cx}" cy="${cy}" r="23" fill="#FFFFFF" stroke="${P.navy}" stroke-width="2"/><text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle" font-size="8.5" font-weight="900" fill="${P.coral}">शांत</text></svg>
        <div class="wheel-plan">
          <div class="sub-label">जब “${esc(triggerName)}” हो:</div>
          <p class="mini-note">चक्र पर अपने <strong>3 सबसे पसंदीदा</strong> शांत होने के तरीकों में रंग भरें और नीचे लिखें:</p>
          <div class="plan-card"><div>पहला उपाय: <span class="inline-blank"></span></div><div>दूसरा उपाय: <span class="inline-blank"></span></div><div>तीसरा उपाय: <span class="inline-blank"></span></div></div>
        </div>
      </div>
    </div>`;
  return { html, answer: `पसंदीदा शांत उपाय: ${tools.join(', ')}` };
}

export function hiRenderBraveLadder({ fearGoal, rungs }) {
  const html = `
    <div class="eq-box ladder-box">
      <div class="sub-label">साहस की सीढ़ी: लक्ष्य <strong>“${esc(fearGoal)}”</strong> तक पहुँचने के हर छोटे कदम पर ✓ लगाएँ!</div>
      <div class="ladder-wrap">
        <div class="ladder-rung rung-4"><span class="r-badge" style="background:${P.gold};color:${P.navy};">कदम 4 (हीरो!)</span><span>${esc(rungs[3])}</span><span class="chk-mini"></span></div>
        <div class="ladder-rung rung-3"><span class="r-badge" style="background:${P.coral};">कदम 3</span><span>${esc(rungs[2])}</span><span class="chk-mini"></span></div>
        <div class="ladder-rung rung-2"><span class="r-badge" style="background:${P.sky};">कदम 2</span><span>${esc(rungs[1])}</span><span class="chk-mini"></span></div>
        <div class="ladder-rung rung-1"><span class="r-badge" style="background:${P.teal};">कदम 1 (आसान!)</span><span>${esc(rungs[0])}</span><span class="chk-mini"></span></div>
      </div>
    </div>`;
  return { html, answer: `4-कदम साहस सीढ़ी: ${fearGoal}` };
}

export function hiRenderGratitudeStars({ starName, pts }) {
  const dots = pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${P.gold}" stroke="${P.navy}" stroke-width="1.4"/><text x="${x + 7}" y="${y - 5}" font-size="9.5" font-weight="900" fill="#FFF8E6">${i + 1}</text>`).join('');
  const html = `
    <div class="eq-box star-box">
      <div class="star-split">
        <div class="star-canvas-wrap">
          <div class="sub-label">तारे जोड़ें 1→${pts.length} (${esc(starName)}):</div>
          <svg viewBox="0 0 210 185" class="night-svg"><rect width="210" height="185" rx="12" fill="#1E293B"/><circle cx="28" cy="24" r="1.5" fill="#FFF" opacity="0.6"/><circle cx="182" cy="30" r="1.8" fill="#FFF" opacity="0.7"/>${dots}</svg>
        </div>
        <div class="grat-lines">
          <div class="sub-label">सोने से पहले दिमाग़ का शांत ताला (3 अच्छी बातें):</div>
          <div class="g-item">1. आज मुझे खुद पर गर्व हुआ जब: <span class="write-line-full"></span></div>
          <div class="g-item">2. आज किसने मेरे साथ अच्छा व्यवहार किया: <span class="write-line-full"></span></div>
          <div class="g-item">3. एक छोटी गलती जिसके लिए मैंने खुद को माफ़ किया: <span class="write-line-full"></span></div>
        </div>
      </div>
    </div>`;
  return { html, answer: `तारे 1-${pts.length} जोड़ने पर ${starName} बनता है` };
}

// ============================================================================
// BOOK 3 (HINDI - ₹ RUPEES) CEO ENGINES
// ============================================================================
export function hiRenderJars({ earnedFrom, totalRs, saveGoal }) {
  const saveA = Math.round(totalRs * 0.5), spendA = Math.round(totalRs * 0.3), shareA = totalRs - saveA - spendA;
  const coins = Array.from({ length: Math.min(12, Math.floor(totalRs / 10)) }, () => `<span class="coin-dot">₹10</span>`).join('');
  const html = `
    <div class="ceo-box jars-box">
      <div class="ceo-banner"><strong>कमाई का दिन!</strong> आपने <strong>₹${totalRs}</strong> कमाए: <em>${esc(earnedFrom)}</em></div>
      <div class="coin-pile">${coins}</div>
      <div class="sub-label" style="margin-top:6px;">अपने ₹${totalRs} को तीनों स्मार्ट CEO गुल्लकों में बाँटें (कुल ₹${totalRs} होना चाहिए!):</div>
      <div class="three-jars-grid">
        <div class="jar-panel" style="border-color:${P.teal};background:#F0FDF9;"><div class="jar-title" style="color:${P.teal};">🌱 बचत (SAVE)</div><div class="jar-sub">बड़े लक्ष्य के लिए: ${esc(saveGoal)}</div><div class="jar-write">₹ <span class="mini-line"></span></div></div>
        <div class="jar-panel" style="border-color:${P.gold};background:#FFFBEB;"><div class="jar-title" style="color:#B45309;">🛍️ खर्च (SPEND)</div><div class="jar-sub">आज की छोटी खुशी के लिए</div><div class="jar-write">₹ <span class="mini-line"></span></div></div>
        <div class="jar-panel" style="border-color:${P.coral};background:#FFF5F2;"><div class="jar-title" style="color:${P.coral};">🤝 मदद (SHARE)</div><div class="jar-sub">दूसरों की मदद / दान के लिए</div><div class="jar-write">₹ <span class="mini-line"></span></div></div>
      </div>
      <div class="jar-check-row">जोड़ जाँचें: बचत ₹____ + खर्च ₹____ + मदद ₹____ = <strong>₹${totalRs}</strong>!</div>
    </div>`;
  return { html, answer: `संतुलित बँटवारा (₹${totalRs}): बचत ₹${saveA}, खर्च ₹${spendA}, मदद ₹${shareA}` };
}

export function hiRenderWants({ items, trapNote }) {
  const html = `
    <div class="ceo-box wants-box">
      <div class="sub-label">CEO खरीदारी परीक्षा: <strong>ज़रूरत</strong> (सेहत/सुरक्षा) या <strong>चाहत</strong> (मज़ेदार शौक) पर गोला लगाएँ!</div>
      <div class="wants-list">${items.map((it, i) => `<div class="want-row"><span class="want-item"><strong>#${i + 1}:</strong> ${esc(it.label)}</span><div class="want-choices"><span class="pill-choice">ज़रूरत</span><span class="pill-choice">चाहत</span></div></div>`).join('')}</div>
      <div class="ceo-tip-strip">⏳ <strong>48-घंटे का CEO नियम:</strong> ${esc(trapNote)}</div>
    </div>`;
  return { html, answer: items.map((it, i) => `#${i + 1}=${it.kind === 'need' ? 'ज़रूरत' : 'चाहत'}`).join(', ') };
}

export function hiRenderBizMath({ bizName, itemWord, costPer, pricePer, qtySold, bonusQ }) {
  const sales = pricePer * qtySold, cost = costPer * qtySold, profit = sales - cost;
  const html = `
    <div class="ceo-box biz-box">
      <div class="ceo-banner"><strong>स्टार्टअप खाता-बही:</strong> ${esc(bizName)}!</div>
      <div class="biz-stats">
        <div class="biz-stat"><span>1 की लागत</span><strong>₹${costPer}</strong></div>
        <div class="biz-stat"><span>बिक्री कीमत</span><strong>₹${pricePer}</strong></div>
        <div class="biz-stat"><span>कुल बिके (${esc(itemWord)})</span><strong>${qtySold}</strong></div>
      </div>
      <div class="biz-calc-rows">
        <div class="calc-line">1. कुल कमाई (${qtySold} × ₹${pricePer}) = ₹ <span class="mini-line"></span></div>
        <div class="calc-line">2. कुल सामग्री लागत (${qtySold} × ₹${costPer}) = ₹ <span class="mini-line"></span></div>
        <div class="calc-line" style="color:${P.teal};font-weight:900;">3. असली मुनाफ़ा / प्रॉफ़िट (कमाई − लागत) = ₹ <span class="mini-line"></span></div>
      </div>
      <div class="ceo-tip-strip">🤝 <strong>ग्राहक सवाल:</strong> ${esc(bonusQ)}</div>
    </div>`;
  return { html, answer: `बिक्री=₹${sales}, लागत=₹${cost}, असली मुनाफ़ा=₹${profit}` };
}

export function hiRenderHabits({ taskTitle, scrambledSteps, correctOrder }) {
  const html = `
    <div class="ceo-box habit-box">
      <div class="sub-label">आत्मनिर्भर मिशन: <u>${esc(taskTitle)}</u> के लिए कदमों को सही क्रम <strong>1, 2, 3, 4</strong> में नंबर दें!</div>
      <div class="habit-list">${scrambledSteps.map((s) => `<div class="habit-row"><span class="habit-num-box"></span><span class="habit-txt">${esc(s)}</span></div>`).join('')}</div>
      <div class="habit-proof"><strong>असली परीक्षा:</strong> क्या आज मैंने बिना टोका-टाकी के यह काम खुद किया? ☐ हाँ! ☐ कोशिश जारी!</div>
    </div>`;
  return { html, answer: `ऊपर से नीचे सही क्रम: ${correctOrder.join(', ')}` };
}

export function hiRenderManners({ situation, options, bestIdx }) {
  const letters = ['क', 'ख', 'ग'];
  const html = `
    <div class="ceo-box manners-box">
      <div class="ceo-banner"><strong>शिष्टाचार स्थिति:</strong> ${esc(situation)}</div>
      <div class="sub-label">समझदार और विनम्र “नन्हा CEO” वाले जवाब पर गोला लगाएँ:</div>
      <div class="manners-opts">${options.map((o, i) => `<div class="manner-card"><span class="opt-circle">${letters[i]}</span><span>${esc(o)}</span></div>`).join('')}</div>
      <div class="ceo-tip-strip">👀 <strong>संस्कार टिप:</strong> “कृपया (Please)” और “धन्यवाद (Thank You)” बोलते समय सामने वाले की आँखों में देखकर मुस्कुराएँ!</div>
    </div>`;
  return { html, answer: `सही जवाब: ${letters[bestIdx]} (${options[bestIdx]})` };
}

export function hiRenderGrocery({ budget, shelfItems, goalRule }) {
  const html = `
    <div class="ceo-box grocery-box">
      <div class="ceo-banner"><strong>कुल बजट: ₹${budget}</strong> — ${esc(goalRule)}</div>
      <div class="shelf-grid">${shelfItems.map((it) => `<div class="shelf-item"><div class="shelf-top"><strong>${esc(it.name)}</strong><span class="price-tag">₹${it.price}</span></div><span class="shelf-cat">${esc(it.tag)}</span></div>`).join('')}</div>
      <div class="grocery-receipt"><span>मेरी टोकरी: _________________________</span><span>कुल खर्च: ₹____</span><span>बचे हुए पैसे: ₹____</span></div>
    </div>`;
  return { html, answer: `₹${budget} के अंदर नियम के अनुसार सही चुनाव (खर्च + बचे = ₹${budget})` };
}

export function hiRenderAdDetect({ productName, adClaims, tricks }) {
  const html = `
    <div class="ceo-box ad-box">
      <div class="sub-label">विज्ञापन जासूस: इस नकली विज्ञापन में छिपी <strong>3 चालाक तरकीबों</strong> पर गोला लगाएँ!</div>
      <div class="fake-ad-poster">
        <div class="ad-flash">⚡ महा धमाका सेल! केवल 9 सेकंड बाकी! ⚡</div>
        <div class="ad-prod">${esc(productName)}</div>
        <div class="ad-claim">${esc(adClaims)}</div>
        <div class="ad-fine">*शर्तें लागू: बैटरी (₹300) अलग से लेनी होगी। धरती पर काम करने की गारंटी नहीं।</div>
      </div>
      <div class="tricks-check"><strong>आपने कौन-सी चाल पकड़ी?</strong> ${tricks.map((t) => `<span class="trick-pill">☐ ${esc(t)}</span>`).join(' ')}</div>
    </div>`;
  return { html, answer: `पकड़ी गई चालें: ${tricks.join(', ')}` };
}

export function hiRenderSafety({ scenario, steps, questionLabel }) {
  const html = `
    <div class="ceo-box safety-box">
      <div class="ceo-banner" style="background:#FFF1F0;border-color:${P.coral};"><strong>सुरक्षा अभ्यास:</strong> ${esc(scenario)}</div>
      <div class="safety-cols">
        <div class="safety-practice">
          <div class="sub-label">${esc(questionLabel)}</div>
          <div class="phone-boxes">${Array.from({ length: 10 }, (_, i) => `${i === 5 ? '<span class="dash">-</span>' : ''}<span class="num-sq"></span>`).join('')}</div>
          <p class="mini-note" style="margin-top:6px;">मम्मी/पापा से जाँच करवाएँ कि क्या आपको यह ज़रूरी नंबर/पता याद है!</p>
        </div>
        <div class="safety-rules"><div class="sub-label">समझदार सुरक्षा कदम (पढ़कर ✓ लगाएँ):</div>${steps.map((s) => `<div class="safe-row"><span class="chk-mini"></span><span>${esc(s)}</span></div>`).join('')}</div>
      </div>
    </div>`;
  return { html, answer: `अभिभावक द्वारा नंबर/पता जाँच व ${steps.length} सुरक्षा कदम पूरे` };
}

export function hiRenderTime({ blockTitle, totalMins, activities }) {
  const html = `
    <div class="ceo-box time-box">
      <div class="ceo-banner"><strong>समय प्रबंधन (${esc(blockTitle)}):</strong> आपके पास <strong>${totalMins} मिनट</strong> हैं!</div>
      <div class="sub-label">अपनी समय-सारणी भरें ताकि सारे काम ${totalMins} मिनट में पूरे हो जाएँ:</div>
      <div class="time-slots">${activities.map((a) => `<div class="time-row"><span class="time-act">${esc(a.label)}</span><span class="time-suggest">(सुझाव: ${a.mins} मि.)</span><span class="time-write">मेरा प्लान: ____ मि.</span></div>`).join('')}</div>
      <div class="jar-check-row">कुल समय = ______ मिनट (अधिकतम <strong>${totalMins}</strong> मिनट से कम या बराबर!)</div>
    </div>`;
  return { html, answer: `सुझावित समय का जोड़ = ${activities.reduce((a, b) => a + b.mins, 0)} मिनट` };
}

export function hiRenderDecision({ dilemma, choiceA, choiceB, wiseChoice }) {
  const html = `
    <div class="ceo-box decide-box">
      <div class="ceo-banner"><strong>CEO दुविधा:</strong> ${esc(dilemma)}</div>
      <div class="decide-grid">
        <div class="decide-card"><div class="d-head" style="background:${P.coral};">विकल्प क (तुरंत मज़ा)</div><p class="d-text">${esc(choiceA.label)}</p><div class="d-conseq"><strong>कल का नतीजा:</strong> ${esc(choiceA.later)}</div></div>
        <div class="decide-card"><div class="d-head" style="background:${P.teal};">विकल्प ख (समझदार फैसला)</div><p class="d-text">${esc(choiceB.label)}</p><div class="d-conseq"><strong>कल का नतीजा:</strong> ${esc(choiceB.later)}</div></div>
      </div>
      <div class="decide-pick">मेरा समझदार वोट: ☐ विकल्प क  ☐ विकल्प ख — क्यों? <span class="long-blank" style="width:220px;"></span></div>
    </div>`;
  return { html, answer: wiseChoice };
}
