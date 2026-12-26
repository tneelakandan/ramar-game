// ---------- game ----------
const $=i=>document.getElementById(i);
let state='load',paused=false,lv=0,run=null,cy=0,cp=-.08,pl=null,foes=[],allies=[],arrows=[],balls=[],stuck=[],score=0,slow=1,timers=[],zoom=0,capT=0,ch=null;
const CH=[
 {k:'yaga',v:'c1',kan:L('பால காண்டம்'),t:L('வேள்வி காவல்'),s:L('விசுவாமித்திர முனிவர் வேள்வி செய்கிறார். அதை அழிக்க அரக்கர்கள் வருகிறார்கள். இளவரசர் ராமர் வில்லோடு காவல் நிற்கிறார்.'),how:L('வேள்வித் தீயை அரக்கர்கள் அணைக்கக் கூடாது. மூன்று அலைகளையும் சுபாகுவையும் வீழ்த்துங்கள்.'),end:L('வேள்வி நிறைவேறியது. பலவீனரைக் காப்பதே வீரம்.')},
 {k:'vana',v:'c3',kan:L('ஆரண்ய காண்டம்'),t:L('வனவாசம்'),s:L('தந்தை கொடுத்த வாக்கைக் காக்க, ராமர் அரியணையை விட்டுக் காட்டுக்குப் புறப்படுகிறார். சீதையும் இலக்குவனும் உடன் வருகிறார்கள்.'),how:L('காட்டில் ஒளிரும் ஏழு பொற்றாமரைகளைச் சேருங்கள். காவல் நிற்கும் அரக்கர்களைக் கவனியுங்கள். பிறகு பர்ணசாலையை அடையுங்கள்.'),end:L('காடும் வீடானது. கொடுத்த வாக்கைக் காப்பதே தர்மம்.')},
 {k:'lanka',v:'c7',kan:L('யுத்த காண்டம்'),t:L('இராவணப் போர்'),s:L('இலங்கைப் போர்க்களம். பத்துத் தலை இராவணன் எதிரே நிற்கிறான். தர்மத்துக்கான கடைசிப் போர் இது.'),how:L('இராவணனின் தலைகளைக் குறிவைத்து வீழ்த்துங்கள். உந்தி ஒளிரும்போது வில்லை முழுமையாக இழுத்து பிரம்மாஸ்திரம் விடுங்கள்.'),end:L('பிரம்மாஸ்திரம் பாய்ந்தது. அகந்தை வீழ்ந்தது, தர்மம் நின்றது.')}];
let sv={star:[0,0,0]};try{const s=JSON.parse(localStorage.getItem('ramar-3d'));if(s&&Array.isArray(s.star)&&s.star.length===3)sv={star:s.star.map(n=>cl(n|0,0,3))}}catch{}
const save=()=>{try{localStorage.setItem('ramar-3d',JSON.stringify(sv))}catch{}};
const actor=(kind,x,z,o={})=>({id:R(99),kind,x,z,y:W.h(x,z),yaw:0,s:1,hp:1,vy:0,heads:new Array(9).fill(1),hk:[],W:[],dis:0,flash:0,...o,a:{sp:0,ph:R(6),atk:-1,aim:0,pull:0,pitch:0,air:0,cast:0,die:0,hit:0,...(o.a||{})}});
const later=(t,f)=>timers.push([t,f]);
const say=(t,s=2.4)=>{$('cap').textContent=t;$('cap').className='on';capT=s};
const obj=t=>{$('ob').textContent=t};

// ---------- movement helpers ----------
function push(o,r){for(const[x,z,R0]of W.cols){const dx=o.x-x,dz=o.z-z,d=hypot(dx,dz),m=R0+r;if(d<m&&d>1e-4){o.x=x+dx/d*m;o.z=z+dz/d*m;if(o.st!=null){const s=(o.id%1>.5?1:-1)*.03;o.x+=-dz/d*s;o.z+=dx/d*s}}}const L=W.k==='yaga'?56:W.k==='vana'?74:50,d=hypot(o.x,o.z);if(d>L){o.x*=L/d;o.z*=L/d}}
function walk(o,dx,dz,sp,dt){const nx=o.x+dx*sp*dt,nz=o.z+dz*sp*dt;if(W.h(nx,nz)>-.62){o.x=nx;o.z=nz}else if(W.h(nx,o.z)>-.62)o.x=nx;else if(W.h(o.x,nz)>-.62)o.z=nz}
function gait(o,sp,mx,dt){const a=o.a;a.sp=damp(a.sp,sp/mx,9,dt);const k=mix(1.55,3.0,ss(.35,.9,a.sp))*(o.s||1);const ps=sin(a.ph);a.ph+=sp/k*TAU*dt;if(sp>1&&ps*sin(a.ph)<0&&o===pl&&!a.air)sfx('step')}

// ---------- foes ----------
const FT={rak:{hp:2,sp:2.9,dmg:11,s:1.13,r:.55},boss:{hp:20,sp:2.5,dmg:20,s:1.75,r:.9},rav:{hp:1,sp:2.1,dmg:24,s:2.0,r:1.1}};
function foe(kind,x,z,o={}){const t=FT[kind],f=actor(kind,x,z,{heavy:1,st:'go',T:t,hp:t.hp,mhp:t.hp,s:t.s*(kind==='rak'?R(1.08,.94):1),yaw:atan2(-x,-z),cd:R(1),...o});if(kind==='rav')f.a.t=0;foes.push(f);for(let i=0;i<14;i++)spark([x+R(1,-1),f.y+R(1.6),z+R(1,-1)],[R(1,-1),R(1.2),R(1,-1)],R(1.6,.8),R(1.1,.5),[.16,.12,.11],1,0,1);return f}
function spawnRing(n,kind='rak',r0=30){const b=R(TAU);for(let i=0;i<n;i++){let a=b+i*TAU/n+R(.5),x=sin(a)*r0,z=cos(a)*r0,k=0;while(W.h(x,z)<-.3&&k++<20){a+=.4;x=sin(a)*r0;z=cos(a)*r0}foe(kind,x,z)}}
function hurtFoe(f,d,p,dir,big){if(f.dead)return;
  if(f.kind==='rav')return hitRav(f,p,d,big);
  f.hp-=d;f.flash=.55;f.a.hit=1;f.wake=1;f.kb=[dir[0]*(big?7:3.4),dir[2]*(big?7:3.4)];if(f.kind==='rak')f.a.atk=-1;burst(p,10,[2.2,.9,.3],4,.07,.5);sfx('hit');pl.astra=min(100,pl.astra+(f.kind==='boss'?8:13));hud();mark();
  if(f.hp<=0){f.dead=1;f.a.die=.001;score+=f.kind==='boss'?500:100;if(!f.quiet)sfx('roar')}}
