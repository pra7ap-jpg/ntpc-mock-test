'use strict';
/* MockTest Platform - Phase 1
   Separate project. Data: seed questions.json + localStorage.
   Optional Supabase (Google login + online leaderboard) via config.js. */

const app = document.getElementById('app');
const CFG = window.MOCKTEST_CONFIG || { supabaseUrl: '', supabaseAnonKey: '' };
const SUPA_ON = !!(CFG.supabaseUrl && CFG.supabaseAnonKey);

/* ---------- Premium SVG icons (no emoji anywhere) ---------- */
const P = {
  cap: '<path d="M12 4 2 9l10 5 10-5-10-5Z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/>',
  home: '<path d="m3 10.5 9-7.5 9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
  tests: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',
  bolt: '<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  flame: '<path d="M12 3c1 3.5-3.5 5-3.5 8.5a3.5 3.5 0 0 0 7 0c0-1.5-.8-2.6-1.6-3.7C15.6 9.6 17 11 17 13.5a5 5 0 0 1-10 0C7 8.5 11.5 6.5 12 3Z"/>',
  trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 5H4a3 3 0 0 0 3.4 4M17 5h3a3 3 0 0 1-3.4 4M12 14v3M8.5 21h7M10 17h4l.7 4H9.3L10 17Z"/>',
  bookmark: '<path d="M6 3h12v18l-6-4.5L6 21V3Z"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>',
  check: '<path d="m4.5 12.5 5 5 10-11"/>',
  x: '<path d="M5 5l14 14M19 5 5 19"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15L6 16Z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
  train: '<rect x="5" y="3" width="14" height="13" rx="3"/><path d="M5 10h14M9 20l-2 2M15 20l2 2"/><circle cx="9" cy="13.5" r=".6" fill="currentColor"/><circle cx="15" cy="13.5" r=".6" fill="currentColor"/>',
  bank: '<path d="m3 9 9-6 9 6"/><path d="M4 9v10M9.3 9v10M14.7 9v10M20 9v10M2.5 21h19M2.5 9h19"/>',
  shield: '<path d="M12 3 5 5.5v6c0 4.5 3 7.7 7 9.5 4-1.8 7-5 7-9.5v-6L12 3Z"/><path d="m9 11.5 2.2 2.2L15.5 9.5"/>',
  book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22.5v-18Z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>',
  doc: '<path d="M6 2h8l5 5v15H6V2Z"/><path d="M14 2v5h5M9 13h6M9 17h6"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 6 3.5-6 3.5v-7Z"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v5h-5"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="5.5" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4M8.2 13.2l7.6 4"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  compress: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
  alert: '<path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.4" r=".7" fill="currentColor"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  logout: '<path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3M16 17l5-5-5-5M21 12H9"/>',
  settings: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.6-4.6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  upload: '<path d="M12 16V4M6.5 9.5 12 4l5.5 5.5M4 20h16"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/>',
  edit: '<path d="M16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4.2 1.2L5 16 16.5 4.5Z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8l10-5Z"/><path d="m2 13 10 5 10-5"/>',
  grid: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
  history: '<path d="M3.5 12a8.5 8.5 0 1 1 2.5 6M3.5 12H8M3.5 12l2-4.5"/><path d="M12 8v4.5l3 1.8"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-2 8 5.5-3 5.5 3-2-8"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>'
};
function icon(name, size) {
  size = size || 22;
  return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || P.doc) + '</svg>';
}
const GOOGLE_G = '<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.1h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.6Z"/><path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.5 1.2-4 1.2a7.2 7.2 0 0 1-6.8-5H1.2v3.1A12 12 0 0 0 12 24Z"/><path fill="#FBBC05" d="M5.2 14.4a7.2 7.2 0 0 1 0-4.7V6.6H1.2a12 12 0 0 0 0 10.9l4-3.1Z"/><path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2A11.9 11.9 0 0 0 1.2 6.6l4 3.1a7.2 7.2 0 0 1 6.8-5Z"/></svg>';

/* ---------- i18n (UI strings) ---------- */
const STR = {
  en: { home:'Home', tests:'Tests', progress:'Progress', profile:'Profile', free:'Free', questions:'questions', min:'min', start:'Start Test', resume:'Resume Test', instructions:'Test Instructions', duration:'Duration', totalQ:'Total Questions', marking:'Marking Scheme', markingVal:'+1 correct, -1/3 wrong', readCare:'Read all instructions carefully before starting.', back:'Back', next:'Next', prev:'Previous', submit:'Submit Test', clear:'Clear Response', markReview:'Mark for Review', unmark:'Unmark', palette:'Question Palette', answered:'Answered', notAnswered:'Not Answered', marked:'Marked', notVisited:'Not Visited', result:'Test Result', score:'Your Score', correct:'Correct', wrong:'Wrong', skipped:'Skipped', accuracy:'Accuracy', rank:'Rank', percentile:'Percentile', solutions:'Solutions', viewSolutions:'View Solutions', practiceWrong:'Practice Wrong', share:'Share Result', leaderboard:'Leaderboard', history:'Test History', bookmarks:'Bookmarks', weak:'Weak Topics', strong:'Strong Topics', streak:'Day Streak', testsTaken:'Tests Taken', bestScore:'Best Score', comingSoon:'Coming Soon', dailyQuiz:'Daily Quiz', fullMock:'Full Mock', sectional:'Sectional', topicWise:'Topic-wise', pyq:'Previous Year Pattern', all:'All', continuePrep:'Continue Preparing', readyQ:'Ready for a mock test?', categories:'Exam Categories', loginGoogle:'Continue with Google', guest:'Continue as Guest', logout:'Log Out', setupPending:'Google login setup is pending. Guest mode is fully open.', tabWarn:'Warning: you switched tabs during the test.', fullscreen:'Full Screen', exitFs:'Exit Full Screen', fsFail:'Full screen is not available on this device or browser. The test will continue normally.', confirmSubmit:'Submit the test now?', yesSubmit:'Yes, Submit', cancel:'Cancel', timeUp:'Time is up. Test submitted automatically.', saved:'Progress saved on this device.', reattempt:'Reattempt', noTests:'No tests attempted yet. Start your first free test.', reviseWrong:'Revise Wrong Questions', search:'Search questions', admin:'Admin Panel' },
  hi: { home:'होम', tests:'टेस्ट', progress:'प्रगति', profile:'प्रोफ़ाइल', free:'मुफ़्त', questions:'प्रश्न', min:'मिनट', start:'टेस्ट शुरू करो', resume:'टेस्ट जारी रखो', instructions:'टेस्ट निर्देश', duration:'समय', totalQ:'कुल प्रश्न', marking:'अंक योजना', markingVal:'+1 सही, -1/3 गलत', readCare:'शुरू करने से पहले सभी निर्देश ध्यान से पढ़ें।', back:'पीछे', next:'आगे', prev:'पिछला', submit:'टेस्ट जमा करो', clear:'उत्तर हटाओ', markReview:'समीक्षा के लिए चिह्नित करो', unmark:'चिह्न हटाओ', palette:'प्रश्न सूची', answered:'उत्तर दिया', notAnswered:'उत्तर नहीं दिया', marked:'चिह्नित', notVisited:'नहीं देखा', result:'टेस्ट परिणाम', score:'आपका स्कोर', correct:'सही', wrong:'गलत', skipped:'छोड़े', accuracy:'सटीकता', rank:'रैंक', percentile:'पर्सेंटाइल', solutions:'समाधान', viewSolutions:'समाधान देखो', practiceWrong:'गलत प्रश्न अभ्यास', share:'परिणाम साझा करो', leaderboard:'लीडरबोर्ड', history:'टेस्ट इतिहास', bookmarks:'बुकमार्क', weak:'कमज़ोर विषय', strong:'मज़बूत विषय', streak:'दिन की स्ट्रीक', testsTaken:'टेस्ट दिए', bestScore:'सर्वश्रेष्ठ स्कोर', comingSoon:'जल्द आ रहा है', dailyQuiz:'दैनिक क्विज़', fullMock:'फुल मॉक', sectional:'सेक्शनल', topicWise:'विषयवार', pyq:'पिछले वर्ष पैटर्न', all:'सभी', continuePrep:'तैयारी जारी रखो', readyQ:'मॉक टेस्ट के लिए तैयार हो?', categories:'परीक्षा श्रेणियाँ', loginGoogle:'Google से जारी रखो', guest:'मेहमान के रूप में जारी रखो', logout:'लॉग आउट', setupPending:'Google लॉगिन सेटअप बाकी है। मेहमान मोड पूरी तरह खुला है।', tabWarn:'चेतावनी: टेस्ट के दौरान आपने टैब बदला।', fullscreen:'फुल स्क्रीन', exitFs:'फुल स्क्रीन बंद करो', fsFail:'इस डिवाइस या ब्राउज़र पर फुल स्क्रीन उपलब्ध नहीं है। टेस्ट सामान्य रूप से चलेगा।', confirmSubmit:'टेस्ट अभी जमा करें?', yesSubmit:'हाँ, जमा करो', cancel:'रद्द करो', timeUp:'समय समाप्त। टेस्ट अपने आप जमा हो गया।', saved:'प्रगति इस डिवाइस पर सहेजी गई।', reattempt:'फिर से प्रयास', noTests:'अभी कोई टेस्ट नहीं दिया। अपना पहला मुफ़्त टेस्ट शुरू करो।', reviseWrong:'गलत प्रश्न दोहराओ', search:'प्रश्न खोजो', admin:'एडमिन पैनल' },
  hinglish: { home:'Home', tests:'Tests', progress:'Progress', profile:'Profile', free:'Free', questions:'sawal', min:'minute', start:'Test Shuru Karo', resume:'Test Jaari Rakho', instructions:'Test Instructions', duration:'Samay', totalQ:'Kul Sawal', marking:'Marking Scheme', markingVal:'+1 sahi, -1/3 galat', readCare:'Shuru karne se pehle saare instructions dhyaan se padho.', back:'Peeche', next:'Aage', prev:'Pichhla', submit:'Test Submit Karo', clear:'Answer Hatao', markReview:'Review ke liye mark karo', unmark:'Mark hatao', palette:'Question Palette', answered:'Answer diya', notAnswered:'Answer nahi diya', marked:'Marked', notVisited:'Nahi dekha', result:'Test Result', score:'Tumhara Score', correct:'Sahi', wrong:'Galat', skipped:'Chhode', accuracy:'Accuracy', rank:'Rank', percentile:'Percentile', solutions:'Solutions', viewSolutions:'Solutions Dekho', practiceWrong:'Galat Sawal Practice', share:'Result Share Karo', leaderboard:'Leaderboard', history:'Test History', bookmarks:'Bookmarks', weak:'Kamzor Topics', strong:'Mazboot Topics', streak:'Din ki Streak', testsTaken:'Tests Diye', bestScore:'Best Score', comingSoon:'Jald aa raha hai', dailyQuiz:'Daily Quiz', fullMock:'Full Mock', sectional:'Sectional', topicWise:'Topic-wise', pyq:'Pichhle Saal Pattern', all:'Sabhi', continuePrep:'Taiyaari Jaari Rakho', readyQ:'Mock test ke liye taiyaar ho?', categories:'Exam Categories', loginGoogle:'Google se jaari rakho', guest:'Guest bankar jaari rakho', logout:'Log Out', setupPending:'Google login setup baaki hai. Guest mode poori tarah khula hai.', tabWarn:'Warning: test ke dauraan tumne tab badla.', fullscreen:'Full Screen', exitFs:'Full Screen Band Karo', fsFail:'Is device ya browser par full screen available nahi hai. Test normal chalega.', confirmSubmit:'Test abhi submit karein?', yesSubmit:'Haan, Submit Karo', cancel:'Cancel', timeUp:'Samay khatam. Test apne aap submit ho gaya.', saved:'Progress is device par save ho gayi.', reattempt:'Phir Se Try Karo', noTests:'Abhi koi test nahi diya. Apna pehla free test shuru karo.', reviseWrong:'Galat Sawal Dohrao', search:'Sawal khojo', admin:'Admin Panel' }
};
let LANG = localStorage.getItem('mt_lang') || 'en';
function T() { return STR[LANG] || STR.en; }
function setLang(l) { LANG = l; localStorage.setItem('mt_lang', l); route(); }

