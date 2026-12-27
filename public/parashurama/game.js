// ---------- game: a side-view journey with an axe that always comes back ----------
const $=i=>document.getElementById(i),tr=t;
let state='load',paused=false,lv=0,run=null,pl=null,foes=[],folk=[],cows=[],slow=1,timers=[],capT=0,ch=null,score=0,cloths=[],pf=[],walls=[],beads=[],shots=[],rolls=[],ices=[],fish=[],ax=null;
const CH=[
 {k:'snow',kan:tr('Kailasa','கயிலாயம்'),t:tr('The Gift of Shiva','சிவனின் பரிசு'),s:tr('Rama, son of the sage Jamadagni, climbs the snows of Kailasa to seek Shiva. For his devotion he will receive the axe, the parashu, and the name Parashurama.','ஜமதக்னி முனிவரின் மகன் ராமன், சிவனைத் தேடிக் கயிலாயப் பனிமலையில் ஏறுகிறான். அவன் பக்திக்குப் பரிசாகப் பரசு என்னும் கோடாரியும், பரசுராமன் என்ற பெயரும் கிடைக்கப்போகிறது.'),how:tr('Run to the right and jump across the gaps. Tap jump again in the air to jump twice. Reach the shrine, take the axe, then clear the ice spirits from the mountain.','வலது பக்கம் ஓடி, பள்ளங்களைத் தாவிக் கடங்கள். காற்றில் இருக்கும்போது மறுபடி தட்டினால் இரண்டாவது தாவல். சிவன் சன்னதியை அடைந்து கோடாரியைப் பெறுங்கள். பிறகு பனி அசுரர்களை விரட்டுங்கள்.'),end:tr('Strength was given to him only after devotion.','பக்திக்குப் பிறகே அவனுக்கு வலிமை கிடைத்தது.')},
 {k:'fort',kan:tr('Mahishmati','மாகிஷ்மதி'),t:tr('The Stolen Cow','காமதேனு மீட்பு'),s:tr('King Kartavirya of the thousand arms has carried off Kamadhenu, the sacred cow of Jamadagni\u2019s ashram. Parashurama comes to the fortress by night to bring her home.','ஆயிரம் கைகள் கொண்ட கார்த்தவீரிய மன்னன், ஜமதக்னி ஆசிரமத்தின் காமதேனுவைக் கவர்ந்து சென்றான். அவளை மீட்கப் பரசுராமர் இரவில் கோட்டைக்கு வருகிறார்.'),how:tr('Cut the rope to drop the bridge. The axe can break gates and knock arrows out of the air. The king blocks while his arms are raised, so wait until he has attacked, then strike.','கயிற்றை வெட்டிப் பாலத்தை இறக்குங்கள். கோடாரி கதவுகளை உடைக்கும், அம்புகளையும் தட்டிவிடும். மன்னன் கைகளை உயர்த்தியிருக்கும்போது அடி படாது. அவன் தாக்கி முடித்ததும் அடியுங்கள்.'),end:tr('A thousand arms could not hold what was taken unjustly.','அநியாயமாக எடுத்ததை ஆயிரம் கைகளாலும் காக்க முடியவில்லை.')},
 {k:'sea',kan:tr('The western shore','மேற்குக் கடற்கரை'),t:tr('Land from the Sea','கடல் தந்த நிலம்'),s:tr('His battles over, Parashurama gives away all the land he has won. Now he needs a place of his own to pray. Legend says he asked the sea for it, and the coast of Kerala rose from the waves.','போர்கள் முடிந்தன. வென்ற நிலம் முழுவதையும் பரசுராமர் தானம் செய்துவிட்டார். தவம் செய்ய அவருக்கே ஓர் இடம் வேண்டும். அவர் கடலிடம் கேட்க, கேரளக் கரை அலைகளிலிருந்து எழுந்தது என்பது புராணம்.'),how:tr('Follow the coast to the last cape. Watch for waves, sea serpents and stones that crumble. At the cape, throw the axe when the light is in the gold.','கடற்கரை ஓரமாகக் கடைசி முனை வரை செல்லுங்கள். அலைகள், கடல் நாகங்கள், உடையும் பாறைகளைக் கவனியுங்கள். முனையை அடைந்ததும், ஒளி தங்க நிறப் பகுதிக்கு வரும்போது கோடாரியை எறியுங்கள்.'),end:tr('He gave everything away, and the sea gave him a home.','அவர் எல்லாவற்றையும் கொடுத்தார். கடல் அவருக்கு இடம் கொடுத்தது.')}];
const NC=CH.length;
let sv={star:[0,0,0]};try{const s=JSON.parse(localStorage.getItem('parashurama-3d'));if(s&&Array.isArray(s.star)&&s.star.length===NC)sv={star:s.star.map(n=>cl(n|0,0,3))}}catch{}
const save=()=>{try{localStorage.setItem('parashurama-3d',JSON.stringify(sv))}catch{}};
const actor=(kind,x,y,o={})=>({id:R(99),kind,x,z:0,y,yaw:PI/2,s:1,vy:0,hk:[],W:[],dis:0,flash:0,...o,a:{sp:0,ph:R(6),atk:-1,pn:-1,aim:0,pull:0,pitch:0,air:0,cast:0,die:0,hit:0,flip:0,...(o.a||{})}});
const later=(s,f)=>timers.push([s,f]);
const say=(s,d=2.4)=>{$('cap').textContent=s;$('cap').className='on';capT=d};
const ring=(p,s,c=[2.6,1.5,.5])=>{for(let i=0;i<3;i++)spark(p,[0,0,0],.45+.18*i,s*(.5+.25*i),c,2,0,0)};
const inp={d:0,jb:0,ab:0};
const FY=d=>d>0?PI/2-.30:-PI/2+.30;

// ---------- ground ----------
const pfX=p=>p.x+(p.k==='move'&&p.o.ax==='x'?p.o.a*sin(run.t*p.o.w):0),pfY=p=>p.y+(p.k==='move'&&p.o.ax==='y'?p.o.a*sin(run.t*p.o.w):0)-(p.fall||0);
// highest thing to stand on at x that is not above the feet
function under(x,y){let b=null;for(const s of W.L.seg)if(x>s[0]-.22&&x<s[1]+.22&&y>=s[2]-.45&&(!b||s[2]>b.y))b={y:s[2]};for(const p of pf)if(p.on&&abs(x-p.cx)<p.w/2+.2&&y>=p.cy-.30&&(!b||p.cy>b.y))b={y:p.cy,p};return b}
function wallAt(x,y,r){for(const s of W.L.seg)if(y<s[2]-.45&&y>s[2]-9&&x>s[0]-r&&x<s[1]+r)return x<(s[0]+s[1])/2?s[0]-r:s[1]+r;for(const w of walls)if(w.hp>0&&y<w.y+4.6&&y>w.y-1&&abs(x-w.x)<.5+r)return x<w.x?w.x-.5-r:w.x+.5+r;return null}
function gait(o,sp,mx,dt){const a=o.a;a.sp=damp(a.sp,sp/mx,10,dt);const k=mix(1.55,3.0,ss(.35,.9,a.sp))*(o.s||1),ps=sin(a.ph);a.ph+=sp/k*TAU*dt;if(sp>1&&ps*sin(a.ph)<0&&o===pl&&o.g)sfx('step')}
const turn=(o,a,k,dt)=>{o.yaw+=angd(o.yaw,a)*(1-exp(-k*dt))};

