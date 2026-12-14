const app = document.getElementById('app');
const LABELS = ['(a)', '(b)', '(c)', '(d)'];
let DATA = null;
let LANG = localStorage.getItem('ntpc-lang') || 'hi';
const STR = {
  hi:{choose:'आज का अभ्यास चुनो',hero:'हर सेट में 100 प्रश्न, 60 मिनट। परीक्षा जैसा माहौल चाहिए तो <b>Mock Mode</b>, तुरंत सही-गलत जानना है तो <b>Practice Mode</b>।',full:'Full Mock (100 प्रश्न, सभी विषय)',wrong:'गलत प्रश्न दोहराओ',qs:'प्रश्न',min:'मिनट',best:'सर्वश्रेष्ठ स्कोर',back:'← वापस',time:'समय',done:'हल किए',prev:'← पिछला',next:'अगला →',check:'उत्तर जाँचो',submit:'जमा करो',submitTest:'टेस्ट जमा करो',correct:'सही उत्तर',wrongAns:'गलत। सही उत्तर',result:'परिणाम',right:'सही',wrong2:'गलत',skipped:'छोड़े',allSets:'सभी सेट',review:'उत्तर समीक्षा',your:'तुम्हारा उत्तर',left:'छोड़ा गया',quit:'टेस्ट छोड़ दें? इस प्रयास का स्कोर नहीं बचेगा।',loading:'प्रश्न लोड हो रहे हैं...'},
  en:{choose:'Choose today\'s practice',hero:'100 questions per set, 60 minutes. <b>Mock Mode</b> for exam feel, <b>Practice Mode</b> for instant right/wrong feedback.',full:'Full Mock (100 questions, all subjects)',wrong:'Revise wrong questions',qs:'questions',min:'minutes',best:'Best score',back:'← Back',time:'Time',done:'Answered',prev:'← Previous',next:'Next →',check:'Check answer',submit:'Submit',submitTest:'Submit test',correct:'Correct answer',wrongAns:'Wrong. Correct answer',result:'Result',right:'Correct',wrong2:'Wrong',skipped:'Skipped',allSets:'All sets',review:'Answer review',your:'Your answer',left:'Skipped',quit:'Leave this test? This attempt will not be saved.',loading:'Loading questions...'},
  hinglish:{choose:'Aaj ka practice chuno',hero:'Har set me 100 sawal, 60 minute. Exam jaisa mahaul chahiye to <b>Mock Mode</b>, turant sahi-galat janna hai to <b>Practice Mode</b>.',full:'Full Mock (100 sawal, sabhi subject)',wrong:'Galat sawal dohrao',qs:'sawal',min:'minute',best:'Best score',back:'← Wapas',time:'Samay',done:'Hal kiye',prev:'← Pichhla',next:'Agla →',check:'Uttar jaancho',submit:'Jama karo',submitTest:'Test jama karo',correct:'Sahi uttar',wrongAns:'Galat. Sahi uttar',result:'Parinaam',right:'Sahi',wrong2:'Galat',skipped:'Chhode',allSets:'Sabhi set',review:'Uttar review',your:'Tumhara uttar',left:'Chhoda gaya',quit:'Test chhod dein? Is prayas ka score nahi bachega.',loading:'Sawal load ho rahe hain...'}
};
const T = () => STR[LANG];
function setLang(l){ LANG=l; localStorage.setItem('ntpc-lang',l); home(); }
function qText(x){ return LANG==='en' ? (x.q_en||x.q) : LANG==='hinglish' ? (x.q_hinglish||x.q) : x.q; }
function qOpts(x){ return LANG==='en' ? (x.options_en||x.options) : LANG==='hinglish' ? (x.options_hinglish||x.options) : x.options; }
function setName(s){ return LANG==='en' ? (s.name_en||s.name) : LANG==='hinglish' ? (s.name_hinglish||s.name) : s.name; }

let test = null; // {name, qs:[{q,options,answer,topic}], answers:[], cur, mode, endsAt, timerId, setIdx}

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
};