/* ---------- Utils ---------- */
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function seededShuffle(a, seed) {
  a = a.slice(); let s = seed >>> 0;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3200);
}
function lsGet(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage full */ } }
function fmtTime(sec) { sec = Math.max(0, Math.floor(sec)); const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'); }
function fmtDate(ts) { return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
function todayKey() { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }

/* ---------- Profiles ---------- */
function profiles() { return lsGet('mt_profiles', []); }
function saveProfiles(p) { lsSet('mt_profiles', p); }
function currentProfile() {
  const id = localStorage.getItem('mt_current');
  return profiles().find(p => p.id === id) || null;
}
function setCurrent(id) { localStorage.setItem('mt_current', id); }
function upsertProfile(p) {
  const list = profiles();
  const i = list.findIndex(x => x.id === p.id);
  if (i >= 0) list[i] = Object.assign({}, list[i], p); else list.push(p);
  saveProfiles(list); setCurrent(p.id);
  return list.find(x => x.id === p.id);
}
function pKey(k) { const p = currentProfile(); return 'mt_' + k + '_' + (p ? p.id : 'guest'); }
function pGet(k, d) { return lsGet(pKey(k), d); }
function pSet(k, v) { lsSet(pKey(k), v); }

/* ---------- Question bank (seed + admin overlay) ---------- */
let SEED = null;          // raw questions.json
let BANK = [];            // merged questions with ids
let SETS = [];
const CATEGORIES = [
  { id: 'railway', name: 'Railway', sub: 'NTPC, Group D, ALP', icon: 'train', color: '#2563eb', soft: '#e8effc', active: true },
  { id: 'ssc', name: 'SSC', sub: 'CGL, CHSL, GD, MTS', icon: 'doc', color: '#7c3aed', soft: '#ede9fe', active: false },
  { id: 'banking', name: 'Banking', sub: 'IBPS, SBI, RBI', icon: 'bank', color: '#0891b2', soft: '#e0f7fa', active: false },
  { id: 'upsc', name: 'UPSC', sub: 'Civil Services, CDS', icon: 'cap', color: '#d97706', soft: '#fef3c7', active: false },
  { id: 'state', name: 'State PSC', sub: 'BPSC, UPPSC, MPPSC', icon: 'layers', color: '#16a34a', soft: '#dcfce7', active: false },
  { id: 'police', name: 'Police', sub: 'Constable, SI', icon: 'shield', color: '#dc2626', soft: '#fee2e2', active: false }
];
let CAT = localStorage.getItem('mt_cat') || 'railway';
let DIFF = localStorage.getItem('mt_diff') || 'easy';

function buildBank() {
  BANK = []; SETS = [];
  const deleted = new Set(lsGet('mt_deleted_ids', []));
  const edits = lsGet('mt_edits', {});
  SEED.sets.forEach((s, si) => {
    const qs = [];
    s.questions.forEach((q, qi) => {
      const id = 's' + si + 'q' + qi;
      if (deleted.has(id)) return;
      const merged = Object.assign({ id, setIdx: si, difficulty: q.difficulty || 'easy' }, q, edits[id] || {});
      BANK.push(merged); qs.push(merged);
    });
    SETS.push({ name: s.name, name_en: s.name_en, name_hinglish: s.name_hinglish, questions: qs });
  });
  lsGet('mt_custom_questions', []).forEach(q => { if (!deleted.has(q.id)) BANK.push(q); });
}
function qText(q) { return LANG === 'hi' ? q.q : LANG === 'hinglish' ? (q.q_hinglish || q.q) : (q.q_en || q.q); }
function qOpts(q) { return LANG === 'hi' ? q.options : LANG === 'hinglish' ? (q.options_hinglish || q.options) : (q.options_en || q.options); }
function setName(s) { return LANG === 'hi' ? s.name : LANG === 'hinglish' ? s.name_hinglish : s.name_en; }
const TOPIC_EN = { 'खेल': 'Sports', 'पुरस्कार': 'Awards', 'नियुक्ति': 'Appointments', 'योजनाएँ': 'Schemes', 'रक्षा अभ्यास': 'Defence Exercises', 'सम्मेलन': 'Summits', 'इतिहास': 'History', 'राजव्यवस्था': 'Polity', 'भूगोल': 'Geography', 'पर्यावरण': 'Environment', 'अर्थव्यवस्था': 'Economy', 'संस्कृति और GI टैग': 'Culture and GI Tags', 'विज्ञान': 'Science', 'कंप्यूटर': 'Computer', 'गणित': 'Maths', 'रीज़निंग': 'Reasoning', 'रेलवे': 'Railways' };
function topicName(t) { if (!t) return ''; return LANG === 'hi' ? t : (TOPIC_EN[t] || t); }

/* ---------- Test catalogue ---------- */
function diffPool(qs) { const d = qs.filter(q => (q.difficulty || 'easy') === DIFF); return d.length ? d : qs; }
function gaPool() { return SETS.slice(0, 5).flatMap(s => diffPool(s.questions)); }
function mathsPool() { return diffPool(SETS[5].questions).filter(q => q.topic === 'गणित'); }
function reasoningPool() { return diffPool(SETS[5].questions).filter(q => q.topic === 'रीज़निंग'); }

function testCatalogue() {
  if (CAT !== 'railway') return [];
  const tests = [];
  tests.push({ id: 'daily', type: 'daily', title: T().dailyQuiz + ' - ' + fmtDate(Date.now()), desc: '10 fresh questions every day. Build your streak.', count: 10, minutes: 10, sections: null, build: buildDaily });
  tests.push({ id: 'full', type: 'full', title: 'RRB NTPC CBT-1 ' + T().fullMock, desc: '40 GA + 30 Maths + 30 Reasoning. Real CBT-1 pattern.', count: 100, minutes: 90, sections: ['General Awareness', 'Maths', 'Reasoning'], build: buildFull });
  SETS.forEach((s, i) => {
    const pool = diffPool(s.questions);
    tests.push({ id: 'set' + i, type: 'sectional', title: setName(s), desc: 'Sectional practice, ' + DIFF + ' level.', count: Math.min(pool.length, 100), minutes: 60, sections: null, build: () => shuffle(pool).slice(0, 100).map(q => ({ q, section: setName(s) })) });
  });
  const topics = [...new Set(BANK.map(q => q.topic).filter(Boolean))];
  topics.forEach(tp => {
    const pool = diffPool(BANK.filter(q => q.topic === tp));
    if (pool.length < 10) return;
    tests.push({ id: 'topic-' + tp, type: 'topic', title: topicName(tp) + ' - ' + T().topicWise, desc: 'Focused practice on ' + topicName(tp) + '.', count: Math.min(pool.length, 30), minutes: 25, sections: null, build: () => shuffle(pool).slice(0, 30).map(q => ({ q, section: topicName(tp) })) });
  });
  tests.push({ id: 'pyq1', type: 'pyq', title: 'NTPC CBT-1 ' + T().pyq + ' 1', desc: 'Previous year pattern paper, mixed sections.', count: 100, minutes: 90, sections: ['General Awareness', 'Maths', 'Reasoning'], build: buildFull });
  lsGet('mt_custom_tests', []).forEach(ct => {
    tests.push({ id: ct.id, type: ct.type || 'sectional', title: ct.title, desc: ct.desc || 'Custom test by admin.', count: ct.questionIds.length, minutes: ct.minutes || 60, sections: null, build: () => ct.questionIds.map(id => BANK.find(q => q.id === id)).filter(Boolean).map(q => ({ q, section: ct.title })) });
  });
  return tests;
}
function buildFull() {
  const ga = shuffle(gaPool()).slice(0, 40).map(q => ({ q, section: 'General Awareness' }));
  const ma = shuffle(mathsPool()).slice(0, 30).map(q => ({ q, section: 'Maths' }));
  const re = shuffle(reasoningPool()).slice(0, 30).map(q => ({ q, section: 'Reasoning' }));
  return ga.concat(ma, re);
}
function buildDaily() {
  const seed = parseInt(todayKey().replace(/-/g, ''), 10);
  return seededShuffle(BANK.filter(q => (q.difficulty || 'easy') !== 'hard'), seed).slice(0, 10).map(q => ({ q, section: T().dailyQuiz }));
}
function findTest(id) { return testCatalogue().find(t => t.id === id); }

/* ---------- Supabase (optional, Google login + online scores) ---------- */
let supa = null;
function loadSupabase() {
  if (!SUPA_ON || supa) return Promise.resolve(supa);
  return new Promise(resolve => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
    s.onload = () => {
      try {
        supa = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey);
        supa.auth.getSession().then(({ data }) => {
          const u = data && data.session && data.session.user;
          if (u) applyGoogleUser(u);
          resolve(supa);
        }).catch(() => resolve(supa));
      } catch (e) { resolve(null); }
    };
    s.onerror = () => resolve(null);
    document.head.appendChild(s);
  });
}
function applyGoogleUser(u) {
  const meta = u.user_metadata || {};
  upsertProfile({
    id: 'g_' + u.id,
    name: meta.full_name || meta.name || (u.email || 'Student').split('@')[0],
    email: u.email || '',
    avatar: meta.avatar_url || meta.picture || '',
    provider: 'google'
  });
}
async function loginGoogle() {
  if (!SUPA_ON) { toast(T().setupPending); return; }
  const client = await loadSupabase();
  if (!client) { toast('Could not connect. Check your internet and try again.'); return; }
  const { error } = await client.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.href.split('#')[0] }
  });
  if (error) toast(error.message || 'Google login failed. Try guest mode.');
}
async function loginMagicLink(email) {
  if (!SUPA_ON) { toast(T().setupPending); return; }
  if (!email || email.indexOf('@') < 0) { toast('Enter a valid email address.'); return; }
  const client = await loadSupabase();
  if (!client) { toast('Could not connect. Check your internet and try again.'); return; }
  const { error } = await client.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: window.location.href.split('#')[0] }
  });
  toast(error ? (error.message || 'Could not send login link.') : 'Login link sent to ' + email + '. Open it to sign in.');
}
async function pushScoreOnline(attempt) {
  if (!SUPA_ON) return;
  try {
    const client = await loadSupabase();
    if (!client) return;
    const p = currentProfile();
    await client.from('scores').insert({
      user_name: p ? p.name : 'Guest',
      test_title: attempt.title,
      score: attempt.score,
      total: attempt.total,
      correct: attempt.correct,
      wrong: attempt.wrong,
      accuracy: attempt.accuracy
    });
  } catch (e) { /* offline or table missing: local copy stays */ }
}
async function fetchOnlineLeaderboard() {
  if (!SUPA_ON) return null;
  try {
    const client = await loadSupabase();
    if (!client) return null;
    const { data, error } = await client.from('scores')
      .select('user_name,test_title,score,total,accuracy,created_at')
      .order('score', { ascending: false }).limit(50);
    if (error || !data) return null;
    return data;
  } catch (e) { return null; }
}

