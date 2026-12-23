{
const { parse, match } = DubkiMatch, scene = DubkiScene;
const bank = (() => {
  const texts = [DUBKI_BANK, ...(window.DUBKI_MORE || []), ...(window.DUBKI_BANK_MORE ? [window.DUBKI_BANK_MORE] : [])];
  const out = { packs: [], prompts: [] };
  for (const text of texts) {
    const b = parse(text);
    for (const p of b.packs) if (!out.packs.some(x => x.id === p.id)) out.packs.push(p);
    out.prompts.push(...b.prompts);
  }
  return out;
})();
const byId = Object.fromEntries(bank.prompts.map(q => [q.id, q]));

// ---- Settings you may want to change ----
const SITE = '';                      // your web address, added to shared results, e.g. 'https://example.in'
const SECONDS = 25;                   // time for each question
const STEPS = [0, 45, 130, 265, 375, 437]; // steps for a miss, then for each rarity tier; 8 x 437 = 3,496, the well
const DAY_ONE = Date.UTC(2026, 11, 22);    // dive number 1 (22 December 2026, Indian time)
// ------------------------------------------

const TEXT = {
  en: {
    tag: 'Eight questions about India. The rarer your answer, the deeper you dive.',
    start: 'Start today’s dive', resume: 'Continue today’s dive', seen: 'See today’s dive', practice: 'Practice', party: 'Play together',
    how: 'How to play', home: 'Home', other: 'हिंदी', sound: v => v ? 'Sound on' : 'Sound off', dive: 'Dive',
    helpT: 'How to play', help: ['You get eight questions a day and 25 seconds for each. Everyone gets the same eight, and new ones arrive at midnight, Indian time.',
      'Say you’re asked for a state of India. <b>Maharashtra</b> is on everyone’s mind, so it takes you 50 steps down. <b>Mizoram</b> takes you 500.',
      'Type in English, Hinglish or Hindi. A wrong answer costs nothing, so keep trying until the time runs out.',
      'The well is 3,500 steps deep, about as many as Chand Baori in Rajasthan. There is a pearl at the bottom.'], ok: 'Got it',
    type: 'Type your answer', skip: 'Skip', no: a => `“${a}” isn’t on our list. Try another.`, which: a => `Which one? ${a}`,
    miss: 'No answer', missed: 'You could have said', deeper: 'Deeper answers', top: 'Nothing goes deeper than that.', next: 'Next question', finish: 'See how deep you went', readAs: 'We read that as',
    steps: n => `${n.toLocaleString('en-IN')} steps`, of: n => `of ${n.toLocaleString('en-IN')} steps`,
    tier: ['Stayed put', 'First step', 'In the shade', 'Hidden window', 'Deep water', 'Pearl'],
    rank: ['Dry feet', 'Ankle deep', 'Waist deep', 'Good swimmer', 'Strong diver', 'Master of the well', 'You found the pearl'],
    wa: 'Share on WhatsApp', copy: 'Copy result', copied: 'Copied', copyNo: 'Couldn’t copy',
    streak: 'day streak', best: 'deepest dive', dives: 'dives', nextIn: t => `Next dive in ${t}`,
    packT: 'Practice', packP: 'Up to eight questions at a time. This doesn’t affect your daily streak.', mix: 'Mix of everything', clock: 'Use the 25-second timer', again: 'Practice again',
    partyT: 'Play together', partyP: 'Pass the phone around. Take turns to name one answer, with no repeats. Miss twice and you’re out of that question. Every question starts with a fresh life.', name: i => `Player ${i}`, add: 'Add a player', begin: 'Start',
    turn: n => `${n}, your turn`, used: 'Already said. Try another.', give: 'I give up', said: 'Said so far', loses: n => `${n} loses a life`, out: n => `${n} is out`, wins: n => `${n} wins!`, more: 'Play another round', nextTurn: 'Next player', missedP: 'Nobody said', need: 'Add at least two names.',
    qsLabel: 'Questions', secLabel: 'Seconds each', qOf: (n, total) => `Question ${n} of ${total}`, wonThis: n => `${n} won this one`, tie: 'All square', nextQ: 'Next question'
  },
  hi: {
    tag: 'भारत पर आठ सवाल। जवाब जितना अनोखा, डुबकी उतनी गहरी।',
    start: 'आज की डुबकी लगाओ', resume: 'आज की डुबकी जारी रखो', seen: 'आज की डुबकी देखो', practice: 'अभ्यास', party: 'साथ में खेलो',
    how: 'कैसे खेलें', home: 'होम', other: 'English', sound: v => v ? 'आवाज़ चालू' : 'आवाज़ बंद', dive: 'डुबकी',
    helpT: 'कैसे खेलें', help: ['हर दिन आठ सवाल, हर सवाल के लिए 25 सेकंड। सबको वही आठ सवाल मिलते हैं। नए सवाल रात 12 बजे आते हैं।',
      'मान लो सवाल है, भारत का कोई राज्य बताओ। <b>महाराष्ट्र</b> सबको याद आता है, तो 50 सीढ़ियाँ। <b>मिज़ोरम</b> पर 500 सीढ़ियाँ।',
      'हिंदी, हिंग्लिश या अंग्रेज़ी में लिखो। गलत जवाब पर कुछ नहीं कटता, समय रहते फिर कोशिश करो।',
      'बावड़ी 3,500 सीढ़ियाँ गहरी है, लगभग राजस्थान की चाँद बावड़ी जितनी। सबसे नीचे एक मोती है।'], ok: 'समझ गए',
    type: 'अपना जवाब लिखो', skip: 'छोड़ो', no: a => `“${a}” हमारी सूची में नहीं है। दूसरा सोचो।`, which: a => `कौन से? ${a}`,
    miss: 'जवाब नहीं आया', missed: 'ये कह सकते थे', deeper: 'इससे गहरे जवाब', top: 'इससे गहरा कुछ नहीं।', next: 'अगला सवाल', finish: 'देखो कितना गहरा गए', readAs: 'हमने समझा',
    steps: n => `${n.toLocaleString('en-IN')} सीढ़ियाँ`, of: n => `${n.toLocaleString('en-IN')} में से सीढ़ियाँ`,
    tier: ['वहीं के वहीं', 'पहली सीढ़ी', 'छाँव', 'छुपा झरोखा', 'गहरा पानी', 'मोती'],
    rank: ['पैर भी नहीं भीगे', 'टखने तक', 'कमर तक', 'अच्छे तैराक', 'पक्के गोताखोर', 'बावड़ी के उस्ताद', 'मोती मिल गया'],
    wa: 'WhatsApp पर भेजो', copy: 'नतीजा कॉपी करो', copied: 'कॉपी हो गया', copyNo: 'कॉपी नहीं हुआ',
    streak: 'दिन लगातार', best: 'सबसे गहरी', dives: 'डुबकियाँ', nextIn: t => `अगली डुबकी ${t} में`,
    packT: 'अभ्यास', packP: 'एक बार में ज़्यादा से ज़्यादा आठ सवाल। इससे रोज़ की गिनती पर असर नहीं पड़ता।', mix: 'सब मिलाकर', clock: '25 सेकंड का टाइमर रखो', again: 'फिर अभ्यास करो',
    partyT: 'साथ में खेलो', partyP: 'फ़ोन घुमाते रहो। बारी-बारी एक जवाब दो, दोहराना मना है। एक सवाल में दो बार चूके तो बाहर। हर सवाल नई जान से शुरू होता है।', name: i => `खिलाड़ी ${i}`, add: 'एक और खिलाड़ी', begin: 'शुरू करो',
    turn: n => `${n}, तुम्हारी बारी`, used: 'ये हो चुका है। दूसरा सोचो।', give: 'हार मान ली', said: 'अब तक के जवाब', loses: n => `${n} की एक जान गई`, out: n => `${n} बाहर`, wins: n => `${n} की जीत!`, more: 'एक और राउंड', nextTurn: 'अगला खिलाड़ी', missedP: 'ये किसी ने नहीं कहा', need: 'कम से कम दो नाम लिखो।',
    qsLabel: 'कितने सवाल', secLabel: 'हर सवाल के सेकंड', qOf: (n, total) => `सवाल ${n} / ${total}`, wonThis: n => `${n} ने ये सवाल जीता`, tie: 'बराबरी', nextQ: 'अगला सवाल'
  }
};

const KEY = 'dubki1', app = document.getElementById('app'), help = document.getElementById('help'), live = document.getElementById('live');
let S = { lang: /^hi/i.test(navigator.language) ? 'hi' : 'en', sound: true, timer: true, days: {}, view: 'home', run: null, party: null, names: ['', '', ''], helped: false, partyQs: 5, partySec: 20 };
let msg = '', ticker = 0;
const T = () => TEXT[S.lang];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const $ = s => app.querySelector(s);

// ---- Days and question picking ----
const DAY = 864e5, IST = 198e5;
const today = () => Math.floor((Date.now() + IST - DAY_ONE) / DAY) + 1;
const untilNext = () => { const m = Math.ceil((DAY - (Date.now() + IST) % DAY) / 6e4); return S.lang === 'hi' ? `${Math.floor(m / 60)} घंटे ${m % 60} मिनट` : `${Math.floor(m / 60)}h ${m % 60}m`; };
function shuffled(list, rnd = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const seeded = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// One question from each pack, and no question twice until its pack has been used up.
function dailyIds(day) {
  return shuffled(bank.packs.map((p, k) => {
    const mine = bank.prompts.filter(q => q.pack === p.id), n = mine.length, n0 = day - 1;
    return shuffled(mine, seeded(Math.floor(n0 / n) * 100 + k + 7))[((n0 % n) + n) % n].id;
  }), seeded(day * 7919));
}
const spoilers = () => S.days[today()] ? [] : dailyIds(today());

const total = res => res.reduce((n, r) => n + STEPS[r.tier], 0);
const rank = (n, max) => { const f = n / max; return f >= 1 ? 6 : f >= .8 ? 5 : f >= .6 ? 4 : f >= .4 ? 3 : f >= .2 ? 2 : f > 0 ? 1 : 0; };

// ---- Sound ----
let audio;
function plop(tier) {
  if (!S.sound) return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    const t = audio.currentTime, notes = tier === 5 ? [660, 880, 1320] : tier ? [520 - tier * 70] : [140];
    notes.forEach((f, i) => {
      const o = audio.createOscillator(), v = audio.createGain(), at = t + i * .11;
      o.frequency.setValueAtTime(f * (tier && tier < 5 ? 1.7 : 1), at); o.frequency.exponentialRampToValueAtTime(f, at + .12);
      v.gain.setValueAtTime(.16, at); v.gain.exponentialRampToValueAtTime(.001, at + .35);
      o.connect(v).connect(audio.destination); o.start(at); o.stop(at + .36);
    });
  } catch {}
}

// ---- Screens ----
const bar = home => `<div class="bar">${home ? `<button class="home" data-do="home">${T().home}</button>` : ''}<button data-do="sound">${T().sound(S.sound)}</button><button data-do="lang" lang="${S.lang === 'en' ? 'hi' : 'en'}">${T().other}</button></div>`;
const pips = (res, n, i) => `<div class="pips">${Array.from({ length: n }, (_, k) => `<i class="${k < res.length ? 't' + res[k].tier : k === i ? 'now' : ''}"></i>`).join('')}</div>`;
const listed = a => a.map(x => `<b>${esc(x.name)}</b>`).join(', ');

function render(focus) {
  clearInterval(ticker);
  document.documentElement.lang = S.lang;
  ({ home, play, result, packs, party })[S.view]();
  if (S.view === 'home' || S.view === 'packs' || S.view === 'party' && !S.party) scene.home();
  else {
    const box = $('.slab').getBoundingClientRect(), h = innerHeight;
    const r = S.run, d = S.view === 'party' ? 300 + S.party.used.length * 70 : total(r.res) * 7 / r.ids.length;
    scene.dive(Math.min(3500, d), S.view === 'result' ? .9 : Math.min(.86, Math.max(.68, (box.top + app.scrollTop + box.height + 95) / h)));
  }
  if (focus) (typeof focus === 'string' ? $(focus) : $('input[type=text]') || $('.slab .main'))?.focus({ preventScroll: true });
  save();
}

function home() {
  const t = T(), d = today(), r = S.run;
  app.innerHTML = `${bar()}<div class="title"><h1>${S.lang === 'hi' ? 'डुबकी' : 'Dubki'}</h1><p>${t.tag}</p></div>
    <div class="go"><button class="main" data-do="daily">${S.days[d] ? t.seen : r?.mode === 'daily' && r.day === d ? t.resume : t.start}</button>
    <button class="alt" data-do="packs">${t.practice}</button><button class="alt" data-do="party">${t.party}</button>
    <p><button class="text" data-do="help">${t.how}</button></p></div>`;
}

function clockHtml(end) { return end ? '<div class="clock"><b></b></div>' : '<div style="height:12px"></div>'; }
function runClock(end, secs, late) {
  if (!end) return;
  const beat = () => {
    const left = end - Date.now(), b = $('.clock b');
    if (b) { b.style.transform = `scaleX(${Math.max(0, Math.min(1, left / secs / 1000))})`; b.parentNode.classList.toggle('low', left < 6000); }
    const s = $('.secs'); if (s) s.textContent = Math.max(0, Math.ceil(left / 1000)) + (S.lang === 'hi' ? ' से.' : 's');
    if (left <= 0) { clearInterval(ticker); late(); }
  };
  ticker = setInterval(beat, 100); beat();
}
const sayForm = t => `<form class="say"><input type="text" id="answer" aria-label="${t.type}" placeholder="${t.type}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" maxlength="60"><button class="main">${t.dive}</button></form>`;

function play() {
  const t = T(), r = S.run, q = byId[r.ids[r.i]], done = r.res[r.i], n = r.ids.length;
  let body;
  if (done) {
    body = `<div class="got"><span class="big">${done.tier ? '+' + t.steps(STEPS[done.tier]) : t.miss}</span><strong>${done.tier ? esc(done.name) : ''}</strong></div>
      <p><b>${t.tier[done.tier]}.</b> ${done.fixed ? `${t.readAs} ${esc(done.name)}.` : ''}</p>
      <button class="main" data-do="next">${r.i + 1 < n ? t.next : t.finish}</button>`;
  } else body = `${sayForm(t)}<div class="under"><p id="msg">${esc(msg)}</p><button class="text" data-do="skip">${t.skip}</button></div>`;
  app.innerHTML = `${bar(true)}<section class="slab"><div class="hud">${pips(r.res, n, r.i)}${!done && r.end ? '<span class="secs" aria-hidden="true"></span>' : ''}<span>${t.steps(total(r.res))}</span></div>
    ${done ? '<div style="height:12px"></div>' : clockHtml(r.end)}<h2 class="ask">${q[S.lang]}</h2>${body}</section>`;
  if (!done) runClock(r.end, SECONDS, () => settle({ tier: 0 }));
}

function settle(res) {
  const r = S.run;
  if (r.res[r.i]) return;
  r.res.push(res); msg = '';
  if (r.mode === 'daily' && r.res.length === r.ids.length) S.days[r.day] = r.res.map(x => ({ tier: x.tier, name: x.name || '' }));
  plop(res.tier);
  live.textContent = res.tier ? `${res.name}. ${T().steps(STEPS[res.tier])}` : T().miss;
  render('.slab .main');
}

function complain(text) {
  msg = text;
  const m = $('#msg'), i = $('#answer'), f = $('form.say');
  m.textContent = text; live.textContent = text; i.select();
  f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake');
}
const which = m => T().which(m.slice(0, 3).map(a => a.name).join(' / ') + (m.length > 3 ? '…' : '?'));

function begin(mode, ids, day) {
  msg = '';
  S.run = { mode, ids, day, i: 0, res: [], end: mode === 'daily' || S.timer ? Date.now() + SECONDS * 1000 + 900 : 0 };
  S.view = 'play'; render(true);
}

function shareText() {
  const r = S.run, t = T(), n = total(r.res), url = SITE || (/^https?:$/.test(location.protocol) ? location.origin + location.pathname : '');
  const dots = r.res.map(x => ['⬜', '🟫', '🟨', '🟩', '🟦', '🦪'][x.tier]).join('');
  return `${S.lang === 'hi' ? 'डुबकी' : 'Dubki'} ${r.mode === 'daily' ? '#' + r.day : t.practice}\n${n.toLocaleString('en-IN')} ${t.of(r.ids.length * STEPS[5])}\n${dots}\n${t.rank[rank(n, r.ids.length * STEPS[5])]}${url ? '\n' + url : ''}`;
}

function stats() {
  const days = Object.keys(S.days).map(Number), has = new Set(days);
  let d = today(), streak = 0;
  if (!has.has(d)) d--;
  while (has.has(d)) { streak++; d--; }
  return { streak, best: Math.max(0, ...days.map(k => total(S.days[k]))), dives: days.length };
}

function result() {
  const t = T(), r = S.run, n = total(r.res), max = r.ids.length * STEPS[5], daily = r.mode === 'daily', s = stats();
  app.innerHTML = `${bar(true)}<section class="slab"><div class="sum"><div class="big">${n.toLocaleString('en-IN')}</div><p>${t.of(max)}</p><h2>${t.rank[rank(n, max)]}</h2></div>
    <ul class="rows">${r.res.map((x, k) => `<li><i class="t${x.tier}"></i><span>${x.tier ? esc(x.name) : t.miss}<small>${byId[r.ids[k]][S.lang]}</small></span><span>${STEPS[x.tier]}</span></li>`).join('')}</ul>
    <div class="pair"><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(shareText())}">${t.wa}</a><button class="alt" style="background:#fbe3b5" data-do="copy">${t.copy}</button></div>
    ${daily ? `<div class="stats"><span><b>${s.streak}</b>${t.streak}</span><span><b>${s.best.toLocaleString('en-IN')}</b>${t.best}</span><span><b>${s.dives}</b>${t.dives}</span></div><p class="note" id="wait">${t.nextIn(untilNext())}</p>` : ''}
    <button class="main" data-do="packs">${daily ? t.practice : t.again}</button></section>`;
  if (daily) ticker = setInterval(() => { const w = $('#wait'); if (w) w.textContent = T().nextIn(untilNext()); }, 20000);
}

function packs() {
  const t = T();
  app.innerHTML = `${bar(true)}<section class="slab"><h2>${t.packT}</h2><p>${t.packP}</p>
    <div class="packs"><button class="main" data-pack="">${t.mix}</button>${bank.packs.map(p => `<button data-pack="${p.id}">${p[S.lang]}</button>`).join('')}</div>
    <label class="check"><input type="checkbox" id="timer" ${S.timer ? 'checked' : ''}>${t.clock}</label></section>`;
}

// ---- Play together ----
const TURN = 20;
const pickRow = (label, vals, cur, key) => `<div style="display:flex;gap:8px;align-items:center;margin:14px 0 0"><span style="flex:1;font-weight:600">${label}</span>${vals.map(v => `<button type="button" data-${key}="${v}" aria-pressed="${v === cur}" style="min-height:40px;padding:4px 14px;border-radius:999px;background:${v === cur ? '#c9135c' : '#fff5e0'};color:${v === cur ? '#fff' : '#3b1226'};box-shadow:0 3px 0 ${v === cur ? '#8f0b40' : '#e6bd84'}">${v}</button>`).join('')}</div>`;
function party() {
  const t = T(), p = S.party;
  if (!p) {
    app.innerHTML = `${bar(true)}<section class="slab"><h2>${t.partyT}</h2><p>${t.partyP}</p><form id="names"><div class="names">${S.names.map((n, i) => `<input type="text" id="p${i}" data-n="${i}" aria-label="${t.name(i + 1)}" placeholder="${t.name(i + 1)}" value="${esc(n)}" maxlength="16" autocomplete="off">`).join('')}</div>
      <div class="under"><p id="msg"></p>${S.names.length < 6 ? `<button type="button" class="text" data-do="add">${t.add}</button>` : ''}</div>
      ${pickRow(t.qsLabel, [3, 5, 7, 10], S.partyQs, 'qs')}${pickRow(t.secLabel, [15, 20, 30, 45], S.partySec, 'sec')}
      <button class="main" style="width:100%;margin-top:16px">${t.begin}</button></form></section>`;
    return;
  }
  const q = byId[p.id], me = p.who[p.at];
  const chips = `<div class="lives">${p.who.map((w, i) => `<span class="${!w.lives ? 'out' : i === p.at && p.phase === 'ask' ? 'on' : ''}">${esc(w.name)}${w.lives ? ' ' + '●'.repeat(w.lives) : ''}</span>`).join('')}</div>`;
  let body;
  if (p.phase === 'ask') body = `<p style="margin-top:8px"><b>${esc(t.turn(me.name))}</b></p>${sayForm(t)}<div class="under"><p id="msg">${esc(msg)}</p><button class="text" data-do="give">${t.give}</button></div>`;
  else if (p.phase === 'miss') body = `<div class="got"><span class="big" style="font-size:28px">${esc(me.lives ? t.loses(me.name) : t.out(me.name))}</span></div><button class="main" data-do="turn">${t.nextTurn}</button>`;
  else if (p.phase === 'won') body = `<div class="got"><span class="big" style="font-size:26px">${esc(t.wonThis(p.winner))}</span></div><p class="more">${t.qOf(p.n, p.total)}</p><button class="main" data-do="round">${t.nextQ}</button>`;
  else {
    const best = Math.max(0, ...p.who.map(w => p.pts[w.name] || 0)), tops = p.who.filter(w => (p.pts[w.name] || 0) === best).map(w => w.name);
    body = `<div class="got"><span class="big" style="font-size:26px">${esc(best ? t.wins(tops.join(' / ')) : t.tie)}</span></div><p class="more">${p.who.map(w => `${esc(w.name)} ${p.pts[w.name] || 0}`).join(' · ')}</p><button class="main" data-do="round">${t.more}</button>`;
  }
  app.innerHTML = `${bar(true)}<section class="slab">${chips}${clockHtml(p.phase === 'ask' ? p.end : 0)}<h2 class="ask">${q[S.lang]}</h2>${body}
    ${p.used.length ? `<p class="more">${t.said}: ${esc(p.used.slice(-8).reverse().join(', '))}${p.used.length > 8 ? '…' : ''}</p>` : ''}</section>`;
  if (p.phase === 'ask') runClock(p.end, p.sec, lose);
}
function round(n, fresh) {
  const prev = S.party;
  const skip = [...spoilers(), prev?.id], q = shuffled(bank.prompts.filter(x => x.answers.length >= 25 && !skip.includes(x.id)))[0];
  msg = '';
  const names = prev?.who?.length ? prev.who.map(w => w.name) : S.names.map(x => x.trim()).filter(Boolean);
  S.party = { id: q.id, who: names.map(name => ({ name, lives: 2 })), at: 0, used: [], phase: 'ask',
    end: Date.now() + S.partySec * 1000 + 900, n: n || 1, total: S.partyQs, sec: S.partySec, pts: fresh || !prev ? {} : prev.pts };
  render(true);
}
function pass() {
  const p = S.party;
  do p.at = (p.at + 1) % p.who.length; while (!p.who[p.at].lives);
  p.phase = 'ask'; p.end = Date.now() + p.sec * 1000; msg = ''; render(true);
}
function lose() {
  const p = S.party; if (p.phase !== 'ask') return;
  p.who[p.at].lives--; plop(0);
  const alive = p.who.filter(w => w.lives);
  if (alive.length <= 1) {
    p.winner = alive[0]?.name || '';
    if (p.winner) p.pts[p.winner] = (p.pts[p.winner] || 0) + 1;
    p.phase = p.n < p.total ? 'won' : 'done';
  } else p.phase = 'miss';
  render('.slab .main');
}

// ---- Input ----
const ACT = {
  home() { S.view = 'home'; if (S.run?.mode !== 'daily') S.run = null; S.party = null; render(); },
  lang() { const typed = $('#answer')?.value; S.lang = S.lang === 'en' ? 'hi' : 'en'; msg = ''; render(); if (typed) $('#answer').value = typed; $('[data-do=lang]').focus(); },
  sound() { S.sound = !S.sound; $('[data-do=sound]').textContent = T().sound(S.sound); save(); if (S.sound) plop(2); },
  help(after) {
    const t = T(); help.innerHTML = `<h2>${t.helpT}</h2>${t.help.map(x => `<p>${x}</p>`).join('')}<form method="dialog"><button class="main">${t.ok}</button></form>`;
    help.onclose = () => { S.helped = true; save(); if (typeof after === 'function') after(); }; help.showModal();
  },
  daily() {
    const d = today(), r = S.run;
    if (S.days[d]) { S.run = { mode: 'daily', day: d, ids: dailyIds(d), i: 6, res: S.days[d], end: 0 }; S.view = 'result'; return render(); }
    if (r?.mode === 'daily' && r.day === d) { S.view = 'play'; return render(true); }
    const go = () => begin('daily', dailyIds(d), d);
    S.helped ? go() : ACT.help(go);
  },
  packs() { S.view = 'packs'; if (S.run?.mode !== 'daily') S.run = null; render(); },
  party() { S.view = 'party'; S.party = null; render(); },
  skip() { settle({ tier: 0 }); },
  next() {
    const r = S.run;
    if (r.i + 1 < r.ids.length) { r.i++; msg = ''; if (r.end) r.end = Date.now() + SECONDS * 1000; render(true); }
    else { S.view = 'result'; render(); }
  },
  async copy() {
    const b = $('[data-do=copy]'); let ok = true;
    try { await navigator.clipboard.writeText(shareText()); } catch { ok = false; }
    b.textContent = ok ? T().copied : T().copyNo; setTimeout(() => { if (b.isConnected) b.textContent = T().copy; }, 1800);
  },
  add() { S.names.push(''); render('#p' + (S.names.length - 1)); },
  give() { lose(); }, turn() { pass(); }, round() { const p = S.party; if (!p) return; return p.phase === 'done' ? round(1, true) : round(p.n + 1); }
};
app.addEventListener('click', e => {
  const b = e.target.closest('[data-do],[data-pack],[data-qs],[data-sec]'); if (!b) return;
  if (b.dataset.qs) { S.partyQs = +b.dataset.qs; save(); return render(); }
  if (b.dataset.sec) { S.partySec = +b.dataset.sec; save(); return render(); }
  if (b.dataset.do) return ACT[b.dataset.do]();
  const hide = spoilers(), pool = bank.prompts.filter(q => (!b.dataset.pack || q.pack === b.dataset.pack) && !hide.includes(q.id));
  begin('practice', shuffled(pool).slice(0, 8).map(q => q.id));
});
app.addEventListener('input', e => { if (e.target.dataset.n) { S.names[e.target.dataset.n] = e.target.value; save(); } });
app.addEventListener('change', e => { if (e.target.id === 'timer') { S.timer = e.target.checked; save(); } });
app.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'names') {
    if (S.names.filter(n => n.trim()).length < 2) { $('#msg').textContent = T().need; return; }
    return round(1, true);
  }
  const typed = $('#answer').value.trim(); if (!typed) return;
  const p = S.view === 'party' && S.party, m = match(byId[p ? p.id : S.run.ids[S.run.i]], typed);
  if (!m) return complain(T().no(typed));
  if (m.many) return complain(which(m.many));
  if (!p) return settle({ tier: m.hit.tier, name: m.hit.name, fixed: !!m.fixed });
  if (p.used.includes(m.hit.name)) return complain(T().used);
  p.used.push(m.hit.name); plop(m.hit.tier); pass();
});

function boot(kept) {
  try { Object.assign(S, kept?.days ? kept : JSON.parse(localStorage.getItem(KEY) || '{}')); } catch {}
  const r = S.run;
  // An unfinished dive from an earlier day is over.
  if (r && (r.ids.some(id => !byId[id]) || r.mode === 'daily' && r.day !== today() && S.view !== 'result')) { S.run = null; S.view = 'home'; }
  if (!S.run && /play|result/.test(S.view) || S.party && !byId[S.party.id]) { S.view = 'home'; S.party = null; }
  render(); scene.settle();
}
boot();
}
