import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { getAllHiBook2Days, HI_B2_PILLARS } from './hi-book2-data.mjs';
import {
  hiRenderMoodMeter, hiRenderYetFlip, hiRenderBreathMaze, hiRenderWorryVault,
  hiRenderEmpathy, hiRenderTriggerScale, hiRenderSelfTalk, hiRenderCalmWheel,
  hiRenderBraveLadder, hiRenderGratitudeStars,
} from './hi-engines.mjs';

const OUT_DIR = path.resolve('edxtemp');
const ASSETS_DIR = path.join(OUT_DIR, 'assets');
const imgUri = (f) => pathToFileURL(path.join(ASSETS_DIR, f)).href;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function renderEq(d) {
  const c = d.config;
  switch (d.engineType) {
    case 'moodmeter': return hiRenderMoodMeter(c);
    case 'yetflip': return hiRenderYetFlip(c);
    case 'breathmaze': return hiRenderBreathMaze(c);
    case 'worryvault': return hiRenderWorryVault(c);
    case 'empathy': return hiRenderEmpathy(c);
    case 'triggerscale': return hiRenderTriggerScale(c);
    case 'selftalk': return hiRenderSelfTalk(c);
    case 'calmkit': return hiRenderCalmWheel(c);
    case 'braveladder': return hiRenderBraveLadder(c);
    case 'gratitude': return hiRenderGratitudeStars(c);
    default: throw new Error(`Unknown engineType: ${d.engineType}`);
  }
}

function buildCover() {
  return `
  <section class="page cover-page">
    <img src="${imgUri('cover-eq-watercolor.png')}" class="cover-bg-img" alt="Book 2 Cover" />
    <div class="cover-overlay">
      <div class="cover-top-pill">पुस्तक 2 • भावनात्मक समझ, आत्मविश्वास व शांत नींद • उम्र 5–9 वर्ष</div>
      <div class="cover-title-block">
        <div class="cover-kicker">बड़ी भावनाओं को संभालने के</div>
        <h1 class="cover-main-title">60 शांत दिन</h1>
        <div class="cover-funny-banner">(ताकि टोस्ट गलत कटने पर कोई रोए नहीं!)</div>
      </div>
      <p class="cover-subtitle">
        बिना स्क्रीन के श्वास पथ, गुस्सा थर्मामीटर, “अभी तक” आत्मविश्वास खेल और सोने के समय के डर को छोटा करने वाली बाल-विज्ञान गतिविधियाँ!
      </p>
      <div class="cover-bottom-bar">
        <span>★ अभिभावक गाइड</span><span>•</span><span>★ 60-दिन शांति मैप</span><span>•</span><span>★ 60 दैनिक EQ मिशन</span><span>•</span><span>★ कोचिंग कुंजी व सर्टिफिकेट</span>
      </div>
    </div>
  </section>`;
}

