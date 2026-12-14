const app = document.getElementById('app');
const LABELS = ['(a)', '(b)', '(c)', '(d)'];
let DATA = null, test = null, view = 'home';

let LANG = localStorage.getItem('ntpc-lang') || 'hi';
let DIFF = localStorage.getItem('ntpc-diff') || 'easy';
function setDiff(d){ DIFF=d; localStorage.setItem('ntpc-diff',d); home(); }
function diffQs(s){ return s.questions.filter(q=>(q.difficulty||'easy')===DIFF); }
const STR = {
hi:{sub:'RRB NTPC Graduate CBT-1 • 600 प्रश्न • PYQ पैटर्न',foot:'गलत उत्तर पर 1/3 अंक कटता है। करेंट अफेयर्स जून-दिसंबर 2026 पर केंद्रित हैं।',
home:'होम',tests:'टेस्ट',dashboard:'एनालाइज़र',results:'परिणाम',leaderboard:'लीडरबोर्ड',profile:'प्रोफ़ाइल',
choose:'आज का अभ्यास चुनो',hero:'हर सेट में 100 प्रश्न, 60 मिनट। परीक्षा जैसा माहौल चाहिए तो <b>Mock Mode</b>, तुरंत सही-गलत जानना है तो <b>Practice Mode</b>।',
full:'Full Mock (40 GA + 30 Maths + 30 Reasoning, 90 मिनट)',wrong:'गलत प्रश्न दोहराओ',qs:'प्रश्न',min:'मिनट',best:'सर्वश्रेष्ठ स्कोर',
back:'← वापस',time:'समय',done:'हल किए',prev:'← पिछला',next:'अगला →',check:'उत्तर जाँचो',submit:'जमा करो',submitTest:'टेस्ट जमा करो',
correct:'सही उत्तर',wrongAns:'गलत। सही उत्तर',result:'परिणाम',right:'सही',wrong2:'गलत',skipped:'छोड़े',allSets:'सभी सेट',
review:'उत्तर समीक्षा',your:'तुम्हारा उत्तर',left:'छोड़ा गया',quit:'टेस्ट छोड़ दें? प्रगति बची रहेगी, बाद में जारी रख सकते हो।',
loading:'प्रश्न लोड हो रहे हैं...',resume:'अधूरा टेस्ट जारी रखो',resumeBtn:'जारी रखो',discard:'हटाओ',
answered:'प्रश्न हल हुए',welcome:'नमस्ते',guest:'मेहमान',loginTitle:'अपना नाम लिखो',loginSub:'नाम से तुम्हारा स्कोर, परिणाम और लीडरबोर्ड में जगह बनेगी। कोई पासवर्ड नहीं चाहिए।',
namePh:'तुम्हारा नाम (जैसे: Bhanu)',start:'शुरू करो',continueGuest:'बिना लॉगिन जारी रखो',switchP:'प्रोफ़ाइल बदलो',logout:'लॉगआउट',
noAttempts:'अभी कोई टेस्ट नहीं दिया है। पहला टेस्ट दो, फिर यहाँ पूरा विश्लेषण दिखेगा।',
totalTests:'कुल टेस्ट',avgScore:'औसत स्कोर',accuracy:'सटीकता',totalQ:'कुल प्रश्न हल किए',bestScore:'सर्वश्रेष्ठ स्कोर',
subjectWise:'विषय के हिसाब से सटीकता',topicWise:'कमज़ोर विषय (पहले इन्हें सुधारो)',recent:'हाल के टेस्ट',view:'देखो',
noResults:'अभी कोई परिणाम नहीं है।',lbTitle:'लीडरबोर्ड',lbSub:'इस फोन/ब्राउज़र के सभी प्रोफ़ाइल का स्कोर। दोस्तों के साथ ऑनलाइन लीडरबोर्ड जल्द आएगा।',
player:'खिलाड़ी',testsCol:'टेस्ट',share:'स्कोर साझा करो',copied:'कॉपी हो गया',attempts:'प्रयास',mode:'मोड',date:'तारीख',
weakNone:'कोई कमज़ोर विषय नहीं मिला। बहुत बढ़िया!',hello:'तैयार हो?',practice:'Practice',mock:'Mock'},
en:{sub:'RRB NTPC Graduate CBT-1 • 600 Questions • PYQ Pattern',foot:'1/3 mark is deducted for a wrong answer. Current affairs focus on June-December 2026.',
home:'Home',tests:'Tests',dashboard:'Analyzer',results:'Results',leaderboard:'Leaderboard',profile:'Profile',
choose:"Choose today's practice",hero:'100 questions per set, 60 minutes. <b>Mock Mode</b> for exam feel, <b>Practice Mode</b> for instant feedback.',
full:'Full Mock (40 GA + 30 Maths + 30 Reasoning, 90 min)',wrong:'Revise wrong questions',qs:'questions',min:'minutes',best:'Best score',
back:'← Back',time:'Time',done:'Answered',prev:'← Previous',next:'Next →',check:'Check answer',submit:'Submit',submitTest:'Submit test',
correct:'Correct answer',wrongAns:'Wrong. Correct answer',result:'Result',right:'Correct',wrong2:'Wrong',skipped:'Skipped',allSets:'All sets',
review:'Answer review',your:'Your answer',left:'Skipped',quit:'Leave this test? Progress is saved, you can resume later.',
loading:'Loading questions...',resume:'Resume unfinished test',resumeBtn:'Resume',discard:'Discard',
answered:'questions answered',welcome:'Hello',guest:'Guest',loginTitle:'Enter your name',loginSub:'Your name keeps your scores, results and leaderboard rank. No password needed.',
namePh:'Your name (e.g. Bhanu)',start:'Start',continueGuest:'Continue without login',switchP:'Switch profile',logout:'Logout',
noAttempts:'No test attempted yet. Take your first test and full analysis will appear here.',
totalTests:'Total tests',avgScore:'Average score',accuracy:'Accuracy',totalQ:'Questions attempted',bestScore:'Best score',
subjectWise:'Accuracy by subject',topicWise:'Weak topics (fix these first)',recent:'Recent tests',view:'View',
noResults:'No results yet.',lbTitle:'Leaderboard',lbSub:'Scores of all profiles on this phone/browser. Online leaderboard with friends coming soon.',
player:'Player',testsCol:'Tests',share:'Share score',copied:'Copied',attempts:'attempts',mode:'Mode',date:'Date',
weakNone:'No weak topic found. Great going!',hello:'Ready?',practice:'Practice',mock:'Mock'},
hinglish:{sub:'RRB NTPC Graduate CBT-1 • 600 Sawal • PYQ Pattern',foot:'Galat uttar par 1/3 ank kat-ta hai. Current affairs June-December 2026 par focus hain.',
home:'Home',tests:'Test',dashboard:'Analyzer',results:'Result',leaderboard:'Leaderboard',profile:'Profile',
choose:'Aaj ka practice chuno',hero:'Har set me 100 sawal, 60 minute. Exam jaisa mahaul chahiye to <b>Mock Mode</b>, turant sahi-galat janna hai to <b>Practice Mode</b>.',
full:'Full Mock (40 GA + 30 Maths + 30 Reasoning, 90 minute)',wrong:'Galat sawal dohrao',qs:'sawal',min:'minute',best:'Best score',
back:'← Wapas',time:'Samay',done:'Hal kiye',prev:'← Pichhla',next:'Agla →',check:'Uttar jaancho',submit:'Jama karo',submitTest:'Test jama karo',
correct:'Sahi uttar',wrongAns:'Galat. Sahi uttar',result:'Parinaam',right:'Sahi',wrong2:'Galat',skipped:'Chhode',allSets:'Sabhi set',
review:'Uttar review',your:'Tumhara uttar',left:'Chhoda gaya',quit:'Test chhod dein? Progress bachi rahegi, baad me jaari rakh sakte ho.',
loading:'Sawal load ho rahe hain...',resume:'Adhura test jaari rakho',resumeBtn:'Jaari rakho',discard:'Hatao',
answered:'sawal hal hue',welcome:'Namaste',guest:'Mehmaan',loginTitle:'Apna naam likho',loginSub:'Naam se tumhara score, result aur leaderboard me jagah banegi. Koi password nahi chahiye.',
namePh:'Tumhara naam (jaise: Bhanu)',start:'Shuru karo',continueGuest:'Bina login jaari rakho',switchP:'Profile badlo',logout:'Logout',
noAttempts:'Abhi koi test nahi diya hai. Pehla test do, fir yahan pura analysis dikhega.',
totalTests:'Kul test',avgScore:'Average score',accuracy:'Accuracy',totalQ:'Kul sawal hal kiye',bestScore:'Best score',
subjectWise:'Subject ke hisaab se accuracy',topicWise:'Kamzor topic (pehle inhe sudharo)',recent:'Haal ke test',view:'Dekho',
noResults:'Abhi koi result nahi hai.',lbTitle:'Leaderboard',lbSub:'Is phone/browser ke sabhi profile ka score. Doston ke saath online leaderboard jald aayega.',
player:'Khiladi',testsCol:'Test',share:'Score share karo',copied:'Copy ho gaya',attempts:'prayas',mode:'Mode',date:'Tareekh',
weakNone:'Koi kamzor topic nahi mila. Bahut badhiya!',hello:'Taiyaar ho?',practice:'Practice',mock:'Mock'}
};
const T = () => STR[LANG];

