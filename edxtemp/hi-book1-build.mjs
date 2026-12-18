import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { getAllHiBook1Days, HI_B1_PILLARS } from './hi-book1-data.mjs';
import {
  hiRenderMaze,
  hiRenderCipher,
  hiRenderStroop,
  hiRenderMirror,
  hiRenderLogic,
  hiRenderMatrix,
  hiRenderCoords,
  hiRenderMemory,
  hiRenderBalance,
  hiRenderShapeSpy,
} from './hi-engines.mjs';

const OUT_DIR = path.resolve('edxtemp');
const ASSETS_DIR = path.join(OUT_DIR, 'assets');
const imgUri = (f) => pathToFileURL(path.join(ASSETS_DIR, f)).href;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function renderPuzzle(d) {
  const c = d.puzzleConfig;
  switch (d.puzzleType) {
    case 'maze': return hiRenderMaze(c);
    case 'cipher': return hiRenderCipher(c);
    case 'stroop': return hiRenderStroop(c);
    case 'mirror': return hiRenderMirror(c);
    case 'logic': return hiRenderLogic(c);
    case 'matrix': return hiRenderMatrix(c);
    case 'coords': return hiRenderCoords(c);
    case 'memory': return hiRenderMemory(c);
    case 'balance': return hiRenderBalance(c);
    case 'shapespy': return hiRenderShapeSpy(c);
    default: throw new Error(`Unknown puzzleType: ${d.puzzleType}`);
  }
}

function buildCover() {
  return `
  <section class="page cover-page">
    <img src="${imgUri('cover-watercolor.png')}" class="cover-bg-img" alt="Cover" />
    <div class="cover-overlay">
      <div class="cover-top-pill">60-दिन स्क्रीन-मुक्त दिमागी अभ्यास • उम्र 5–9 वर्ष</div>
      <div class="cover-title-block">
        <div class="cover-kicker">बच्चों के लिए 60 दिनों का</div>
        <h1 class="cover-main-title">दिमाग़ी पावर गेम</h1>
        <div class="cover-funny-banner">(ताकि आप अपनी चाय-कॉफ़ी गरम पी सकें!)</div>
      </div>
      <p class="cover-subtitle">
        बिना मोबाइल, बिना तैयारी—रोचक भूलभुलैया, गुप्त कोड, याददाश्त के खेल, जासूसी पहेलियाँ और मज़ेदार स्केचबुक। बच्चों का दिमाग़ तेज़, मम्मी-पापा की सुबह शांत!
      </p>
      <div class="cover-bottom-bar">
        <span>★ अभिभावक गाइड</span><span>•</span><span>★ 60-दिन प्रोग्रेस मैप</span><span>•</span><span>★ 60 दैनिक मिशन</span><span>•</span><span>★ उत्तर कुंजी व सर्टिफिकेट</span>
      </div>
    </div>
  </section>`;
}