function mark(){$('ret').classList.remove('hit');void $('ret').offsetWidth;$('ret').classList.add('hit')}
const aliveHeads=f=>f.heads.reduce((a,b)=>a+(b>.5?1:0),0);
const headPos=(f,i)=>add(f.W[15+i],[0,.16*f.s,0]), navel=f=>wpt(f,[0,1.13+(f.hyo||0),.12]), chest=f=>f.W&&f.W.length?add(f.W[1],[0,.14*f.s,0]):[f.x,f.y+1.2*f.s,f.z];
function hitRav(f,p,d,big){f.flash=.4;pl.astra=min(100,pl.astra+9);hud();mark();sfx('hit');burst(p,10,[2.4,1,.3],4,.08,.5);
  if(f.glowT>0){if(len(sub(p,navel(f)))<.95*f.s&&(d>=2||big)){if(!f.ph2){f.ph2=1;f.glowT=0;f.glow=[0,0,0];f.heads.fill(1);f.sum=1;f.a.hit=1;f.cd=1;boomAt(navel(f));burst(navel(f),40,[4,2,.6],8,.14,1.1,-2);sfx('roar');later(1,()=>say(L('தலைகள் மீண்டும் முளைத்தன! இறுதிப் போர்'),3));obj(L('மீண்டும் தலைகளை வீழ்த்துங்கள்'));return}f.dead=1;f.a.die=.001;f.glowT=0;f.glow=[0,0,0];slow=.22;later(.55,()=>slow=1);score+=2000;sfx('boom');G.shake=2.2;for(let k=0;k<3;k++)burst(navel(f),45,[4,2,.6],9,.16,1.3,-2);ring(navel(f),7);win(4.2)}else say(L('முழுமையாக இழுத்து, ஒளிரும் உந்தியைக் குறிவையுங்கள்'),1.6);return}
  let b=-1,m=(big?3:.75)*f.s;f.heads.forEach((h,i)=>{if(h<.5)return;const q=len(sub(p,headPos(f,i)));if(q<m){m=q;b=i}});
  const cut=i=>{f.heads[i]=0;const q=headPos(f,i);burst(q,26,[3,1.3,.35],6,.11,.9);for(let k=0;k<6;k++)spark(q,[R(1,-1),R(1),R(1,-1)],R(1.2,.7),R(.6,.3),[.2,.1,.07],1,0,1);score+=150};
  if(b>=0){cut(b);if(big)for(let z=0;z<2;z++){let c=-1,m2=9;f.heads.forEach((h,i)=>{if(h>.5){const q=len(sub(p,headPos(f,i)));if(q<m2){m2=q;c=i}}});if(c>=0)cut(c)}f.a.hit=.6;const n=aliveHeads(f);if(!n){f.glowT=11;f.a.atk=-1;f.a.cast=0;f.cast=0;sfx('good');say(L('உந்தியில் அமுதம் ஒளிர்கிறது! பிரம்மாஸ்திரம்!'),3);obj(L('ஒளிரும் உந்தியில் முழு வலிமையுடன் அம்பு விடுங்கள்'));pl.astra=100;hud()}
    else if(n<=6&&f.sum<1||n<=3&&f.sum<2){f.sum++;spawnRing(2,'rak',22);sfx('roar');say(L('அரக்கர் துணைக்கு வருகிறார்கள்'))}}else say(L('தலைகளைக் குறிவையுங்கள்'),1.4)}
const ring=(p,s)=>{for(let i=0;i<3;i++)spark(p,[0,0,0],.45+.18*i,s*(.5+.25*i),[2.6,1.3,.4],2,0,0)};
function stepFoe(f,dt){const a=f.a,t=f.T;f.flash=max(0,f.flash-dt*3);a.hit=max(0,a.hit-dt*3.2);a.t=(a.t||0);
  if(f.dead){a.sp=damp(a.sp,0,8,dt);a.die=min(1,a.die+dt*(f.kind==='rak'?1.9:1.1));a.atk=-1;if(a.die>=1){f.dis+=dt*(f.kind==='rak'?.75:.42);if(Math.random()<dt*26){const q=f.W[[0,1,2,9,10,3,6][Math.random()*7|0]];spark(add(q,[R(.3,-.3),0,R(.3,-.3)]),[R(.4,-.4),R(1.6,.6),R(.4,-.4)],R(1.3,.6),R(.07,.04),[3,1,.25],0,.4,.5)}}f.y=W.h(f.x,f.z);pose(f,dt);return}
  if(f.kb){f.x+=f.kb[0]*dt;f.z+=f.kb[1]*dt;f.kb=mul([f.kb[0],0,f.kb[1]],exp(-7*dt)).filter((_,i)=>i!==1);if(hypot(...f.kb)<.1)f.kb=null}
  const dp=hypot(pl.x-f.x,pl.z-f.z);let tx=pl.x,tz=pl.z,rng=1.55+.55*f.s,onAltar=false;
  if(W.altar&&dp>6.5){tx=0;tz=0;rng=2.9+.4*f.s;onAltar=true}
  if(f.guard&&!f.wake){if(dp<15){f.wake=1;sfx('roar')}else{const g=sin(a.t*.35+f.id);tx=f.guard[0]+sin(f.id+a.t*.22)*4;tz=f.guard[1]+cos(f.id+a.t*.22)*4;rng=.5}}
  const dx=tx-f.x,dz=tz-f.z,d=hypot(dx,dz)||1;let mv=0,sp=t.sp*(f.guard&&!f.wake?.42:1);
  if(f.kind==='rav')return stepRav(f,dt,dp);
  if(a.atk>=0){const o=a.atk;a.atk+=dt/(f.kind==='boss'?1.45:1.2);if(o<.5&&a.atk>=.5){sfx('swing');if(onAltar||(W.altar&&d<rng+.8&&tx===0&&tz===0)){if(d<rng+1){run.fire-=f.kind==='boss'?12:7;burst(add(W.altar,[0,.4,0]),22,[3,1.2,.3],4,.09,.8);G.shake=.7;hud();if(run.fire<=0)lose(L('வேள்வித் தீ அணைந்தது.'))}}else if(dp<rng+.7&&abs(angd(f.yaw,atan2(pl.x-f.x,pl.z-f.z)))<1.1)hurtMe(t.dmg,f);if(f.kind==='boss'){const q=wpt(f,[0,0,1.3]);G.shake=1.2;ring(add(q,[0,.3,0]),3);sfx('boom');for(let i=0;i<10;i++)spark(q,[R(2,-2),R(1.4),R(2,-2)],1.1,.8,[.25,.18,.12],1,0,1.5)}}if(a.atk>=1){a.atk=-1;f.cd=R(1.5,.6)}}
  else{f.cd-=dt;if(d>rng)mv=1;else if(f.cd<=0&&(!f.guard||f.wake)&&!a.hit&&state==='play'&&!pl.dead){a.atk=0}}
  f.yaw+=cl(angd(f.yaw,atan2(dx,dz)),-3.6*dt,3.6*dt);
  if(mv&&!f.kb){let sx=dx/d,sz=dz/d;for(const g of foes)if(g!==f&&!g.dead){const ex=f.x-g.x,ez=f.z-g.z,e=hypot(ex,ez);if(e<1.9&&e>.01){sx+=ex/e*(1.9-e)*.8;sz+=ez/e*(1.9-e)*.8}}walk(f,sx,sz,sp,dt)}
  gait(f,mv?sp:0,3.3,dt);push(f,t.r);f.y=W.h(f.x,f.z);pose(f,dt)}
function stepRav(f,dt,dp){const a=f.a,al=aliveHeads(f);const dx=pl.x-f.x,dz=pl.z-f.z,d=dp||1;let mv=0;f.yaw+=cl(angd(f.yaw,atan2(dx,dz)),-1.9*dt,1.9*dt);
  if(f.glowT>0){f.glowT-=dt;const g=2.6+1.8*sin(a.t*9);f.glow=[g*1.5,g*.85,g*.2];G.lights.push([navel(f),9,[5,2.6,.6]]);if(f.glowT<=0){f.glow=[0,0,0];[0,1,2,3].forEach(i=>f.heads[i]=1);say(L('தலைகள் மீண்டும் முளைத்தன!'));obj(L('தலைகளை வீழ்த்துங்கள்'));sfx('roar')}}
  else if(a.atk>=0){const o=a.atk;a.atk+=dt/1.35;if(o<.5&&a.atk>=.5){sfx('swing');G.shake=1;const q=wpt(f,[-.2,0,1.3]);ring(add(q,[0,.3,0]),3.4);sfx('boom');if(d<5.4&&abs(angd(f.yaw,atan2(dx,dz)))<1.2)hurtMe(f.T.dmg,f)}if(a.atk>=1){a.atk=-1;f.cd=1}}
  else if(f.cast>0){f.cast-=dt;a.cast=damp(a.cast,1,7,dt);const h=f.W[5];if(h){spark(add(h,[R(.3,-.3),.35,R(.3,-.3)]),[0,.6,0],.4,.34,[3,.9,.15],0,1,1);G.lights.push([h,10,[6,2,.4]])}const k=floor(f.cast/.38);if(k<f.shots&&f.cast<1.25){f.shots=k;const s=add(h,[0,.5,0]),v=norm(sub([pl.x+pl.vx*.55+R(.8,-.8),pl.y+1.0,pl.z+pl.vz*.55+R(.8,-.8)],s));balls.push({p:s,v:mul(v,14.5),l:5});sfx('fire')}if(f.cast<=0)f.cd=R(2.6,1.5)}
  else{a.cast=damp(a.cast,0,5,dt);f.cd-=dt;if(d>9)mv=1;else if(d<5)mv=0;if(f.cd<=0&&!pl.dead&&state==='play'){if(d<5.2)a.atk=0;else{f.cast=f.ph2?1.6:1.9;f.shots=3+(al<5?1:0)+(f.ph2?1:0)}}}
  if(mv)walk(f,dx/d,dz/d,f.T.sp,dt);gait(f,mv?f.T.sp:0,3.6,dt);push(f,1.1);f.y=W.h(f.x,f.z);pose(f,dt)}

