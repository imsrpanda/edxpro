import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { getAllHiBook3Days, HI_B3_PILLARS } from './hi-book3-data.mjs';
import {
  hiRenderJars, hiRenderWants, hiRenderBizMath, hiRenderHabits, hiRenderManners,
  hiRenderGrocery, hiRenderAdDetect, hiRenderSafety, hiRenderTime, hiRenderDecision,
} from './hi-engines.mjs';

const OUT_DIR = path.resolve('edxtemp');
const ASSETS_DIR = path.join(OUT_DIR, 'assets');
const imgUri = (f) => pathToFileURL(path.join(ASSETS_DIR, f)).href;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function renderCeo(d) {
  const c = d.config;
  switch (d.engineType) {
    case 'spendSaveShare': return hiRenderJars(c);
    case 'wantsVsNeeds': return hiRenderWants(c);
    case 'lemonadeMath': return hiRenderBizMath(c);
    case 'habitStack': return hiRenderHabits(c);
    case 'mannersCase': return hiRenderManners(c);
    case 'groceryBudget': return hiRenderGrocery(c);
    case 'adDetective': return hiRenderAdDetect(c);
    case 'emergencyMap': return hiRenderSafety(c);
    case 'timeBudget': return hiRenderTime(c);
    case 'decisionMatrix': return hiRenderDecision(c);
    default: throw new Error(`Unknown engineType: ${d.engineType}`);
  }
}

function buildCover() {
  return `
  <section class="page cover-page">
    <img src="${imgUri('cover-ceo-watercolor.png')}" class="cover-bg-img" alt="Book 3 Cover" />
    <div class="cover-overlay">
      <div class="cover-top-pill">पुस्तक 3 • पैसा, अच्छी आदतें, संस्कार व आत्मनिर्भरता • उम्र 5–9 वर्ष</div>
      <div class="cover-title-block">
        <div class="cover-kicker">आत्मनिर्भर व समझदार बनने के 60 दिन</div>
        <h1 class="cover-main-title">नन्हा CEO<br/>बूटकैम्प</h1>
        <div class="cover-funny-banner">(ताकि 32 की उम्र में भी घर पर न बैठे रहें!)</div>
      </div>
      <p class="cover-subtitle">
        स्क्रीन-मुक्त 3-गुल्लक बजट, नींबू-पानी मुनाफ़ा गणित, नकली विज्ञापन जाँच, बिना डाँट वाली सुबह की आदतें और शानदार शिष्टाचार—जो स्कूल नहीं सिखाता!
      </p>
      <div class="cover-bottom-bar">
        <span>★ अभिभावक गाइड</span><span>•</span><span>★ 60-दिन CEO खाता</span><span>•</span><span>★ 60 असली जीवन मिशन</span><span>•</span><span>★ उत्तर व डिप्लोमा</span>
      </div>
    </div>
  </section>`;
}