function buildGuidePages() {
  const mascot = imgUri('mascot-brain-coffee.jpg');
  const cards = Object.entries(HI_B1_PILLARS)
    .map(([name, info]) => `
      <div class="pillar-card" style="border-top: 4px solid ${info.color};">
        <div class="pillar-card-head"><span class="pillar-tag" style="background:${info.color};">${info.tag}</span><strong>${esc(name)}</strong></div>
        <p>${esc(info.tip)}</p>
      </div>`)
    .join('');

  const p2 = `
  <section class="page guide-page">
    <div class="guide-header">
      <div>
        <div class="eyebrow">अभिभावक गाइड • पृष्ठ 1 / 2</div>
        <h2 class="guide-h2">थके हुए मम्मी-पापा का स्वागत है!<br/>अब आपकी चाय ठंडी नहीं होगी।</h2>
      </div>
      <img src="${mascot}" class="guide-mascot" alt="Mascot" />
    </div>
    <div class="guide-intro-box">
      <p><strong>सच कहें तो:</strong> आपने यह किताब सुबह 7:15 बजे बच्चे को न्यूरोसाइंस का भाषण देने के लिए नहीं ली—बल्कि इसलिए ली है ताकि बच्चा खुश रहे और आपको <strong>12 से 15 मिनट की शांति</strong> मिले ताकि आप अपनी चाय गरम-गरम पी सकें!</p>
      <p style="margin-top:6px;">बाल मस्तिष्क विज्ञान बताता है कि <strong>5 से 9 वर्ष</strong> की उम्र में बच्चे का <strong>Prefrontal Cortex</strong> (दिमाग़ का कंट्रोल रूम) सबसे तेज़ी से विकसित होता है। वीडियो देखने की तुलना में कागज़-पेंसिल की पहेलियाँ <strong>Executive Function</strong> (याददाश्त, ध्यान और नियंत्रण) को कहीं बेहतर मजबूत करती हैं।</p>
    </div>
    <h3 class="guide-h3">इस किताब की 6 दिमाग़ी सुपरपावर</h3>
    <div class="pillar-grid">${cards}</div>
    <div class="guide-science-strip">
      <strong>कठिनाई का सही क्रम:</strong> दिन 1–15 आत्मविश्वास जगाते हैं; दिन 16–30 ध्यान और नियम-बदलने का अभ्यास कराते हैं; दिन 31–45 तर्क और जासूसी बढ़ाते हैं; दिन 46–60 असली “महा-दिमाग़ उस्ताद” बनाते हैं!
    </div>
    <div class="page-foot">दिमाग़ी पावर गेम (हिंदी संस्करण) • अभिभावक गाइड • पृष्ठ 2</div>
  </section>`;

  const p3 = `
  <section class="page guide-page">
    <div class="eyebrow">अभिभावक गाइड • पृष्ठ 2 / 2</div>
    <h2 class="guide-h2">गरम चाय के 3 आसान नियम<br/>(बच्चे के सिर पर खड़े हुए बिना!)</h2>
    <div class="routine-steps">
      <div class="routine-card"><div class="routine-num" style="background:#E07A5F;">1</div><div><h4>एक पन्ना प्रिंट करें और पेंसिल थमा दें</h4><p>आज का मिशन पेज प्रिंट करें, साथ में रबर वाली पेंसिल और थोड़े रंग दें और कहें: <em>“आज का मिशन तैयार है—गुप्त कोड सुलझाकर मुझे बताना!”</em></p></div></div>
      <div class="routine-card"><div class="routine-num" style="background:#3D8B7D;">2</div><div><h4>“सिर्फ़ 1 संकेत” नियम अपनाएँ</h4><p>अगर बच्चा अटक जाए, तो पेंसिल खुद न छीनें। पूछें: <em>“सुराग दोबारा पढ़ो—तुम्हें क्या पक्का पता है?”</em> थोड़ी दिमागी मेहनत ही न्यूरॉन्स को जोड़ती है। (उत्तर के लिए पृष्ठ 65–66 देखें!)</p></div></div>
      <div class="routine-card"><div class="routine-num" style="background:#E9B44C;">3</div><div><h4>प्रोग्रेस मैप रंगें और चाय का स्टेटस जाँचें</h4><p>पहेली, चित्रकारी और गुप्त कोड पूरा करने के बाद बच्चा 60-दिन के मैप में गोला भरेगा और चेक करेगा कि आपकी चाय <strong>गरम रही या नहीं!</strong></p></div></div>
    </div>
    <h3 class="guide-h3" style="margin-top:14px;">60 दिनों के 4 पड़ाव</h3>
    <div class="phase-roadmap">
      <div class="phase-pill" style="border-left:5px solid #3D8B7D;"><strong>दिन 1–15: शुरुआत और चिंगारी</strong><span>आसान भूलभुलैया, आईना आकृतियाँ और 3-वस्तु जासूसी।</span></div>
      <div class="phase-pill" style="border-left:5px solid #4A90E2;"><strong>दिन 16–30: फ़ोकस और लचीलापन</strong><span>रंग-शब्द जाल, 5×5 नक्शे, पैटर्न ग्रिड और उल्टे तीर।</span></div>
      <div class="phase-pill" style="border-left:5px solid #8E5572;"><strong>दिन 31–45: मास्टर जासूस</strong><span>4×4 तर्क ग्रिड, कठिन कोड, स्मृति ट्रे और संख्या तराज़ू।</span></div>
      <div class="phase-pill" style="border-left:5px solid #E07A5F;"><strong>दिन 46–60: महा-दिमाग़ उस्ताद</strong><span>चुनौतीपूर्ण पहेलियाँ, 6×6 नक्शे और दिन 60 का फ़ाइनल बॉस!</span></div>
    </div>
    <div class="early-finisher-box">
      <strong>⚡ अगर बच्चा 4 मिनट में पूरा कर ले?</strong>
      <ul>
        <li><strong>“मुझे सिखाओ”:</strong> बच्चे से कहें कि वह आपको 2 वाक्यों में पहेली समझाए।</li>
        <li><strong>“डिज़ाइनर बनो”:</strong> पन्ना पलटकर कहें कि कल के लिए तुम्हारे लिए एक पहेली बनाए!</li>
      </ul>
    </div>
    <div class="page-foot">दिमाग़ी पावर गेम (हिंदी संस्करण) • अभिभावक गाइड • पृष्ठ 3</div>
  </section>`;

  return p2 + p3;
}

