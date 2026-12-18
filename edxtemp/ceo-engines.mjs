// 10 Interactive Money, Habits, Manners & Life-Skills Engines for Book 3:
// "60 Days of Little CEO Training (So They Don't Move Back In at 32)"

const P = {
  navy: '#1E293B',
  teal: '#2D7A6E',
  gold: '#D99B26',
  coral: '#E07A5F',
  sky: '#3B82F6',
  cream: '#FDFBF5',
  muted: '#64748B',
};

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ============================================================================
// 1. SPEND / SAVE / SHARE 3-JAR ALLOCATOR
// ============================================================================
export function renderSpendSaveShare({ earnedFrom, totalDollars, saveGoal }) {
  // Suggest balanced 50% Save, 30% Spend, 20% Share rounded to integers
  const saveAns = Math.round(totalDollars * 0.5);
  const spendAns = Math.round(totalDollars * 0.3);
  const shareAns = totalDollars - saveAns - spendAns;

  const coinRow = Array.from({ length: totalDollars }, () => `<span class="coin-dot">$1</span>`).join('');

  const html = `
    <div class="ceo-box jars-box">
      <div class="ceo-banner"><strong>PAYDAY!</strong> You earned <strong>$${totalDollars}</strong> from: <em>${esc(earnedFrom)}</em></div>
      <div class="coin-pile">${coinRow}</div>
      <div class="sub-label" style="margin-top:6px;">DIVIDE YOUR $${totalDollars} INTO ALL 3 SMART CEO JARS (MUST ADD UP TO $${totalDollars}!):</div>
      <div class="three-jars-grid">
        <div class="jar-panel" style="border-color:${P.teal};background:#F0FDF9;">
          <div class="jar-title" style="color:${P.teal};">🌱 SAVE JAR</div>
          <div class="jar-sub">For big goal: ${esc(saveGoal)}</div>
          <div class="jar-write">$ <span class="mini-line"></span></div>
        </div>
        <div class="jar-panel" style="border-color:${P.gold};background:#FFFBEB;">
          <div class="jar-title" style="color:#B45309;">🛍️ SPEND JAR</div>
          <div class="jar-sub">Small fun treat today</div>
          <div class="jar-write">$ <span class="mini-line"></span></div>
        </div>
        <div class="jar-panel" style="border-color:${P.coral};background:#FFF5F2;">
          <div class="jar-title" style="color:${P.coral};">🤝 SHARE JAR</div>
          <div class="jar-sub">Kindness / helping others</div>
          <div class="jar-write">$ <span class="mini-line"></span></div>
        </div>
      </div>
      <div class="jar-check-row">Check Math: Save $____ + Spend $____ + Share $____ = <strong>$${totalDollars}</strong>!</div>
    </div>
  `;
  return { html, answer: `Sample balanced split of $${totalDollars}: Save $${saveAns}, Spend $${spendAns}, Share $${shareAns}` };
}

// ============================================================================
// 2. WANTS VS. NEEDS IMPULSE DETECTOR
// ============================================================================
export function renderWantsVsNeeds({ items, trapNote }) {
  // items: 4 { label, kind: 'need' | 'want' }
  const html = `
    <div class="ceo-box wants-box">
      <div class="sub-label">CEO SHOPPING TEST: Circle <strong>NEED</strong> (must have to stay safe/healthy) or <strong>WANT</strong> (fun bonus)!</div>
      <div class="wants-list">
        ${items
          .map(
            (it, i) => `
          <div class="want-row">
            <span class="want-item"><strong>#${i + 1}:</strong> ${esc(it.label)}</span>
            <div class="want-choices">
              <span class="pill-choice">NEED</span>
              <span class="pill-choice">WANT</span>
            </div>
          </div>`
          )
          .join('')}
      </div>
      <div class="ceo-tip-strip">⏳ <strong>48-HOUR CEO RULE:</strong> ${esc(trapNote)}</div>
    </div>
  `;
  const ans = items.map((it, i) => `#${i + 1}=${it.kind.toUpperCase()}`).join(', ');
  return { html, answer: ans };
}