const TOPICS = {
'खेल':['Sports','Khel'],'पुरस्कार':['Awards','Puraskar'],'नियुक्ति':['Appointments','Niyukti'],
'योजनाएँ':['Schemes','Yojnayein'],'रक्षा अभ्यास':['Defence Exercises','Raksha Abhyas'],'सम्मेलन':['Summits','Sammelan'],
'रेलवे':['Railways','Railway'],'जनवरी-मई 2026':['Jan-May 2026','Jan-May 2026'],'अर्थव्यवस्था':['Economy','Arthvyavastha'],
'रैंक और रिपोर्ट':['Ranks & Reports','Rank aur Report'],'अंतरराष्ट्रीय':['International','Antarrashtriya'],
'संस्कृति और GI टैग':['Culture & GI Tags','Sanskriti aur GI Tag'],'अंतरिक्ष':['Space','Antariksh'],
'महत्वपूर्ण दिवस':['Important Days','Mahatvapurna Diwas'],'विज्ञान':['Science','Vigyan'],
'इतिहास':['History','Itihas'],'राजव्यवस्था':['Polity','Rajvyavastha'],'भूगोल':['Geography','Bhugol'],
'पर्यावरण':['Environment','Paryavaran'],'संस्कृति/स्थैतिक सामान्य ज्ञान':['Culture / Static GK','Sanskriti / Static GK'],
'कंप्यूटर':['Computer','Computer'],'गणित':['Maths','Ganit'],'रीज़निंग':['Reasoning','Reasoning']};
function topicName(t){ if(!t) return ''; const m=TOPICS[t]; if(!m||LANG==='hi') return t; return LANG==='en'?m[0]:m[1]; }

