// ---------- game ----------
const $=i=>document.getElementById(i),tr=t;
let state='load',paused=false,lv=0,run=null,cy=0,cp=-.12,pl=null,foes=[],folk=[],cows=[],pots=[],bolts=[],slow=1,timers=[],capT=0,ch=null,score=0,cloths=[];
const CH=[
 {k:'gokul',kan:tr('Gokula','கோகுலம்'),t:tr('The Butter Thief','வெண்ணெய்க் கண்ணன்'),s:tr('In the village of Gokula, little Krishna loves butter, and he loves sharing it even more. His friends are waiting under the tree.','கோகுலத்தில் குட்டிக் கண்ணனுக்கு வெண்ணெய் என்றால் உயிர். அதை நண்பர்களோடு பகிர்ந்து உண்பது இன்னும் பிடிக்கும். மரத்தடியில் நண்பர்கள் காத்திருக்கிறார்கள்.'),how:tr('Bring eight pots of butter to the tree. Carry as many as you dare, because if you are caught they all go back. Stay out of sight of the women of the village. The flute makes them forget everything for a while.','எட்டுப் பானை வெண்ணெயை மரத்தடிக்குக் கொண்டு வாருங்கள். எத்தனை வேண்டுமானாலும் தூக்கலாம், ஆனால் மாட்டிக்கொண்டால் எல்லாம் திரும்பிப் போய்விடும். ஆய்ச்சியர் கண்ணில் படாதீர்கள். குழல் ஊதினால் அவர்கள் சிறிது நேரம் மெய்மறப்பார்கள்.'),end:tr('What is shared tastes sweetest.','பகிர்ந்து உண்பதே மிகவும் இனிக்கும்.')},
 {k:'pool',kan:tr('The Yamuna','யமுனை'),t:tr('Dance on Kaliya','காளிங்க நர்த்தனம்'),s:tr('The serpent Kaliya has poisoned the river, and the cows cannot drink. Krishna leaps in and begins to dance on his hoods.','காளிங்கன் என்ற நாகம் யமுனை நீரை நஞ்சாக்கிவிட்டது. பசுக்களால் நீர் அருந்த முடியவில்லை. கண்ணன் நீரில் குதித்து அதன் தலைகள் மேல் நடனமாடத் தொடங்குகிறான்.'),how:tr('A ring closes on one hood at a time. Tap that hood just as the ring meets the circle, and Krishna will land on it.','ஒவ்வொரு முறையும் ஒரு தலை மேல் வளையம் சுருங்கும். வளையம் உள்வட்டத்தைத் தொடும் நேரத்தில் அந்தத் தலையைத் தொடுங்கள். கண்ணன் அங்கே தாவி ஆடுவான்.'),end:tr('Kaliya bowed and Krishna let him go in peace. Anger can be calmed without hatred.','காளிங்கன் பணிந்தான், கண்ணன் அவனை மன்னித்து அனுப்பினான். வெறுப்பு இல்லாமலும் கோபத்தை அடக்கலாம்.')},
 {k:'hill',kan:tr('Govardhana','கோவர்த்தனம்'),t:tr('Lifting the Hill','கோவர்த்தன மலை'),s:tr('Indra, lord of the rain, is angry with the village and sends a terrible storm. Krishna will give everyone shelter under Govardhana hill.','மழைக்கு அதிபதியான இந்திரன் கோபம் கொண்டு பெரும் புயலை அனுப்புகிறான். கோவர்த்தன மலையின் கீழ் எல்லோருக்கும் கண்ணன் அடைக்கலம் தரப்போகிறான்.'),how:tr('Find six cows and friends lost in the storm and lead them to the hill. Run from the glowing circles before lightning strikes. Then hold the hill level for seven nights.','புயலில் சிக்கிய ஆறு பேரைக் கண்டு மலைக்கு அழைத்து வாருங்கள். மின்னல் விழும் வட்டங்களை விட்டு விலகுங்கள். பிறகு ஏழு இரவுகள் மலையைச் சாயாமல் தாங்குங்கள்.'),end:tr('The storm gave up before he did. The strong are strong so that others may shelter.','புயலே களைத்து ஓய்ந்தது. பிறருக்கு நிழல் தருவதற்கே வலிமை.')},
 {k:'arena',kan:tr('Mathura','மதுரா'),t:tr('The End of Kamsa','கம்ச வதம்'),s:tr('King Kamsa has kept Krishna\u2019s parents in prison for years. He invites Krishna and Balarama to his wrestling ring, planning to kill them there.','கண்ணனின் பெற்றோரைக் கம்சன் பல ஆண்டுகளாகச் சிறையில் வைத்திருக்கிறான். கொல்லும் எண்ணத்தோடு கண்ணனையும் பலராமனையும் மல்யுத்தக் களத்துக்கு அழைக்கிறான்.'),how:tr('Tap to strike. Dodge when an enemy raises his arm. When Kamsa charges and misses, he is open to your blows.','தட்டினால் அடி விழும். எதிரி கையை ஓங்கும்போது விலகுங்கள். கம்சன் பாய்ந்து வந்து தவறும்போது அவனைத் தாக்குங்கள்.'),end:tr('Kamsa has fallen and the prison doors are open. No tyranny lasts for ever.','கம்சன் வீழ்ந்தான், சிறைக்கதவுகள் திறந்தன. எந்தக் கொடுங்கோன்மையும் நிலைக்காது.')}];
const NC=CH.length;
let sv={star:[0,0,0,0]};try{const s=JSON.parse(localStorage.getItem('krishna-3d'));if(s&&Array.isArray(s.star)&&s.star.length===NC)sv={star:s.star.map(n=>cl(n|0,0,3))}}catch{}
const save=()=>{try{localStorage.setItem('krishna-3d',JSON.stringify(sv))}catch{}};
const actor=(kind,x,z,o={})=>({id:R(99),kind,x,z,y:W.h(x,z),yaw:0,s:1,hp:1,vy:0,hk:[],W:[],dis:0,flash:0,...o,a:{sp:0,ph:R(6),atk:-1,pn:-1,aim:0,pull:0,pitch:0,air:0,cast:0,die:0,hit:0,flute:0,lift:0,dance:0,guard:0,...(o.a||{})}});
const later=(s,f)=>timers.push([s,f]);
const say=(s,d=2.4)=>{$('cap').textContent=s;$('cap').className='on';capT=d};
const obj=s=>{if(obj.v!==s){obj.v=s;$('ob').textContent=s}};
// progress is drawn as small pictures: n in all, a of them won, b on the way
const PIC={pot:'M8 3h8v2l-1 1c3 2 5 4 5 8 0 4-3 7-8 7s-8-3-8-7c0-4 2-6 5-8L8 5z',hood:'M12 2c6 0 8 5 7 9-1 3-4 4-4 7v4H9v-4c0-3-3-4-4-7-1-4 1-9 7-9z',heart:'M12 21C5 15 2 12 2 8a5 5 0 0110-2 5 5 0 0110 2c0 4-3 7-10 13z',moon:'M15 2a10 10 0 107 14A9 9 0 0115 2z',crown:'M2 7l5 4 5-8 5 8 5-4-2 13H4z'};
const pips=(k,n,a,b,label)=>{const v=k+n+a+'|'+b+label;if(obj.v===v)return;obj.v=v;$('ob').innerHTML=`<span class="pips ${k}" role="img" aria-label="${label}">`+Array.from({length:n},(_,i)=>`<svg viewBox="0 0 24 24" class="${i<a?'a':i<a+b?'b':''}"><path d="${PIC[k]}"/></svg>`).join('')+`</span><small>${label}</small>`};
const D2=(a,b)=>hypot(a.x-b.x,a.z-b.z);
const ring=(p,s,c=[2.6,1.5,.5])=>{for(let i=0;i<3;i++)spark(p,[0,0,0],.45+.18*i,s*(.5+.25*i),c,2,0,0)};
const inp={x:0,y:0,main:0,jump:0,sp:0};

// ---------- movement helpers ----------
const LIM={gokul:46,pool:40,hill:50,arena:22.6};
function push(o,r){if(o===pl&&lv===2&&!run.lift&&o.z>17.5)o.z=17.5;for(const[x,z,R0]of W.cols){const dx=o.x-x,dz=o.z-z,d=hypot(dx,dz),m=R0+r;if(d<m&&d>1e-4){o.x=x+dx/d*m;o.z=z+dz/d*m;if(o!==pl){const s=(o.id%1>.5?1:-1)*.035;o.x+=-dz/d*s;o.z+=dx/d*s}}}const l=LIM[W.k],d=hypot(o.x,o.z);if(d>l){o.x*=l/d;o.z*=l/d}}
function walk(o,dx,dz,sp,dt){const nx=o.x+dx*sp*dt,nz=o.z+dz*sp*dt;if(W.h(nx,nz)>-.62){o.x=nx;o.z=nz}else if(W.h(nx,o.z)>-.62)o.x=nx;else if(W.h(o.x,nz)>-.62)o.z=nz}
function gait(o,sp,mx,dt){const a=o.a;a.sp=damp(a.sp,sp/mx,9,dt);const k=mix(1.55,3.0,ss(.35,.9,a.sp))*(o.s||1),ps=sin(a.ph);a.ph+=sp/k*TAU*dt;if(sp>1&&ps*sin(a.ph)<0&&o===pl&&!a.air)sfx('step')}
const turn=(o,a,k,dt)=>{o.yaw+=angd(o.yaw,a)*(1-exp(-k*dt))};
const blocked=(a,b)=>{const dx=b.x-a.x,dz=b.z-a.z,l=hypot(dx,dz)||1;for(const[x,z,r]of W.cols){if(r<.9)continue;const u=((x-a.x)*dx+(z-a.z)*dz)/l;if(u>.4&&u<l-.3&&abs((x-a.x)*dz-(z-a.z)*dx)/l<r*.92)return true}return false};

// ---------- cows ----------
const cow=(x,z,o={})=>({x,z,yaw:R(TAU),s:.92,k:R()<.6?0:1,ph:R(6),sp:0,gz:R(),id:R(99),home:[x,z],...o});
const calfAt=(x,z,o)=>cow(x,z,{s:.58,...o});
function stepCow(c,dt){c.tm=(c.tm??R(4))-dt;let tx=null,sp=0;if(c.to){tx=c.to;sp=c.run||3.4}else if(c.free){if(c.tm<0){c.tm=R(9,4);c.w=R()<.5?[c.home[0]+R(5,-5),c.home[1]+R(5,-5)]:null}tx=c.w;sp=.9}
  let mv=0;if(tx){const dx=tx[0]-c.x,dz=tx[1]-c.z,d=hypot(dx,dz);if(d>(c.near||.7)){mv=sp*min(1,d/1.5);turn(c,atan2(dx,dz),4,dt);walk(c,sin(c.yaw),cos(c.yaw),mv,dt)}else if(c.face!=null)turn(c,c.face,3,dt)}
  c.sp=damp(c.sp,mv,6,dt);c.ph+=c.sp*2.6/c.s*dt;if(!c.nopush)push(c,.6*c.s);c.gz=damp(c.gz,c.sp>.3||c.up?0:(sin(G.t*.23+c.id)>.1?1:0),1.6,dt);c.y=W.h(c.x,c.z)}