// ---------- Rama ----------
function hurtMe(d,f){if(pl.dead||pl.inv>0||run.over||state!=='play')return;pl.hp-=d;pl.inv=.5;pl.rest=0;G.hurt=1;G.shake=1;pl.a.hit=.8;sfx('hurt');if(f){const q=norm([pl.x-f.x,0,pl.z-f.z]);pl.kb=[q[0]*5,q[2]*5]}hud();if(pl.hp<=0){pl.dead=1;pl.a.die=.001;lose(L('ராமர் களைத்து விழுந்தார்.'))}}
let tut=0;try{tut=+localStorage.getItem('ramar-tut')||0}catch{}
const inp={turn:null,x:0,y:0,draw:0,rel:0,jump:0,lx:0,ly:0};
const vdir=()=>[sin(cy)*cos(cp),sin(cp),cos(cy)*cos(cp)];
function target(){const o=G.cam,f=vdir();let b=null,m=pl.a.aim>.4?.135:.30;const best=[];const chk=(p,e,k,w=1)=>{if(e.los===false)return;const d=sub(p,o),l=len(d);if(dot(sub(p,[pl.x,pl.y,pl.z]),[f[0],0,f[2]])<.5)return;const an=Math.acos(cl(dot(d,f)/l,-1,1))*w-min(.05,.6/l);if(an<m){m=an;b={p,e,k}}};
  for(const e of foes){if(e.dead||!e.W||!e.W.length)continue;if(e.kind==='rav'){if(e.glowT>0)chk(navel(e),e,'n');else e.heads.forEach((h,i)=>h>.5&&chk(headPos(e,i),e,i))}else{chk(chest(e),e,'c');chk(add(e.W[2],[0,.14*e.s,0]),e,'h',1.25)}}return b}
// one place works out the shot, so the dotted path and the real arrow always agree
function solve(pw){const a=pl.a;const s=wpt(pl,add(a.nk,[0,0,.5]));const T0=target();let aim;if(T0){const e=T0.e,l=len(sub(T0.p,s))/62;aim=add(T0.p,[(e.vx||0)*l,.5*2.2*l*l,(e.vz||0)*l])}else{const f=vdir();aim=add(G.cam,f,70);for(let t=3;t<70;t+=.7){const q=add(G.cam,f,t);if(q[1]<W.h(q[0],q[2])){aim=q;break}}}
  const v=mul(norm(sub(aim,s)),mix(42,62,pw));return{s,v}}
function path(){if(state!=='play'||pl.dead||pl.a.aim<.55||!pl.a.nk)return;const{s,v}=solve(cl(max(pl.a.pull,.4)));let p=s,u=[...v],D=0,nx=1.2,end=null,hit=0;const c=pl.agni?[3.4,1.1,.2]:[2.6,2.0,.8];
  for(let k=0;k<110&&!end;k++){u[1]-=2.2*.014;const n=add(p,u,.014),L=len(sub(n,p));if(D+L>=nx){const q=lerp3(p,n,(nx-D)/L);G.bill.push([q,.035+.0045*nx,c,0,1,0]);nx+=1.1+nx*.05}D+=L;p=n;for(const f of foes)if(!f.dead&&f.W.length&&len(sub(f.kind==='rav'?f.W[2]:chest(f),p))<(f.kind==='rav'?.8:.55)*f.s){end=p;hit=1;break}
    if(!end){if(p[1]<W.h(p[0],p[2])+.05)end=p;else for(const[x,z,r]of W.cols)if(r<1.2&&hypot(p[0]-x,p[2]-z)<r&&p[1]<W.h(x,z)+4){end=p;break}}}
  if(end){const d=len(sub(end,G.cam)),r=.10+.016*d;G.bill.push([end,r*1.5,hit?[4,.7,.2]:[2.6,2,.8],2,1,0],[end,r*.7,hit?[4,.9,.3]:c,0,1,0])}}
// a trunk in the way means the bow should not lock on to that foe
function sight(){const o=[pl.x,pl.z];for(const f of foes){const dx=f.x-o[0],dz=f.z-o[1],L=hypot(dx,dz)||1;f.los=true;if(!f.dead)for(const[x,z,r]of W.cols){if(r>=1.2)continue;const t=((x-o[0])*dx+(z-o[1])*dz)/L;if(t>.6&&t<L-.8&&abs((x-o[0])*dz-(z-o[1])*dx)/L<r){f.los=false;break}}}}
// pressing the bow turns towards the nearest foe when none is in view
function faceFoe(){inp.turn=null;if(target())return;let b=null,m=30;for(const f of foes)if(!f.dead&&f.los!==false){const d=hypot(f.x-pl.x,f.z-pl.z);if(d<m){m=d;b=f}}if(b)inp.turn={f:b,t:.6}}
function shoot(){const a=pl.a,pw=cl(a.pull),agni=pl.agni;const{s,v}=solve(pw);if(tut<3){tut++;if(tut===3)try{localStorage.setItem('ramar-tut','3')}catch{}}arrows.push({p:s,v,d:pw>.85?2:1,agni,mine:1,l:3,tr:{p:[s],w:agni?.10:.028,a:agni?1:.55,c:agni?[3,1,.2]:[1.5,1.2,.7]}});if(agni){pl.agni=0;pl.astra=0;sfx('fire')}sfx('shot');a.pull=0;inp.rel=0;pl.hold=.9;pl.cool=.18;G.shake=max(G.shake,agni?.6:.12);hud()}
function stepPl(dt){const p=pl,a=p.a;p.inv=max(0,p.inv-dt);p.cool=max(0,p.cool-dt);a.hit=max(0,a.hit-dt*3);G.hurt=max(p.hp<30&&!p.dead?.35+.15*sin(G.t*5):0,G.hurt-dt*1.8);p.rest+=dt;if(p.rest>5&&p.hp<100&&!p.dead){p.hp=min(100,p.hp+dt*6);hud()}
  const wn=(inp.draw||inp.rel||p.hold>0)&&!p.dead&&state==='play';p.hold=max(0,p.hold-dt);const oa=a.aim;a.aim=damp(a.aim,wn?1:0,wn?13:7,dt);if(oa<.05&&wn&&inp.draw)sfx('draw');
  if((inp.draw||inp.rel)&&!p.dead&&p.cool<=0&&a.aim>.45)a.pull=min(1,a.pull+dt*(a.pull<.4?3.4:1.35));else if(!inp.draw)a.pull=0;
  if(inp.rel&&a.pull>=.38&&a.aim>.8&&state==='play')shoot();if(p.dead){inp.rel=0;a.pull=0}
  // light aim help while the thumb rests
  if(wn&&a.aim>.3&&state==='play'){const T0=target();if(T0){const d=sub(T0.p,G.cam),ty=atan2(d[0],d[2]),tp=Math.asin(d[1]/len(d)),k=(1-exp(-5.5*dt))*(performance.now()-inp.lt<120?.25:1);cy+=angd(cy,ty)*k;cp+=(tp-cp)*k}}
  if(inp.turn){const q=inp.turn;q.t-=dt;if(q.t<=0||q.f.dead||performance.now()-inp.lt<60&&target())inp.turn=null;else{const c=chest(q.f),d=sub(c,G.cam);cy+=angd(cy,atan2(d[0],d[2]))*(1-exp(-9*dt));cp+=(cl(Math.asin(d[1]/len(d)),-.5,.4)-cp)*(1-exp(-9*dt));if(abs(angd(cy,atan2(d[0],d[2])))<.06)inp.turn=null}}
  let m=min(1,hypot(inp.x,inp.y));const mx=5.6,sp=p.dead||state!=='play'?0:m*mix(mx,2.3,a.aim)*(m<.55?.6:1);let vx=0,vz=0;
  if(m>.08&&sp){const wa=cy+atan2(-inp.x,inp.y);vx=sin(wa);vz=cos(wa);if(a.aim<.5){p.yaw+=angd(p.yaw,wa)*(1-exp(-11*dt));a.mA=damp(a.mA||0,0,10,dt)}else a.mA=(a.mA||0)+angd(a.mA||0,angd(p.yaw,wa))*(1-exp(-12*dt))}
  if(a.aim>.15)p.yaw+=angd(p.yaw,cy)*(1-exp(-14*a.aim*dt));a.pitch=damp(a.pitch,a.aim>.2?cp:0,12,dt);
  p.vx=damp(p.vx,vx*sp,10,dt);p.vz=damp(p.vz,vz*sp,10,dt);const s=hypot(p.vx,p.vz);if(s>.02)walk(p,p.vx/s,p.vz/s,s,dt);if(p.kb){walk(p,p.kb[0],p.kb[1],1,dt);p.kb=p.kb.map(v=>v*exp(-7*dt));if(hypot(...p.kb)<.1)p.kb=null}
  gait(p,p.air?0:s,mx,dt);push(p,.32);const g=W.h(p.x,p.z);if(inp.jump&&!p.air&&!p.dead&&state==='play'){p.air=1;p.vy=5.6;sfx('swing')}inp.jump=0;if(p.air){p.vy-=14*dt;p.y+=p.vy*dt;if(p.y<=g){p.y=g;p.air=0;sfx('step');for(let i=0;i<4;i++)spark([p.x,p.y+.05,p.z],[R(1,-1),R(.5),R(1,-1)],.7,.3,[.3,.24,.17],1,0,2)}}else p.y=damp(p.y,g,22,dt);a.air=damp(a.air,p.air?1:0,12,dt);if(p.dead)a.die=min(1,a.die+dt*1.3);
  pose(p,dt);if(!p.dead&&s>4.2&&Math.random()<dt*7&&!p.air)spark([p.x,p.y+.06,p.z],[-p.vx*.1,R(.5,.2),-p.vz*.1],.7,.15,[.15,.11,.075],1,0,1.5)}