/* ---------- Shell ---------- */
let VIEW = 'home';
function langSel() {
  return '<div class="langsel" role="group" aria-label="Language">' +
    [['en', 'EN'], ['hi', 'हिंदी'], ['hinglish', 'Hinglish']].map(([l, n]) =>
      '<button class="' + (LANG === l ? 'on' : '') + '" onclick="setLang(\'' + l + '\')">' + n + '</button>').join('') + '</div>';
}
function shell(active, inner) {
  const nav = [['home', 'home', T().home], ['tests', 'tests', T().tests], ['progress', 'chart', T().progress], ['profile', 'user', T().profile]];
  app.innerHTML =
    '<header class="topbar"><div class="topbar-in">' +
      '<button class="logo" onclick="go(\'home\')"><span class="logo-mark">' + icon('cap', 21).replace('currentColor', '#fff') + '</span>MockTest</button>' +
      '<nav class="topnav">' + nav.map(([v, ic, n]) => '<button class="' + (active === v ? 'on' : '') + '" onclick="go(\'' + v + '\')">' + n + '</button>').join('') + '</nav>' +
      '<span style="margin-left:auto"></span>' + langSel() +
    '</div></header>' +
    '<main class="wrap">' + inner +
    '</main>' +
    '<nav class="bottomnav"><div class="bottomnav-in">' +
      nav.map(([v, ic, n]) => '<button class="' + (active === v ? 'on' : '') + '" onclick="go(\'' + v + '\')">' + icon(ic, 23) + n + '</button>').join('') +
    '</div></nav>';
  window.scrollTo(0, 0);
}
function go(view) {
  if (location.hash !== '#/' + view) location.hash = '#/' + view;
  else route();
}
function avatarHtml(p, size) {
  if (p && p.avatar) return '<span class="avatar"><img src="' + esc(p.avatar) + '" alt=""></span>';
  const initial = p && p.name ? p.name.trim().charAt(0).toUpperCase() : 'S';
  return '<span class="avatar">' + esc(initial) + '</span>';
}
function streakDays() {
  const attempts = pGet('attempts', []);
  const days = new Set(attempts.map(a => new Date(a.date).toDateString()));
  let streak = 0; const d = new Date();
  if (!days.has(d.toDateString())) d.setDate(d.getDate() - 1);
  while (days.has(d.toDateString())) { streak++; d.setDate(d.getDate() - 1); }
  return streak;
}

/* ---------- Onboarding ---------- */
let OB = 0;
const OB_SLIDES = [
  { icon: 'target', color: '#2563eb', soft: '#e8effc', title: 'Ace Your Exams with Realistic Mock Tests', text: 'Get exam-like practice, detailed analysis, and track your growth. Everything is free.' },
  { icon: 'chart', color: '#16a34a', soft: '#dcfce7', title: 'Analyze. Learn. Improve.', text: 'Detailed performance insights to help you focus on what matters: weak topics, accuracy and speed.' },
  { icon: 'bolt', color: '#f97316', soft: '#ffedd5', title: 'Build Real Exam Confidence', text: 'Timed tests, real pattern, real results. Hindi, English and Hinglish questions.' }
];
function viewOnboarding() {
  VIEW = 'onboarding';
  const s = OB_SLIDES[OB];
  app.innerHTML = '<div class="auth"><div class="auth-card">' +
    '<div class="onboard-art" style="background:' + s.soft + ';color:' + s.color + '">' + icon(s.icon, 64) + '</div>' +
    '<h1>' + s.title + '</h1><p class="muted">' + s.text + '</p>' +
    '<div class="dots">' + OB_SLIDES.map((_, i) => '<span class="' + (i === OB ? 'on' : '') + '"></span>').join('') + '</div>' +
    (OB < 2
      ? '<button class="btn block" onclick="OB++;viewOnboarding()">Next ' + icon('next', 18) + '</button>'
      : '<button class="btn block" onclick="finishOnboarding()">Get Started ' + icon('next', 18) + '</button>') +
    '<div style="margin-top:16px"><button class="btn2" style="border:0" onclick="finishOnboarding()">Skip</button></div>' +
    '</div></div>';
}
function finishOnboarding() { localStorage.setItem('mt_onboarded', '1'); go(currentProfile() ? 'home' : 'login'); }

/* ---------- Login ---------- */
function viewLogin() {
  VIEW = 'login';
  const existing = profiles();
  app.innerHTML = '<div class="auth"><div class="auth-card">' +
    '<div class="logo-mark" style="width:58px;height:58px;border-radius:17px;margin:0 auto">' + icon('cap', 32).replace('currentColor', '#fff') + '</div>' +
    '<h1>Welcome to MockTest</h1><p class="muted">Continue your preparation. All tests are free.</p>' +
    (SUPA_ON ? '' : '<div class="notice blue">' + T().setupPending + '</div>') +
    '<button class="google-btn" onclick="loginGoogle()">' + GOOGLE_G + T().loginGoogle + '</button>' +
    '<div class="divider">or</div>' +
    '<button class="btn blue block" onclick="loginGuest()">' + icon('user', 19) + T().guest + '</button>' +
    (SUPA_ON
      ? '<div class="divider">email login</div>' +
        '<input class="field" id="magicEmail" type="email" placeholder="you@example.com" autocomplete="email">' +
        '<button class="btn2 block" style="width:100%;margin-top:12px" onclick="loginMagicLink(document.getElementById(\'magicEmail\').value)">' + icon('mail', 18) + 'Email me a login link</button>'
      : '') +
    (existing.length
      ? '<div class="divider">saved profiles on this device</div>' +
        existing.map(p => '<button class="btn2 block" style="width:100%;margin-bottom:9px;justify-content:flex-start" onclick="pickProfile(\'' + p.id + '\')">' + avatarHtml(p) + '<span>' + esc(p.name) + '</span><span class="badge grey">' + esc(p.provider || 'guest') + '</span></button>').join('')
      : '') +
    '</div></div>';
}
function loginGuest() {
  upsertProfile({ id: 'guest', name: 'Guest', email: '', avatar: '', provider: 'guest' });
  go('home');
}
function pickProfile(id) { setCurrent(id); go('home'); }
async function logout() {
  if (SUPA_ON && supa) { try { await supa.auth.signOut(); } catch (e) { /* ignore */ } }
  localStorage.removeItem('mt_current');
  go('login');
}

/* ---------- Home ---------- */
function categoryCards() {
  return '<div class="grid cat-grid">' + CATEGORIES.map(c =>
    '<button class="cat-card ' + (CAT === c.id ? 'on' : '') + '" onclick="pickCategory(\'' + c.id + '\')">' +
      '<span class="cat-icon" style="background:' + c.soft + ';color:' + c.color + '">' + icon(c.icon, 26) + '</span>' +
      '<h3>' + c.name + '</h3><div class="muted small">' + c.sub + '</div>' +
      '<div style="margin-top:10px">' + (c.active ? '<span class="badge">' + T().free + '</span>' : '<span class="badge amber">' + T().comingSoon + '</span>') + '</div>' +
    '</button>').join('') + '</div>';
}
function pickCategory(id) {
  CAT = id; localStorage.setItem('mt_cat', id);
  go('tests');
}
function testCard(t) {
  const attempts = pGet('attempts', []).filter(a => a.testId === t.id);
  const best = attempts.length ? Math.max.apply(null, attempts.map(a => a.score)) : null;
  return '<article class="test-card">' +
    '<div class="row between"><span class="badge">' + T().free + '</span>' +
    (best !== null ? '<span class="badge blue">' + T().bestScore + ': ' + best + '</span>' : '') + '</div>' +
    '<h3>' + esc(t.title) + '</h3><div class="muted small">' + esc(t.desc) + '</div>' +
    '<div class="meta"><span>' + icon('doc', 15) + t.count + ' ' + T().questions + '</span>' +
    '<span>' + icon('clock', 15) + t.minutes + ' ' + T().min + '</span>' +
    '<span>' + icon('target', 15) + (t.type === 'daily' ? T().dailyQuiz : t.type === 'full' ? T().fullMock : t.type === 'topic' ? T().topicWise : t.type === 'pyq' ? T().pyq : T().sectional) + '</span></div>' +
    '<button class="btn block" style="margin-top:auto" onclick="openInstructions(\'' + esc(t.id) + '\')">' + icon('play', 18) + T().start + '</button>' +
    '</article>';
}
function resumeCard() {
  const prog = pGet('progress', null);
  if (!prog || !prog.qs || !prog.qs.length) return '';
  const done = prog.answers.filter(a => a >= 0).length;
  return '<div class="card" style="border-color:var(--orange)"><div class="row between">' +
    '<div><h3 style="font-size:17px;font-weight:800">' + esc(prog.title) + '</h3>' +
    '<div class="muted small">' + done + ' / ' + prog.qs.length + ' ' + T().answered + ' - ' + T().saved + '</div></div>' +
    '<button class="btn" onclick="resumeTest()">' + icon('refresh', 18) + T().resume + '</button></div></div>';
}
function viewHome() {
  VIEW = 'home';
  const p = currentProfile();
  const name = p ? p.name.split(' ')[0] : 'Student';
  const streak = streakDays();
  const daily = findTest('daily');
  const featured = testCatalogue().filter(t => ['daily', 'full', 'set4', 'set5'].indexOf(t.id) >= 0);
  shell('home',
    '<section class="hero"><h1>Hi, ' + esc(name) + '</h1><p>' + T().readyQ + ' Railway NTPC tests are live and free.</p>' +
    '<div class="row"><span class="streak">' + icon('flame', 18) + streak + ' ' + T().streak + '</span>' +
    (daily ? '<button class="btn" onclick="openInstructions(\'daily\')">' + icon('calendar', 18) + T().dailyQuiz + '</button>' : '') +
    '</div></section>' +
    resumeCard() +
    '<h2 class="section-title">' + T().categories + '</h2>' + categoryCards() +
    '<h2 class="section-title">' + T().continuePrep + '</h2>' +
    (CAT === 'railway'
      ? '<div class="grid">' + featured.map(testCard).join('') + '</div>' +
        '<div class="center" style="margin-top:20px"><button class="btn blue" onclick="go(\'tests\')">' + T().tests + ' ' + icon('next', 18) + '</button></div>'
      : '<div class="card empty"><div class="onboard-art">' + icon('clock', 40) + '</div><h3>' + T().comingSoon + '</h3><p>Tests for this category are being prepared. Railway tests are live now.</p><button class="btn blue" onclick="pickCategory(\'railway\')">Railway Tests</button></div>')
  );
}

/* ---------- Tests list ---------- */
let TYPE_FILTER = 'all';
function viewTests() {
  VIEW = 'tests';
  const types = [['all', T().all], ['full', T().fullMock], ['sectional', T().sectional], ['topic', T().topicWise], ['pyq', T().pyq], ['daily', T().dailyQuiz]];
  const tests = testCatalogue().filter(t => TYPE_FILTER === 'all' || t.type === TYPE_FILTER);
  shell('tests',
    '<h1 style="font-size:26px;font-weight:800;margin-bottom:6px">' + T().tests + '</h1>' +
    '<p class="muted" style="margin:0 0 16px">All tests are free. Pick a level and start.</p>' +
    '<div class="exam-select-row"><label for="examSelect">' + icon('target', 18) + 'Exam</label>' +
      '<select id="examSelect" class="exam-select" onchange="pickCategory(this.value)">' +
      CATEGORIES.map(c => '<option value="' + c.id + '"' + (CAT === c.id ? ' selected' : '') + '>' + c.name + ' - ' + c.sub + (c.active ? '' : ' (' + T().comingSoon + ')') + '</option>').join('') +
      '</select></div>' +
    '<div class="row" style="margin-bottom:6px"><span class="small muted" style="font-weight:700">Level:</span>' +
      ['easy', 'medium', 'hard'].map(d => '<button class="chip ' + (DIFF === d ? 'on' : '') + '" onclick="setDiff(\'' + d + '\')">' + d.charAt(0).toUpperCase() + d.slice(1) + '</button>').join('') +
    '</div>' +
    '<div class="chips">' + types.map(([id, n]) => '<button class="chip ' + (TYPE_FILTER === id ? 'on' : '') + '" onclick="TYPE_FILTER=\'' + id + '\';route()">' + n + '</button>').join('') + '</div>' +
    resumeCard() +
    (CAT !== 'railway'
      ? '<div class="card empty"><div class="onboard-art">' + icon('clock', 40) + '</div><h3>' + T().comingSoon + '</h3><p>This category opens soon. Railway is live.</p><button class="btn blue" onclick="pickCategory(\'railway\')">Railway Tests</button></div>'
      : tests.length ? '<div class="grid">' + tests.map(testCard).join('') + '</div>'
      : '<div class="card empty"><p>No tests in this filter yet.</p></div>')
  );
}
function setDiff(d) { DIFF = d; localStorage.setItem('mt_diff', d); route(); }