function buildGuidePages() {
  const mascot = imgUri('mascot-ceo-piggy.jpg');
  const cards = Object.entries(HI_B3_PILLARS).map(([n, inf]) => `
    <div class="pillar-card" style="border-top: 4px solid ${inf.color};">
      <div class="pillar-card-head"><span class="pillar-tag" style="background:${inf.color};">${inf.tag}</span><strong>${esc(n)}</strong></div>
      <p>${esc(inf.tip)}</p>
    </div>`).join('');

  const p2 = `
  <section class="page guide-page">
    <div class="guide-header">
      <div>
        <div class="eyebrow">अभिभावक जीवन-कौशल गाइड • पृष्ठ 1 / 2</div>
        <h2 class="guide-h2">पैसा, संस्कार और समझदारी सिखाने के लिए<br/>कॉलेज तक इंतज़ार क्यों करें?</h2>
      </div>
      <img src="${mascot}" class="guide-mascot" alt="Piggy CEO" />
    </div>
    <div class="guide-intro-box">
      <p><strong>कैम्ब्रिज यूनिवर्सिटी का चौंकाने वाला सच:</strong> व्यवहार विज्ञानियों के एक प्रसिद्ध अध्ययन में पाया गया कि बच्चों में पैसे की मुख्य आदतें—धैर्य रखना, बचत बनाम खर्च, और कीमत समझना—<strong>7 साल की उम्र तक</strong> बन चुकी होती हैं!</p>
      <p style="margin-top:6px;">स्कूल रट्टा मारना तो सिखाता है, लेकिन अपना बैग पैक करना, पॉकेट मनी को <strong>बचत / खर्च / मदद</strong> में बाँटना, नकली विज्ञापन पहचानना या दुकानदार से विनम्र बात करना नहीं सिखाता। यह किताब इन सबको 10-मिनट के मज़ेदार खेल में बदल देती है।</p>
    </div>
    <h3 class="guide-h3">पुस्तक 3 की 6 नन्हा CEO सुपरपावर</h3>
    <div class="pillar-grid">${cards}</div>
    <div class="guide-science-strip">
      <strong>छोटी आज़ादी का नियम:</strong> बच्चे को छोटे सिक्कों/नोटों (₹20–₹100) का खुद फैसला लेने दें। अगर वे एक कमजोर प्लास्टिक खिलौने पर पैसे खर्च कर पछताते हैं, तो तुरंत पैसे देकर बचाएँ नहीं—यही छोटा सबक 50 भाषणों से बेहतर सिखाता है!
    </div>
    <div class="page-foot">नन्हा CEO बूटकैम्प (हिंदी) • अभिभावक गाइड • पृष्ठ 2</div>
  </section>`;

  const p3 = `
  <section class="page guide-page">
    <div class="eyebrow">अभिभावक जीवन-कौशल गाइड • पृष्ठ 2 / 2</div>
    <h2 class="guide-h2">समझदार और आत्मनिर्भर बच्चा<br/>(रोज़ सिर्फ़ 10 मिनट में!)</h2>
    <div class="routine-steps">
      <div class="routine-card"><div class="routine-num" style="background:#2D7A6E;">1</div><div><h4>3 पारदर्शी डिब्बे रखें: बचत • खर्च • मदद</h4><p>घर के तीन साफ डिब्बों पर पर्ची चिपकाएँ। जब भी मदद के पैसे या शगुन मिलें, बच्चे को खुद गिनकर तीनों में बाँटने दें। बढ़ती बचत देखकर धैर्य अपने आप आता है।</p></div></div>
      <div class="routine-card"><div class="routine-num" style="background:#D99B26;">2</div><div><h4>हफ़्ते में एक बार खुद दुकान पर पेमेंट करने दें</h4><p>किराना दुकान या कैफ़े पर बच्चे को ₹50 का नोट दें ताकि वह खुद दुकानदार को दे, आँखों में देखकर <em>“धन्यवाद!”</em> कहे और बचे हुए रुपये गिने।</p></div></div>
      <div class="routine-card"><div class="routine-num" style="background:#E07A5F;">3</div><div><h4>“48-घंटे प्रतीक्षा नियम” अपनाएँ</h4><p>जब बच्चा किसी चमकदार खिलौने की ज़िद करे, फ़ोन से उसकी फ़ोटो खींचकर कहें: <em>“बढ़िया! इसे आपकी 48-घंटे की CEO लिस्ट में डालते हैं।”</em> ज़्यादातर वे दो दिन में खुद भूल जाते हैं!</p></div></div>
    </div>
    <h3 class="guide-h3" style="margin-top:14px;">60 दिनों का नन्हा CEO रोडमैप</h3>
    <div class="phase-roadmap">
      <div class="phase-pill" style="border-left:5px solid #2D7A6E;"><strong>दिन 1–15: पैसे के मूल नियम</strong><span>बचत/खर्च/मदद, ज़रूरत बनाम चाहत व मुनाफ़ा गणित।</span></div>
      <div class="phase-pill" style="border-left:5px solid #3B82F6;"><strong>दिन 16–30: आदतें व संस्कार</strong><span>बिना डाँट सुबह की तैयारी, शिष्टाचार व सुरक्षा अभ्यास।</span></div>
      <div class="phase-pill" style="border-left:5px solid #D99B26;"><strong>दिन 31–45: चतुर ग्राहक</strong><span>₹150 बजट शॉपिंग, नकली ऐड जाँच व समय-सारणी।</span></div>
      <div class="phase-pill" style="border-left:5px solid #E07A5F;"><strong>दिन 46–60: नन्हा CEO मास्टर</strong><span>ईमानदारी, भविष्य की सोच व दीक्षांत समारोह!</span></div>
    </div>
    <div class="early-finisher-box">
      <strong>💼 सप्ताहांत बोनस चैलेंज:</strong> दिन 30 या 60 पर बच्चे को सचमुच ₹100 के अंदर नाश्ते की खरीदारी या छोटा क्राफ्ट स्टॉल लगाने का मौका दें!
    </div>
    <div class="page-foot">नन्हा CEO बूटकैम्प (हिंदी) • अभिभावक गाइड • पृष्ठ 3</div>
  </section>`;
  return p2 + p3;
}

