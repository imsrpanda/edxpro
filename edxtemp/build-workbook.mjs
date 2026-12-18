import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { getAllDays, PILLARS } from './days-data.mjs';
import {
  renderMazePuzzle,
  renderCipherPuzzle,
  renderStroopPuzzle,
  renderMirrorPuzzle,
  renderLogicGridPuzzle,
  renderMatrixPuzzle,
  renderCoordsPuzzle,
  renderMemoryPuzzle,
  renderBalancePuzzle,
  renderShapeSpyPuzzle,
} from './puzzle-engines.mjs';

const OUT_DIR = path.resolve('edxtemp');
const ASSETS_DIR = path.join(OUT_DIR, 'assets');

function imgUri(filename) {
  return pathToFileURL(path.join(ASSETS_DIR, filename)).href;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPuzzleForDay(dayObj) {
  const cfg = dayObj.puzzleConfig;
  switch (dayObj.puzzleType) {
    case 'maze': return renderMazePuzzle(cfg);
    case 'cipher': return renderCipherPuzzle(cfg);
    case 'stroop': return renderStroopPuzzle(cfg);
    case 'mirror': return renderMirrorPuzzle(cfg);
    case 'logic': return renderLogicGridPuzzle(cfg);
    case 'matrix': return renderMatrixPuzzle(cfg);
    case 'coords': return renderCoordsPuzzle(cfg);
    case 'memory': return renderMemoryPuzzle(cfg);
    case 'balance': return renderBalancePuzzle(cfg);
    case 'shapespy': return renderShapeSpyPuzzle(cfg);
    default: throw new Error(`Unknown puzzleType: ${dayObj.puzzleType}`);
  }
}

function buildCoverPage() {
  const coverSrc = imgUri('cover-watercolor.png');
  return `
  <section class="page cover-page">
    <img src="${coverSrc}" class="cover-bg-img" alt="Watercolor Book Cover" />
    <div class="cover-overlay">
      <div class="cover-top-pill">60-DAY SCREEN-FREE COGNITIVE WORKBOOK • AGES 5–9</div>
      <div class="cover-title-block">
        <div class="cover-kicker">60 DAYS OF</div>
        <h1 class="cover-main-title">BRAIN GAINS</h1>
        <div class="cover-funny-banner">(So You Can Drink Your Coffee Hot)</div>
      </div>
      <p class="cover-subtitle">
        Zero-prep daily mazes, secret agent ciphers, memory traps, logic mysteries &amp; silly sketchpads—scientifically sneaky brain training for kids, pure morning peace for parents.
      </p>
      <div class="cover-bottom-bar">
        <span>★ Parent Field Guide</span>
        <span>•</span>
        <span>★ 60-Day Progress Map</span>
        <span>•</span>
        <span>★ 60 Standalone Missions</span>
        <span>•</span>
        <span>★ Answer Key &amp; Certificate</span>
      </div>
    </div>
  </section>`;
}

function buildParentGuidePages() {
  const mascotSrc = imgUri('mascot-brain-coffee.jpg');
  const pillarCards = Object.entries(PILLARS)
    .map(
      ([name, info]) => `
      <div class="pillar-card" style="border-top: 4px solid ${info.color};">
        <div class="pillar-card-head">
          <span class="pillar-tag" style="background:${info.color};">${info.tag}</span>
          <strong>${escapeHtml(name)}</strong>
        </div>
        <p>${escapeHtml(info.tip)}</p>
      </div>`
    )
    .join('');

  const page2 = `
  <section class="page guide-page">
    <div class="guide-header">
      <div>
        <div class="eyebrow">PARENT FIELD GUIDE • PAGE 1 OF 2</div>
        <h2 class="guide-h2">Welcome, Tired Grown-Up.<br/>Your Coffee Deserves Better.</h2>
      </div>
      <img src="${mascotSrc}" class="guide-mascot" alt="Brain Buddy and Hot Coffee" />
    </div>

    <div class="guide-intro-box">
      <p><strong>Let’s be honest:</strong> You didn’t buy this book because you wanted to give a lecture on neuroplasticity at 7:15 AM. You bought it because you love your kid’s brilliant, chaotic little brain—and you also want <strong>12 to 15 uninterrupted minutes</strong> to drink a beverage before it turns into iced sadness.</p>
      <p style="margin-top:6px;">The good news? Developmental neuroscience agrees with your morning survival instinct. Between ages <strong>5 and 9</strong>, your child’s <strong>prefrontal cortex</strong> (the brain’s “air traffic control center”) is in a golden window of growth. Research by cognitive neuroscientists shows that kids build lasting <strong>Executive Function</strong> best through short, playful, progressively challenging, screen-free problem solving—not passive videos.</p>
    </div>

    <h3 class="guide-h3">The 6 Brain Superpowers Trained Inside This Book</h3>
    <div class="pillar-grid">${pillarCards}</div>

    <div class="guide-science-strip">
      <strong>Why “Progressive Scaffolding” Works:</strong> Days 1–15 build fast confidence; Days 16–30 add impulse-control traps &amp; rule switches; Days 31–45 introduce multi-clue deduction; Days 46–60 combine memory, math, and strategy for true “Brain Master” stamina.
    </div>
    <div class="page-foot">60 Days of Brain Gains • Parent Field Guide • Page 2</div>
  </section>`;

  const page3 = `
  <section class="page guide-page">
    <div class="eyebrow">PARENT FIELD GUIDE • PAGE 2 OF 2</div>
    <h2 class="guide-h2">The 3-Step Hot-Coffee Routine<br/>(Zero Hovering Required)</h2>

    <div class="routine-steps">
      <div class="routine-card">
        <div class="routine-num" style="background:#E07A5F;">1</div>
        <div>
          <h4>Print One Sheet &amp; Hand Over Tools</h4>
          <p>Print today’s standalone mission sheet (or print a weekly batch!). Give your child a pencil with an eraser, a few crayons or markers, and say: <em>“Mission #X is ready—wake me when you’ve cracked the bonus code!”</em></p>
        </div>
      </div>
      <div class="routine-card">
        <div class="routine-num" style="background:#3D8B7D;">2</div>
        <div>
          <h4>Use the “1-Clue Rule” (Resist Rescuing!)</h4>
          <p>If your child gets stuck, don’t grab the pencil. Ask: <em>“Read the clue out loud—what’s one thing you know for sure?”</em> Productive struggle is literally how neural pathways strengthen. (And if you need a sanity check, peek at Pages 65–66!)</p>
        </div>
      </div>
      <div class="routine-card">
        <div class="routine-num" style="background:#E9B44C;">3</div>
        <div>
          <h4>Color the Map &amp; Rate Your Coffee</h4>
          <p>When they finish the puzzle, sketchpad, and mini A=1..Z=26 code, they fill in today’s milestone on the <strong>60-Day Progress Map</strong>—and check whether your coffee stayed <strong>Still Hot!</strong></p>
        </div>
      </div>
    </div>

    <h3 class="guide-h3" style="margin-top:14px;">The 4-Phase Brain Adventure Roadmap</h3>
    <div class="phase-roadmap">
      <div class="phase-pill" style="border-left:5px solid #3D8B7D;">
        <strong>Days 1–15: Warm-Up &amp; Spark</strong>
        <span>Friendly mazes, simple mirror shapes, 3-item mysteries &amp; playful warm-ups.</span>
      </div>
      <div class="phase-pill" style="border-left:5px solid #4A90E2;">
        <strong>Days 16–30: Focus &amp; Flex</strong>
        <span>Stroop color/size traps, 5×5 treasure maps, pattern matrices &amp; opposite reflexes.</span>
      </div>
      <div class="phase-pill" style="border-left:5px solid #8E5572;">
        <strong>Days 31–45: Master Detective</strong>
        <span>4×4 logic matrices, tricky ciphers, working-memory fold trays &amp; multi-step scales.</span>
      </div>
      <div class="phase-pill" style="border-left:5px solid #E07A5F;">
        <strong>Days 46–60: Grand Brain Master</strong>
        <span>High-challenge mazes, 6×6 maps, multi-rule deduction &amp; the Day 60 Boss Vault!</span>
      </div>
    </div>

    <div class="early-finisher-box">
      <strong>⚡ What if my kid finishes in 4 minutes? (3 Instant Extensions)</strong>
      <ul>
        <li><strong>“Explain It To The Mug”:</strong> Ask them to teach the puzzle back to you in 2 sentences.</li>
        <li><strong>“Design Mode”:</strong> Flip the sheet over and tell them to invent a puzzle to stump YOU tomorrow.</li>
        <li><strong>“Color Upgrade”:</strong> Challenge them to shade their Sketchpad creation with at least 4 colors and labels.</li>
      </ul>
    </div>
    <div class="page-foot">60 Days of Brain Gains • Parent Field Guide • Page 3</div>
  </section>`;

  return page2 + page3;
}

function buildTrackerPage() {
  const mascotSrc = imgUri('mascot-brain-coffee.jpg');
  const nodes = [];
  for (let d = 1; d <= 60; d++) {
    const phaseColor = d <= 15 ? '#3D8B7D' : d <= 30 ? '#4A90E2' : d <= 45 ? '#8E5572' : '#E07A5F';
    const isMilestone = d === 15 || d === 30 || d === 45 || d === 60;
    nodes.push(`
      <div class="tracker-node ${isMilestone ? 'milestone-node' : ''}" style="border-color:${phaseColor};">
        <span class="t-num" style="color:${phaseColor};">${d}</span>
        <span class="t-sub">${d === 60 ? '🏆 BOSS' : isMilestone ? '★ GOAL' : '☕'}</span>
      </div>`);
  }

  return `
  <section class="page tracker-page">
    <div class="tracker-top">
      <div>
        <div class="eyebrow">60-DAY PROGRESS TRACKER • COLOR ONE CIRCLE EACH DAY!</div>
        <h2 class="guide-h2" style="margin-bottom:4px;">The Brain Gains &amp; Hot Coffee Trail</h2>
        <div class="agent-meta-row">
          <span>Agent Name: <span class="write-line" style="width:170px;"></span></span>
          <span>Start Date: <span class="write-line" style="width:110px;"></span></span>
        </div>
      </div>
      <img src="${mascotSrc}" class="tracker-mascot" alt="Mascot" />
    </div>

    <div class="tracker-legend">
      <span class="t-leg"><i style="background:#3D8B7D;"></i> Days 1–15: Warm-Up</span>
      <span class="t-leg"><i style="background:#4A90E2;"></i> Days 16–30: Focus &amp; Flex</span>
      <span class="t-leg"><i style="background:#8E5572;"></i> Days 31–45: Detective</span>
      <span class="t-leg"><i style="background:#E07A5F;"></i> Days 46–60: Brain Master</span>
    </div>

    <div class="tracker-grid">${nodes.join('')}</div>

    <div class="coffee-tally-bar">
      <strong>Parent Hot-Coffee Tally (Check 1 mug every 10 completed days!):</strong>
      <div class="coffee-cups-row">
        <span>10 Days ☕</span>
        <span>20 Days ☕</span>
        <span>30 Days ☕</span>
        <span>40 Days ☕</span>
        <span>50 Days ☕</span>
        <span>60 Days 🏆☕</span>
      </div>
    </div>

    <div class="reward-pact-grid">
      <div class="reward-box">
        <div class="sub-label">DAY 30 HALFWAY REWARD PACT:</div>
        <p>When I finish 30 Brain Missions, we celebrate with: <span class="write-line" style="width:95%;"></span></p>
      </div>
      <div class="reward-box">
        <div class="sub-label">DAY 60 GRAND MASTER PRIZE:</div>
        <p>When I unlock the Final Certificate, I earn: <span class="write-line" style="width:95%;"></span></p>
      </div>
    </div>
    <div class="page-foot">60 Days of Brain Gains • 60-Day Progress Tracker • Page 4</div>
  </section>`;
}

function buildDailySheet(dayObj, renderedPuzzle) {
  const pillarInfo = PILLARS[dayObj.pillar];
  const dayStr = String(dayObj.day).padStart(2, '0');
  const blankLetters = Array.from({ length: dayObj.miniCode.wordLength }, () => `<span class="mini-code-box"></span>`).join('');

  return `
  <section class="page daily-page">
    <div class="daily-top-bar" style="border-bottom: 2.5px solid ${pillarInfo.color};">
      <div class="day-badge" style="background:${pillarInfo.color};">DAY ${dayStr}</div>
      <div class="daily-meta-pills">
        <span class="phase-chip">${escapeHtml(dayObj.phase)}</span>
        <span class="pillar-chip" style="color:${pillarInfo.color};border-color:${pillarInfo.color};">★ ${escapeHtml(dayObj.pillar.toUpperCase())}</span>
        <span class="coffee-chip">☕ ${escapeHtml(dayObj.coffeeMin)}</span>
      </div>
    </div>

    <div class="mission-header">
      <h2 class="mission-title">${escapeHtml(dayObj.title)}</h2>
      <div class="mission-brief">
        <span class="brief-badge">KID MISSION:</span>
        <span>${escapeHtml(dayObj.instruction)}</span>
      </div>
    </div>

    <div class="main-puzzle-zone">
      ${renderedPuzzle.html}
    </div>

    <div class="sketchpad-zone">
      <div class="sketchpad-head">
        <span class="sketch-tag">CREATOR'S SKETCHPAD</span>
        <span class="sketch-prompt">${escapeHtml(dayObj.drawPrompt)}</span>
      </div>
      <div class="sketch-canvas"></div>
    </div>

    <div class="bottom-quest-grid">
      <div class="bonus-code-card">
        <div class="sub-label">BONUS SECRET CODE (A=1, B=2, C=3 ... Z=26)</div>
        <div class="mini-code-str">${escapeHtml(dayObj.miniCode.prompt.replace('Mini A=1, B=2, C=3... ', ''))}</div>
        <div class="mini-code-boxes">${blankLetters}</div>
      </div>

      <div class="checklist-card">
        <div class="sub-label">DAILY CHECKLIST &amp; COFFEE METER</div>
        <div class="chk-list">
          <label><span class="chk-box"></span> Read or heard today’s mission</label>
          <label><span class="chk-box"></span> Solved the Brain Puzzle</label>
          <label><span class="chk-box"></span> Finished sketch &amp; secret code</label>
        </div>
        <div class="meter-row">
          <span>Rating: ☆ ☆ ☆</span>
          <span>Coffee: ☐ Hot! ☐ Warm ☐ Iced</span>
        </div>
      </div>
    </div>
    <div class="page-foot">60 Days of Brain Gains • Day ${dayObj.day} of 60 • Page ${dayObj.day + 4}</div>
  </section>`;
}

function buildAnswerKeyPages(allDays, puzzleResults) {
  const buildHalf = (slice, titleRange, pageNum) => {
    const items = slice
      .map((d) => {
        const res = puzzleResults[d.day - 1];
        return `
        <div class="ans-item">
          <div class="ans-head"><strong>Day ${d.day}</strong> <span>(${escapeHtml(d.puzzleType.toUpperCase())})</span></div>
          <div class="ans-main">${escapeHtml(res.answer)}</div>
          <div class="ans-bonus">Bonus Code: <strong>${escapeHtml(d.miniCode.answer)}</strong></div>
        </div>`;
      })
      .join('');
    return `
    <section class="page answer-page">
      <div class="eyebrow">PARENT QUICK-PEEK DECODER &amp; ANSWER KEY</div>
      <h2 class="guide-h2" style="margin-bottom:8px;">Mission Solutions: ${titleRange}</h2>
      <p class="mini-note" style="margin-bottom:10px;">Keep these two pages folded back (or hidden by the toaster) so curious secret agents don’t peek!</p>
      <div class="ans-grid">${items}</div>
      <div class="page-foot">60 Days of Brain Gains • Answer Key • Page ${pageNum}</div>
    </section>`;
  };

  return (
    buildHalf(allDays.slice(0, 30), 'Days 1–30', 65) +
    buildHalf(allDays.slice(30, 60), 'Days 31–60', 66)
  );
}

function buildCertificatePage() {
  const sealSrc = imgUri('certificate-seal.jpg');
  return `
  <section class="page cert-page">
    <div class="cert-outer-border">
      <div class="cert-inner-border">
        <div class="cert-top-tag">OFFICIAL GRADUATION AWARD • 60 DAYS COMPLETE</div>
        <h1 class="cert-title">Certified Grand Brain Master</h1>
        <p class="cert-lead">This prestigious award is proudly presented to</p>
        <div class="cert-name-line"></div>
        <p class="cert-body">
          For demonstrating extraordinary <strong>Working Memory</strong>, unstoppable <strong>Impulse Control</strong>,
          <strong>Flexible Thinking</strong>, <strong>Spatial Radar</strong>, <strong>Logic Detective</strong> skills, and wild <strong>Creative Spark</strong> across all 60 standalone Brain Missions—and for officially granting their grown-up <strong>60 glorious cups of hot coffee</strong>.
        </p>

        <div class="cert-seal-wrap">
          <img src="${sealSrc}" class="cert-seal-img" alt="Watercolor Gold Seal Wreath" />
          <div class="cert-seal-center">60/60<br/>DAYS<br/>★ ★ ★</div>
        </div>

        <div class="cert-sigs">
          <div class="sig-col">
            <div class="sig-line"></div>
            <span>Official Brain Master (Child Signature)</span>
          </div>
          <div class="sig-col">
            <div class="sig-line"></div>
            <span>Chief Coffee Officer (Parent Signature)</span>
          </div>
          <div class="sig-col">
            <div class="sig-line"></div>
            <span>Graduation Date</span>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function buildStyles() {
  return `
  <style>
    @page {
      size: letter;
      margin: 0;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      color: #1E293B;
      background: #FFFFFF;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .page {
      width: 8.5in;
      height: 11in;
      position: relative;
      overflow: hidden;
      page-break-after: always;
      background: #FDFBF6;
    }
    .page:last-child { page-break-after: auto; }

    /* COVER PAGE */
    .cover-page { padding: 0; }
    .cover-bg-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .cover-overlay {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 0.48in 0.6in 0.34in;
      text-align: center;
    }
    .cover-top-pill {
      background: #1E293B;
      color: #FDF8EE;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.8px;
      padding: 7px 18px;
      border-radius: 999px;
      box-shadow: 0 3px 10px rgba(30,41,59,0.16);
    }
    .cover-title-block { margin-top: 22px; }
    .cover-kicker {
      font-family: 'Rockwell', 'Georgia', serif;
      font-size: 26px;
      font-weight: 800;
      letter-spacing: 4px;
      color: #3D8B7D;
    }
    .cover-main-title {
      font-family: 'Arial Rounded MT Bold', 'Rockwell', sans-serif;
      font-size: 68px;
      line-height: 0.98;
      color: #1E293B;
      letter-spacing: 1px;
      text-shadow: 0 3px 0 rgba(255,255,255,0.85);
      margin: 4px 0 12px;
    }
    .cover-funny-banner {
      display: inline-block;
      background: #E07A5F;
      color: #FFFFFF;
      font-family: 'Georgia', serif;
      font-style: italic;
      font-size: 22px;
      font-weight: 700;
      padding: 9px 24px;
      border-radius: 14px;
      border: 2.5px solid #1E293B;
      box-shadow: 4px 4px 0 #1E293B;
      transform: rotate(-1.2deg);
    }
    .cover-subtitle {
      margin-top: 16px;
      max-width: 540px;
      font-size: 13.5px;
      line-height: 1.45;
      color: #334155;
      font-weight: 600;
      background: rgba(253, 248, 238, 0.72);
      padding: 8px 16px;
      border-radius: 10px;
    }
    .cover-bottom-bar {
      margin-top: auto;
      background: #1E293B;
      color: #FDF8EE;
      font-size: 11px;
      font-weight: 700;
      padding: 9px 20px;
      border-radius: 12px;
      display: flex;
      gap: 10px;
      letter-spacing: 0.3px;
    }

    /* PARENT FIELD GUIDE & TRACKER */
    .guide-page, .tracker-page, .answer-page {
      padding: 0.48in 0.55in 0.45in;
    }
    .eyebrow {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 1.6px;
      color: #E07A5F;
      margin-bottom: 4px;
    }
    .guide-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }
    .guide-h2 {
      font-family: 'Georgia', serif;
      font-size: 27px;
      line-height: 1.18;
      color: #1E293B;
    }
    .guide-mascot {
      width: 148px;
      height: 148px;
      object-fit: contain;
      mix-blend-mode: multiply;
    }
    .guide-intro-box {
      background: #FFFDF9;
      border: 2px solid #E5DCCB;
      border-left: 6px solid #3D8B7D;
      border-radius: 12px;
      padding: 14px 16px;
      font-size: 12.6px;
      line-height: 1.52;
      margin-bottom: 16px;
    }
    .guide-h3 {
      font-family: 'Arial Rounded MT Bold', sans-serif;
      font-size: 15px;
      color: #1E293B;
      margin-bottom: 10px;
    }
    .pillar-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 11px;
      margin-bottom: 14px;
    }
    .pillar-card {
      background: #FFFFFF;
      border: 1.5px solid #E5DCCB;
      border-radius: 10px;
      padding: 10px 12px;
    }
    .pillar-card-head {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 4px;
      font-size: 13px;
    }
    .pillar-tag {
      font-size: 9px;
      font-weight: 800;
      color: #FFF;
      padding: 2px 7px;
      border-radius: 999px;
      letter-spacing: 0.6px;
    }
    .pillar-card p { font-size: 11.5px; color: #475569; line-height: 1.4; }
    .guide-science-strip {
      background: #F4EFE4;
      border-radius: 10px;
      padding: 11px 14px;
      font-size: 11.8px;
      line-height: 1.45;
      border: 1.5px dashed #C7B99E;
    }

    .routine-steps { display: flex; flex-direction: column; gap: 11px; margin-top: 12px; }
    .routine-card {
      display: flex;
      gap: 14px;
      align-items: flex-start;
      background: #FFFFFF;
      border: 1.5px solid #E5DCCB;
      border-radius: 12px;
      padding: 12px 14px;
    }
    .routine-num {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      color: #FFF;
      font-weight: 900;
      font-size: 17px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .routine-card h4 { font-size: 14px; margin-bottom: 3px; color: #1E293B; }
    .routine-card p { font-size: 12px; line-height: 1.45; color: #475569; }
    .phase-roadmap { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 14px; }
    .phase-pill {
      background: #FFFFFF;
      border: 1.5px solid #E5DCCB;
      border-radius: 8px;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .phase-pill strong { font-size: 12.5px; color: #1E293B; }
    .phase-pill span { font-size: 11.2px; color: #475569; line-height: 1.38; }
    .early-finisher-box {
      background: #FFF9EB;
      border: 2px solid #E9B44C;
      border-radius: 12px;
      padding: 12px 16px;
      font-size: 11.8px;
      line-height: 1.48;
    }
    .early-finisher-box ul { margin-top: 6px; padding-left: 18px; }
    .early-finisher-box li { margin-bottom: 3px; }

    /* TRACKER PAGE */
    .tracker-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
    .tracker-mascot { width: 96px; height: 96px; object-fit: contain; mix-blend-mode: multiply; }
    .agent-meta-row { display: flex; gap: 18px; font-size: 12px; font-weight: 700; margin-top: 6px; }
    .write-line { display: inline-block; border-bottom: 1.8px solid #1E293B; height: 14px; }
    .tracker-legend {
      display: flex;
      gap: 14px;
      font-size: 11px;
      font-weight: 700;
      margin-bottom: 10px;
      background: #FFF;
      padding: 7px 12px;
      border-radius: 8px;
      border: 1.5px solid #E5DCCB;
    }
    .t-leg { display: flex; align-items: center; gap: 5px; }
    .t-leg i { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
    .tracker-grid {
      display: grid;
      grid-template-columns: repeat(10, 1fr);
      gap: 8px;
      margin-bottom: 14px;
    }
    .tracker-node {
      height: 66px;
      border-radius: 50%;
      border: 2.5px solid #3D8B7D;
      background: #FFFFFF;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .milestone-node { background: #FFF8E6; border-width: 3.5px; }
    .t-num { font-size: 17px; font-weight: 900; line-height: 1; }
    .t-sub { font-size: 9px; font-weight: 800; color: #64748B; margin-top: 2px; }
    .coffee-tally-bar {
      background: #FFF;
      border: 2px solid #E07A5F;
      border-radius: 10px;
      padding: 10px 14px;
      font-size: 12px;
      margin-bottom: 12px;
    }
    .coffee-cups-row {
      display: flex;
      justify-content: space-between;
      margin-top: 7px;
      font-weight: 800;
      color: #9A3412;
    }
    .coffee-cups-row span {
      border: 1.5px dashed #E07A5F;
      padding: 4px 10px;
      border-radius: 8px;
      background: #FFF7F5;
    }
    .reward-pact-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
    .reward-box {
      background: #FFF;
      border: 1.5px solid #E5DCCB;
      border-radius: 10px;
      padding: 10px 12px;
      font-size: 11.5px;
      line-height: 1.7;
    }

    /* DAILY WORKSHEET PAGE */
    .daily-page {
      padding: 0.36in 0.46in 0.38in;
      display: flex;
      flex-direction: column;
    }
    .daily-top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 7px;
      margin-bottom: 8px;
    }
    .day-badge {
      color: #FFF;
      font-family: 'Arial Rounded MT Bold', sans-serif;
      font-size: 16px;
      font-weight: 900;
      padding: 5px 14px;
      border-radius: 9px;
      letter-spacing: 0.8px;
    }
    .daily-meta-pills { display: flex; gap: 7px; align-items: center; }
    .phase-chip, .pillar-chip, .coffee-chip {
      font-size: 10px;
      font-weight: 800;
      padding: 4px 9px;
      border-radius: 999px;
      background: #FFFFFF;
      border: 1.5px solid #CBD5E1;
    }
    .coffee-chip { background: #FFF7ED; border-color: #E07A5F; color: #9A3412; }

    .mission-header { margin-bottom: 8px; }
    .mission-title {
      font-family: 'Georgia', serif;
      font-size: 21px;
      color: #1E293B;
      margin-bottom: 4px;
    }
    .mission-brief {
      background: #FFFFFF;
      border: 1.5px solid #E2D9C8;
      border-radius: 9px;
      padding: 7px 11px;
      font-size: 12px;
      line-height: 1.38;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .brief-badge {
      background: #E9B44C;
      color: #1E293B;
      font-size: 9.5px;
      font-weight: 900;
      padding: 3px 8px;
      border-radius: 6px;
      flex-shrink: 0;
    }

    .main-puzzle-zone {
      background: #FFFFFF;
      border: 2px solid #D9CFC0;
      border-radius: 13px;
      padding: 11px 14px;
      margin-bottom: 9px;
      height: 365px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      overflow: hidden;
    }
    .sub-label {
      font-size: 10.5px;
      font-weight: 900;
      letter-spacing: 0.5px;
      color: #334155;
      margin-bottom: 6px;
    }
    .mini-note { font-size: 11px; color: #475569; line-height: 1.38; }
    .inline-blank {
      display: inline-block;
      width: 90px;
      border-bottom: 2px solid #1E293B;
      height: 14px;
    }
    .mini-line {
      display: inline-block;
      width: 34px;
      border-bottom: 2px solid #1E293B;
      height: 13px;
    }

    /* PUZZLE-SPECIFIC STYLES */
    .maze-badges { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; }
    .pill-badge { font-size: 10px; font-weight: 800; padding: 3px 10px; border-radius: 999px; }
    .maze-tip { font-size: 10.5px; color: #64748B; font-style: italic; }
    .maze-svg { width: 100%; max-height: 295px; display: block; margin: 0 auto; }

    .cipher-legend {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      background: #FDFBF6;
      padding: 7px;
      border-radius: 8px;
      border: 1.5px solid #E5DCCB;
    }
    .cipher-key-item {
      display: flex;
      align-items: center;
      gap: 4px;
      background: #FFF;
      border: 1px solid #CBD5E1;
      border-radius: 6px;
      padding: 3px 6px;
    }
    .cipher-letter { font-weight: 900; font-size: 13px; }
    .cipher-phrase { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 8px; justify-content: center; }
    .cipher-word { display: flex; gap: 4px; }
    .cipher-cell { display: flex; flex-direction: column; align-items: center; gap: 4px; }
    .cipher-sym {
      width: 30px; height: 30px; display: flex; align-items: center; justify-content: center;
      background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 6px;
    }
    .cipher-blank { width: 30px; height: 28px; border: 2px solid #1E293B; border-radius: 5px; background: #FFF; }

    .stroop-rule-banner {
      background: #FFF7ED;
      border: 1.5px solid #E07A5F;
      border-radius: 8px;
      padding: 7px 10px;
      font-size: 11.5px;
      margin-bottom: 10px;
    }
    .stroop-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .stroop-card {
      border: 1.5px solid #CBD5E1;
      border-radius: 8px;
      padding: 10px 6px;
      text-align: center;
      position: relative;
      background: #FDFBF6;
    }
    .stroop-num { position: absolute; top: 3px; left: 5px; font-size: 9px; color: #64748B; font-weight: 800; }
    .stroop-word { font-size: 18px; font-weight: 900; letter-spacing: 0.8px; }
    .stroop-circle-hint { display: block; font-size: 11px; color: #CBD5E1; margin-top: 2px; }
    .stroop-footer-q { margin-top: 10px; font-size: 12px; font-weight: 800; text-align: center; }
    .size-pair-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 9px; }
    .size-pair-card {
      border: 1.5px solid #CBD5E1; border-radius: 9px; padding: 14px 8px; position: relative;
      display: flex; align-items: center; justify-content: center; background: #FDFBF6; height: 92px;
    }
    .size-nums { display: flex; align-items: center; gap: 10px; }
    .vs-dot { font-size: 10px; color: #64748B; font-weight: 700; }
    .opp-arrow-grid { display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px; margin-top: 14px; }
    .opp-col { display: flex; flex-direction: column; gap: 8px; align-items: center; }
    .opp-top {
      width: 100%; height: 64px; border: 2px solid #1E293B; border-radius: 8px;
      display: flex; align-items: center; justify-content: center; font-size: 28px; font-weight: 900;
      background: #EFF6FF; position: relative;
    }
    .opp-idx { position: absolute; top: 2px; left: 4px; font-size: 9px; color: #64748B; }
    .opp-blank { width: 100%; height: 64px; border: 2px dashed #E07A5F; border-radius: 8px; background: #FFF; }

    .mirror-layout { display: flex; align-items: center; gap: 18px; justify-content: space-between; }
    .mirror-explain { flex: 1; }
    .mirror-tip-pill {
      margin-top: 10px; display: inline-block; background: #ECFDF5; border: 1.5px solid #3D8B7D;
      color: #1E293B; font-size: 11px; font-weight: 700; padding: 6px 10px; border-radius: 8px;
    }
    .mirror-svg { width: 265px; height: 265px; flex-shrink: 0; }

    .logic-split { display: flex; gap: 14px; align-items: flex-start; }
    .logic-clues { flex: 1; font-size: 11.5px; line-height: 1.45; }
    .logic-clues ul { padding-left: 16px; margin-bottom: 10px; }
    .logic-clues li { margin-bottom: 5px; }
    .logic-write-area { display: flex; flex-direction: column; gap: 5px; background: #FDFBF6; padding: 8px; border-radius: 8px; border: 1px solid #E5DCCB; }
    .logic-match-line { font-size: 11.5px; }
    .logic-table { border-collapse: collapse; font-size: 11px; }
    .logic-table th, .logic-table td { border: 1.8px solid #1E293B; width: 58px; height: 42px; text-align: center; }
    .logic-table th { background: #F1F5F9; font-weight: 800; padding: 3px; }
    .logic-row-head { background: #F1F5F9; font-weight: 800; }

    .matrix-split { display: flex; gap: 20px; align-items: center; justify-content: space-around; }
    .matrix-grid { display: grid; grid-template-columns: repeat(3, 66px); gap: 6px; }
    .matrix-cell {
      width: 66px; height: 66px; border: 2px solid #1E293B; border-radius: 8px;
      display: flex; align-items: center; justify-content: center; background: #FDFBF6;
    }
    .matrix-q { background: #FEF3C7; font-size: 28px; font-weight: 900; color: #D97706; }
    .matrix-choices-col { max-width: 260px; }
    .matrix-options { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 8px; }
    .matrix-opt {
      border: 2px solid #CBD5E1; border-radius: 10px; padding: 8px; display: flex; align-items: center; gap: 8px; background: #FFF;
    }
    .opt-letter {
      width: 24px; height: 24px; border-radius: 50%; background: #1E293B; color: #FFF;
      font-weight: 900; font-size: 12px; display: flex; align-items: center; justify-content: center;
    }

    .coords-split { display: flex; gap: 18px; align-items: center; }
    .coord-table { border-collapse: collapse; }
    .coord-table th, .coord-table td { border: 1.6px solid #334155; width: 40px; height: 38px; text-align: center; font-size: 14px; }
    .coord-table th, .coord-row-num { background: #E2E8F0; font-weight: 900; font-size: 12px !important; }
    .start-pin { background: #3D8B7D; color: #FFF; font-size: 8.5px; font-weight: 900; padding: 3px 4px; border-radius: 4px; }
    .coords-clues { flex: 1; }
    .coord-steps { padding-left: 18px; font-size: 12px; line-height: 1.55; margin-bottom: 10px; }
    .coord-answer-box { background: #FFF7ED; border: 1.5px solid #E07A5F; border-radius: 8px; padding: 8px 10px; font-size: 12px; font-weight: 700; }

    .memory-strip { display: flex; gap: 8px; justify-content: space-between; }
    .mem-card {
      flex: 1; border: 1.5px solid #4A90E2; border-radius: 8px; padding: 6px 4px; text-align: center;
      background: #EFF6FF; display: flex; flex-direction: column; align-items: center; gap: 3px; position: relative;
    }
    .mem-num { position: absolute; top: 2px; left: 4px; font-size: 8.5px; font-weight: 800; color: #4A90E2; }
    .mem-word { font-size: 10px; font-weight: 900; }
    .fold-line {
      text-align: center; font-size: 10px; font-weight: 900; color: #E07A5F; letter-spacing: 0.7px;
      border-top: 2px dashed #E07A5F; border-bottom: 2px dashed #E07A5F; padding: 4px 0; margin: 10px 0;
    }
    .recall-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .recall-chip {
      border: 1.8px solid #334155; border-radius: 8px; padding: 8px 6px; display: flex; align-items: center; gap: 6px;
      font-size: 10.5px; font-weight: 800; background: #FDFBF6;
    }

    .balance-rows { display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px; }
    .bal-eq {
      display: flex; align-items: center; justify-content: center; gap: 16px;
      background: #FDFBF6; border: 1.5px solid #E5DCCB; border-radius: 9px; padding: 7px 14px;
    }
    .bal-side { display: flex; align-items: center; gap: 10px; font-size: 18px; font-weight: 900; }
    .bal-eq-sign { font-size: 20px; font-weight: 900; color: #64748B; }
    .bal-num {
      font-size: 22px; font-weight: 900; color: #1E293B; background: #FEF3C7;
      border: 2px solid #E9B44C; border-radius: 8px; padding: 2px 14px;
    }
    .bal-solve-strip {
      display: flex; align-items: center; justify-content: space-between;
      background: #EFF6FF; border: 1.5px solid #4A90E2; border-radius: 9px; padding: 8px 12px; font-weight: 800; font-size: 13px;
    }
    .bal-guess, .bal-final { display: flex; align-items: center; gap: 5px; }

    .spy-panels { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 8px; }
    .spy-panel { position: relative; border: 1.5px solid #CBD5E1; border-radius: 9px; overflow: hidden; background: #FFF; }
    .spy-tag {
      position: absolute; top: 5px; left: 6px; background: #3D8B7D; color: #FFF;
      font-size: 9px; font-weight: 900; padding: 2px 7px; border-radius: 5px;
    }
    .spy-svg { width: 100%; height: 185px; display: block; }
    .spy-counts {
      display: flex; justify-content: space-around; font-size: 12px; font-weight: 800;
      background: #FDFBF6; padding: 7px; border-radius: 8px; border: 1.5px solid #E5DCCB;
    }

    /* SKETCHPAD ZONE */
    .sketchpad-zone {
      background: #FFFFFF;
      border: 2px dashed #B8AD99;
      border-radius: 13px;
      padding: 9px 13px;
      margin-bottom: 9px;
      height: 228px;
      display: flex;
      flex-direction: column;
    }
    .sketchpad-head { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
    .sketch-tag {
      background: #8E5572; color: #FFF; font-size: 9.5px; font-weight: 900;
      padding: 3px 9px; border-radius: 6px; flex-shrink: 0;
    }
    .sketch-prompt { font-size: 12px; font-weight: 700; color: #1E293B; }
    .sketch-canvas {
      flex: 1;
      border-radius: 8px;
      background-image: radial-gradient(#CBD5E1 1.1px, transparent 1.1px);
      background-size: 16px 16px;
      background-color: #FFFDFB;
    }

    /* BOTTOM QUEST STRIP */
    .bottom-quest-grid {
      display: grid;
      grid-template-columns: 1.05fr 0.95fr;
      gap: 10px;
      height: 125px;
    }
    .bonus-code-card, .checklist-card {
      background: #FFFFFF;
      border: 1.8px solid #D9CFC0;
      border-radius: 11px;
      padding: 8px 11px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .mini-code-str { font-size: 13px; font-weight: 900; color: #3D8B7D; letter-spacing: 0.4px; }
    .mini-code-boxes { display: flex; gap: 6px; }
    .mini-code-box {
      width: 28px; height: 28px; border: 2px solid #1E293B; border-radius: 6px; background: #FDFBF6;
    }
    .chk-list { display: flex; flex-direction: column; gap: 4px; font-size: 11px; font-weight: 600; }
    .chk-list label { display: flex; align-items: center; gap: 6px; }
    .chk-box { width: 13px; height: 13px; border: 1.8px solid #1E293B; border-radius: 3px; display: inline-block; }
    .meter-row {
      display: flex; justify-content: space-between; font-size: 10px; font-weight: 800;
      color: #9A3412; border-top: 1px dashed #E5DCCB; padding-top: 5px;
    }

    .page-foot {
      position: absolute;
      bottom: 0.16in;
      left: 0.48in;
      right: 0.48in;
      text-align: center;
      font-size: 9.5px;
      color: #94A3B8;
      font-weight: 700;
    }

    /* ANSWER KEY */
    .ans-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .ans-item {
      background: #FFFFFF; border: 1.2px solid #E2D9C8; border-radius: 8px;
      padding: 7px 9px; font-size: 9.8px; line-height: 1.32;
    }
    .ans-head { display: flex; justify-content: space-between; color: #E07A5F; margin-bottom: 2px; }
    .ans-main { color: #1E293B; margin-bottom: 2px; }
    .ans-bonus { color: #3D8B7D; }

    /* COMPLETION CERTIFICATE */
    .cert-page { padding: 0.48in; background: #FDFBF6; }
    .cert-outer-border {
      width: 100%; height: 100%;
      border: 8px double #E9B44C;
      border-radius: 22px;
      padding: 16px;
      background: #FFFFFF;
    }
    .cert-inner-border {
      width: 100%; height: 100%;
      border: 2.5px solid #3D8B7D;
      border-radius: 14px;
      padding: 36px 44px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      justify-content: space-between;
    }
    .cert-top-tag {
      background: #1E293B; color: #FDF8EE; font-size: 11px; font-weight: 800;
      letter-spacing: 2px; padding: 6px 20px; border-radius: 999px;
    }
    .cert-title {
      font-family: 'Georgia', serif;
      font-size: 40px;
      color: #1E293B;
      margin-top: 8px;
    }
    .cert-lead { font-size: 15px; color: #64748B; font-style: italic; }
    .cert-name-line { width: 82%; border-bottom: 3px solid #E07A5F; height: 42px; }
    .cert-body { font-size: 14.5px; line-height: 1.6; max-width: 560px; color: #334155; }
    .cert-seal-wrap { position: relative; width: 340px; height: 255px; display: flex; align-items: center; justify-content: center; }
    .cert-seal-img { width: 100%; height: 100%; object-fit: contain; mix-blend-mode: multiply; filter: contrast(1.06) brightness(1.03); }
    .cert-seal-center {
      position: absolute;
      top: 30%;
      font-family: 'Arial Rounded MT Bold', sans-serif;
      font-size: 20px;
      font-weight: 900;
      color: #3D8B7D;
      line-height: 1.15;
    }
    .cert-sigs { width: 100%; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
    .sig-col { display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 11px; font-weight: 700; color: #475569; }
    .sig-line { width: 100%; border-bottom: 2px solid #1E293B; height: 24px; }
  </style>`;
}

function main() {
  const allDays = getAllDays();
  const puzzleResults = allDays.map((d) => renderPuzzleForDay(d));

  const coverHtml = buildCoverPage();
  const guideHtml = buildParentGuidePages();
  const trackerHtml = buildTrackerPage();
  const dailyHtml = allDays.map((d, i) => buildDailySheet(d, puzzleResults[i])).join('\n');
  const answerHtml = buildAnswerKeyPages(allDays, puzzleResults);
  const certHtml = buildCertificatePage();

  const fullHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>60 Days of Brain Gains (So You Can Drink Your Coffee Hot)</title>
  ${buildStyles()}
</head>
<body>
  ${coverHtml}
  ${guideHtml}
  ${trackerHtml}
  ${dailyHtml}
  ${answerHtml}
  ${certHtml}
</body>
</html>`;

  const htmlPath = path.join(OUT_DIR, 'workbook.html');
  fs.writeFileSync(htmlPath, fullHtml, 'utf8');
  console.log(`Generated ${htmlPath} (${allDays.length} daily missions, 67 total pages).`);
}

main();