// ============================================================================
// 3. LEMONADE / MINI-BUSINESS PROFIT MATH
// ============================================================================
export function renderLemonadeMath({ bizName, itemWord, costPer, pricePer, qtySold, bonusQ }) {
  const totalSales = pricePer * qtySold;
  const totalCost = costPer * qtySold;
  const profit = totalSales - totalCost;

  const html = `
    <div class="ceo-box biz-box">
      <div class="ceo-banner"><strong>STARTUP LEDGER:</strong> ${esc(bizName)}!</div>
      <div class="biz-stats">
        <div class="biz-stat"><span>Supply Cost Each</span><strong>$${costPer}</strong></div>
        <div class="biz-stat"><span>Selling Price Each</span><strong>$${pricePer}</strong></div>
        <div class="biz-stat"><span>${esc(itemWord)} Sold</span><strong>${qtySold}</strong></div>
      </div>
      <div class="biz-calc-rows">
        <div class="calc-line">1. Total Cash In (${qtySold} × $${pricePer}) = $ <span class="mini-line"></span></div>
        <div class="calc-line">2. Total Supply Cost (${qtySold} × $${costPer}) = $ <span class="mini-line"></span></div>
        <div class="calc-line" style="color:${P.teal};font-weight:900;">3. REAL CEO PROFIT (Cash In − Cost) = $ <span class="mini-line"></span></div>
      </div>
      <div class="ceo-tip-strip">🤝 <strong>Customer Question:</strong> ${esc(bonusQ)}</div>
    </div>
  `;
  return { html, answer: `Sales=$${totalSales}, Cost=$${totalCost}, Profit=$${profit}` };
}

// ============================================================================
// 4. HABIT-STACKING INDEPENDENCE BLUEPRINT
// ============================================================================
export function renderHabitStack({ taskTitle, scrambledSteps, correctOrder }) {
  // scrambledSteps: array of 4 strings; correctOrder: array of step numbers for each displayed row, e.g. [3, 1, 4, 2]
  const html = `
    <div class="ceo-box habit-box">
      <div class="sub-label">INDEPENDENCE MISSION: Number steps <strong>1, 2, 3, 4</strong> in smart order for <u>${esc(taskTitle)}</u>!</div>
      <div class="habit-list">
        ${scrambledSteps
          .map(
            (st) => `
          <div class="habit-row">
            <span class="habit-num-box"></span>
            <span class="habit-txt">${esc(st)}</span>
          </div>`
          )
          .join('')}
      </div>
      <div class="habit-proof">
        <strong>REAL-WORLD TEST:</strong> Did I try this habit without being nagged today? ☐ YES! ☐ WORKING ON IT!
      </div>
    </div>
  `;
  return { html, answer: `Order top-to-bottom: ${correctOrder.join(', ')}` };
}

// ============================================================================
// 5. REAL-WORLD MANNERS & POLITE RESCUE
// ============================================================================
export function renderMannersCase({ situation, options, bestIdx }) {
  const letters = ['A', 'B', 'C'];
  const html = `
    <div class="ceo-box manners-box">
      <div class="ceo-banner"><strong>ETIQUETTE SITUATION:</strong> ${esc(situation)}</div>
      <div class="sub-label">CIRCLE THE POLITE, CONFIDENT "LITTLE CEO" RESPONSE:</div>
      <div class="manners-opts">
        ${options
          .map(
            (o, i) => `
          <div class="manner-card">
            <span class="opt-circle">${letters[i]}</span>
            <span>${esc(o)}</span>
          </div>`
          )
          .join('')}
      </div>
      <div class="ceo-tip-strip">👀 <strong>Eye-Contact Tip:</strong> Look at a helper’s eyes or smile when saying “Please” and “Thank you!”</div>
    </div>
  `;
  return { html, answer: `Best response: ${letters[bestIdx]} (${options[bestIdx]})` };
}

// ============================================================================
// 6. $15 / $20 SMART GROCERY BUDGET CHALLENGE
// ============================================================================
export function renderGroceryBudget({ budget, shelfItems, goalRule }) {
  // shelfItems: 6 { name, price, tag }
  const html = `
    <div class="ceo-box grocery-box">
      <div class="ceo-banner"><strong>BUDGET CAP: $${budget}</strong> — ${esc(goalRule)}</div>
      <div class="shelf-grid">
        ${shelfItems
          .map(
            (it) => `
          <div class="shelf-item">
            <div class="shelf-top"><strong>${esc(it.name)}</strong><span class="price-tag">$${it.price}</span></div>
            <span class="shelf-cat">${esc(it.tag)}</span>
          </div>`
          )
          .join('')}
      </div>
      <div class="grocery-receipt">
        <span>My Cart Items: ____________________________</span>
        <span>Total Spent: $____</span>
        <span>Change from $${budget}: $____</span>
      </div>
    </div>
  `;
  return { html, answer: `Any valid combo under $${budget} matching "${goalRule}" (verify Total + Change = $${budget})` };
}

