const state = { products: [], shops: [], answers: [], vibe: '', section: 'both', budget: Infinity, queue: [], current: 0, picks: [], consent: false, card: null, cardFile: null };
const budgetQuestion = ["What's your budget? Are you cheap?", [["€20. I'm literally cheap 🧍", 'budget20'], ['€50. Mid-range menace', 'budget50'], ["Money isn't real. I have aura", 'budget∞']]];
const questionPool = [
  ['Be honest. Are you unemployed?', [['Unemployed and thriving 💀', 'grunge'], ['Student. Broke. Delulu.', 'y2k'], ["I resell on Vinted, I'm basically a CEO", 'streetwear'], ['Employed. Quietly judging everyone', 'oldmoney']]],
  ['Your screen time last week was…', [['9 hours a day. Doom scrolling is cardio', 'grunge'], ['6-7 hours 🤷 (6-7!!)', 'y2k'], ["I don't check. I AM the algorithm", 'streetwear'], ['2 hours. I touch grass, unc', 'oldmoney']]],
  ['Pick your last crash-out:', [['Missed the last Luas home', 'grunge'], ['Someone wore my fit first 😤', 'y2k'], ['WiFi died mid-game', 'streetwear'], ['Barista spelt my name wrong. Again.', 'oldmoney']]],
  ['Your aura right now is:', [['-1000. Villain arc loading', 'grunge'], ['+1000. Main character, obviously', 'y2k'], ['Locked in. Fresh drip only', 'streetwear'], ['Quiet luxury. Unbothered', 'oldmoney']]],
  ['Spice bag or chicken fillet roll?', [['Spice bag at 2am, no regrets', 'grunge'], ["Both. I'm delulu and hungry", 'y2k'], ['Chicken fillet roll, Centra royalty', 'streetwear'], ['Brunch board in Ranelagh, actually', 'oldmoney']]],
  ["It's lashing rain (again). Your move?", [['Docs on, puddles fear me', 'grunge'], ['Fluffy pink coat. Ruined. Worth it', 'y2k'], ['Puffer jacket, hood up, locked in', 'streetwear'], ['Waxed jacket and a flask of tea ☕', 'oldmoney']]],
  ['The Luas is late. You:', [['Walk. Villain arc.', 'grunge'], ['Film a TikTok rant about it', 'y2k'], ['Lime scooter, no cap', 'streetwear'], ['Taxi. Obviously.', 'oldmoney']]],
  ['Pick your Irish mammy phrase:', [["Wear a coat, you'll get your death", 'grunge'], ["Is THAT what you're wearing out?", 'y2k'], ["There's food at home", 'streetwear'], ["Don't be getting notions", 'oldmoney']]],
  ['Your Irish dancing era:', [['Quit after one feis. Rebel.', 'grunge'], ['Riverdance in my bedroom, iconic', 'y2k'], ['Only at weddings after 11pm', 'streetwear'], ['Watched from the balcony, as one does', 'oldmoney']]],
  ['Tayto or King?', [["King. I'm a rebel", 'grunge'], ["Whatever's pink for the aesthetic", 'y2k'], ["Whatever the Spar has, I'm not picky", 'streetwear'], ["Tayto cheese and onion. It's heritage 🇮🇪", 'oldmoney']]],
  ['Your county GAA jersey is…', [['Vintage, faded, 1990s', 'grunge'], ['Cropped and styled with a mini skirt', 'y2k'], ['Worn with Air Forces daily', 'streetwear'], ['Framed. On the wall.', 'oldmoney']]],
  ['Pick a Dublin side quest:', [["Gig at Whelan's", 'grunge'], ['Grafton Street photo dump 📸', 'y2k'], ['Sneaker hunt on Drury Street', 'streetwear'], ['Afternoon tea at the Shelbourne', 'oldmoney']]],
  ["Someone says 'it's grand'. They mean:", [['It is absolutely not grand', 'grunge'], ['Slay, actually', 'y2k'], ['Chill, no stress', 'streetwear'], ['A strongly worded email is coming', 'oldmoney']]]
];
let currentQuestion = null;
let answerLocked = false;
const sectionStep = ['Where do you rummage?', [['Menswear 👔', 'menswear'], ['Womenswear 👗', 'womenswear'], ['Both. I rummage everywhere 🛍️', 'both']]];
const $ = (id) => document.getElementById(id);
function show(id) { document.querySelectorAll('.screen').forEach((section) => section.classList.add('hidden')); $(id).classList.remove('hidden'); if (id === 'picks') renderSecondhandLinks(); window.scrollTo(0, 0); }
function sessionId() { let id = sessionStorage.getItem('rummage-session'); if (!id) { id = crypto.randomUUID(); sessionStorage.setItem('rummage-session', id); } return id; }
function saveEvent(event) { if (!state.consent) return; fetch('/api/events', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ sessionId: sessionId(), timestamp: new Date().toISOString(), consent: true, ...event }) }).catch(() => {}); }
function shuffle(items) { const shuffled = [...items]; for (let index = shuffled.length - 1; index > 0; index -= 1) { const swapIndex = Math.floor(Math.random() * (index + 1)); [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]]; } return shuffled; }
function randomQuestions() { const shuffled = shuffle(questionPool).slice(0, 4); return [shuffled[0], budgetQuestion, ...shuffled.slice(1)]; }
function renderQuestion() { currentQuestion = Adaptive.nextQuestion(state.history); if (!currentQuestion) return finishQuiz(); const [question, answers] = currentQuestion; $('question-count').textContent = `QUESTION ${state.history.length + 1} / 5`; $('question-text').textContent = question; $('progress-bar').style.width = `${(state.history.length / 5) * 100}%`; $('answers').replaceChildren(...answers.map(([label, vibe]) => { const button = document.createElement('button'); button.textContent = label; button.onclick = () => answerQuestion(label, vibe); return button; })); }
function answerQuestion(answer, vibe) { if (answerLocked || !currentQuestion) return; answerLocked = true; state.consent = $('consent').checked; state.answers.push(vibe); state.history.push({ question: currentQuestion[0], value: vibe }); saveEvent({ type: 'quiz_answer', answer }); const toast = document.createElement('div'); toast.className = 'roast-toast'; toast.textContent = Adaptive.roast(answer, vibe, state.history); document.body.append(toast); setTimeout(() => { toast.remove(); answerLocked = false; renderQuestion(); }, 1200); }
function finishQuiz() { const scores = { grunge: 0, y2k: 0, oldmoney: 0, streetwear: 0 }; state.answers.forEach((vibe) => { if (scores[vibe] !== undefined) scores[vibe] += 1; }); const highScore = Math.max(...Object.values(scores)); const tiedVibes = Object.keys(scores).filter((vibe) => scores[vibe] === highScore); state.vibe = tiedVibes[Math.floor(Math.random() * tiedVibes.length)]; state.budget = state.answers.includes('budget20') ? 20 : state.answers.includes('budget50') ? 50 : Infinity; saveEvent({ type: 'vibe', vibe: state.vibe }); show('result'); renderCard(); }
function makeQueue() { state.queue = Vibes.makeQueue(state.products, state.vibe, state.budget, state.section); state.current = 0; }
function responsiveImage(url) { return { src: url.replace(/width=\d+$/, 'width=1200'), srcset: `${url.replace(/width=\d+$/, 'width=600')} 600w, ${url.replace(/width=\d+$/, 'width=1200')} 1200w, ${url.replace(/width=\d+$/, 'width=1800')} 1800w` }; }
function renderProduct() { const product = state.queue[state.current]; if (!product) return renderPicks(); const shop = state.shops.find((item) => item.id === product.shopId); const image = responsiveImage(product.image); $('swipe-note').textContent = `${state.current + 1} / ${state.queue.length} · ${state.budget === Infinity ? 'no budget cap' : `under €${state.budget}`}`; $('product-card').innerHTML = `<img src="${image.src}" srcset="${image.srcset}" sizes="(max-width: 540px) 100vw, 540px" loading="lazy" decoding="async" alt="${product.title}"><div class="product-info"><p class="eyebrow">${shop?.name || 'Dublin Shop'}</p>${product.stretch ? '<small>Stretch pick</small>' : ''}<h3>${product.title}</h3><span class="price">€${product.price}</span></div>`; }
function swipe(cop) { const product = state.queue[state.current]; if (!product) return; if (cop) state.picks.push(product); saveEvent({ type: 'swipe', productId: product.id, decision: cop ? 'cop' : 'drop' }); state.current += 1; renderProduct(); }
function renderPicks() { const picks = state.picks.length ? state.picks : state.queue.slice(0, 2); $('picks-grid').replaceChildren(...picks.map((product) => { const shop = state.shops.find((item) => item.id === product.shopId); const image = responsiveImage(product.image); const link = document.createElement('a'); link.className = 'pick'; link.href = product.url; link.target = '_blank'; link.rel = 'noopener'; link.innerHTML = `<img src="${image.src}" srcset="${image.srcset}" sizes="(max-width: 540px) 50vw, 270px" loading="lazy" decoding="async" alt="${product.title}"><div><h3>${product.title}</h3><p>€${product.price}</p><p>${shop?.name || 'Dublin Shop'}</p></div>`; link.addEventListener('click', () => saveEvent({ type: 'click', productId: product.id })); return link; })); show('picks'); }
function renderShops() { $('shops-list').replaceChildren(...state.shops.map((shop) => { const card = document.createElement('article'); card.className = 'shop'; card.innerHTML = `<h3>${shop.name}</h3><p>${shop.address}<br>${shop.hours}</p><div class="shop-links"><a href="${shop.mapUrl}" target="_blank" rel="noopener">Map ↗</a>${shop.instagram ? `<a href="${shop.instagram}" target="_blank" rel="noopener">Instagram ↗</a>` : ''}<a href="${shop.website}" target="_blank" rel="noopener">Website ↗</a></div>`; return card; })); show('shops'); }
// Section step: not counted in the 5 questions and never saved; it only picks products and the card's pieces.
function renderSectionStep() { const [question, answers] = sectionStep; $('question-count').textContent = 'BEFORE WE START'; $('question-text').textContent = question; $('progress-bar').style.width = '0%'; $('answers').replaceChildren(...answers.map(([label, section]) => { const button = document.createElement('button'); button.textContent = label; button.onclick = () => { state.section = section; renderQuestion(); }; return button; })); }
function shareUrl() { return location.origin + location.pathname.replace(/index\.html$/, ''); }
function renderCard() {
  const card = Vibes.cardContent(state.products, state.vibe, state.section);
  state.card = card; state.cardFile = null;
  $('vibe-title').textContent = card.name;
  $('vibe-canvas').setAttribute('aria-label', `${card.name}: ${card.callouts.map(([label, text]) => `${label}: ${text}`).join('. ')}`);
  ['download-button', 'share-button'].forEach((id) => { $(id).disabled = true; });
  // Draw, then prepare the PNG ahead of time so Share runs straight from the tap (Safari needs that).
  VibeCard.render($('vibe-canvas'), card, { url: shareUrl().replace(/^https?:\/\//, '') }).then((canvas) => {
    canvas.toBlob((blob) => { if (state.card !== card || !blob) return; state.cardFile = new File([blob], 'my-rummage-dublin-vibe.png', { type: 'image/png' }); ['download-button', 'share-button'].forEach((id) => { $(id).disabled = false; }); }, 'image/png');
  });
}
function isIOS() { return /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
function canShareFile() { return !!(state.cardFile && navigator.canShare && navigator.canShare({ files: [state.cardFile] })); }
function downloadCard() {
  if (!state.cardFile) return;
  // iPhone Safari ignores download links; its share sheet has "Save Image" instead.
  if (isIOS() && canShareFile()) { navigator.share({ files: [state.cardFile] }).catch(() => {}); return; }
  const url = URL.createObjectURL(state.cardFile); const link = document.createElement('a'); link.href = url; link.download = state.cardFile.name; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
}
async function shareCard() {
  const text = `I'm a ${state.card?.name || 'menace'} apparently 💀 Find your Vibe: ${shareUrl()}`;
  try {
    if (canShareFile()) await navigator.share({ files: [state.cardFile], text });
    else if (navigator.share) await navigator.share({ title: 'My Rummage Dublin Vibe', text });
    else { await navigator.clipboard?.writeText(text); $('share-button').textContent = 'Copied!'; }
  } catch {}
}
let dragStart = 0; $('product-card').addEventListener('pointerdown', (event) => { dragStart = event.clientX; $('product-card').setPointerCapture(event.pointerId); }); $('product-card').addEventListener('pointerup', (event) => { const delta = event.clientX - dragStart; if (Math.abs(delta) > 55) swipe(delta > 0); });
// Real visible height (Safari toolbars included), for every browser: old phones lack CSS dvh.
function setAppHeight() { document.documentElement.style.setProperty('--app-h', `${window.innerHeight}px`); }
setAppHeight(); window.addEventListener('resize', setAppHeight); window.addEventListener('orientationchange', setAppHeight);
$('start-button').onclick = () => { state.answers = []; state.history = []; state.section = 'both'; answerLocked = false; show('quiz'); renderSectionStep(); };
$('download-button').onclick = downloadCard; $('share-button').onclick = shareCard; $('cop-button').onclick = () => { makeQueue(); show('swipe'); renderProduct(); }; $('drop-button').onclick = () => swipe(false); $('cop-now-button').onclick = () => swipe(true); $('finish-button').onclick = renderPicks; $('shops-button').onclick = renderShops; $('again-button').onclick = () => show('landing');
Promise.all([fetch('data/products.json').then((response) => response.json()), fetch('data/shops.json').then((response) => response.json())]).then(([products, shops]) => { state.products = products; state.shops = shops; }).catch(() => { $('start-button').disabled = true; $('start-button').textContent = 'Data is taking a sec'; });

function renderSecondhandLinks() { const queries = { grunge: 'grunge vintage', y2k: 'y2k', streetwear: 'vintage streetwear', oldmoney: 'vintage cashmere' }; const query = encodeURIComponent(queries[state.vibe]); const box = $('secondhand-links'); box.replaceChildren(); box.append('Not feeling it? Keep it secondhand 👇 '); [['Vinted', `https://www.vinted.ie/catalog?search_text=${query}`], ['Depop', `https://www.depop.com/search/?q=${query}`]].forEach(([label, href]) => { const link = document.createElement('a'); link.href = href; link.target = '_blank'; link.rel = 'noopener'; link.textContent = `${label} ↗`; box.append(link); }); }