function buildGuidePages() {
  const mascot = imgUri('mascot-eq-cloud.jpg');
  const cards = Object.entries(HI_B2_PILLARS).map(([n, inf]) => `
    <div class="pillar-card" style="border-top: 4px solid ${inf.color};">
      <div class="pillar-card-head"><span class="pillar-tag" style="background:${inf.color};">${inf.tag}</span><strong>${esc(n)}</strong></div>
      <p>${esc(inf.tip)}</p>
    </div>`).join('');

  const p2 = `
  <section class="page guide-page">
    <div class="guide-header">
      <div>
        <div class="eyebrow">अभिभावक EQ व टैंट्रम गाइड • पृष्ठ 1 / 2</div>
        <h2 class="guide-h2">बच्चे का गुस्सा कैसे शांत करें<br/>(खुद का पारा चढ़ने से पहले!)</h2>
      </div>
      <img src="${mascot}" class="guide-mascot" alt="Heart Brain" />
    </div>
    <div class="guide-intro-box">
      <p><strong>शाम 5 बजे का सच:</strong> जब 6 साल का बच्चा इसलिए रोने लगे क्योंकि नीला गिलास नहीं मिला, तो वह नाटक नहीं कर रहा—उसका दिमाग़ “हाईजैक” हो चुका है। डॉ. डैन सीगल के अनुसार, तेज़ गुस्से में भावनात्मक <strong>“निचला दिमाग़”</strong> तार्किक <strong>“ऊपरी दिमाग़”</strong> को बंद कर देता है।</p>
      <p style="margin-top:6px;"><strong>यह किताब क्यों काम करती है:</strong> तूफ़ान के बीच “चुप हो जाओ” कहने से असर नहीं होता। वैज्ञानिक शोध दिखाता है कि भावना को सही नाम देने (<strong>“Name It to Tame It”</strong>) से दिमाग़ का डर केंद्र शांत हो जाता है। ये 10-मिनट के पन्ने अगले तूफ़ान से पहले ही यह शक्ति बनाते हैं।</p>
    </div>
    <h3 class="guide-h3">पुस्तक 2 की 6 भावनात्मक सुपरपावर</h3>
    <div class="pillar-grid">${cards}</div>
    <div class="guide-science-strip">
      <strong>तीनों रोज़मर्रा की समस्याओं का हल:</strong> (1) <strong>ज़िद व रोना</strong> शरीर-संकेत रडार से, (2) <strong>जल्दी हार मानना</strong> “अभी तक” शक्ति से, और (3) <strong>सोने का डर</strong> चिंता-राक्षस जार और धीमी साँसों से!
    </div>
    <div class="page-foot">60 शांत दिन (हिंदी) • अभिभावक गाइड • पृष्ठ 2</div>
  </section>`;

  const p3 = `
  <section class="page guide-page">
    <div class="eyebrow">अभिभावक EQ व टैंट्रम गाइड • पृष्ठ 2 / 2</div>
    <h2 class="guide-h2">शांत रातों और हिम्मत के लिए<br/>3 आसान संवाद मंत्र</h2>
    <div class="routine-steps">
      <div class="routine-card"><div class="routine-num" style="background:#E07A5F;">1</div><div><h4>रोना-धोना शुरू हो: “जुड़ें, नाम दें, फिर साँस लें”</h4><p>बच्चे के बराबर बैठें और कहें: <em>“ओह, टॉवर गिरने से बहुत बड़ा गुस्सा आया न! आओ पहले आज का श्वास पथ 3 बार साथ ट्रेस करें।”</em> तूफ़ान में भाषण न दें।</p></div></div>
      <div class="routine-card"><div class="routine-num" style="background:#D99B26;">2</div><div><h4>जब कहें “मुझसे नहीं होगा!”: “अभी तक” जोड़ें</h4><p>कठिनाई को स्वीकार करें: <em>“नया काम सीखते समय दिमाग़ थकता है! तुम्हें यह <strong>अभी तक</strong> नहीं आया—आज की साहस सीढ़ी का कदम #1 क्या है?”</em></p></div></div>
      <div class="routine-card"><div class="routine-num" style="background:#8E6C9E;">3</div><div><h4>सोने से पहले डर लगे: “चिंता-राक्षस को जार में बंद करें”</h4><p>“कुछ नहीं है” कहने के बजाय कहें: <em>“लगता है रात वाला चिंता-चैटरबॉक्स तेज़ बोल रहा है। चलो उसे जार में बंद कर 3 तारे गिनें!”</em></p></div></div>
    </div>
    <h3 class="guide-h3" style="margin-top:14px;">60 दिनों का आत्मविश्वास सफ़र</h3>
    <div class="phase-roadmap">
      <div class="phase-pill" style="border-left:5px solid #E07A5F;"><strong>दिन 1–15: नाम से काबू</strong><span>शरीर के संकेत, मूड थर्मामीटर और आसान श्वास लूप।</span></div>
      <div class="phase-pill" style="border-left:5px solid #D99B26;"><strong>दिन 16–30: हार न मानने की हिम्मत</strong><span>“अभी तक” री-वायर और भीतरी कोच को जगाना।</span></div>
      <div class="phase-pill" style="border-left:5px solid #4A90E2;"><strong>दिन 31–45: दया व सही पैमाना</strong><span>छोटी बात बनाम बड़ी समस्या व भाई-बहन शांति।</span></div>
      <div class="phase-pill" style="border-left:5px solid #8E6C9E;"><strong>दिन 46–60: शांत व निडर नींद</strong><span>अपना शांति चक्र, साहस सीढ़ी और बिना डर की नींद।</span></div>
    </div>
    <div class="early-finisher-box">
      <strong>💡 खास टिप:</strong> श्वास पथ वाले पन्नों को प्लास्टिक शीट कवर में डालकर बिस्तर के पास रखें—बच्चे रोज़ रात उँगली से अभ्यास कर सकते हैं!
    </div>
    <div class="page-foot">60 शांत दिन (हिंदी) • अभिभावक गाइड • पृष्ठ 3</div>
  </section>`;
  return p2 + p3;
}