// ---------- Parashurama ----------
function hurtMe(d,fx){if(pl.dead||pl.inv>0||run.over||state!=='play'||run.lock)return false;pl.hp-=d;pl.inv=1.1;G.hurt=1;G.shake=max(G.shake,.9);pl.a.hit=.8;sfx('hurt');if(fx!=null){pl.vx=(pl.x>=fx?1:-1)*6.5;pl.vy=max(pl.vy,3.4);pl.g=0;pl.stun=.22}hud();if(pl.hp<=0){pl.hp=0;pl.dead=1;pl.a.die=.001;hud();lose(tr('He falls, but the flame is still burning.','வீழ்ந்தாலும் விளக்கு இன்னும் எரிகிறது.'))}return true}
function fell(){if(pl.dead)return;pl.hp-=20;sfx('hurt');G.shake=.8;hud();if(pl.hp<=0){pl.hp=0;pl.dead=1;hud();pl.y=pl.sy;pl.x=pl.sx;pl.a.die=.001;pl.vx=pl.vy=0;lose(tr('He falls, but the flame is still burning.','வீழ்ந்தாலும் விளக்கு இன்னும் எரிகிறது.'));return}pl.x=pl.sx;pl.y=pl.sy+.6;pl.vx=pl.vy=0;pl.inv=1.8;pl.a.flip=0;ring([pl.x,pl.y+1,0],3);if(ax.s)catchAx();for(const p of pf)if(p.k==='crumb'){p.on=1;p.fall=0;p.t=null}}
const hand=()=>pl.W[8]||[pl.x,pl.y+1,0];
const tgts=()=>{const o=[];for(const f of foes)if(!f.dead&&!f.away)o.push({x:f.x,y:f.y+1.0*f.s,r:.55+.45*f.s,f});for(const w of walls)if(w.hp>0)o.push({x:w.x,y:w.y+1.3,r:.9,w});for(const r of run.ropes)if(!r.cut)o.push({x:r.x,y:r.y,r:.8,rope:r});for(const q of rolls)o.push({x:q.x,y:q.y+.6,r:.9,roll:q});for(const q of fish)if(q.y>-1&&!(q.off>0))o.push({x:q.x,y:q.y+.3,r:.9,fish:q});for(const q of shots)o.push({x:q.x,y:q.y,r:.45,shot:q});return o};
function strikeAt(o,d){if(o.f)return hurtFoe(o.f,d);if(o.w){const w=o.w;w.hp--;w.sh=.3;const ice=w.k==='ice';burst([w.x,w.y+1.4,.4],16,ice?[1.6,2.2,3]:[1.8,.9,.3],5,.10,.6);sfx('hit');if(ice)sfx('gem');if(w.hp<=0){sfx('boom');G.shake=1.1;for(let i=0;i<4;i++)burst([w.x,w.y+.6+i,.3],22,ice?[1.8,2.4,3.4]:[1.5,.8,.3],7,.16,.9,-9);score+=80}return}
  if(o.rope){o.rope.cut=1;sfx('swing');say(tr('The bridge comes down','பாலம் இறங்குகிறது'),1.6);later(.55,()=>{const b=pf.find(p=>p.k==='bridge');if(b){b.on=1;b.drop=1}sfx('boom');G.shake=.9})}
  if(o.roll){o.roll.x=-999;burst([o.x,o.y,.2],26,[1.8,2.1,2.8],6,.16,.7,-9);sfx('hit');score+=30}
  if(o.fish){o.fish.off=4.5;burst([o.x,o.y,.2],26,[.8,1.8,2.6],6,.12,.8,-9);sfx('hit');score+=60}
  if(o.shot){o.shot.l=0;burst([o.x,o.y,.1],8,[2.6,1.8,.8],4,.06,.4);score+=10}}
function throwAx(){const p=pl;if(!run.axe||p.dead||run.over||run.lock)return;if(run.fin){finThrow();return}if(ax.s||p.sw>=0){inp.ab=.18;return}
  // close by he swings, otherwise the axe flies
  const near=tgts().filter(o=>(o.f||o.w||o.roll)&&(o.x-p.x)*p.f>-.4&&abs(o.x-p.x)<1.35+o.r&&abs(o.y-p.y-1)<1.7)[0];if(near){p.sw=0;p.did=0;sfx('swing');return}
  let b=null,m=1e9;for(const o of tgts()){const dx=o.x-p.x,dy=o.y-(p.y+1.15);if(dx*p.f<.3||abs(dx)>11.5||abs(dy)>5.5||o.shot)continue;const c=abs(dx)+abs(dy)*1.6+(o.w?2:0);if(c<m){m=c;b=o}}
  const s=[p.x+p.f*.5,p.y+1.2,.1],d=b?norm([b.x-s[0],b.y-s[1],0]):[p.f,0,0];ax={s:1,p:s,v:mul(d,21),t:0,a:0,hit:new Set(),tr:[]};p.a.atk=.42;sfx('shot')}
function catchAx(){ax.s=0;ax.tr=[];ax.v=[0,0,0]}
function stepAx(dt){const p=pl;if(!ax.s)return;ax.t+=dt;ax.a+=dt*24*(p.f||1);if(ax.s===3){finFly(dt);return}
  if(ax.s===1){ax.p=add(ax.p,ax.v,dt);if(ax.t>.50||wallHit()){ax.s=2;ax.hit.clear()}}else{const h=[p.x,p.y+1.15,.05],d=sub(h,ax.p),l=len(d),sp=min(30,14+ax.t*14);if(l<sp*dt+.55){catchAx();sfx('stick');pl.a.cast=.0;return}ax.p=add(ax.p,mul(d,1/l),sp*dt)}
  for(const o of tgts()){const k=o.f||o.w||o.rope||o.roll||o.fish||o.shot;if(ax.hit.has(k)||hypot(o.x-ax.p[0],o.y-ax.p[1])>o.r+.35)continue;ax.hit.add(k);strikeAt(o,1.5)}
  ax.tr.push([...ax.p]);if(ax.tr.length>11)ax.tr.shift();G.trails.push({p:ax.tr,w:.13,a:.8,c:[1.6,1.0,.35]});if(Math.random()<.6)spark(ax.p,[R(1,-1),R(1,-1),R(.5,-.5)],.35,.06,[2.4,1.6,.6]);G.lights.push([ax.p,5,[1.6,1.1,.5]])}
const wallHit=()=>{for(const s of W.L.seg)if(ax.p[0]>s[0]+.3&&ax.p[0]<s[1]-.3&&ax.p[1]<s[2]-.1&&ax.p[1]>s[2]-6)return true;return false};
function stepPl(dt){const p=pl,a=p.a;p.inv=max(0,p.inv-dt);p.stun=max(0,(p.stun||0)-dt);a.hit=max(0,a.hit-dt*3);G.hurt=max(p.hp<=20&&!p.dead?.3+.15*sin(G.t*5):0,G.hurt-dt*1.8);inp.jb=max(0,inp.jb-dt);inp.ab=max(0,inp.ab-dt);
  const on=state==='play'&&!p.dead&&!run.lock&&!run.over,d=on&&!(p.stun>0)?inp.d:run.auto||0;if(d&&!(p.sw>=0))p.f=d>0?1:-1;
  const sp=6.4*abs(d);p.vx=damp(p.vx,d*6.4*(p.sw>=0&&p.g?.35:1),p.stun>0?1.5:p.g?13:7,dt);
  let nx=p.x+p.vx*dt;const lo=run.arena?run.arena[0]:W.L.start-5,hi=run.arena?run.arena[1]:97;nx=cl(nx,lo,hi);const wl=wallAt(nx,p.y,.32);if(wl!=null&&abs(wl-p.x)<1.2){nx=wl;p.vx=0}
  // carried by a moving ledge
  if(p.g&&p.on&&p.on.k==='move')nx+=p.on.dx||0;p.x=nx;
  p.co=p.g?.10:max(0,(p.co||0)-dt);
  if(inp.jb>0&&on){if(p.co>0){p.vy=8.9;p.g=0;p.co=0;p.dj=1;inp.jb=0;sfx('swing');for(let i=0;i<7;i++)spark([p.x+R(.3,-.3),p.y+.05,R(.3,-.3)],[R(1.5,-1.5),R(.6,.1),0],.5,.18,mul(W.T.sunC,.05),1,0,1)}else if(p.dj){p.dj=0;p.vy=8.3;a.flip=1;inp.jb=0;sfx('swing');ring([p.x,p.y+.2,0],1.1,[1.4,1.3,1])}}
  const y0=p.y;p.vy-=(p.vy>0&&!p.hold?34:23)*dt;p.vy=max(p.vy,-17);if(p.g)p.vy=min(p.vy,0);let ny=p.y+p.vy*dt;const u=under(p.x,y0+.02);p.on=null;
  if(u&&p.vy<=0&&ny<=u.y+.02){if(!p.g){if(p.vy<-7){sfx('hit');for(let i=0;i<8;i++)spark([p.x+R(.4,-.4),u.y+.05,R(.4,-.4)],[R(2,-2),R(.7,.1),0],.6,.22,mul(W.T.sunC,.05),1,0,1)}else sfx('step')}ny=u.y;p.vy=0;p.g=1;p.dj=1;a.flip=0;p.on=u.p||null;if(u.p){if(u.p.k==='crumb'&&u.p.t==null)u.p.t=.75}else if(p.x>0-999){for(const s of W.L.seg)if(p.x>s[0]+.8&&p.x<s[1]-.8&&s[2]===u.y&&!jets(p.x)){p.sx=p.x;p.sy=u.y}}}
  else if(p.g&&u&&u.y>=y0-.35&&p.vy<=0){ny=u.y}else p.g=0;p.y=ny;
  a.air=damp(a.air,p.g?0:1,p.g?20:14,dt);if(a.flip>0)a.flip=max(0,a.flip-dt/.42);
  if(p.y<(W.T.wl??-6.5)-1.2||p.y<-7){if(W.T.wl!=null)burst([p.x,W.T.wl,.5],26,[.7,1,1.3],6,.12,.8,-9);fell()}
  // swing
  if(p.sw>=0){p.sw+=dt/.34;a.atk=min(1,.2+p.sw*.8);if(!p.did&&p.sw>.42){p.did=1;let h=0;for(const o of tgts())if((o.x-p.x)*p.f>-.6&&abs(o.x-p.x)<1.55+o.r&&abs(o.y-p.y-1)<1.9){strikeAt(o,2);h=1}if(h){G.shake=max(G.shake,.4);slow=.35;later(.06,()=>{if(!run.over)slow=1})}G.trails.push()}if(p.sw>=1){p.sw=-1;a.atk=-1;if(inp.ab>0){inp.ab=0;throwAx()}}}
  else if(a.atk>=0){a.atk+=dt/.42;if(a.atk>=1)a.atk=-1}else if(inp.ab>0&&!ax.s){inp.ab=0;throwAx()}
  if(!run.face)turn(p,FY(p.f),16,dt);gait(p,p.g?abs(p.vx):0,6.0,dt);if(p.dead)a.die=min(1,a.die+dt*1.4);p.hide=0;pose(p,dt);p.flash=p.inv>0&&!p.dead&&!run.lock?.25*(sin(G.t*30)>0?1:0):0;
  if(p.g&&abs(p.vx)>4&&Math.random()<dt*10)spark([p.x,p.y+.06,0],[-p.vx*.1,R(.5,.2),R(.3,-.3)],.6,.16,W.k==='snow'?[.30,.34,.42]:[.10,.08,.055],1,0,1.5)}