function drawCow(c){const q=qY(c.yaw),o=[c.x,c.y,c.z],s=c.s,b=.02*sin(c.ph*2)*min(1,c.sp);G.rigid.push([COWB[c.k],qmat(q,add(o,[0,b,0]),s)]);const am=min(1,c.sp/2)*.55;[[.19,.52,0],[-.19,.52,PI],[.19,-.52,PI*1.1],[-.19,-.52,.1]].forEach(([x,z,p])=>G.rigid.push([COWL[c.k],qmat(qm(q,qX(sin(c.ph+p)*am)),add(o,qr(q,[x,.80,z]),s),s)]));
  const g=c.gz,hp=lerp3([0,1.44+b,.98],[0,.62,1.34],g);G.rigid.push([COWH[c.k],qmat(qm(q,qm(qY(.15*sin(G.t*.7+c.id)),qX(mix(.12,.75,g)))),add(o,qr(q,hp),s),s)])}

// ---------- Krishna ----------
const KS=[[.80,1.46],[.84,1.34],[.92,1.24],[1,1.14]];
function hurtMe(d,f,why){if(pl.dead||pl.inv>0||run.over||state!=='play')return false;pl.hp-=d;pl.inv=.6;pl.rest=0;G.hurt=1;G.shake=max(G.shake,.9);pl.a.hit=.8;sfx('hurt');if(f){const q=norm([pl.x-f.x,0,pl.z-f.z]);pl.kb=[q[0]*6,q[2]*6]}hud();if(pl.hp<=0){pl.hp=0;hud();pl.dead=1;if(lv!==1)pl.a.die=.001;lose(why||tr('Krishna fell.','கண்ணன் களைத்து விழுந்தான்.'))}return true}
function playFlute(){if(pl.ch<100||pl.dead||run.over)return;pl.ch=0;pl.fl=2.6;tune();hud();ring([pl.x,pl.y+.8,pl.z],5,[.5,2.2,2.4]);
  if(lv===0){let n=0;for(const f of foes)if(D2(f,pl)<17){f.st='charm';f.tm=6.5;f.see=0;n++}say(n?tr('They forget everything','மெய்மறந்து நிற்கிறார்கள்'):tr('Nobody was near enough','அருகில் யாரும் இல்லை'))}
  if(lv===2){const c=cows.find(c=>c.stray);if(c){c.stray=0;c.to=c.seat;c.run=4.6;score+=100;sfx('good');say(tr('The calf comes running back','கன்று ஓடி வருகிறது'),1.6)}}}
function strike(){const p=pl;if(p.dead||run.over||p.dg>0)return;if(p.at>=0){p.q=1;return}p.at=0;p.did=0;p.cb=p.cbT>0?(p.cb+1)%3:0;p.a.ps=p.cb%2;let b=null,m=4.8;for(const f of foes)if(!f.dead&&!f.seat){const d=D2(f,p)-(f.T.r-.5);if(d<m){m=d;b=f}}p.tgt=b;sfx('swing')}
function dodge(){const p=pl;if(p.dead||p.dg>0||p.dcd>0)return;const m=hypot(inp.x,inp.y);let a;if(m>.2)a=cy+atan2(-inp.x,inp.y);else a=p.yaw+PI;p.dg=.36;p.dcd=.55;p.inv=max(p.inv,.46);p.dv=[sin(a)*11,cos(a)*11];p.at=-1;sfx('swing')}
function special(){const p=pl;if(p.ch<100||p.dead||run.over)return;p.ch=0;p.at=-1;p.inv=1;p.sp=.7;sfx('conch');sfx('boom');G.shake=1.6;const c=[p.x,p.y+1,p.z];ring(c,7);run.flash=[c,.45];burst(c,50,[3,2,.6],10,.13,.9,-2);for(const f of foes)if(!f.dead&&!f.seat&&D2(f,p)<6.2)hurtFoe(f,6,1);hud()}
function stepPl(dt){const p=pl,a=p.a,s0=p.s;p.inv=max(0,p.inv-dt);p.dcd=max(0,(p.dcd||0)-dt);p.sp=max(0,(p.sp||0)-dt);a.hit=max(0,a.hit-dt*3);G.hurt=max(p.hp<30&&!p.dead?.35+.15*sin(G.t*5):0,G.hurt-dt*1.8);p.rest+=dt;if(lv>1&&p.rest>5&&p.hp<100&&!p.dead){p.hp=min(100,p.hp+dt*5);hud()}
  p.fl=max(0,(p.fl||0)-dt);a.flute=damp(a.flute,p.fl>0&&!run.lift?1:0,8,dt);if(p.fl>0&&Math.random()<dt*16)spark([p.x+R(.4,-.4),p.y+1.3*s0,p.z+R(.4,-.4)],[R(1.4,-1.4),R(1.2,.4),R(1.4,-1.4)],1.6,.06,[.5,1.8,2.2],0,.2,.8);
  if(lv===1||run.lift){stepFixed(dt);return}
  const on=state==='play'&&!p.dead;let m=min(1,hypot(inp.x,inp.y));const mx=lv===0?5.3:5.6;let sp=on&&!(p.fl>0)&&p.at<0&&!(p.sp>0)?m*mx*(m<.55?.62:1):0,vx=0,vz=0;
  if(m>.08&&sp){const wa=cy+atan2(-inp.x,inp.y);vx=sin(wa);vz=cos(wa);turn(p,wa,11,dt)}
  p.vx=damp(p.vx,vx*sp,10,dt);p.vz=damp(p.vz,vz*sp,10,dt);
  if(p.cbT>0)p.cbT-=dt;
  if(p.at>=0){const T=p.cb===2?.46:.32,b=p.tgt&&!p.tgt.dead?p.tgt:null;p.at+=dt/T;a.pn=min(1,p.at);if(b){const dx=b.x-p.x,dz=b.z-p.z,d=hypot(dx,dz)||1;turn(p,atan2(dx,dz),20,dt);if(d>.95+b.T.r&&p.at<.5)walk(p,dx/d,dz/d,min(11,(d-.9-b.T.r)*14),dt)}
    if(!p.did&&p.at>=.35){p.did=1;let hit=0;for(const f of foes)if(!f.dead&&!f.seat){const d=D2(f,p);if(d<1.75+f.T.r&&abs(angd(p.yaw,atan2(f.x-p.x,f.z-p.z)))<1.0){hurtFoe(f,p.cb===2?2:1,p.cb===2);hit=1}}if(hit){G.shake=max(G.shake,p.cb===2?.7:.3);if(p.cb===2)slow=.35,later(.09,()=>{if(!run.over)slow=1})}}
    if(p.at>=1){p.at=-1;a.pn=-1;p.cbT=.5;if(p.q){p.q=0;strike()}}}else a.pn=-1;
  if(p.dg>0){p.dg-=dt;walk(p,p.dv[0],p.dv[1],1,dt);if(Math.random()<.6)spark([p.x,p.y+.7,p.z],[0,.3,0],.4,.35,[.10,.35,.6],0,0,1)}
  const s=hypot(p.vx,p.vz);if(s>.02)walk(p,p.vx/s,p.vz/s,s,dt);if(p.kb){walk(p,p.kb[0],p.kb[1],1,dt);p.kb=p.kb.map(v=>v*exp(-7*dt));if(hypot(...p.kb)<.1)p.kb=null}
  gait(p,p.air?0:s,mx,dt);push(p,.32*s0);const g=W.h(p.x,p.z);if(inp.jump&&!p.air&&on&&!(p.fl>0)){p.air=1;p.vy=5.2;sfx('swing')}inp.jump=0;
  if(p.air){p.vy-=14*dt;p.y+=p.vy*dt;if(p.y<=g){p.y=g;p.air=0;sfx('step')}}else p.y=damp(p.y,g,22,dt);a.air=damp(a.air,p.air||p.dg>0?1:0,14,dt);if(p.dead)a.die=min(1,a.die+dt*1.3);
  pose(p,dt);if(!p.dead&&s>4.2&&Math.random()<dt*7&&!p.air&&!W.T.wet)spark([p.x,p.y+.06,p.z],[-p.vx*.1,R(.5,.2),-p.vz*.1],.7,.15,[.15,.11,.075],1,0,1.5)}

// ---------- chapter 1: the women of the village ----------
const SEE=9.5,SA=.62;
const WAY=[[[-8,-16],[-8,-4],[-17,-2],[-19,-13]],[[7,-17],[17,-14],[17,-4],[6,-4]],[[-15,3],[-14,13],[-5,13],[-5,4]],[[15,3],[15,17],[6,14],[6,4]]];
const HDP=f=>add(f.W[2],[0,.32*f.s,0]);
function stepGopi(f,dt){const a=f.a,d=D2(f,pl),can=state==='play'&&!pl.dead&&!run.over;let tx=null,sp=0;f.tm=(f.tm||0)-dt;a.look=0;
  if(f.st==='charm'){a.look=.2*sin(G.t*1.5);turn(f,atan2(pl.x-f.x,pl.z-f.z),2,dt);if(Math.random()<dt*5&&f.W[2])spark(add(HDP(f),[R(.3,-.3),0,R(.3,-.3)]),[0,.6,0],1.1,.06,[.5,1.8,2.2],0,0,1);if(f.tm<0){f.st='go';f.see=0}}
  else{const inv=pl.inv>0,ang=abs(angd(f.yaw,atan2(pl.x-f.x,pl.z-f.z))),sees=can&&!inv&&d<SEE&&(ang<SA||d<1.7)&&!blocked(f,pl);
    if(f.st==='run'){if(sees||d<4&&!inv)f.tm=2.2;tx=[pl.x,pl.z];sp=4.35;if(d<1.05&&can&&!inv){caught(f)}else if(f.tm<0||inv||!can){f.st='go';f.see=0;f.wait=1.2}}
    else{f.see=cl((f.see||0)+(sees?dt*mix(2.6,.75,d/SEE):-dt*.5));if(sees&&f.see>.05){turn(f,atan2(pl.x-f.x,pl.z-f.z),2.4,dt)}
      if(f.see>=1){f.st='run';f.tm=2.2;sfx('hurt');say(tr('Seen! Run and hide','பார்த்துவிட்டார்கள்! ஓடி ஒளியுங்கள்'),1.8)}
      else if(!(f.see>.05)){if(f.wait>0){f.wait-=dt;a.look=.7*sin(f.wait*2.2)}else{const w=f.way[f.wi];if(hypot(w[0]-f.x,w[1]-f.z)<.8){f.wi=(f.wi+1)%f.way.length;f.wait=R(2.6,1.2)}else{tx=w;sp=1.55}}}}}
  if(tx){const dx=tx[0]-f.x,dz=tx[1]-f.z;turn(f,atan2(dx,dz),f.st==='run'?9:3.4,dt);walk(f,sin(f.yaw),cos(f.yaw),sp,dt)}
  gait(f,tx?sp:0,4.4,dt);push(f,.42);f.y=W.h(f.x,f.z);pose(f,dt);
  // what she can see, drawn as dots on the ground
  if(state==='play'&&D2(f,pl)<30&&f.st!=='charm'){const h=f.st==='run'?1:f.see||0,c=lerp3([1,.62,.06],[.95,.06,.05],h),put=(an,r)=>FAN.d.push([f.x+sin(f.yaw+an)*r,f.z+cos(f.yaw+an)*r,c]);for(let i=0;i<=8;i++)put(mix(-SA,SA,i/8),SEE);for(let r=2;r<SEE-.5;r+=1.5){put(-SA,r);put(SA,r)}}
  if((f.see>.05||f.st==='run')&&f.W[2]&&state==='play'){const p=add(HDP(f),[0,.22,0]);G.bill.push([p,.10+.16*(f.st==='run'?1:f.see),[4,f.st==='run'?.5:1.6,.2],0,1,0])}}
