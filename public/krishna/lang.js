// ---------- language: English unless the player picks Tamil on the home screen ----------
let LANG='en';try{if(localStorage.getItem('ramar-lang')==='ta')LANG='ta'}catch{}
const t=(en,ta)=>LANG==='ta'?ta:en;
const L=s=>LANG==='ta'?s:({' விநாடி':' s'}[s]||s);
function setLang(){try{localStorage.setItem('ramar-lang',LANG==='ta'?'en':'ta')}catch{}location.reload()}
// static page text: every element with data-ta holds its Tamil version
if(LANG==='ta'){document.documentElement.lang='ta';document.title='கிருஷ்ணர்: கோகுலம் முதல் மதுரா வரை';for(const e of document.querySelectorAll('[data-ta]'))e.textContent=e.dataset.ta;for(const e of document.querySelectorAll('[data-tal]'))e.setAttribute('aria-label',e.dataset.tal)}