const jets=x=>run.jets.some(j=>abs(j.x-x)<1.6)||W.L.wave&&W.L.wave.some(w=>abs(w[0]-x)<4.4);
function drawAx(){if(!run.axe&&!run.gift)return;let M;if(run.gift)M=qmat(qm(qY(G.t*2.4),qX(-PI/2)),run.gift,1.25);else if(ax.s)M=qmat(qm(ax.s===3?qX(-ax.a):qZ(ax.a),ax.s===3?qY(PI):qY(PI/2)),ax.p,ax.s===3?1.35:1.12);else{const q=qm(pl.root,pl.Q[8]);M=qmat(q,add(pl.W[8],qr(q,[-.017,-.059,0]),pl.s),pl.s)}G.rigid.push([AXE,M])}

// ---------- enemies ----------
const FT={yak:{hp:3,sp:2.3,dmg:14,s:1.02,w:1.0,r:1.75},grd:{hp:3,sp:2.6,dmg:13,s:1,w:.95,r:1.95},mal:{hp:6,sp:2.2,dmg:18,s:1.2,w:1.05,r:1.75},arch:{hp:2,sp:0,dmg:12,s:.98,w:1,r:9},giant:{hp:32,sp:1.5,dmg:22,s:2.05,w:1.35,r:3.4},king:{hp:42,sp:1.9,dmg:20,s:1.32,w:1.1,r:2.5}};
const KD={arch:'grd2',giant:'yak',king:'kamsa'};
function foe(k,x,y){const T=FT[k],f=actor(KD[k]||k,x,y,{T,t:k,hp:T.hp,mhp:T.hp,s:T.s,heavy:k!=='grd'&&k!=='arch'?1:0,f:-1,hx:x,yaw:FY(-1),cd:R(1.4,.5),at:-1,wk:R(4),seg:W.L.seg.find(s=>x>=s[0]&&x<=s[1]&&abs(s[2]-y)<.1)||[x-1.2,x+1.2]});f.z=k==='giant'||k==='king'?0:R(.25,-.25);foes.push(f);return f}
function hurtFoe(f,d){if(f.dead)return;const q=[f.x-(pl.x<f.x?.4:-.4)*f.s,f.y+1.15*f.s,.4];if(f.block){sfx('stick');sfx('gem');burst(q,12,[3,2.4,1],5,.06,.35);if(!run.hint){run.hint=1;say(tr('He is blocking. Wait for his attack','தடுக்கிறான். அவன் தாக்கும்வரை காத்திருங்கள்'),2)}return}
  f.hp-=d;f.flash=.6;f.a.hit=1;f.kb=(f.x>pl.x?1:-1)*(f.t==='giant'||f.t==='king'?.8:3.4);if(!(f.t==='giant'||f.t==='king')){f.at=-1;f.a.atk=f.a.pn=-1;f.cd=max(f.cd,.35)}burst(q,14,f.t==='yak'||f.t==='giant'?[1.5,2.2,3.2]:[2.6,1.6,.5],5,.09,.5);sfx('hit');
  if(f.hp<=0){f.dead=1;f.a.die=.001;score+=f.mhp*30;sfx('roar');if(f===run.boss)bossDown()}}
function bossDown(){run.over=0;slow=.25;later(.7,()=>slow=1);G.shake=2;sfx('boom');rolls=[];shots=[];ices=[];$('bossbar').hidden=true;
  if(lv===0){say(tr('The mountain is at peace','மலை அமைதியானது'),3);win(3.4)}else{say(tr('Kamadhenu is free','காமதேனு விடுதலை'),3);const c=cows[0];c.free=1;later(1.4,()=>{sfx('moo');c.to=pl.x+(c.x>pl.x?1.9:-1.9)});win(5)}}
const shoot=(x,y,vx,vy)=>{shots.push({x,y,vx,vy,l:3.2});sfx('shot')};
function stepFoe(f,dt){const a=f.a,T=f.T,big=f.t==='giant'||f.t==='king';f.flash=max(0,f.flash-dt*3);a.hit=max(0,a.hit-dt*3.2);
  if(f.dead){a.sp=damp(a.sp,0,8,dt);a.die=min(1,a.die+dt*1.5);a.atk=a.pn=-1;a.aim=0;if(a.die>=1)f.dis+=dt*.6;pose(f,dt);return}
  if(abs(f.x-pl.x)>30){f.far=1;if(!f.B)pose(f,dt);return}f.far=0;
  const dx=pl.x-f.x,dy=pl.y-f.y,d=abs(dx),ok=state==='play'&&!pl.dead&&!run.lock&&!run.over;let mv=0;f.cd-=dt;
  if(f.kb){f.x+=f.kb*dt;f.kb*=exp(-6*dt);if(abs(f.kb)<.2)f.kb=0}
  const see=ok&&d<(big?30:9.5)&&abs(dy)<3.4;if(see&&f.at<0&&!(f.open>0))f.f=dx>0?1:-1;
  if(f.t==='arch'){const sh=ok&&d<13&&abs(dy)<6;if(sh)f.f=dx>0?1:-1;const ty=pl.y+1.0-(f.y+1.45);a.pitch=damp(a.pitch,sh?atan2(ty+d*.035,max(d,1)):0,6,dt);a.aim=damp(a.aim,sh?1:0,6,dt);if(sh&&f.cd<.8&&!a.hit){a.pull=cl(1-f.cd/.8);if(f.cd<=0){const v=12.5,l=hypot(d,ty);shoot(f.x+f.f*.8,f.y+1.45,f.f*v*d/l,v*ty/l+1.3);f.cd=R(2.5,1.9);a.pull=0}}else a.pull=damp(a.pull,0,10,dt)}
  else if(big)bossAI(f,dt,ok,d,dy);
  else if(f.at>=0){const o=f.at;f.at+=dt/T.w;if(f.t==='mal'){a.pn=min(1,f.at*.72);a.ps=0}else a.atk=min(1,f.at);if(f.at<.46&&f.W[8])G.bill.push([f.W[8],.18+.14*f.at,[4,.9,.4],0,1,0]);if(o<.5&&f.at>=.5){sfx('swing');if(d<T.r+.35&&dx*f.f>-.4&&abs(dy)<1.5)hurtMe(T.dmg,f.x)}if(f.at>=1){f.at=-1;a.atk=a.pn=-1;f.cd=R(1.3,.7)}}
  else{a.atk=a.pn=-1;if(see){if(d>T.r*.82)mv=f.f;else if(f.cd<=0&&abs(dy)<1.5)f.at=0}else{f.wk-=dt;if(f.wk<0){f.wk=R(3,1.5);f.wd=R()<.4?0:R()<.5?-1:1}mv=(f.wd||0)*.45;if(f.wd)f.f=f.wd}
    const nx=f.x+mv*T.sp*dt;if(mv&&(nx<f.seg[0]+.7||nx>f.seg[1]-.7||wallAt(nx,f.y,.35)!=null||foes.some(q=>q!==f&&!q.dead&&abs(q.x-nx)<1.0&&abs(q.x-nx)<abs(q.x-f.x)&&abs(q.y-f.y)<1))){mv=0;if(!see)f.wd=-(f.wd||0)}f.x+=mv*T.sp*dt}
  f.x=cl(f.x,f.seg[0]+.4,f.seg[1]-.4);turn(f,f.t==='king'?(f.f>0?PI/2-.8:-PI/2+.8):FY(f.f),9,dt);gait(f,abs(mv*T.sp),big?2.4:3.4,dt);pose(f,dt)}