function buildTracker() {
  const nodes = [];
  for (let d = 1; d <= 60; d++) {
    const col = d <= 15 ? '#E07A5F' : d <= 30 ? '#D99B26' : d <= 45 ? '#4A90E2' : '#8E6C9E';
    const m = d === 15 || d === 30 || d === 45 || d === 60;
    nodes.push(`<div class="tracker-node ${m ? 'milestone-node' : ''}" style="border-color:${col};"><span class="t-num" style="color:${col};">${d}</span><span class="t-sub">${d === 60 ? '🏆 बॉस' : m ? '★ साहसी' : '♥'}</span></div>`);
  }
  return `
  <section class="page tracker-page">
    <div class="tracker-top">
      <div>
        <div class="eyebrow">60-दिन शांति व साहस मैप • हर दिन एक दिल-गोला रंगें!</div>
        <h2 class="guide-h2" style="margin-bottom:4px;">शांत, साहसी और दयालु बनने की राह</h2>
        <div class="agent-meta-row">
          <span>बहादुर नाम: <span class="write-line" style="width:165px;"></span></span>
          <span>तारीख: <span class="write-line" style="width:110px;"></span></span>
        </div>
      </div>
      <img src="${imgUri('mascot-eq-cloud.jpg')}" class="tracker-mascot" alt="Mascot" />
    </div>
    <div class="tracker-legend">
      <span class="t-leg"><i style="background:#E07A5F;"></i> दिन 1–15: पहचान</span>
      <span class="t-leg"><i style="background:#D99B26;"></i> दिन 16–30: हिम्मत</span>
      <span class="t-leg"><i style="background:#4A90E2;"></i> दिन 31–45: दयालुता</span>
      <span class="t-leg"><i style="background:#8E6C9E;"></i> दिन 46–60: शांत उस्ताद</span>
    </div>
    <div class="tracker-grid">${nodes.join('')}</div>
    <div class="coffee-tally-bar">
      <strong>मम्मी-पापा शांति स्कोर (हर 10 दिन पर बादल पर ✓ लगाएँ!):</strong>
      <div class="coffee-cups-row"><span>10 दिन ☁️</span><span>20 दिन ☁️</span><span>30 दिन ☁️</span><span>40 दिन ☁️</span><span>50 दिन ☁️</span><span>60 दिन 🏆🌈</span></div>
    </div>
    <div class="reward-pact-grid">
      <div class="reward-box"><div class="sub-label">दिन 30 का जश्न:</div><p>30 दिन पूरे होने पर हम करेंगे: <span class="write-line" style="width:95%;"></span></p></div>
      <div class="reward-box"><div class="sub-label">दिन 60 का महा-पुरस्कार:</div><p>अंतिम सर्टिफिकेट पर मेरा इनाम: <span class="write-line" style="width:95%;"></span></p></div>
    </div>
    <div class="page-foot">60 शांत दिन (हिंदी) • प्रोग्रेस मैप • पृष्ठ 4</div>
  </section>`;
}