function buildTracker() {
  const nodes = [];
  for (let d = 1; d <= 60; d++) {
    const col = d <= 15 ? '#3D8B7D' : d <= 30 ? '#4A90E2' : d <= 45 ? '#8E5572' : '#E07A5F';
    const m = d === 15 || d === 30 || d === 45 || d === 60;
    nodes.push(`<div class="tracker-node ${m ? 'milestone-node' : ''}" style="border-color:${col};"><span class="t-num" style="color:${col};">${d}</span><span class="t-sub">${d === 60 ? '🏆 बॉस' : m ? '★ लक्ष्य' : '☕'}</span></div>`);
  }
  return `
  <section class="page tracker-page">
    <div class="tracker-top">
      <div>
        <div class="eyebrow">60-दिन प्रोग्रेस ट्रैकर • हर दिन एक गोले में रंग भरें!</div>
        <h2 class="guide-h2" style="margin-bottom:4px;">दिमाग़ी जीत और गरम चाय का सफ़र</h2>
        <div class="agent-meta-row">
          <span>जासूस का नाम: <span class="write-line" style="width:160px;"></span></span>
          <span>शुरुआत की तारीख: <span class="write-line" style="width:110px;"></span></span>
        </div>
      </div>
      <img src="${imgUri('mascot-brain-coffee.jpg')}" class="tracker-mascot" alt="Mascot" />
    </div>
    <div class="tracker-legend">
      <span class="t-leg"><i style="background:#3D8B7D;"></i> दिन 1–15: शुरुआत</span>
      <span class="t-leg"><i style="background:#4A90E2;"></i> दिन 16–30: फ़ोकस</span>
      <span class="t-leg"><i style="background:#8E5572;"></i> दिन 31–45: जासूस</span>
      <span class="t-leg"><i style="background:#E07A5F;"></i> दिन 46–60: महा-उस्ताद</span>
    </div>
    <div class="tracker-grid">${nodes.join('')}</div>
    <div class="coffee-tally-bar">
      <strong>मम्मी-पापा गरम चाय स्कोर (हर 10 दिन पूरे होने पर एक कप पर ✓ लगाएँ!):</strong>
      <div class="coffee-cups-row"><span>10 दिन ☕</span><span>20 दिन ☕</span><span>30 दिन ☕</span><span>40 दिन ☕</span><span>50 दिन ☕</span><span>60 दिन 🏆☕</span></div>
    </div>
    <div class="reward-pact-grid">
      <div class="reward-box"><div class="sub-label">दिन 30 का इनाम समझौता:</div><p>30 मिशन पूरे होने पर हम मनाएँगे: <span class="write-line" style="width:95%;"></span></p></div>
      <div class="reward-box"><div class="sub-label">दिन 60 का महा-इनाम:</div><p>अंतिम सर्टिफिकेट मिलने पर मेरा इनाम: <span class="write-line" style="width:95%;"></span></p></div>
    </div>
    <div class="page-foot">दिमाग़ी पावर गेम (हिंदी संस्करण) • प्रोग्रेस मैप • पृष्ठ 4</div>
  </section>`;
}

function buildDailySheet(d, res) {
  const pil = HI_B1_PILLARS[d.pillar];
  const dayStr = String(d.day).padStart(2, '0');
  const blanks = Array.from({ length: d.miniCode.wordLength }, () => `<span class="mini-code-box"></span>`).join('');
  return `
  <section class="page daily-page">
    <div class="daily-top-bar" style="border-bottom: 2.5px solid ${pil.color};">
      <div class="day-badge" style="background:${pil.color};">दिन ${dayStr}</div>
      <div class="daily-meta-pills">
        <span class="phase-chip">${esc(d.phase)}</span>
        <span class="pillar-chip" style="color:${pil.color};border-color:${pil.color};">★ ${esc(d.pillar)}</span>
        <span class="coffee-chip">☕ ${esc(d.coffeeMin)}</span>
      </div>
    </div>
    <div class="mission-header">
      <h2 class="mission-title">${esc(d.title)}</h2>
      <div class="mission-brief"><span class="brief-badge">मिशन:</span><span>${esc(d.instruction)}</span></div>
    </div>
    <div class="main-puzzle-zone">${res.html}</div>
    <div class="sketchpad-zone">
      <div class="sketchpad-head"><span class="sketch-tag">चित्रकारी बॉक्स</span><span class="sketch-prompt">${esc(d.drawPrompt)}</span></div>
      <div class="sketch-canvas"></div>
    </div>
    <div class="bottom-quest-grid">
      <div class="bonus-code-card">
        <div class="sub-label">बोनस गुप्त शब्द (${esc(d.miniCode.keyLegend)})</div>
        <div class="mini-code-str">कोड: ${esc(d.miniCode.codeStr)}</div>
        <div class="mini-code-boxes">${blanks}</div>
      </div>
      <div class="checklist-card">
        <div class="sub-label">दैनिक चेकलिस्ट और चाय मीटर</div>
        <div class="chk-list">
          <label><span class="chk-box"></span> आज का मिशन पढ़ा / सुना</label>
          <label><span class="chk-box"></span> मुख्य दिमागी पहेली सुलझाई</label>
          <label><span class="chk-box"></span> चित्र बनाया और गुप्त कोड खोला</label>
        </div>
        <div class="meter-row"><span>स्टार: ☆ ☆ ☆</span><span>चाय: ☐ गरम! ☐ गुनगुनी ☐ ठंडी</span></div>
      </div>
    </div>
    <div class="page-foot">दिमाग़ी पावर गेम (हिंदी) • दिन ${d.day} / 60 • पृष्ठ ${d.day + 4}</div>
  </section>`;
}