// all the dots go into one mesh, laid flat on the ground
const FAN={d:[],n:120};
function fanMesh(){const ix=[];for(let i=0;i<FAN.n*2;i++)ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3);FAN.v=new Float32Array(FAN.n*8*ST);FAN.m=mesh(FAN.v,ix,1)}
function drawFan(){if(!FAN.d.length)return;FAN.v.fill(0);FAN.d.slice(0,FAN.n).forEach(([x,z,c],i)=>{const y=W.h(x,z);[[.21,.035,[.05,.012,.04]],[.145,.05,c]].forEach(([s,u,k],j)=>[[s,0],[0,s],[-s,0],[0,-s]].forEach(([a,b],q)=>FAN.v.set([x+a,y+u,z+b,0,1,0,...k,0,.8,6,1,j?1.3:0,0],((i*2+j)*4+q)*ST)))});gl.bindBuffer(gl.ARRAY_BUFFER,FAN.m.vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,FAN.v);G.rigid.push([FAN.m,ID]);FAN.d=[]}
function caught(f){for(const g of foes){g.st='go';g.see=0;g.wait=1.5}run.lives--;pl.inv=3.2;pl.hp=run.lives/3*100;G.shake=.5;sfx('hurt');const n=pots.filter(p=>p.got===1).length;for(const p of pots)if(p.got===1)p.got=0;f.wait=3;hud();if(run.lives<=0){pl.hp=0;hud();pl.dead=1;lose(tr('Caught three times! The women take Krishna home, laughing.','மூன்று முறை மாட்டிக்கொண்டான்! ஆய்ச்சியர் சிரித்தபடி கண்ணனை வீட்டுக்கு அழைத்துச் சென்றார்கள்.'))}else say(n?tr('Caught! The butter goes back','மாட்டிக்கொண்டான்! வெண்ணெய் திரும்பப் போனது'):tr('Caught!','மாட்டிக்கொண்டான்!'),2.2)}
const TREE=[0,-33.4];
function rules0(){const c=pots.filter(p=>p.got===1).length,d=pots.filter(p=>p.got===2).length;pips('pot',8,d,c,tr('Butter shared ','பகிர்ந்த வெண்ணெய் ')+d+'/8');
  if(!pl.dead)for(const p of pots)if(!p.got&&hypot(p.x-pl.x,p.z-pl.z)<1.9){p.got=1;score+=100;sfx('gem');pl.ch=min(100,pl.ch+34);hud();burst([p.x,p.y+.5,p.z],22,[2.4,2,1.3],3,.07,.8,-2);say(c+d+1===8?tr('That was the last one! To the tree','இதுதான் கடைசிப் பானை! மரத்தடிக்குப் போங்கள்'):tr('Butter!','வெண்ணெய்!'),1.4);break}
  if(c&&hypot(TREE[0]-pl.x,TREE[1]-pl.z)<3.6){pots.filter(p=>p.got===1).forEach((p,i)=>{p.got=2;const k=pots.filter(q=>q.got===2).length-1,an=k/8*PI+PI;p.x=sin(an+PI/2)*1.7;p.z=-37+1.9*cos(an+PI/2)*-1;p.x=(k-3.5)*.48;p.z=-34.55-abs(k-3.5)*.12;p.y=W.h(0,-37)+.45;p.sh=1});sfx('good');score+=c*150;pl.ch=min(100,pl.ch+20);hud();ring([pl.x,pl.y+.8,pl.z],3);for(const f of folk)f.joy=2;if(d+c>=8)win(1.6);else say(tr('Shared with friends!','நண்பர்களோடு பகிர்ந்தாயிற்று!'),1.6)}}
function drawPots(){for(const p of pots){if(p.got===1)continue;G.rigid.push([POT,qmat(qY(p.r),[p.x,p.y,p.z],p.sh?.75:.95)]);if(!p.got){const q=[p.x,p.y+.45,p.z],b=.8+.2*sin(G.t*3+p.r);if(hypot(p.x-pl.x,p.z-pl.z)<60)G.bill.push([q,.85*b,[.9,.6,.22],0,1,0]);if(Math.random()<.05)spark(add(q,[R(.4,-.4),R(.2),R(.4,-.4)]),[0,.6,0],1.2,.045,[2.4,1.7,.6],0,0,1)}}
  if(lv===0&&pl.W[1]){pots.filter(p=>p.got===1).forEach((p,i)=>{G.rigid.push([POT,qmat(qm(pl.root,qX(.15)),wpt(pl,[.03*sin(i*2+G.t*3)*i,1.48+.34*pl.hs+i*.30,-.02]),.56)])})}}

// ---------- chapter 2: Kaliya ----------
const HD=[0,1,2,3,4].map(i=>({x:(i-2)*2.15,z:-abs(i-2)*.55-.2,y:2.3-abs(i-2)*.25,dip:0,g:0,ph:i*1.3,sc:1.12-abs(i-2)*.05}));
let SEG,RAINA,RAINB,HILLM;
function headXf(i){const h=HD[i],T=G.t,bow=run.bow||0,y=mix(h.y+.22*sin(T*1.1+h.ph)-h.dip*.75,.2+.12*sin(T+h.ph),bow),x=h.x+.18*sin(T*.7+h.ph*2),z=h.z+.15*sin(T*.9+h.ph)+bow*.8;return{p:[x,y,z],q:qm(qY(-(i-2)*.16+.1*sin(T*.6+h.ph)),qX(.08+h.dip*.35+bow*.35+.05*sin(T*1.3+h.ph)))}}
const topOf=i=>{const h=headXf(i);return add(h.p,qr(h.q,[0,.24,.18]),HD[i].sc)};
function drawSnake(){for(let i=0;i<5;i++){const h=HD[i],X=headXf(i);G.rigid.push([SNK,qmat(X.q,X.p,h.sc)]);const a=add(X.p,qr(X.q,[0,-1.35,-.18]),h.sc),b=add(a,qr(X.q,[0,-1.4,-.5])),d=[h.x*.35,-2.2,-3.2-abs(i-2)*.2],c=[h.x*.6,-1.6,-1.6];let P=a;for(let k=1;k<=5;k++){const u=k/5,v=1-u,n=[0,1,2].map(j=>v*v*v*a[j]+3*v*v*u*b[j]+3*v*u*u*c[j]+u*u*u*d[j]);const e=sub(n,P),l=len(e)||.01,M=qmat(qarc([0,0,1],mul(e,1/l)),P,1),r=(.34+.10*u)*h.sc;for(const j of[0,1,2]){M[j]*=r;M[4+j]*=r;M[8+j]*=l*1.25}G.rigid.push([SEG,M]);P=n}
    // coils breaking the surface behind
    }for(let k=0;k<18;k++){const A=k=>{const w=k/18*TAU*.62+PI-1.95;return[sin(w)*6.2,-1.05+.45*sin(k*.8+G.t*.8)-2.2*ss(5,9,abs(k-9)),-5.6+cos(w)*2.6]},P=A(k),n=A(k+1),e=sub(n,P),l=len(e),M=qmat(qarc([0,0,1],mul(e,1/l)),P,1);for(const j of[0,1,2]){M[j]*=.62;M[4+j]*=.62;M[8+j]*=l*1.25}G.rigid.push([SEG,M])}}
const lead=()=>mix(1.55,.92,run.calm/100);
function rules1(dt){run.t+=dt;pips('hood',10,10-floor(run.calm/10),0,tr('Kaliya\u2019s anger','காளிங்கனின் சீற்றம்'));
  const b=run.beat;if(!b){run.gap-=dt;if(run.gap<=0&&!pl.leap){let i;do i=R(5)|0;while(i===pl.hd||i===run.last&&R()<.6);run.last=pl.hd;run.beat={i,u:0};sfx('hiss2')}}
  else{b.u+=dt/lead();if(b.u>1.24)missB(tr('Too late','தாமதம்'))}}
function missB(m){const b=run.beat;run.beat=null;run.gap=.55;run.combo=0;run.calm=max(0,run.calm-2);say(m,.9);const p=topOf(b.i);for(let i=0;i<24;i++)spark(add(p,[R(.4,-.4),-.1,.5]),[R(1.5,-1.5)+(pl.x-p[0])*1.4,R(1.6),R(1.6,.2)],R(1.3,.7),R(.5,.2),[.10,.42,.10],1,0,1.2);hurtMe(11,null,tr('Kaliya\u2019s poison was too strong.','காளிங்கனின் நஞ்சு கண்ணனைக் களைக்க வைத்தது.'))}
function tapHood(i){const b=run.beat;if(state!=='play'||run.over||!b||pl.dead)return;if(i!==b.i)return missB(tr('Wrong hood','வேறு தலை'));const e=b.u-1;if(e<-.34)return missB(tr('Too soon','அவசரம்'));const good=abs(e)<.13;run.beat=null;run.combo++;run.calm=min(100,run.calm+(good?4.6:3.2));score+=good?120:60;pl.leap={a:[pl.x,pl.y,pl.z],i,u:0,good};run.gap=mix(.42,.16,run.calm/100)+.28;pl.rest=0;if(run.combo%5===0){pl.hp=min(100,pl.hp+8);hud();say(run.combo+tr(' in a row!',' தொடர்ச்சி!'),1)}else if(good)say(tr('Perfect','அருமை'),.6);sfx('swing')}
function stepFixed(dt){const p=pl,a=p.a;
  if(lv===1){if(p.leap){const l=p.leap;l.u+=dt/.26;const q=topOf(l.i),u=min(1,l.u),m=lerp3(l.a,q,u);m[1]+=sin(u*PI)*1.1;[p.x,p.y,p.z]=m;a.air=1;a.dance=damp(a.dance,.3,12,dt);turn(p,atan2(q[0]-l.a[0],3),10,dt);if(u>=1){p.leap=null;p.hd=l.i;HD[l.i].dip=1;a.air=0;a.leg=1-(a.leg||0);sfx('stamp');G.shake=max(G.shake,l.good?.55:.3);ring(add(q,[0,.1,0]),l.good?2.6:1.6);burst(add(q,[0,.15,0]),l.good?22:10,[2.6,1.8,.5],4,.07,.6);if(run.calm>=100&&!run.over){run.bowT=1;sfx('conch');say(tr('Kaliya bows','காளிங்கன் பணிகிறான்'),2.6);win(3)}}}
    else{const q=topOf(p.hd);[p.x,p.y,p.z]=q;a.air=0;const sw=floor(G.t*2.4)%2;a.leg=sw;a.dance=damp(a.dance,p.dead?0:run.bowT?0:1,9,dt);if(run.bowT)a.flute=damp(a.flute,1,3,dt);turn(p,(p.hd-2)*-.1+.25*sin(G.t*1.2)*(1-(run.bow||0)),6,dt)}
    if(run.bowT)run.bow=min(1,(run.bow||0)+dt*.7);a.sp=0;pose(p,dt);for(const h of HD)h.dip=damp(h.dip,0,3.4,dt)}
  else{ // holding up the hill
    const r=run;p.x=0;p.z=26;p.y=damp(p.y,W.h(0,26),20,dt);turn(p,PI,8,dt);p.vx=p.vz=0;p.s=damp(p.s,1.12,2.5,dt);p.hs=1;a.lift=damp(a.lift,1,6,dt);a.air=0;gait(p,0,5,dt);pose(p,dt)}}