function bowOf(c,own){const a=c.a,g=c.W[5];if(!g)return;let q,at;if(a.aim>.02&&a.gh){at=lerp3(add(g,qr(qm(c.root,c.Q[4]),[.035,-.045,0])),wpt(c,a.gh),a.aim);const qa=qm(c.root,qX(-a.pitch)),qb=qm(c.root,qm(qX(1.15),qZ(.25)));q=qslerp(qb,qa,ss(.2,.9,a.aim))}else{at=add(g,qr(qm(c.root,c.Q[4]),[.035,-.045,0]));q=qm(c.root,qm(qX(1.15),qZ(.25)))}
  G.rigid.push([BOWM,qmat(q,at,c.s||1)]);const s1=add(at,qr(q,BOWM.tip)),s2=add(at,qr(q,[0,-BOWM.tip[1],BOWM.tip[2]]));const dr=a.aim>.6&&a.pull>.02;const nk=dr?wpt(c,a.nk):lerp3(s1,s2,.5);for(const[u,v]of[[s1,nk],[nk,s2]]){const d=sub(v,u),l=len(d),qq=qarc([0,0,1],norm(d)),M=qmat(qq,u,1);for(const k of[0,1,2]){M[k]*=.0035;M[4+k]*=.0035;M[8+k]*=l}G.rigid.push([STR,M])}
  if(a.aim>.55&&(own?a.pull>.01:1)){const f=norm(sub(at,nk)),M=qmat(qarc([0,0,1],f),nk,1);G.rigid.push([ARRM,M]);if(own&&(pl.agni||a.pull>=1)){const t=add(nk,f,.84),c0=pl.agni?[3,.9,.15]:[1.4,1.05,.4];G.bill.push([t,(pl.agni?.42:.16)*(1+.15*sin(G.t*30)),c0,0,1,0]);if(pl.agni){G.lights.push([t,8,[6,2.2,.4]]);if(Math.random()<.5)spark(t,[R(.4,-.4),R(1),R(.4,-.4)],.45,.10,[3,.9,.15],0,1,1)}}}}
let STR;function strMesh(){const o={v:[],i:[]};tube(o,[[0,0,0],[0,0,1]],()=>1,hex('#d8cba8'),[0,0,.6],4);STR=mesh(o.v,o.i)}

// ---------- arrows ----------
function boomAt(p,mine){if(run.boom)return;run.boom=1;sfx('boom');G.shake=max(G.shake,1.6);ring(p,5.5);for(let i=0;i<46;i++)spark(p,mul(norm([R(1,-1),R(1.2,-.1),R(1,-1)]),R(11,2)),R(.9,.35),R(.34,.10),[3.4,1.1,.2],0,-3,2.6);for(let i=0;i<16;i++)spark(add(p,[R(1,-1),R(1),R(1,-1)]),[R(2,-2),R(2.5,.6),R(2,-2)],R(2,1),R(1.6,.8),[.13,.10,.09],1,0,1.2);run.flash=[p,.45];for(const f of foes)if(!f.dead){const c=chest(f),d=len(sub(c,p));if(d<5.4+(f.s-1)){const v=norm(sub(c,p));if(f.kind==='rav')hitRav(f,p,3,1);else hurtFoe(f,f.kind==='boss'?5:4,c,v,1)}}run.boom=0}
function stepArrows(dt){for(let i=arrows.length;i--;){const a=arrows[i];a.l-=dt;const o=a.p;a.v[1]-=2.2*dt;const n=add(o,a.v,dt),d=sub(n,o),L=len(d),u=mul(d,1/L);let ht=null,hp=L;
  for(const f of foes){if(f.dead||!f.W.length)continue;const S=f.kind==='rav'?[[navel(f),.42*f.s],[f.W[1],.36*f.s],...f.heads.flatMap((h,i)=>h>.5?[[headPos(f,i),.17*f.s]]:[]),[add(f.W[2],[0,.16*f.s,0]),.18*f.s]]:[[f.W[0],.30*f.s],[chest(f),.36*f.s],[add(f.W[2],[0,.14*f.s,0]),.20*f.s],[f.W[10],.2*f.s],[f.W[13],.2*f.s]];S.forEach(([c,r],k)=>{const w=sub(c,o),t=cl(dot(w,u),0,L),e=len(sub(add(o,u,t),c));if(e<r+.05&&t<=hp){hp=t;ht={f,k,p:add(o,u,t)}}})}
  let dead=false;if(ht){if(a.agni)boomAt(ht.p);else hurtFoe(ht.f,a.d*(ht.k===2&&ht.f.kind!=='rav'?2:1)*(a.mine?1:.5),ht.p,u);if(!a.mine)pl.astra=max(0,pl.astra);dead=true}
  else{const g=W.h(n[0],n[2]);let tr=false;for(const[x,z,r]of W.cols)if(r<1.2&&hypot(n[0]-x,n[2]-z)<r&&n[1]<g+4)tr=true;if(n[1]<g||tr){if(a.agni)boomAt(n);else{sfx('stick');stuck.push([n,qarc([0,0,1],u),10]);burst(n,5,[.5,.35,.2],1.5,.05,.4);if(stuck.length>14)stuck.shift()}dead=true}}
  a.p=n;a.tr.p.push(n);if(a.tr.p.length>14)a.tr.p.shift();if(a.agni){G.lights.push([n,10,[7,2.4,.4]]);G.bill.push([n,.55,[3,1,.2],0,1,0]);spark(n,[R(.6,-.6),R(.6,-.6),R(.6,-.6)],.5,.2,[3,.9,.15],0,0,1)}if(dead||a.l<0)arrows.splice(i,1);else{G.trails.push(a.tr);G.rigid.push([ARRM,qmat(qarc([0,0,1],u),add(n,u,-.6),1)])}}
  for(const s of stuck){s[2]-=dt;G.rigid.push([ARRM,qmat(s[1],add(s[0],qr(s[1],[0,0,1]),-.68),1)])}stuck=stuck.filter(s=>s[2]>0);
  for(let i=balls.length;i--;){const b=balls[i];b.l-=dt;const w=norm(sub([pl.x,pl.y+1,pl.z],b.p));if(len(sub([pl.x,pl.y+1,pl.z],b.p))>4)b.v=mul(norm(add(norm(b.v),w,.55*dt)),14.5);b.p=add(b.p,b.v,dt);G.bill.push([b.p,.75,[3.2,.8,.12],0,1,0],[b.p,.34,[4,2.4,.9],0,1,0]);G.lights.push([b.p,9,[7,2,.35]]);for(let k=0;k<2;k++)spark(add(b.p,[R(.15,-.15),R(.15,-.15),R(.15,-.15)]),mul(b.v,.08),R(.6,.3),R(.36,.18),[2.6,.6,.08],0,1,1);const d=len(sub([pl.x,pl.y+1,pl.z],b.p));if(d<.85){hurtMe(13);d;burst(b.p,24,[3,1,.2],6,.14,.7);sfx('boom');balls.splice(i,1)}else if(b.p[1]<W.h(b.p[0],b.p[2])+.1||b.l<0){if(len(sub(b.p,[pl.x,pl.y,pl.z]))<1.9)hurtMe(8);ring(b.p,1.8);burst(b.p,18,[3,1,.2],5,.13,.7);sfx('boom');G.shake=max(G.shake,.6);balls.splice(i,1)}}}

