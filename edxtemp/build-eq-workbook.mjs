import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { getAllEqDays, EQ_PILLARS } from './eq-days-data.mjs';
import {
  renderMoodMeter,
  renderYetFlip,
  renderBreathMaze,
  renderWorryVault,
  renderEmpathyDetective,
  renderTriggerScale,
  renderSelfTalkDecoder,
  renderCalmKitWheel,
  renderBraveLadder,
  renderGratitudeStars,
} from './eq-engines.mjs';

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

function renderEqActivity(dayObj) {
  const c = dayObj.config;
  switch (dayObj.engineType) {
    case 'moodmeter': return renderMoodMeter(c);
    case 'yetflip': return renderYetFlip(c);
    case 'breathmaze': return renderBreathMaze(c);
    case 'worryvault': return renderWorryVault(c);
    case 'empathy': return renderEmpathyDetective(c);
    case 'triggerscale': return renderTriggerScale(c);
    case 'selftalk': return renderSelfTalkDecoder(c);
    case 'calmkit': return renderCalmKitWheel(c);
    case 'braveladder': return renderBraveLadder(c);
    case 'gratitude': return renderGratitudeStars(c);
    default: throw new Error(`Unknown engineType: ${dayObj.engineType}`);
  }
}

function buildCoverPage() {
  const coverSrc = imgUri('cover-eq-watercolor.png');
  return `
  <section class="page cover-page">
    <img src="${coverSrc}" class="cover-bg-img" alt="Book 2 Watercolor Cover" />
    <div class="cover-overlay">
      <div class="cover-top-pill">BOOK 2 • EQ, CONFIDENCE &amp; BEDTIME-CALM WORKBOOK • AGES 5–9</div>
      <div class="cover-title-block">
        <div class="cover-kicker">60 DAYS OF</div>
        <h1 class="cover-main-title">BIG-FEELINGS<br/>TAMING</h1>
        <div class="cover-funny-banner">(So Nobody Cries Because the Toast Was Cut Wrong)</div>
      </div>
      <p class="cover-subtitle">
        Screen-free breathing trails, meltdown thermometers, “Power of Yet” confidence flips &amp; bedtime worry-monster shrinkers—built on child brain science to calm big emotions fast.
      </p>
      <div class="cover-bottom-bar">
        <span>★ Parent Meltdown Guide</span>
        <span>•</span>
        <span>★ 60-Day Calm Trail</span>
        <span>•</span>
        <span>★ 60 Daily EQ Missions</span>
        <span>•</span>
        <span>★ Coaching Key &amp; Certificate</span>
      </div>
    </div>
  </section>`;
}