// ---------- chapter 3: storm and hill ----------
const HILL=[0,26];
function seatOf(i){const[x,z]=[[-3.6,1.6],[-2.1,.2],[-4.8,-.6],[3.0,-.4],[5.4,1.2],[2.3,2.4]][i];return[HILL[0]+x,HILL[1]+z]}
function rules2(dt){const r=run;r.t+=dt;r.wt=(r.wt??2)-dt;
  if(!r.lift){const got=r.lost.filter(q=>q.f===2).length,fol=r.lost.filter(q=>q.f===1).length;pips('heart',6,got,fol,tr('Safe at the hill ','மலையில் சேர்ந்தவர்கள் ')+got+'/6');
    if(r.wt<0){r.wt=mix(2.5,1.3,got/6);const n=got>2?2:1;for(let i=0;i<n;i++)bolts.push({x:pl.x+pl.vx*.9+R(i?6:1.4,i?-6:-1.4),z:pl.z+pl.vz*.9+R(i?6:1.4,i?-6:-1.4),u:0})}
    for(const q of r.lost){const o=q.o;if(!q.f&&D2(o,pl)<2.6){q.f=1;score+=100;sfx('good');say(q.cow?tr('A cow follows you','ஒரு பசு பின்தொடர்கிறது'):tr('A friend follows you','ஒரு நண்பன் பின்தொடர்கிறான்'),1.4);if(q.cow)sfx('moo')}
      if(q.f===1){const i=r.lost.filter(z=>z.f===1).indexOf(q);o.to=[pl.x-sin(pl.yaw+(i%2?.5:-.5))*(1.7+i*.8),pl.z-cos(pl.yaw+(i%2?.5:-.5))*(1.7+i*.8)];o.run=5.6;if(hypot(o.x-HILL[0],o.z-HILL[1])<14.5||hypot(pl.x-HILL[0],pl.z-HILL[1])<13){q.f=2;const a=PI+(r.lost.indexOf(q)-2.5)*.22;o.to=[HILL[0]+sin(a)*12.2,HILL[1]+cos(a)*12.2];o.run=4;score+=150;sfx('gem');pl.hp=min(100,pl.hp+10);hud()}}}
    if(got===6&&!r.go&&r.lost.every(q=>q.f===2)){r.go=1;liftHill()}}
  else if(r.lift===2){ // seven nights
    r.hold+=dt;const N=8.2,n=floor(r.hold/N);if(n>=7&&!r.over){r.calmSky=1;say(tr('The rain stops','மழை நின்றது'),3);sfx('conch');win(3.4);return}
    if(n!==r.night){r.night=n;say(tr('Night ','இரவு ')+(n+1),1.5);if(n)score+=150}
    pips('moon',7,min(7,n),1,tr('Night ','இரவு ')+min(7,n+1)+'/7');
    const lv_=n/6;r.gt=(r.gt??1)-dt;if(r.gt<0){r.gt=R(2.4,1.3)-lv_*.4;r.gust=(R()<.5?-1:1)*R(1,.55)*mix(.30,.62,lv_);if(abs(r.gust)>.35)sfx('thunder');G.shake=max(G.shake,abs(r.gust)*.6)}
    r.gust=(r.gust||0)*exp(-.55*dt);r.tv+=(r.gust+r.tilt*mix(.5,1.05,lv_)-inp.x*1.35)*dt*1.0;r.tv*=exp(-1.5*dt);r.tilt=cl(r.tilt+r.tv*dt,-.42,.42);if(abs(r.tilt)>=.42)r.tv=0;
    if(abs(r.tilt)>.235){pl.hp-=dt*mix(12,22,lv_);pl.rest=0;G.shake=max(G.shake,.25);G.hurt=max(G.hurt,.5);hud();if(pl.hp<=0){pl.dead=1;pl.hp=0;lose(tr('The hill slipped.','மலை சரிந்தது.'))}}
    r.st=(r.st??9)-dt;const s=cows.find(c=>c.stray);if(s){s.stray+=dt;if(s.stray>6.5){s.stray=0;s.to=s.seat;pl.hp-=16;G.hurt=1;sfx('hurt');hud();say(tr('The calf was hurt by the storm','கன்று புயலில் அடிபட்டது'),1.8);if(pl.hp<=0){pl.hp=0;pl.dead=1;lose(tr('Krishna grew tired.','கண்ணன் களைத்தான்.'))}}}
    else if(r.st<0&&n<6){r.st=R(13,9);const c=cows.find(c=>c.calf);if(c){c.stray=.01;c.to=[HILL[0]+(R()<.5?-9.4:9.4),HILL[1]-6.2];c.run=2.4;sfx('moo');pl.ch=100;hud();say(tr('A calf runs out! Play the flute','கன்று வெளியே ஓடுகிறது! குழல் ஊதுங்கள்'),2.4)}}}
  $('bal').hidden=run.lift!==2||run.over;if(run.lift===2){$('bub').style.transform=`translateX(${cl(-r.tilt/.42,-1,1)*86}px)`;$('bal').classList.toggle('bad',abs(r.tilt)>.235)}}
function liftHill(){const r=run;say(tr('Everyone is here','எல்லோரும் வந்துவிட்டார்கள்'),2);later(1.6,()=>{if(run!==r)return;r.lift=1;r.hold=0;r.night=-1;r.tilt=0;r.tv=0;W.cols=W.cols.filter(c=>c[2]!==10.4);bolts=[];release();pl.x=0;pl.z=26;pl.yaw=PI;pl.kb=null;pl.inv=0;sfx('conch');G.shake=1.4;sfx('thunder');say(tr('Krishna lifts Govardhana on one finger','கண்ணன் ஒரே விரலில் கோவர்த்தனத்தைத் தூக்குகிறான்'),3.4);
    r.lost.forEach((q,i)=>{const s=seatOf(i);q.o.to=s;q.o.seat=s;q.o.nopush=1;q.o.face=PI+(i-2.5)*.1;q.o.run=3.6;q.o.x=s[0]*1.6;q.o.z=HILL[1]+(s[1]-HILL[1])*1.9});
    const c=calfAt(1.6,23.8,{calf:1,nopush:1,seat:[1.5,24.6],to:[1.5,24.6],face:PI,k:0});cows.push(c);for(const[x,z]of[[-5.5,27.5],[5.6,27.8]]){folk.push(actor(['gopi','gopi2'][x>0?1:0],x,z,{yaw:PI,s:.95,a:{pray:1},nopush:1}))}
    btns();later(3.2,()=>{if(run!==r||state!=='play')return;r.lift=2;$('tip').hidden=true})})}
function stepBolts(dt){for(let i=bolts.length;i--;){const b=bolts[i];b.u+=dt/1.35;const y=W.h(b.x,b.z);if(b.u<1){for(let k=0;k<14;k++){const a=k/14*TAU+G.t;for(const r of[2.3,2.3*b.u]){const x=b.x+sin(a)*r,z=b.z+cos(a)*r;G.bill.push([[x,W.h(x,z)+.12,z],.11,[1.6,2.2,3.4],0,1,0])}}}
    else{if(!b.hit){b.hit=1;b.z0=.32;sfx('thunder');G.shake=max(G.shake,1.1);run.fl=1;burst([b.x,y+.2,b.z],34,[1.6,2.2,3.6],8,.10,.7);ring([b.x,y+.3,b.z],4,[1.6,2.2,3.6]);b.p=[];let p=[b.x+R(4,-4),y+30,b.z+R(4,-4)];for(let k=0;k<=14;k++){const u=k/14;b.p.push([mix(p[0],b.x,u)+(k%14?R(.9,-.9):0),mix(p[1],y,u),mix(p[2],b.z,u)+(k%14?R(.9,-.9):0)])}if(hypot(pl.x-b.x,pl.z-b.z)<2.35)hurtMe(20,b)}
      b.z0-=dt;G.lights.push([[b.x,y+3,b.z],26,mul([10,13,20],max(0,b.z0*3))]);const q=b.p;if(b.z0>0){for(let k=1;k<q.length;k++)G.trails.push({p:[lerp3(q[k-1],q[k],-3),q[k-1],q[k]],w:.10,a:1,c:[5,7,12]});}else bolts.splice(i,1)}}}
function stepHill(dt){const r=run;r.rise=damp(r.rise||0,r.lift?1:0,r.lift===1?1.3:3,dt);const y=W.h(...HILL),fin=pl.W[8]&&r.lift?pl.y+2.02*pl.s:0,Y=mix(y-1.1,(fin||y)+.16+.05*sin(G.t*1.7),r.rise),q=qm(qZ((r.tilt||0)*-.62),qX(.02*sin(G.t*.8)*r.rise));G.rigid.push([HILLM,qmat(q,[HILL[0]+(r.lift?.02:0),Y,HILL[1]],1)]);
  if(r.rise>.3){const x=HILL[0],z=HILL[1];G.lights.push([[x-2.5,pl.y+2.0,z-3.6],13,[1.9,1.4,.8]],[[x+3.4,pl.y+2.0,z-3.4],13,[1.5,1.2,.8]],[[x,pl.y+1.2,z-2.2],7,[2.4,1.7,.8]])}
  // rain falls everywhere except under the hill
  if(!r.calmSky){const f=(G.t*19)%14;if(r.rise>.5){for(const k of[0,14])G.rigid.push([RAINB,qmat(qY(0),[HILL[0],y-f+k,HILL[1]],1)])}else{for(const k of[0,14])G.rigid.push([RAINA,qmat(qY(floor(G.t*3)*.4),[pl.x+sin(cy)*6,pl.y-f+k,pl.z+cos(cy)*6],1)])}}
  r.fl=max(0,(r.fl||0)-dt*2.6);r.nf=(r.nf??3)-dt;if(r.nf<0&&!r.calmSky){r.nf=R(7,3);r.fl=max(r.fl,.7);if(R()<.7)later(R(1.2,.3),()=>sfx('thunder'))}const T=THEME.hill,k=r.fl*r.fl;W.T={...T,amb:T.amb*(1+k*2.2),hor:mul(T.hor,1+k*2),zen:mul(T.zen,1+k*3),...(r.calmSky?(r.cs=min(1,(r.cs||0)+dt*.35),{sunC:lerp3(T.sunC,[4.2,3.6,2.5],r.cs),zen:lerp3(T.zen,[.14,.38,.78],r.cs),hor:lerp3(T.hor,[.72,.74,.68],r.cs),cl:mix(T.cl,.4,r.cs),cc:lerp3(T.cc,[.95,.92,.88],r.cs),fog:mix(T.fog,.008,r.cs)}):{})}}
function stepFolk(c,dt){const a=c.a;let mv=0;if(c.to){const dx=c.to[0]-c.x,dz=c.to[1]-c.z,d=hypot(dx,dz);if(d>.6){mv=(c.run||3)*min(1,d/1.2);turn(c,atan2(dx,dz),7,dt);walk(c,sin(c.yaw),cos(c.yaw),mv,dt)}else if(c.face!=null)turn(c,c.face,4,dt)}else if(c.watch)turn(c,atan2(pl.x-c.x,pl.z-c.z),3,dt);
  c.joy=max(0,(c.joy||0)-dt);a.cast=damp(a.cast,c.joy>0||c.wave?.9+.1*sin(G.t*8):0,8,dt);gait(c,mv,5,dt);if(!c.nopush)push(c,.35);c.y=W.h(c.x,c.z)+(c.joy>0?abs(sin(G.t*7+c.id))*.22:0);pose(c,dt)}