/* ---------- Instructions ---------- */
let PENDING_TEST = null;
function openInstructions(testId) {
  const t = findTest(testId);
  if (!t) { toast('Test not found.'); return; }
  PENDING_TEST = t;
  const back = document.createElement('div');
  back.className = 'modal-back'; back.id = 'modalBack';
  back.innerHTML = '<div class="modal" role="dialog" aria-modal="true">' +
    '<div class="row between"><h2>' + T().instructions + '</h2>' +
    '<button class="icon-btn" onclick="closeModal()" aria-label="Close">' + icon('x', 20) + '</button></div>' +
    '<div class="badge" style="margin-bottom:8px">' + T().free + '</div>' +
    '<h3 style="font-size:18px;font-weight:800;margin-bottom:8px">' + esc(t.title) + '</h3>' +
    instRow('doc', T().totalQ, t.count + ' ' + T().questions) +
    instRow('clock', T().duration, t.minutes + ' ' + T().min) +
    instRow('target', T().marking, T().markingVal) +
    (t.sections ? instRow('layers', 'Sections', t.sections.join(' + ')) : '') +
    instRow('eye', 'Language', 'Hindi / English / Hinglish, switch any time during the test') +
    instRow('flag', T().markReview, 'Use the palette to jump between questions') +
    '<div class="notice blue">' + icon('alert', 16) + ' ' + T().readCare + '</div>' +
    '<button class="btn block" onclick="startTest()">' + icon('play', 19) + T().start + '</button>' +
    '</div>';
  back.addEventListener('click', e => { if (e.target === back) closeModal(); });
  document.body.appendChild(back);
}
function instRow(ic, label, val) {
  return '<div class="inst-row"><span class="inst-icon">' + icon(ic, 20) + '</span><div><div class="small muted" style="font-weight:700">' + esc(label) + '</div><div style="font-weight:700">' + esc(val) + '</div></div></div>';
}
function closeModal() { const m = document.getElementById('modalBack'); if (m) m.remove(); }
function showModal(inner) {
  closeModal();
  const back = document.createElement('div');
  back.className = 'modal-back'; back.id = 'modalBack';
  back.innerHTML = '<div class="modal" role="dialog" aria-modal="true">' + inner + '</div>';
  back.addEventListener('click', e => { if (e.target === back) closeModal(); });
  document.body.appendChild(back);
}

/* ---------- Attempt engine ---------- */
let TEST = null;
let timerInt = null;

function prepareItems(items) {
  return items.map(it => {
    const q = it.q;
    const order = shuffle([0, 1, 2, 3]);
    const pick = a => a ? order.map(i => a[i]) : undefined;
    return {
      id: q.id, section: it.section, topic: q.topic || '', difficulty: q.difficulty || 'easy',
      q: q.q, q_en: q.q_en, q_hinglish: q.q_hinglish,
      options: pick(q.options), options_en: pick(q.options_en), options_hinglish: pick(q.options_hinglish),
      answer: order.indexOf(q.answer)
    };
  });
}
function startTest() {
  const t = PENDING_TEST;
  closeModal();
  if (!t) return;
  const items = t.build();
  if (!items.length) { toast('No questions available for this test yet.'); return; }
  TEST = {
    testId: t.id, title: t.title, minutes: t.minutes,
    qs: prepareItems(items),
    cur: 0,
    answers: new Array(items.length).fill(-1),
    marked: new Array(items.length).fill(false),
    visited: new Array(items.length).fill(false),
    timeSpent: new Array(items.length).fill(0),
    endsAt: Date.now() + t.minutes * 60000,
    startedAt: Date.now(),
    tabSwitches: 0,
    lastTick: Date.now()
  };
  TEST.visited[0] = true;
  saveProgress();
  location.hash = '#/exam';
  renderExam();
}
function resumeTest() {
  const prog = pGet('progress', null);
  if (!prog) { toast('No saved test found.'); return; }
  TEST = prog;
  TEST.lastTick = Date.now();
  location.hash = '#/exam';
  renderExam();
}
function saveProgress() { if (TEST) pSet('progress', TEST); }
function clearProgress() { localStorage.removeItem(pKey('progress')); }

function sectionsOf() {
  if (!TEST) return [];
  const seen = [];
  TEST.qs.forEach(q => { if (seen.indexOf(q.section) < 0) seen.push(q.section); });
  return seen;
}
function renderExam() {
  if (!TEST) { go('tests'); return; }
  VIEW = 'exam';
  const x = TEST.qs[TEST.cur];
  const done = TEST.answers.filter(a => a >= 0).length;
  const secs = sectionsOf();
  const bookmarks = pGet('bookmarks', []);
  const isBookmarked = bookmarks.some(b => b.id === x.id);
  const opts = qOpts(x).map((o, i) =>
    '<button class="opt ' + (TEST.answers[TEST.cur] === i ? 'sel' : '') + '" onclick="pickOption(' + i + ')">' +
    '(' + 'abcd'[i] + ') ' + esc(o) + '</button>').join('');
  const palette = TEST.qs.map((q, i) => {
    let cls = '';
    if (TEST.marked[i]) cls = 'marked' + (TEST.answers[i] >= 0 ? ' answered' : '');
    else if (TEST.answers[i] >= 0) cls = 'answered';
    else if (TEST.visited[i]) cls = 'notans';
    if (i === TEST.cur) cls += ' cur';
    return '<button class="' + cls + '" onclick="goQuestion(' + i + ')" aria-label="Question ' + (i + 1) + '">' + (i + 1) + '</button>';
  }).join('');
  const fsOn = !!document.fullscreenElement;
  app.innerHTML = '<main class="exam-wrap">' +
    '<div class="exam-head">' +
      '<button class="btn2" onclick="quitExam()">' + icon('back', 17) + T().back + '</button>' +
      '<b class="exam-title">' + esc(TEST.title) + '</b>' +
      langSel() +
      '<button class="icon-btn" onclick="toggleFullscreen()" title="' + (fsOn ? T().exitFs : T().fullscreen) + '" aria-label="' + T().fullscreen + '">' + icon(fsOn ? 'compress' : 'expand', 20) + '</button>' +
      '<span class="timer" id="timer">' + icon('clock', 17) + '<span id="timerText">--:--</span></span>' +
    '</div>' +
    (TEST.tabSwitches > 0 ? '<div class="warn-banner">' + icon('alert', 19) + '<span>' + T().tabWarn + ' (' + TEST.tabSwitches + ')</span></div>' : '') +
    '<div class="progress"><div style="width:' + (done / TEST.qs.length * 100) + '%"></div></div>' +
    (secs.length > 1
      ? '<div class="section-tabs">' + secs.map(s => {
          const first = TEST.qs.findIndex(q => q.section === s);
          const total = TEST.qs.filter(q => q.section === s).length;
          const ans = TEST.qs.filter((q, i) => q.section === s && TEST.answers[i] >= 0).length;
          return '<button class="' + (x.section === s ? 'on' : '') + '" onclick="goQuestion(' + first + ')">' + esc(s) + ' (' + ans + '/' + total + ')</button>';
        }).join('') + '</div>'
      : '') +
    '<div class="exam-grid"><section class="qcard">' +
      '<div class="row between"><div class="qnum">' + T().questions + ' ' + (TEST.cur + 1) + ' / ' + TEST.qs.length +
        (x.topic ? ' - ' + esc(topicName(x.topic)) : '') + ' - ' + T().answered + ': ' + done + '</div>' +
      '<span class="row" style="gap:8px"><button class="icon-btn ' + (isBookmarked ? 'on' : '') + '" onclick="toggleBookmark()" title="' + T().bookmarks + '" aria-label="' + T().bookmarks + '">' + icon('bookmark', 19) + '</button>' +
      '<button class="icon-btn" onclick="openReport()" title="Report question" aria-label="Report question">' + icon('flag', 19) + '</button></span></div>' +
      '<div class="qtext">' + esc(qText(x)) + '</div>' + opts +
      '<div class="exam-nav">' +
        '<button class="btn2" onclick="goQuestion(' + (TEST.cur - 1) + ')" ' + (TEST.cur === 0 ? 'disabled' : '') + '>' + icon('back', 16) + T().prev + '</button>' +
        '<button class="btn2" onclick="clearResponse()">' + icon('x', 16) + T().clear + '</button>' +
        '<button class="btn2" onclick="toggleMark()">' + icon('flag', 16) + (TEST.marked[TEST.cur] ? T().unmark : T().markReview) + '</button>' +
        '<span class="grow"></span>' +
        (TEST.cur < TEST.qs.length - 1
          ? '<button class="btn" onclick="goQuestion(' + (TEST.cur + 1) + ')">' + T().next + icon('next', 16) + '</button>'
          : '<button class="btn" onclick="confirmSubmit()">' + T().submit + '</button>') +
      '</div>' +
      '<div class="exam-nav"><span class="grow"></span><button class="btn-danger" onclick="confirmSubmit()">' + icon('check', 17) + T().submit + '</button></div>' +
    '</section>' +
    '<aside class="palette-card"><b>' + T().palette + '</b>' +
      '<div class="palette">' + palette + '</div>' +
      '<div class="legend">' +
        '<span><i style="background:var(--green);border-color:var(--green)"></i>' + T().answered + '</span>' +
        '<span><i style="background:var(--red-soft);border-color:#fca5a5"></i>' + T().notAnswered + '</span>' +
        '<span><i style="background:var(--purple);border-color:var(--purple)"></i>' + T().marked + '</span>' +
        '<span><i></i>' + T().notVisited + '</span>' +
      '</div>' +
      '<p class="small muted" style="margin:14px 0 0">' + T().saved + '</p>' +
    '</aside></div></main>';
  startTimer();
  window.scrollTo(0, 0);
}
function startTimer() {
  clearInterval(timerInt);
  const tick = () => {
    if (!TEST || VIEW !== 'exam') { clearInterval(timerInt); return; }
    const now = Date.now();
    const spent = (now - (TEST.lastTick || now)) / 1000;
    if (spent > 0 && spent < 5) TEST.timeSpent[TEST.cur] = (TEST.timeSpent[TEST.cur] || 0) + spent;
    TEST.lastTick = now;
    const left = Math.max(0, Math.floor((TEST.endsAt - now) / 1000));
    const el = document.getElementById('timerText');
    const box = document.getElementById('timer');
    if (el) el.textContent = fmtTime(left);
    if (box) box.classList.toggle('low', left < 300);
    if (left <= 0) { clearInterval(timerInt); toast(T().timeUp); finishTest(true); }
  };
  tick();
  timerInt = setInterval(tick, 1000);
}
function pickOption(i) { TEST.answers[TEST.cur] = i; saveProgress(); renderExam(); }
function clearResponse() { TEST.answers[TEST.cur] = -1; saveProgress(); renderExam(); }
function toggleMark() { TEST.marked[TEST.cur] = !TEST.marked[TEST.cur]; saveProgress(); renderExam(); }
function goQuestion(i) {
  if (!TEST || i < 0 || i >= TEST.qs.length) return;
  TEST.cur = i; TEST.visited[i] = true; TEST.lastTick = Date.now();
  saveProgress(); renderExam();
}
function quitExam() {
  saveProgress();
  clearInterval(timerInt);
  toast(T().saved);
  go('home');
}
function openReport() {
  const x = TEST.qs[TEST.cur];
  const reasons = ['Wrong answer', 'Wrong question', 'Spelling mistake', 'Duplicate question', 'Other'];
  showModal('<div class="row between"><h2>Report Question</h2>' +
    '<button class="icon-btn" onclick="closeModal()" aria-label="Close">' + icon('x', 20) + '</button></div>' +
    '<p class="muted small">' + esc(qText(x)) + '</p>' +
    '<div class="report-reasons">' + reasons.map(r =>
      '<label class="report-opt"><input type="radio" name="reportReason" value="' + r + '"> ' + r + '</label>').join('') + '</div>' +
    '<textarea class="field" id="reportNote" rows="3" placeholder="Anything else? (optional)"></textarea>' +
    '<button class="btn block" style="margin-top:14px" onclick="submitReport()">' + icon('flag', 18) + 'Send Report</button>');
}
function submitReport() {
  const x = TEST.qs[TEST.cur];
  const sel = document.querySelector('input[name="reportReason"]:checked');
  if (!sel) { toast('Please choose a reason.'); return; }
  const p = currentProfile();
  const reports = lsGet('mt_reports', []);
  reports.unshift({ id: Date.now(), qid: x.id, question: x.q_en || x.q, questionHi: x.q,
    options: x.options_en || x.options, answer: x.answer, topic: x.topic || '',
    reason: sel.value, note: document.getElementById('reportNote').value.trim(),
    by: p ? p.name : 'Guest', test: TEST.title, at: new Date().toISOString(), status: 'open' });
  lsSet('mt_reports', reports.slice(0, 500));
  closeModal();
  toast('Report sent. Thank you.');
}
function toggleBookmark() {
  const x = TEST.qs[TEST.cur];
  let list = pGet('bookmarks', []);
  if (list.some(b => b.id === x.id)) { list = list.filter(b => b.id !== x.id); toast('Bookmark removed.'); }
  else { list.unshift({ id: x.id, q: x.q, q_en: x.q_en, q_hinglish: x.q_hinglish, options: x.options, options_en: x.options_en, options_hinglish: x.options_hinglish, answer: x.answer, topic: x.topic }); toast('Bookmarked for revision.'); }
  pSet('bookmarks', list.slice(0, 300));
  renderExam();
}