function buildDailySheet(d, res) {
  const pil = HI_B2_PILLARS[d.pillar];
  const dayStr = String(d.day).padStart(2, '0');
  const blanks = Array.from({ length: d.affirmationCode.wordLength }, () => `<span class="mini-code-box"></span>`).join('');
  return `
  <section class="page daily-page">
    <div class="daily-top-bar" style="border-bottom: 2.5px solid ${pil.color};">
      <div class="day-badge" style="background:${pil.color};">दिन ${dayStr}</div>
      <div class="daily-meta-pills">
        <span class="phase-chip">${esc(d.phase)}</span>
        <span class="pillar-chip" style="color:${pil.color};border-color:${pil.color};">♥ ${esc(d.pillar)}</span>
        <span class="coffee-chip">🌿 ${esc(d.calmWindow)}</span>
      </div>
    </div>
    <div class="mission-header">
      <h2 class="mission-title">${esc(d.title)}</h2>
      <div class="mission-brief"><span class="brief-badge">दिल का मिशन:</span><span>${esc(d.instruction)}</span></div>
    </div>
    <div class="main-puzzle-zone">${res.html}</div>
    <div class="sketchpad-zone">
      <div class="sketchpad-head"><span class="sketch-tag">मन की चित्रकारी</span><span class="sketch-prompt">${esc(d.drawPrompt)}</span></div>
      <div class="sketch-canvas"></div>
    </div>
    <div class="bottom-quest-grid">
      <div class="bonus-code-card">
        <div class="sub-label">गुप्त साहसी शब्द (${esc(d.affirmationCode.keyLegend)})</div>
        <div class="mini-code-str">कोड: ${esc(d.affirmationCode.codeStr)}</div>
        <div class="mini-code-boxes">${blanks}</div>
      </div>
      <div class="checklist-card">
        <div class="sub-label">भावना जाँच व घर की शांति</div>
        <div class="chk-list">
          <label><span class="chk-box"></span> अपनी भावना पहचानी या शांत साँस ली</label>
          <label><span class="chk-box"></span> आज की EQ गतिविधि पूरी की</label>
          <label><span class="chk-box"></span> चित्र बनाया और साहसी शब्द खोला</label>
        </div>
        <div class="meter-row"><span>मूड बदलाव: 😠→🙂→🤩</span><span>टोस्ट रोना-धोना: ☐ शून्य! ☐ कम</span></div>
      </div>
    </div>
    <div class="page-foot">60 शांत दिन (हिंदी) • दिन ${d.day} / 60 • पृष्ठ ${d.day + 4}</div>
  </section>`;
}

function buildAnswerKey(days, results) {
  const half = (slice, title, pNum) => `
    <section class="page answer-page">
      <div class="eyebrow">अभिभावक कोचिंग कुंजी व साहसी शब्द</div>
      <h2 class="guide-h2" style="margin-bottom:8px;">EQ कोचिंग नोट्स: ${title}</h2>
      <p class="mini-note" style="margin-bottom:10px;">शांत समय में बच्चों से बात करने के लिए तुरंत संदर्भ!</p>
      <div class="ans-grid">${slice.map((d) => `<div class="ans-item"><div class="ans-head"><strong>दिन ${d.day}</strong></div><div class="ans-main">${esc(results[d.day - 1].answer)}</div><div class="ans-bonus">साहसी शब्द: <strong>${esc(d.affirmationCode.answer)}</strong></div></div>`).join('')}</div>
      <div class="page-foot">60 शांत दिन (हिंदी) • कोचिंग कुंजी • पृष्ठ ${pNum}</div>
    </section>`;
  return half(days.slice(0, 30), 'दिन 1–30', 65) + half(days.slice(30, 60), 'दिन 31–60', 66);
}