function buildTracker() {
  const nodes = [];
  for (let d = 1; d <= 60; d++) {
    const col = d <= 15 ? '#2D7A6E' : d <= 30 ? '#3B82F6' : d <= 45 ? '#D99B26' : '#E07A5F';
    const m = d === 15 || d === 30 || d === 45 || d === 60;
    nodes.push(`<div class="tracker-node ${m ? 'milestone-node' : ''}" style="border-color:${col};"><span class="t-num" style="color:${col};">${d}</span><span class="t-sub">${d === 60 ? '🏆 CEO' : m ? '★ बोनस' : '🪙'}</span></div>`);
  }
  return `
  <section class="page tracker-page">
    <div class="tracker-top">
      <div>
        <div class="eyebrow">60-दिन CEO खाता • हर दिन एक सोने के सिक्के में रंग भरें!</div>
        <h2 class="guide-h2" style="margin-bottom:4px;">नन्हा CEO बचत और आदतों का सफ़र</h2>
        <div class="agent-meta-row">
          <span>भावी CEO का नाम: <span class="write-line" style="width:160px;"></span></span>
          <span>तारीख: <span class="write-line" style="width:110px;"></span></span>
        </div>
      </div>
      <img src="${imgUri('mascot-ceo-piggy.jpg')}" class="tracker-mascot" alt="Piggy" />
    </div>
    <div class="tracker-legend">
      <span class="t-leg"><i style="background:#2D7A6E;"></i> दिन 1–15: पैसे</span>
      <span class="t-leg"><i style="background:#3B82F6;"></i> दिन 16–30: आदतें</span>
      <span class="t-leg"><i style="background:#D99B26;"></i> दिन 31–45: चतुर ग्राहक</span>
      <span class="t-leg"><i style="background:#E07A5F;"></i> दिन 46–60: CEO मास्टर</span>
    </div>
    <div class="tracker-grid">${nodes.join('')}</div>
    <div class="coffee-tally-bar">
      <strong>बिना टोका-टाकी स्कोर (हर 10 आत्मनिर्भर दिनों पर ✓ लगाएँ!):</strong>
      <div class="coffee-cups-row"><span>10 दिन 🪙</span><span>20 दिन 🪙</span><span>30 दिन 🪙</span><span>40 दिन 🪙</span><span>50 दिन 🪙</span><span>60 दिन 🏆💼</span></div>
    </div>
    <div class="reward-pact-grid">
      <div class="reward-box"><div class="sub-label">दिन 30 का मेरा बचत लक्ष्य:</div><p>मैं बचत कर रहा/रही हूँ: <span class="write-line" style="width:95%;"></span></p></div>
      <div class="reward-box"><div class="sub-label">दिन 60 CEO दीक्षांत जश्न:</div><p>दिन 60 पूरा होने पर हम करेंगे: <span class="write-line" style="width:95%;"></span></p></div>
    </div>
    <div class="page-foot">नन्हा CEO बूटकैम्प (हिंदी) • प्रोग्रेस मैप • पृष्ठ 4</div>
  </section>`;
}

function buildDailySheet(d, res) {
  const pil = HI_B3_PILLARS[d.pillar];
  const dayStr = String(d.day).padStart(2, '0');
  const blanks = Array.from({ length: d.ceoCode.wordLength }, () => `<span class="mini-code-box"></span>`).join('');
  return `
  <section class="page daily-page">
    <div class="daily-top-bar" style="border-bottom: 2.5px solid ${pil.color};">
      <div class="day-badge" style="background:${pil.color};">दिन ${dayStr}</div>
      <div class="daily-meta-pills">
        <span class="phase-chip">${esc(d.phase)}</span>
        <span class="pillar-chip" style="color:${pil.color};border-color:${pil.color};">💼 ${esc(d.pillar)}</span>
        <span class="coffee-chip">⏱ ${esc(d.lifeWindow)}</span>
      </div>
    </div>
    <div class="mission-header">
      <h2 class="mission-title">${esc(d.title)}</h2>
      <div class="mission-brief"><span class="brief-badge">CEO मिशन:</span><span>${esc(d.instruction)}</span></div>
    </div>
    <div class="main-puzzle-zone">${res.html}</div>
    <div class="sketchpad-zone">
      <div class="sketchpad-head"><span class="sketch-tag">CEO डिज़ाइन स्टूडियो</span><span class="sketch-prompt">${esc(d.drawPrompt)}</span></div>
      <div class="sketch-canvas"></div>
    </div>
    <div class="bottom-quest-grid">
      <div class="bonus-code-card">
        <div class="sub-label">तिजोरी पासकोड (${esc(d.ceoCode.keyLegend)})</div>
        <div class="mini-code-str">कोड: ${esc(d.ceoCode.codeStr)}</div>
        <div class="mini-code-boxes">${blanks}</div>
      </div>
      <div class="checklist-card">
        <div class="sub-label">CEO चेकलिस्ट व आत्मनिर्भर मीटर</div>
        <div class="chk-list">
          <label><span class="chk-box"></span> आज का असली जीवन मिशन हल किया</label>
          <label><span class="chk-box"></span> CEO डिज़ाइन स्टूडियो में चित्र बनाया</label>
          <label><span class="chk-box"></span> पासकोड खोला और 1 अच्छी आदत निभाई</label>
        </div>
        <div class="meter-row"><span>CEO रैंक: ☆ ☆ ☆</span><span>बड़ों की डाँट: ☐ शून्य! ☐ कम</span></div>
      </div>
    </div>
    <div class="page-foot">नन्हा CEO बूटकैम्प (हिंदी) • दिन ${d.day} / 60 • पृष्ठ ${d.day + 4}</div>
  </section>`;
}

