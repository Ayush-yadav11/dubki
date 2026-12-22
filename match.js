// Reads the question bank and decides whether a typed answer is on the list.
// Works for English letters, Hinglish spellings and Devanagari.
(function (root) {
  function parse(text) {
    const packs = [], prompts = [];
    let q = null;
    for (const raw of text.split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      if (line[0] === '#') {
        const [id, en, hi] = line.slice(1).split('|').map(s => s.trim());
        packs.push({ id, en, hi });
      } else if (line[0] === '?') {
        const [id, en, hi, flag] = line.slice(1).split('|').map(s => s.trim());
        q = { id, en, hi, people: flag === 'p', pack: packs[packs.length - 1].id, answers: [] };
        prompts.push(q);
      } else {
        const tier = +line[0];
        for (const item of line.slice(1).split(',')) {
          const names = item.split('=').map(s => s.trim()).filter(Boolean);
          if (names.length) q.answers.push({ name: names[0], names, tier });
        }
      }
    }
    return { packs, prompts };
  }

  const CONS = { 'क':'k','ख':'kh','ग':'g','घ':'gh','ङ':'n','च':'ch','छ':'chh','ज':'j','झ':'jh','ञ':'n','ट':'t','ठ':'th','ड':'d','ढ':'dh','ण':'n','त':'t','थ':'th','द':'d','ध':'dh','न':'n','प':'p','फ':'ph','ब':'b','भ':'bh','म':'m','य':'y','र':'r','ल':'l','व':'v','श':'sh','ष':'sh','स':'s','ह':'h','ळ':'l' };
  const VOW = { 'अ':'a','आ':'aa','इ':'i','ई':'i','उ':'u','ऊ':'u','ए':'e','ऐ':'ai','ओ':'o','औ':'au','ऑ':'o','ऍ':'e','ऋ':'ri' };
  const SIGN = { 'ा':'aa','ि':'i','ी':'i','ु':'u','ू':'u','े':'e','ै':'ai','ो':'o','ौ':'au','ॉ':'o','ॅ':'e','ृ':'ri' };
  const isHindi = s => /[\u0900-\u097F]/.test(s);

  function latin(s) {
    s = s.normalize('NFD').replace(/\u093C/g, '');
    let out = '';
    for (let i = 0; i < s.length; i++) {
      const c = s[i], next = s[i + 1];
      if (CONS[c]) {
        out += CONS[c];
        if (SIGN[next]) { out += SIGN[next]; i++; }
        else if (next === '\u094D') i++;
        else if (next && (CONS[next] || VOW[next] || /[ंँ]/.test(next))) out += 'a';
      } else if (VOW[c]) out += VOW[c];
      else if (/[ंँ]/.test(c)) out += 'n';
      else if (/[०-९]/.test(c)) out += c.charCodeAt(0) - 0x966;
      else out += c;
    }
    return out;
  }

  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/['’.]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

  // One key for the many ways a Hindi word is spelled in English letters.
  const sound = s => plain(s).split(' ').map(w => w
    .replace(/x/g, 'ks').replace(/ph/g, 'f').replace(/ck/g, 'k').replace(/chh?/g, 'C')
    .replace(/c/g, 'k').replace(/q/g, 'k').replace(/([kgjtdbs])h/g, '$1').replace(/w/g, 'v').replace(/z/g, 'j')
    .replace(/ee|ii|y/g, 'i').replace(/oo|ou/g, 'u').replace(/(.)\1+/g, '$1')
    .replace(/(.)a$/, '$1')).join('');
  // Written Hindi leaves the short "a" unmarked, so compare without it.
  const bones = s => sound(s).replace(/a/g, '').replace(/m(?=[pbf])/g, 'n').replace(/ie|ei/g, 'e');

  function distance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let two = [], one = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      for (let j = 1; j <= b.length; j++) {
        row[j] = Math.min(one[j] + 1, row[j - 1] + 1, one[j - 1] + (a[i - 1] !== b[j - 1]));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], two[j - 2] + 1);
      }
      two = one; one = row;
    }
    return one[b.length];
  }

  const squash = s => plain(s).replace(/ /g, '');

  function index(q) {
    if (q.index) return q.index;
    q.index = [];
    for (const a of q.answers) for (const n of a.names) {
      const w = plain(n).split(' ').filter(Boolean);
      const words = q.people ? w.filter(x => x.length > 2) : [];
      // Every trailing run of words, squashed: "Martin-Jenkins" typed as one word still lands.
      const subs = q.people ? w.map((_, i) => w.slice(i).join('')).filter(x => x.length > 4) : [];
      q.index.push({ a, full: squash(n), sound: sound(n), bones: bones(n), words, subs });
    }
    return q.index;
  }

  const unique = list => [...new Set(list.map(e => e.a))];

  // -> {hit: answer, fixed: bool} | {many: [answers]} | null
  function match(q, typed) {
    const hindi = isHindi(typed), t = hindi ? latin(typed) : typed;
    const full = squash(t), key = sound(t), bone = bones(t), idx = index(q);
    if (!full) return null;
    const settle = list => {
      const u = unique(list);
      return u.length === 1 ? { hit: u[0] } : u.length ? { many: u } : null;
    };
    // A bare surname or short form must beat a sound-alike full name of somebody else.
    const steps = [e => e.full === full];
    if (q.people) {
      if (!plain(t).includes(' ')) {
        steps.push(e => e.words.includes(full), e => e.words.some(w => sound(w) === key));
        if (hindi && bone.length > 1) steps.push(e => e.words.some(w => bones(w) === bone));
      }
      steps.push(e => e.subs.includes(full));
    }
    steps.push(e => e.sound === key);
    if (hindi && bone.length > 1) steps.push(e => e.bones === bone);
    for (const step of steps) {
      const r = settle(idx.filter(step));
      if (r) return r;
    }
    // Small typos only: short words must be spelled right, and two equally close answers are refused.
    const max = full.length >= 10 ? 2 : full.length >= 6 ? 1 : 0;
    if (!max || hindi && bone.length < 4) return null;
    let best = max + 1, near = [];
    for (const e of idx) {
      if (e.full.length < 5 || e.full[0] !== full[0]) continue;
      const d = hindi ? distance(e.bones, bone, 1) : distance(e.full, full, max);
      if (d < best) { best = d; near = [e]; } else if (d === best && d <= max) near.push(e);
    }
    const u = unique(near);
    return best <= max && u.length === 1 ? { hit: u[0], fixed: true } : null;
  }

  root.DubkiMatch = { parse, match, latin, sound };
})(typeof window === 'undefined' ? globalThis : window);