/* Fullscreen: never crash, graceful fallback */
async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      const el = document.documentElement;
      const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
      if (!req) { toast(T().fsFail); return; }
      const result = req.call(el);
      if (result && typeof result.catch === 'function') await result;
    }
  } catch (e) {
    toast(T().fsFail);
  }
  if (VIEW === 'exam' && TEST) setTimeout(renderExam, 60);
}
document.addEventListener('fullscreenchange', () => {
  if (VIEW === 'exam' && TEST) renderExam();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && VIEW === 'exam' && TEST) {
    TEST.tabSwitches = (TEST.tabSwitches || 0) + 1;
    saveProgress();
  } else if (!document.hidden && VIEW === 'exam' && TEST && TEST.tabSwitches > 0) {
    renderExam();
  }
});

/* ---------- Submit and result ---------- */
function confirmSubmit() {
  const done = TEST.answers.filter(a => a >= 0).length;
  const back = document.createElement('div');
  back.className = 'modal-back'; back.id = 'modalBack';
  back.innerHTML = '<div class="modal" role="dialog" aria-modal="true">' +
    '<h2>' + T().confirmSubmit + '</h2>' +
    '<p class="muted">' + T().answered + ': <b>' + done + '</b> / ' + TEST.qs.length +
    ' - ' + T().marked + ': <b>' + TEST.marked.filter(Boolean).length + '</b>' +
    (TEST.tabSwitches ? ' - Tab switches: <b>' + TEST.tabSwitches + '</b>' : '') + '</p>' +
    '<div class="row"><button class="btn grow" onclick="closeModal();finishTest(false)">' + icon('check', 18) + T().yesSubmit + '</button>' +
    '<button class="btn2 grow" onclick="closeModal()">' + T().cancel + '</button></div></div>';
  back.addEventListener('click', e => { if (e.target === back) closeModal(); });
  document.body.appendChild(back);
}
function finishTest(auto) {
  if (!TEST) return;
  clearInterval(timerInt);
  if (document.fullscreenElement) { document.exitFullscreen().catch(() => {}); }
  let correct = 0, wrong = 0, skipped = 0;
  const wrongQs = [];
  TEST.qs.forEach((x, i) => {
    if (TEST.answers[i] < 0) skipped++;
    else if (TEST.answers[i] === x.answer) correct++;
    else { wrong++; wrongQs.push(x); }
  });
  const score = Math.round((correct - wrong / 3) * 100) / 100;
  const accuracy = (correct + wrong) ? Math.round(correct / (correct + wrong) * 100) : 0;
  const attempt = {
    id: Date.now(), testId: TEST.testId, title: TEST.title, date: Date.now(),
    score, total: TEST.qs.length, correct, wrong, skipped, accuracy,
    tabSwitches: TEST.tabSwitches || 0,
    qs: TEST.qs, answers: TEST.answers, timeSpent: TEST.timeSpent
  };
  const attempts = pGet('attempts', []);
  attempts.unshift(attempt);
  pSet('attempts', attempts.slice(0, 60));
  // wrong-question bank for revision
  const oldWrong = pGet('wrong', []);
  const seen = new Set(wrongQs.map(q => q.id));
  pSet('wrong', wrongQs.concat(oldWrong.filter(q => !seen.has(q.id))).slice(0, 300));
  clearProgress();
  TEST = null;
  pushScoreOnline(attempt);
  location.hash = '#/result/' + attempt.id;
  viewResult(attempt.id);
}
function analysisBars(attempt, keyFn) {
  const map = {};
  attempt.qs.forEach((x, i) => {
    const k = keyFn(x);
    if (!k) return;
    if (!map[k]) map[k] = { total: 0, correct: 0, attempted: 0 };
    map[k].total++;
    if (attempt.answers[i] >= 0) { map[k].attempted++; if (attempt.answers[i] === x.answer) map[k].correct++; }
  });
  return Object.keys(map).map(k => {
    const m = map[k];
    const pct = m.attempted ? Math.round(m.correct / m.attempted * 100) : 0;
    return { name: k, pct, correct: m.correct, total: m.total, attempted: m.attempted };
  }).sort((a, b) => b.pct - a.pct);
}
function barsHtml(rows) {
  if (!rows.length) return '<p class="muted small">No data yet.</p>';
  return rows.map(r =>
    '<div class="bar-row"><span>' + esc(r.name) + '</span>' +
    '<span class="bar"><div class="' + (r.pct >= 70 ? 'good' : r.pct < 40 ? 'weak' : '') + '" style="width:' + r.pct + '%"></div></span>' +
    '<b>' + r.pct + '%</b></div>').join('');
}
function viewResult(id) {
  VIEW = 'result';
  const attempt = pGet('attempts', []).find(a => String(a.id) === String(id)) || pGet('attempts', [])[0];
  if (!attempt) { go('tests'); return; }
  const all = pGet('attempts', []);
  const better = all.filter(a => a.score > attempt.score).length;
  const rank = better + 1;
  const percentile = all.length > 1 ? Math.round((all.length - rank) / (all.length - 1) * 100) : 100;
  const pct = Math.max(0, Math.min(100, Math.round(attempt.score / attempt.total * 100)));
  const circ = 2 * Math.PI * 60;
  const sectionRows = analysisBars(attempt, x => x.section);
  const topicRows = analysisBars(attempt, x => topicName(x.topic));
  const avgTime = attempt.timeSpent && attempt.timeSpent.length
    ? Math.round(attempt.timeSpent.reduce((a, b) => a + b, 0) / attempt.total) : 0;
  shell('progress',
    '<div class="row between"><h1 style="font-size:25px;font-weight:800">' + T().result + '</h1>' + langSel() + '</div>' +
    '<p class="muted">' + esc(attempt.title) + ' - ' + fmtDate(attempt.date) + '</p>' +
    '<section class="card"><div class="score-ring">' +
      '<div class="ring"><svg width="140" height="140" viewBox="0 0 140 140">' +
        '<circle cx="70" cy="70" r="60" fill="none" stroke="#e6ecf5" stroke-width="13"/>' +
        '<circle cx="70" cy="70" r="60" fill="none" stroke="' + (pct >= 60 ? '#16a34a' : pct >= 40 ? '#f97316' : '#dc2626') + '" stroke-width="13" stroke-linecap="round" stroke-dasharray="' + circ + '" stroke-dashoffset="' + (circ * (1 - pct / 100)) + '"/></svg>' +
        '<div class="ring-mid"><b>' + pct + '%</b><span>' + T().score + '</span></div></div>' +
      '<div class="grow"><h2 style="font-size:30px;font-weight:800">' + attempt.score + ' <span class="muted" style="font-size:17px">/ ' + attempt.total + '</span></h2>' +
      '<div class="row" style="margin-top:8px"><span class="badge blue">' + T().rank + ' #' + rank + ' (this device)</span>' +
      '<span class="badge">' + T().percentile + ' ' + percentile + '</span>' +
      (attempt.tabSwitches ? '<span class="badge red">Tab switches: ' + attempt.tabSwitches + '</span>' : '') + '</div></div>' +
    '</div>' +
    '<div class="stat-grid">' +
      '<div class="stat"><b style="color:var(--green)">' + attempt.correct + '</b><span>' + T().correct + '</span></div>' +
      '<div class="stat"><b style="color:var(--red)">' + attempt.wrong + '</b><span>' + T().wrong + '</span></div>' +
      '<div class="stat"><b>' + attempt.skipped + '</b><span>' + T().skipped + '</span></div>' +
      '<div class="stat"><b>' + attempt.accuracy + '%</b><span>' + T().accuracy + '</span></div>' +
      '<div class="stat"><b>' + avgTime + 's</b><span>Avg time / question</span></div>' +
    '</div>' +
    '<div class="row"><button class="btn" onclick="document.getElementById(\'solutions\').scrollIntoView({behavior:\'smooth\'})">' + icon('eye', 18) + T().viewSolutions + '</button>' +
    '<button class="btn2" onclick="practiceWrong()">' + icon('refresh', 17) + T().practiceWrong + '</button>' +
    '<button class="btn2" onclick="shareResult(' + attempt.id + ')">' + icon('share', 17) + T().share + '</button>' +
    '<button class="btn2" onclick="go(\'home\')">' + icon('home', 17) + T().home + '</button></div>' +
    '</section>' +
    '<section class="card"><h2 style="font-size:18px;font-weight:800;margin-bottom:8px">Section-wise Analysis</h2>' + barsHtml(sectionRows) + '</section>' +
    '<section class="card"><h2 style="font-size:18px;font-weight:800;margin-bottom:8px">Topic-wise Analysis</h2>' + barsHtml(topicRows) + '</section>' +
    '<h2 class="section-title" id="solutions">' + T().solutions + '</h2>' +
    attempt.qs.map((x, i) => reviewHtml(x, attempt.answers[i], i, attempt.timeSpent ? attempt.timeSpent[i] : 0)).join('')
  );
}
function reviewHtml(x, given, i, spent) {
  const ok = given === x.answer;
  const bookmarks = pGet('bookmarks', []);
  const isB = bookmarks.some(b => b.id === x.id);
  return '<article class="review-q">' +
    '<div class="row between"><div class="qnum">Q' + (i + 1) + (x.topic ? ' - ' + esc(topicName(x.topic)) : '') +
    (spent ? ' - ' + Math.round(spent) + 's' : '') + '</div>' +
    '<button class="icon-btn ' + (isB ? 'on' : '') + '" onclick="bookmarkFromReview(\'' + x.id + '\')" aria-label="Bookmark">' + icon('bookmark', 18) + '</button></div>' +
    '<div style="font-weight:700;margin-bottom:8px">' + esc(qText(x)) + '</div>' +
    (given < 0
      ? '<div class="ans bad">' + T().skipped + '</div>'
      : '<div class="ans ' + (ok ? 'good' : 'bad') + '">' + (ok ? T().correct : T().wrong) + ': (' + 'abcd'[given] + ') ' + esc(qOpts(x)[given]) + '</div>') +
    (ok ? '' : '<div class="ans good">' + T().correct + ': (' + 'abcd'[x.answer] + ') ' + esc(qOpts(x)[x.answer]) + '</div>') +
    '</article>';
}
function bookmarkFromReview(id) {
  const q = BANK.find(x => x.id === id);
  let list = pGet('bookmarks', []);
  if (list.some(b => b.id === id)) list = list.filter(b => b.id !== id);
  else if (q) list.unshift({ id: q.id, q: q.q, q_en: q.q_en, q_hinglish: q.q_hinglish, options: q.options, options_en: q.options_en, options_hinglish: q.options_hinglish, answer: q.answer, topic: q.topic });
  pSet('bookmarks', list.slice(0, 300));
  route();
}
async function shareResult(id) {
  const a = pGet('attempts', []).find(x => x.id === id);
  if (!a) return;
  const text = 'I scored ' + a.score + '/' + a.total + ' in ' + a.title + ' on MockTest. Accuracy ' + a.accuracy + '%. Try free mock tests: ' + location.href.split('#')[0];
  try {
    if (navigator.share) await navigator.share({ title: 'MockTest Result', text });
    else { await navigator.clipboard.writeText(text); toast('Result copied. Share it anywhere.'); }
  } catch (e) { /* user cancelled */ }
}
function practiceWrong() {
  const wrong = pGet('wrong', []);
  if (!wrong.length) { toast('No wrong questions saved yet.'); return; }
  TEST = {
    testId: 'wrong', title: T().reviseWrong, minutes: Math.max(10, wrong.length),
    qs: prepareItems(shuffle(wrong).slice(0, 50).map(q => ({ q, section: T().reviseWrong }))),
    cur: 0, answers: [], marked: [], visited: [], timeSpent: [],
    endsAt: Date.now() + Math.max(10, wrong.length) * 60000, startedAt: Date.now(), tabSwitches: 0, lastTick: Date.now()
  };
  TEST.answers = new Array(TEST.qs.length).fill(-1);
  TEST.marked = new Array(TEST.qs.length).fill(false);
  TEST.visited = new Array(TEST.qs.length).fill(false);
  TEST.timeSpent = new Array(TEST.qs.length).fill(0);
  TEST.visited[0] = true;
  saveProgress();
  location.hash = '#/exam';
  renderExam();
}