function buildCertificate() {
  return `
  <section class="page cert-page">
    <div class="cert-outer-border">
      <div class="cert-inner-border">
        <div class="cert-top-tag">आधिकारिक सम्मान पत्र • 60 दिन पूर्ण</div>
        <h1 class="cert-title">प्रमाणित भावना-उस्ताद व साहसी दिल</h1>
        <p class="cert-lead">यह गौरवपूर्ण सम्मान प्रदान किया जाता है</p>
        <div class="cert-name-line"></div>
        <p class="cert-body">
          जिन्होंने पूरे 60 दिनों तक <strong>बड़ी भावनाओं को पहचानने</strong>, धीमी साँस से शांत होने, <strong>“अभी तक”</strong> शक्ति से दोबारा कोशिश करने, दूसरों से दयालु व्यवहार करने और रात के डरों को मीठे सपनों में बदलने की कला सीखी!
        </p>
        <div class="cert-seal-wrap">
          <img src="${imgUri('certificate-eq-seal.jpg')}" class="cert-seal-img" alt="Seal" />
          <div class="cert-seal-center">60/60<br/>साहसी<br/>♥ ★ ♥</div>
        </div>
        <div class="cert-sigs">
          <div class="sig-col"><div class="sig-line"></div><span>भावना-उस्ताद (बच्चे के हस्ताक्षर)</span></div>
          <div class="sig-col"><div class="sig-line"></div><span>मुख्य झप्पी अधिकारी (माता/पिता)</span></div>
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
    .page { width: 8.5in; height: 11in; position: relative; overflow: hidden; page-break-after: always; background: #FDF8F3; }
    .page:last-child { page-break-after: auto; }
    .cover-page { padding: 0; }
    .cover-bg-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .cover-overlay { position: relative; z-index: 2; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; padding: 0.44in 0.56in 0.32in; text-align: center; }
    .cover-top-pill { background: #1E293B; color: #FDF8F3; font-size: 10.5px; font-weight: 700; padding: 7px 18px; border-radius: 999px; }
    .cover-title-block { margin-top: 16px; }
    .cover-kicker { font-size: 22px; font-weight: 800; color: #8E6C9E; margin-bottom: 4px; }
    .cover-main-title { font-size: 58px; font-weight: 900; line-height: 1.05; color: #1E293B; text-shadow: 0 3px 0 rgba(255,255,255,0.88); margin-bottom: 12px; }
    .cover-funny-banner { display: inline-block; background: #E07A5F; color: #FFF; font-size: 20px; font-weight: 700; padding: 8px 22px; border-radius: 14px; border: 2.5px solid #1E293B; box-shadow: 4px 4px 0 #1E293B; transform: rotate(-1deg); }
    .cover-subtitle { margin-top: 14px; max-width: 550px; font-size: 12.8px; line-height: 1.48; color: #334155; font-weight: 600; background: rgba(253,248,243,0.82); padding: 8px 16px; border-radius: 10px; }
    .cover-bottom-bar { margin-top: auto; background: #1E293B; color: #FDF8F3; font-size: 11px; font-weight: 700; padding: 9px 18px; border-radius: 12px; display: flex; gap: 10px; }
    .guide-page, .tracker-page, .answer-page { padding: 0.46in 0.54in 0.44in; }
    .eyebrow { font-size: 10px; font-weight: 800; color: #8E6C9E; margin-bottom: 4px; }
    .guide-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
    .guide-h2 { font-size: 24px; font-weight: 900; line-height: 1.25; color: #1E293B; }
    .guide-mascot { width: 144px; height: 144px; object-fit: contain; mix-blend-mode: multiply; filter: contrast(1.05) brightness(1.02); }
    .guide-intro-box { background: #FFFDF9; border: 2px solid #E5DCCB; border-left: 6px solid #8E6C9E; border-radius: 12px; padding: 13px 16px; font-size: 12.2px; line-height: 1.55; margin-bottom: 14px; }
    .guide-h3 { font-size: 15px; font-weight: 800; margin-bottom: 9px; }
    .pillar-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 13px; }
    .pillar-card { background: #FFF; border: 1.5px solid #E5DCCB; border-radius: 10px; padding: 10px 12px; }
    .pillar-card-head { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; font-size: 13px; }
    .pillar-tag { font-size: 9px; font-weight: 800; color: #FFF; padding: 2px 7px; border-radius: 999px; }
    .pillar-card p { font-size: 11.4px; color: #475569; line-height: 1.42; }
    .guide-science-strip { background: #F4EDF8; border-radius: 10px; padding: 11px 14px; font-size: 11.6px; line-height: 1.5; border: 1.5px dashed #8E6C9E; }
    .routine-steps { display: flex; flex-direction: column; gap: 11px; margin-top: 12px; }
    .routine-card { display: flex; gap: 14px; align-items: flex-start; background: #FFF; border: 1.5px solid #E5DCCB; border-radius: 12px; padding: 12px 14px; }
    .routine-num { width: 34px; height: 34px; border-radius: 50%; color: #FFF; font-weight: 900; font-size: 17px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .routine-card h4 { font-size: 14px; margin-bottom: 3px; }
    .routine-card p { font-size: 12px; line-height: 1.48; color: #475569; }
    .phase-roadmap { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 14px; }
    .phase-pill { background: #FFF; border: 1.5px solid #E5DCCB; border-radius: 8px; padding: 10px 12px; display: flex; flex-direction: column; gap: 3px; }
    .phase-pill strong { font-size: 12.5px; }
    .phase-pill span { font-size: 11.2px; color: #475569; line-height: 1.4; }
    .early-finisher-box { background: #FFF9EB; border: 2px solid #E9B44C; border-radius: 12px; padding: 12px 16px; font-size: 12px; line-height: 1.5; }
    .tracker-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
    .tracker-mascot { width: 94px; height: 94px; object-fit: contain; mix-blend-mode: multiply; }
    .agent-meta-row { display: flex; gap: 18px; font-size: 12px; font-weight: 700; margin-top: 6px; }
    .write-line { display: inline-block; border-bottom: 1.8px solid #1E293B; height: 14px; }
    .tracker-legend { display: flex; gap: 14px; font-size: 11px; font-weight: 700; margin-bottom: 10px; background: #FFF; padding: 7px 12px; border-radius: 8px; border: 1.5px solid #E5DCCB; }
    .t-leg { display: flex; align-items: center; gap: 5px; }
    .t-leg i { width: 11px; height: 11px; border-radius: 50%; display: inline-block; }
    .tracker-grid { display: grid; grid-template-columns: repeat(10, 1fr); gap: 8px; margin-bottom: 14px; }
    .tracker-node { height: 66px; border-radius: 50%; border: 2.5px solid #8E6C9E; background: #FFF; display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .milestone-node { background: #FFF8E6; border-width: 3.5px; }
    .t-num { font-size: 17px; font-weight: 900; line-height: 1; }
    .t-sub { font-size: 8.5px; font-weight: 800; color: #64748B; margin-top: 2px; }
    .coffee-tally-bar { background: #FFF; border: 2px solid #8E6C9E; border-radius: 10px; padding: 10px 14px; font-size: 12px; margin-bottom: 12px; }
    .coffee-cups-row { display: flex; justify-content: space-between; margin-top: 7px; font-weight: 800; color: #6B4C7A; }
    .coffee-cups-row span { border: 1.5px dashed #8E6C9E; padding: 4px 10px; border-radius: 8px; background: #F8F4FC; }
    .reward-pact-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
    .reward-box { background: #FFF; border: 1.5px solid #E5DCCB; border-radius: 10px; padding: 10px 12px; font-size: 11.5px; line-height: 1.7; }
    .daily-page { padding: 0.36in 0.46in 0.38in; display: flex; flex-direction: column; }
    .daily-top-bar { display: flex; justify-content: space-between; align-items: center; padding-bottom: 7px; margin-bottom: 8px; }
    .day-badge { color: #FFF; font-size: 15px; font-weight: 900; padding: 5px 14px; border-radius: 9px; }
    .daily-meta-pills { display: flex; gap: 7px; align-items: center; }
    .phase-chip, .pillar-chip, .coffee-chip { font-size: 10px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: #FFF; border: 1.5px solid #CBD5E1; }
    .coffee-chip { background: #F0FDF9; border-color: #3D8B7D; color: #285E54; }
    .mission-header { margin-bottom: 8px; }
    .mission-title { font-size: 20px; font-weight: 900; color: #1E293B; margin-bottom: 4px; }
    .mission-brief { background: #FFF; border: 1.5px solid #E2D9C8; border-radius: 9px; padding: 7px 11px; font-size: 11.8px; line-height: 1.4; display: flex; align-items: center; gap: 8px; }
    .brief-badge { background: #8E6C9E; color: #FFF; font-size: 9.5px; font-weight: 900; padding: 3px 8px; border-radius: 6px; flex-shrink: 0; }
    .main-puzzle-zone { background: #FFF; border: 2px solid #D9CFC0; border-radius: 13px; padding: 11px 14px; margin-bottom: 9px; height: 365px; display: flex; flex-direction: column; justify-content: center; overflow: hidden; }
    .sub-label { font-size: 10.5px; font-weight: 900; color: #334155; margin-bottom: 6px; }
    .mini-note { font-size: 11px; color: #475569; line-height: 1.4; }
    .inline-blank { display: inline-block; width: 110px; border-bottom: 2px solid #1E293B; height: 14px; }
    .long-blank { display: inline-block; width: 320px; border-bottom: 2px solid #1E293B; height: 14px; }
    .write-line-full { display: block; width: 100%; border-bottom: 1.8px solid #1E293B; height: 22px; margin-top: 2px; }
    .eq-scenario-pill { background: #FFF7ED; border: 1.5px solid #E07A5F; border-radius: 8px; padding: 6px 10px; font-size: 11.5px; margin-bottom: 8px; }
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
    .yet-quote { font-size: 12.5px; font-weight: 800; color: #1E293B; }
    .yet-cross { font-size: 10px; color: #E07A5F; font-weight: 800; }
    .yet-arrow { font-size: 24px; font-weight: 900; color: #3D8B7D; }
    .yet-steps { list-style: none; display: flex; flex-direction: column; gap: 7px; font-size: 11px; font-weight: 700; }
    .yet-steps li { display: flex; align-items: center; gap: 7px; }
    .chk-mini { width: 15px; height: 15px; border: 2px solid #1E293B; border-radius: 4px; display: inline-block; flex-shrink: 0; background: #FFF; }
    .yet-upgrade-banner { background: #ECFDF5; border: 1.8px solid #3D8B7D; border-radius: 9px; padding: 8px 12px; font-size: 11px; }
    .yet-trace-line { font-size: 13.5px; font-weight: 900; color: #3D8B7D; margin: 3px 0; }
    .write-blank-row { font-weight: 700; margin-top: 4px; }
    .breath-svg { width: 100%; max-height: 240px; display: block; margin: 6px auto; }
    .breath-rounds { display: flex; justify-content: space-between; align-items: center; font-size: 11.8px; font-weight: 800; background: #F0FDF9; border: 1.5px solid #3D8B7D; border-radius: 8px; padding: 7px 12px; }
    .breath-cue { font-style: italic; color: #3D8B7D; font-size: 11px; }
    .worry-split { display: flex; gap: 14px; align-items: stretch; }
    .worry-list { flex: 1.25; display: flex; flex-direction: column; gap: 7px; }
    .worry-card { border: 1.6px solid #CBD5E1; border-radius: 8px; padding: 8px 10px; font-size: 11.2px; font-weight: 700; background: #FDFBF6; display: flex; gap: 7px; align-items: center; }
    .w-num { background: #1E293B; color: #FFF; font-size: 9.5px; font-weight: 900; padding: 2px 6px; border-radius: 5px; }
    .worry-jars { flex: 0.75; display: flex; flex-direction: column; gap: 10px; justify-content: center; }
    .jar-card { border: 2.5px dashed #3D8B7D; border-radius: 14px; padding: 12px; text-align: center; display: flex; flex-direction: column; gap: 4px; font-size: 11px; }
    .emp-chars { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 6px; }
    .emp-card { border: 1.6px solid #CBD5E1; border-radius: 9px; padding: 9px 11px; background: #FDF8F3; }
    .emp-name { font-size: 11.5px; font-weight: 900; margin-bottom: 6px; }
    .emp-blank { font-size: 13px; color: #94A3B8; }
    .emp-opts { display: flex; flex-direction: column; gap: 7px; }
    .emp-opt { border: 1.6px solid #CBD5E1; border-radius: 8px; padding: 8px 10px; display: flex; align-items: center; gap: 10px; font-size: 11.5px; font-weight: 700; background: #FFF; }
    .opt-circle { width: 22px; height: 22px; border-radius: 50%; background: #1E293B; color: #FFF; font-size: 11px; font-weight: 900; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .prob-list { display: flex; flex-direction: column; gap: 9px; margin: 8px 0 10px; }
    .prob-row { display: flex; justify-content: space-between; align-items: center; border: 1.5px solid #CBD5E1; border-radius: 9px; padding: 9px 12px; background: #FDF8F3; }
    .prob-text { font-size: 11.5px; font-weight: 700; max-width: 70%; }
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
    .ladder-rung { border: 2px solid #1E293B; border-radius: 10px; padding: 10px 12px; display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 11.8px; font-weight: 800; background: #FDF8F3; }
    .rung-4 { background: #FFFBEB; }
    .r-badge { font-size: 9.5px; font-weight: 900; color: #FFF; padding: 3px 9px; border-radius: 6px; flex-shrink: 0; }
    .star-split { display: flex; gap: 16px; align-items: center; }
    .star-canvas-wrap { width: 245px; flex-shrink: 0; }
    .night-svg { width: 100%; height: 210px; display: block; }
    .grat-lines { flex: 1; display: flex; flex-direction: column; gap: 12px; }
    .g-item { font-size: 11.5px; font-weight: 800; }
    .sketchpad-zone { background: #FFF; border: 2px dashed #B8AD99; border-radius: 13px; padding: 9px 13px; margin-bottom: 9px; height: 228px; display: flex; flex-direction: column; }
    .sketchpad-head { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
    .sketch-tag { background: #E07A5F; color: #FFF; font-size: 9.5px; font-weight: 900; padding: 3px 9px; border-radius: 6px; flex-shrink: 0; }
    .sketch-prompt { font-size: 11.8px; font-weight: 700; }
    .sketch-canvas { flex: 1; border-radius: 8px; background-image: radial-gradient(#CBD5E1 1.1px, transparent 1.1px); background-size: 16px 16px; background-color: #FFFDFB; }
    .bottom-quest-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 10px; height: 125px; }
    .bonus-code-card, .checklist-card { background: #FFF; border: 1.8px solid #D9CFC0; border-radius: 11px; padding: 8px 11px; display: flex; flex-direction: column; justify-content: space-between; }
    .mini-code-str { font-size: 12.5px; font-weight: 900; color: #8E6C9E; }
    .mini-code-boxes { display: flex; gap: 5px; }
    .mini-code-box { width: 32px; height: 26px; border: 2px solid #1E293B; border-radius: 6px; background: #FDF8F3; }
    .chk-list { display: flex; flex-direction: column; gap: 4px; font-size: 10.6px; font-weight: 600; }
    .chk-list label { display: flex; align-items: center; gap: 6px; }
    .chk-box { width: 13px; height: 13px; border: 1.8px solid #1E293B; border-radius: 3px; display: inline-block; flex-shrink: 0; }
    .meter-row { display: flex; justify-content: space-between; font-size: 9.6px; font-weight: 800; color: #6B4C7A; border-top: 1px dashed #E5DCCB; padding-top: 5px; }
    .page-foot { position: absolute; bottom: 0.16in; left: 0.48in; right: 0.48in; text-align: center; font-size: 9.5px; color: #94A3B8; font-weight: 700; }
    .ans-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .ans-item { background: #FFF; border: 1.2px solid #E2D9C8; border-radius: 8px; padding: 6px 8px; font-size: 9.2px; line-height: 1.28; }
    .ans-head { color: #8E6C9E; margin-bottom: 2px; }
    .ans-main { color: #1E293B; margin-bottom: 2px; }
    .ans-bonus { color: #3D8B7D; }
    .cert-page { padding: 0.48in; background: #FDF8F3; }
    .cert-outer-border { width: 100%; height: 100%; border: 8px double #8E6C9E; border-radius: 22px; padding: 16px; background: #FFF; }
    .cert-inner-border { width: 100%; height: 100%; border: 2.5px solid #3D8B7D; border-radius: 14px; padding: 34px 44px; display: flex; flex-direction: column; align-items: center; text-align: center; justify-content: space-between; }
    .cert-top-tag { background: #1E293B; color: #FDF8F3; font-size: 11px; font-weight: 800; padding: 6px 20px; border-radius: 999px; }
    .cert-title { font-size: 36px; font-weight: 900; color: #1E293B; line-height: 1.18; margin-top: 6px; }
    .cert-lead { font-size: 15px; color: #64748B; }
    .cert-name-line { width: 82%; border-bottom: 3px solid #E07A5F; height: 40px; }
    .cert-body { font-size: 14px; line-height: 1.62; max-width: 560px; color: #334155; }
    .cert-seal-wrap { position: relative; width: 340px; height: 255px; display: flex; align-items: center; justify-content: center; }
    .cert-seal-img { width: 100%; height: 100%; object-fit: contain; mix-blend-mode: multiply; filter: contrast(1.06) brightness(1.03); }
    .cert-seal-center { position: absolute; top: 30%; font-size: 19px; font-weight: 900; color: #8E6C9E; line-height: 1.18; }
    .cert-sigs { width: 100%; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
    .sig-col { display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 10.5px; font-weight: 700; color: #475569; }
    .sig-line { width: 100%; border-bottom: 2px solid #1E293B; height: 24px; }
  </style>`;
}

const days = getAllHiBook2Days();
const results = days.map(renderEq);
const html = `<!doctype html><html lang="hi"><head><meta charset="utf-8"/><title>60 शांत दिन (हिंदी)</title>${buildStyles()}</head><body>${buildCover()}${buildGuidePages()}${buildTracker()}${days.map((d, i) => buildDailySheet(d, results[i])).join('\n')}${buildAnswerKey(days, results)}${buildCertificate()}</body></html>`;
fs.writeFileSync(path.join(OUT_DIR, 'workbook-hi-book2.html'), html, 'utf8');
console.log('Generated workbook-hi-book2.html (67 pages)');