function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function esc(t) {
  return String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function prepare(qs) {
  return shuffle(qs).map(x => {
    const order = shuffle([0, 1, 2, 3]);
    const pick = arr => arr ? order.map(i => arr[i]) : undefined;
    return { q: x.q, q_en: x.q_en, q_hinglish: x.q_hinglish, topic: x.topic || '',
             options: pick(x.options), options_en: pick(x.options_en), options_hinglish: pick(x.options_hinglish),
             answer: order.indexOf(x.answer) };
  });
}

async function init() {
  app.innerHTML = '<p>' + T().loading + '</p>';
  const res = await fetch('questions.json?v=' + Date.now());
  DATA = await res.json();
  home();
}

function home() {
  clearInterval(test?.timerId); test = null;
  const best = store.get('ntpc-best', {});
  const wrongCount = store.get('ntpc-wrong', []).length;
  let html = `<div class="hero">
    <h2>${T().choose}</h2>
    <p>${T().hero}</p>
    <div class="row" style="margin-bottom:12px">
      <button class="${LANG==='hi'?'btn':'btn2'}" onclick="setLang('hi')">हिंदी</button>
      <button class="${LANG==='en'?'btn':'btn2'}" onclick="setLang('en')">English</button>
      <button class="${LANG==='hinglish'?'btn':'btn2'}" onclick="setLang('hinglish')">Hinglish</button>
    </div>
    <div class="row">
      <button class="btn" onclick="startFull()">${T().full}</button>
      ${wrongCount ? `<button class="btn2" onclick="startWrong()">${T().wrong} (${wrongCount})</button>` : ''}
    </div></div>
    <div class="grid">`;
  DATA.sets.forEach((s, i) => {
    html += `<div class="card"><h3>${esc(setName(s))}</h3>
      <div class="meta">${s.questions.length} ${T().qs} • 60 ${T().min}</div>
      <div class="best">${best[i] !== undefined ? T().best + ': ' + best[i] + ' / 100' : ''}</div>
      <div class="row">
        <button class="btn" onclick="startSet(${i},'mock')">Mock Mode</button>
        <button class="btn2" onclick="startSet(${i},'practice')">Practice</button>
      </div></div>`;
  });
  html += '</div>';
  app.innerHTML = html;
  window.scrollTo(0, 0);
}

function startSet(i, mode) {
  begin(setName(DATA.sets[i]), prepare(DATA.sets[i].questions), mode, i);
}
function startFull() {
  const all = DATA.sets.flatMap(s => s.questions);
  begin(T().full, prepare(all).slice(0, 100), 'mock', -1);
}
function startWrong() {
  const wrong = store.get('ntpc-wrong', []);
  if (!wrong.length) return home();
  begin(T().wrong, prepare(wrong), 'practice', -2);
}

function begin(name, qs, mode, setIdx) {
  test = { name, qs, answers: Array(qs.length).fill(-1), cur: 0, mode, setIdx,
           endsAt: Date.now() + 60 * 60 * 1000, timerId: null, checked: {} };
  renderQ();
  if (mode === 'mock') {
    test.timerId = setInterval(tick, 1000); tick();
  }
}
function tick() {
  const el = document.getElementById('timer');
  if (!el || !test) return;
  let left = Math.max(0, Math.floor((test.endsAt - Date.now()) / 1000));
  const m = String(Math.floor(left / 60)).padStart(2, '0');
  const s = String(left % 60).padStart(2, '0');
  el.textContent = T().time + ': ' + m + ':' + s;
  el.classList.toggle('low', left < 300);
  if (left <= 0) finish();
}

function renderQ() {
  const { qs, cur, answers, mode } = test;
  const x = qs[cur];
  const done = answers.filter(a => a >= 0).length;
  let opts = qOpts(x).map((o, i) => {
    let cls = 'opt';
    if (mode === 'practice' && test.checked[cur]) {
      if (i === x.answer) cls += ' right';
      else if (i === answers[cur]) cls += ' wrong';
    } else if (answers[cur] === i) cls += ' sel';
    return `<button class="${cls}" onclick="pick(${i})">${LABELS[i]} ${esc(o)}</button>`;
  }).join('');
  let feedback = '';
  if (mode === 'practice' && test.checked[cur]) {
    feedback = answers[cur] === x.answer
      ? '<div class="feedback ok">' + T().correct + '</div>'
      : `<div class="feedback no">${T().wrongAns}: ${LABELS[x.answer]} ${esc(qOpts(x)[x.answer])}</div>`;
  }
  const palette = qs.map((_, i) =>
    `<button class="${answers[i] >= 0 ? 'done' : ''} ${i === cur ? 'cur' : ''}" onclick="go(${i})">${i + 1}</button>`).join('');
  app.innerHTML = `
    <div class="topbar">
      <button class="btn2" onclick="quit()">${T().back}</button>
      <b>${esc(test.name)}</b>
      ${mode === 'mock' ? '<span class="timer" id="timer">${T().time}: 60:00</span>' : '<span class="timer">Practice Mode</span>'}
    </div>
    <div class="progress"><div style="width:${done / qs.length * 100}%"></div></div>
    <div class="qcard">
      <div class="qnum">${T().qs} ${cur + 1} / ${qs.length} ${x.topic ? '• ' + esc(x.topic) : ''} • ${T().done}: ${done}</div>
      <div class="qtext">${esc(qText(x))}</div>
      ${opts}${feedback}
      <div class="nav">
        <button class="btn2" onclick="go(${cur - 1})" ${cur === 0 ? 'disabled' : ''}>${T().prev}</button>
        ${mode === 'practice' && !test.checked[cur]
          ? `<button class="btn" onclick="check()" ${answers[cur] < 0 ? 'disabled' : ''}>${T().check}</button>` : ''}
        ${cur < qs.length - 1
          ? `<button class="btn" onclick="go(${cur + 1})">${T().next}</button>`
          : `<button class="btn" onclick="finish()">${T().submit}</button>`}
      </div>
      ${mode === 'mock' ? `<div class="nav"><span></span><button class="btn-danger" onclick="finish()">${T().submitTest}</button></div>` : ''}
    </div>
    <div class="palette">${palette}</div>`;
  if (mode === 'mock') tick();
}
function pick(i) {
  if (test.mode === 'practice' && test.checked[test.cur]) return;
  test.answers[test.cur] = i;
  renderQ();
}
function check() { test.checked[test.cur] = true; renderQ(); }
function go(i) {
  if (i < 0 || i >= test.qs.length) return;
  test.cur = i; renderQ(); window.scrollTo(0, 0);
}
function quit() {
  if (confirm(T().quit)) home();
}

function finish() {
  if (!test) return;
  clearInterval(test.timerId);
  const { qs, answers, name, setIdx } = test;
  let correct = 0, wrong = 0, skipped = 0;
  const wrongQs = [];
  qs.forEach((x, i) => {
    if (answers[i] < 0) skipped++;
    else if (answers[i] === x.answer) correct++;
    else { wrong++; wrongQs.push({ q: x.q, options: x.options, answer: x.answer, topic: x.topic }); }
  });
  const score = Math.round((correct - wrong / 3) * 100) / 100;
  if (setIdx >= 0) {
    const best = store.get('ntpc-best', {});
    if (best[setIdx] === undefined || score > best[setIdx]) { best[setIdx] = score; store.set('ntpc-best', best); }
  }
  // save wrong questions for revision (dedupe by question text)
  const old = store.get('ntpc-wrong', []);
  const seen = new Set(wrongQs.map(x => x.q));
  const merged = wrongQs.concat(old.filter(x => !seen.has(x.q) &&
    !qs.some((q, i) => q.q === x.q && answers[i] === q.answer)));
  store.set('ntpc-wrong', merged.slice(0, 300));

  let review = qs.map((x, i) => {
    const ok = answers[i] === x.answer;
    return `<div class="qcard">
      <div class="qnum">${T().qs} ${i + 1} ${x.topic ? '• ' + esc(x.topic) : ''}</div>
      <div class="qtext">${esc(qText(x))}</div>
      <div class="ans ${ok ? 'good' : 'bad'}">${T().your}: ${answers[i] >= 0 ? LABELS[answers[i]] + ' ' + esc(qOpts(x)[answers[i]]) : T().left}</div>
      ${ok ? '' : `<div class="ans good">${T().correct}: ${LABELS[x.answer]} ${esc(qOpts(x)[x.answer])}</div>`}
    </div>`;
  }).join('');

  app.innerHTML = `
    <div class="hero">
      <h2>${esc(name)} - ${T().result}</h2>
      <div class="score">${score} <span style="font-size:20px;color:var(--muted)">/ ${qs.length}</span></div>
      <div class="stats">
        <div><b>${correct}</b>${T().right}</div>
        <div><b>${wrong}</b>${T().wrong2}</div>
        <div><b>${skipped}</b>${T().skipped}</div>
      </div>
      <div class="row">
        <button class="btn" onclick="home()">${T().allSets}</button>
        ${wrongQs.length ? `<button class="btn2" onclick="startWrong()">${T().wrong}</button>` : ''}
      </div>
    </div>
    <h2>${T().review}</h2>
    <div class="review">${review}</div>`;
  test = null;
  window.scrollTo(0, 0);
}

init().catch(() => {
  app.innerHTML = '<p>प्रश्न लोड नहीं हुए। इंटरनेट जाँचकर पेज फिर से खोलो।</p>';
});