// ---------- chapter 4: the ring ----------
const FT={mal:{hp:16,sp:2.8,dmg:15,s:1.16,r:.62,w:1.15},mal2:{hp:14,sp:2.8,dmg:15,s:1.14,r:.62,w:1.15},grd:{hp:7,sp:3.1,dmg:12,s:1.0,r:.5,w:1.05},kamsa:{hp:62,sp:3.2,dmg:19,s:1.22,r:.7,w:1.0}};
function foe(kind,x,z,o={}){const T=FT[kind],f=actor(kind,x,z,{T,hp:T.hp,mhp:T.hp,s:T.s,heavy:kind!=='grd'?1:0,yaw:atan2(-x,-z),cd:R(1.6,.8),at:-1,thread:0,...o});foes.push(f);return f}
function hurtFoe(f,d,big){if(f.dead)return;if(f.stun>0)d*=2;f.hp-=d;f.flash=.55;f.a.hit=1;const q=norm([f.x-pl.x,0,f.z-pl.z]),k=(big?6:2.4)*(f.kind==='kamsa'?.5:1);f.kb=[q[0]*k,q[2]*k];if(f.kind!=='kamsa'&&(big||R()<.35)){f.at=-1}const p=f.W[1]?add(f.W[1],[0,.15,0]):[f.x,f.y+1.2,f.z];burst(p,big?18:9,[2.4,1.6,.5],4,.07,.45);sfx('hit');pl.ch=min(100,pl.ch+(big?9:6));hud();
  if(f.hp<=0){f.dead=1;f.a.die=.001;score+=f.kind==='kamsa'?2000:f.kind==='grd'?150:400;sfx('roar');if(f.kind==='kamsa'){slow=.25;later(.6,()=>slow=1);G.shake=2;sfx('boom');win(3.6);for(const g of foes)if(g!==f&&!g.dead){g.flee=1}}}
  else if(f.kind==='kamsa'&&!f.ph2&&f.hp<f.mhp*.5){f.ph2=1;sfx('roar');say(tr('Kamsa calls his guards!','கம்சன் காவலர்களை அழைக்கிறான்!'),2);later(.8,()=>{if(run.over)return;foe('grd',-17,8);foe('grd',17,8)})}}
function stepFoe(f,dt){const a=f.a,T=f.T;f.flash=max(0,f.flash-dt*3);a.hit=max(0,a.hit-dt*3.2);
  if(f.dead){a.sp=damp(a.sp,0,8,dt);a.die=min(1,a.die+dt*1.5);a.atk=a.pn=-1;if(a.die>=1&&f.kind!=='kamsa'||a.die>=1&&run.over)f.dis+=dt*.5;f.y=W.h(f.x,f.z);pose(f,dt);return}
  if(f.seat){f.y=W.h(f.x,f.z)+1.62;a.sit=1;a.look=.3*sin(G.t*.5);f.yaw=PI;pose(f,dt);return}
  if(f.kb){f.x+=f.kb[0]*dt;f.z+=f.kb[1]*dt;f.kb=f.kb.map(v=>v*exp(-7*dt));if(hypot(...f.kb)<.1)f.kb=null}
  const g=f.tg&&!f.tg.gone?f.tg:pl,dx=g.x-f.x,dz=g.z-f.z,d=hypot(dx,dz)||1,ok=state==='play'&&!pl.dead&&!run.over;let mv=0,ux=dx/d,uz=dz/d;f.stun=max(0,(f.stun||0)-dt);a.guard=damp(a.guard,0,8,dt);
  const rng=1.35+T.r;
  if(f.stun>0){a.look=.4*sin(G.t*6);if(f.W[2]&&Math.random()<dt*14){const w=G.t*5;spark(add(f.W[2],[sin(w)*.35,.45*f.s,cos(w)*.35]),[0,.1,0],.5,.07,[3,2.4,.6],0,0,1)}}
  else if(f.rush>0){f.rush-=dt;walk(f,f.rv[0],f.rv[1],13,dt);spark([f.x,f.y+1,f.z],[0,.3,0],.35,.4,[1.6,.3,.5],0,0,1);if(D2(f,pl)<1.35+.4&&hurtMe(22,f)){f.rush=0;f.cd=1.2}else if(f.rush<=0){f.stun=1.7;say(tr('He is open! Strike','இப்போது தாக்குங்கள்!'),1.2)}a.atk=.35}
  else if(f.wind>0){f.wind-=dt;turn(f,atan2(pl.x-f.x,pl.z-f.z),6,dt);a.atk=.30;if(f.W[8])G.bill.push([f.W[8],.35+.1*sin(G.t*30),[4,.8,.6],0,1,0]);if(f.wind<=0){a.atk=-1;const q=norm([pl.x-f.x,0,pl.z-f.z]);f.rv=[q[0],q[2]];f.yaw=atan2(q[0],q[2]);f.rush=.62;sfx('fire')}}
  else if(f.at>=0){const o=f.at;f.at+=dt/(T.w*(f.ph2?.85:1));if(f.at<.42)turn(f,atan2(dx,dz),5,dt);if(f.kind==='grd'||f.kind==='kamsa')a.atk=min(1,f.at);else{a.pn=min(1,f.at*.72);a.ps=f.ps}
    if(f.at<.45&&f.W[8]&&g===pl)G.bill.push([f.W[f.ps&&f.kind!=='grd'&&f.kind!=='kamsa'?5:8],.20+.12*f.at,[4,.9,.4],0,1,0]);
    if(o<.5&&f.at>=.5){sfx('swing');if(d<rng+.75&&abs(angd(f.yaw,atan2(dx,dz)))<1.0){if(g===pl)hurtMe(T.dmg,f);else{g.a.hit=.5;sfx('hit')}}}
    if(f.at>=1){f.at=-1;a.atk=a.pn=-1;f.cd=R(1.5,.7)*(f.ph2?.7:1)}}
  else{a.atk=a.pn=-1;f.cd-=dt;turn(f,atan2(dx,dz),6,dt);if(ok||g!==pl){const busy=g===pl&&foes.some(q=>q!==f&&!q.dead&&q.at>=0&&(q.tg||pl)===pl),hold=busy?3.2:rng*.85;if(d>hold)mv=1;else if(d<hold-.9)mv=-.4;if(f.kind==='kamsa'&&f.cd<=0&&d>4.2&&d<13&&!busy){f.wind=f.ph2?.62:.8;sfx('roar')}else if(f.cd<=0&&d<rng+.25&&!a.hit&&!busy){f.at=0;f.ps=R()<.5?1:0}}}
  if(f.flee)mv=-1;
  if(mv&&!f.kb){for(const q of foes)if(q!==f&&!q.dead&&!q.seat){const ex=f.x-q.x,ez=f.z-q.z,e=hypot(ex,ez);if(e<1.8&&e>.01){ux+=ex/e*(1.8-e);uz+=ez/e*(1.8-e)}}walk(f,ux*mv,uz*mv,T.sp,dt)}
  gait(f,mv?T.sp*abs(mv):0,3.6,dt);push(f,T.r);f.y=W.h(f.x,f.z);pose(f,dt)}
function stepBala(c,dt){const a=c.a;a.hit=max(0,a.hit-dt*3);let b=null,m=99;for(const f of foes)if(!f.dead&&!f.seat&&f.kind!=='kamsa'){const d=D2(f,c)-(f.tg===c?20:0);if(d<m){m=d;b=f}}let mv=0;c.cd-=dt;
  if(b&&state==='play'){const dx=b.x-c.x,dz=b.z-c.z,d=hypot(dx,dz)||1;turn(c,atan2(dx,dz),7,dt);if(d>1.25+b.T.r)mv=4;else if(c.cd<0&&!(c.at>=0)){c.at=0;c.did=0;a.ps=1-(a.ps||0)}if(mv)walk(c,dx/d,dz/d,mv,dt);if(c.at>=0){c.at+=dt/.42;a.pn=min(1,c.at);if(!c.did&&c.at>.35){c.did=1;if(d<2.2+b.T.r){const h=b.hp;b.flash=.4;b.a.hit=.6;sfx('hit');b.hp=max(b.tg===c?0:.5,b.hp-.75);if(b.hp<=0){b.dead=1;b.a.die=.001;sfx('roar');say(tr('Balarama wins his bout!','பலராமன் வென்றான்!'),1.8)}}}if(c.at>=1){c.at=-1;a.pn=-1;c.cd=R(1.1,.7)}}}else{a.pn=-1;turn(c,atan2(pl.x-c.x,pl.z-c.z),3,dt)}
  gait(c,mv,5.6,dt);push(c,.35);c.y=W.h(c.x,c.z);pose(c,dt)}
function rules3(dt){const r=run;r.t+=dt;const live=foes.filter(f=>!f.dead&&!f.seat).length,K=r.boss;
  if(r.wave===0&&r.t>.8){r.wave=1;say(tr('Chanura and Mushtika!','சாணூரன், முஷ்டிகன்!'),2.4);sfx('roar');foe('mal',-3,14);foe('mal2',4,14,{tg:r.bala});obj(tr('Defeat the wrestlers','மல்லர்களை வெல்லுங்கள்'))}
  else if(r.wave===1&&!live&&!r.wait){r.wait=1;later(1.6,()=>{r.wait=0;r.wave=2;say(tr('The palace guards!','அரண்மனைக் காவலர்!'),2);sfx('conch');for(const[x,z]of[[-15,10],[0,17],[15,10]])foe('grd',x,z);obj(tr('Defeat the guards','காவலர்களை வெல்லுங்கள்'))})}
  else if(r.wave===2&&!live&&!r.wait){r.wait=1;later(1.4,()=>{r.wait=0;r.wave=3;K.seat=0;K.a.sit=0;K.z=17;K.cd=2;say(tr('Kamsa draws his sword!','கம்சன் வாளை உருவுகிறான்!'),2.8);sfx('conch');later(.7,()=>sfx('roar'));})}
  if(r.wave===3)pips('crown',10,Math.ceil(max(0,K.hp)/K.mhp*10),0,tr('Kamsa','கம்சன்'))}

// ---------- chapters ----------
function begin(i){lv=i;ch=CH[i];if(!W||W.k!==ch.k)makeWorld(ch.k,QL);W.T=THEME[ch.k];foes=[];folk=[];cows=[];pots=[];bolts=[];timers=[];PT.length=0;slow=1;score=0;G.fo=null;obj('');G.hurt=0;G.sat=1;W.cols=W.cols.filter(c=>c[2]!==10.4);
  run={ads:0,t:0,flash:null,lives:3,calm:0,gap:2,combo:0,wave:0,wait:0,bow:0,lift:0,tilt:0};const st=[[0,-29,0],[0,0,0],[0,-16,0],[0,-7,0]][i];pl=actor('krishna',st[0],st[1],{thread:0,s:KS[i][0],hs:KS[i][1],hp:100,vx:0,vz:0,inv:0,rest:9,ch:i===0?60:0,at:-1,cb:0,cbT:0,hd:2,yaw:st[2]});cy=0;cp=[.76,.7,.74,.66][i];cloths=[new Cloth(1,[.165,.335,-.085],9,.80*pl.s,.072*pl.s,'#a3221a')];
  if(i===0){const doors=HUTS.map(([x,z,ry,s])=>[x+sin(ry+.45)*3.6*s,z+cos(ry+.45)*3.6*s]);[0,1,2,3,4,5,6].forEach(k=>{const[x,z]=doors[k];pots.push({x,z,y:W.h(x,z),r:k,got:0})});pots.push({x:3.2,z:-4.9,y:W.h(3.2,-4.9),r:9,got:0});
    WAY.forEach((w,k)=>foes.push(actor(['gopi','gopi2','gopi3','gopi'][k],w[0][0],w[0][1],{way:w,wi:1,st:'go',see:0,wait:R(2),s:.96})));for(const[x,z,k]of[[-2.9,-34.6,.62],[2.8,-34.8,.66],[-1.5,-33.6,.58]])folk.push(actor('gopa',x,z,{s:k,hs:1.22,watch:1}));folk.push(actor('bala',1.7,-33.4,{s:.70,hs:1.2,watch:1}));for(const[x,z]of[[-27,-24],[-24,-27],[26,-22],[24,16],[-22,26]])cows.push(cow(x,z,{free:1}));cows.push(calfAt(-22,-23,{free:1}))}
  if(i===1){HD.forEach(h=>h.dip=0);const q=topOf(2);[pl.x,pl.y,pl.z]=q;pl.yaw=0}
  if(i===2){W.cols.push([HILL[0],HILL[1],10.4]);run.lost=[[-20,-8,1],[17,-19,0],[-11,-31,1],[28,3,0],[-31,14,1],[13,-37,0]].map(([x,z,c],k)=>{let o;if(c){o=cow(x,z,{up:1});cows.push(o)}else{o=actor('gopa',x,z,{s:.86,hs:1.06,wave:1,watch:1});folk.push(o)}return{o,cow:c,f:0}})}
  if(i===3){run.bala=actor('bala',-3.4,-7.4,{s:1.02,cd:1,at:-1});run.boss=foe('kamsa',0,21.4,{seat:1})}
  G.chars=[];for(const c of[...foes,...folk,run.bala,pl])c&&pose(c,.016);for(let k=0;k<40;k++)cloths[0].step(pl,.02,.3);W.lod=0;$('bal').hidden=true;btns();hud()}