function buildAnswerKey(days, results) {
  const half = (slice, title, pNum) => `
    <section class="page answer-page">
      <div class="eyebrow">अभिभावक उत्तर कुंजी व गुप्त कोड</div>
      <h2 class="guide-h2" style="margin-bottom:8px;">मिशन उत्तर: ${title}</h2>
      <p class="mini-note" style="margin-bottom:10px;">इन दो पन्नों को अलग रखें ताकि नन्हे जासूस पहले से झाँक न सकें!</p>
      <div class="ans-grid">${slice.map((d) => `<div class="ans-item"><div class="ans-head"><strong>दिन ${d.day}</strong></div><div class="ans-main">${esc(results[d.day - 1].answer)}</div><div class="ans-bonus">बोनस शब्द: <strong>${esc(d.miniCode.answer)}</strong></div></div>`).join('')}</div>
      <div class="page-foot">दिमाग़ी पावर गेम (हिंदी) • उत्तर कुंजी • पृष्ठ ${pNum}</div>
    </section>`;
  return half(days.slice(0, 30), 'दिन 1–30', 65) + half(days.slice(30, 60), 'दिन 31–60', 66);
}

function buildCertificate() {
  return `
  <section class="page cert-page">
    <div class="cert-outer-border">
      <div class="cert-inner-border">
        <div class="cert-top-tag">आधिकारिक सम्मान पत्र • 60 दिन पूर्ण</div>
        <h1 class="cert-title">प्रमाणित महा-दिमाग़ उस्ताद</h1>
        <p class="cert-lead">यह गौरवशाली प्रमाण-पत्र प्रदान किया जाता है</p>
        <div class="cert-name-line"></div>
        <p class="cert-body">
          जिन्होंने पूरे 60 दिनों तक <strong>याददाश्त</strong>, <strong>आत्म-नियंत्रण</strong>, <strong>लचीली सोच</strong>, <strong>स्थानिक समझ</strong>, <strong>तर्क शक्ति</strong> और <strong>रचनात्मकता</strong> के सभी मिशन जीतकर अपने मम्मी-पापा को <strong>60 कप गरम चाय</strong> का तोहफ़ा दिया!
        </p>
        <div class="cert-seal-wrap">
          <img src="${imgUri('certificate-seal.jpg')}" class="cert-seal-img" alt="Seal" />
          <div class="cert-seal-center">60/60<br/>दिन<br/>★ ★ ★</div>
        </div>
        <div class="cert-sigs">
          <div class="sig-col"><div class="sig-line"></div><span>महा-दिमाग़ उस्ताद (बच्चे के हस्ताक्षर)</span></div>
          <div class="sig-col"><div class="sig-line"></div><span>मुख्य चाय अधिकारी (माता/पिता)</span></div>
          <div class="sig-col"><div class="sig-line"></div><span>तारीख</span></div>
        </div>
      </div>
    </div>
  </section>`;
}