// ---------- the two great enemies ----------
function bossAI(f,dt,ok,d,dy){const a=f.a,T=f.T,r=run;a.guard=damp(a.guard||0,0,8,dt);f.open=max(0,(f.open||0)-dt);const h=f.hp/f.mhp;
  if(!r.arena){f.block=0;return}
  if(f.at>=0){const o=f.at,w=f.mv==='slam'?1.25:f.mv==='volley'?1.9:1.0;f.at+=dt/(w*(h<.5?.85:1));if(f.mv==='volley'){a.cast=damp(a.cast,1,8,dt);const n=f.t==='king'?3:2;for(let i=0;i<n;i++){const u=.38+i*.18;if(o<u&&f.at>=u){if(f.t==='king'){const low=(i+f.pat)%2===0;shoot(f.x+f.f*1.2,f.y+(low?.75:2.35),f.f*11.5,0);if(h<.5)shoot(f.x+f.f*1.2,f.y+(low?.45:2.7),f.f*11.5,0)}else for(let k=0;k<3;k++)ices.push({x:cl(pl.x+(k-1)*3.4+R(.6,-.6)+pl.vx*.3,r.arena[0]+.5,r.arena[1]-.5),y:f.y,u:-k*.14})}}}
    else{a.cast=0;a.atk=min(1,f.at);if(f.at<.46&&f.W[8])G.bill.push([f.W[8],(.3+.3*f.at)*f.s,[4,.9,.4],0,1,0]);if(o<.5&&f.at>=.5){sfx('swing');if(d<T.r&&(pl.x-f.x)*f.f>-.6&&abs(dy)<2.2)hurtMe(T.dmg,f.x);if(f.mv==='slam'){sfx('boom');G.shake=1.3;for(const s of[-1,1])r.shock.push({x:f.x+f.f*1.6,y:f.y,v:s*7.4,l:2.2})}}}
    if(f.at>=1){f.at=-1;a.atk=-1;a.cast=0;f.open=f.t==='king'?2.3:1.6;f.cd=f.open+R(.7,.3)}}
  else{a.atk=-1;a.cast=damp(a.cast,f.open>0||f.t==='giant'?0:.55,6,dt);if(ok&&f.cd<=0){f.at=0;f.pat=R(2)|0;f.mv=d<T.r*.95?(R()<.65?'hit':'slam'):R()<.55?'volley':'slam';if(f.t==='king'&&f.mv==='slam')f.mv='volley';if(f.mv!=='hit')sfx('roar')}
    else if(ok&&!(f.open>0)&&d>T.r*.8){const mv=f.f*T.sp*(h<.5?1.25:1);f.x=cl(f.x+mv*dt,r.arena[0]+1.4,r.arena[1]-1.4);gait(f,abs(mv),2.4,dt)}else a.look=f.open>0?.35*sin(G.t*6):0}
  f.block=f.t==='king'&&!(f.open>0)&&f.at<.0;
  if(f.open>0&&f.W[2]&&Math.random()<dt*14){const w=G.t*5;spark(add(f.W[2],[sin(w)*.4*f.s,.45*f.s,cos(w)*.4]),[0,.1,0],.5,.08,[3,2.4,.6],0,0,1)}
  $('bossbar').hidden=false;$('bf').style.width=cl(h)*100+'%';$('bossbar').className=f.open>0?'open':''}
function drawKing(f){if(!f.W[1]||f.far||f.dis>.4)return;const n=f.dead?0:Math.ceil(cl(f.hp/f.mhp)*7),up=f.a.cast;for(let i=0;i<n;i++)for(const s of[-1,1]){const e=mix(-.75,1.05,i/6)+up*.25+.10*sin(G.t*2+i*1.3+s),dir=norm([s*cos(e),sin(e),-.12+.25*(i%2)+(f.a.atk>=0?.5*sin(f.a.atk*PI):0)]),q=qm(f.root,qm(f.Q[1],qarc([0,0,1],dir)));G.rigid.push([ARM[i%2],qmat(q,add(f.W[1],qr(qm(f.root,f.Q[1]),[s*.17,.24+.012*i,-.09]),f.s),f.s*.98)])}}

// ---------- hazards ----------
function near(x,r){return abs(x-pl.x)<r}
function stepHaz(dt){const L=W.L,ok=state==='play'&&!pl.dead&&!run.over;
  for(const p of pf){const x=p.cx;p.cx=pfX(p);p.cy=pfY(p);p.dx=p.cx-(x??p.cx);if(p.t!=null){p.t-=dt;if(p.t<0){p.on=p.t>-.05?p.on:0;p.fall=(p.fall||0)+dt*(2+(p.fall||0)*4);if(p.t<-3.2){p.t=null;p.fall=0;p.on=1}}}}
  if(L.roll&&ok)L.roll.forEach(([x0,y,x1],i)=>{if(pl.x>x1-7&&pl.x<x0+1&&(run.rt=(run.rt??.6)-dt)<0){run.rt=R(2.9,2.2);rolls.push({x:x0,y,x1,r:0})}});
  for(let i=rolls.length;i--;){const q=rolls[i];q.x-=dt*5.2;q.r+=dt*8;if(q.x<q.x1){rolls.splice(i,1);continue}if(Math.random()<.5)spark([q.x+.4,q.y+.1,R(.4,-.4)],[1,R(.8,.2),0],.5,.2,[.3,.34,.42],1,0,1);if(ok&&hypot(q.x-pl.x,q.y+.6-pl.y-.7)<1.0)hurtMe(14,q.x)}
  if(L.icicle&&ok)for(const x of L.icicle){run.ic??={};if(near(x,2.6)&&!(run.ic[x]>G.t)){run.ic[x]=G.t+5;ices.push({x:x+pl.vx*.12,y:trackY(L,x),u:0})}}
  for(let i=ices.length;i--;){const q=ices[i];q.u+=dt/.85;if(q.u<0)continue;if(q.u<1){for(let k=0;k<10;k++){const a=k/10*TAU+G.t*2;G.bill.push([[q.x+sin(a)*.7,q.y+.08,cos(a)*.5],.07,[1.4,2.4,3.6],0,1,0])}}if(!q.hit&&q.u>=1){q.hit=1;sfx('hit');sfx('gem');burst([q.x,q.y+.3,0],20,[1.6,2.3,3.3],5,.12,.6,-9);if(ok&&abs(q.x-pl.x)<.85&&pl.y<q.y+1.6)hurtMe(15,q.x)}if(q.u>1.15)ices.splice(i,1)}
  for(const j of run.jets){const u=((run.t+j.o)%2.8)/2.8,onn=u>.55,warn=u>.36;if(!near(j.x,24))continue;if(warn&&Math.random()<.5)spark([j.x+R(.25,-.25),j.y+.1,R(.2,-.2)],[0,R(3,1),0],.4,.08,[4,1.5,.3]);if(onn){const k=ss(.55,.62,u)*(1-ss(.93,1,u));for(let i=0;i<4;i++)G.bill.push([[j.x+.12*sin(i*2+G.t*9),j.y+.1+i*.52*k,.02*i],.62*k*(1-i*.10),[1.2,1.1,1],3,1,(i*.27+j.x)%1<0?.4:(i*.27)%1]);G.lights.push([[j.x,j.y+1.2,.6],9,mul([8,3,.7],k)]);if(ok&&k>.5&&abs(pl.x-j.x)<.62&&pl.y<j.y+2.2&&pl.y>j.y-.5)hurtMe(14,j.x)}}
  for(const q of fish){q.off=max(0,(q.off||0)-dt);q.u=(q.u+dt/2.6)%1;const v=q.u<.62?q.u/.62:-1;q.y=v<0||q.off>0?-9:q.b-3.4+sin(v*PI)*6.0;q.v=cos(v*PI);if(v>=0&&v<.05&&!q.sp&&near(q.x,14)&&!q.off){q.sp=1;burst([q.x,W.T.wl,.4],16,[.8,1.1,1.3],6,.12,.7,-9);sfx('hiss2')}if(v>.2)q.sp=0;if(ok&&q.y>-8&&hypot(q.x-pl.x,q.y+.2-pl.y-.8)<1.05)hurtMe(15,q.x)}
  for(const w of run.waves){const u=((run.t+w.o)%4.6)/4.6;if(!near(w.x,26))continue;if(u>.45&&u<.66&&Math.random()<.8)spark([w.x+R(3.2,-3.2),w.y+.1,-2.6],[0,R(1.6,.5),.5],.5,.14,[1.2,1.5,1.7],0,-3);if(u>.66&&u<.9){const k=sin((u-.66)/.24*PI);if(!w.s){w.s=1;if(near(w.x,14)){sfx('thunder');G.shake=max(G.shake,.5)}}for(let i=0;i<5;i++)spark([w.x+R(3.4,-3.4),w.y+R(1.9)*k,mix(-3.4,.8,cl((u-.66)/.12))+R(.8,-.8)],[R(1,-1),R(2.5,.5),2.2],R(.8,.4),R(.75,.35),[.62,.72,.76],1,-3,1);if(ok&&k>.45&&abs(pl.x-w.x)<3.5&&pl.y<w.y+1.5)hurtMe(15,w.x)}else w.s=0}
  for(let i=run.shock.length;i--;){const s=run.shock[i];s.l-=dt;s.x+=s.v*dt;if(s.l<0||run.arena&&(s.x<run.arena[0]||s.x>run.arena[1])){run.shock.splice(i,1);continue}for(let k=0;k<3;k++)spark([s.x+R(.3,-.3),s.y+.1,R(1.2,-1.2)],[0,R(4,1.5),0],.4,.16,lv===0?[1.4,2,3]:[3,1.6,.5],0,-6);if(ok&&abs(s.x-pl.x)<.6&&pl.y<s.y+.75)hurtMe(16,s.x)}
  for(let i=shots.length;i--;){const s=shots[i];s.l-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.vy)s.vy-=2.6*dt;if(s.l<=0||under(s.x,s.y+.4)?.y>s.y||wallAt(s.x,s.y,0)!=null){shots.splice(i,1);continue}G.rigid.push([ARRM,qmat(qarc([0,0,1],norm([s.vx,s.vy,0])),[s.x,s.y,.05],1.25)]);if(ok&&abs(s.x-pl.x)<.5&&s.y>pl.y+.1&&s.y<pl.y+1.85*(pl.a.air>.5?.95:1)){if(hurtMe(12,s.x-s.vx))s.l=0}}
  for(const b of beads){if(b.got)continue;if(ok&&hypot(b.x-pl.x,b.y-pl.y-.9)<1.15||ax.s&&hypot(b.x-ax.p[0],b.y-ax.p[1])<.8){b.got=1;run.n++;score+=10;sfx('gem');burst([b.x,b.y,0],9,[3,1.8,.5],2.6,.06,.5,-1);hud()}}
  // temple lamps: the way back if he falls
  L.lamp.forEach((x,i)=>{if(ok&&pl.x>x-.3&&i>run.cp){run.cp=i;pl.hp=min(100,pl.hp+(i?25:0));hud();if(i){sfx('good');say(tr('The lamp is lit','விளக்கு ஏற்றப்பட்டது'),1.3);burst([x,trackY(L,x)+1.6,-1.2],26,[3,1.8,.5],3,.08,.9,-1)}}})}
