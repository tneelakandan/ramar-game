// ---------- rewarded video ----------
// key காலியாக இருந்தால் சோதனை விளம்பரம் ஓடும். AppLixir அக்கவுண்ட் கிடைத்ததும் key-ஐ இங்கே போட்டால் உண்மையான வீடியோ ஓடும்.
const AD={key:'',sdk:'https://cdn.applixir.com/applixir.app.v6.1.0.js',perRun:2,demoSec:8};
// சொந்த இணையதளத்தில் உண்மையான விளம்பரம் வரும் வரை பட்டன் மறைந்திருக்கும்
const adsOn=()=>!!AD.key||!location.hostname.endsWith('theinnertamil.com');
// showAd() -> 'done' (முழுதும் பார்த்தார்) | 'skip' (பாதியில் மூடினார்) | 'none' (வீடியோ கிடைக்கவில்லை)
const showAd=()=>{const box=document.getElementById('adbox');box.hidden=false;return(AD.key?adReal():adDemo()).catch(()=>'none').then(r=>{box.hidden=true;return r})};
function adDemo(){return new Promise(ok=>{const d=document.getElementById('addemo'),n=document.getElementById('adn'),x=document.getElementById('adx');d.hidden=false;let s=AD.demoSec;
  const end=r=>{clearInterval(t);d.hidden=true;x.onclick=null;ok(r)},draw=()=>{n.textContent=s+' விநாடி';document.getElementById('adf').style.width=(1-s/AD.demoSec)*100+'%'};draw();
  const t=setInterval(()=>{if(document.hidden)return;s--;draw();if(s<=0)end('done')},1000);x.onclick=()=>end('skip')})}
function adSdk(){if(window.initializeAndOpenPlayer)return Promise.resolve();return new Promise((ok,no)=>{const s=document.createElement('script'),t=setTimeout(no,12000);s.src=AD.sdk;s.async=true;s.onload=()=>{clearTimeout(t);ok()};s.onerror=()=>{clearTimeout(t);s.remove();no()};document.head.appendChild(s)})}
async function adReal(){await adSdk();return new Promise(ok=>{let over=0,t;const end=r=>{if(over)return;over=1;clearTimeout(t);document.getElementById('applixir-ad-container').replaceChildren();ok(r)};
  t=setTimeout(()=>end('none'),20000);let began=0;
  initializeAndOpenPlayer({apiKey:AD.key,injectionElementId:'applixir-ad-container',
    adStatusCallbackFn:s=>{const k=s&&s.type;if(k==='started'){began=1;clearTimeout(t)}else if(k==='complete')end('done');else if(k==='skipped'||k==='manuallyEnded')end('skip');else if(k==='consentDeclined')end('none');else if(k==='allAdsCompleted')setTimeout(()=>end(began?'skip':'none'),500)},
    adErrorCallbackFn:()=>end('none')})})}
