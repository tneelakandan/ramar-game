// Playgama ads for play.theinnertamil.com. Nothing loads on any other address, so test copies never ask for ads.
const ADS=(()=>{const CLID='p_7453ccdf-48d7-4586-918c-acfa42c073e6',on=location.hostname==='play.theinnertamil.com'||self.ADTEST;
 const slot={rewarded:{},interstitial:{}},log=[],CHECK=new URLSearchParams(location.search).get('ads')==='check';let sdk=null,last=0,started=false;const A={busy:false,onReady(){},log};
 const note=m=>{log.push((performance.now()/1e3).toFixed(1)+'s '+m);if(log.length>40)log.shift();if(CHECK){let p=document.getElementById('chk');if(!p){p=document.createElement('pre');p.id='chk';p.style.cssText='position:fixed;left:0;right:0;bottom:0;max-height:40%;overflow:auto;margin:0;padding:10px;background:#000c;color:#fff;font:13px/1.4 monospace;z-index:50;pointer-events:none;white-space:pre-wrap';document.body.append(p)}p.textContent=log.join('\n')}};
 A.ready=t=>slot[t].b?.state==='ready';
 A.init=id=>{if(!on||started)return;started=true;const s=document.createElement('script');s.async=true;s.src='https://playgama.com/ads/v0.3.js?clid='+CLID;s.onload=async()=>{try{await window.pgAds.init({gameId:'mini-'+id});sdk=window.pgAds;note('ad service started')}catch(e){note('ad service failed: '+(e?.message||e))}};s.onerror=()=>note('ad code did not load');document.head.append(s)};
 // fetched ahead of time, and only while someone is looking, so a button never leads to an empty screen
 A.load=async t=>{const a=slot[t];if(!sdk||a.busy||document.hidden||A.ready(t)||performance.now()<(a.next||0)||(a.fails||0)>4)return;a.busy=true;a.b=null;note(t+': asking');let over=false;
  const end=(ok,why)=>{if(over)return;over=true;a.busy=false;if(ok){a.fails=0;note(t+': ready');A.onReady(t)}else{a.b=null;a.fails=(a.fails||0)+1;a.next=performance.now()+45e3;note(t+': '+why)}};
  try{const b=await sdk.requestOutOfPageAd(t);a.b=b;b.addEventListener('ready',()=>end(true));b.addEventListener('empty',()=>end(false,'no ad available'));if(b.state==='ready')end(true);else if(b.state==='empty')end(false,'no ad available');setTimeout(()=>end(false,'no answer'),3e4)}catch(e){end(false,'error '+(e?.message||e))}};
 // answers true only when the video ran to its reward
 A.show=t=>{const b=slot[t].b;if(A.busy||!A.ready(t))return Promise.resolve(false);slot[t]={};A.busy=true;K.ac?.suspend();const v=document.createElement('div');v.className='adw';v.innerHTML=`<span>${T('Opening the ad','விளம்பரம் திறக்கிறது')}</span><button hidden>${T('Back to the game','கேமுக்குத் திரும்பு')}</button>`;document.body.append(v);
  return new Promise(res=>{let won=false,over=false,seen=false;const done=()=>{if(over)return;over=true;clearTimeout(w);v.remove();A.busy=false;last=performance.now();K.wake();note(t+': closed'+(won?', reward given':''));res(won)};const w=setTimeout(()=>{if(!seen)v.lastChild.hidden=false},8e3);v.lastChild.onclick=done;
   for(const e of['rendered','viewable'])b.addEventListener(e,()=>{seen=true;v.firstChild.textContent=''});b.addEventListener('rewarded',()=>{won=true});b.addEventListener('closed',()=>setTimeout(done,200));b.addEventListener('empty',done);try{b.show();note(t+': show')}catch(e){note('show failed '+(e?.message||e));done()}})};
 // between two games: never in the first ninety seconds, and at most once in three minutes
 A.due=()=>performance.now()>9e4&&(!last||performance.now()-last>18e4);
 A.between=()=>A.due()&&A.ready('interstitial')?A.show('interstitial'):Promise.resolve(false);
 A.tick=()=>{if(!sdk||K.s!=='play')return;if(K.g.revive&&!K.used&&K.pt>12)A.load('rewarded');if(performance.now()>6e4&&(!last||performance.now()-last>15e4))A.load('interstitial')};
 return A})();