function drawSet(){const c=G.cam[0],L=W.L;for(const p of pf){if(abs(p.cx-c)>26)continue;if(!p.on&&p.k==='bridge'){const r=run.ropes[0],u=0;G.rigid.push([PFM.bridge,qmat(qZ(1.28),[-64.9,.1,-.1],1)]);continue}if(!p.on&&p.t==null)continue;p.lie=p.drop?damp(p.lie??1.28,0,7,.033):0;const j=p.t!=null&&p.t>0?.05:0;G.rigid.push([PFM[p.k]||PFM.wood,p.k==='bridge'?qmat(qZ(p.lie),[-64.9,.02,-.1],1):scl(qmat(qY(p.k==='ice'||p.k==='crumb'?p.x*.0:0),[p.cx+R(j,-j),p.cy,-.2],1),p.w/2,1,1)])}
  for(const w of walls)if(w.hp>0&&abs(w.x-c)<26){w.sh=max(0,(w.sh||0)-.033);G.rigid.push([w.k==='ice'?ICEW:GATE,qmat(qY(0),[w.x+R(w.sh,-w.sh)*.4,w.y,-.2],1)])}
  for(const r of run.ropes)if(!r.cut){G.rigid.push([ROPE,qmat(qY(0),[r.x,r.y,0],1)]);const b=.6+.4*sin(G.t*4);G.bill.push([[r.x,r.y,.3],.55*b,[1.6,.9,.3],0,1,0])}
  for(const q of rolls)G.rigid.push([BALL,qmat(qZ(q.r),[q.x,q.y+.62,0],.68)]);for(const q of ices)if(q.u>.55&&q.u<1.05)G.rigid.push([ICIC,qmat(qY(0),[q.x,q.y+mix(9.5,0,cl((q.u-.55)/.45)**1.6),0],1.1)]);
  for(const q of fish)if(q.y>-8&&abs(q.x-c)<24)G.rigid.push([SNK,qmat(qm(qY(-.5),qX(-q.v*1.0)),[q.x,q.y,0],.85)]);
  for(const b of beads)if(!b.got&&abs(b.x-c)<20){const y=b.y+.07*sin(G.t*2.4+b.x);G.rigid.push([DIYA,qmat(qY(G.t+b.x),[b.x,y-.14,0],1)]);G.bill.push([[b.x,y-.06,.02],.17,[1.1,1.1,1],3,1,abs(b.x*.37)%1],[[b.x,y+.05,0],.42,[.9,.45,.10],0,1,0])}
  L.lamp.forEach((x,i)=>{if(i<=run.cp&&abs(x-c)<22){const y=trackY(L,x)+1.38;G.bill.push([[x,y,-1.25],.34,[1.2,1.1,1],3,1,.2],[[x,y+.2,-1.25],1.2,[.7,.33,.08],0,1,0]);if(abs(x-c)<12)G.lights.push([[x,y+.3,-.9],8,[4,1.9,.6]])}});
  for(const f of foes){if(f.t==='arch'&&f.W[5]&&!f.far&&!f.dead&&f.a.gh){const q=qm(f.root,qX(-f.a.pitch));if(f.a.aim>.5){G.rigid.push([BOWM,qmat(q,wpt(f,f.a.gh),f.s)]);if(f.a.pull>.05)G.rigid.push([ARRM,qmat(q,wpt(f,f.a.nk),f.s)])}}if(f.t==='king')drawKing(f)}}
const scl=(M,x,y,z)=>{for(const j of[0,1,2]){M[j]*=x;M[4+j]*=y;M[8+j]*=z}return M};
let PFM={},ICEW,GATE,ROPE,BALL,ICIC,DIYA;
function pieces(){let P;const top=(c1,c2,d,cy)=>{const Q=new Props();Q.grid((u,v)=>[mix(-1,1,u),-.0-.05*ss(.8,1,v),mix(-1.5,1.7,v)],6,4,hex(c1),[0,1,0],{d:0});Q.grid((u,v)=>{const x=mix(-1,1,u),k=1-v;return[x*(1-.45*v*v),-v*cy*(1-.35*x*x)+(fbm(x*3+cy,v*3,2)-.5)*.3*v,mix(1.7,.2,v*v)+(fbm(x*3,v*4,2)-.5)*.3]},10,6,p=>mul(hex(c2),.7+.6*vn(p[0]*3,p[1]*3)),[0,-.2,1],{d,s:1});for(const e of[-1,1])Q.grid((u,v)=>[e*(1-.45*v*v),-v*cy*(1-.35),mix(-1.5,mix(1.7,.2,v*v),u)],3,5,hex(c2),[e,0,0],{d,s:1});return Q.done()};
  PFM.ice=top('#eaf2fb','#8fb4d6',0,1.5);PFM.crumb=top('#d9cdb8','#8a7260',2,1.0);PFM.move=top('#dfe8f2','#6f86a6',2,1.3);
  P=new Props();for(let i=0;i<6;i++)P.box([(i-2.5)/3,-.09,0],[.31,.16,2.6],i%2?'#7a5230':'#8a6038',{d:1,s:1});P.box([0,-.24,1.0],[2,.16,.18],'#5a3a20',{d:1}).box([0,-.24,-1.0],[2,.16,.18],'#5a3a20',{d:1});PFM.wood=P.done();
  P=new Props();for(let i=0;i<22;i++)P.box([.25+i*.42,-.08,0],[.39,.14,2.7],i%2?'#7a5230':'#8a6038',{d:1,s:1});for(const e of[-1.2,1.2])P.box([4.7,-.2,e],[9.4,.16,.18],'#5a3a20',{d:1});PFM.bridge=P.done();
  P=new Props();for(const[x,h,w,z]of[[0,4.4,.62,.0],[.25,3.2,.45,.8],[-.25,3.7,.5,-.8],[.1,2.4,.4,1.3],[-.1,2.9,.42,-1.5]])P.lathe([x,-.1,z],[[w,0],[w*.92,h*.45],[w*.6,h*.82],[0,h]],'#a9cdea',{d:0,ro:.12,n:6});ICEW=P.done();
  P=new Props();P.box([0,2.1,0],[.34,4.3,3.0],'#6a4426',{d:1,s:.8});for(const y of[.7,2.1,3.5])P.box([0,y,0],[.44,.22,3.05],'#8a8078',{m:'iron',ro:.45,d:0});for(let i=0;i<9;i++)P.lathe([.24,.7+1.4*floor(i/3),(i%3-1)*.9],[[.10,0],[0,.14]],'#d79a34',{m:'gold',ro:.35,d:0,q:qZ(-PI/2)});P.box([0,4.4,0],[.7,.4,3.3],'#7a5c48',{d:5});GATE=P.done();
  P=new Props();P.tube([[0,-3.4,0],[0,0,0],[-1.6,3.2,0],[-6.6,5.6,0]],.07,'#c9a25a',{d:3,s:3});P.lathe([0,-.16,0],[[.10,0],[.17,.08],[.17,.24],[.10,.32]],'#b03a1a',{d:0,n:9});P.box([0,-3.5,0],[.5,.5,.5],'#5a3a20',{d:1});ROPE=P.done();
  P=new Props();P.grid((u,v)=>{const a=u*TAU,b=v*PI,r=1+.16*(fbm(cos(a)*sin(b)*2+5,cos(b)*2+sin(a)*sin(b)*2+5,2)-.5);return[cos(a)*sin(b)*r,cos(b)*r,sin(a)*sin(b)*r]},18,12,hex('#e6eef8'),p=>p,{d:0,s:1});BALL=P.done();
  P=new Props();P.lathe([0,0,0],[[0,0],[.16,.8],[.34,1.7],[.30,2.0],[0,2.1]],'#b9d8f0',{d:0,ro:.1,n:7});ICIC=P.done();
  P=new Props();P.lathe([0,0,0],[[0,-.02],[.10,0],[.17,.07],[.18,.11],[.13,.09],[0,.05]],'#c4602a',{d:5,n:12});DIYA=P.done()}