function buildParentGuidePages() {
  const mascotSrc = imgUri('mascot-eq-cloud.jpg');
  const pillarCards = Object.entries(EQ_PILLARS)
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
        <div class="eyebrow">PARENT EQ &amp; MELTDOWN FIELD GUIDE • PAGE 1 OF 2</div>
        <h2 class="guide-h2">How to Un-Flip Their Lid<br/>(Before You Flip Yours)</h2>
      </div>
      <img src="${mascotSrc}" class="guide-mascot" alt="Heart and Brain Buddy" />
    </div>

    <div class="guide-intro-box">
      <p><strong>The 5 PM Reality Check:</strong> When a 6-year-old screams because their cup is blue instead of green, they aren’t being manipulative—their brain literally “flipped its lid.” Neuropsychiatrist Dr. Dan Siegel explains that in a meltdown, the emotional <strong>“Downstairs Brain”</strong> (amygdala) hijacks the logical <strong>“Upstairs Brain”</strong> (prefrontal cortex).</p>
      <p style="margin-top:6px;"><strong>Why This Book Works:</strong> Telling a mid-tantrum child to <em>“calm down”</em> rarely works because logic is temporarily offline. Neuroimaging research shows that simply putting a feeling into words (<strong>“Name It to Tame It”</strong>) calms amygdala activity and reconnects both brain hemispheres. These 10-minute sheets build that muscle <em>before</em> the next storm hits.</p>
    </div>

    <h3 class="guide-h3">The 6 EQ &amp; Confidence Superpowers Inside Book 2</h3>
    <div class="pillar-grid">${pillarCards}</div>

    <div class="guide-science-strip">
      <strong>Built for All 3 Daily Friction Points:</strong> (1) <strong>Meltdowns</strong> via Body-Signal Radar &amp; Problem-Size Gauges, (2) <strong>Giving Up Easily</strong> via Carol Dweck’s <em>“Power of YET”</em> &amp; Courage Ladders, and (3) <strong>Bedtime Anxiety</strong> via CBT Worry-Monster Jars &amp; SIFT somatic breathing.
    </div>
    <div class="page-foot">60 Days of Big-Feelings Taming • Parent Field Guide • Page 2</div>
  </section>`;

  const page3 = `
  <section class="page guide-page">
    <div class="eyebrow">PARENT EQ &amp; MELTDOWN FIELD GUIDE • PAGE 2 OF 2</div>
    <h2 class="guide-h2">3 Quick Scripts for Calm Nights<br/>&amp; Bounce-Back Days</h2>

    <div class="routine-steps">
      <div class="routine-card">
        <div class="routine-num" style="background:#E07A5F;">1</div>
        <div>
          <h4>When They Melt Down: “Connect, Name, Then Breathe”</h4>
          <p>Drop down to eye level and name the wave: <em>“Whoa, that was a giant wave of frustration when the tower fell! Let’s trace today’s Breathing Trail together before we talk.”</em> Zero lecturing mid-storm!</p>
        </div>
      </div>
      <div class="routine-card">
        <div class="routine-num" style="background:#D99B26;">2</div>
        <div>
          <h4>When They Say “I Quit!”: “Sprinkle the Magic YET”</h4>
          <p>Validate how hard it feels first: <em>“Building new brain pathways feels uncomfortable! You don’t have it YET—what’s Step #1 from today’s Courage Ladder?”</em></p>
        </div>
      </div>
      <div class="routine-card">
        <div class="routine-num" style="background:#8E6C9E;">3</div>
        <div>
          <h4>At Bedtime Anxiety: “SIFT &amp; Lock the Chatterbox”</h4>
          <p>Instead of saying <em>“Nothing is scary,”</em> try Dr. Siegel’s SIFT check (Sensations, Images, Feelings, Thoughts): <em>“Sounds like your Worry Chatterbox is loud tonight. Let’s put it in the Jar and do 3 Gratitude Stars!”</em></p>
        </div>
      </div>
    </div>

    <h3 class="guide-h3" style="margin-top:14px;">The 4-Phase Confidence &amp; Calm Arc</h3>
    <div class="phase-roadmap">
      <div class="phase-pill" style="border-left:5px solid #E07A5F;">
        <strong>Days 1–15: Name It to Tame It</strong>
        <span>Body clues, mood thermometers, basic calming loops &amp; bedtime worry sorting.</span>
      </div>
      <div class="phase-pill" style="border-left:5px solid #D99B26;">
        <strong>Days 16–30: Bounce-Back Grit</strong>
        <span>“Power of Yet” flips, Inner Coach decoders &amp; handling mistakes without tears.</span>
      </div>
      <div class="phase-pill" style="border-left:5px solid #4A90E2;">
        <strong>Days 31–45: Empathy &amp; Scale</strong>
        <span>Tiny glitch vs. emergency gauges, sibling peace &amp; playground heart-detective skills.</span>
      </div>
      <div class="phase-pill" style="border-left:5px solid #8E6C9E;">
        <strong>Days 46–60: Zen &amp; Bedtime Brave</strong>
        <span>Custom calm wheels, courage ladders &amp; fearless sleep routines.</span>
      </div>
    </div>

    <div class="early-finisher-box">
      <strong>💡 Pro Tip for Siblings &amp; Car Rides:</strong>
      Print the <strong>Breathing Trails</strong> and <strong>Calm Wheel</strong> pages twice and slip them into a plastic sheet protector—kids can trace them with dry-erase markers in the car or next to their bed!
    </div>
    <div class="page-foot">60 Days of Big-Feelings Taming • Parent Field Guide • Page 3</div>
  </section>`;

  return page2 + page3;
}

function buildTrackerPage() {
  const mascotSrc = imgUri('mascot-eq-cloud.jpg');
  const nodes = [];
  for (let d = 1; d <= 60; d++) {
    const col = d <= 15 ? '#E07A5F' : d <= 30 ? '#D99B26' : d <= 45 ? '#4A90E2' : '#8E6C9E';
    const isMile = d === 15 || d === 30 || d === 45 || d === 60;
    nodes.push(`
      <div class="tracker-node ${isMile ? 'milestone-node' : ''}" style="border-color:${col};">
        <span class="t-num" style="color:${col};">${d}</span>
        <span class="t-sub">${d === 60 ? '🏆 BOSS' : isMile ? '★ BRAVE' : '♥'}</span>
      </div>`);
  }

  return `
  <section class="page tracker-page">
    <div class="tracker-top">
      <div>
        <div class="eyebrow">60-DAY CALM &amp; CONFIDENCE TRACKER • COLOR ONE HEART-CIRCLE EACH DAY!</div>
        <h2 class="guide-h2" style="margin-bottom:4px;">The Calm, Brave &amp; Kind Trail</h2>
        <div class="agent-meta-row">
          <span>Brave Human: <span class="write-line" style="width:170px;"></span></span>
          <span>Start Date: <span class="write-line" style="width:110px;"></span></span>
        </div>
      </div>
      <img src="${mascotSrc}" class="tracker-mascot" alt="Heart & Brain Mascot" />
    </div>

    <div class="tracker-legend">
      <span class="t-leg"><i style="background:#E07A5F;"></i> Days 1–15: Name It</span>
      <span class="t-leg"><i style="background:#D99B26;"></i> Days 16–30: Grit &amp; Yet</span>
      <span class="t-leg"><i style="background:#4A90E2;"></i> Days 31–45: Empathy</span>
      <span class="t-leg"><i style="background:#8E6C9E;"></i> Days 46–60: Zen Master</span>
    </div>

    <div class="tracker-grid">${nodes.join('')}</div>

    <div class="coffee-tally-bar">
      <strong>Parent Peace-of-Mind Tally (Check a calm cloud every 10 days!):</strong>
      <div class="coffee-cups-row">
        <span>10 Days ☁️</span>
        <span>20 Days ☁️</span>
        <span>30 Days ☁️</span>
        <span>40 Days ☁️</span>
        <span>50 Days ☁️</span>
        <span>60 Days 🏆🌈</span>
      </div>
    </div>

    <div class="reward-pact-grid">
      <div class="reward-box">
        <div class="sub-label">DAY 30 BRAVE HEART CELEBRATION:</div>
        <p>When we reach Day 30, we celebrate together with: <span class="write-line" style="width:95%;"></span></p>
      </div>
      <div class="reward-box">
        <div class="sub-label">DAY 60 FEELINGS BOSS PRIZE:</div>
        <p>When I earn the Final Certificate, I unlock: <span class="write-line" style="width:95%;"></span></p>
      </div>
    </div>
    <div class="page-foot">60 Days of Big-Feelings Taming • Progress Tracker • Page 4</div>
  </section>`;
}

function buildDailySheet(dayObj, rendered) {
  const pillar = EQ_PILLARS[dayObj.pillar];
  const dayStr = String(dayObj.day).padStart(2, '0');
  const blanks = Array.from({ length: dayObj.affirmationCode.wordLength }, () => `<span class="mini-code-box"></span>`).join('');

  return `
  <section class="page daily-page">
    <div class="daily-top-bar" style="border-bottom: 2.5px solid ${pillar.color};">
      <div class="day-badge" style="background:${pillar.color};">DAY ${dayStr}</div>
      <div class="daily-meta-pills">
        <span class="phase-chip">${esc(dayObj.phase)}</span>
        <span class="pillar-chip" style="color:${pillar.color};border-color:${pillar.color};">♥ ${esc(dayObj.pillar.toUpperCase())}</span>
        <span class="coffee-chip">🌿 ${esc(dayObj.calmWindow)}</span>
      </div>
    </div>

    <div class="mission-header">
      <h2 class="mission-title">${esc(dayObj.title)}</h2>
      <div class="mission-brief">
        <span class="brief-badge">HEART MISSION:</span>
        <span>${esc(dayObj.instruction)}</span>
      </div>
    </div>

    <div class="main-puzzle-zone">
      ${rendered.html}
    </div>

    <div class="sketchpad-zone">
      <div class="sketchpad-head">
        <span class="sketch-tag">EXPRESS &amp; SKETCHPAD</span>
        <span class="sketch-prompt">${esc(dayObj.drawPrompt)}</span>
      </div>
      <div class="sketch-canvas"></div>
    </div>

    <div class="bottom-quest-grid">
      <div class="bonus-code-card">
        <div class="sub-label">SECRET BRAVE WORD CODE (A=1, B=2, C=3 ... Z=26)</div>
        <div class="mini-code-str">${esc(dayObj.affirmationCode.prompt)}</div>
        <div class="mini-code-boxes">${blanks}</div>
      </div>

      <div class="checklist-card">
        <div class="sub-label">FEELINGS CHECK-IN &amp; PARENT PEACE</div>
        <div class="chk-list">
          <label><span class="chk-box"></span> Named my feeling or tried a calm breath</label>
          <label><span class="chk-box"></span> Completed today’s EQ challenge</label>
          <label><span class="chk-box"></span> Drew my sketch &amp; cracked brave word</label>
        </div>
        <div class="meter-row">
          <span>Mood Shift: 😠→🙂→🤩</span>
          <span>Toast Drama: ☐ Zero! ☐ Tiny</span>
        </div>
      </div>
    </div>
    <div class="page-foot">60 Days of Big-Feelings Taming • Day ${dayObj.day} of 60 • Page ${dayObj.day + 4}</div>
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
          <div class="ans-bonus">Brave Word: <strong>${esc(d.affirmationCode.answer)}</strong></div>
        </div>`;
      })
      .join('');
    return `
    <section class="page answer-page">
      <div class="eyebrow">PARENT COACHING KEY &amp; BRAVE-WORD DECODER</div>
      <h2 class="guide-h2" style="margin-bottom:8px;">EQ Coaching Notes: ${range}</h2>
      <p class="mini-note" style="margin-bottom:10px;">Quick reference for grown-ups—use these prompts during calm connection time!</p>
      <div class="ans-grid">${cards}</div>
      <div class="page-foot">60 Days of Big-Feelings Taming • Coaching Key • Page ${pNum}</div>
    </section>`;
  };

  return buildHalf(allDays.slice(0, 30), 'Days 1–30', 65) + buildHalf(allDays.slice(30, 60), 'Days 31–60', 66);
}

function buildCertificatePage() {
  const sealSrc = imgUri('certificate-eq-seal.jpg');
  return `
  <section class="page cert-page">
    <div class="cert-outer-border">
      <div class="cert-inner-border">
        <div class="cert-top-tag">OFFICIAL EQ GRADUATION • 60 DAYS COMPLETE</div>
        <h1 class="cert-title">Certified Feelings Boss<br/>&amp; Brave Heart</h1>
        <p class="cert-lead">This proud award belongs to</p>
        <div class="cert-name-line"></div>
        <p class="cert-body">
          For practicing <strong>60 Days of Emotional Superpowers</strong>—naming big feelings, breathing through storms,
          using the magic <strong>Power of YET</strong>, showing kindness to others, and shrinking scary bedtime worries into peaceful dreams.
        </p>

        <div class="cert-seal-wrap">
          <img src="${sealSrc}" class="cert-seal-img" alt="Watercolor Botanical Wreath Seal" />
          <div class="cert-seal-center">60/60<br/>BRAVE<br/>♥ ★ ♥</div>
        </div>

        <div class="cert-sigs">
          <div class="sig-col">
            <div class="sig-line"></div>
            <span>Certified Feelings Boss (Child)</span>
          </div>
          <div class="sig-col">
            <div class="sig-line"></div>
            <span>Chief Hug &amp; Co-Regulation Officer (Parent)</span>
          </div>
          <div class="sig-col">
            <div class="sig-line"></div>
            <span>Date Earned</span>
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
      width: 8.5in;
      height: 11in;
      position: relative;
      overflow: hidden;
      page-break-after: always;
      background: #FDF8F3;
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
      background: #1E293B; color: #FDF8F3; font-size: 10.5px; font-weight: 800;
      letter-spacing: 1.6px; padding: 7px 18px; border-radius: 999px;
    }
    .cover-title-block { margin-top: 16px; }
    .cover-kicker { font-family: 'Rockwell', 'Georgia', serif; font-size: 24px; font-weight: 800; letter-spacing: 4px; color: #8E6C9E; }
    .cover-main-title {
      font-family: 'Arial Rounded MT Bold', 'Rockwell', sans-serif;
      font-size: 56px; line-height: 0.98; color: #1E293B;
      text-shadow: 0 3px 0 rgba(255,255,255,0.88);
      margin: 4px 0 12px;
    }
    .cover-funny-banner {
      display: inline-block; background: #E07A5F; color: #FFFFFF;
      font-family: 'Georgia', serif; font-style: italic; font-size: 19px; font-weight: 700;
      padding: 8px 20px; border-radius: 14px; border: 2.5px solid #1E293B;
      box-shadow: 4px 4px 0 #1E293B; transform: rotate(-1deg);
    }
    .cover-subtitle {
      margin-top: 14px; max-width: 550px; font-size: 13px; line-height: 1.44;
      color: #334155; font-weight: 600; background: rgba(253,248,243,0.78);
      padding: 8px 16px; border-radius: 10px;
    }
    .cover-bottom-bar {
      margin-top: auto; background: #1E293B; color: #FDF8F3;
      font-size: 11px; font-weight: 700; padding: 9px 18px; border-radius: 12px;
      display: flex; gap: 10px;
    }

    /* GUIDE & TRACKER */
    .guide-page, .tracker-page, .answer-page { padding: 0.46in 0.54in 0.44in; }
    .eyebrow { font-size: 10px; font-weight: 800; letter-spacing: 1.5px; color: #8E6C9E; margin-bottom: 4px; }
    .guide-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
    .guide-h2 { font-family: 'Georgia', serif; font-size: 26px; line-height: 1.18; color: #1E293B; }
    .guide-mascot { width: 148px; height: 148px; object-fit: contain; mix-blend-mode: multiply; filter: contrast(1.05) brightness(1.02); }
    .guide-intro-box {
      background: #FFFDF9; border: 2px solid #E5DCCB; border-left: 6px solid #8E6C9E;
      border-radius: 12px; padding: 13px 16px; font-size: 12.4px; line-height: 1.5; margin-bottom: 15px;
    }
    .guide-h3 { font-family: 'Arial Rounded MT Bold', sans-serif; font-size: 15px; color: #1E293B; margin-bottom: 9px; }
    .pillar-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 13px; }
    .pillar-card { background: #FFF; border: 1.5px solid #E5DCCB; border-radius: 10px; padding: 10px 12px; }
    .pillar-card-head { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; font-size: 13px; }
    .pillar-tag { font-size: 9px; font-weight: 800; color: #FFF; padding: 2px 7px; border-radius: 999px; }
    .pillar-card p { font-size: 11.4px; color: #475569; line-height: 1.4; }
    .guide-science-strip {
      background: #F4EDF8; border-radius: 10px; padding: 11px 14px; font-size: 11.6px;
      line-height: 1.45; border: 1.5px dashed #8E6C9E;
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
      background: #FFF9EB; border: 2px solid #E9B44C; border-radius: 12px;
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
      height: 66px; border-radius: 50%; border: 2.5px solid #8E6C9E; background: #FFF;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
    }
    .milestone-node { background: #FFF8E6; border-width: 3.5px; }
    .t-num { font-size: 17px; font-weight: 900; line-height: 1; }
    .t-sub { font-size: 9px; font-weight: 800; color: #64748B; margin-top: 2px; }
    .coffee-tally-bar {
      background: #FFF; border: 2px solid #8E6C9E; border-radius: 10px;
      padding: 10px 14px; font-size: 12px; margin-bottom: 12px;
    }
    .coffee-cups-row { display: flex; justify-content: space-between; margin-top: 7px; font-weight: 800; color: #6B4C7A; }
    .coffee-cups-row span { border: 1.5px dashed #8E6C9E; padding: 4px 10px; border-radius: 8px; background: #F8F4FC; }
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
    .coffee-chip { background: #F0FDF9; border-color: #3D8B7D; color: #285E54; }
    .mission-header { margin-bottom: 8px; }
    .mission-title { font-family: 'Georgia', serif; font-size: 21px; color: #1E293B; margin-bottom: 4px; }
    .mission-brief {
      background: #FFF; border: 1.5px solid #E2D9C8; border-radius: 9px;
      padding: 7px 11px; font-size: 12px; line-height: 1.38; display: flex; align-items: center; gap: 8px;
    }
    .brief-badge {
      background: #8E6C9E; color: #FFF; font-size: 9.5px; font-weight: 900;
      padding: 3px 8px; border-radius: 6px; flex-shrink: 0;
    }
    .main-puzzle-zone {
      background: #FFF; border: 2px solid #D9CFC0; border-radius: 13px; padding: 11px 14px;
      margin-bottom: 9px; height: 365px; display: flex; flex-direction: column; justify-content: center; overflow: hidden;
    }
    .sub-label { font-size: 10.5px; font-weight: 900; letter-spacing: 0.5px; color: #334155; margin-bottom: 6px; }
    .mini-note { font-size: 11px; color: #475569; line-height: 1.38; }
    .inline-blank { display: inline-block; width: 110px; border-bottom: 2px solid #1E293B; height: 14px; }
    .long-blank { display: inline-block; width: 320px; border-bottom: 2px solid #1E293B; height: 14px; }
    .write-line-full { display: block; width: 100%; border-bottom: 1.8px solid #1E293B; height: 22px; margin-top: 2px; }

    /* ENGINE STYLES */
    .eq-scenario-pill {
      background: #FFF7ED; border: 1.5px solid #E07A5F; border-radius: 8px;
      padding: 6px 10px; font-size: 11.5px; margin-bottom: 8px;
    }
    .mood-split { display: flex; gap: 16px; align-items: center; }
    .body-map-col { width: 205px; text-align: center; flex-shrink: 0; }
    .body-svg { width: 175px; height: 215px; display: block; margin: 0 auto; }
    .thermometer-col { flex: 1; }
    .thermo-bars { display: flex; flex-direction: column; gap: 5px; margin-bottom: 8px; }
    .thermo-row { display: flex; align-items: center; gap: 8px; }
    .thermo-num { font-weight: 900; font-size: 12px; width: 14px; }
    .thermo-bar { width: 80px; height: 18px; border: 1.8px solid #1E293B; border-radius: 5px; background: #FFF; }
    .thermo-desc { font-size: 10.5px; font-weight: 700; color: #64748B; }
    .body-clues-box { background: #FDF8F3; border: 1px solid #E2D9C8; border-radius: 8px; padding: 6px 8px; font-size: 10.5px; line-height: 1.75; margin-bottom: 6px; }
    .clue-pill { display: inline-block; background: #FFF; border: 1px solid #CBD5E1; border-radius: 999px; padding: 0 7px; margin: 1px; font-weight: 700; }
    .calm-pick-line { font-size: 11px; color: #3D8B7D; font-weight: 700; }

    .yet-grid { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
    .yet-card { flex: 1; border: 2px solid #E2D9C8; border-radius: 10px; padding: 10px; background: #FDF8F3; height: 155px; display: flex; flex-direction: column; justify-content: space-between; }
    .fixed-card { border-color: #E07A5F; background: #FFF5F2; }
    .bridge-card { border-color: #E9B44C; background: #FFFDF2; }
    .yet-badge { font-size: 9.5px; font-weight: 900; color: #FFF; padding: 3px 8px; border-radius: 6px; align-self: flex-start; }
    .yet-quote { font-size: 13px; font-weight: 800; font-style: italic; color: #1E293B; }
    .yet-cross { font-size: 10px; color: #E07A5F; font-weight: 800; }
    .yet-arrow { font-size: 24px; font-weight: 900; color: #3D8B7D; }
    .yet-steps { list-style: none; display: flex; flex-direction: column; gap: 7px; font-size: 11.2px; font-weight: 700; }
    .yet-steps li { display: flex; align-items: center; gap: 7px; }
    .chk-mini { width: 15px; height: 15px; border: 2px solid #1E293B; border-radius: 4px; display: inline-block; flex-shrink: 0; background: #FFF; }
    .yet-upgrade-banner { background: #ECFDF5; border: 1.8px solid #3D8B7D; border-radius: 9px; padding: 8px 12px; font-size: 11px; }
    .yet-trace-line { font-size: 14px; font-weight: 900; color: #3D8B7D; margin: 3px 0; }
    .write-blank-row { font-weight: 700; margin-top: 4px; }

    .breath-svg { width: 100%; max-height: 240px; display: block; margin: 6px auto; }
    .breath-rounds { display: flex; justify-content: space-between; align-items: center; font-size: 12px; font-weight: 800; background: #F0FDF9; border: 1.5px solid #3D8B7D; border-radius: 8px; padding: 7px 12px; }
    .breath-cue { font-style: italic; color: #3D8B7D; font-size: 11px; }

    .worry-split { display: flex; gap: 14px; align-items: stretch; }
    .worry-list { flex: 1.25; display: flex; flex-direction: column; gap: 7px; }
    .worry-card { border: 1.6px solid #CBD5E1; border-radius: 8px; padding: 8px 10px; font-size: 11.2px; font-weight: 700; background: #FDFBF6; display: flex; gap: 7px; align-items: center; }
    .w-num { background: #1E293B; color: #FFF; font-size: 9.5px; font-weight: 900; padding: 2px 6px; border-radius: 5px; }
    .worry-jars { flex: 0.75; display: flex; flex-direction: column; gap: 10px; justify-content: center; }
    .jar-card { border: 2.5px dashed #3D8B7D; border-radius: 14px; padding: 12px; text-align: center; display: flex; flex-direction: column; gap: 4px; font-size: 11px; }

    .emp-chars { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 6px; }
    .emp-card { border: 1.6px solid #CBD5E1; border-radius: 9px; padding: 9px 11px; background: #FDF8F3; }
    .emp-name { font-size: 12px; font-weight: 900; margin-bottom: 6px; }
    .emp-blank { font-size: 13px; color: #94A3B8; }
    .emp-opts { display: flex; flex-direction: column; gap: 7px; }
    .emp-opt { border: 1.6px solid #CBD5E1; border-radius: 8px; padding: 8px 10px; display: flex; align-items: center; gap: 10px; font-size: 11.5px; font-weight: 700; background: #FFF; }
    .opt-circle { width: 22px; height: 22px; border-radius: 50%; background: #1E293B; color: #FFF; font-size: 11px; font-weight: 900; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }

    .prob-list { display: flex; flex-direction: column; gap: 9px; margin: 8px 0 10px; }
    .prob-row { display: flex; justify-content: space-between; align-items: center; border: 1.5px solid #CBD5E1; border-radius: 9px; padding: 9px 12px; background: #FDF8F3; }
    .prob-text { font-size: 11.8px; font-weight: 700; max-width: 70%; }
    .prob-nums { display: flex; gap: 6px; }
    .p-num { width: 28px; height: 28px; border-radius: 50%; border: 2px solid #1E293B; background: #FFF; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 12px; }
    .scale-legend { display: flex; justify-content: space-between; font-size: 10.5px; background: #FEF3C7; border: 1.5px solid #E9B44C; border-radius: 8px; padding: 7px 10px; }

    .critic-strip { background: #FFF1F0; border: 1.5px solid #E07A5F; border-radius: 8px; padding: 6px 10px; font-size: 11.5px; margin-bottom: 7px; }
    .cipher-legend { display: flex; flex-wrap: wrap; gap: 5px; background: #FDF8F3; padding: 6px; border-radius: 8px; border: 1.2px solid #E2D9C8; }
    .cipher-key-item { display: flex; align-items: center; gap: 3px; background: #FFF; border: 1px solid #CBD5E1; border-radius: 5px; padding: 2px 5px; }
    .cipher-letter { font-weight: 900; font-size: 12px; }
    .cipher-phrase { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 8px; justify-content: center; }
    .cipher-word { display: flex; gap: 3px; }
    .cipher-cell { display: flex; flex-direction: column; align-items: center; gap: 3px; }
    .cipher-sym { width: 25px; height: 25px; display: flex; align-items: center; justify-content: center; background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 5px; }
    .cipher-blank { width: 25px; height: 24px; border: 1.8px solid #1E293B; border-radius: 4px; background: #FFF; }

    .wheel-split { display: flex; gap: 16px; align-items: center; }
    .wheel-svg { width: 270px; height: 230px; flex-shrink: 0; }
    .wheel-plan { flex: 1; }
    .plan-card { margin-top: 10px; background: #FDF8F3; border: 1.5px solid #E2D9C8; border-radius: 10px; padding: 10px 12px; display: flex; flex-direction: column; gap: 12px; font-size: 12px; font-weight: 800; }

    .ladder-wrap { display: flex; flex-direction: column; gap: 9px; margin-top: 8px; }
    .ladder-rung {
      border: 2px solid #1E293B; border-radius: 10px; padding: 10px 12px; display: flex;
      align-items: center; justify-content: space-between; gap: 10px; font-size: 12px; font-weight: 800; background: #FDF8F3;
    }
    .rung-4 { background: #FFFBEB; }
    .r-badge { font-size: 9.5px; font-weight: 900; color: #FFF; padding: 3px 9px; border-radius: 6px; flex-shrink: 0; }

    .star-split { display: flex; gap: 16px; align-items: center; }
    .star-canvas-wrap { width: 245px; flex-shrink: 0; }
    .night-svg { width: 100%; height: 210px; display: block; }
    .grat-lines { flex: 1; display: flex; flex-direction: column; gap: 12px; }
    .g-item { font-size: 11.8px; font-weight: 800; }

    /* SKETCHPAD & BOTTOM */
    .sketchpad-zone {
      background: #FFF; border: 2px dashed #B8AD99; border-radius: 13px; padding: 9px 13px;
      margin-bottom: 9px; height: 228px; display: flex; flex-direction: column;
    }
    .sketchpad-head { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
    .sketch-tag { background: #E07A5F; color: #FFF; font-size: 9.5px; font-weight: 900; padding: 3px 9px; border-radius: 6px; flex-shrink: 0; }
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
    .mini-code-str { font-size: 12.5px; font-weight: 900; color: #8E6C9E; }
    .mini-code-boxes { display: flex; gap: 5px; }
    .mini-code-box { width: 26px; height: 26px; border: 2px solid #1E293B; border-radius: 6px; background: #FDF8F3; }
    .chk-list { display: flex; flex-direction: column; gap: 4px; font-size: 10.6px; font-weight: 600; }
    .chk-list label { display: flex; align-items: center; gap: 6px; }
    .chk-box { width: 13px; height: 13px; border: 1.8px solid #1E293B; border-radius: 3px; display: inline-block; flex-shrink: 0; }
    .meter-row { display: flex; justify-content: space-between; font-size: 9.8px; font-weight: 800; color: #6B4C7A; border-top: 1px dashed #E5DCCB; padding-top: 5px; }

    .page-foot { position: absolute; bottom: 0.16in; left: 0.48in; right: 0.48in; text-align: center; font-size: 9.5px; color: #94A3B8; font-weight: 700; }

    /* ANSWER KEY */
    .ans-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .ans-item { background: #FFF; border: 1.2px solid #E2D9C8; border-radius: 8px; padding: 6px 8px; font-size: 9.3px; line-height: 1.28; }
    .ans-head { display: flex; justify-content: space-between; color: #8E6C9E; margin-bottom: 2px; }
    .ans-main { color: #1E293B; margin-bottom: 2px; }
    .ans-bonus { color: #3D8B7D; }

    /* CERTIFICATE */
    .cert-page { padding: 0.48in; background: #FDF8F3; }
    .cert-outer-border { width: 100%; height: 100%; border: 8px double #8E6C9E; border-radius: 22px; padding: 16px; background: #FFF; }
    .cert-inner-border {
      width: 100%; height: 100%; border: 2.5px solid #3D8B7D; border-radius: 14px; padding: 34px 44px;
      display: flex; flex-direction: column; align-items: center; text-align: center; justify-content: space-between;
    }
    .cert-top-tag { background: #1E293B; color: #FDF8F3; font-size: 11px; font-weight: 800; letter-spacing: 2px; padding: 6px 20px; border-radius: 999px; }
    .cert-title { font-family: 'Georgia', serif; font-size: 38px; color: #1E293B; line-height: 1.12; margin-top: 6px; }
    .cert-lead { font-size: 15px; color: #64748B; font-style: italic; }
    .cert-name-line { width: 82%; border-bottom: 3px solid #E07A5F; height: 40px; }
    .cert-body { font-size: 14.2px; line-height: 1.6; max-width: 560px; color: #334155; }
    .cert-seal-wrap { position: relative; width: 340px; height: 255px; display: flex; align-items: center; justify-content: center; }
    .cert-seal-img { width: 100%; height: 100%; object-fit: contain; mix-blend-mode: multiply; filter: contrast(1.06) brightness(1.03); }
    .cert-seal-center { position: absolute; top: 31%; font-family: 'Arial Rounded MT Bold', sans-serif; font-size: 19px; font-weight: 900; color: #8E6C9E; line-height: 1.15; }
    .cert-sigs { width: 100%; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
    .sig-col { display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 10.8px; font-weight: 700; color: #475569; }
    .sig-line { width: 100%; border-bottom: 2px solid #1E293B; height: 24px; }
  </style>`;
}

function main() {
  const days = getAllEqDays();
  const rendered = days.map((d) => renderEqActivity(d));

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>60 Days of Big-Feelings Taming (So Nobody Cries Because the Toast Was Cut Wrong)</title>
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

  const outPath = path.join(OUT_DIR, 'workbook-eq.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Generated ${outPath} (${days.length} daily EQ missions, 67 total pages).`);
}

main();