// ---------- allies and sages ----------
function stepAlly(c,dt){const a=c.a;if(c.kind==='sage'){a.look=.12*sin(a.t*.4+c.id);pose(c,dt);return}c.cd-=dt;let b=null,m=34;if(state==='play')for(const f of foes)if(!f.dead&&f.kind!=='rav'&&(!f.guard||f.wake)){const d=hypot(f.x-c.x,f.z-c.z);if(d<m){m=d;b=f}}
  if(b&&c.cd<1.3){c.yaw+=angd(c.yaw,atan2(b.x-c.x,b.z-c.z))*(1-exp(-6*dt));a.aim=damp(a.aim,1,8,dt);a.pull=min(1,a.pull+dt*1.1);a.pitch=damp(a.pitch,Math.asin((chest(b)[1]-c.y-1.5)/max(m,1.6)),8,dt);if(c.cd<=0&&a.nk){const s=wpt(c,add(a.nk,[0,0,.5])),v=mul(norm(sub(chest(b),s)),52);arrows.push({p:s,v,d:1,l:2,tr:{p:[s],w:.028,a:.4,c:[1.5,1.2,.7]}});sfx('shot');a.pull=0;c.cd=R(3.8,2.6)}}else{a.aim=damp(a.aim,0,5,dt);a.pull=0;if(c.cd<0)c.cd=1.2}c.y=W.h(c.x,c.z);pose(c,dt)}

// ---------- chapters ----------
function begin(i,play){lv=i;ch=CH[i];if(!W||W.k!==ch.k){makeWorld(ch.k,QL)}foes=[];allies=[];arrows=[];balls=[];stuck=[];timers=[];PT.length=0;slow=1;score=0;camD=9;inp.turn=null;obj('');inp.lx=inp.ly=0;G.hurt=0;G.sat=1;run={ads:0,fire:100,wave:0,got:0,t:0,flash:null};
  const st=[[0,9],[0,-60],[0,-16]][i];pl=actor(i===1?'jata':'rama',st[0],st[1],{thread:i===1?1:2,hp:100,vx:0,vz:0,inv:0,rest:9,astra:i===2?50:0,hold:0,cool:0,yaw:0});cy=i===0?0:0;cp=-.06;cloths=[new Cloth(1,[.165,.335,-.085],9,.80,.072,'#a3221a')];
  if(i===0){for(const[x,z]of[[-1.9,0],[1.9,-.3]])allies.push(actor('sage',x*1.35,z,{yaw:atan2(-x,-z),thread:1,s:.97,a:{sit:1,bless:x>0,pray:x<0}}));allies.push(actor('lak',-6.5,3.5,{thread:2,cd:3,yaw:-.8}))}
  if(i===1){W.lot.forEach((p,k)=>{p.got=0;const n=[0,1,1,2,1,2,2][k];for(let q=0;q<n;q++)foe('rak',p[0]+R(4,-4),p[2]+R(4,-4),{guard:[p[0],p[2]],quiet:0})});PT.length=0}
  if(i===2){allies.push(actor('lak',-4,-17,{thread:2,cd:3}))}
  G.chars=[];for(const c of[...foes,...allies,pl])pose(c,.016);for(let k=0;k<40;k++)cloths[0].step(pl,.02,.3);W.lod=0;
  $('bossbar').hidden=true;hud()}
let cloths=[];
const NEED=[[L('முதல் அலை'),3],[L('இரண்டாம் அலை'),5],[L('மூன்றாம் அலை'),6]];
function rules(dt){run.t+=dt;const live=foes.filter(f=>!f.dead).length;
  if(lv===0){obj(run.wave<4?L('தீயைக் காக்கவும் · அலை ')+min(3,max(1,run.wave))+'/3':L('சுபாகுவை வீழ்த்துங்கள்'));if(!live&&!run.wait&&run.t>1.5){if(run.wave>=4){win(2);run.wait=1;return}run.wait=1;later(run.wave?2.2:.5,()=>{run.wait=0;run.wave++;if(run.wave<4){const[n,k]=NEED[run.wave-1];say(n);spawnRing(k);sfx('roar')}else{say(L('சுபாகு வருகிறான்!'),3);sfx('conch');later(.8,()=>sfx('roar'));spawnRing(1,'boss',26);spawnRing(2,'rak',30);run.boss=foes.find(f=>f.kind==='boss');$('bn').textContent=L('சுபாகு')}})}
    if(run.boss){$('bossbar').hidden=run.boss.dead;$('bf').style.width=cl(run.boss.hp/run.boss.mhp)*100+'%'}}
  if(lv===1){obj(run.got<7?L('பொற்றாமரைகள் ')+run.got+'/7':L('பர்ணசாலையை அடையுங்கள்'));for(const p of W.lot)if(!p.got&&hypot(p[0]-pl.x,p[2]-pl.z)<1.7){p.got=1;run.got++;score+=150;sfx('gem');pl.hp=min(100,pl.hp+15);pl.astra=min(100,pl.astra+20);hud();burst(add(p,[0,1,0]),40,[2.8,1.8,.5],4,.09,1.2,-1);ring(add(p,[0,.9,0]),2.6);say(run.got<7?L('பொற்றாமரை ')+run.got+'/7':L('எல்லாத் தாமரைகளும் கிடைத்தன! பர்ணசாலைக்குச் செல்லுங்கள்'))}if(run.got>=7&&hypot(pl.x,pl.z-62)<4.5)win(1)}
  if(lv===2){if(run.wave===0&&run.t>1){run.wave=1;say(L('அரக்கர் படை!'));sfx('roar');spawnRing(3,'rak',20);obj(L('அரக்கர் படையை வீழ்த்துங்கள்'))}else if(run.wave===1&&!live){run.wave=2;later(1.4,()=>{sfx('conch');later(1,()=>sfx('roar'));say(L('இராவணன்!'),3);const f=foe('rav',0,24,{glowT:0,sum:0,cast:0,cd:2.4});f.yaw=PI;run.boss=f;$('bn').textContent=L('இராவணன்');obj(L('தலைகளை வீழ்த்துங்கள்'))})}
    if(run.boss){$('bossbar').hidden=run.boss.dead;$('bf').style.width=run.boss.glowT>0?run.boss.glowT/11*100+'%':(1+aliveHeads(run.boss))*10+'%';$('bossbar').className=run.boss.glowT>0?'gl':''}}}
function win(t){if(run.over)return;run.over=1;later(t,()=>{if(pl.dead)return;state='won';release();sfx('win');const n=pl.hp>65&&(lv||run.fire>60)?3:pl.hp>30?2:1;sv.star[lv]=max(sv.star[lv],n);save();$('rt').textContent=ch.t+L(' நிறைவு');$('rs').innerHTML=STAR(n);$('rm').textContent=ch.end;$('rp').textContent=L('புள்ளிகள் ')+(score+floor(pl.hp)*5);$('nx').hidden=false;$('rv').hidden=$('an').hidden=true;$('nx').textContent=lv<2?L('அடுத்த அத்தியாயம்'):L('பட்டாபிஷேகம்');later(1.2,()=>show('res'))})}
function lose(m){if(run.over)return;run.over=1;later(1.6,()=>{state='lost';release();$('rt').textContent=L('மீண்டும் முயலலாம்');$('rs').innerHTML='';$('rm').textContent=m+L(' தோல்வி முடிவல்ல; மூச்சை இழுத்து, நிதானமாக மீண்டும் தொடங்குங்கள்.');$('rp').textContent='';$('nx').hidden=true;$('an').hidden=true;$('rv').hidden=!adsOn()||run.ads>=AD.perRun;$('rv').disabled=false;show('res')})}
// a watched video brings Rama back where he fell; the wave and the boss stay as they were
async function watchAd(){if(state!=='lost'||run.ads>=AD.perRun)return;const me=run;state='ad';paused=true;ac&&ac.suspend();$('rv').disabled=true;const r=await showAd();if(run!==me||state!=='ad')return;paused=false;ac&&ac.resume();last=performance.now();$('rv').disabled=false;if(r==='done')return revive();state='lost';$('an').hidden=false;$('an').textContent=r==='skip'?L('வீடியோவை முழுதும் பார்த்தால்தான் உயிர் கிடைக்கும்.'):L('இப்போது வீடியோ கிடைக்கவில்லை. சிறிது நேரம் கழித்து முயலுங்கள்.')}
function revive(){run.ads++;run.over=0;run.fire=max(run.fire,60);balls=[];pl.dead=0;pl.a.die=0;pl.a.hit=0;pl.a.pull=0;pl.hp=100;pl.kb=null;pl.inv=3;pl.vx=pl.vz=0;G.hurt=0;slow=1;
  const away=(f,x,z,r)=>{for(let k=0;k<30;k++){const dx=f.x-x,dz=f.z-z,d=hypot(dx,dz)||1;if(d>=r)break;walk(f,d<.01?1:dx/d,dz/d,.5,1);push(f,f.T.r)}};
  for(const f of foes)if(!f.dead){away(f,pl.x,pl.z,9);if(W.altar)away(f,0,0,10);f.a.atk=-1;f.cast=0;f.kb=null;f.cd=2;f.y=W.h(f.x,f.z)}
  state='play';mood=lv===2?2:1;fa=[];show('');hud();sfx('conch');ring([pl.x,pl.y+1,pl.z],4);burst([pl.x,pl.y+1,pl.z],40,[2.8,1.8,.5],4,.09,1.2,-1);say(L('ராமர் மீண்டும் எழுந்தார்!'),2.4)}