// ---------- cows ----------
function drawCow(c){const q=qY(c.yaw),o=[c.x,c.y,c.z],s=c.s,b=.02*sin(c.ph*2)*min(1,c.sp);G.rigid.push([COWB[0],qmat(q,add(o,[0,b,0]),s)]);const am=min(1,c.sp/2)*.55;[[.19,.52,0],[-.19,.52,PI],[.19,-.52,PI*1.1],[-.19,-.52,.1]].forEach(([x,z,p])=>G.rigid.push([COWL[0],qmat(qm(q,qX(sin(c.ph+p)*am)),add(o,qr(q,[x,.80,z]),s),s)]));G.rigid.push([COWH[0],qmat(qm(q,qm(qY(.15*sin(G.t*.7)),qX(.12))),add(o,qr(q,[0,1.44+b,.98]),s),s)]);G.bill.push([[c.x,c.y+1.1,c.z],2.2,[.35,.28,.14],0,1,0])}
function stepCow(c,dt){let mv=0;if(c.to!=null&&abs(c.to-c.x)>.3){const d=c.to>c.x?1:-1;mv=2.6;c.x+=d*mv*dt;turn(c,FY(d),5,dt)}c.sp=damp(c.sp,mv,6,dt);c.ph+=c.sp*2.6*dt;drawCow(c)}

// ---------- chapters ----------
function begin(i,cpI=0){lv=i;ch=CH[i];if(!W||W.k!==ch.k||i===2)makeWorld(ch.k,QL);W.T={...THEME[ch.k]};const L=W.L;foes=[];folk=[];cows=[];timers=[];shots=[];rolls=[];ices=[];PT.length=0;slow=1;score=0;G.hurt=0;G.sat=1;G.co=null;
  run={t:0,cp:cpI,n:0,axe:i>0||cpI>2||L.lamp[cpI]>(L.shrine??1e9),shock:[],jets:(L.jet||[]).map(([x,y,o])=>({x,y,o})),waves:(L.wave||[]).map(([x,y,o])=>({x,y,o})),ropes:(L.rope||[]).map(([x,y])=>({x,y,cut:0})),arena:null,fin:0};
  pf=L.pf.map(([x,y,w,k,o])=>({x,y,w,k,o,on:k==='bridge'?0:1,cx:x,cy:y}));walls=L.wall?L.wall.map(([x,y,k,hp])=>({x,y,k,hp,m:hp})):[];fish=(L.fish||[]).map(([x,b],k)=>({x,b,u:k*.37%1,y:-9}));beads=L.bead.flatMap(([x,y,n,arc])=>Array.from({length:n},(_,k)=>({x:x+(k-(n-1)/2)*1.05,y:y+(arc?.55*(1-((k-(n-1)/2)/((n-1)/2||1))**2):0)})));
  const x=L.lamp[cpI]+(cpI?.6:0),y=trackY(L,x);pl=actor('ps',x,y,{thread:1,hp:100,vx:0,inv:0,f:1,g:1,dj:1,sw:-1,sx:x,sy:y,s:1.04,yaw:FY(1)});ax={s:0,p:[0,0,0],v:[0,0,0],tr:[],hit:new Set()};
  for(const[k,X,Y]of L.foe)if(X>x-2)foe(k,X,Y);if(L.boss){run.boss=foe(...L.boss)}if(cpI>0){for(const w of walls)if(w.x<x)w.hp=0;for(const r of run.ropes)if(r.x<x)r.cut=1;for(const p of pf)if(p.k==='bridge'&&p.x<x){p.on=1;p.lie=0}for(const b of beads)if(b.x<x){b.got=1;run.n++}}
  if(L.cow)cows=[{x:L.cow,y:trackY(L,L.cow),z:-.9,yaw:FY(-1),s:.98,ph:0,sp:0}];
  G.chars=[];for(const c of[...foes,pl])pose(c,.016);W.lod=null;$('bossbar').hidden=true;$('mtr').hidden=true;hud()}
const total=()=>beads.length;
function win(s){if(run.done)return;run.done=1;later(s,()=>{if(pl.dead)return;run.over=1;state='won';release();sfx('win');const q=run.n/total(),n=q>=.8?3:q>=.45?2:1;sv.star[lv]=max(sv.star[lv],n);save();$('rt').textContent=ch.t;$('rs').innerHTML=STAR(n);$('rm').textContent=ch.end;$('rp').textContent=tr('Lamps ','விளக்குகள் ')+run.n+'/'+total()+tr(' · Score ',' · புள்ளிகள் ')+(score+floor(pl.hp)*5);$('nx').hidden=false;$('cp').hidden=true;$('nx').textContent=lv<NC-1?tr('Next chapter','அடுத்த அத்தியாயம்'):tr('The ending','நிறைவு');later(.9,()=>show('res'))})}
function lose(m){if(run.over)return;run.over=1;later(1.3,()=>{state='lost';release();$('rt').textContent=tr('Rise again','மீண்டும் எழுங்கள்');$('rs').innerHTML='';$('rm').textContent=m;$('rp').textContent='';$('nx').hidden=true;$('cp').hidden=false;show('res')})}
const STAR=n=>[1,2,3].map(i=>`<svg class="st ${i<=n?'on':''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.500c3 4 4.500 6.500 4.500 9.500a4.500 4.500 0 01-9 0c0-3 1.500-5.500 4.500-9.500zM3 17h18c-1 4-4.500 6-9 6s-8-2-9-6z"/></svg>`).join('');

// ---------- set pieces ----------
function rules(dt){const L=W.L,p=pl;
  if(lv===0&&!run.axe&&!run.lock&&p.x>L.shrine-2.4&&p.g){run.lock=1;p.vx=0;const x=L.shrine-1.75;run.auto=.45;const me=run;const walk=()=>{if(run!==me)return;if(p.x<x)return later(.05,walk);run.auto=0;run.face=1;p.a.pray=1;sfx('conch');say(tr('Om Namah Shivaya','ஓம் நமசிவாய'),2.6);later(1.8,()=>{if(run!==me)return;run.gift=[L.shrine,p.y+6.2,-.9];run.gt=0;sfx('good')})};walk()}
  if(run.gift){run.gt+=dt;const u=ss(0,2.6,run.gt),h=[p.x+.55,p.y+1.35,.25];run.gift=lerp3([L.shrine,p.y+6.2,-.9],h,u);G.lights.push([run.gift,12,[7,5,2.2]]);G.bill.push([run.gift,1.6+.2*sin(G.t*6),[1.2,.8,.3],0,1,0]);if(Math.random()<.8)spark(add(run.gift,[R(.5,-.5),R(.5,-.5),R(.4,-.4)]),[0,-.6,0],1,.07,[3,2,.7],0,0,1);if(u>=1){run.gift=null;run.axe=1;run.lock=0;run.face=0;p.a.pray=0;sfx('boom');sfx('conch');G.shake=1.2;ring([p.x,p.y+1.2,.2],5);burst([p.x,p.y+1.3,.2],60,[3,2,.7],9,.10,1,-2);say(tr('You are Parashurama','நீயே பரசுராமன்'),3);run.got=run.t;btns()}}
  if(L.boss&&!run.arena&&p.x>L.boss[1]-11.5&&p.g){const s=trackSeg(L.boss[1]);run.arena=[max(s[0]+.6,L.boss[1]-15.5),min(97,L.boss[1]+(lv?9.5:7.5))];$('bn').textContent=lv?tr('Kartavirya of the thousand arms','ஆயிரம் கைக் கார்த்தவீரியன்'):tr('Lord of the ice','பனியின் தலைவன்');say($('bn').textContent,2.4);sfx('roar');mood=2;run.boss.cd=1.6;for(const f of foes)if(f!==run.boss&&!f.dead&&f.x<run.arena[0])f.away=1}
  if(lv===2&&!run.fin&&p.x>82.6&&p.g&&!foes.some(f=>!f.dead&&f.x>64)){run.fin=1;run.face=1;run.fn=0;run.fs=0;p.vx=0;release();run.arena=[80,86.5];p.x=84;p.y=trackY(L,84)+.3;$('mtr').hidden=false;sfx('conch');say(tr('Ask the sea for land','கடலிடம் நிலம் கேளுங்கள்'),3);btns()}
  if(run.fin){p.x=84;p.y=trackY(L,84)+.3;p.vx=p.vy=0;p.g=1;p.inv=1;turn(p,PI,5,dt);run.fs+=dt*(1.15+.25*run.fn);const m=.5+.5*sin(run.fs*2.1);run.m=m;$('mk').style.left=m*100+'%';$('mtr').classList.toggle('off',!!ax.s||run.done)}}