// which buttons this moment of the game needs
function btns(){const m=lv===0||run.lift?'flute':lv===3?'punch':'',b=$('bw');b.hidden=!m;b.className='rb '+m;b.setAttribute('aria-label',m==='flute'?tr('Play the flute','குழல் ஊது'):tr('Strike','அடி'));$('ju').hidden=lv===1||run.lift;$('ju').className='rb '+(lv===3?'dodge':'jump');$('ju').setAttribute('aria-label',lv===3?tr('Dodge','விலகு'):tr('Jump','குதி'));$('as').hidden=lv!==3;$('stk').hidden=lv===1;$('lkh').hidden=lv===1||!!run.lift}
const RULES=[rules0,rules1,rules2,rules3];
function win(s){if(run.over)return;run.over=1;later(s,()=>{if(pl.dead)return;state='won';release();sfx('win');const n=pl.hp>65?3:pl.hp>30?2:1;sv.star[lv]=max(sv.star[lv],n);save();$('rt').textContent=ch.t;$('rs').innerHTML=STAR(n);$('rm').textContent=ch.end;$('rp').textContent=tr('Score ','புள்ளிகள் ')+(score+floor(pl.hp)*5);$('nx').hidden=false;$('rv').hidden=$('an').hidden=true;$('nx').textContent=lv<NC-1?tr('Next chapter','அடுத்த அத்தியாயம்'):tr('The ending','நிறைவு');later(1.2,()=>show('res'))})}
function lose(m){if(run.over)return;run.over=1;later(1.6,()=>{state='lost';release();$('rt').textContent=tr('Try once more','மீண்டும் முயலலாம்');$('rs').innerHTML='';$('rm').textContent=m;$('rp').textContent='';$('nx').hidden=true;$('an').hidden=true;$('rv').hidden=!adsOn()||run.ads>=AD.perRun;$('rv').disabled=false;show('res')})}
async function watchAd(){if(state!=='lost'||run.ads>=AD.perRun)return;const me=run;state='ad';paused=true;ac&&ac.suspend();$('rv').disabled=true;const r=await showAd();if(run!==me||state!=='ad')return;paused=false;ac&&ac.resume();last=performance.now();$('rv').disabled=false;if(r==='done')return revive();state='lost';$('an').hidden=false;$('an').textContent=r==='skip'?tr('Watch the whole video to continue.','வீடியோவை முழுதும் பார்த்தால்தான் தொடரலாம்.'):tr('No video is available right now. Try again in a while.','இப்போது வீடியோ கிடைக்கவில்லை. சிறிது நேரம் கழித்து முயலுங்கள்.')}
function revive(){run.ads++;run.over=0;run.lives=3;run.beat=null;run.gap=1.5;run.tilt=run.tv=run.gust=0;pl.dead=0;pl.a.die=0;pl.a.hit=0;pl.hp=100;pl.kb=null;pl.inv=3;pl.vx=pl.vz=0;pl.at=-1;G.hurt=0;slow=1;bolts=[];if(lv===3)for(const f of foes)if(!f.dead&&!f.seat){f.at=-1;f.wind=f.rush=0;f.cd=2;const d=D2(f,pl)||1;if(d<6)f.kb=[(f.x-pl.x)/d*16,(f.z-pl.z)/d*16]}
  state='play';mood=lv===3?2:lv?1:0;fa=[];show('');btns();hud();sfx('conch');ring([pl.x,pl.y+1,pl.z],4);say(tr('Krishna rises again','கண்ணன் மீண்டும் எழுந்தான்'),2.2)}
const STAR=n=>[1,2,3].map(i=>`<svg class="st ${i<=n?'on':''}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.1.8-5.3 4.9 1.5 7.1L12 17.8 5.7 21.400l1.5-7.1L1.9 9.400l7.1-.8z"/></svg>`).join('');

// ---------- frame ----------
const aim3=(c,g,fv)=>{G.cam=c;G.f=norm(sub(g,c));G.fov=fv};
function camera(dt){const wide=innerWidth/innerHeight,P=wide<1,s=pl.s,u=G.t;
  if(state==='menu'||state==='map'){const a=.30*sin(u*.10),q=[pl.x,pl.y,pl.z],d=(P?4.6:3.7)*s;aim3(add(q,[sin(a+pl.yaw)*d,(1.25+.1*sin(u*.13))*s,cos(a+pl.yaw)*d]),add(q,[0,(P?1.02:1.12)*s,0]),P?.95:.74);const g=W.h(G.cam[0],G.cam[2])+.25;if(G.cam[1]<g)G.cam[1]=g}
  else if(lv===1){const d=P?21:cl(16.5/wide,9.2,15),a=.10*sin(u*.2)+(state==='intro'?.5*sin(run.t*.12+.4):0);if(state==='intro')run.t+=dt;const tg=[0,P?1.9:2.15,-.4];aim3(add(tg,[sin(a)*d,state==='intro'?1.2:2.5,cos(a)*d]),tg,P?1.0:.74)}
  else if(run.lift){const k=ss(0,1,run.rise||0),d=mix(7,P?9:7.6,k),y=W.h(...HILL),a=.10*sin(u*.25);if(state==='won')run.t+=dt;aim3([HILL[0]+sin(a)*d,y+mix(1.2,.95,k),HILL[1]-cos(a)*d],[HILL[0],y+mix(1.6,P?1.8:1.55,k),HILL[1]],P?.95:.80)}
  else if(state==='intro'){run.t+=dt;const a=run.t*.07+[2.6,0,2.9,2.7][lv],c=[[0,W.h(0,-8)+1.4,-8],0,[pl.x,pl.y+1,pl.z],[0,1.5,3]][lv],d=[17,0,8,16][lv];aim3(add(c,[sin(a)*d,[5,0,2.2,5.5][lv],cos(a)*d]),c,.95);G.cam[1]=max(G.cam[1],W.h(G.cam[0],G.cam[2])+1.1)}
  else{const near=state==='play'||state==='pause'?1:.62,D=[10,0,10.5,8.7][lv]*(P?1.3:1)*near;let tx=pl.x,tz=pl.z;if(lv===3&&near===1){let b=null,m=12;for(const f of foes)if(!f.dead&&!f.seat){const d=D2(f,pl);if(d<m){m=d;b=f}}if(b){tx=mix(tx,b.x,.36);tz=mix(tz,b.z,.30)}}
    const F=G.fo&&hypot(G.fo[0]-tx,G.fo[2]-tz)<14?G.fo:[tx,pl.y,tz];G.fo=F;F[0]=damp(F[0],tx,5,dt);F[1]=damp(F[1],W.h(pl.x,pl.z),4,dt);F[2]=damp(F[2],tz,5,dt);const e=cp,sx=sin(cy),cz=cos(cy),c=[F[0]-sx*cos(e)*D,F[1]+sin(e)*D,F[2]-cz*cos(e)*D],ah=(P?.6:1.5)*near;let lo=W.h(c[0],c[2])+1.5;
    // rise smoothly over roofs and the walls of the ring instead of going through them
    for(const[X,Z,q]of W.cols)if(q>2)lo=max(lo,W.h(X,Z)+6.4-3*ss(q*1.35,q*1.35+3,hypot(c[0]-X,c[2]-Z))*2);if(lv===3)lo=max(lo,6.7*ss(20,23.5,hypot(c[0],c[2])));c[1]=max(c[1],lo);aim3(c,[F[0]+sx*ah,F[1]+.7,F[2]+cz*ah],P?.86:.78)}
  G.fc=lv===1?[0,1,0]:run.lift?[HILL[0],pl.y,HILL[1]-2]:[pl.x,pl.y,pl.z];G.hero=state==='intro'||lv===1||run.lift?null:[pl.x,pl.y+.9*s,pl.z]}
function step(rdt){const dt=rdt*slow;G.t+=dt;G.rigid=[];G.trails=[];G.lights=[];G.bill=[];G.shake=max(0,G.shake-rdt*3.2);
  for(const q of timers)q[0]-=rdt;const due=timers.filter(q=>q[0]<=0);timers=timers.filter(q=>q[0]>0);due.forEach(q=>q[1]());
  if(capT>0&&(capT-=rdt)<=0)$('cap').className='';
  if(state==='menu'||state==='map'){pl.a.flute=1;pl.yaw=PI-.25;pl.y=W.h(pl.x,pl.z);pose(pl,dt)}else stepPl(dt);
  for(const f of foes)lv===0?stepGopi(f,dt):stepFoe(f,dt);foes=foes.filter(f=>f.dis<1.05||f===run.boss);for(const f of foes)f.hide=f.dis>=1.05;for(const c of folk)stepFolk(c,dt);if(run.bala)stepBala(run.bala,dt);for(const c of cows){stepCow(c,dt);if(hypot(c.x-G.cam[0],c.z-G.cam[2])<55)drawCow(c)}
  if(state==='play'&&!run.over&&!pl.dead)RULES[lv](dt);if(lv===0){drawPots();drawFan()}if(lv===1)drawSnake();if(lv===2){stepHill(dt);stepBolts(dt)}
  if(run.flash){const[p,s]=run.flash;G.lights.push([p,16,mul([10,8,3],s/.45)]);G.bill.push([p,5*s/.45,[1.8,1.3,.5],0,1,0]);run.flash=s-dt>0?[p,s-dt]:null}
  for(const c of cloths)c.step(pl,dt,W.T.wind*.5);
  // flute: at the lips, or tucked into the belt
  if(pl.W[0]&&!run.lift){const u=pl.a.flute;if(u>.35&&pl.a.mo)G.rigid.push([FLU,qmat(qm(pl.root,qarc([0,0,1],norm([-1,-.10,-.05]))),wpt(pl,add(pl.a.mo,[.05,0,.0])),pl.s*1.05)]);else G.rigid.push([FLU,qmat(qm(pl.root,qm(pl.Q[0],qarc([0,0,1],norm([.45,.85,-.12])))),add(pl.W[0],qr(qm(pl.root,pl.Q[0]),[-.12,.0,.135]),pl.s),pl.s*.95)])}
  const c=G.cam;if(PT.length<420){if(W.k!=='hill'&&Math.random()<dt*14)spark([c[0]+R(12,-12),c[1]+R(3,-1.5),c[2]+R(12,-12)],[R(.2,-.2),R(.1,-.06),R(.2,-.2)],R(5,3),R(.028,.012),mul(W.T.sunC,.22),0,0,.1);
    if(lv===1&&Math.random()<dt*4)spark([R(9,-9),-.4,R(-5,-10)],[R(.2,-.2),.22,0],R(5,3),R(1.4,.8),mul([.12,.30,.17],1-.8*(run.calm||0)/100),1,0,.05);if(lv===1&&state==='play'&&Math.random()<dt*20){const h=HD[R(5)|0];spark([h.x+R(.6,-.6),-.75,h.z-.6],[R(.4,-.4),R(1.3,.4),R(.6)],.7,.10,[.5,.7,.7],0,-3,.5)}}
  guide(dt);stepParts(dt);camera(rdt);G.chars=[pl,...foes,...folk,...(run.bala?[run.bala]:[])];G.cloth=cloths;music();ui()}