const STAR=n=>[1,2,3].map(i=>`<svg class="st ${i<=n?'on':''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.1.8-5.3 4.9 1.5 7.1L12 17.8 5.7 21.400l1.5-7.1L1.9 9.400l7.1-.8z"/></svg>`).join('');

// ---------- frame ----------
// how far back the camera can sit without entering the ground, a trunk, a hut or a rock
let camD=9;
function room(p,f,d){let ok=1.15;for(let t=1.15;t<=d+.001;t+=.12){const x=p[0]-f[0]*t,y=p[1]-f[1]*t,z=p[2]-f[2]*t,g=W.h(x,z);if(y<g+.32)break;let big=0,small=0;for(const[X,Z,r]of W.cols){if(X===0&&Z===0)continue;const e=hypot(x-X,z-Z);if(e<r+.3&&y<g+(r>=2?5:r>=.8?r*1.3:9)){if(r>=.8)big=1;else small=1}}if(big)break;if(!small)ok=t}return ok>=d-.13?d:ok}
function camera(dt){const wide=innerWidth/innerHeight;zoom=damp(zoom,pl.a.aim,9,dt);let fv=mix(.98,.72,zoom);if(wide<1)fv=mix(1.22,.95,zoom);
  if(state==='play'||state==='pause'){const f=vdir(),r=[-cos(cy),0,sin(cy)];const d=mix(wide<1?4.0:3.5,2.0,zoom),sd_=mix(wide<1?.40:.78,wide<1?.38:.52,zoom);const pv=add([pl.x,pl.y+mix(1.62,1.60,zoom),pl.z],r,sd_);const lim=room(pv,f,d);camD=lim<camD?damp(camD,lim,22,dt):damp(camD,lim,5,dt);if(camD>lim+.25)camD=lim+.25;let c=add(pv,f,-min(d,camD));const g=W.h(c[0],c[2])+.45;if(c[1]<g)c[1]=g;G.cam=c;G.f=f;G.fov=fv}
  else{const t=G.t;if(state==='menu'||state==='map'){const a=PI*.5*0+.42*sin(t*.10),q=[pl.x,pl.y,pl.z],p=wide<1,d=p?3.6:2.75;const y=1.32+.12*sin(t*.13);G.cam=add(q,[sin(a+pl.yaw)*d,y,cos(a+pl.yaw)*d]);const tg=add(q,[p?0:cos(pl.yaw)*-.72,p?.98:1.30,p?0:-sin(pl.yaw)*-.72]);G.f=norm(sub(tg,G.cam));G.fov=p?.95:.72;const g=W.h(G.cam[0],G.cam[2])+.3;if(G.cam[1]<g)G.cam[1]=g}
    else if(state==='intro'){const u=run.t,a=u*.07+(lv===2?.3:lv===1?.2:2.2),d=lv===2?13:lv===1?9:15,y=lv===2?2.2:3.2;const c=lv===0?[0,W.h(0,0)+1,0]:[pl.x,pl.y+1.2,pl.z];G.cam=add(c,[sin(a+PI*.9)*d,y,cos(a+PI*.9)*d]);const g=W.h(G.cam[0],G.cam[2])+1.1;G.cam[1]=max(G.cam[1],g);G.f=norm(sub(add(c,[0,lv===2?3:.8,0]),G.cam));G.fov=.95;run.t+=dt}
    else{const a=G.t*.22,d=3.6;G.cam=add([pl.x,pl.y,pl.z],[sin(a)*d,1.5,cos(a)*d]);G.cam[1]=max(G.cam[1],W.h(G.cam[0],G.cam[2])+.35);G.f=norm(sub([pl.x,pl.y+1.15,pl.z],G.cam));G.fov=.85}}
  G.fc=[pl.x,pl.y,pl.z];G.hero=state==='intro'?null:[pl.x,pl.y+.95,pl.z]}
let RM=null;
function step(rdt){const dt=rdt*slow;G.t+=dt;G.rigid=[];G.trails=[];G.lights=[];G.bill=[];G.shake=max(0,G.shake-rdt*3.2);
  for(const t of timers)t[0]-=rdt;const due=timers.filter(t=>t[0]<=0);timers=timers.filter(t=>t[0]>0);due.forEach(t=>t[1]());
  if(capT>0&&(capT-=rdt)<=0)$('cap').className='';
  if(inp.lx||inp.ly){const s=mix(1,.55,pl.a.aim);cy-=inp.lx*s;cp=cl(cp-inp.ly*s,-.85,.7);inp.lt=performance.now();inp.lx=inp.ly=0}
  if(state==='menu'||state==='map'){pl.a.aim=damp(pl.a.aim,0,4,dt);pl.yaw=-.25;pl.y=W.h(pl.x,pl.z);pose(pl,dt)}else{sight();stepPl(dt)}
  for(const f of foes)stepFoe(f,dt);foes=foes.filter(f=>f.dis<1.05||f===run.boss);for(const f of foes)if(f.dis>=1.05)f.hide=1;for(const c of allies)stepAlly(c,dt);
  if(state==='play'&&!run.over)rules(dt);stepArrows(dt);
  if(run.flash){const[p,t]=run.flash;G.lights.push([p,16,mul([14,5,1],t/.45)]);G.bill.push([p,5*t/.45,[2.4,.9,.2],0,1,0]);run.flash=t-dt>0?[p,t-dt]:null}
  for(const c of cloths)c.step(pl,dt,W.T.wind*.5);bowOf(pl,1);for(const c of allies)if(c.kind==='lak')bowOf(c);
  if(W.lot&&(state==='play'||state==='intro'))for(const p of W.lot)if(!p.got){const y=1.05+.12*sin(G.t*2+p[0]),q=[p[0],p[1]+y,p[2]];if(hypot(p[0]-pl.x,p[2]-pl.z)<70){G.rigid.push([LOTM,qmat(qY(G.t*.8+p[0]),q,1)]);G.bill.push([q,.95,[1.1,.62,.16],0,1,0],[p,.42,[.55,.36,.12],4,.85,0]);if(Math.random()<.10)spark(add(q,[R(.5,-.5),R(.4,-.4),R(.5,-.5)]),[0,.5,0],1.4,.045,[2.4,1.5,.4],0,0,1);G.lights.push([q,7,[2.6,1.6,.4]])}}
  // air: dust motes, falling leaves, embers, smoke
  const c=G.cam;if(PT.length<420){if(W.k!=='lanka'){if(Math.random()<dt*14)spark([c[0]+R(12,-12),c[1]+R(3,-1.5),c[2]+R(12,-12)],[R(.2,-.2),R(.1,-.06),R(.2,-.2)],R(5,3),R(.028,.012),mul(W.T.sunC,.22),0,0,.1)}else{if(Math.random()<dt*22)spark([c[0]+R(14,-14),c[1]+R(3,-2),c[2]+R(14,-14)],[R(1.4,.3),R(.8,.1),R(.5,-.5)],R(4,2),R(.035,.014),[2.6,.8,.15],0,0,.1)}
    for(const f of W.fires){if(hypot(f.p[0]-c[0],f.p[2]-c[2])>45)continue;if(Math.random()<dt*9)spark(add(f.p,[R(.4,-.4)*f.s,.5,R(.4,-.4)*f.s]),[R(.4,-.4),R(2.2,1),R(.4,-.4)],R(1.6,.7),R(.04,.018),[3,1,.2],0,.3,.4);if(Math.random()<dt*2.6)spark(add(f.p,[0,1.5*f.s,0]),[.35,R(1.2,.8),.1],R(4.5,3),R(.8,.5)*f.s,W.k==='lanka'?[.10,.08,.08]:[.34,.32,.30],1,0,.05)}
    for(const s of W.smokes)if(Math.random()<dt*1.1)spark(add(s,[0,.4,0]),[.5,R(1.4,.9),.1],R(6,4),R(1.6,1),[.07,.055,.055],1,0,.03)}
  stepParts(dt);camera(rdt);path();G.chars=[pl,...foes,...allies];G.cloth=cloths;music();ui()}