const trackSeg=x=>W.L.seg.find(s=>x>=s[0]&&x<=s[1]);
function finThrow(){if(ax.s||run.done||run.fs<.8)return;const good=abs(run.m-.5)<.13;ax={s:3,p:[84,pl.y+1.6,-.6],t:0,a:0,good,hit:new Set(),tr:[],far:good?26+run.fn*24:9};pl.a.atk=.42;sfx('shot');if(!good)say(tr('Too weak. Wait for the gold','வலிமை போதவில்லை. தங்க நிறத்துக்குக் காத்திருங்கள்'),1.6)}
function finFly(dt){const T=ax.good?2.6:1.2,u=ax.t/T;if(u>=1){catchAx();sfx('stick');return}const k=sin(u*PI),z=-k*ax.far;ax.p=[84+sin(u*TAU)*(ax.good?7:2),pl.y+1.6+k*(ax.good?5:1.5)-2*k*k,z-.5];ax.tr.push([...ax.p]);if(ax.tr.length>26)ax.tr.shift();G.trails.push({p:ax.tr,w:.5,a:1,c:[2.6,1.7,.6]});G.lights.push([ax.p,16,[7,5,2]]);for(let i=0;i<3;i++)spark(ax.p,[R(1,-1),R(1,-1),R(1,-1)],.8,.14,[3,2,.7]);if(ax.good){if(u>.2&&u<.8)for(let i=0;i<4;i++)spark([ax.p[0]+R(3,-3),W.wlv,z+R(3,-3)],[R(2,-2),R(5,2),R(2,-2)],R(1.2,.7),R(1.1,.5),[.55,.66,.72],1,-4,1);if(u>.5&&!ax.mk){ax.mk=1;run.fn++;run.wl=[-1.2,-2.0,-2.8,-3.9][run.fn];run.gr=[0,26,50,90][run.fn];sfx('thunder');sfx('boom');G.shake=1.8;score+=300;say([,tr('The sea draws back','கடல் பின்வாங்குகிறது'),tr('Land rises','நிலம் எழுகிறது'),tr('Kerala is born','கேரளம் பிறந்தது')][run.fn],2.6);if(run.fn===3){W.green=1;W.regrow();W.T.d1='#7a7a34';win(6)}}}}
function stepSea(dt){if(lv!==2)return;const w=run.wl??W.T.wl;W.wlv=damp(W.wlv??W.T.wl,w,.9,dt);if(abs((W.wls??0)-W.wlv)>.002){W.wls=W.wlv;const v=[];for(const[x,z]of[[-1,-1],[1,-1],[1,1],[-1,1]])v.push(x*140,W.wlv,z*140,0,1,0,0,0,0,0,0,0,0,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,W.wat.vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,new Float32Array(v))}if(run.gr){let c=0;for(const a of W.hidden)if(a.g<1&&a.d<run.gr&&a.y>W.wlv+.1){a.g=min(1,a.g+dt*.55*(.6+a.s*.5));c=1}if(c)W.lod=null}}

// ---------- frame ----------
const aim3=(c,g,fv)=>{G.cam=c;G.f=norm(sub(g,c));G.fov=fv};
function camera(dt){const wide=innerWidth/innerHeight,P=wide<1,u=G.t;G.hero=null;
  if(state==='menu'||state==='map'){const a=.35+.22*sin(u*.11),d=P?5.6:4.6;aim3([pl.x+sin(a)*d+(P?0:.3),pl.y+1.25+.12*sin(u*.2),cos(a)*d],[pl.x+(P?0:-1.05),pl.y+(P?.85:1.35),0],P?.95:.72)}
  else if(state==='intro'){run.t+=dt;const X=[-20,-60,70][lv]+run.t*1.1,y=max(trackY(W.L,X)??0,0);aim3([X-4,y+4.2,13],[X+2,y+2.2,-5],.85)}
  else if(run.fin){const k=run.fk=damp(run.fk||0,1,1.6,dt),e=state==='won'||run.done?ss(0,1,run.fd=damp(run.fd||0,1,.5,dt)):0;aim3(lerp3(G.c0||[84,pl.y+3,11],[84+1.6,pl.y+2.6+e*5,6.2+e*3],k),lerp3([84,pl.y+1.3,0],[84-.5,pl.y+.6-e*1.5,-14],k),P?1.05:.90)}
  else{const boss=run.arena&&!run.boss?.dead,D=(P?13.5:cl(17.5/wide,8.2,11.5))*(boss?1.22:1)*(run.lock?.66:1)*(state==='won'?.62:1),tx=boss?mix(pl.x,cl((run.arena[0]+run.arena[1])/2,pl.x-5,pl.x+5),.45):pl.x+(run.lock?.9:pl.f*(P?.9:1.9)),gy=pl.g||pl.y<(G.gy??0)?pl.y:G.gy??pl.y;G.gy=gy;const c=G.co&&hypot(G.co[0]-tx,G.co[1]-gy)<16?G.co:[tx,gy];G.co=c;c[0]=damp(c[0],tx,run.lock?2:3.4,dt);c[1]=damp(c[1],max(gy,-.5)+(pl.y-gy>2.4?1.0:0),4,dt);G.cd=damp(G.cd||D,D,2.4,dt);G.c0=[c[0],c[1]+2.7,G.cd];aim3([...G.c0],[c[0],c[1]+(P?1.1:1.75),0],P?.86:.80)}
  G.fc=[G.cam[0],pl.y,run.fin?-4:2]}
function step(rdt){const dt=rdt*slow;G.t+=dt;G.rigid=[];G.trails=[];G.lights=[];G.bill=[];G.shake=max(0,G.shake-rdt*3.2);
  for(const q of timers)q[0]-=rdt;const due=timers.filter(q=>q[0]<=0);timers=timers.filter(q=>q[0]>0);due.forEach(q=>q[1]());
  if(capT>0&&(capT-=rdt)<=0)$('cap').className='';if(state==='play'||state==='won'||state==='lost')run.t+=dt;
  if(state==='menu'||state==='map'){pl.a.look=.25*sin(G.t*.4);pl.yaw=.25;pose(pl,dt)}else{stepHaz(dt);stepPl(dt)}
  for(const f of foes)stepFoe(f,dt);foes=foes.filter(f=>f.dis<1.05);for(const c of cows)stepCow(c,dt);if(state==='play'&&!run.over&&!pl.dead)rules(dt);stepAx(dt);stepSea(dt);drawAx();drawSet();
  const c=G.cam;if(PT.length<420){if(lv===0){for(let i=0;i<3;i++)if(Math.random()<dt*24)spark([c[0]+R(13,-13),c[1]+R(6,1),R(5,-9)],[R(-.6,-2),R(-.7,-1.5),R(.3,-.3)],R(5,3),R(.045,.02),[1.0,1.05,1.2],0,0,.05)}else if(Math.random()<dt*12)spark([c[0]+R(12,-12),c[1]+R(3,-2),R(5,-8)],[R(.3,-.3),R(.35,.02),0],R(4,2),R(.032,.014),lv===1?[2.6,1.1,.3]:mul(W.T.sunC,.25),0,0,.1)}
  stepParts(dt);camera(rdt);G.chars=[pl,...foes.filter(f=>!f.far&&abs(f.x-G.cam[0])<24)];for(const f of foes)f.hide=0;G.cloth=[];music();ui()}
function ui(){const L=W.L;if(state==='play')$('wk').style.left=cl((pl.x-L.start)/((L.boss?L.boss[1]:L.end)-L.start))*100+'%';tips()}
let tipT='';const FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
function tips(){let s='';if(state==='play'&&!run.over){const n=sv.star[0]>0;if(lv===0&&!n){if(run.t<5&&!run.cp)s=FINE?tr('A and D to run, Space to jump','ஓட A, D. தாவ Space'):tr('Arrows on the left to run, right button to jump','இடது அம்புகள் ஓட, வலது பொத்தான் தாவ');else if(pl.x>-72&&pl.x<-49)s=tr('Jump again in the air to go further','காற்றில் மறுபடி தாவினால் இன்னும் தூரம் போகலாம்');else if(run.axe&&run.got!=null&&run.t-run.got<8)s=FINE?tr('F or click to throw the axe. It comes back','கோடாரி எறிய F அல்லது கிளிக். அது திரும்பி வரும்'):tr('Tap the axe to throw it. It comes back','கோடாரிப் பொத்தானைத் தட்டினால் பறக்கும், திரும்பி வரும்')}
    if(lv===1&&run.ropes[0]&&!run.ropes[0].cut&&pl.x>-71&&pl.x<-64)s=tr('Throw the axe at the rope','கயிற்றைக் குறிவைத்துக் கோடாரியை எறியுங்கள்');if(run.fin&&run.fn<1)s=tr('Throw when the light is in the gold','ஒளி தங்கப் பகுதியில் இருக்கும்போது எறியுங்கள்')}
  if(s!==tipT){tipT=s;$('tip').textContent=s;$('tip').hidden=!s}}
function btns(){$('ba').hidden=!run.axe;$('bj').hidden=$('pad').hidden=!!run.fin;$('rt0').hidden=!!run.fin}
function hud(){$('hp').innerHTML=[0,1,2,3,4].map(i=>`<svg viewBox="0 0 24 28" class="${pl.hp>i*20?'on':''}"><path class="f" d="M12 1c4 5 5.500 7.500 5.500 11a5.500 5.500 0 01-11 0C6.500 8.500 8 6 12 1z"/><path class="b" d="M2 18h20c-1 5-5 8-10 8S3 23 2 18z"/></svg>`).join('');$('hp').setAttribute('aria-label',tr('Health ','உயிர் ')+floor(pl.hp)+'%');$('cn').textContent=run.n+'/'+total()}
let last=0,fa=[],QL=1,tgtS=1;
function frame(T){requestAnimationFrame(frame);let dt=(T-last)/1e3||0;last=T;if(state==='load'||state==='pause'||document.hidden)return;
  if(dt<.2){fa.push(dt);if(fa.length>=40){const m=fa.reduce((a,b)=>a+b)/fa.length;fa=[];if(m>.0255&&G.scale>tgtS*.48){G.scale*=m>.04?.78:.88;G.grass=max(.35,G.grass*.85)}else if(m<.0172&&G.scale<tgtS*.98)G.scale=min(tgtS,G.scale*1.05)}}
  // small fixed slices keep jumps identical on slow and fast phones
  let r=min(dt,.066);while(r>.0005){const d=min(r,.0334);step(d);r-=d}render()}
