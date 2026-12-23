/* सेटिङ सम्झना, पूरा पाठ, खोज/लिङ्क, नित्य अभिलेख, नेपाली भावार्थ */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const load = (k, d) => { try { return JSON.parse(localStorage.getItem('stotra-' + k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem('stotra-' + k, JSON.stringify(v)); } catch {} };

/* भावार्थ: शीर्षक → सरल नेपाली */
const MEANING = {
  'शिव-गुरु वन्दना': 'कल्याणस्वरूप गुरु, सत्-चित्-आनन्दका मूर्ति, प्रपञ्चभन्दा पर, शान्त र तेजस्वी शिवलाई नमस्कार। परमात्माले हामी गुरु-शिष्य दुवैको रक्षा र पालन गरून्; हाम्रो अध्ययन तेजिलो होस्, हामीबीच द्वेष नहोस्।',
  'गुरु मन्त्र': 'गुरु नै ब्रह्मा, विष्णु र महेश्वर हुनुहुन्छ। गुरु साक्षात् परब्रह्म हुनुहुन्छ; त्यस्ता गुरुलाई नमस्कार।',
  'त्वमेव माता': 'तपाईं नै आमा, बुबा, बन्धु र साथी हुनुहुन्छ। तपाईं नै विद्या, धन र मेरो सर्वस्व हुनुहुन्छ, हे देवाधिदेव।',
  'गजाननं भूतगणादि सेवितं': 'हात्तीको मुख भएका, गणहरूले सेवा गरेका, कैथ र जामुनको सार ग्रहण गर्ने, उमाका पुत्र, शोक नाश गर्ने विघ्नेश्वरका चरणकमलमा नमस्कार।',
  'विघ्ननाशक मंत्र': 'बाङ्गो सुँड र विशाल शरीर भएका, करोडौँ सूर्यसमान तेजस्वी देव, मेरा सबै काम सधैँ निर्विघ्न पारिदिनुहोस्।',
  'विघ्ननाशक स्तुति': 'सेतो वस्त्र लगाएका, सर्वव्यापी, चन्द्रमाजस्तो वर्ण, चार भुजा र प्रसन्न मुख भएका प्रभुको सबै विघ्न शान्त होस् भनी ध्यान गरौँ।',
  'विष्णु वन्दना': 'जसको कृपाले गुँगो बोल्न सक्छ र लङ्गडोले पहाड नाघ्छ, ती परमानन्द माधवलाई वन्दना। विष्णुरूप व्यास र व्यासरूप विष्णु, ब्रह्मज्ञानका भण्डार वसिष्ठवंशीलाई नमस्कार।',
  'विष्णु ध्यान श्लोक': 'शान्त स्वरूप, शेषनागमा शयन गर्ने, नाभिमा कमल भएका, विश्वका आधार, आकाशझैँ व्यापक, मेघवर्ण, लक्ष्मीपति, योगीले ध्यानमा पाउने, संसारको भय हर्ने सबै लोकका एक स्वामी विष्णुलाई वन्दना।',
  'कर्पूरगौरं': 'कपूरझैँ गोरा, करुणाका अवतार, संसारका सार, सर्पको माला लगाएका, भक्तको हृदयकमलमा सधैँ बस्ने शिवलाई पार्वतीसहित नमस्कार।',
  'महामृत्युञ्जय मन्त्रः': 'सुगन्धित र पोषण बढाउने त्रिनेत्र शिवको हामी उपासना गर्छौँ। पाकेको काँक्रो लहराबाट छुटेझैँ हामी मृत्युको बन्धनबाट मुक्त होऔँ, अमरत्वबाट होइन।',
  'नारायणि स्तुति': 'सबै मङ्गलकी पनि मङ्गल, कल्याणी, सबै मनोरथ पूरा गर्ने, शरण दिने, त्रिनेत्रा गौरी नारायणी, तपाईंलाई नमस्कार।',
  'सर्वसमर्पण': 'शरीर, वाणी, मन, इन्द्रिय, बुद्धि वा स्वभावले जे-जति गर्छु, ती सबै परमेश्वर श्री सदाशिवमा समर्पण गर्छु।',
  'पूर्ण मन्त्र': 'त्यो (ब्रह्म) पूर्ण छ, यो (जगत्) पनि पूर्ण छ। पूर्णबाट पूर्ण प्रकट हुन्छ; पूर्णबाट पूर्ण झिक्दा पनि पूर्ण नै बाँकी रहन्छ।',
  'सर्वे भवन्तु सुखिनः': 'सबै सुखी होऊन्, सबै निरोगी रहून्, सबैले शुभ देखून्, कसैले दुःख भोग्न नपरोस्।',
  'असतो मा': 'मलाई असत्यबाट सत्यतर्फ, अन्धकारबाट प्रकाशतर्फ र मृत्युबाट अमरत्वतर्फ लैजानुहोस्।'
};

/* १. सेटिङ सम्झने */
changeFont(load('font', fIdx) - fIdx);
changeScrollSpeed(load('speed', autoScrollSpeed) - autoScrollSpeed);
document.addEventListener('click', () => { save('font', fIdx); save('speed', autoScrollSpeed); });
window.addEventListener('pagehide', () => { save('font', fIdx); save('speed', autoScrollSpeed); });

const blocks = $$('.mantra-block');
const tabOf = b => b.closest('.stotra-section').id.slice(4);
const tabBtn = k => $$('#tabNav .tab-btn').find(b => b.dataset.tab === k);
const titleOf = b => $('.mantra-label', b)?.textContent.trim() || '';

/* पूरा पाठ */
const bar = el('div', 'path-bar'); document.body.append(bar);
function setFull(on) {
  document.body.classList.toggle('full-path', on);
  fullBtn.textContent = on ? 'पूरा पाठबाट निस्कनुहोस्' : 'पूरा पाठ सुरु गर्नुहोस्';
  if (on) window.scrollTo(0, 0);
  progress();
}
function progress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  if (document.body.classList.contains('full-path')) {
    const sec = $$('.stotra-section').find(s => s.getBoundingClientRect().bottom > innerHeight / 2);
    if (sec) $$('#tabNav .tab-btn').forEach(t => t.classList.toggle('active', t.dataset.tab === sec.id.slice(4)));
  }
  bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
}

function go(id) {
  const b = document.getElementById(id);
  if (!b || !b.classList.contains('mantra-block')) return;
  setFull(false);
  showTab(tabOf(b), tabBtn(tabOf(b)));
  setTimeout(() => b.scrollIntoView({ block: 'center' }), 250);
}

/* लिङ्क र भावार्थ बटन */
blocks.forEach(b => {
  if (!b.id || !titleOf(b)) return;
  const row = el('div', 'block-tools'), link = el('button', '', '🔗 लिङ्क');
  link.onclick = async () => {
    const url = location.origin + location.pathname + '#' + b.id;
    try { await navigator.clipboard.writeText(url); link.textContent = '✓ कपी भयो'; }
    catch { location.hash = b.id; link.textContent = 'ठेगाना-पट्टीबाट कपी गर्नुहोस्'; }
    setTimeout(() => link.textContent = '🔗 लिङ्क', 2500);
  };
  row.append(link);
  const m = MEANING[titleOf(b)];
  if (m) {
    const d = el('details', 'meaning');
    d.append(el('summary', '', 'भावार्थ'), el('p', '', m), el('small', '', 'AI ले तयार पारेको सरल भावार्थ; विद्वान्‌सँग रुजु गर्नुहोस्।'));
    b.append(d);
  }
  b.append(row);
});

/* साधन-पाना: खोज, पूरा पाठ, अभिलेख */
const fab = el('button', 'tool-fab', '🔍'); fab.setAttribute('aria-label', 'खोज, पूरा पाठ र अभिलेख');
const dlg = el('dialog', 'tool-dlg');
const close = el('button', 'tool-close', '✕'); close.setAttribute('aria-label', 'बन्द गर्नुहोस्');
const input = el('input'); input.type = 'search'; input.placeholder = 'स्तोत्र वा श्लोकको शब्द खोज्नुहोस्';
input.setAttribute('aria-label', input.placeholder);
const results = el('div', 'tool-results'), fullBtn = el('button', 'tool-main'), doneBtn = el('button', 'tool-main'), stats = el('p');
dlg.append(close, input, results, fullBtn, el('h3', '', 'नित्य पाठ अभिलेख'), stats, doneBtn);
document.body.append(fab, dlg);

const key = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-');
function record() {
  const days = new Set(load('days', [])), d = new Date(), today = days.has(key(d));
  if (!today) d.setDate(d.getDate() - 1);
  let streak = 0;
  while (days.has(key(d))) { streak++; d.setDate(d.getDate() - 1); }
  stats.textContent = `लगातार: ${streak} दिन · जम्मा: ${days.size} दिन`;
  doneBtn.textContent = today ? '✓ आजको पाठ सम्पन्न (हटाउन थिच्नुहोस्)' : 'आजको पाठ सम्पन्न भयो';
}
doneBtn.onclick = () => {
  const days = new Set(load('days', [])), k = key(new Date());
  days.has(k) ? days.delete(k) : days.add(k);
  save('days', [...days]); record();
};
input.oninput = () => {
  const norm = s => s.normalize('NFC').toLowerCase().replace(/[\s\u200c\u200d-]+/g, '');
  const q = norm(input.value); results.textContent = '';
  if (!q) return;
  const hits = blocks.filter(b => titleOf(b) && norm(titleOf(b) + ($('.shloka', b)?.textContent || '')).includes(q));
  hits.slice(0, 20).forEach(b => {
    const r = el('button', '', titleOf(b));
    r.onclick = () => { dlg.close(); go(b.id); };
    results.append(r);
  });
  if (!hits.length) results.append(el('p', '', 'भेटिएन। अर्को शब्द देवनागरीमा लेख्नुहोस्।'));
};
fab.onclick = () => { record(); dlg.showModal(); };
close.onclick = () => dlg.close();
fullBtn.onclick = () => { dlg.close(); setFull(!document.body.classList.contains('full-path')); };
document.addEventListener('click', e => {
  if (e.target.closest('.tab-btn, .tab-menu-item') && document.body.classList.contains('full-path')) setFull(false);
}, true);

/* पढेको ठाउँ सम्झने */
let timer;
window.addEventListener('scroll', () => {
  progress();
  clearTimeout(timer);
  timer = setTimeout(() => {
    const b = blocks.find(x => x.offsetParent && x.id && x.getBoundingClientRect().bottom > innerHeight / 2);
    if (b) save('place', { id: b.id, full: document.body.classList.contains('full-path'), y: scrollY });
  }, 400);
}, { passive: true });

setFull(false);
const place = load('place', null);
window.addEventListener('load', () => {
  if (location.hash) go(location.hash.slice(1));
  else if (place?.full) { setFull(true); setTimeout(() => scrollTo(0, place.y), 300); }
  else if (place && place.y > 300) go(place.id);
});
window.addEventListener('hashchange', () => go(location.hash.slice(1)));
})();