// ---------- storage / profiles ----------
const store = {
  get(k,d){ try{ return JSON.parse(localStorage.getItem(k)) ?? d; }catch{ return d; } },
  set(k,v){ localStorage.setItem(k, JSON.stringify(v)); }
};
function profiles(){ return store.get('ntpc2-profiles', []); }
function currentProfile(){
  const id = localStorage.getItem('ntpc2-current');
  return profiles().find(p=>p.id===id) || null;
}
function pkey(k){ const p=currentProfile(); return 'ntpc2:'+(p?p.id:'guest')+':'+k; }
function pget(k,d){ return store.get(pkey(k), d); }
function pset(k,v){ store.set(pkey(k), v); }

function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
function esc(t){ return String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function qText(x){ return LANG==='en'?(x.q_en||x.q):LANG==='hinglish'?(x.q_hinglish||x.q):x.q; }
function qOpts(x){ return LANG==='en'?(x.options_en||x.options):LANG==='hinglish'?(x.options_hinglish||x.options):x.options; }
function setName(s){ return LANG==='en'?(s.name_en||s.name):LANG==='hinglish'?(s.name_hinglish||s.name):s.name; }
function prepare(qs){
  return shuffle(qs).map(x=>{
    const order=shuffle([0,1,2,3]); const pick=a=>a?order.map(i=>a[i]):undefined;
    return {q:x.q,q_en:x.q_en,q_hinglish:x.q_hinglish,topic:x.topic||'',
      options:pick(x.options),options_en:pick(x.options_en),options_hinglish:pick(x.options_hinglish),
      answer:order.indexOf(x.answer)};
  });
}

// ---------- chrome ----------
function setLang(l){ LANG=l; localStorage.setItem('ntpc-lang',l); document.documentElement.lang = l==='hi'?'hi':'en'; chrome(); route(view); }
function chrome(){
  document.getElementById('subtitle').textContent = T().sub;
  document.getElementById('foot').textContent = T().foot;
  document.getElementById('langbox').innerHTML =
    [['hi','हिंदी'],['en','English'],['hinglish','Hinglish']]
    .map(([l,n])=>`<button class="${LANG===l?'on':''}" onclick="setLang('${l}')">${n}</button>`).join('');
  const items=[['home','⌂',T().home],['tests','✎',T().tests],['dashboard','▦',T().dashboard],
               ['results','✓',T().results],['leaderboard','★',T().leaderboard],['profile','●',T().profile]];
  document.getElementById('topnav').innerHTML =
    items.map(([v,,n])=>`<button class="${view===v?'on':''}" onclick="route('${v}')">${n}</button>`).join('');
  document.getElementById('bottomnav').innerHTML =
    items.map(([v,ic,n])=>`<button class="${view===v?'on':''}" onclick="route('${v}')"><span class="ic">${ic}</span>${n}</button>`).join('');
}
function route(v){
  if(test && v!=='test'){ /* progress already saved */ }
  view=v; chrome();
  ({home,tests:home,dashboard,results,leaderboard,profile:profileView}[v]||home)();
  window.scrollTo(0,0);
}

async function init(){
  chrome();
  app.innerHTML = '<p>'+T().loading+'</p>';
  const res = await fetch('questions.json?v='+Date.now());
  DATA = await res.json();
  if(!currentProfile() && !localStorage.getItem('ntpc2-guest-ok')) return loginView();
  home();
}

// ---------- login / profile ----------
function loginView(){
  view='profile'; chrome();
  app.innerHTML = `<div class="hero" style="max-width:520px;margin:24px auto">
    <h2>${T().loginTitle}</h2><p>${T().loginSub}</p>
    <input type="text" id="pname" placeholder="${T().namePh}" maxlength="30"
      onkeydown="if(event.key==='Enter')doLogin()">
    <div class="row">
      <button class="btn" onclick="doLogin()">${T().start}</button>
      <button class="btn2" onclick="doGuest()">${T().continueGuest}</button>
    </div></div>`;
}
function doLogin(){
  const name=document.getElementById('pname').value.trim();
  if(!name) return;
  let ps=profiles();
  let p=ps.find(x=>x.name.toLowerCase()===name.toLowerCase());
  if(!p){ p={id:'p'+Date.now(),name}; ps.push(p); store.set('ntpc2-profiles',ps); }
  localStorage.setItem('ntpc2-current',p.id);
  home();
}
function doGuest(){ localStorage.setItem('ntpc2-guest-ok','1'); localStorage.removeItem('ntpc2-current'); home(); }
function profileView(){
  const p=currentProfile();
  const attempts=pget('attempts',[]);
  let html=`<div class="hero"><div class="row">
    <div class="avatar">${esc((p?p.name:T().guest).charAt(0).toUpperCase())}</div>
    <div><h2 style="margin:0">${esc(p?p.name:T().guest)}</h2>
    <div class="meta">${attempts.length} ${T().testsCol} • ${T().bestScore}: ${attempts.length?Math.max(...attempts.map(a=>a.score)):'-'}</div></div></div>
    <div class="row" style="margin-top:16px">
      <button class="btn2" onclick="loginView()">${T().switchP}</button>
      ${p?`<button class="btn-danger" onclick="doGuest();route('home')">${T().logout}</button>`:''}
    </div></div>`;
  const ps=profiles();
  if(ps.length){
    html+=`<h2>${T().switchP}</h2><div class="list">`+ps.map(x=>
      `<div class="item"><div class="t">${esc(x.name)}</div>
       <button class="btn2" onclick="localStorage.setItem('ntpc2-current','${x.id}');route('home')">${T().start}</button></div>`).join('')+'</div>';
  }
  app.innerHTML=html;
}

// ---------- home / tests ----------
function home(){
  view='home'; chrome();
  const p=currentProfile();
  const best=pget('best',{});
  const wrongCount=pget('wrong',[]).length;
  const saved=pget('inprogress',null);
  let html='';
  if(saved){
    const done=saved.answers.filter(a=>a>=0).length;
    html+=`<div class="hero resume"><h2>${T().resume}</h2>
      <p><b>${esc(saved.name)}</b> • ${done}/${saved.qs.length} ${T().answered}</p>
      <div class="row"><button class="btn" onclick="resumeTest()">${T().resumeBtn}</button>
      <button class="btn2" onclick="pset('inprogress',null);home()">${T().discard}</button></div></div>`;
  }
  html+=`<div class="hero"><h2>${T().welcome}${p?', '+esc(p.name):''}! ${T().hello}</h2>
    <p>${T().hero}</p>
    <div class="row" style="margin-bottom:12px">
      ${[['easy','Easy'],['medium','Medium'],['hard','Hard']].map(([d,n])=>
        `<button class="${DIFF===d?'btn':'btn2'}" onclick="setDiff('${d}')">${n}</button>`).join('')}
    </div>
    <div class="row"><button class="btn" onclick="startFull()">${T().full}</button>
    ${wrongCount?`<button class="btn2" onclick="startWrong()">${T().wrong} (${wrongCount})</button>`:''}</div></div>
    <div class="grid">`;
  DATA.sets.forEach((s,i)=>{
    html+=`<div class="card"><h3>${esc(setName(s))}</h3>
      <div class="meta">${diffQs(s).length} ${T().qs} • ${DIFF} • 60 ${T().min}</div>
      <div class="best">${best[i]!==undefined?T().best+': '+best[i]+' / 100':''}</div>
      <div class="row"><button class="btn" ${diffQs(s).length?'':'disabled'} onclick="startSet(${i},'mock')">${T().mock} Mode</button>
      <button class="btn2" ${diffQs(s).length?'':'disabled'} onclick="startSet(${i},'practice')">${T().practice}</button></div></div>`;
  });
  app.innerHTML=html+'</div>';
}

// ---------- test ----------
function startSet(i,mode){ const qs=diffQs(DATA.sets[i]); if(qs.length) begin(setName(DATA.sets[i])+' ('+DIFF+')',prepare(qs),mode,i); }
function startFull(){
  const pool=s=>{ const d=diffQs(s); return d.length?d:s.questions; };
  const ga=DATA.sets.slice(0,5).flatMap(pool);
  const maths=pool(DATA.sets[5]).filter(q=>q.topic==='गणित');
  const reasoning=pool(DATA.sets[5]).filter(q=>q.topic==='रीज़निंग');
  const qs=[...prepare(ga).slice(0,40),...prepare(maths).slice(0,30),...prepare(reasoning).slice(0,30)];
  begin(T().full,qs,'mock',-1,90);
}
function startWrong(){ const w=pget('wrong',[]); if(w.length) begin(T().wrong,prepare(w),'practice',-2); }
function begin(name,qs,mode,setIdx,durationMin=60){
  test={name,qs,answers:Array(qs.length).fill(-1),cur:0,mode,setIdx,checked:{},
        endsAt:Date.now()+durationMin*60*1000,timerId:null,startedAt:Date.now()};
  saveProgress(); renderQ();
  if(mode==='mock'){ test.timerId=setInterval(tick,1000); tick(); }
}
function saveProgress(){ if(test) pset('inprogress',{...test,timerId:null}); }
function resumeTest(){
  const s=pget('inprogress',null); if(!s) return home();
  test={...s,timerId:null};
  if(test.mode==='mock' && Date.now()>test.endsAt) return finish();
  renderQ();
  if(test.mode==='mock'){ test.timerId=setInterval(tick,1000); tick(); }
}
function tick(){
  const el=document.getElementById('timer'); if(!el||!test) return;
  const left=Math.max(0,Math.floor((test.endsAt-Date.now())/1000));
  el.textContent=T().time+': '+String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');
  el.classList.toggle('low',left<300);
  if(left<=0) finish();
}
function renderQ(){
  view='test'; chrome();
  const {qs,cur,answers,mode}=test, x=qs[cur];
  const done=answers.filter(a=>a>=0).length;
  const opts=qOpts(x).map((o,i)=>{
    let cls='opt';
    if(mode==='practice'&&test.checked[cur]){ if(i===x.answer)cls+=' right'; else if(i===answers[cur])cls+=' wrong'; }
    else if(answers[cur]===i) cls+=' sel';
    return `<button class="${cls}" onclick="pick(${i})">${LABELS[i]} ${esc(o)}</button>`;
  }).join('');
  let fb='';
  if(mode==='practice'&&test.checked[cur])
    fb=answers[cur]===x.answer?`<div class="feedback ok">${T().correct}</div>`
      :`<div class="feedback no">${T().wrongAns}: ${LABELS[x.answer]} ${esc(qOpts(x)[x.answer])}</div>`;
  const palette=qs.map((_,i)=>`<button class="${answers[i]>=0?'done':''} ${i===cur?'cur':''}" onclick="go(${i})">${i+1}</button>`).join('');
  app.innerHTML=`
    <div class="topbar"><button class="btn2" onclick="quit()">${T().back}</button>
      <b>${esc(test.name)}</b>
      ${mode==='mock'?`<span class="timer" id="timer">${T().time}: 60:00</span>`:'<span class="timer">Practice</span>'}</div>
    <div class="progress"><div style="width:${done/qs.length*100}%"></div></div>
    <div class="qcard">
      <div class="qnum">${T().qs} ${cur+1} / ${qs.length}${x.topic?' • '+esc(topicName(x.topic)):''} • ${T().done}: ${done}</div>
      <div class="qtext">${esc(qText(x))}</div>${opts}${fb}
      <div class="nav">
        <button class="btn2" onclick="go(${cur-1})" ${cur===0?'disabled':''}>${T().prev}</button>
        ${mode==='practice'&&!test.checked[cur]?`<button class="btn" onclick="check()" ${answers[cur]<0?'disabled':''}>${T().check}</button>`:''}
        ${cur<qs.length-1?`<button class="btn" onclick="go(${cur+1})">${T().next}</button>`
                          :`<button class="btn" onclick="finish()">${T().submit}</button>`}
      </div>
      ${mode==='mock'?`<div class="nav"><span></span><button class="btn-danger" onclick="finish()">${T().submitTest}</button></div>`:''}
    </div>
    <div class="palette">${palette}</div>`;
  if(mode==='mock') tick();
}
function pick(i){ if(test.mode==='practice'&&test.checked[test.cur])return; test.answers[test.cur]=i; if(test.mode==='practice')test.checked[test.cur]=true; saveProgress(); renderQ(); }
function check(){ test.checked[test.cur]=true; saveProgress(); renderQ(); }
function go(i){ if(i<0||i>=test.qs.length)return; test.cur=i; saveProgress(); renderQ(); window.scrollTo(0,0); }
function quit(){ if(confirm(T().quit)){ clearInterval(test.timerId); test=null; route('home'); } }

function finish(){
  if(!test) return;
  clearInterval(test.timerId);
  const {qs,answers,name,setIdx,mode}=test;
  let correct=0,wrong=0,skipped=0; const wrongQs=[];
  qs.forEach((x,i)=>{
    if(answers[i]<0)skipped++;
    else if(answers[i]===x.answer)correct++;
    else{wrong++;wrongQs.push({q:x.q,q_en:x.q_en,q_hinglish:x.q_hinglish,options:x.options,options_en:x.options_en,options_hinglish:x.options_hinglish,answer:x.answer,topic:x.topic});}
  });
  const score=Math.round((correct-wrong/3)*100)/100;
  const attempt={id:Date.now(),name,setIdx,mode,score,correct,wrong,skipped,total:qs.length,
    date:new Date().toISOString(),
    detail:qs.map((x,i)=>({...x,chosen:answers[i]}))};
  const attempts=pget('attempts',[]); attempts.unshift(attempt);
  pset('attempts',attempts.slice(0,50));
  if(setIdx>=0){ const best=pget('best',{}); if(best[setIdx]===undefined||score>best[setIdx]){best[setIdx]=score;pset('best',best);} }
  const old=pget('wrong',[]), seen=new Set(wrongQs.map(x=>x.q));
  pset('wrong',wrongQs.concat(old.filter(x=>!seen.has(x.q)&&!qs.some((q,i)=>q.q===x.q&&answers[i]===q.answer))).slice(0,300));
  pset('inprogress',null);
  test=null;
  showResult(attempt);
  syncScore(attempt);
}
function showResult(a){
  view='results'; chrome();
  const review=a.detail.map((x,i)=>{
    const ok=x.chosen===x.answer;
    return `<div class="qcard"><div class="qnum">${T().qs} ${i+1}${x.topic?' • '+esc(topicName(x.topic)):''}</div>
      <div class="qtext">${esc(qText(x))}</div>
      <div class="ans ${ok?'good':'bad'}">${T().your}: ${x.chosen>=0?LABELS[x.chosen]+' '+esc(qOpts(x)[x.chosen]):T().left}</div>
      ${ok?'':`<div class="ans good">${T().correct}: ${LABELS[x.answer]} ${esc(qOpts(x)[x.answer])}</div>`}</div>`;
  }).join('');
  app.innerHTML=`<div class="hero"><h2>${esc(a.name)} - ${T().result}</h2>
    <div class="score">${a.score} <span style="font-size:20px;color:var(--muted)">/ ${a.total}</span></div>
    <div class="stats">
      <div><b>${a.correct}</b><span>${T().right}</span></div>
      <div><b>${a.wrong}</b><span>${T().wrong2}</span></div>
      <div><b>${a.skipped}</b><span>${T().skipped}</span></div>
      <div><b>${a.total?a.correct+a.wrong:0}</b><span>${T().done}</span></div>
    </div>
    <div class="row"><button class="btn" onclick="route('home')">${T().allSets}</button>
    <button class="btn2" onclick="shareScore(${a.score},${a.total})">${T().share}</button>
    ${pget('wrong',[]).length?`<button class="btn2" onclick="startWrong()">${T().wrong}</button>`:''}</div></div>
    <h2>${T().review}</h2><div class="review">${review}</div>`;
  window.scrollTo(0,0);
}
function shareScore(score,total){
  const text=`NTPC Mock Test me mera score: ${score}/${total}\nhttps://pra7ap-jpg.github.io/ntpc-mock-test/`;
  if(navigator.share) navigator.share({text}).catch(()=>{});
  else navigator.clipboard?.writeText(text).then(()=>alert(T().copied));
}

// ---------- results / dashboard / leaderboard ----------
function fmtDate(iso){ return new Date(iso).toLocaleDateString(LANG==='hi'?'hi-IN':'en-IN',{day:'numeric',month:'short'}); }
function results(){
  const attempts=pget('attempts',[]);
  if(!attempts.length){ app.innerHTML=`<h2>${T().results}</h2><div class="empty">${T().noResults}</div>`; return; }
  app.innerHTML=`<h2>${T().results}</h2><div class="list">`+attempts.map(a=>
    `<div class="item"><div><div class="t">${esc(a.name)}</div>
     <div class="m">${fmtDate(a.date)} • ${a.mode==='mock'?T().mock:T().practice} • ${T().right} ${a.correct} • ${T().wrong2} ${a.wrong} • ${T().skipped} ${a.skipped}</div></div>
     <div class="row"><span class="bigscore">${a.score}/${a.total}</span>
     <button class="btn2" onclick="viewAttempt(${a.id})">${T().view}</button></div></div>`).join('')+'</div>';
}
function viewAttempt(id){ const a=pget('attempts',[]).find(x=>x.id===id); if(a) showResult(a); }

function dashboard(){
  const attempts=pget('attempts',[]);
  if(!attempts.length){ app.innerHTML=`<h2>${T().dashboard}</h2><div class="empty">${T().noAttempts}</div>`; return; }
  const totQ=attempts.reduce((s,a)=>s+a.correct+a.wrong,0);
  const totC=attempts.reduce((s,a)=>s+a.correct,0);
  const acc=totQ?Math.round(totC/totQ*100):0;
  const avg=Math.round(attempts.reduce((s,a)=>s+a.score,0)/attempts.length*100)/100;
  const bestS=Math.max(...attempts.map(a=>a.score));
  // subject + topic accuracy
  const subj={}, topic={};
  attempts.forEach(a=>{
    const key=a.setIdx>=0?setName(DATA.sets[a.setIdx]):a.name;
    subj[key]=subj[key]||{c:0,t:0};
    a.detail.forEach(x=>{
      if(x.chosen<0) return;
      subj[key].t++; if(x.chosen===x.answer)subj[key].c++;
      const tn=topicName(x.topic)||'-'; topic[tn]=topic[tn]||{c:0,t:0};
      topic[tn].t++; if(x.chosen===x.answer)topic[tn].c++;
    });
  });
  const bar=(label,c,t)=>{
    const pct=t?Math.round(c/t*100):0;
    const cls=pct<50?'low':pct<70?'mid':'';
    return `<div class="bar-row"><div>${esc(label)}</div><div class="bar"><div class="${cls}" style="width:${pct}%"></div></div><div>${pct}%</div></div>`;
  };
  const weak=Object.entries(topic).filter(([,v])=>v.t>=3).sort((a,b)=>a[1].c/a[1].t-b[1].c/b[1].t).slice(0,8);
  app.innerHTML=`<h2>${T().dashboard}</h2>
    <div class="stats">
      <div><b>${attempts.length}</b><span>${T().totalTests}</span></div>
      <div><b>${avg}</b><span>${T().avgScore}</span></div>
      <div><b>${bestS}</b><span>${T().bestScore}</span></div>
      <div><b>${acc}%</b><span>${T().accuracy}</span></div>
      <div><b>${totQ}</b><span>${T().totalQ}</span></div>
    </div>
    <div class="hero"><h3 style="margin-bottom:8px">${T().subjectWise}</h3>
      ${Object.entries(subj).map(([k,v])=>bar(k,v.c,v.t)).join('')}</div>
    <div class="hero"><h3 style="margin-bottom:8px">${T().topicWise}</h3>
      ${weak.length?weak.map(([k,v])=>bar(k,v.c,v.t)).join(''):'<p>'+T().weakNone+'</p>'}</div>
    <h2>${T().recent}</h2><div class="list">
      ${attempts.slice(0,5).map(a=>`<div class="item"><div><div class="t">${esc(a.name)}</div>
        <div class="m">${fmtDate(a.date)} • ${T().accuracy} ${a.correct+a.wrong?Math.round(a.correct/(a.correct+a.wrong)*100):0}%</div></div>
        <span class="bigscore">${a.score}/${a.total}</span></div>`).join('')}
    </div>`;
}

function leaderboard(){
  const rows=[];
  const all=[...profiles(),{id:'guest',name:T().guest}];
  all.forEach(p=>{
    const at=store.get('ntpc2:'+p.id+':attempts',[]);
    if(!at.length) return;
    rows.push({name:p.name,tests:at.length,best:Math.max(...at.map(a=>a.score)),
      avg:Math.round(at.reduce((s,a)=>s+a.score,0)/at.length*100)/100});
  });
  rows.sort((a,b)=>b.best-a.best||b.avg-a.avg);
  const medals=['🥇','🥈','🥉'];
  app.innerHTML=`<h2>${T().lbTitle}</h2><p class="meta" style="margin-bottom:14px">${T().lbSub}</p>`+
    (rows.length?`<div class="list">`+rows.map((r,i)=>
      `<div class="item"><div class="row"><span class="rank">${medals[i]||(i+1)}</span>
       <div><div class="t">${esc(r.name)}</div><div class="m">${r.tests} ${T().testsCol} • ${T().avgScore} ${r.avg}</div></div></div>
       <span class="bigscore">${r.best}</span></div>`).join('')+'</div>'
      :`<div class="empty">${T().noResults}</div>`);
  loadOnlineLeaderboard();
}

// ---------- online leaderboard (Supabase, optional) ----------
async function syncScore(a){
  const c=window.NTPC_CONFIG||{}; if(!c.supabaseUrl||!c.supabaseAnonKey) return;
  const p=currentProfile(); if(!p) return;
  try{
    await fetch(c.supabaseUrl+'/rest/v1/scores',{
      method:'POST',
      headers:{apikey:c.supabaseAnonKey,Authorization:'Bearer '+c.supabaseAnonKey,
               'Content-Type':'application/json',Prefer:'return=minimal'},
      body:JSON.stringify({name:p.name,score:a.score,total:a.total,test:a.name})});
  }catch(e){}
}
async function loadOnlineLeaderboard(){
  const c=window.NTPC_CONFIG||{}; if(!c.supabaseUrl||!c.supabaseAnonKey) return;
  try{
    const r=await fetch(c.supabaseUrl+'/rest/v1/scores?select=name,score,total,test,created_at&order=score.desc&limit=50',
      {headers:{apikey:c.supabaseAnonKey,Authorization:'Bearer '+c.supabaseAnonKey}});
    const rows=await r.json();
    if(!Array.isArray(rows)||!rows.length) return;
    const medals=['🥇','🥈','🥉'];
    app.innerHTML=`<h2>${T().lbTitle}</h2><div class="list">`+rows.map((r,i)=>
      `<div class="item"><div class="row"><span class="rank">${medals[i]||(i+1)}</span>
       <div><div class="t">${esc(r.name)}</div><div class="m">${esc(r.test||'')}</div></div></div>
       <span class="bigscore">${r.score}/${r.total}</span></div>`).join('')+'</div>';
  }catch(e){}
}

if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
init().catch(()=>{ app.innerHTML='<p>'+T().loading+'</p>'; });