function buildAnswerKey(days, results) {
  const half = (slice, title, pNum) => `
    <section class="page answer-page">
      <div class="eyebrow">अभिभावक उत्तर कुंजी व तिजोरी पासकोड</div>
      <h2 class="guide-h2" style="margin-bottom:8px;">नन्हा CEO उत्तर: ${title}</h2>
      <p class="mini-note" style="margin-bottom:10px;">मुनाफ़ा गणित, बजट और गुप्त शब्दों की तुरंत जाँच!</p>
      <div class="ans-grid">${slice.map((d) => `<div class="ans-item"><div class="ans-head"><strong>दिन ${d.day}</strong></div><div class="ans-main">${esc(results[d.day - 1].answer)}</div><div class="ans-bonus">तिजोरी कोड: <strong>${esc(d.ceoCode.answer)}</strong></div></div>`).join('')}</div>
      <div class="page-foot">नन्हा CEO बूटकैम्प (हिंदी) • उत्तर कुंजी • पृष्ठ ${pNum}</div>
    </section>`;
  return half(days.slice(0, 30), 'दिन 1–30', 65) + half(days.slice(30, 60), 'दिन 31–60', 66);
}

function buildCertificate() {
  return `
  <section class="page cert-page">
    <div class="cert-outer-border">
      <div class="cert-inner-border">
        <div class="cert-top-tag">आधिकारिक डिप्लोमा • 60 मिशन पूर्ण</div>
        <h1 class="cert-title">प्रमाणित नन्हा CEO</h1>
        <p class="cert-lead">यह डिप्लोमा गर्व के साथ प्रदान किया जाता है</p>
        <div class="cert-name-line"></div>
        <p class="cert-body">
          जिन्होंने पूरे 60 दिनों तक <strong>पैसों की समझ</strong>, <strong>समझदार खरीदारी</strong>, <strong>आत्मनिर्भर आदतें</strong>, <strong>विनम्र संस्कार</strong> और <strong>समझदार फैसले</strong> सीखकर साबित किया कि वे अपना भविष्य खुद संभाल सकते हैं!
        </p>
        <div class="cert-seal-wrap">
          <img src="${imgUri('certificate-ceo-seal.jpg')}" class="cert-seal-img" alt="Seal" />
          <div class="cert-seal-center">60/60<br/>CEO<br/>★ ★ ★</div>
        </div>
        <div class="cert-sigs">
          <div class="sig-col"><div class="sig-line"></div><span>प्रमाणित नन्हा CEO (बच्चा)</span></div>
          <div class="sig-col"><div class="sig-line"></div><span>बोर्ड अध्यक्ष (माता/पिता)</span></div>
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
    .page { width: 8.5in; height: 11in; position: relative; overflow: hidden; page-break-after: always; background: #FDFBF5; }
    .page:last-child { page-break-after: auto; }
    .cover-page { padding: 0; }
    .cover-bg-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .cover-overlay { position: relative; z-index: 2; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; padding: 0.44in 0.56in 0.32in; text-align: center; }
    .cover-top-pill { background: #1E293B; color: #FDFBF5; font-size: 10.5px; font-weight: 700; padding: 7px 18px; border-radius: 999px; }
    .cover-title-block { margin-top: 16px; }
    .cover-kicker { font-size: 21px; font-weight: 800; color: #2D7A6E; margin-bottom: 4px; }
    .cover-main-title { font-size: 54px; font-weight: 900; line-height: 1.05; color: #1E293B; text-shadow: 0 3px 0 rgba(255,255,255,0.88); margin-bottom: 12px; }
    .cover-funny-banner { display: inline-block; background: #D99B26; color: #1E293B; font-size: 20px; font-weight: 900; padding: 8px 22px; border-radius: 14px; border: 2.5px solid #1E293B; box-shadow: 4px 4px 0 #1E293B; transform: rotate(-1deg); }
    .cover-subtitle { margin-top: 14px; max-width: 550px; font-size: 12.8px; line-height: 1.48; color: #334155; font-weight: 600; background: rgba(253,251,245,0.82); padding: 8px 16px; border-radius: 10px; }
    .cover-bottom-bar { margin-top: auto; background: #1E293B; color: #FDFBF5; font-size: 11px; font-weight: 700; padding: 9px 18px; border-radius: 12px; display: flex; gap: 10px; }
    .guide-page, .tracker-page, .answer-page { padding: 0.46in 0.54in 0.44in; }
    .eyebrow { font-size: 10px; font-weight: 800; color: #2D7A6E; margin-bottom: 4px; }
    .guide-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
    .guide-h2 { font-size: 24px; font-weight: 900; line-height: 1.25; color: #1E293B; }
    .guide-mascot { width: 144px; height: 144px; object-fit: contain; mix-blend-mode: multiply; filter: contrast(1.05) brightness(1.02); }
    .guide-intro-box { background: #FFFDF9; border: 2px solid #E5DCCB; border-left: 6px solid #2D7A6E; border-radius: 12px; padding: 13px 16px; font-size: 12.2px; line-height: 1.55; margin-bottom: 14px; }
    .guide-h3 { font-size: 15px; font-weight: 800; margin-bottom: 9px; }
    .pillar-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 13px; }
    .pillar-card { background: #FFF; border: 1.5px solid #E5DCCB; border-radius: 10px; padding: 10px 12px; }
    .pillar-card-head { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; font-size: 13px; }
    .pillar-tag { font-size: 9px; font-weight: 800; color: #FFF; padding: 2px 7px; border-radius: 999px; }
    .pillar-card p { font-size: 11.4px; color: #475569; line-height: 1.42; }
    .guide-science-strip { background: #EEF8F5; border-radius: 10px; padding: 11px 14px; font-size: 11.6px; line-height: 1.5; border: 1.5px dashed #2D7A6E; }
    .routine-steps { display: flex; flex-direction: column; gap: 11px; margin-top: 12px; }
    .routine-card { display: flex; gap: 14px; align-items: flex-start; background: #FFF; border: 1.5px solid #E5DCCB; border-radius: 12px; padding: 12px 14px; }
    .routine-num { width: 34px; height: 34px; border-radius: 50%; color: #FFF; font-weight: 900; font-size: 17px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .routine-card h4 { font-size: 14px; margin-bottom: 3px; }
    .routine-card p { font-size: 12px; line-height: 1.48; color: #475569; }
    .phase-roadmap { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 14px; }
    .phase-pill { background: #FFF; border: 1.5px solid #E5DCCB; border-radius: 8px; padding: 10px 12px; display: flex; flex-direction: column; gap: 3px; }
    .phase-pill strong { font-size: 12.5px; }
    .phase-pill span { font-size: 11.2px; color: #475569; line-height: 1.4; }
    .early-finisher-box { background: #FFF9EB; border: 2px solid #D99B26; border-radius: 12px; padding: 12px 16px; font-size: 12px; line-height: 1.5; }
    .tracker-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
    .tracker-mascot { width: 94px; height: 94px; object-fit: contain; mix-blend-mode: multiply; }
    .agent-meta-row { display: flex; gap: 18px; font-size: 12px; font-weight: 700; margin-top: 6px; }
    .write-line { display: inline-block; border-bottom: 1.8px solid #1E293B; height: 14px; }
    .tracker-legend { display: flex; gap: 14px; font-size: 11px; font-weight: 700; margin-bottom: 10px; background: #FFF; padding: 7px 12px; border-radius: 8px; border: 1.5px solid #E5DCCB; }
    .t-leg { display: flex; align-items: center; gap: 5px; }
    .t-leg i { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
    .tracker-grid { display: grid; grid-template-columns: repeat(10, 1fr); gap: 8px; margin-bottom: 14px; }
    .tracker-node { height: 66px; border-radius: 50%; border: 2.5px solid #2D7A6E; background: #FFF; display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .milestone-node { background: #FFF8E6; border-width: 3.5px; }
    .t-num { font-size: 17px; font-weight: 900; line-height: 1; }
    .t-sub { font-size: 8.5px; font-weight: 800; color: #64748B; margin-top: 2px; }
    .coffee-tally-bar { background: #FFF; border: 2px solid #2D7A6E; border-radius: 10px; padding: 10px 14px; font-size: 12px; margin-bottom: 12px; }
    .coffee-cups-row { display: flex; justify-content: space-between; margin-top: 7px; font-weight: 800; color: #1E5A50; }
    .coffee-cups-row span { border: 1.5px dashed #2D7A6E; padding: 4px 10px; border-radius: 8px; background: #F0FDF9; }
    .reward-pact-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
    .reward-box { background: #FFF; border: 1.5px solid #E5DCCB; border-radius: 10px; padding: 10px 12px; font-size: 11.5px; line-height: 1.7; }
    .daily-page { padding: 0.36in 0.46in 0.38in; display: flex; flex-direction: column; }
    .daily-top-bar { display: flex; justify-content: space-between; align-items: center; padding-bottom: 7px; margin-bottom: 8px; }
    .day-badge { color: #FFF; font-size: 15px; font-weight: 900; padding: 5px 14px; border-radius: 9px; }
    .daily-meta-pills { display: flex; gap: 7px; align-items: center; }
    .phase-chip, .pillar-chip, .coffee-chip { font-size: 10px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: #FFF; border: 1.5px solid #CBD5E1; }
    .coffee-chip { background: #FEF3C7; border-color: #D99B26; color: #92400E; }
    .mission-header { margin-bottom: 8px; }
    .mission-title { font-size: 20px; font-weight: 900; color: #1E293B; margin-bottom: 4px; }
    .mission-brief { background: #FFF; border: 1.5px solid #E2D9C8; border-radius: 9px; padding: 7px 11px; font-size: 11.8px; line-height: 1.4; display: flex; align-items: center; gap: 8px; }
    .brief-badge { background: #2D7A6E; color: #FFF; font-size: 9.5px; font-weight: 900; padding: 3px 8px; border-radius: 6px; flex-shrink: 0; }
    .main-puzzle-zone { background: #FFF; border: 2px solid #D9CFC0; border-radius: 13px; padding: 11px 14px; margin-bottom: 9px; height: 365px; display: flex; flex-direction: column; justify-content: center; overflow: hidden; }
    .sub-label { font-size: 10.5px; font-weight: 900; color: #334155; margin-bottom: 6px; }
    .mini-note { font-size: 11px; color: #475569; line-height: 1.4; }
    .mini-line { display: inline-block; width: 38px; border-bottom: 2px solid #1E293B; height: 13px; }
    .long-blank { display: inline-block; width: 220px; border-bottom: 2px solid #1E293B; height: 14px; }
    .ceo-banner { background: #F0FDF9; border: 1.5px solid #2D7A6E; border-radius: 8px; padding: 7px 10px; font-size: 11.6px; margin-bottom: 8px; }
    .ceo-tip-strip { background: #FFFBEB; border: 1.5px solid #D99B26; border-radius: 8px; padding: 6px 10px; font-size: 10.8px; margin-top: 8px; }
    .coin-pile { display: flex; flex-wrap: wrap; gap: 5px; justify-content: center; margin: 4px 0 6px; }
    .coin-dot { width: 28px; height: 28px; border-radius: 50%; background: #FDE047; border: 2px solid #B45309; display: inline-flex; align-items: center; justify-content: center; font-size: 9.5px; font-weight: 900; color: #78350F; }
    .three-jars-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
    .jar-panel { border: 2.2px solid #2D7A6E; border-radius: 14px; padding: 10px; text-align: center; display: flex; flex-direction: column; gap: 5px; }
    .jar-title { font-weight: 900; font-size: 13px; }
    .jar-sub { font-size: 10.2px; color: #475569; min-height: 26px; }
    .jar-write { font-size: 15px; font-weight: 900; margin-top: 4px; }
    .jar-check-row { text-align: center; font-size: 11.5px; font-weight: 700; margin-top: 9px; background: #FDFBF5; padding: 6px; border-radius: 7px; border: 1px solid #E2D9C8; }
    .wants-list { display: flex; flex-direction: column; gap: 8px; }
    .want-row { display: flex; justify-content: space-between; align-items: center; border: 1.5px solid #CBD5E1; border-radius: 8px; padding: 9px 12px; background: #FDFBF5; }
    .want-item { font-size: 11.6px; font-weight: 700; }
    .want-choices { display: flex; gap: 7px; }
    .pill-choice { border: 2px solid #1E293B; border-radius: 999px; padding: 3px 12px; font-size: 10.5px; font-weight: 900; background: #FFF; }
    .biz-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 10px; }
    .biz-stat { border: 1.8px solid #CBD5E1; border-radius: 9px; padding: 8px; text-align: center; background: #FDFBF5; display: flex; flex-direction: column; gap: 2px; }
    .biz-stat span { font-size: 10px; font-weight: 800; color: #64748B; }
    .biz-stat strong { font-size: 20px; color: #1E293B; }
    .biz-calc-rows { display: flex; flex-direction: column; gap: 8px; background: #FFF; border: 1.5px solid #E2D9C8; border-radius: 9px; padding: 10px 14px; font-size: 12.2px; font-weight: 700; }
    .habit-list { display: flex; flex-direction: column; gap: 9px; margin: 8px 0 10px; }
    .habit-row { display: flex; align-items: center; gap: 11px; border: 1.6px solid #CBD5E1; border-radius: 9px; padding: 9px 12px; background: #FDFBF5; }
    .habit-num-box { width: 30px; height: 30px; border: 2px solid #3B82F6; border-radius: 7px; background: #FFF; flex-shrink: 0; }
    .habit-txt { font-size: 11.8px; font-weight: 700; }
    .habit-proof { background: #EFF6FF; border: 1.5px solid #3B82F6; border-radius: 8px; padding: 8px 12px; font-size: 11.5px; font-weight: 700; text-align: center; }
    .manners-opts { display: flex; flex-direction: column; gap: 8px; margin-top: 6px; }
    .manner-card { border: 1.6px solid #CBD5E1; border-radius: 9px; padding: 9px 12px; display: flex; align-items: center; gap: 10px; font-size: 11.4px; font-weight: 700; background: #FDFBF5; }
    .opt-circle { width: 22px; height: 22px; border-radius: 50%; background: #1E293B; color: #FFF; font-size: 11px; font-weight: 900; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .shelf-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 10px; }
    .shelf-item { border: 1.8px solid #CBD5E1; border-radius: 9px; padding: 9px 10px; background: #FDFBF5; }
    .shelf-top { display: flex; justify-content: space-between; align-items: center; font-size: 11.8px; margin-bottom: 4px; }
    .price-tag { background: #2D7A6E; color: #FFF; font-weight: 900; font-size: 11px; padding: 2px 7px; border-radius: 6px; }
    .shelf-cat { font-size: 10px; font-weight: 700; color: #64748B; }
    .grocery-receipt { display: flex; justify-content: space-between; align-items: center; background: #FFFBEB; border: 1.5px dashed #D99B26; border-radius: 8px; padding: 9px 11px; font-size: 10.8px; font-weight: 800; }
    .fake-ad-poster { border: 3px dashed #E07A5F; border-radius: 12px; padding: 14px; text-align: center; background: #FFFDF7; margin: 6px 0 10px; }
    .ad-flash { background: #E07A5F; color: #FFF; font-weight: 900; font-size: 11px; padding: 4px 10px; border-radius: 6px; display: inline-block; margin-bottom: 6px; }
    .ad-prod { font-size: 22px; font-weight: 900; color: #1E293B; margin-bottom: 5px; }
    .ad-claim { font-size: 12.5px; font-weight: 800; color: #3B82F6; margin-bottom: 8px; }
    .ad-fine { font-size: 9px; color: #64748B; font-style: italic; }
    .tricks-check { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; font-size: 10.8px; background: #F8FAFC; padding: 8px 10px; border-radius: 8px; border: 1px solid #CBD5E1; }
    .trick-pill { background: #FFF; border: 1.5px solid #1E293B; border-radius: 6px; padding: 3px 8px; font-weight: 800; }
    .safety-cols { display: flex; gap: 14px; align-items: flex-start; margin-top: 6px; }
    .safety-practice { flex: 1; background: #FDFBF5; border: 1.5px solid #CBD5E1; border-radius: 9px; padding: 10px; }
    .phone-boxes { display: flex; gap: 4px; align-items: center; margin-top: 6px; }
    .num-sq { width: 22px; height: 28px; border: 2px solid #1E293B; border-radius: 5px; background: #FFF; display: inline-block; }
    .dash { font-weight: 900; }
    .safety-rules { flex: 1.1; display: flex; flex-direction: column; gap: 7px; }
    .safe-row { display: flex; gap: 7px; align-items: flex-start; font-size: 10.8px; font-weight: 700; background: #F0FDF9; border: 1px solid #2D7A6E; border-radius: 7px; padding: 7px 9px; }
    .chk-mini { width: 14px; height: 14px; border: 1.8px solid #1E293B; border-radius: 3px; display: inline-block; flex-shrink: 0; background: #FFF; margin-top: 1px; }
    .time-slots { display: flex; flex-direction: column; gap: 8px; margin: 6px 0; }
    .time-row { display: flex; justify-content: space-between; align-items: center; border: 1.5px solid #CBD5E1; border-radius: 8px; padding: 8px 12px; background: #FDFBF5; font-size: 11.4px; }
    .time-act { font-weight: 800; width: 42%; }
    .time-suggest { color: #64748B; font-size: 10.5px; }
    .time-write { font-weight: 800; color: #2D7A6E; }
    .decide-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin: 8px 0 10px; }
    .decide-card { border: 2px solid #CBD5E1; border-radius: 10px; overflow: hidden; background: #FDFBF5; }
    .d-head { color: #FFF; font-size: 10px; font-weight: 900; padding: 5px 10px; }
    .d-text { font-size: 11.8px; font-weight: 800; padding: 10px 10px 6px; }
    .d-conseq { font-size: 10.6px; color: #475569; padding: 6px 10px 10px; border-top: 1px dashed #CBD5E1; background: #FFF; }
    .decide-pick { font-size: 11.5px; font-weight: 800; background: #F0FDF9; border: 1.5px solid #2D7A6E; border-radius: 8px; padding: 8px 12px; }
    .sketchpad-zone { background: #FFF; border: 2px dashed #B8AD99; border-radius: 13px; padding: 9px 13px; margin-bottom: 9px; height: 228px; display: flex; flex-direction: column; }
    .sketchpad-head { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
    .sketch-tag { background: #D99B26; color: #1E293B; font-size: 9.5px; font-weight: 900; padding: 3px 9px; border-radius: 6px; flex-shrink: 0; }
    .sketch-prompt { font-size: 11.8px; font-weight: 700; }
    .sketch-canvas { flex: 1; border-radius: 8px; background-image: radial-gradient(#CBD5E1 1.1px, transparent 1.1px); background-size: 16px 16px; background-color: #FFFDFB; }
    .bottom-quest-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 10px; height: 125px; }
    .bonus-code-card, .checklist-card { background: #FFF; border: 1.8px solid #D9CFC0; border-radius: 11px; padding: 8px 11px; display: flex; flex-direction: column; justify-content: space-between; }
    .mini-code-str { font-size: 12.5px; font-weight: 900; color: #2D7A6E; }
    .mini-code-boxes { display: flex; gap: 5px; }
    .mini-code-box { width: 32px; height: 26px; border: 2px solid #1E293B; border-radius: 6px; background: #FDFBF5; }
    .chk-list { display: flex; flex-direction: column; gap: 4px; font-size: 10.6px; font-weight: 600; }
    .chk-list label { display: flex; align-items: center; gap: 6px; }
    .chk-box { width: 13px; height: 13px; border: 1.8px solid #1E293B; border-radius: 3px; display: inline-block; flex-shrink: 0; }
    .meter-row { display: flex; justify-content: space-between; font-size: 9.6px; font-weight: 800; color: #1E5A50; border-top: 1px dashed #E5DCCB; padding-top: 5px; }
    .page-foot { position: absolute; bottom: 0.16in; left: 0.48in; right: 0.48in; text-align: center; font-size: 9.5px; color: #94A3B8; font-weight: 700; }
    .ans-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .ans-item { background: #FFF; border: 1.2px solid #E2D9C8; border-radius: 8px; padding: 6px 8px; font-size: 9.2px; line-height: 1.28; }
    .ans-head { color: #2D7A6E; margin-bottom: 2px; }
    .ans-main { color: #1E293B; margin-bottom: 2px; }
    .ans-bonus { color: #D99B26; }
    .cert-page { padding: 0.48in; background: #FDFBF5; }
    .cert-outer-border { width: 100%; height: 100%; border: 8px double #2D7A6E; border-radius: 22px; padding: 16px; background: #FFF; }
    .cert-inner-border { width: 100%; height: 100%; border: 2.5px solid #D99B26; border-radius: 14px; padding: 32px 44px; display: flex; flex-direction: column; align-items: center; text-align: center; justify-content: space-between; }
    .cert-top-tag { background: #1E293B; color: #FDFBF5; font-size: 11px; font-weight: 800; padding: 6px 20px; border-radius: 999px; }
    .cert-title { font-size: 38px; font-weight: 900; color: #1E293B; margin-top: 6px; }
    .cert-lead { font-size: 15px; color: #64748B; }
    .cert-name-line { width: 82%; border-bottom: 3px solid #D99B26; height: 38px; }
    .cert-body { font-size: 14px; line-height: 1.62; max-width: 560px; color: #334155; }
    .cert-seal-wrap { position: relative; width: 370px; height: 278px; display: flex; align-items: center; justify-content: center; }
    .cert-seal-img { width: 100%; height: 100%; object-fit: contain; mix-blend-mode: multiply; filter: contrast(1.06) brightness(1.03); }
    .cert-seal-center { position: absolute; top: 36%; font-size: 20px; font-weight: 900; color: #2D7A6E; line-height: 1.18; }
    .cert-sigs { width: 100%; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
    .sig-col { display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 10.5px; font-weight: 700; color: #475569; }
    .sig-line { width: 100%; border-bottom: 2px solid #1E293B; height: 24px; }
  </style>`;
}

const days = getAllHiBook3Days();
const results = days.map(renderCeo);
const html = `<!doctype html><html lang="hi"><head><meta charset="utf-8"/><title>नन्हा CEO बूटकैम्प (हिंदी)</title>${buildStyles()}</head><body>${buildCover()}${buildGuidePages()}${buildTracker()}${days.map((d, i) => buildDailySheet(d, results[i])).join('\n')}${buildAnswerKey(days, results)}${buildCertificate()}</body></html>`;
fs.writeFileSync(path.join(OUT_DIR, 'workbook-hi-book3.html'), html, 'utf8');
console.log('Generated workbook-hi-book3.html (67 pages)');