function buildStyles() {
  return `<style>
    @page { size: letter; margin: 0; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Nirmala UI', 'Segoe UI', sans-serif; color: #1E293B; background: #FFF; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .page { width: 8.5in; height: 11in; position: relative; overflow: hidden; page-break-after: always; background: #FDFBF6; }
    .page:last-child { page-break-after: auto; }
    .cover-page { padding: 0; }
    .cover-bg-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .cover-overlay { position: relative; z-index: 2; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; padding: 0.44in 0.56in 0.34in; text-align: center; }
    .cover-top-pill { background: #1E293B; color: #FDF8EE; font-size: 11px; font-weight: 700; padding: 7px 18px; border-radius: 999px; }
    .cover-title-block { margin-top: 18px; }
    .cover-kicker { font-size: 22px; font-weight: 800; color: #3D8B7D; margin-bottom: 4px; }
    .cover-main-title { font-size: 56px; font-weight: 900; line-height: 1.06; color: #1E293B; text-shadow: 0 3px 0 rgba(255,255,255,0.88); margin-bottom: 12px; }
    .cover-funny-banner { display: inline-block; background: #E07A5F; color: #FFF; font-size: 20px; font-weight: 700; padding: 8px 22px; border-radius: 14px; border: 2.5px solid #1E293B; box-shadow: 4px 4px 0 #1E293B; transform: rotate(-1deg); }
    .cover-subtitle { margin-top: 14px; max-width: 550px; font-size: 12.8px; line-height: 1.48; color: #334155; font-weight: 600; background: rgba(253,248,238,0.8); padding: 8px 16px; border-radius: 10px; }
    .cover-bottom-bar { margin-top: auto; background: #1E293B; color: #FDF8EE; font-size: 11px; font-weight: 700; padding: 9px 18px; border-radius: 12px; display: flex; gap: 10px; }
    .guide-page, .tracker-page, .answer-page { padding: 0.46in 0.54in 0.44in; }
    .eyebrow { font-size: 10px; font-weight: 800; color: #E07A5F; margin-bottom: 4px; }
    .guide-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
    .guide-h2 { font-size: 24px; font-weight: 900; line-height: 1.25; color: #1E293B; }
    .guide-mascot { width: 144px; height: 144px; object-fit: contain; mix-blend-mode: multiply; filter: contrast(1.05) brightness(1.02); }
    .guide-intro-box { background: #FFFDF9; border: 2px solid #E5DCCB; border-left: 6px solid #3D8B7D; border-radius: 12px; padding: 13px 16px; font-size: 12.2px; line-height: 1.55; margin-bottom: 14px; }
    .guide-h3 { font-size: 15px; font-weight: 800; margin-bottom: 9px; }
    .pillar-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 13px; }
    .pillar-card { background: #FFF; border: 1.5px solid #E5DCCB; border-radius: 10px; padding: 10px 12px; }
    .pillar-card-head { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; font-size: 13px; }
    .pillar-tag { font-size: 9px; font-weight: 800; color: #FFF; padding: 2px 7px; border-radius: 999px; }
    .pillar-card p { font-size: 11.4px; color: #475569; line-height: 1.42; }
    .guide-science-strip { background: #F4EFE4; border-radius: 10px; padding: 11px 14px; font-size: 11.6px; line-height: 1.5; border: 1.5px dashed #C7B99E; }
    .routine-steps { display: flex; flex-direction: column; gap: 11px; margin-top: 12px; }
    .routine-card { display: flex; gap: 14px; align-items: flex-start; background: #FFF; border: 1.5px solid #E5DCCB; border-radius: 12px; padding: 12px 14px; }
    .routine-num { width: 34px; height: 34px; border-radius: 50%; color: #FFF; font-weight: 900; font-size: 17px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .routine-card h4 { font-size: 14px; margin-bottom: 3px; }
    .routine-card p { font-size: 12px; line-height: 1.48; color: #475569; }
    .phase-roadmap { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 14px; }
    .phase-pill { background: #FFF; border: 1.5px solid #E5DCCB; border-radius: 8px; padding: 10px 12px; display: flex; flex-direction: column; gap: 3px; }
    .phase-pill strong { font-size: 12.5px; }
    .phase-pill span { font-size: 11.2px; color: #475569; line-height: 1.4; }
    .early-finisher-box { background: #FFF9EB; border: 2px solid #E9B44C; border-radius: 12px; padding: 12px 16px; font-size: 11.8px; line-height: 1.5; }
    .early-finisher-box ul { margin-top: 6px; padding-left: 18px; }
    .tracker-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
    .tracker-mascot { width: 94px; height: 94px; object-fit: contain; mix-blend-mode: multiply; }
    .agent-meta-row { display: flex; gap: 18px; font-size: 12px; font-weight: 700; margin-top: 6px; }
    .write-line { display: inline-block; border-bottom: 1.8px solid #1E293B; height: 14px; }
    .tracker-legend { display: flex; gap: 14px; font-size: 11px; font-weight: 700; margin-bottom: 10px; background: #FFF; padding: 7px 12px; border-radius: 8px; border: 1.5px solid #E5DCCB; }
    .t-leg { display: flex; align-items: center; gap: 5px; }
    .t-leg i { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
    .tracker-grid { display: grid; grid-template-columns: repeat(10, 1fr); gap: 8px; margin-bottom: 14px; }
    .tracker-node { height: 66px; border-radius: 50%; border: 2.5px solid #3D8B7D; background: #FFF; display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .milestone-node { background: #FFF8E6; border-width: 3.5px; }
    .t-num { font-size: 17px; font-weight: 900; line-height: 1; }
    .t-sub { font-size: 8.5px; font-weight: 800; color: #64748B; margin-top: 2px; }
    .coffee-tally-bar { background: #FFF; border: 2px solid #E07A5F; border-radius: 10px; padding: 10px 14px; font-size: 12px; margin-bottom: 12px; }
    .coffee-cups-row { display: flex; justify-content: space-between; margin-top: 7px; font-weight: 800; color: #9A3412; }
    .coffee-cups-row span { border: 1.5px dashed #E07A5F; padding: 4px 10px; border-radius: 8px; background: #FFF7F5; }
    .reward-pact-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
    .reward-box { background: #FFF; border: 1.5px solid #E5DCCB; border-radius: 10px; padding: 10px 12px; font-size: 11.5px; line-height: 1.7; }
    .daily-page { padding: 0.36in 0.46in 0.38in; display: flex; flex-direction: column; }
    .daily-top-bar { display: flex; justify-content: space-between; align-items: center; padding-bottom: 7px; margin-bottom: 8px; }
    .day-badge { color: #FFF; font-size: 15px; font-weight: 900; padding: 5px 14px; border-radius: 9px; }
    .daily-meta-pills { display: flex; gap: 7px; align-items: center; }
    .phase-chip, .pillar-chip, .coffee-chip { font-size: 10px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: #FFF; border: 1.5px solid #CBD5E1; }
    .coffee-chip { background: #FFF7ED; border-color: #E07A5F; color: #9A3412; }
    .mission-header { margin-bottom: 8px; }
    .mission-title { font-size: 20px; font-weight: 900; color: #1E293B; margin-bottom: 4px; }
    .mission-brief { background: #FFF; border: 1.5px solid #E2D9C8; border-radius: 9px; padding: 7px 11px; font-size: 11.8px; line-height: 1.4; display: flex; align-items: center; gap: 8px; }
    .brief-badge { background: #E9B44C; color: #1E293B; font-size: 9.5px; font-weight: 900; padding: 3px 8px; border-radius: 6px; flex-shrink: 0; }
    .main-puzzle-zone { background: #FFF; border: 2px solid #D9CFC0; border-radius: 13px; padding: 11px 14px; margin-bottom: 9px; height: 365px; display: flex; flex-direction: column; justify-content: center; overflow: hidden; }
    .sub-label { font-size: 10.5px; font-weight: 900; color: #334155; margin-bottom: 6px; }
    .mini-note { font-size: 11px; color: #475569; line-height: 1.4; }
    .inline-blank { display: inline-block; width: 90px; border-bottom: 2px solid #1E293B; height: 14px; }
    .mini-line { display: inline-block; width: 34px; border-bottom: 2px solid #1E293B; height: 13px; }
    .maze-badges { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; }
    .pill-badge { font-size: 10px; font-weight: 800; padding: 3px 10px; border-radius: 999px; }
    .maze-tip { font-size: 10.5px; color: #64748B; font-style: italic; }
    .maze-svg { width: 100%; max-height: 295px; display: block; margin: 0 auto; }
    .cipher-legend { display: flex; flex-wrap: wrap; gap: 6px; background: #FDFBF6; padding: 7px; border-radius: 8px; border: 1.5px solid #E5DCCB; }
    .cipher-key-item { display: flex; align-items: center; gap: 4px; background: #FFF; border: 1px solid #CBD5E1; border-radius: 6px; padding: 3px 6px; }
    .cipher-letter { font-weight: 900; font-size: 13px; }
    .cipher-phrase { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 8px; justify-content: center; }
    .cipher-word { display: flex; gap: 4px; }
    .cipher-cell { display: flex; flex-direction: column; align-items: center; gap: 4px; }
    .cipher-sym { width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; background: #F8FAFC; border: 1px solid #CBD5E1; border-radius: 6px; }
    .cipher-blank { width: 30px; height: 28px; border: 2px solid #1E293B; border-radius: 5px; background: #FFF; }
    .stroop-rule-banner { background: #FFF7ED; border: 1.5px solid #E07A5F; border-radius: 8px; padding: 7px 10px; font-size: 11.4px; margin-bottom: 10px; }
    .stroop-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .stroop-card { border: 1.5px solid #CBD5E1; border-radius: 8px; padding: 10px 6px; text-align: center; position: relative; background: #FDFBF6; }
    .stroop-num { position: absolute; top: 3px; left: 5px; font-size: 9px; color: #64748B; font-weight: 800; }
    .stroop-word { font-size: 18px; font-weight: 900; }
    .stroop-circle-hint { display: block; font-size: 11px; color: #CBD5E1; margin-top: 2px; }
    .stroop-footer-q { margin-top: 10px; font-size: 12px; font-weight: 800; text-align: center; }
    .size-pair-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 9px; }
    .size-pair-card { border: 1.5px solid #CBD5E1; border-radius: 9px; padding: 14px 8px; position: relative; display: flex; align-items: center; justify-content: center; background: #FDFBF6; height: 92px; }
    .size-nums { display: flex; align-items: center; gap: 10px; }
    .vs-dot { font-size: 10px; color: #64748B; font-weight: 700; }
    .opp-arrow-grid { display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px; margin-top: 14px; }
    .opp-col { display: flex; flex-direction: column; gap: 8px; align-items: center; }
    .opp-top { width: 100%; height: 64px; border: 2px solid #1E293B; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 28px; font-weight: 900; background: #EFF6FF; position: relative; }
    .opp-idx { position: absolute; top: 2px; left: 4px; font-size: 9px; color: #64748B; }
    .opp-blank { width: 100%; height: 64px; border: 2px dashed #E07A5F; border-radius: 8px; background: #FFF; }
    .mirror-layout { display: flex; align-items: center; gap: 18px; justify-content: space-between; }
    .mirror-explain { flex: 1; }
    .mirror-tip-pill { margin-top: 10px; display: inline-block; background: #ECFDF5; border: 1.5px solid #3D8B7D; font-size: 11px; font-weight: 700; padding: 6px 10px; border-radius: 8px; }
    .mirror-svg { width: 265px; height: 265px; flex-shrink: 0; }
    .logic-split { display: flex; gap: 14px; align-items: flex-start; }
    .logic-clues { flex: 1; font-size: 11.4px; line-height: 1.45; }
    .logic-clues ul { padding-left: 16px; margin-bottom: 10px; }
    .logic-write-area { display: flex; flex-direction: column; gap: 5px; background: #FDFBF6; padding: 8px; border-radius: 8px; border: 1px solid #E5DCCB; }
    .logic-table { border-collapse: collapse; font-size: 10.5px; }
    .logic-table th, .logic-table td { border: 1.8px solid #1E293B; width: 58px; height: 42px; text-align: center; }
    .logic-table th, .logic-row-head { background: #F1F5F9; font-weight: 800; padding: 3px; }
    .matrix-split { display: flex; gap: 20px; align-items: center; justify-content: space-around; }
    .matrix-grid { display: grid; grid-template-columns: repeat(3, 66px); gap: 6px; }
    .matrix-cell { width: 66px; height: 66px; border: 2px solid #1E293B; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #FDFBF6; }
    .matrix-q { background: #FEF3C7; font-size: 28px; font-weight: 900; color: #D97706; }
    .matrix-choices-col { max-width: 260px; }
    .matrix-options { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 8px; }
    .matrix-opt { border: 2px solid #CBD5E1; border-radius: 10px; padding: 8px; display: flex; align-items: center; gap: 8px; background: #FFF; }
    .opt-letter { width: 24px; height: 24px; border-radius: 50%; background: #1E293B; color: #FFF; font-weight: 900; font-size: 12px; display: flex; align-items: center; justify-content: center; }
    .coords-split { display: flex; gap: 18px; align-items: center; }
    .coord-table { border-collapse: collapse; }
    .coord-table th, .coord-table td { border: 1.6px solid #334155; width: 40px; height: 38px; text-align: center; font-size: 13px; }
    .coord-table th, .coord-row-num { background: #E2E8F0; font-weight: 900; }
    .start-pin { background: #3D8B7D; color: #FFF; font-size: 9px; font-weight: 900; padding: 3px 5px; border-radius: 4px; }
    .coords-clues { flex: 1; }
    .coord-steps { padding-left: 18px; font-size: 11.8px; line-height: 1.55; margin-bottom: 10px; }
    .coord-answer-box { background: #FFF7ED; border: 1.5px solid #E07A5F; border-radius: 8px; padding: 8px 10px; font-size: 12px; font-weight: 700; }
    .memory-strip { display: flex; gap: 8px; justify-content: space-between; }
    .mem-card { flex: 1; border: 1.5px solid #4A90E2; border-radius: 8px; padding: 6px 4px; text-align: center; background: #EFF6FF; display: flex; flex-direction: column; align-items: center; gap: 3px; position: relative; }
    .mem-num { position: absolute; top: 2px; left: 4px; font-size: 8.5px; font-weight: 800; color: #4A90E2; }
    .mem-word { font-size: 10.5px; font-weight: 900; }
    .fold-line { text-align: center; font-size: 10px; font-weight: 900; color: #E07A5F; border-top: 2px dashed #E07A5F; border-bottom: 2px dashed #E07A5F; padding: 4px 0; margin: 10px 0; }
    .recall-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .recall-chip { border: 1.8px solid #334155; border-radius: 8px; padding: 8px 6px; display: flex; align-items: center; gap: 6px; font-size: 10.8px; font-weight: 800; background: #FDFBF6; }
    .balance-rows { display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px; }
    .bal-eq { display: flex; align-items: center; justify-content: center; gap: 16px; background: #FDFBF6; border: 1.5px solid #E5DCCB; border-radius: 9px; padding: 7px 14px; }
    .bal-side { display: flex; align-items: center; gap: 10px; font-size: 18px; font-weight: 900; }
    .bal-eq-sign { font-size: 20px; font-weight: 900; color: #64748B; }
    .bal-num { font-size: 22px; font-weight: 900; background: #FEF3C7; border: 2px solid #E9B44C; border-radius: 8px; padding: 2px 14px; }
    .bal-solve-strip { display: flex; align-items: center; justify-content: space-between; background: #EFF6FF; border: 1.5px solid #4A90E2; border-radius: 9px; padding: 8px 12px; font-weight: 800; font-size: 13px; }
    .bal-guess, .bal-final { display: flex; align-items: center; gap: 5px; }
    .spy-panels { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 8px; }
    .spy-panel { position: relative; border: 1.5px solid #CBD5E1; border-radius: 9px; overflow: hidden; background: #FFF; }
    .spy-tag { position: absolute; top: 5px; left: 6px; background: #3D8B7D; color: #FFF; font-size: 9px; font-weight: 900; padding: 2px 7px; border-radius: 5px; }
    .spy-svg { width: 100%; height: 185px; display: block; }
    .spy-counts { display: flex; justify-content: space-around; font-size: 12px; font-weight: 800; background: #FDFBF6; padding: 7px; border-radius: 8px; border: 1.5px solid #E5DCCB; }
    .sketchpad-zone { background: #FFF; border: 2px dashed #B8AD99; border-radius: 13px; padding: 9px 13px; margin-bottom: 9px; height: 228px; display: flex; flex-direction: column; }
    .sketchpad-head { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
    .sketch-tag { background: #8E5572; color: #FFF; font-size: 9.5px; font-weight: 900; padding: 3px 9px; border-radius: 6px; flex-shrink: 0; }
    .sketch-prompt { font-size: 11.8px; font-weight: 700; }
    .sketch-canvas { flex: 1; border-radius: 8px; background-image: radial-gradient(#CBD5E1 1.1px, transparent 1.1px); background-size: 16px 16px; background-color: #FFFDFB; }
    .bottom-quest-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 10px; height: 125px; }
    .bonus-code-card, .checklist-card { background: #FFF; border: 1.8px solid #D9CFC0; border-radius: 11px; padding: 8px 11px; display: flex; flex-direction: column; justify-content: space-between; }
    .mini-code-str { font-size: 13px; font-weight: 900; color: #3D8B7D; }
    .mini-code-boxes { display: flex; gap: 6px; }
    .mini-code-box { width: 32px; height: 28px; border: 2px solid #1E293B; border-radius: 6px; background: #FDFBF6; }
    .chk-list { display: flex; flex-direction: column; gap: 4px; font-size: 10.6px; font-weight: 600; }
    .chk-list label { display: flex; align-items: center; gap: 6px; }
    .chk-box { width: 13px; height: 13px; border: 1.8px solid #1E293B; border-radius: 3px; display: inline-block; flex-shrink: 0; }
    .meter-row { display: flex; justify-content: space-between; font-size: 9.6px; font-weight: 800; color: #9A3412; border-top: 1px dashed #E5DCCB; padding-top: 5px; }
    .page-foot { position: absolute; bottom: 0.16in; left: 0.48in; right: 0.48in; text-align: center; font-size: 9.5px; color: #94A3B8; font-weight: 700; }
    .ans-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .ans-item { background: #FFF; border: 1.2px solid #E2D9C8; border-radius: 8px; padding: 6px 8px; font-size: 9.3px; line-height: 1.3; }
    .ans-head { color: #E07A5F; margin-bottom: 2px; }
    .ans-main { color: #1E293B; margin-bottom: 2px; }
    .ans-bonus { color: #3D8B7D; }
    .cert-page { padding: 0.48in; background: #FDFBF6; }
    .cert-outer-border { width: 100%; height: 100%; border: 8px double #E9B44C; border-radius: 22px; padding: 16px; background: #FFF; }
    .cert-inner-border { width: 100%; height: 100%; border: 2.5px solid #3D8B7D; border-radius: 14px; padding: 34px 44px; display: flex; flex-direction: column; align-items: center; text-align: center; justify-content: space-between; }
    .cert-top-tag { background: #1E293B; color: #FDF8EE; font-size: 11px; font-weight: 800; padding: 6px 20px; border-radius: 999px; }
    .cert-title { font-size: 38px; font-weight: 900; color: #1E293B; margin-top: 8px; }
    .cert-lead { font-size: 15px; color: #64748B; }
    .cert-name-line { width: 82%; border-bottom: 3px solid #E07A5F; height: 42px; }
    .cert-body { font-size: 14px; line-height: 1.65; max-width: 560px; color: #334155; }
    .cert-seal-wrap { position: relative; width: 340px; height: 255px; display: flex; align-items: center; justify-content: center; }
    .cert-seal-img { width: 100%; height: 100%; object-fit: contain; mix-blend-mode: multiply; filter: contrast(1.06) brightness(1.03); }
    .cert-seal-center { position: absolute; top: 30%; font-size: 19px; font-weight: 900; color: #3D8B7D; line-height: 1.2; }
    .cert-sigs { width: 100%; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
    .sig-col { display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 10.5px; font-weight: 700; color: #475569; }
    .sig-line { width: 100%; border-bottom: 2px solid #1E293B; height: 24px; }
  </style>`;
}

const days = getAllHiBook1Days();
const results = days.map(renderPuzzle);
const html = `<!doctype html><html lang="hi"><head><meta charset="utf-8"/><title>दिमाग़ी पावर गेम (हिंदी)</title>${buildStyles()}</head><body>${buildCover()}${buildGuidePages()}${buildTracker()}${days.map((d, i) => buildDailySheet(d, results[i])).join('\n')}${buildAnswerKey(days, results)}${buildCertificate()}</body></html>`;
fs.writeFileSync(path.join(OUT_DIR, 'workbook-hi-book1.html'), html, 'utf8');
console.log('Generated workbook-hi-book1.html (67 pages)');