// a small flock of butterflies flies ahead of Krishna towards whatever comes next
const FLK=[0,1,2,3,4].map(i=>({p:null,k:i}));let WING=[];
function guide(dt){const p=guide.p;guide.a=damp(guide.a||0,p&&lv!==3&&state==='play'?1:0,4,dt);if(guide.a<.05||!pl.W[2]){for(const b of FLK)b.p=null;return}const g=p||guide.l||[pl.x,pl.y,pl.z];guide.l=g;const dx=g[0]-pl.x,dz=g[2]-pl.z,d=hypot(dx,dz)||1,m=min(d,2.9+.5*sin(G.t*1.7));
  for(const b of FLK){const T=G.t*1.6+b.k*1.9,near=d<4?1:0,tg=[pl.x+dx/d*(m-b.k*.32*(1-near))+sin(T*1.3+b.k)*(.32+.4*near),pl.y+1.25+.30*sin(T*2.1)+b.k*.10,pl.z+dz/d*(m-b.k*.32*(1-near))+cos(T*1.1+b.k*2)*(.32+.4*near)];if(!b.p||len(sub(b.p,tg))>9)b.p=[pl.x,pl.y+1,pl.z];const o=b.p,v=sub(tg,o);b.p=add(o,v,1-exp(-3.4*dt));b.y=(b.y||0)+angd(b.y||0,near?T:atan2(dx,dz)+.5*sin(T*2))*(1-exp(-6*dt));const fl=.25+1.05*abs(sin(G.t*13+b.k*1.7)),q=qm(qY(b.y),qX(-.35));for(const e of[0,1])G.rigid.push([WING[b.k%2*2+e],qmat(qm(q,qZ(e?-fl:fl)),b.p,guide.a*1.15)]);if(Math.random()<dt*5)spark(b.p,[0,-.12,0],.9,.05,[2.4,1.7,.5],0,0,1)}}
const pj=p=>{const v=mm(G.vp||ID,[1,0,0,0,0,1,0,0,0,0,1,0,...p,1]).slice(12);return{x:v[0]/v[3],y:v[1]/v[3],w:v[3],X:(v[0]/v[3]*.5+.5)*innerWidth,Y:(.5-v[1]/v[3]*.5)*innerHeight}};
function ui(){let p=null;if(state==='play'&&!run.over){if(lv===0){const c=pots.filter(q=>q.got===1).length;if(c&&!pots.some(q=>!q.got))p=[0,W.h(0,-37)+2.6,-35];else{let d=1e9;for(const q of pots)if(!q.got){const e=hypot(q.x-pl.x,q.z-pl.z);if(e<d){d=e;p=[q.x,q.y+1,q.z]}}}}
    else if(lv===2&&!run.lift){if(run.lost.some(q=>q.f===1)&&(run.lost.filter(q=>q.f===1).length>=2||!run.lost.some(q=>!q.f)))p=[0,W.h(...HILL)+3.5,HILL[1]-10.5];else{let d=1e9;for(const q of run.lost)if(!q.f){const e=D2(q.o,pl);if(e<d){d=e;p=[q.o.x,W.h(q.o.x,q.o.z)+2.4,q.o.z]}}}}
    else if(lv===3){let d=1e9;for(const f of foes)if(!f.dead&&!f.seat&&f.W.length){const e=D2(f,pl);if(e<d){d=e;p=add(f.W[2],[0,.55*f.s,0])}}}}
  guide.p=p;
  const b=lv===1&&state==='play'&&!run.over&&run.beat,e=$('bt');e.hidden=!b;if(b){const q=add(topOf(b.i),[0,-.12,.55]),v=pj(q),r=cl(min(innerHeight*.095,innerWidth*.09),30,62);e.style.transform=`translate(${v.X}px,${v.Y}px)`;e.style.setProperty('--r',r+'px');$('bto').style.transform=`scale(${max(.55,1+(1-b.u)*2.3)})`;e.classList.toggle('now',b.u>.70)}tips()}
let tipT='';const FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
function tips(){let s='';if(state==='play'&&!run.over){if(lv===0&&!sv.star[0]){if(G.t-run.t0<7)s=FINE?tr('W A S D to walk, drag the mouse to look around. Follow the butterflies and keep out of the dotted fans.','W A S D நடக்க, மவுஸை இழுத்தால் சுற்றிப் பார்க்கலாம். பட்டாம்பூச்சிகளைப் பின்தொடருங்கள், புள்ளி வட்டத்துக்குள் போகாதீர்கள்.'):tr('Left thumb walks, right thumb looks around. Follow the butterflies and keep out of the dotted fans.','இடது பக்கம் நடை, வலது பக்கம் சுற்றிப் பார்க்க. பட்டாம்பூச்சிகளைப் பின்தொடருங்கள், புள்ளி வட்டத்துக்குள் போகாதீர்கள்.');else if(pl.ch>=100&&!run.fluted)s=tr('The flute is ready','குழல் தயார்')}
    else if(lv===1&&run.calm<9)s=FINE?tr('Click the hood when the ring meets the circle, or press Space','வளையம் வட்டத்தைத் தொடும்போது சொடுக்குங்கள், அல்லது Space'):tr('Tap the hood when the ring meets the circle','வளையம் வட்டத்தைத் தொடும்போது தட்டுங்கள்');
    else if(lv===2&&run.lift===2&&run.hold<8)s=FINE?tr('Press A and D to keep the light in the middle','ஒளியை நடுவில் வைக்க A, D அழுத்துங்கள்'):tr('Slide left or right to keep the light in the middle','ஒளியை நடுவில் வைக்க இடது வலதாக இழுங்கள்');
    else if(lv===3&&run.wave===1&&!sv.star[3])s=foes.some(f=>f.at>=0&&f.at<.5&&!f.tg&&D2(f,pl)<4)?tr('Dodge now!','இப்போது விலகுங்கள்!'):tr('Tap the fist again and again','முஷ்டி பொத்தானைத் தொடர்ந்து தட்டுங்கள்')}
  if(s!==tipT){tipT=s;$('tip').textContent=s;$('tip').hidden=!s}}
function hud(){const n=lv===0?3:5,v=lv===0?run.lives:pl.hp/20;$('fe').innerHTML=Array.from({length:n},(_,i)=>`<svg viewBox="0 0 24 34" style="opacity:${mix(.18,1,cl(v-i))}"><use href="#fth"/></svg>`).join('');$('fe').setAttribute('aria-label',tr('Health ','உயிர் ')+Math.round(cl(v/n)*100)+'%');const f=pl.ch>=100;$('as').classList.toggle('rdy',f&&lv===3);$('asr').style.strokeDashoffset=100-pl.ch;$('bwr').style.strokeDashoffset=100-pl.ch;$('bw').classList.toggle('rdy',lv===3||f&&(lv===0||!!run.lift))}
let last=0,fa=[],QL=1,tgtS=1;
function frame(T){requestAnimationFrame(frame);let dt=(T-last)/1e3||0;last=T;if(state==='load'||state==='pause'||state==='ad'||document.hidden)return;
  if(dt<.2){fa.push(dt);if(fa.length>=40){const m=fa.reduce((a,b)=>a+b)/fa.length;fa=[];if(m>.0255&&G.scale>tgtS*.48){G.scale*=m>.04?.78:.88;G.grass=max(.35,G.grass*.85)}else if(m<.0172&&G.scale<tgtS*.98)G.scale=min(tgtS,G.scale*1.05)}}
  step(min(dt,.04));render()}
function fit(){const w=innerWidth,h=innerHeight,d=min(devicePixelRatio||1,2);tgtS=min(d,sqrt((matchMedia('(pointer:coarse)').matches?1.0e6:1.7e6)/(w*h)));G.scale=min(G.scale||tgtS,tgtS);$('turn').hidden=!(w<h&&matchMedia('(pointer:coarse)').matches&&!fit.off&&state==='menu')}