// markers for things off the screen
function ui(){const m=$('mk');let p=null;if(state==='play'&&!run.over){if(lv===1){if(run.got<7){let d=1e9;for(const q of W.lot)if(!q.got){const e=hypot(q[0]-pl.x,q[2]-pl.z);if(e<d){d=e;p=add(q,[0,1.1,0])}}}else p=[0,W.h(0,63)+2.5,63]}else{let d=1e9;for(const f of foes)if(!f.dead&&f.W.length){const e=hypot(f.x-pl.x,f.z-pl.z)-(f===run.boss?60:0);if(e<d){d=e;p=add(f.W[2],[0,.55*f.s,0])}}}}
  if(!p){m.hidden=true}else{const v=mm(G.vp||ID,[1,0,0,0,0,1,0,0,0,0,1,0,...p,1]).slice(12);const w=innerWidth,h=innerHeight;let x=v[0]/v[3],y=v[1]/v[3];if(v[3]<0){x=-x;y=-y}const on=v[3]>0&&abs(x)<.92&&abs(y)<.86;let a=0;if(!on){a=atan2(y,x);const k=1/max(abs(x)/.84,abs(y)/.62);x*=k;y*=k;}m.hidden=false;m.className=on?'on':'';m.style.transform=`translate(${(x*.5+.5)*w}px,${(.5-y*.5)*h}px)`;$('mka').style.transform=`rotate(${on?PI/2:-a}rad)`;$('mkd').textContent=floor(hypot(p[0]-pl.x,p[2]-pl.z))+L(' மீ')}
  const r=$('ret');r.style.opacity=state==='play'&&!pl.dead?mix(.75,1,pl.a.aim):0;r.classList.toggle('aim',pl.a.aim>.4);const T0=state==='play'&&!run.over&&target();const lk=$('lk');let lq=null;if(T0){const v=mm(G.vp||ID,[1,0,0,0,0,1,0,0,0,0,1,0,...T0.p,1]).slice(12);if(v[3]>0)lq=[(v[0]/v[3]*.5+.5)*innerWidth,(.5-v[1]/v[3]*.5)*innerHeight,cl(420/len(sub(T0.p,G.cam)),30,84)]}lk.hidden=!lq;if(lq){lk.style.transform=`translate(${lq[0]}px,${lq[1]}px)`;lk.style.setProperty('--z',lq[2]+'px');lk.className=pl.a.aim>.4?'on':''}tip();r.classList.toggle('lock',!!T0);$('rp0').style.strokeDashoffset=100-100*pl.a.pull;r.classList.toggle('full',pl.a.pull>=1)}
const FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;let tipT='';
function tip(){let t='';if(state==='play'&&!run.over&&tut<3){if(pl.a.aim>.4)t=pl.a.pull<.38?L('பிடித்தபடி இருங்கள், வில் வளைகிறது'):target()?L('குறி சிக்கியது! இப்போது விடுங்கள்'):FINE?L('மவுஸை நகர்த்திக் குறிவையுங்கள்'):L('விரலை இழுத்துக் குறிவையுங்கள்');else t=FINE?L('மவுஸைப் பிடித்தால் வில் வளையும், விட்டால் அம்பு பாயும்'):L('வில் பொத்தானை அழுத்திப் பிடியுங்கள்')}if(t!==tipT){tipT=t;$('tip').textContent=t;$('tip').hidden=!t;$('bw').classList.toggle('call',!!t&&pl.a.aim<.4)}}
function hud(){$('hf').style.width=cl(pl.hp/100)*100+'%';$('hp').setAttribute('aria-valuenow',floor(max(0,pl.hp)));$('ff').hidden=lv!==0;$('fy').style.width=cl(run.fire/100)*100+'%';const f=pl.astra>=100;$('as').classList.toggle('rdy',f&&!pl.agni);$('as').classList.toggle('arm',!!pl.agni);$('asr').style.strokeDashoffset=100-pl.astra}
let last=0,fa=[],QL=1,tgtS=1;
function frame(t){requestAnimationFrame(frame);let dt=(t-last)/1e3||0;last=t;if(state==='load'||state==='pause'||state==='ad'||document.hidden)return;
  if(dt<.2){fa.push(dt);if(fa.length>=40){const m=fa.reduce((a,b)=>a+b)/fa.length;fa=[];if(m>.0255&&G.scale>tgtS*.48){G.scale*=m>.04?.78:.88;G.grass=max(.35,G.grass*.85)}else if(m<.0172&&G.scale<tgtS*.98)G.scale=min(tgtS,G.scale*1.05)}}
  step(min(dt,.04));render()}
function fit(){const w=innerWidth,h=innerHeight,d=min(devicePixelRatio||1,2);tgtS=min(d,sqrt((matchMedia('(pointer:coarse)').matches?1.0e6:1.7e6)/(w*h)));G.scale=min(G.scale||tgtS,tgtS);$('turn').hidden=!(w<h&&matchMedia('(pointer:coarse)').matches&&!fit.off&&state==='menu')}