/* ---------- Progress, leaderboard, history ---------- */
function topicStats() {
  const map = {};
  pGet('attempts', []).forEach(a => a.qs.forEach((x, i) => {
    const t = topicName(x.topic) || 'General';
    if (!map[t]) map[t] = { total: 0, correct: 0 };
    if (a.answers[i] >= 0) { map[t].total++; if (a.answers[i] === x.answer) map[t].correct++; }
  }));
  return Object.keys(map).filter(t => map[t].total >= 3)
    .map(t => ({ name: t, pct: Math.round(map[t].correct / map[t].total * 100), total: map[t].total }))
    .sort((a, b) => a.pct - b.pct);
}
function trendChart(attempts) {
  const data = attempts.slice(0, 10).reverse();
  if (data.length < 2) return '<p class="muted small">Attempt at least 2 tests to see your score trend.</p>';
  const w = 640, h = 190, pad = 34;
  const max = Math.max.apply(null, data.map(a => a.total)) || 100;
  const pts = data.map((a, i) => [
    pad + i * (w - pad * 2) / (data.length - 1),
    h - pad - Math.max(0, a.score) / max * (h - pad * 2)
  ]);
  const line = pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" style="width:100%;height:auto" role="img" aria-label="Score trend">' +
    '<line x1="' + pad + '" y1="' + (h - pad) + '" x2="' + (w - pad) + '" y2="' + (h - pad) + '" stroke="#e2e8f0" stroke-width="2"/>' +
    '<polyline points="' + line + '" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    pts.map((p, i) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5.5" fill="#f97316" stroke="#fff" stroke-width="2"/>' +
      '<text x="' + p[0] + '" y="' + (h - 10) + '" text-anchor="middle" font-size="12" fill="#64748b">T' + (i + 1) + '</text>' +
      '<text x="' + p[0] + '" y="' + (p[1] - 12) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f1e3d">' + data[i].score + '</text>').join('') +
    '</svg>';
}
function viewProgress() {
  VIEW = 'progress';
  const attempts = pGet('attempts', []);
  const topics = topicStats();
  const weak = topics.slice(0, 5);
  const strong = topics.slice(-5).reverse();
  const best = attempts.length ? Math.max.apply(null, attempts.map(a => a.score)) : 0;
  const avgAcc = attempts.length ? Math.round(attempts.reduce((s, a) => s + a.accuracy, 0) / attempts.length) : 0;
  shell('progress',
    '<h1 style="font-size:26px;font-weight:800;margin-bottom:16px">' + T().progress + '</h1>' +
    '<div class="stat-grid">' +
      '<div class="stat"><b>' + attempts.length + '</b><span>' + T().testsTaken + '</span></div>' +
      '<div class="stat"><b>' + best + '</b><span>' + T().bestScore + '</span></div>' +
      '<div class="stat"><b>' + avgAcc + '%</b><span>' + T().accuracy + '</span></div>' +
      '<div class="stat"><b>' + streakDays() + '</b><span>' + T().streak + '</span></div>' +
    '</div>' +
    '<section class="card"><h2 style="font-size:18px;font-weight:800;margin-bottom:10px">Score Trend</h2>' + trendChart(attempts) + '</section>' +
    '<div class="grid2">' +
      '<section class="card"><h2 style="font-size:17px;font-weight:800;margin-bottom:8px">' + T().weak + '</h2>' +
        (weak.length ? barsHtml(weak) : '<p class="muted small">Attempt more tests to find weak topics.</p>') + '</section>' +
      '<section class="card"><h2 style="font-size:17px;font-weight:800;margin-bottom:8px">' + T().strong + '</h2>' +
        (strong.length ? barsHtml(strong) : '<p class="muted small">Your strong topics will appear here.</p>') + '</section>' +
    '</div>' +
    '<div class="row"><button class="btn2" onclick="go(\'leaderboard\')">' + icon('trophy', 18) + T().leaderboard + '</button>' +
    '<button class="btn2" onclick="go(\'history\')">' + icon('history', 18) + T().history + '</button>' +
    '<button class="btn2" onclick="practiceWrong()">' + icon('refresh', 18) + T().reviseWrong + ' (' + pGet('wrong', []).length + ')</button></div>'
  );
}
function localLeaderboard() {
  return profiles().map(p => {
    const attempts = lsGet('mt_attempts_' + p.id, []);
    if (!attempts.length) return null;
    const best = Math.max.apply(null, attempts.map(a => a.score));
    const avg = Math.round(attempts.reduce((s, a) => s + a.score, 0) / attempts.length * 10) / 10;
    return { name: p.name, avatar: p.avatar, best, avg, tests: attempts.length };
  }).filter(Boolean).sort((a, b) => b.best - a.best || b.avg - a.avg);
}
async function viewLeaderboard() {
  VIEW = 'leaderboard';
  const local = localLeaderboard();
  shell('progress',
    '<div class="row"><button class="icon-btn" onclick="go(\'progress\')" aria-label="Back">' + icon('back', 20) + '</button>' +
    '<h1 style="font-size:25px;font-weight:800">' + T().leaderboard + '</h1></div>' +
    '<p class="muted">' + (SUPA_ON ? 'All-India leaderboard from online scores.' : 'Profiles on this device. Online all-India rank activates after Supabase setup.') + '</p>' +
    '<section class="card" id="lbCard">' +
    (local.length ? local.map((r, i) =>
      '<div class="list-row"><span class="rank-num ' + (i < 3 ? 'top' : '') + '">' + (i + 1) + '</span>' + avatarHtml(r) +
      '<div class="grow"><b>' + esc(r.name) + '</b><div class="muted small">' + r.tests + ' tests - avg ' + r.avg + '</div></div>' +
      '<b style="font-size:19px">' + r.best + '</b></div>').join('')
      : '<div class="empty"><p>' + T().noTests + '</p></div>') +
    '</section>'
  );
  if (SUPA_ON) {
    const online = await fetchOnlineLeaderboard();
    const card = document.getElementById('lbCard');
    if (online && online.length && card && VIEW === 'leaderboard') {
      card.innerHTML = online.map((r, i) =>
        '<div class="list-row"><span class="rank-num ' + (i < 3 ? 'top' : '') + '">' + (i + 1) + '</span>' + avatarHtml({ name: r.user_name }) +
        '<div class="grow"><b>' + esc(r.user_name) + '</b><div class="muted small">' + esc(r.test_title || '') + ' - ' + r.accuracy + '% accuracy</div></div>' +
        '<b style="font-size:19px">' + r.score + '<span class="muted small">/' + r.total + '</span></b></div>').join('');
    }
  }
}
function viewHistory() {
  VIEW = 'history';
  const attempts = pGet('attempts', []);
  shell('progress',
    '<div class="row"><button class="icon-btn" onclick="go(\'progress\')" aria-label="Back">' + icon('back', 20) + '</button>' +
    '<h1 style="font-size:25px;font-weight:800">' + T().history + '</h1></div>' +
    '<section class="card" style="margin-top:16px">' +
    (attempts.length ? attempts.map(a =>
      '<div class="list-row"><span class="rank-num">' + icon('doc', 19) + '</span>' +
      '<div class="grow"><b>' + esc(a.title) + '</b><div class="muted small">' + fmtDate(a.date) + ' - ' + a.accuracy + '% ' + T().accuracy + '</div></div>' +
      '<b>' + a.score + '/' + a.total + '</b>' +
      '<button class="small-btn" onclick="location.hash=\'#/result/' + a.id + '\'">' + T().result + '</button>' +
      (findTest(a.testId) ? '<button class="small-btn" onclick="openInstructions(\'' + esc(a.testId) + '\')">' + T().reattempt + '</button>' : '') +
      '</div>').join('')
      : '<div class="empty"><p>' + T().noTests + '</p><button class="btn" onclick="go(\'tests\')">' + T().tests + '</button></div>') +
    '</section>'
  );
}
function viewBookmarks() {
  VIEW = 'bookmarks';
  const list = pGet('bookmarks', []);
  shell('profile',
    '<div class="row"><button class="icon-btn" onclick="go(\'profile\')" aria-label="Back">' + icon('back', 20) + '</button>' +
    '<h1 style="font-size:25px;font-weight:800">' + T().bookmarks + ' (' + list.length + ')</h1></div>' +
    '<div style="margin-top:16px">' +
    (list.length ? list.map((x, i) => reviewHtml(x, x.answer, i, 0)).join('')
      : '<div class="card empty"><div class="onboard-art">' + icon('bookmark', 38) + '</div><p>Bookmark questions during a test to revise them here.</p></div>') +
    '</div>'
  );
}