function fit(){const w=innerWidth,h=innerHeight,d=min(devicePixelRatio||1,2);tgtS=min(d,sqrt((matchMedia('(pointer:coarse)').matches?1.0e6:1.7e6)/(w*h)));G.scale=min(G.scale||tgtS,tgtS);$('turn').hidden=!(w<h&&matchMedia('(pointer:coarse)').matches&&!fit.off&&state==='menu')}

// ---------- input: every finger is followed by itself ----------
const padF=new Map(),keys={};
function release(){inp.d=0;inp.jb=inp.ab=0;padF.clear();pl.hold=0;for(const k in keys)keys[k]=0;$('pl').className=$('pr').className=''}
function dir(){let d=(keys.r?1:0)-(keys.l?1:0);for(const v of padF.values())d=v;inp.d=d;$('pl').className=d<0?'on':'';$('pr').className=d>0?'on':''}
const padX=e=>{const r=$('pad').getBoundingClientRect();return e.clientX<r.left+r.width/2?-1:1};
const jump=()=>{if(state!=='play')return;inp.jb=.13;pl.hold=1},axe=()=>{if(state==='play')throwAx()};
cv.addEventListener('pointerdown',e=>{if(state!=='play')return;e.preventDefault();if(e.pointerType==='mouse'){axe();return}if(run.fin){axe();return}if(e.clientX<innerWidth*.5){padF.set(e.pointerId,padX(e));dir()}});
$('pad').addEventListener('pointerdown',e=>{if(state!=='play')return;e.preventDefault();e.stopPropagation();padF.set(e.pointerId,padX(e));dir()});
addEventListener('pointermove',e=>{if(padF.has(e.pointerId)){padF.set(e.pointerId,padX(e));dir()}});
const upp=e=>{if(padF.delete(e.pointerId))dir();if(pl&&e.pointerId===jump.id){pl.hold=0;jump.id=null}};addEventListener('pointerup',upp);addEventListener('pointercancel',upp);
$('bj').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();jump.id=e.pointerId;jump()});$('ba').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();axe()});
for(const k of['contextmenu','gesturestart','dblclick'])document.addEventListener(k,e=>e.preventDefault());document.addEventListener('touchmove',e=>{if(state==='play')e.preventDefault()},{passive:false});
const KM={KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r'},JK=['Space','KeyW','ArrowUp'];
addEventListener('keydown',e=>{if(e.code==='Escape'||e.code==='KeyP'){if(state==='play')pause();else if(state==='pause')resume();return}if(state!=='play')return;if(KM[e.code]){keys[KM[e.code]]=1;dir();e.preventDefault()}else if(JK.includes(e.code)){e.preventDefault();if(!e.repeat)run.fin?axe():jump()}else if(!e.repeat&&(e.code==='KeyF'||e.code==='KeyJ'))axe()});
addEventListener('keyup',e=>{if(KM[e.code]){keys[KM[e.code]]=0;dir()}else if(JK.includes(e.code)&&pl)pl.hold=0});

// ---------- screens ----------
const show=id=>{for(const s of document.querySelectorAll('.scr'))s.hidden=s.id!==id;$('hud').hidden=state!=='play';document.body.dataset.s=state;const b=id&&show.kb&&$(id).querySelector('[data-f]');b&&b.focus({preventScroll:true})};
addEventListener('keydown',()=>show.kb=1,true);addEventListener('pointerdown',()=>show.kb=0,true);
async function full(){try{const d=document.documentElement;if(!document.fullscreenElement&&d.requestFullscreen)await d.requestFullscreen({navigationUI:'hide'})}catch{}try{await screen.orientation?.lock?.('landscape')}catch{}}
function menu(){state='menu';paused=false;slow=1;hush();mood=0;begin(0);foes=[];run.axe=1;pl.x=-55;pl.y=trackY(W.L,-55);pl.sx=pl.x;pl.sy=pl.y;beads=[];$('go').textContent=sv.star[0]?tr('Continue','தொடருங்கள்'):tr('Play','விளையாடு');show('menu');fit()}
function map(){state='map';$('list').innerHTML=CH.map((h,i)=>{const o=i===0||sv.star[i-1]>0;return`<li><button data-i="${i}" ${o?'':'disabled'}><img src="t${i+1}.jpg?v=1" alt="" width="320" height="180"><b>${h.t}</b><small>${o?h.kan:tr('Finish the chapter before this','முந்தைய அத்தியாயத்தை முடியுங்கள்')}</small><span class="ss" role="img" aria-label="${sv.star[i]+tr(' of 3 lamps',' / 3 விளக்கு')}">${STAR(sv.star[i])}</span></button></li>`}).join('');show('map')}
function intro(i){$('wait').hidden=false;setTimeout(()=>{begin(i);state='intro';mood=0;$('ik').textContent=ch.kan;$('it').textContent=ch.t;$('is').textContent=ch.s;$('ih').textContent=ch.how;show('intro');$('wait').hidden=true;tell(ch.s)},30)}
function start(i,c=0){hush();begin(i,c);state='play';mood=1;btns();show('');sfx('conch');say(c?tr('Rise again','மீண்டும் எழுங்கள்'):ch.t,2);fa=[]}
function pause(){if(state!=='play')return;state='pause';paused=true;release();ac&&ac.suspend();show('pau')}
function resume(){state='play';paused=false;ac&&ac.resume();last=performance.now();show('')}
function ending(){state='end';mood=0;show('fin');tell($('fint').textContent)}
function mute(m){muted=m;if(m)hush();if(ac)mas.gain.setTargetAtTime(m?0:1,ac.currentTime,.03);for(const b of document.querySelectorAll('.snd')){b.setAttribute('aria-pressed',m);b.setAttribute('aria-label',m?tr('Turn sound on','ஒலியை இயக்கு'):tr('Turn sound off','ஒலியை நிறுத்து'))}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;unlock();if(a&&a!=='pause'||b.dataset.i)sfx('tap');if(b.dataset.i)intro(+b.dataset.i);
  else if(a==='go'){full();const i=sv.star.findIndex(x=>!x);intro(i<0?0:i)}else if(a==='map'){if(state!=='menu'&&state!=='map'){paused=false;ac&&ac.resume();menu()}map()}else if(a==='menu')menu();else if(a==='start'){full();start(lv)}else if(a==='again'){paused=false;ac&&ac.resume();start(lv)}else if(a==='cp')start(lv,run.cp);else if(a==='next')lv<NC-1?intro(lv+1):ending();else if(a==='pause')pause();else if(a==='res')resume();else if(a==='snd')mute(!muted);else if(a==='lang')setLang();else if(a==='full'){document.fullscreenElement?document.exitFullscreen():full()}else if(a==='turn'){fit.off=1;$('turn').hidden=true}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){hush();if(state==='play')pause();else ac&&ac.suspend()}else if(ac&&!paused)ac.resume()});
addEventListener('resize',fit);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();state='load';fail(tr('The phone ran out of graphics memory. Please open the page again.','கிராஃபிக்ஸ் நினைவகம் நிரம்பியது. பக்கத்தை மீண்டும் திறக்கவும்.'))});
const fail=m=>{$('lm').textContent=m;$('load').hidden=false;$('lb').hidden=true};
async function boot(){if(!gl)return fail(tr('This browser cannot run 3D (WebGL2). Please open the game in an up-to-date Chrome or Safari.','இந்த ப்ரௌசரில் 3D (WebGL2) இயங்கவில்லை. Chrome அல்லது Safari-யின் புதிய பதிப்பில் திறக்கவும்.'));
  const nap=()=>new Promise(r=>setTimeout(r,16)),bar=(f,s)=>{$('lf').style.width=f*100+'%';$('lm').textContent=s;return nap()};
  try{await bar(.06,tr('Light and shadow','ஒளியும் நிழலும்'));const m=matchMedia('(pointer:coarse)').matches;QL=m?1:2;initGL();initParts();pieces();for(let i=0;i<BUILD.length;i++){await bar(.16+i*.17,BUILD[i][0]);SQ=m?(i?1.36:1.16):1;BUILD[i][1]()}SQ=m?1.3:1;armMeshes();bowMeshes();KIT.grd2=KIT.grd2||KIT.grd;await bar(.86,tr('Kailasa','கயிலாயம்'));fit();G.scale=tgtS;menu();await bar(1,tr('Ready','தயார்'));$('load').hidden=true;last=performance.now();if(!self.TEST)requestAnimationFrame(frame)}catch(e){console.error(e);fail(tr('The game could not start. Please open the page again.','கேமைத் தொடங்க முடியவில்லை. பக்கத்தை மீண்டும் திறந்து பாருங்கள்.'))}}
$('fs').hidden=!document.documentElement.requestFullscreen;
boot();