// ---------- input ----------
const stick={id:null,x:0,y:0},lookp={id:null,x:0,y:0},bowp={id:null,x:0,y:0};
function release(){inp.turn=null;$('bw').classList.remove('dn');inp.x=inp.y=inp.draw=inp.rel=0;stick.id=lookp.id=bowp.id=null;$('stk').className='';for(const k in keys)keys[k]=0;document.exitPointerLock&&document.pointerLockElement&&document.exitPointerLock()}
const sens=()=>2.9/min(innerWidth,innerHeight*1.6);
cv.addEventListener('pointerdown',e=>{if(state!=='play')return;e.preventDefault();if(e.pointerType==='mouse'){if(document.pointerLockElement!==cv){try{const q=cv.requestPointerLock?.();q&&q.catch&&q.catch(()=>{})}catch{}}inp.draw=1;faceFoe();lookp.id=e.pointerId;lookp.x=e.clientX;lookp.y=e.clientY;return}
  if(e.clientX<innerWidth*.45&&stick.id===null){stick.id=e.pointerId;stick.x=e.clientX;stick.y=e.clientY;const s=$('stk');s.className='on';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';$('nub').style.transform=''}else if(lookp.id===null){lookp.id=e.pointerId;lookp.x=e.clientX;lookp.y=e.clientY}});
const look1=(o,e)=>{const s=sens()*(o===bowp?1.5:1);inp.lx+=(e.clientX-o.x)*s;inp.ly+=(e.clientY-o.y)*s;o.x=e.clientX;o.y=e.clientY};
addEventListener('pointermove',e=>{if(state!=='play')return;if(e.pointerType==='mouse'&&document.pointerLockElement===cv){inp.lx+=e.movementX*.0024;inp.ly+=e.movementY*.0024;return}
  if(e.pointerId===stick.id){const r=52;let x=e.clientX-stick.x,y=e.clientY-stick.y;const l=hypot(x,y);if(l>r){x*=r/l;y*=r/l}inp.x=x/r;inp.y=-y/r;$('nub').style.transform=`translate(${x}px,${y}px)`}else if(e.pointerId===lookp.id)look1(lookp,e);else if(e.pointerId===bowp.id)look1(bowp,e)});
const upp=e=>{if(e.pointerType==='mouse'&&state==='play'&&inp.draw&&bowp.id===null){inp.draw=0;inp.rel=1;lookp.id=null;return}if(e.pointerId===stick.id){stick.id=null;inp.x=inp.y=0;$('stk').className=''}else if(e.pointerId===lookp.id)lookp.id=null;else if(e.pointerId===bowp.id){bowp.id=null;if(inp.draw){inp.draw=0;inp.rel=1}$('bw').classList.remove('dn')}};
addEventListener('pointerup',upp);addEventListener('pointercancel',upp);
$('bw').addEventListener('pointerdown',e=>{if(state!=='play')return;e.preventDefault();e.stopPropagation();bowp.id=e.pointerId;bowp.x=e.clientX;bowp.y=e.clientY;inp.draw=1;inp.rel=0;faceFoe();$('bw').classList.add('dn')});
$('ju').addEventListener('pointerdown',e=>{e.preventDefault();inp.jump=1});
const arm=()=>{if(state==='play'&&pl.astra>=100&&!pl.agni){pl.agni=1;sfx('fire');say(L('அக்னி அஸ்திரம் தயார்'),1.4);hud()}};
$('as').addEventListener('pointerdown',e=>{e.preventDefault();arm()});
for(const t of['contextmenu','gesturestart','dblclick'])document.addEventListener(t,e=>e.preventDefault());document.addEventListener('touchmove',e=>{if(state==='play')e.preventDefault()},{passive:false});
const keys={};const KM={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r'};
const kd=()=>{inp.x=(keys.r?1:0)-(keys.l?1:0);inp.y=(keys.u?1:0)-(keys.d?1:0);const l=hypot(inp.x,inp.y);if(l>1){inp.x/=l;inp.y/=l}};
addEventListener('keydown',e=>{if(e.code==='Escape'||e.code==='KeyP'){if(state==='play')pause();else if(state==='pause')resume();return}if(state!=='play')return;if(KM[e.code]){keys[KM[e.code]]=1;kd();e.preventDefault()}else if(e.code==='Space'){inp.jump=1;e.preventDefault()}else if(e.code==='KeyF'&&!e.repeat){inp.draw=1;faceFoe()}else if(e.code==='KeyE')arm()});
addEventListener('keyup',e=>{if(KM[e.code]){keys[KM[e.code]]=0;kd()}else if(e.code==='KeyF'&&inp.draw){inp.draw=0;inp.rel=1}});

// ---------- screens ----------
const show=id=>{for(const s of document.querySelectorAll('.scr'))s.hidden=s.id!==id;$('hud').hidden=state!=='play';document.body.dataset.s=state;const b=id&&show.kb&&$(id).querySelector('[data-f]');b&&b.focus({preventScroll:true})};
addEventListener('keydown',()=>show.kb=1,true);addEventListener('pointerdown',()=>show.kb=0,true);
async function full(){try{const d=document.documentElement;if(!document.fullscreenElement&&d.requestFullscreen)await d.requestFullscreen({navigationUI:'hide'})}catch{}try{await screen.orientation?.lock?.('landscape')}catch{}}
function menu(){state='menu';paused=false;slow=1;hush();mood=0;begin(0);state='menu';pl.x=1.5;pl.z=7.2;pl.yaw=-.25;$('go').textContent=sv.star[0]?L('தொடருங்கள்'):L('விளையாடு');show('menu');fit()}
function map(){state='map';$('list').innerHTML=CH.map((h,i)=>{const o=i===0||sv.star[i-1]>0;return`<li><button data-i="${i}" ${o?'':'disabled'}><b>${h.t}</b><small>${o?h.kan:L('முந்தைய அத்தியாயத்தை முடியுங்கள்')}</small><span class="ss" aria-label="${sv.star[i]+L(' நட்சத்திரம்')}">${STAR(sv.star[i])}</span></button></li>`}).join('');show('map')}
function intro(i){$('wait').hidden=false;setTimeout(()=>{begin(i);state='intro';mood=0;$('ik').textContent=ch.kan;$('it').textContent=ch.t;$('is').textContent=ch.s;$('ih').textContent=ch.how;show('intro');$('wait').hidden=true;tell(ch.v)},30)}
function start(i){hush();begin(i);state='play';mood=i===2?2:1;show('');sfx('conch');say(ch.t,2);fa=[]}
function pause(){if(state!=='play')return;state='pause';paused=true;release();ac&&ac.suspend();show('pau')}
function resume(){state='play';paused=false;ac&&ac.resume();last=performance.now();show('')}
function ending(){state='end';mood=0;show('fin');tell('end')}
function mute(m){muted=m;if(ac)mas.gain.setTargetAtTime(m?0:1,ac.currentTime,.03);for(const b of document.querySelectorAll('.snd')){b.setAttribute('aria-pressed',m);b.setAttribute('aria-label',m?L('ஒலியை இயக்கு'):L('ஒலியை நிறுத்து'))}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;unlock();if(!['pause'].includes(a))sfx('tap');if(b.dataset.i)intro(+b.dataset.i);
  else if(a==='go'){full();const i=sv.star.findIndex(x=>!x);intro(i<0?2:i)}else if(a==='map'){if(state!=='menu'&&state!=='map'){paused=false;ac&&ac.resume();menu()}map()}else if(a==='menu')menu();else if(a==='start'){full();start(lv)}else if(a==='again'){paused=false;ac&&ac.resume();start(lv)}else if(a==='next')lv<2?intro(lv+1):ending();else if(a==='ad')watchAd();else if(a==='pause')pause();else if(a==='res')resume();else if(a==='snd')mute(!muted);else if(a==='lang')setLang();else if(a==='full'){document.fullscreenElement?document.exitFullscreen():full()}else if(a==='turn'){fit.off=1;$('turn').hidden=true}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(state==='play')pause();else ac&&ac.suspend()}else if(ac&&!paused)ac.resume()});
addEventListener('resize',fit);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();state='load';fail(L('கிராஃபிக்ஸ் நினைவகம் நிரம்பியது. பக்கத்தை மீண்டும் திறக்கவும்.'))});
const fail=m=>{$('lm').textContent=m;$('load').hidden=false;$('lb').hidden=true};
let LOTM;function lotMesh(){const o={v:[],i:[]},P=new Props();for(let r=0;r<3;r++)for(let k=0;k<8;k++){const a=(k+r*.5)/8*TAU,t=[.95,.62,.28][r],L=[.30,.27,.22][r],b=P.v.length/ST,q=qm(qY(a),qX(t));for(let u=0;u<=6;u++)for(let w=-2;w<=2;w++){const f=u/6,wd=.085*sin(PI*Math.pow(f,.75))+.002,p=qr(q,[w/2*wd,f*L,-.07*sin(f*PI*.9)+.05*w*w/4*sin(f*PI)]),n=qr(q,norm([-w*.25,.1,1]));P.vtx(p,n,mul(hex(r?'#ffc84a':'#f0962c'),mix(.7,1.15,f)),[0,.35,.35],0,1,0);if(u&&w>-2){const c=b+u*5+w+2;P.i.push(c-1,c-6,c,c,c-6,c-5)}}}P.lathe([0,-.01,0],[[0,0],[.05,.02],[.06,.09],[0,.10]],'#ffdf80',{m:'gold',d:0});LOTM=P.done()}
async function boot(){if(!gl)return fail(L('இந்த ப்ரௌசரில் 3D (WebGL2) இயங்கவில்லை. Chrome அல்லது Safari-யின் புதிய பதிப்பில் திறக்கவும்.'));
  const nap=()=>new Promise(r=>setTimeout(r,16)),bar=(f,t)=>{$('lf').style.width=f*100+'%';$('lm').textContent=t;return nap()};
  try{await bar(.06,L('ஒளியும் நிழலும்'));const m=matchMedia('(pointer:coarse)').matches;QL=m?1:2;initGL();initParts();bowMeshes();strMesh();lotMesh();for(let i=0;i<BUILD.length;i++){await bar(.18+i*.17,BUILD[i][0]);SQ=m?(i?1.36:1.16):1;BUILD[i][1]()}await bar(.86,L('வனம்'));fit();G.scale=tgtS;menu();await bar(1,L('தயார்'));$('load').hidden=true;last=performance.now();if(!self.TEST)requestAnimationFrame(frame)}catch(e){console.error(e);fail(L('கேமைத் தொடங்க முடியவில்லை. பக்கத்தை மீண்டும் திறந்து பாருங்கள்.'))}}
$('fs').hidden=!document.documentElement.requestFullscreen;
boot();