/* ---------- Profile ---------- */
function viewProfile() {
  VIEW = 'profile';
  const p = currentProfile();
  if (!p) { go('login'); return; }
  const attempts = pGet('attempts', []);
  shell('profile',
    '<h1 style="font-size:26px;font-weight:800;margin-bottom:16px">' + T().profile + '</h1>' +
    '<section class="card"><div class="row">' + avatarHtml(p) +
      '<div class="grow"><h2 style="font-size:20px;font-weight:800">' + esc(p.name) + '</h2>' +
      '<div class="muted small">' + esc(p.email || (p.provider === 'google' ? 'Google account' : 'Guest profile on this device')) + '</div></div>' +
      '<span class="badge">' + T().free + '</span></div>' +
      '<div class="stat-grid"><div class="stat"><b>' + attempts.length + '</b><span>' + T().testsTaken + '</span></div>' +
      '<div class="stat"><b>' + streakDays() + '</b><span>' + T().streak + '</span></div>' +
      '<div class="stat"><b>' + pGet('bookmarks', []).length + '</b><span>' + T().bookmarks + '</span></div></div>' +
    '</section>' +
    '<section class="card">' +
      profileRow('tests', T().history, "go('history')") +
      profileRow('bookmark', T().bookmarks, "go('bookmarks')") +
      profileRow('trophy', T().leaderboard, "go('leaderboard')") +
      profileRow('refresh', T().reviseWrong, 'practiceWrong()') +
    '</section>' +
    '<button class="btn2 block" style="width:100%;color:var(--red)" onclick="logout()">' + icon('logout', 18) + T().logout + '</button>'
  );
}
function profileRow(ic, label, onclick) {
  return '<button class="list-row" style="width:100%;background:none;border:0;border-bottom:1px solid var(--line);text-align:left;font-size:16px" onclick="' + onclick + '">' +
    '<span class="inst-icon">' + icon(ic, 20) + '</span><span class="grow" style="font-weight:700">' + label + '</span>' + icon('next', 18) + '</button>';
}

