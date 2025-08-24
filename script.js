const AR_LETTERS = [
  { l:"أ", word:"أرنب", emoji:"🐰" },
  { l:"ب", word:"بطة", emoji:"🦆" },
  { l:"ت", word:"تفاح", emoji:"🍎" },
  { l:"ث", word:"ثعلب", emoji:"🦊" },
  { l:"ج", word:"جمل", emoji:"🐪" },
  { l:"ح", word:"حصان", emoji:"🐴" },
  { l:"خ", word:"خروف", emoji:"🐑" },
  { l:"د", word:"دب", emoji:"🐻" },
  { l:"ذ", word:"ذرة", emoji:"🌽" },
  { l:"ر", word:"رجل", emoji:"🧍" },
  { l:"ز", word:"زرافة", emoji:"🦒" },
  { l:"س", word:"سمكة", emoji:"🐟" },
  { l:"ش", word:"شمس", emoji:"☀️" },
  { l:"ص", word:"صقر", emoji:"🦅" },
  { l:"ض", word:"ضفدع", emoji:"🐸" },
  { l:"ط", word:"طائرة", emoji:"✈️" },
  { l:"ظ", word:"ظرف", emoji:"✉️" },
  { l:"ع", word:"عنب", emoji:"🍇" },
  { l:"غ", word:"غزال", emoji:"🦌" },
  { l:"ف", word:"فراشة", emoji:"🦋" },
  { l:"ق", word:"قمر", emoji:"🌙" },
  { l:"ك", word:"كتاب", emoji:"📘" },
  { l:"ل", word:"ليمون", emoji:"🍋" },
  { l:"م", word:"موز", emoji:"🍌" },
  { l:"ن", word:"نمر", emoji:"🐯" },
  { l:"هـ", word:"هلال", emoji:"🌙" },
  { l:"و", word:"وردة", emoji:"🌹" },
  { l:"ي", word:"يد", emoji:"🖐️" },
];

const EN_LETTERS = [
  { l:"A", word:"Apple", emoji:"🍎" },
  { l:"B", word:"Ball", emoji:"⚽" },
  { l:"C", word:"Cat", emoji:"🐱" },
  { l:"D", word:"Dog", emoji:"🐶" },
  { l:"E", word:"Elephant", emoji:"🐘" },
  { l:"F", word:"Fish", emoji:"🐟" },
  { l:"G", word:"Grapes", emoji:"🍇" },
  { l:"H", word:"House", emoji:"🏠" },
  { l:"I", word:"Ice cream", emoji:"🍦" },
  { l:"J", word:"Jellyfish", emoji:"🪼" },
  { l:"K", word:"Kite", emoji:"🪁" },
  { l:"L", word:"Lion", emoji:"🦁" },
  { l:"M", word:"Monkey", emoji:"🐒" },
  { l:"N", word:"Nest", emoji:"🪺" },
  { l:"O", word:"Orange", emoji:"🍊" },
  { l:"P", word:"Pizza", emoji:"🍕" },
  { l:"Q", word:"Queen", emoji:"👑" },
  { l:"R", word:"Rabbit", emoji:"🐰" },
  { l:"S", word:"Sun", emoji:"☀️" },
  { l:"T", word:"Turtle", emoji:"🐢" },
  { l:"U", word:"Umbrella", emoji:"☂️" },
  { l:"V", word:"Violin", emoji:"🎻" },
  { l:"W", word:"Whale", emoji:"🐋" },
  { l:"X", word:"Xylophone", emoji:"🎶" },
  { l:"Y", word:"Yacht", emoji:"⛵" },
  { l:"Z", word:"Zebra", emoji:"🦓" },
];

const cardsEl = document.getElementById('cards');
const yearEl = document.getElementById('year');
const searchEl = document.getElementById('search');
const btnAR = document.getElementById('btn-ar');
const btnEN = document.getElementById('btn-en');
yearEl.textContent = new Date().getFullYear();

let mode = 'ar';
let voices = [];

function getVoicesSafely(){
  try{ voices = speechSynthesis.getVoices(); }catch(e){ voices = []; }
}
getVoicesSafely();
if (typeof speechSynthesis !== 'undefined') {
  speechSynthesis.onvoiceschanged = getVoicesSafely;
}

function speak(text, lang){
  if (typeof speechSynthesis === 'undefined') return;
  const utter = new SpeechSynthesisUtterance(text);
  const preferred = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(lang.toLowerCase()));
  if (preferred) utter.voice = preferred;
  utter.lang = preferred?.lang || lang;
  utter.rate = 0.9;
  speechSynthesis.cancel();
  speechSynthesis.speak(utter);
}

function cardTemplate({l, word, emoji}, lang){
  const isArabic = (lang === 'ar');
  const langCode = isArabic ? 'ar-EG' : 'en-US';
  return `
    <div class="card">
      <div class="emoji">${emoji}</div>
      <div class="letter">${l}</div>
      <div class="example">${word}</div>
      <button onclick="speak('${l}', '${langCode}')">🔊 نطق الحرف</button>
      <button onclick="speak('${word}', '${langCode}')">🗣️ نطق المثال</button>
    </div>
  `;
}

function render(){
  const DATA = mode === 'ar' ? AR_LETTERS : EN_LETTERS;
  const q = (searchEl.value || '').trim().toLowerCase();
  const items = DATA.filter(x => `${x.l} ${x.word}`.toLowerCase().includes(q));
  cardsEl.innerHTML = items.map(x => cardTemplate(x, mode)).join('');
}

btnAR.addEventListener('click', () => {
  mode = 'ar'; btnAR.classList.add('active'); btnEN.classList.remove('active');
  searchEl.placeholder = 'ابحث عن حرف أو مثال…';
  render();
});
btnEN.addEventListener('click', () => {
  mode = 'en'; btnEN.classList.add('active'); btnAR.classList.remove('active');
  searchEl.placeholder = 'Search a letter or word…';
  render();
});

searchEl.addEventListener('input', render);
render();