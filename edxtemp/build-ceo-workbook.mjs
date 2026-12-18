import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { getAllCeoDays, CEO_PILLARS } from './ceo-days-data.mjs';
import {
  renderSpendSaveShare,
  renderWantsVsNeeds,
  renderLemonadeMath,
  renderHabitStack,
  renderMannersCase,
  renderGroceryBudget,
  renderAdDetective,
  renderEmergencyMap,
  renderTimeBudget,
  renderDecisionMatrix,
} from './ceo-engines.mjs';

const OUT_DIR = path.resolve('edxtemp');
const ASSETS_DIR = path.join(OUT_DIR, 'assets');

function imgUri(filename) {
  return pathToFileURL(path.join(ASSETS_DIR, filename)).href;
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderCeoActivity(dayObj) {
  const c = dayObj.config;
  switch (dayObj.engineType) {
    case 'spendSaveShare': return renderSpendSaveShare(c);
    case 'wantsVsNeeds': return renderWantsVsNeeds(c);
    case 'lemonadeMath': return renderLemonadeMath(c);
    case 'habitStack': return renderHabitStack(c);
    case 'mannersCase': return renderMannersCase(c);
    case 'groceryBudget': return renderGroceryBudget(c);
    case 'adDetective': return renderAdDetective(c);
    case 'emergencyMap': return renderEmergencyMap(c);
    case 'timeBudget': return renderTimeBudget(c);
    case 'decisionMatrix': return renderDecisionMatrix(c);
    default: throw new Error(`Unknown engineType: ${dayObj.engineType}`);
  }
}

function buildCoverPage() {
  const coverSrc = imgUri('cover-ceo-watercolor.png');
  return `
  <section class="page cover-page">
    <img src="${coverSrc}" class="cover-bg-img" alt="Book 3 Watercolor Cover" />
    <div class="cover-overlay">
      <div class="cover-top-pill">BOOK 3 • REAL-WORLD MONEY, HABITS &amp; INDEPENDENCE • AGES 5–9</div>
      <div class="cover-title-block">
        <div class="cover-kicker">60 DAYS OF</div>
        <h1 class="cover-main-title">LITTLE CEO<br/>TRAINING</h1>
        <div class="cover-funny-banner">(So They Don’t Move Back In at 32)</div>
      </div>
      <p class="cover-subtitle">
        Screen-free 3-jar budgeting, lemonade profit math, sneaky ad-busting, zero-nagging habit blueprints &amp; classy manners—practical life skills school forgot to teach.
      </p>
      <div class="cover-bottom-bar">
        <span>★ Parent Life-Skills Guide</span>
        <span>•</span>
        <span>★ 60-Day CEO Ledger</span>
        <span>•</span>
        <span>★ 60 Real-World Missions</span>
        <span>•</span>
        <span>★ Answer Key &amp; Diploma</span>
      </div>
    </div>
  </section>`;
}

function buildParentGuidePages() {
  const mascotSrc = imgUri('mascot-ceo-piggy.jpg');
  const pillarCards = Object.entries(CEO_PILLARS)
    .map(
      ([name, info]) => `
      <div class="pillar-card" style="border-top: 4px solid ${info.color};">
        <div class="pillar-card-head">
          <span class="pillar-tag" style="background:${info.color};">${info.tag}</span>
          <strong>${esc(name)}</strong>
        </div>
        <p>${esc(info.tip)}</p>
      </div>`
    )
    .join('');

  const page2 = `
  <section class="page guide-page">
    <div class="guide-header">
      <div>
        <div class="eyebrow">PARENT REAL-WORLD FIELD GUIDE • PAGE 1 OF 2</div>
        <h2 class="guide-h2">Why Wait Until College to Teach<br/>Money, Manners &amp; Common Sense?</h2>
      </div>
      <img src="${mascotSrc}" class="guide-mascot" alt="Little CEO Piggy Bank" />
    </div>

    <div class="guide-intro-box">
      <p><strong>The Cambridge Wake-Up Call:</strong> A landmark behavioral study at the <strong>University of Cambridge</strong> found that children’s core money habits—delayed gratification, saving vs. impulse spending, and understanding value—are largely formed by <strong>AGE 7</strong>.</p>
      <p style="margin-top:6px;">Yet traditional schooling spends thousands of hours on worksheets while skipping how to pack a backpack, split allowance into <strong>Save / Spend / Share</strong>, spot deceptive commercials, or speak politely to a cashier. This workbook turns real-world competence into 60 joyful 10-minute missions.</p>
    </div>

    <h3 class="guide-h3">The 6 Little CEO Superpowers Inside Book 3</h3>
    <div class="pillar-grid">${pillarCards}</div>

    <div class="guide-science-strip">
      <strong>Supported Autonomy Rule:</strong> Give your child low-stakes control over small coins ($2–$10). If they blow their Spend Jar on a plastic toy that breaks in 8 minutes, don’t bail them out—natural consequences teach wiser budgeting than 50 lectures!
    </div>
    <div class="page-foot">60 Days of Little CEO Training • Parent Field Guide • Page 2</div>
  </section>`;

  const page3 = `
  <section class="page guide-page">
    <div class="eyebrow">PARENT REAL-WORLD FIELD GUIDE • PAGE 2 OF 2</div>
    <h2 class="guide-h2">How to Raise a Capable Human<br/>(In 10 Minutes a Day)</h2>

    <div class="routine-steps">
      <div class="routine-card">
        <div class="routine-num" style="background:#2D7A6E;">1</div>
        <div>
          <h4>Set Up 3 Clear Jars: SAVE • SPEND • SHARE</h4>
          <p>Use three old pasta jars with masking-tape labels. Whenever your child earns chore or birthday cash, let them physically count and drop coins into each jar. Seeing money grow builds delayed gratification automatically.</p>
        </div>
      </div>
      <div class="routine-card">
        <div class="routine-num" style="background:#D99B26;">2</div>
        <div>
          <h4>Let Them Lead One Micro-Transaction a Week</h4>
          <p>At the grocery store or café, hand your child the $5 bill and let THEM hand it to the cashier, make eye contact, say <em>“Thank you!”</em>, and check the change. Confidence skyrockets in 15 seconds.</p>
        </div>
      </div>
      <div class="routine-card">
        <div class="routine-num" style="background:#E07A5F;">3</div>
        <div>
          <h4>Use the “48-Hour Toy Pause”</h4>
          <p>When they beg for a shiny impulse toy, snap a quick photo of it on your phone and say: <em>“Cool! We’ll put it on your 48-Hour CEO Wait List.”</em> Nine times out of ten, they completely forget it by Thursday.</p>
        </div>
      </div>
    </div>

    <h3 class="guide-h3" style="margin-top:14px;">The 4-Phase Little CEO Roadmap</h3>
    <div class="phase-roadmap">
      <div class="phase-pill" style="border-left:5px solid #2D7A6E;">
        <strong>Days 1–15: Money &amp; Basics</strong>
        <span>Save/Spend/Share jars, Need vs. Want sorting &amp; first lemonade profit math.</span>
      </div>
      <div class="phase-pill" style="border-left:5px solid #3B82F6;">
        <strong>Days 16–30: Habits &amp; Manners</strong>
        <span>Zero-nagging morning routines, polite rescue drills &amp; safety memorization.</span>
      </div>
      <div class="phase-pill" style="border-left:5px solid #D99B26;">
        <strong>Days 31–45: Smart Consumer</strong>
        <span>Grocery budget caps, commercial fine-print busters &amp; time-clock planning.</span>
      </div>
      <div class="phase-pill" style="border-left:5px solid #E07A5F;">
        <strong>Days 46–60: Little CEO Master</strong>
        <span>Now-vs-Later integrity scales, startup ledgers &amp; Graduation Day!</span>
      </div>
    </div>

    <div class="early-finisher-box">
      <strong>💼 Weekend Bonus Challenge:</strong>
      On Day 30 or Day 60, let your child actually run a $10 grocery mission or mini backyard bake/craft stand using the exact ledger rules from this book!
    </div>
    <div class="page-foot">60 Days of Little CEO Training • Parent Field Guide • Page 3</div>
  </section>`;

  return page2 + page3;
}

function buildTrackerPage() {
  const mascotSrc = imgUri('mascot-ceo-piggy.jpg');
  const nodes = [];
  for (let d = 1; d <= 60; d++) {
    const col = d <= 15 ? '#2D7A6E' : d <= 30 ? '#3B82F6' : d <= 45 ? '#D99B26' : '#E07A5F';
    const isMile = d === 15 || d === 30 || d === 45 || d === 60;
    nodes.push(`
      <div class="tracker-node ${isMile ? 'milestone-node' : ''}" style="border-color:${col};">
        <span class="t-num" style="color:${col};">${d}</span>
        <span class="t-sub">${d === 60 ? '🏆 CEO' : isMile ? '★ BONUS' : '🪙'}</span>
      </div>`);
  }

  return `
  <section class="page tracker-page">
    <div class="tracker-top">
      <div>
        <div class="eyebrow">60-DAY CEO LEDGER • COLOR ONE GOLD COIN CIRCLE EACH DAY!</div>
        <h2 class="guide-h2" style="margin-bottom:4px;">The Little CEO Wealth &amp; Habits Trail</h2>
        <div class="agent-meta-row">
          <span>Future CEO: <span class="write-line" style="width:170px;"></span></span>
          <span>Launch Date: <span class="write-line" style="width:110px;"></span></span>
        </div>
      </div>
      <img src="${mascotSrc}" class="tracker-mascot" alt="Piggy CEO" />
    </div>

    <div class="tracker-legend">
      <span class="t-leg"><i style="background:#2D7A6E;"></i> Days 1–15: Money Basics</span>
      <span class="t-leg"><i style="background:#3B82F6;"></i> Days 16–30: Habits &amp; Manners</span>
      <span class="t-leg"><i style="background:#D99B26;"></i> Days 31–45: Smart Shopper</span>
      <span class="t-leg"><i style="background:#E07A5F;"></i> Days 46–60: CEO Master</span>
    </div>

    <div class="tracker-grid">${nodes.join('')}</div>

    <div class="coffee-tally-bar">
      <strong>Parent Zero-Nagging Tally (Check a trophy every 10 independent days!):</strong>
      <div class="coffee-cups-row">
        <span>10 Days 🪙</span>
        <span>20 Days 🪙</span>
        <span>30 Days 🪙</span>
        <span>40 Days 🪙</span>
        <span>50 Days 🪙</span>
        <span>60 Days 🏆💼</span>
      </div>
    </div>

    <div class="reward-pact-grid">
      <div class="reward-box">
        <div class="sub-label">MY BIG SAVE-JAR GOAL BY DAY 30:</div>
        <p>I am saving for: <span class="write-line" style="width:95%;"></span></p>
      </div>
      <div class="reward-box">
        <div class="sub-label">DAY 60 CEO GRADUATION CELEBRATION:</div>
        <p>When I finish Day 60, we celebrate with: <span class="write-line" style="width:95%;"></span></p>
      </div>
    </div>
    <div class="page-foot">60 Days of Little CEO Training • Progress Tracker • Page 4</div>
  </section>`;
}

function buildDailySheet(dayObj, rendered) {
  const pillar = CEO_PILLARS[dayObj.pillar];
  const dayStr = String(dayObj.day).padStart(2, '0');
  const blanks = Array.from({ length: dayObj.ceoCode.wordLength }, () => `<span class="mini-code-box"></span>`).join('');

  return `
  <section class="page daily-page">
    <div class="daily-top-bar" style="border-bottom: 2.5px solid ${pillar.color};">
      <div class="day-badge" style="background:${pillar.color};">DAY ${dayStr}</div>
      <div class="daily-meta-pills">
        <span class="phase-chip">${esc(dayObj.phase)}</span>
        <span class="pillar-chip" style="color:${pillar.color};border-color:${pillar.color};">💼 ${esc(dayObj.pillar.toUpperCase())}</span>
        <span class="coffee-chip">⏱ ${esc(dayObj.lifeWindow)}</span>
      </div>
    </div>

    <div class="mission-header">
      <h2 class="mission-title">${esc(dayObj.title)}</h2>
      <div class="mission-brief">
        <span class="brief-badge">CEO MISSION:</span>
        <span>${esc(dayObj.instruction)}</span>
      </div>
    </div>

    <div class="main-puzzle-zone">
      ${rendered.html}
    </div>

    <div class="sketchpad-zone">
      <div class="sketchpad-head">
        <span class="sketch-tag">CEO DESIGN STUDIO</span>
        <span class="sketch-prompt">${esc(dayObj.drawPrompt)}</span>
      </div>
      <div class="sketch-canvas"></div>
    </div>

    <div class="bottom-quest-grid">
      <div class="bonus-code-card">
        <div class="sub-label">VAULT PASSCODE (A=1, B=2, C=3 ... Z=26)</div>
        <div class="mini-code-str">${esc(dayObj.ceoCode.prompt)}</div>
        <div class="mini-code-boxes">${blanks}</div>
      </div>

      <div class="checklist-card">
        <div class="sub-label">CEO CHECKLIST &amp; INDEPENDENCE METER</div>
        <div class="chk-list">
          <label><span class="chk-box"></span> Solved today’s real-world skill mission</label>
          <label><span class="chk-box"></span> Designed my CEO Studio sketch</label>
          <label><span class="chk-box"></span> Cracked passcode &amp; practiced 1 real habit</label>
        </div>
        <div class="meter-row">
          <span>CEO Rank: ☆ ☆ ☆</span>
          <span>Parent Nagging: ☐ Zero! ☐ Tiny</span>
        </div>
      </div>
    </div>
    <div class="page-foot">60 Days of Little CEO Training • Day ${dayObj.day} of 60 • Page ${dayObj.day + 4}</div>
  </section>`;
}

function buildAnswerKeyPages(allDays, results) {
  const buildHalf = (slice, range, pNum) => {
    const cards = slice
      .map((d) => {
        const res = results[d.day - 1];
        return `
        <div class="ans-item">
          <div class="ans-head"><strong>Day ${d.day}</strong> <span>(${esc(d.engineType.toUpperCase())})</span></div>
          <div class="ans-main">${esc(res.answer)}</div>
          <div class="ans-bonus">Vault Code: <strong>${esc(d.ceoCode.answer)}</strong></div>
        </div>`;
      })
      .join('');
    return `
    <section class="page answer-page">
      <div class="eyebrow">PARENT ANSWER KEY &amp; VAULT PASSCODES</div>
      <h2 class="guide-h2" style="margin-bottom:8px;">Little CEO Solutions: ${range}</h2>
      <p class="mini-note" style="margin-bottom:10px;">Verify profit math, grocery totals, and secret vault words in seconds!</p>
      <div class="ans-grid">${cards}</div>
      <div class="page-foot">60 Days of Little CEO Training • Answer Key • Page ${pNum}</div>
    </section>`;
  };

  return buildHalf(allDays.slice(0, 30), 'Days 1–30', 65) + buildHalf(allDays.slice(30, 60), 'Days 31–60', 66);
}

function buildCertificatePage() {
  const sealSrc = imgUri('certificate-ceo-seal.jpg');
  return `
  <section class="page cert-page">
    <div class="cert-outer-border">
      <div class="cert-inner-border">
        <div class="cert-top-tag">OFFICIAL DIPLOMA • 60 REAL-WORLD MISSIONS COMPLETE</div>
        <h1 class="cert-title">Certified Little CEO</h1>
        <p class="cert-lead">This diploma is proudly awarded to</p>
        <div class="cert-name-line"></div>
        <p class="cert-body">
          For mastering <strong>60 Days of Money Smarts, Smart Shopping, Independence Habits, Classy Manners &amp; Wise Decisions</strong>—officially proving they know how to save, share, think critically, and probably won’t move back in at 32.
        </p>

        <div class="cert-seal-wrap">
          <img src="${sealSrc}" class="cert-seal-img" alt="Watercolor Botanical Compass Seal" />
          <div class="cert-seal-center">60/60<br/>CEO<br/>★ ★ ★</div>
        </div>

        <div class="cert-sigs">
          <div class="sig-col">
            <div class="sig-line"></div>
            <span>Certified Little CEO (Child)</span>
          </div>
          <div class="sig-col">
            <div class="sig-line"></div>
            <span>Board Chairman (Parent Signature)</span>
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
    @page { size: letter; margin: 0; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      color: #1E293B;
      background: #FFFFFF;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .page {
      width: 8.5in; height: 11in; position: relative; overflow: hidden;
      page-break-after: always; background: #FDFBF5;
    }
    .page:last-child { page-break-after: auto; }

    /* COVER */
    .cover-page { padding: 0; }
    .cover-bg-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .cover-overlay {
      position: relative; z-index: 2; width: 100%; height: 100%;
      display: flex; flex-direction: column; align-items: center;
      padding: 0.44in 0.56in 0.32in; text-align: center;
    }
    .cover-top-pill {
      background: #1E293B; color: #FDFBF5; font-size: 10.5px; font-weight: 800;
      letter-spacing: 1.6px; padding: 7px 18px; border-radius: 999px;
    }
    .cover-title-block { margin-top: 16px; }
    .cover-kicker { font-family: 'Rockwell', 'Georgia', serif; font-size: 24px; font-weight: 800; letter-spacing: 4px; color: #2D7A6E; }
    .cover-main-title {
      font-family: 'Arial Rounded MT Bold', 'Rockwell', sans-serif;
      font-size: 58px; line-height: 0.98; color: #1E293B;
      text-shadow: 0 3px 0 rgba(255,255,255,0.88); margin: 4px 0 12px;
    }
    .cover-funny-banner {
      display: inline-block; background: #D99B26; color: #1E293B;
      font-family: 'Georgia', serif; font-style: italic; font-size: 21px; font-weight: 900;
      padding: 8px 22px; border-radius: 14px; border: 2.5px solid #1E293B;
      box-shadow: 4px 4px 0 #1E293B; transform: rotate(-1deg);
    }
    .cover-subtitle {
      margin-top: 14px; max-width: 550px; font-size: 13px; line-height: 1.44;
      color: #334155; font-weight: 600; background: rgba(253,251,245,0.8);
      padding: 8px 16px; border-radius: 10px;
    }
    .cover-bottom-bar {
      margin-top: auto; background: #1E293B; color: #FDFBF5;
      font-size: 11px; font-weight: 700; padding: 9px 18px; border-radius: 12px; display: flex; gap: 10px;
    }

    /* GUIDE & TRACKER */
    .guide-page, .tracker-page, .answer-page { padding: 0.46in 0.54in 0.44in; }
    .eyebrow { font-size: 10px; font-weight: 800; letter-spacing: 1.5px; color: #2D7A6E; margin-bottom: 4px; }
    .guide-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
    .guide-h2 { font-family: 'Georgia', serif; font-size: 26px; line-height: 1.18; color: #1E293B; }
    .guide-mascot { width: 148px; height: 148px; object-fit: contain; mix-blend-mode: multiply; filter: contrast(1.05) brightness(1.02); }
    .guide-intro-box {
      background: #FFFDF9; border: 2px solid #E5DCCB; border-left: 6px solid #2D7A6E;
      border-radius: 12px; padding: 13px 16px; font-size: 12.4px; line-height: 1.5; margin-bottom: 15px;
    }
    .guide-h3 { font-family: 'Arial Rounded MT Bold', sans-serif; font-size: 15px; color: #1E293B; margin-bottom: 9px; }
    .pillar-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 13px; }
    .pillar-card { background: #FFF; border: 1.5px solid #E5DCCB; border-radius: 10px; padding: 10px 12px; }
    .pillar-card-head { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; font-size: 13px; }
    .pillar-tag { font-size: 9px; font-weight: 800; color: #FFF; padding: 2px 7px; border-radius: 999px; }
    .pillar-card p { font-size: 11.4px; color: #475569; line-height: 1.4; }
    .guide-science-strip {
      background: #EEF8F5; border-radius: 10px; padding: 11px 14px; font-size: 11.6px;
      line-height: 1.45; border: 1.5px dashed #2D7A6E;
    }
    .routine-steps { display: flex; flex-direction: column; gap: 11px; margin-top: 12px; }
    .routine-card {
      display: flex; gap: 14px; align-items: flex-start; background: #FFF;
      border: 1.5px solid #E5DCCB; border-radius: 12px; padding: 12px 14px;
    }
    .routine-num {
      width: 34px; height: 34px; border-radius: 50%; color: #FFF; font-weight: 900; font-size: 17px;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .routine-card h4 { font-size: 14px; margin-bottom: 3px; }
    .routine-card p { font-size: 12px; line-height: 1.45; color: #475569; }
    .phase-roadmap { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 14px; }
    .phase-pill {
      background: #FFF; border: 1.5px solid #E5DCCB; border-radius: 8px;
      padding: 10px 12px; display: flex; flex-direction: column; gap: 3px;
    }
    .phase-pill strong { font-size: 12.5px; }
    .phase-pill span { font-size: 11.2px; color: #475569; line-height: 1.38; }
    .early-finisher-box {
      background: #FFF9EB; border: 2px solid #D99B26; border-radius: 12px;
      padding: 12px 16px; font-size: 12px; line-height: 1.48;
    }

    /* TRACKER */
    .tracker-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
    .tracker-mascot { width: 96px; height: 96px; object-fit: contain; mix-blend-mode: multiply; }
    .agent-meta-row { display: flex; gap: 18px; font-size: 12px; font-weight: 700; margin-top: 6px; }
    .write-line { display: inline-block; border-bottom: 1.8px solid #1E293B; height: 14px; }
    .tracker-legend {
      display: flex; gap: 14px; font-size: 11px; font-weight: 700; margin-bottom: 10px;
      background: #FFF; padding: 7px 12px; border-radius: 8px; border: 1.5px solid #E5DCCB;
    }
    .t-leg { display: flex; align-items: center; gap: 5px; }
    .t-leg i { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
    .tracker-grid { display: grid; grid-template-columns: repeat(10, 1fr); gap: 8px; margin-bottom: 14px; }
    .tracker-node {
      height: 66px; border-radius: 50%; border: 2.5px solid #2D7A6E; background: #FFF;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
    }
    .milestone-node { background: #FFF8E6; border-width: 3.5px; }
    .t-num { font-size: 17px; font-weight: 900; line-height: 1; }
    .t-sub { font-size: 9px; font-weight: 800; color: #64748B; margin-top: 2px; }
    .coffee-tally-bar {
      background: #FFF; border: 2px solid #2D7A6E; border-radius: 10px;
      padding: 10px 14px; font-size: 12px; margin-bottom: 12px;
    }
    .coffee-cups-row { display: flex; justify-content: space-between; margin-top: 7px; font-weight: 800; color: #1E5A50; }
    .coffee-cups-row span { border: 1.5px dashed #2D7A6E; padding: 4px 10px; border-radius: 8px; background: #F0FDF9; }
    .reward-pact-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
    .reward-box { background: #FFF; border: 1.5px solid #E5DCCB; border-radius: 10px; padding: 10px 12px; font-size: 11.5px; line-height: 1.7; }

    /* DAILY SHEET */
    .daily-page { padding: 0.36in 0.46in 0.38in; display: flex; flex-direction: column; }
    .daily-top-bar { display: flex; justify-content: space-between; align-items: center; padding-bottom: 7px; margin-bottom: 8px; }
    .day-badge {
      color: #FFF; font-family: 'Arial Rounded MT Bold', sans-serif; font-size: 16px; font-weight: 900;
      padding: 5px 14px; border-radius: 9px; letter-spacing: 0.8px;
    }
    .daily-meta-pills { display: flex; gap: 7px; align-items: center; }
    .phase-chip, .pillar-chip, .coffee-chip {
      font-size: 10px; font-weight: 800; padding: 4px 9px; border-radius: 999px;
      background: #FFF; border: 1.5px solid #CBD5E1;
    }
    .coffee-chip { background: #FEF3C7; border-color: #D99B26; color: #92400E; }
    .mission-header { margin-bottom: 8px; }
    .mission-title { font-family: 'Georgia', serif; font-size: 21px; color: #1E293B; margin-bottom: 4px; }
    .mission-brief {
      background: #FFF; border: 1.5px solid #E2D9C8; border-radius: 9px;
      padding: 7px 11px; font-size: 12px; line-height: 1.38; display: flex; align-items: center; gap: 8px;
    }
    .brief-badge {
      background: #2D7A6E; color: #FFF; font-size: 9.5px; font-weight: 900;
      padding: 3px 8px; border-radius: 6px; flex-shrink: 0;
    }
    .main-puzzle-zone {
      background: #FFF; border: 2px solid #D9CFC0; border-radius: 13px; padding: 11px 14px;
      margin-bottom: 9px; height: 365px; display: flex; flex-direction: column; justify-content: center; overflow: hidden;
    }
    .sub-label { font-size: 10.5px; font-weight: 900; letter-spacing: 0.5px; color: #334155; margin-bottom: 6px; }
    .mini-note { font-size: 11px; color: #475569; line-height: 1.38; }
    .mini-line { display: inline-block; width: 38px; border-bottom: 2px solid #1E293B; height: 13px; }
    .long-blank { display: inline-block; width: 240px; border-bottom: 2px solid #1E293B; height: 14px; }

    /* CEO ENGINE STYLES */
    .ceo-banner {
      background: #F0FDF9; border: 1.5px solid #2D7A6E; border-radius: 8px;
      padding: 7px 10px; font-size: 11.8px; margin-bottom: 8px;
    }
    .ceo-tip-strip {
      background: #FFFBEB; border: 1.5px solid #D99B26; border-radius: 8px;
      padding: 6px 10px; font-size: 10.8px; margin-top: 8px;
    }
    .coin-pile { display: flex; flex-wrap: wrap; gap: 5px; justify-content: center; margin: 4px 0 6px; }
    .coin-dot {
      width: 26px; height: 26px; border-radius: 50%; background: #FDE047; border: 2px solid #B45309;
      display: inline-flex; align-items: center; justify-content: center; font-size: 9.5px; font-weight: 900; color: #78350F;
    }
    .three-jars-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
    .jar-panel { border: 2.2px solid #2D7A6E; border-radius: 14px; padding: 10px; text-align: center; display: flex; flex-direction: column; gap: 5px; }
    .jar-title { font-weight: 900; font-size: 13px; }
    .jar-sub { font-size: 10.2px; color: #475569; min-height: 26px; }
    .jar-write { font-size: 15px; font-weight: 900; margin-top: 4px; }
    .jar-check-row { text-align: center; font-size: 11.5px; font-weight: 700; margin-top: 9px; background: #FDFBF5; padding: 6px; border-radius: 7px; border: 1px solid #E2D9C8; }

    .wants-list { display: flex; flex-direction: column; gap: 8px; }
    .want-row { display: flex; justify-content: space-between; align-items: center; border: 1.5px solid #CBD5E1; border-radius: 8px; padding: 9px 12px; background: #FDFBF5; }
    .want-item { font-size: 11.8px; font-weight: 700; }
    .want-choices { display: flex; gap: 7px; }
    .pill-choice { border: 2px solid #1E293B; border-radius: 999px; padding: 3px 12px; font-size: 10.5px; font-weight: 900; background: #FFF; }

    .biz-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 10px; }
    .biz-stat { border: 1.8px solid #CBD5E1; border-radius: 9px; padding: 8px; text-align: center; background: #FDFBF5; display: flex; flex-direction: column; gap: 2px; }
    .biz-stat span { font-size: 10px; font-weight: 800; color: #64748B; }
    .biz-stat strong { font-size: 20px; color: #1E293B; }
    .biz-calc-rows { display: flex; flex-direction: column; gap: 8px; background: #FFF; border: 1.5px solid #E2D9C8; border-radius: 9px; padding: 10px 14px; font-size: 12.5px; font-weight: 700; }

    .habit-list { display: flex; flex-direction: column; gap: 9px; margin: 8px 0 10px; }
    .habit-row { display: flex; align-items: center; gap: 11px; border: 1.6px solid #CBD5E1; border-radius: 9px; padding: 9px 12px; background: #FDFBF5; }
    .habit-num-box { width: 30px; height: 30px; border: 2px solid #3B82F6; border-radius: 7px; background: #FFF; flex-shrink: 0; }
    .habit-txt { font-size: 12px; font-weight: 700; }
    .habit-proof { background: #EFF6FF; border: 1.5px solid #3B82F6; border-radius: 8px; padding: 8px 12px; font-size: 11.5px; font-weight: 700; text-align: center; }

    .manners-opts { display: flex; flex-direction: column; gap: 8px; margin-top: 6px; }
    .manner-card { border: 1.6px solid #CBD5E1; border-radius: 9px; padding: 9px 12px; display: flex; align-items: center; gap: 10px; font-size: 11.6px; font-weight: 700; background: #FDFBF5; }
    .opt-circle { width: 22px; height: 22px; border-radius: 50%; background: #1E293B; color: #FFF; font-size: 11px; font-weight: 900; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }

    .shelf-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 10px; }
    .shelf-item { border: 1.8px solid #CBD5E1; border-radius: 9px; padding: 9px 10px; background: #FDFBF5; }
    .shelf-top { display: flex; justify-content: space-between; align-items: center; font-size: 12px; margin-bottom: 4px; }
    .price-tag { background: #2D7A6E; color: #FFF; font-weight: 900; font-size: 11px; padding: 2px 7px; border-radius: 6px; }
    .shelf-cat { font-size: 10px; font-weight: 700; color: #64748B; }
    .grocery-receipt { display: flex; justify-content: space-between; align-items: center; background: #FFFBEB; border: 1.5px dashed #D99B26; border-radius: 8px; padding: 9px 11px; font-size: 11px; font-weight: 800; }

    .fake-ad-poster {
      border: 3px dashed #E07A5F; border-radius: 12px; padding: 14px; text-align: center;
      background: #FFFDF7; margin: 6px 0 10px;
    }
    .ad-flash { background: #E07A5F; color: #FFF; font-weight: 900; font-size: 11px; padding: 4px 10px; border-radius: 6px; display: inline-block; margin-bottom: 6px; }
    .ad-prod { font-family: 'Arial Rounded MT Bold', sans-serif; font-size: 22px; color: #1E293B; margin-bottom: 5px; }
    .ad-claim { font-size: 13px; font-weight: 800; color: #3B82F6; margin-bottom: 8px; }
    .ad-fine { font-size: 9px; color: #64748B; font-style: italic; }
    .tricks-check { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; font-size: 11px; background: #F8FAFC; padding: 8px 10px; border-radius: 8px; border: 1px solid #CBD5E1; }
    .trick-pill { background: #FFF; border: 1.5px solid #1E293B; border-radius: 6px; padding: 3px 8px; font-weight: 800; }

    .safety-cols { display: flex; gap: 14px; align-items: flex-start; margin-top: 6px; }
    .safety-practice { flex: 1; background: #FDFBF5; border: 1.5px solid #CBD5E1; border-radius: 9px; padding: 10px; }
    .phone-boxes { display: flex; gap: 4px; align-items: center; margin-top: 6px; }
    .num-sq { width: 22px; height: 28px; border: 2px solid #1E293B; border-radius: 5px; background: #FFF; display: inline-block; }
    .dash { font-weight: 900; }
    .safety-rules { flex: 1.1; display: flex; flex-direction: column; gap: 7px; }
    .safe-row { display: flex; gap: 7px; align-items: flex-start; font-size: 11px; font-weight: 700; background: #F0FDF9; border: 1px solid #2D7A6E; border-radius: 7px; padding: 7px 9px; }
    .chk-mini { width: 14px; height: 14px; border: 1.8px solid #1E293B; border-radius: 3px; display: inline-block; flex-shrink: 0; background: #FFF; margin-top: 1px; }

    .time-slots { display: flex; flex-direction: column; gap: 8px; margin: 6px 0; }
    .time-row { display: flex; justify-content: space-between; align-items: center; border: 1.5px solid #CBD5E1; border-radius: 8px; padding: 8px 12px; background: #FDFBF5; font-size: 11.5px; }
    .time-act { font-weight: 800; width: 42%; }
    .time-suggest { color: #64748B; font-size: 10.5px; }
    .time-write { font-weight: 800; color: #2D7A6E; }

    .decide-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin: 8px 0 10px; }
    .decide-card { border: 2px solid #CBD5E1; border-radius: 10px; overflow: hidden; background: #FDFBF5; }
    .d-head { color: #FFF; font-size: 10px; font-weight: 900; padding: 5px 10px; }
    .d-text { font-size: 12px; font-weight: 800; padding: 10px 10px 6px; }
    .d-conseq { font-size: 10.8px; color: #475569; padding: 6px 10px 10px; border-top: 1px dashed #CBD5E1; background: #FFF; }
    .decide-pick { font-size: 11.8px; font-weight: 800; background: #F0FDF9; border: 1.5px solid #2D7A6E; border-radius: 8px; padding: 8px 12px; }

    /* SKETCHPAD & BOTTOM */
    .sketchpad-zone {
      background: #FFF; border: 2px dashed #B8AD99; border-radius: 13px; padding: 9px 13px;
      margin-bottom: 9px; height: 228px; display: flex; flex-direction: column;
    }
    .sketchpad-head { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
    .sketch-tag { background: #D99B26; color: #1E293B; font-size: 9.5px; font-weight: 900; padding: 3px 9px; border-radius: 6px; flex-shrink: 0; }
    .sketch-prompt { font-size: 12px; font-weight: 700; }
    .sketch-canvas {
      flex: 1; border-radius: 8px;
      background-image: radial-gradient(#CBD5E1 1.1px, transparent 1.1px);
      background-size: 16px 16px; background-color: #FFFDFB;
    }
    .bottom-quest-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 10px; height: 125px; }
    .bonus-code-card, .checklist-card {
      background: #FFF; border: 1.8px solid #D9CFC0; border-radius: 11px; padding: 8px 11px;
      display: flex; flex-direction: column; justify-content: space-between;
    }
    .mini-code-str { font-size: 12.5px; font-weight: 900; color: #2D7A6E; }
    .mini-code-boxes { display: flex; gap: 5px; }
    .mini-code-box { width: 26px; height: 26px; border: 2px solid #1E293B; border-radius: 6px; background: #FDFBF5; }
    .chk-list { display: flex; flex-direction: column; gap: 4px; font-size: 10.6px; font-weight: 600; }
    .chk-list label { display: flex; align-items: center; gap: 6px; }
    .chk-box { width: 13px; height: 13px; border: 1.8px solid #1E293B; border-radius: 3px; display: inline-block; flex-shrink: 0; }
    .meter-row { display: flex; justify-content: space-between; font-size: 9.8px; font-weight: 800; color: #1E5A50; border-top: 1px dashed #E5DCCB; padding-top: 5px; }
    .page-foot { position: absolute; bottom: 0.16in; left: 0.48in; right: 0.48in; text-align: center; font-size: 9.5px; color: #94A3B8; font-weight: 700; }

    /* ANSWER KEY */
    .ans-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .ans-item { background: #FFF; border: 1.2px solid #E2D9C8; border-radius: 8px; padding: 6px 8px; font-size: 9.2px; line-height: 1.28; }
    .ans-head { display: flex; justify-content: space-between; color: #2D7A6E; margin-bottom: 2px; }
    .ans-main { color: #1E293B; margin-bottom: 2px; }
    .ans-bonus { color: #D99B26; }

    /* CERTIFICATE */
    .cert-page { padding: 0.48in; background: #FDFBF5; }
    .cert-outer-border { width: 100%; height: 100%; border: 8px double #2D7A6E; border-radius: 22px; padding: 16px; background: #FFF; }
    .cert-inner-border {
      width: 100%; height: 100%; border: 2.5px solid #D99B26; border-radius: 14px; padding: 32px 44px;
      display: flex; flex-direction: column; align-items: center; text-align: center; justify-content: space-between;
    }
    .cert-top-tag { background: #1E293B; color: #FDFBF5; font-size: 11px; font-weight: 800; letter-spacing: 2px; padding: 6px 20px; border-radius: 999px; }
    .cert-title { font-family: 'Georgia', serif; font-size: 40px; color: #1E293B; margin-top: 6px; }
    .cert-lead { font-size: 15px; color: #64748B; font-style: italic; }
    .cert-name-line { width: 82%; border-bottom: 3px solid #D99B26; height: 38px; }
    .cert-body { font-size: 14px; line-height: 1.58; max-width: 560px; color: #334155; }
    .cert-seal-wrap { position: relative; width: 370px; height: 278px; display: flex; align-items: center; justify-content: center; }
    .cert-seal-img { width: 100%; height: 100%; object-fit: contain; mix-blend-mode: multiply; filter: contrast(1.06) brightness(1.03); }
    .cert-seal-center { position: absolute; top: 36%; font-family: 'Arial Rounded MT Bold', sans-serif; font-size: 20px; font-weight: 900; color: #2D7A6E; line-height: 1.15; }
    .cert-sigs { width: 100%; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
    .sig-col { display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 10.8px; font-weight: 700; color: #475569; }
    .sig-line { width: 100%; border-bottom: 2px solid #1E293B; height: 24px; }
  </style>`;
}

function main() {
  const days = getAllCeoDays();
  const rendered = days.map((d) => renderCeoActivity(d));

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>60 Days of Little CEO Training (So They Don't Move Back In at 32)</title>
  ${buildStyles()}
</head>
<body>
  ${buildCoverPage()}
  ${buildParentGuidePages()}
  ${buildTrackerPage()}
  ${days.map((d, i) => buildDailySheet(d, rendered[i])).join('\n')}
  ${buildAnswerKeyPages(days, rendered)}
  ${buildCertificatePage()}
</body>
</html>`;

  const outPath = path.join(OUT_DIR, 'workbook-ceo.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Generated ${outPath} (${days.length} daily CEO missions, 67 total pages).`);
}

main();