// ============================================================================
// 7. SNEAKY AD & SCAM-BOX DETECTIVE
// ============================================================================
export function renderAdDetective({ productName, adClaims, tricks }) {
  const html = `
    <div class="ceo-box ad-box">
      <div class="sub-label">MEDIA LITERACY LAB: Circle the <strong>3 SNEAKY AD TRICKS</strong> inside this fake commercial!</div>
      <div class="fake-ad-poster">
        <div class="ad-flash">⚡ MEGA FLASH SALE! ENDS IN 9 SECONDS! ⚡</div>
        <div class="ad-prod">${esc(productName)}</div>
        <div class="ad-claim">${esc(adClaims)}</div>
        <div class="ad-fine">*Fine print: Batteries ($18) not included. Results may not work on planet Earth.</div>
      </div>
      <div class="tricks-check">
        <strong>Check off the tricks you spotted:</strong>
        ${tricks.map((t) => `<span class="trick-pill">☐ ${esc(t)}</span>`).join(' ')}
      </div>
    </div>
  `;
  return { html, answer: `Spotted tricks: ${tricks.join(', ')}` };
}

// ============================================================================
// 8. REAL-WORLD SAFETY & EMERGENCY READINESS
// ============================================================================
export function renderEmergencyMap({ scenario, steps, questionLabel }) {
  const html = `
    <div class="ceo-box safety-box">
      <div class="ceo-banner" style="background:#FFF1F0;border-color:${P.coral};"><strong>SAFETY DRILL:</strong> ${esc(scenario)}</div>
      <div class="safety-cols">
        <div class="safety-practice">
          <div class="sub-label">${esc(questionLabel)}</div>
          <div class="phone-boxes">
            ${Array.from({ length: 10 }, (_, i) => `${i === 3 || i === 6 ? '<span class="dash">-</span>' : ''}<span class="num-sq"></span>`).join('')}
          </div>
          <p class="mini-note" style="margin-top:6px;">Ask a grown-up to check if you memorized this important number or address!</p>
        </div>
        <div class="safety-rules">
          <div class="sub-label">SMART SAFETY STEPS (CHECK AS YOU READ):</div>
          ${steps.map((s) => `<div class="safe-row"><span class="chk-mini"></span><span>${esc(s)}</span></div>`).join('')}
        </div>
      </div>
    </div>
  `;
  return { html, answer: `Parent verifies memorized contact/address + reviewed all ${steps.length} safety steps` };
}

// ============================================================================
// 9. TIME-BUDGET CLOCK DESIGNER
// ============================================================================
export function renderTimeBudget({ blockTitle, totalMins, activities }) {
  // activities: 4 items with suggested mins adding to totalMins
  const html = `
    <div class="ceo-box time-box">
      <div class="ceo-banner"><strong>TIME CEO CHALLENGE (${esc(blockTitle)}):</strong> You have <strong>${totalMins} minutes</strong>!</div>
      <div class="sub-label">FILL IN YOUR TIME SCHEDULE SO EVERYTHING FITS INSIDE ${totalMins} MINUTES:</div>
      <div class="time-slots">
        ${activities
          .map(
            (a) => `
          <div class="time-row">
            <span class="time-act">${esc(a.label)}</span>
            <span class="time-suggest">(Suggested: ${a.mins} min)</span>
            <span class="time-write">My Plan: ____ min</span>
          </div>`
          )
          .join('')}
      </div>
      <div class="jar-check-row">Total Planned Minutes = ______ min (Must be ≤ <strong>${totalMins}</strong> min!)</div>
    </div>
  `;
  const sum = activities.reduce((acc, a) => acc + a.mins, 0);
  return { html, answer: `Suggested plan adds to ${sum} min (≤ ${totalMins} min limit)` };
}

// ============================================================================
// 10. NOW VS. LATER SMART DECISION SCALE
// ============================================================================
export function renderDecisionMatrix({ dilemma, choiceA, choiceB, wiseChoice }) {
  const html = `
    <div class="ceo-box decide-box">
      <div class="ceo-banner"><strong>CEO DILEMMA:</strong> ${esc(dilemma)}</div>
      <div class="decide-grid">
        <div class="decide-card">
          <div class="d-head" style="background:${P.coral};">OPTION A (QUICK NOW)</div>
          <p class="d-text">${esc(choiceA.label)}</p>
          <div class="d-conseq"><strong>Tomorrow:</strong> ${esc(choiceA.later)}</div>
        </div>
        <div class="decide-card">
          <div class="d-head" style="background:${P.teal};">OPTION B (SMART LATER)</div>
          <p class="d-text">${esc(choiceB.label)}</p>
          <div class="d-conseq"><strong>Tomorrow:</strong> ${esc(choiceB.later)}</div>
        </div>
      </div>
      <div class="decide-pick">My Future-Self Vote: ☐ Option A  ☐ Option B — Why? <span class="long-blank" style="width:240px;"></span></div>
    </div>
  `;
  return { html, answer: `Wise CEO choice: ${wiseChoice}` };
}