// ---------- input ----------
const stick={id:null,x:0,y:0},lookp={id:null,x:0,y:0,m:0};
const turnCam=(dx,dy)=>{const k=3.0/min(innerWidth,innerHeight*1.6);cy-=dx*k;cp=cl(cp+dy*k,.56,1.22);run.looked=(run.looked||0)+abs(dx)+abs(dy)};
const stkHome=()=>{const s=$('stk');s.className='';s.style.left=s.style.top='';$('nub').style.transform=''};
function release(){inp.x=inp.y=0;inp.jump=0;stick.id=lookp.id=null;stkHome();for(const k in keys)keys[k]=0;}
const mainBtn=()=>{if(state!=='play')return;if(lv===0||run.lift){if(pl.ch>=100)run.fluted=1;playFlute()}else if(lv===3)strike()};
const second=()=>{if(state!=='play')return;if(lv===3)dodge();else inp.jump=1};
cv.addEventListener('pointerdown',e=>{if(state!=='play')return;e.preventDefault();
  if(lv===1){if(!run.beat)return;let b=0,m=1e9;for(let i=0;i<5;i++){const v=pj(add(topOf(i),[0,-.12,.55])),d=hypot(v.X-e.clientX,(v.Y-e.clientY)*.6);if(d<m){m=d;b=i}}tapHood(b);return}
  const lk=()=>{lookp.id=e.pointerId;lookp.x=e.clientX;lookp.y=e.clientY;lookp.m=0};
  if(e.pointerType==='mouse'){if(!run.lift)lk();return}
  if(run.lift||e.clientX<innerWidth*.5){stick.id=e.pointerId;stick.x=e.clientX;stick.y=e.clientY;inp.x=inp.y=0;const s=$('stk');s.className='on';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';$('nub').style.transform=''}else lk()});
addEventListener('pointermove',e=>{if(state!=='play')return;if(e.pointerId===stick.id){const r=52;let x=e.clientX-stick.x,y=e.clientY-stick.y;const l=hypot(x,y);if(l>r){x*=r/l;y*=r/l}inp.x=x/r;inp.y=-y/r;$('nub').style.transform=`translate(${x}px,${y}px)`}else if(e.pointerId===lookp.id){const x=e.clientX-lookp.x,y=e.clientY-lookp.y;lookp.x=e.clientX;lookp.y=e.clientY;lookp.m+=abs(x)+abs(y);turnCam(x,y)}});
const upp=e=>{if(e.pointerId===stick.id){stick.id=null;inp.x=inp.y=0;stkHome()}else if(e.pointerId===lookp.id){lookp.id=null;if(e.pointerType==='mouse'&&lv===3&&lookp.m<6&&e.type==='pointerup')strike()}};
addEventListener('pointerup',upp);addEventListener('pointercancel',upp);
for(const[i,f]of[['bw',mainBtn],['ju',second],['as',()=>{if(state==='play')special()}]])$(i).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();f()});
for(const k of['contextmenu','gesturestart','dblclick'])document.addEventListener(k,e=>e.preventDefault());document.addEventListener('touchmove',e=>{if(state==='play')e.preventDefault()},{passive:false});
const keys={},KM={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r'};
const kd=()=>{inp.x=(keys.r?1:0)-(keys.l?1:0);inp.y=(keys.u?1:0)-(keys.d?1:0);const l=hypot(inp.x,inp.y);if(l>1){inp.x/=l;inp.y/=l}};
addEventListener('keydown',e=>{if(e.code==='Escape'||e.code==='KeyP'){if(state==='play')pause();else if(state==='pause')resume();return}if(state!=='play')return;
  if(lv===1){if(e.repeat)return;if(/^Digit[1-5]$/.test(e.code))tapHood(+e.code[5]-1);else if(e.code==='Space'&&run.beat){e.preventDefault();tapHood(run.beat.i)}return}
  if(KM[e.code]){keys[KM[e.code]]=1;kd();e.preventDefault()}else if(e.repeat)return;else if(e.code==='Space'){second();e.preventDefault()}else if(e.code==='KeyF')mainBtn();else if(e.code==='KeyE')lv===3?special():mainBtn()});
addEventListener('keyup',e=>{if(KM[e.code]){keys[KM[e.code]]=0;kd()}});

// ---------- screens ----------
const show=id=>{for(const s of document.querySelectorAll('.scr'))s.hidden=s.id!==id;$('hud').hidden=state!=='play';document.body.dataset.s=state;document.body.dataset.lv=lv;const b=id&&show.kb&&$(id).querySelector('[data-f]');b&&b.focus({preventScroll:true})};
addEventListener('keydown',()=>show.kb=1,true);addEventListener('pointerdown',()=>show.kb=0,true);
async function full(){try{const d=document.documentElement;if(!document.fullscreenElement&&d.requestFullscreen)await d.requestFullscreen({navigationUI:'hide'})}catch{}try{await screen.orientation?.lock?.('landscape')}catch{}}
function menu(){state='menu';paused=false;slow=1;hush();mood=0;begin(0);foes=[];folk=[];pl.s=.92;pl.hs=1.24;pl.x=-20;pl.z=-22;pl.yaw=PI-.25;cloths=[new Cloth(1,[.165,.335,-.085],9,.74,.068,'#a3221a')];cows=[cow(-21.8,-20.7,{yaw:2.5,k:0,up:1}),calfAt(-18.5,-21.6,{yaw:3.7,k:1,up:1}),cow(-16.5,-17,{yaw:3.9,k:1})];pots=[];$('go').textContent=sv.star[0]?tr('Continue','தொடருங்கள்'):tr('Play','விளையாடு');show('menu');fit()}
function map(){state='map';$('list').innerHTML=CH.map((h,i)=>{const o=i===0||sv.star[i-1]>0;return`<li><button data-i="${i}" ${o?'':'disabled'}><img src="t${i+1}.jpg?v=2" alt="" width="320" height="180"><b>${h.t}</b><small>${o?h.kan:tr('Finish the chapter before this','முந்தைய அத்தியாயத்தை முடியுங்கள்')}</small><span class="ss" role="img" aria-label="${sv.star[i]+tr(' stars',' நட்சத்திரம்')}">${STAR(sv.star[i])}</span></button></li>`}).join('');show('map')}
function intro(i){$('wait').hidden=false;setTimeout(()=>{begin(i);state='intro';mood=0;$('ik').textContent=ch.kan;$('it').textContent=ch.t;$('is').textContent=ch.s;$('ih').textContent=ch.how;show('intro');$('wait').hidden=true;tell(ch.s)},30)}
function start(i){hush();begin(i);run.t0=G.t;state='play';mood=[0,1,1,2][i];show('');sfx('conch');say(ch.t,2);fa=[]}
function pause(){if(state!=='play')return;state='pause';paused=true;release();ac&&ac.suspend();show('pau')}
function resume(){state='play';paused=false;ac&&ac.resume();last=performance.now();show('')}
function ending(){state='end';mood=0;show('fin');tell($('fint').textContent)}
function mute(m){muted=m;if(m)hush();if(ac)mas.gain.setTargetAtTime(m?0:1,ac.currentTime,.03);for(const b of document.querySelectorAll('.snd')){b.setAttribute('aria-pressed',m);b.setAttribute('aria-label',m?tr('Turn sound on','ஒலியை இயக்கு'):tr('Turn sound off','ஒலியை நிறுத்து'))}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;unlock();if(a&&a!=='pause'||b.dataset.i)sfx('tap');if(b.dataset.i)intro(+b.dataset.i);
  else if(a==='go'){full();const i=sv.star.findIndex(x=>!x);intro(i<0?0:i)}else if(a==='map'){if(state!=='menu'&&state!=='map'){paused=false;ac&&ac.resume();menu()}map()}else if(a==='menu')menu();else if(a==='start'){full();start(lv)}else if(a==='again'){paused=false;ac&&ac.resume();start(lv)}else if(a==='next')lv<NC-1?intro(lv+1):ending();else if(a==='ad')watchAd();else if(a==='pause')pause();else if(a==='res')resume();else if(a==='snd')mute(!muted);else if(a==='lang')setLang();else if(a==='full'){document.fullscreenElement?document.exitFullscreen():full()}else if(a==='turn'){fit.off=1;$('turn').hidden=true}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){hush();if(state==='play')pause();else ac&&ac.suspend()}else if(ac&&!paused)ac.resume()});
addEventListener('resize',fit);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();state='load';fail(tr('The phone ran out of graphics memory. Please open the page again.','கிராஃபிக்ஸ் நினைவகம் நிரம்பியது. பக்கத்தை மீண்டும் திறக்கவும்.'))});
const fail=m=>{$('lm').textContent=m;$('load').hidden=false;$('lb').hidden=true};
// loose pieces: serpent coil, rain and the hill itself
function pieces(){for(const c of['#ff9a1c','#28a8d8'])for(const e of[1,-1]){const v=[],ix=[],put=(pts,col)=>{const b=v.length/ST;pts.forEach(([x,z],i)=>v.push(x*e,i?0:.004,z,0,1,0,...hex(col),0,.7,6,1,.55,0));for(let i=1;i<pts.length-1;i++)ix.push(b,b+i,b+i+1)};put([[0,.02],[.06,.13],[.17,.17],[.21,.10],[.14,.01]],'#3a1430');put([[.02,.03],[.07,.12],[.155,.15],[.185,.10],[.13,.025]],c);put([[0,0],[.14,-.01],[.15,-.09],[.09,-.14],[.02,-.08]],'#3a1430');put([[.02,-.01],[.125,-.02],[.13,-.08],[.085,-.12],[.03,-.07]],c);WING.push(mesh(v,ix))}
  const o={v:[],i:[]};tube(o,[[0,0,0],[0,0,.5],[0,0,1]],()=>1,hex('#23483a'),[0,0,.42],14,2);for(let i=0;i<o.v.length;i+=ST){o.v[i+12]=1.6;if(o.v[i+1]<-.35)[o.v[i+6],o.v[i+7],o.v[i+8]]=hex('#8f8440')}SEG=mesh(o.v,o.i);SEG.ink=1;
  const rain=(r0,r1,n)=>{const v=[],ix=[];for(let i=0;i<n;i++){const a=R(TAU),r=sqrt(R(r1*r1,r0*r0)),x=cos(a)*r,z=sin(a)*r,y=R(14),l=R(.7,.35),b=v.length/ST,w=.007+.0006*r,c=[.30,.36,.42];for(const[u,h]of[[-1,0],[1,0],[1,l],[-1,l]])v.push(x-sin(a)*w*u+h*.12,y+h,z+cos(a)*w*u,0,1,0,...c,0,.6,6,1,.35,0);ix.push(b,b+1,b+2,b,b+2,b+3)}return mesh(v,ix)};RAINA=rain(1,11,QL>1?620:380);RAINB=rain(10.6,24,QL>1?1000:600);
  const P=new Props(),n=56,m=26,RR=10.6,g1=hex('#33561f'),g2=hex('#5d7a34'),rk=hex('#7a7062'),rd=hex('#8a7a66'),V=[];
  const surf=(j,i)=>{const a=i/n*TAU,u=j/m,edge=1+.16*(fbm(cos(a)*1.6+4,sin(a)*1.6+4,3)-.5)*2;let r,y;if(u<.36){const k=u/.36;r=k*RR*edge;y=.25*k*k+ (fbm(cos(a)*r*.35+9,sin(a)*r*.35+9,3)-.5)*.8*ss(.12,.4,k)}else{const k=(u-.36)/.64,q=1-k;r=Math.pow(q,.72)*RR*edge*(1+.05*sin(k*PI));y=.25+Math.pow(k,.80)*7.6+(fbm(cos(a)*r*.30+2,sin(a)*r*.30+2,4)-.5)*3.2*sin(min(1,k*1.4)*PI*.75)}return[cos(a)*r,y,sin(a)*r]};
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const p=surf(j,i%n),e=sub(surf(j,(i+1)%n),surf(j,(i+n-1)%n)),f=sub(surf(min(m,j+1),i%n),surf(max(0,j-1),i%n));let N=cross(f,e);if(len(N)<1e-4)N=[0,j?1:-1,0];N=norm(N);if(j/m<.30&&N[1]>0||j/m>.5&&N[1]<0&&j>m-3)N=mul(N,-1);const top=j/m>.36,c=top?lerp3(rk,lerp3(g1,g2,fbm(p[0]*.4+3,p[2]*.4+3,3)),ss(.25,.7,N[1])):lerp3(rd,rk,fbm(p[0]*.6,p[2]*.6,3));P.vtx(p,N,mul(c,1.25),[0,0,.92],2,.6,0);if(i&&j){const q=j*(n+1)+i;P.i.push(q-n-2,q-1,q-n-1,q-n-1,q-1,q)}}
  for(let k=0;k<34;k++){const a=R(TAU),u=mix(.45,.93,R()),j=floor(u*m),i=floor(a/TAU*n),p=surf(j,i),s=R(.75,.35);P.tube([add(p,[0,-.3,0]),add(p,[0,1.2*s,0])],.09*s,'#4a3826');P.lathe(add(p,[0,.8*s,0]),[[0,0],[.75*s,.25*s],[.85*s,.8*s],[.5*s,1.5*s],[0,1.8*s]],k%3?'#33561f':'#48702a',{d:3,n:9,s:.8,ro:.9})}HILLM=P.done()}
async function boot(){if(!gl)return fail(tr('This browser cannot run 3D (WebGL2). Please open the game in an up-to-date Chrome or Safari.','இந்த ப்ரௌசரில் 3D (WebGL2) இயங்கவில்லை. Chrome அல்லது Safari-யின் புதிய பதிப்பில் திறக்கவும்.'));
  const nap=()=>new Promise(r=>setTimeout(r,16)),bar=(f,s)=>{$('lf').style.width=f*100+'%';$('lm').textContent=s;return nap()};
  try{await bar(.06,tr('Light and shadow','ஒளியும் நிழலும்'));const m=matchMedia('(pointer:coarse)').matches;QL=m?1:2;initGL();initParts();pieces();fanMesh();for(let i=0;i<BUILD.length;i++){await bar(.16+i*.17,BUILD[i][0]);SQ=m?(i?1.36:1.16):1;BUILD[i][1]()}await bar(.86,tr('Gokula','கோகுலம்'));fit();G.scale=tgtS;menu();await bar(1,tr('Ready','தயார்'));$('load').hidden=true;last=performance.now();if(!self.TEST)requestAnimationFrame(frame)}catch(e){console.error(e);fail(tr('The game could not start. Please open the page again.','கேமைத் தொடங்க முடியவில்லை. பக்கத்தை மீண்டும் திறந்து பாருங்கள்.'))}}
$('fs').hidden=!document.documentElement.requestFullscreen;
boot();