/* ---------- Admin ---------- */
let ADMIN_TAB = 'questions';
let ADMIN_Q = '';
function adminAuthed() { return sessionStorage.getItem('mt_admin') === '1'; }
function viewAdmin() {
  VIEW = 'admin';
  if (!adminAuthed()) {
    app.innerHTML = '<div class="auth"><div class="auth-card">' +
      '<div class="onboard-art">' + icon('lock', 52) + '</div>' +
      '<h1>' + T().admin + '</h1><p class="muted">Enter the admin passcode for this device.</p>' +
      '<input class="field" id="adminPass" type="password" placeholder="Passcode" autocomplete="current-password">' +
      '<button class="btn blue block" style="margin-top:14px" onclick="adminLogin()">Unlock Admin</button>' +
      '<div class="notice">Default passcode is <b>admin123</b>. Change it after first login from the Reports tab. This gate protects this device only; real admin security comes with Supabase roles.</div>' +
      '<button class="btn2" style="border:0" onclick="go(\'home\')">' + T().back + '</button>' +
      '</div></div>';
    return;
  }
  const tabs = [['questions', 'Question Bank'], ['add', 'Add Question'], ['csv', 'CSV Upload'], ['tests', 'Create Test'], ['users', 'Users'], ['qreports', 'Reported Questions'], ['reports', 'Reports']];
  let body = '';
  if (ADMIN_TAB === 'questions') body = adminQuestions();
  else if (ADMIN_TAB === 'add') body = adminAddForm();
  else if (ADMIN_TAB === 'csv') body = adminCsv();
  else if (ADMIN_TAB === 'tests') body = adminTests();
  else if (ADMIN_TAB === 'users') body = adminUsers();
  else if (ADMIN_TAB === 'qreports') body = adminQReports();
  else body = adminReports();
  shell('profile',
    '<div class="row between"><h1 style="font-size:25px;font-weight:800">' + T().admin + '</h1>' +
    '<button class="btn2" onclick="sessionStorage.removeItem(\'mt_admin\');route()">' + icon('lock', 16) + 'Lock</button></div>' +
    '<p class="muted">Changes save on this device as an overlay on the seed bank. All tests stay free.</p>' +
    '<div class="admin-tabs">' + tabs.map(([id, n]) => '<button class="' + (ADMIN_TAB === id ? 'on' : '') + '" onclick="ADMIN_TAB=\'' + id + '\';route()">' + n + '</button>').join('') + '</div>' +
    body
  );
}
function adminLogin() {
  const val = document.getElementById('adminPass').value;
  const saved = localStorage.getItem('mt_admin_pass') || 'admin123';
  if (val === saved) { sessionStorage.setItem('mt_admin', '1'); route(); }
  else toast('Wrong passcode.');
}
function adminQuestions() {
  const q = ADMIN_Q.toLowerCase();
  const rows = BANK.filter(x => !q || (x.q + ' ' + (x.q_en || '') + ' ' + (x.topic || '')).toLowerCase().indexOf(q) >= 0).slice(0, 60);
  return '<section class="card"><div class="row"><div class="grow" style="position:relative">' +
    '<input class="field" placeholder="' + T().search + ' (' + BANK.length + ' total)" value="' + esc(ADMIN_Q) + '" oninput="ADMIN_Q=this.value;clearTimeout(window._aq);window._aq=setTimeout(route,350)"></div></div>' +
    '<div class="table-scroll"><table><thead><tr><th>Question</th><th>Topic</th><th>Level</th><th>Answer</th><th></th></tr></thead><tbody>' +
    rows.map(x => '<tr><td>' + esc(x.q_en || x.q) + '</td><td>' + esc(topicName(x.topic)) + '</td><td><span class="badge grey">' + esc(x.difficulty || 'easy') + '</span></td>' +
      '<td>' + esc((x.options_en || x.options)[x.answer]) + '</td>' +
      '<td><div class="row" style="flex-wrap:nowrap"><button class="small-btn" onclick="adminEdit(\'' + x.id + '\')">' + icon('edit', 14) + 'Edit</button>' +
      '<button class="small-btn danger" onclick="adminDelete(\'' + x.id + '\')">' + icon('trash', 14) + 'Delete</button></div></td></tr>').join('') +
    '</tbody></table></div><p class="small muted">Showing first ' + rows.length + ' matches.</p></section>';
}
let EDIT_ID = null;
function adminEdit(id) { EDIT_ID = id; ADMIN_TAB = 'add'; route(); }
function adminDelete(id) {
  if (!confirm('Delete this question from the bank on this device?')) return;
  const custom = lsGet('mt_custom_questions', []);
  if (custom.some(q => q.id === id)) lsSet('mt_custom_questions', custom.filter(q => q.id !== id));
  else { const del = lsGet('mt_deleted_ids', []); del.push(id); lsSet('mt_deleted_ids', del); }
  buildBank(); toast('Question deleted.'); route();
}
function adminAddForm() {
  const x = EDIT_ID ? BANK.find(q => q.id === EDIT_ID) : null;
  const v = (a, b) => esc(x ? (x[a] || b || '') : (b || ''));
  const opt = i => esc(x ? ((x.options_en || x.options)[i] || '') : '');
  return '<section class="card"><h2 style="font-size:18px;font-weight:800">' + (x ? 'Edit Question' : 'Add Question') + '</h2>' +
    '<label class="flabel">Question (Hindi)</label><textarea class="field" id="aq_hi">' + v('q') + '</textarea>' +
    '<label class="flabel">Question (English)</label><textarea class="field" id="aq_en">' + v('q_en') + '</textarea>' +
    '<label class="flabel">Question (Hinglish, optional)</label><textarea class="field" id="aq_hing">' + v('q_hinglish') + '</textarea>' +
    '<div class="form-grid">' +
    [0, 1, 2, 3].map(i => '<div><label class="flabel">Option ' + 'ABCD'[i] + ' (English)</label><input class="field" id="ao_' + i + '" value="' + opt(i) + '"></div>').join('') +
    '</div>' +
    '<div class="form-grid"><div><label class="flabel">Correct option</label><select class="field" id="a_ans">' +
      [0, 1, 2, 3].map(i => '<option value="' + i + '"' + (x && x.answer === i ? ' selected' : '') + '>' + 'ABCD'[i] + '</option>').join('') + '</select></div>' +
    '<div><label class="flabel">Topic</label><input class="field" id="a_topic" value="' + v('topic', 'विज्ञान') + '"></div>' +
    '<div><label class="flabel">Difficulty</label><select class="field" id="a_diff">' +
      ['easy', 'medium', 'hard'].map(d => '<option' + (x && x.difficulty === d ? ' selected' : '') + '>' + d + '</option>').join('') + '</select></div></div>' +
    '<div class="row" style="margin-top:18px"><button class="btn" onclick="adminSaveQuestion()">' + icon('check', 17) + 'Save Question</button>' +
    (x ? '<button class="btn2" onclick="EDIT_ID=null;route()">Cancel Edit</button>' : '') + '</div></section>';
}
function adminSaveQuestion() {
  const g = id => document.getElementById(id).value.trim();
  const qHi = g('aq_hi'), qEn = g('aq_en');
  const opts = [0, 1, 2, 3].map(i => g('ao_' + i));
  if ((!qHi && !qEn) || opts.some(o => !o)) { toast('Fill the question and all four options.'); return; }
  const data = {
    q: qHi || qEn, q_en: qEn || qHi, q_hinglish: g('aq_hing') || qEn || qHi,
    options: opts, options_en: opts, options_hinglish: opts,
    answer: parseInt(g('a_ans'), 10), topic: g('a_topic') || 'General', difficulty: g('a_diff')
  };
  if (EDIT_ID) {
    const custom = lsGet('mt_custom_questions', []);
    const ci = custom.findIndex(q => q.id === EDIT_ID);
    if (ci >= 0) { custom[ci] = Object.assign({}, custom[ci], data); lsSet('mt_custom_questions', custom); }
    else { const edits = lsGet('mt_edits', {}); edits[EDIT_ID] = data; lsSet('mt_edits', edits); }
    EDIT_ID = null;
  } else {
    const custom = lsGet('mt_custom_questions', []);
    custom.unshift(Object.assign({ id: 'c' + Date.now() }, data));
    lsSet('mt_custom_questions', custom);
  }
  buildBank(); toast('Question saved.'); ADMIN_TAB = 'questions'; route();
}
function adminCsv() {
  return '<section class="card"><h2 style="font-size:18px;font-weight:800">Bulk Upload via CSV</h2>' +
    '<p class="muted small">Columns: question_hi, question_en, option_a, option_b, option_c, option_d, answer (A/B/C/D or 0-3), topic, difficulty. First row can be a header.</p>' +
    '<input class="field" type="file" id="csvFile" accept=".csv,text/csv">' +
    '<label class="flabel">Or paste CSV text</label><textarea class="field" id="csvText" style="min-height:130px" placeholder="question_hi,question_en,option_a,option_b,option_c,option_d,answer,topic,difficulty"></textarea>' +
    '<button class="btn" style="margin-top:14px" onclick="adminImportCsv()">' + icon('upload', 17) + 'Import Questions</button>' +
    '<p class="small muted" id="csvResult"></p></section>';
}
function parseCsv(text) {
  const rows = []; let row = [], cell = '', inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') inQ = false;
      else cell += c;
    } else if (c === '"') inQ = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(c => c.trim()));
}
async function adminImportCsv() {
  let text = document.getElementById('csvText').value;
  const file = document.getElementById('csvFile').files[0];
  if (file) text = await file.text();
  if (!text.trim()) { toast('Choose a CSV file or paste CSV text.'); return; }
  const rows = parseCsv(text);
  const custom = lsGet('mt_custom_questions', []);
  let added = 0, skipped = 0;
  rows.forEach((r, idx) => {
    if (idx === 0 && /question/i.test(r[0] || '')) return;
    if (r.length < 7) { skipped++; return; }
    const ansRaw = String(r[6]).trim().toUpperCase();
    const ans = 'ABCD'.indexOf(ansRaw) >= 0 ? 'ABCD'.indexOf(ansRaw) : parseInt(ansRaw, 10);
    const opts = [r[2], r[3], r[4], r[5]].map(s => String(s || '').trim());
    if (!(ans >= 0 && ans <= 3) || opts.some(o => !o) || !(r[0] || r[1])) { skipped++; return; }
    custom.unshift({
      id: 'c' + Date.now() + '_' + idx,
      q: String(r[0] || r[1]).trim(), q_en: String(r[1] || r[0]).trim(), q_hinglish: String(r[1] || r[0]).trim(),
      options: opts, options_en: opts, options_hinglish: opts,
      answer: ans, topic: String(r[7] || 'General').trim(),
      difficulty: ['easy', 'medium', 'hard'].indexOf(String(r[8] || '').trim().toLowerCase()) >= 0 ? String(r[8]).trim().toLowerCase() : 'easy'
    });
    added++;
  });
  lsSet('mt_custom_questions', custom);
  buildBank();
  document.getElementById('csvResult').textContent = 'Imported ' + added + ' questions. Skipped ' + skipped + ' rows.';
  toast('Imported ' + added + ' questions.');
}
function adminTests() {
  const custom = lsGet('mt_custom_tests', []);
  const topics = [...new Set(BANK.map(q => q.topic).filter(Boolean))];
  return '<section class="card"><h2 style="font-size:18px;font-weight:800">Create Test from Question Bank</h2>' +
    '<label class="flabel">Test title</label><input class="field" id="ct_title" placeholder="e.g. Railway GA Special Test">' +
    '<div class="form-grid"><div><label class="flabel">Topic</label><select class="field" id="ct_topic"><option value="">All topics</option>' +
      topics.map(t => '<option value="' + esc(t) + '">' + esc(topicName(t)) + '</option>').join('') + '</select></div>' +
    '<div><label class="flabel">Difficulty</label><select class="field" id="ct_diff"><option value="">All levels</option><option>easy</option><option>medium</option><option>hard</option></select></div>' +
    '<div><label class="flabel">Question count</label><input class="field" id="ct_count" type="number" value="25" min="5" max="200"></div>' +
    '<div><label class="flabel">Minutes</label><input class="field" id="ct_minutes" type="number" value="30" min="5" max="300"></div></div>' +
    '<p class="small muted">Every test is published free. Paid tests are not part of Phase 1.</p>' +
    '<button class="btn" onclick="adminCreateTest()">' + icon('plus', 17) + 'Create Free Test</button></section>' +
    '<section class="card"><h2 style="font-size:18px;font-weight:800;margin-bottom:8px">Custom Tests (' + custom.length + ')</h2>' +
    (custom.length ? custom.map(t => '<div class="list-row"><div class="grow"><b>' + esc(t.title) + '</b><div class="muted small">' + t.questionIds.length + ' questions - ' + t.minutes + ' min</div></div><span class="badge">' + T().free + '</span>' +
      '<button class="small-btn danger" onclick="adminDeleteTest(\'' + t.id + '\')">Delete</button></div>').join('')
      : '<p class="muted small">No custom tests yet.</p>') + '</section>';
}
function adminCreateTest() {
  const title = document.getElementById('ct_title').value.trim();
  if (!title) { toast('Enter a test title.'); return; }
  const topic = document.getElementById('ct_topic').value;
  const diff = document.getElementById('ct_diff').value;
  const count = Math.max(5, parseInt(document.getElementById('ct_count').value, 10) || 25);
  const minutes = Math.max(5, parseInt(document.getElementById('ct_minutes').value, 10) || 30);
  let pool = BANK.filter(q => (!topic || q.topic === topic) && (!diff || (q.difficulty || 'easy') === diff));
  if (pool.length < 5) { toast('Only ' + pool.length + ' questions match. Widen the filters.'); return; }
  const ids = shuffle(pool).slice(0, count).map(q => q.id);
  const custom = lsGet('mt_custom_tests', []);
  custom.unshift({ id: 'ct' + Date.now(), title, desc: 'Custom test by admin.', type: 'sectional', minutes, questionIds: ids });
  lsSet('mt_custom_tests', custom);
  toast('Free test created with ' + ids.length + ' questions.');
  route();
}
function adminDeleteTest(id) {
  lsSet('mt_custom_tests', lsGet('mt_custom_tests', []).filter(t => t.id !== id));
  toast('Test deleted.'); route();
}
function adminUsers() {
  const list = profiles();
  return '<section class="card"><h2 style="font-size:18px;font-weight:800;margin-bottom:8px">Users on this device (' + list.length + ')</h2>' +
    (list.length ? list.map(p => {
      const attempts = lsGet('mt_attempts_' + p.id, []);
      return '<div class="list-row">' + avatarHtml(p) + '<div class="grow"><b>' + esc(p.name) + '</b>' +
        '<div class="muted small">' + esc(p.email || p.provider || 'guest') + ' - ' + attempts.length + ' attempts</div></div>' +
        '<button class="small-btn danger" onclick="adminRemoveUser(\'' + p.id + '\')">Remove</button></div>';
    }).join('') : '<p class="muted small">No profiles yet.</p>') +
    '<p class="small muted">Online user management activates with the separate Supabase project.</p></section>';
}
function adminRemoveUser(id) {
  if (!confirm('Remove this profile and its local data from this device?')) return;
  saveProfiles(profiles().filter(p => p.id !== id));
  ['attempts', 'progress', 'bookmarks', 'wrong'].forEach(k => localStorage.removeItem('mt_' + k + '_' + id));
  toast('Profile removed.'); route();
}
function adminQReports() {
  const reports = lsGet('mt_reports', []);
  if (!reports.length) return '<section class="card empty"><div class="onboard-art">' + icon('flag', 40) + '</div><h3>No reported questions</h3><p>When a student reports a question during a test, it will appear here.</p></section>';
  return '<section class="card"><h2 style="font-size:19px;font-weight:800;margin-bottom:12px">Reported Questions (' + reports.length + ')</h2>' +
    reports.map(r =>
      '<div class="report-card"><div class="row between"><span class="badge ' + (r.status === 'open' ? 'amber' : '') + '">' + esc(r.reason) + '</span>' +
      '<span class="small muted">' + esc(new Date(r.at).toLocaleString()) + '</span></div>' +
      '<p style="font-weight:700;margin:10px 0 6px">' + esc(r.question) + '</p>' +
      '<p class="small muted" style="margin:0 0 6px">' + esc(r.questionHi || '') + '</p>' +
      '<p class="small" style="margin:0 0 6px">Correct answer: <b>' + esc(r.options[r.answer]) + '</b> | Topic: ' + esc(topicName(r.topic)) + ' | Test: ' + esc(r.test) + ' | By: ' + esc(r.by) + '</p>' +
      (r.note ? '<p class="small" style="margin:0 0 8px">Note: ' + esc(r.note) + '</p>' : '') +
      '<div class="row"><button class="small-btn" onclick="adminEdit(\'' + esc(r.qid) + '\')">' + icon('edit', 14) + 'Edit Question</button>' +
      (r.status === 'open' ? '<button class="small-btn" onclick="resolveReport(' + r.id + ')">' + icon('check', 14) + 'Mark Resolved</button>' : '<span class="badge">Resolved</span>') +
      '<button class="small-btn danger" onclick="deleteReport(' + r.id + ')">' + icon('trash', 14) + 'Delete</button></div></div>'
    ).join('') + '</section>';
}
function resolveReport(id) {
  const reports = lsGet('mt_reports', []);
  const r = reports.find(x => x.id === id);
  if (r) r.status = 'resolved';
  lsSet('mt_reports', reports); route();
}
function deleteReport(id) {
  lsSet('mt_reports', lsGet('mt_reports', []).filter(x => x.id !== id)); route();
}
function adminReports() {
  let totalAttempts = 0, scoreSum = 0;
  profiles().forEach(p => {
    const a = lsGet('mt_attempts_' + p.id, []);
    totalAttempts += a.length;
    scoreSum += a.reduce((s, x) => s + x.score, 0);
  });
  const avg = totalAttempts ? Math.round(scoreSum / totalAttempts * 10) / 10 : 0;
  return '<div class="stat-grid">' +
    '<div class="stat"><b>' + profiles().length + '</b><span>Users (device)</span></div>' +
    '<div class="stat"><b>' + totalAttempts + '</b><span>Total Attempts</span></div>' +
    '<div class="stat"><b>' + avg + '</b><span>Average Score</span></div>' +
    '<div class="stat"><b>' + BANK.length + '</b><span>Questions in Bank</span></div></div>' +
    '<section class="card"><h2 style="font-size:18px;font-weight:800">Platform Status</h2>' +
    '<div class="list-row"><span class="grow">Google login (Supabase)</span>' + (SUPA_ON ? '<span class="badge">Configured</span>' : '<span class="badge amber">Setup pending</span>') + '</div>' +
    '<div class="list-row"><span class="grow">Online leaderboard</span>' + (SUPA_ON ? '<span class="badge">Configured</span>' : '<span class="badge amber">Setup pending</span>') + '</div>' +
    '<div class="list-row"><span class="grow">Payments</span><span class="badge grey">Postponed, all free</span></div>' +
    '<label class="flabel">Change admin passcode</label>' +
    '<div class="row"><input class="field grow" id="newPass" type="password" placeholder="New passcode">' +
    '<button class="btn blue" onclick="adminChangePass()">Save</button></div></section>';
}
function adminChangePass() {
  const v = document.getElementById('newPass').value.trim();
  if (v.length < 6) { toast('Passcode must be at least 6 characters.'); return; }
  localStorage.setItem('mt_admin_pass', v);
  toast('Admin passcode updated.');
}

/* ---------- Router and init ---------- */
function route() {
  const hash = location.hash.replace('#/', '') || 'home';
  const parts = hash.split('/');
  const view = parts[0];
  if (view !== 'exam') clearInterval(timerInt);
  if (view === 'onboarding') return viewOnboarding();
  if (view === 'login') return viewLogin();
  if (view === 'admin') return viewAdmin();
  if (!currentProfile() && view !== 'login') {
    if (!localStorage.getItem('mt_onboarded')) return viewOnboarding();
    return viewLogin();
  }
  if (view === 'home') return viewHome();
  if (view === 'tests') return viewTests();
  if (view === 'progress') return viewProgress();
  if (view === 'profile') return viewProfile();
  if (view === 'leaderboard') return viewLeaderboard();
  if (view === 'history') return viewHistory();
  if (view === 'bookmarks') return viewBookmarks();
  if (view === 'result') return viewResult(parts[1]);
  if (view === 'exam') { if (TEST) return renderExam(); return viewTests(); }
  return viewHome();
}
window.addEventListener('hashchange', route);

async function init() {
  try {
    const res = await fetch('data/questions.json');
    SEED = await res.json();
  } catch (e) {
    app.innerHTML = '<div class="auth"><div class="auth-card"><div class="onboard-art">' + icon('alert', 48) + '</div>' +
      '<h1>Could not load questions</h1><p class="muted">Check your internet connection and reload. After the first successful load, the app works offline.</p>' +
      '<button class="btn block" onclick="location.reload()">' + icon('refresh', 18) + 'Reload</button></div></div>';
    return;
  }
  buildBank();
  if (SUPA_ON) loadSupabase().then(() => { if (currentProfile()) route(); });
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => { /* offline support optional */ });
  }
  route();
}
init();
