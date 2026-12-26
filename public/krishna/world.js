// ---------- landscape ----------
const lat=new Float32Array(65536);{let s=9;for(let i=0;i<65536;i++){s=(s*16807)%2147483647;lat[i]=s/2147483647}}
const vn=(x,z)=>{const i=floor(x),j=floor(z),a=x-i,b=z-j,u=a*a*(3-2*a),v=b*b*(3-2*b),g=(p,q)=>lat[((q&255)<<8)|(p&255)];return mix(mix(g(i,j),g(i+1,j),u),mix(g(i,j+1),g(i+1,j+1),u),v)};
const fbm=(x,z,o=4)=>{let s=0,a=.5,t=0;for(let i=0;i<o;i++){s+=a*vn(x,z);t+=a;x=x*2.03+17;z=z*2.03+31;a*=.5}return s/t};
const THEME={
 yaga:{sun:[-.62,.40,.68],sunC:[4.3,2.9,1.55],zen:[.13,.34,.78],hor:[.80,.70,.56],gnd:[.09,.075,.04],fog:.0095,amb:.72,cl:.36,cc:[.95,.86,.80],g1:'#3f5522',g2:'#66702f',d1:'#6d4c30',d2:'#8a6844',rk:'#77706a',exp:.80,sat:1.04,tint:[1.03,1,.95],ray:.30,wet:0,wind:1,blade:'#5f7a2c'},
 vana:{sun:[.45,.74,.35],sunC:[4.2,3.7,2.7],zen:[.09,.24,.50],hor:[.44,.56,.56],gnd:[.06,.075,.035],fog:.0125,amb:.74,cl:.55,cc:[.86,.88,.90],g1:'#33591d',g2:'#5f7f2a',d1:'#5a4028',d2:'#7a5a38',rk:'#7f8078',exp:.86,sat:1.06,tint:[.98,1.01,1],ray:.34,wet:.25,wind:.8,blade:'#48702a'},
 lanka:{sun:[.80,.25,.55],sunC:[5.0,2.35,1.05],zen:[.14,.15,.27],hor:[.62,.27,.13],gnd:[.09,.06,.05],fog:.0085,amb:1.0,cl:.72,cc:[.20,.12,.12],g1:'#4a3a22',g2:'#5a4526',d1:'#4a3428',d2:'#6a4c38',rk:'#5a4c46',exp:.92,sat:.98,tint:[1.05,.98,.95],ray:.34,wet:.5,wind:1.6,blade:'#6a5528'}};
Object.assign(THEME,{
 gokul:{sun:[-.55,.62,.55],sunC:[2.75,2.35,1.65],zen:[.16,.50,.86],hor:[.86,.84,.66],gnd:[.09,.08,.045],fog:.0080,amb:.80,cl:.38,cc:[.96,.92,.88],g1:'#4f8f34',g2:'#78ab3c',d1:'#b87f4a',d2:'#cb9660',rk:'#80786e',exp:.74,sat:1.22,tint:[1.03,1,.94],ray:.10,wet:0,wind:.8,blade:'#5f8a2c'},
 pool:{sun:[.55,.60,.55],sunC:[3.0,2.9,2.5],zen:[.05,.13,.24],hor:[.26,.40,.44],gnd:[.06,.08,.06],fog:.0095,amb:1.15,cl:.70,cc:[.30,.36,.40],g1:'#2f7a4a',g2:'#5a9a4a',d1:'#8a7a50',d2:'#a8966a',rk:'#4d564f',exp:.98,sat:1.22,tint:[.98,1.01,1.02],ray:.10,wet:.4,wind:1.1,blade:'#33602e'},
 hill:{sun:[-.45,.70,-.40],sunC:[1.5,1.75,2.2],zen:[.07,.10,.17],hor:[.24,.29,.36],gnd:[.05,.06,.05],fog:.0075,amb:1.0,cl:.95,cc:[.26,.29,.35],g1:'#2f6a42',g2:'#4a8a46',d1:'#5f4a3a',d2:'#78604a',rk:'#5c615f',exp:1.10,sat:1.12,tint:[.96,1,1.06],ray:.10,wet:.9,wind:2.4,blade:'#3a6030'},
 arena:{sun:[.60,.55,.45],sunC:[2.5,2.05,1.45],zen:[.16,.30,.62],hor:[.84,.66,.46],gnd:[.11,.085,.055],fog:.0065,amb:.85,cl:.35,cc:[.98,.86,.74],g1:'#c08a52',g2:'#c89458',d1:'#c48a50',d2:'#d29c62',rk:'#8a7460',exp:.62,sat:1.22,tint:[1.04,1,.95],ray:.08,wet:0,wind:1.2,blade:'#8a7a40'}});
const HUTS=[[-13,-10,2.7,1],[12,-12,-2.7,.95],[-23,7,2.4,1],[21,8,-2.5,1],[0,7,PI,1.05],[-11,24,2.8,.95],[12,25,-2.8,1],[-30,-15,2.5,.9],[31,-9,-2.6,.9]];
// what each place is made of: where grass, trees and rocks may stand, and its buildings
const KW={
 gokul:{clear:(x,z,r)=>{let m=9;for(const[a,b]of HUTS)m=min(m,hypot(x-a,z-b));return ss(4.2,7,m)*ss(1.2,3,abs(x-4*sin(z*.09)))*ss(3,6,hypot(x,z+33))},tree:(x,z,r)=>{if(hypot(x,z+36)<4||r>42)return r>42||0;for(const[a,b]of HUTS)if(hypot(x-a,z-b)<9)return 0;return r>30&&hypot(x,z+33)>9||rnd()<.05},rock:(x,z,r)=>r>40,birds:1,
  props(P,o,h){for(const[x,z,ry,s]of HUTS){hut(P,x,z,ry,h,s);o.cols.push([x,z,2.35*s]);for(let i=0;i<5;i++){const a=ry+1.2+i*.25,X=x+sin(a)*4.6,Z=z+cos(a)*4.6;P.tube([[X,h(X,Z)-.2,Z],[X,h(X,Z)+.8,Z]],.05,'#6b4a2c')}}
   // haystacks, a well and a shrine of tulsi
   for(const[x,z,s]of[[-5,-14,1],[24,-3,1.1],[-18,16,1],[5,18,.9],[-29,-4,1.1]]){const y=h(x,z)-.1;P.lathe([x,y,z],[[1.35*s,0],[1.45*s,.7*s],[1.0*s,1.6*s],[.35*s,2.3*s],[0,2.5*s]],'#c9a545',{d:3,s:1.2,n:20});o.cols.push([x,z,1.4*s])}
   {const x=3,z=-7,y=h(x,z);P.lathe([x,y-.1,z],[[1.15,0],[1.15,.85],[1.25,.9],[1.25,1.0],[.95,1.0],[.95,.2]],'#8a7a6a',{d:2,s:1,n:22});for(const e of[-1,1])P.tube([[x+e*1.1,y,z],[x+e*1.1,y+2.3,z]],.07,'#5c4128');P.tube([[x-1.25,y+2.25,z],[x+1.25,y+2.25,z]],.06,'#5c4128');o.cols.push([x,z,1.3])}
   {const x=0,z=-1.5,y=h(x,z);P.box([x,y+.45,z],[1.1,1.0,1.1],'#b8644a',{tp:.8,d:5});P.box([x,y+.98,z],[1.0,.10,1.0],'#e8c07a',{d:5});o.cols.push([x,z,.8])}
   // the friends' tree
   {const x=0,z=-37,y=h(x,z);P.lathe([x,y-.1,z],[[2.6,0],[2.6,.45],[2.3,.55],[0,.55]],'#8d7a62',{d:2,n:26});o.cols.push([x,z,2.5])}
   for(const[x,z]of[[-3,-24],[3,-24]]){const b=h(x,z);P.tube([[x,b-.2,z],[x,b+3.2,z]],.09,'#6b4a2c')}const L=[];for(let i=0;i<=10;i++)L.push([mix(-3,3,i/10),h(0,-24)+3.1-.5*sin(i/10*PI),-24]);P.tube(L,.05,'#e07a1a',{d:3,s:6});L.forEach((q,i)=>{if(i%2)P.lathe(add(q,[0,-.36,0]),[[0,0],[.08,.06],[.02,.32]],'#f0a020',{d:4,n:6})})}},
 pool:{clear:(x,z,r)=>ss(20,25,r),tree:(x,z,r)=>r>25&&!(z>8&&abs(x)<9&&r<44),rock:(x,z,r)=>r>19,
  props(P,o,h){for(let i=0;i<26;i++){const a=i*2.4,r=8+(i%7)*1.6,x=cos(a)*r,z=sin(a)*r-3;if(z>3)continue;P.lathe([x,-.83,z],[[0,.02],[.55,.0],[.62,.03]],'#2f6a3a',{d:4,n:12});if(i%3===0)P.lathe([x,-.80,z],[[.05,0],[.20,.12],[.12,.30],[0,.32]],'#e88ab0',{d:4,n:8})}}},
 hill:{dry:1,clear:(x,z,r)=>ss(2,9,hypot(x,z-26)-9)*.9+.1,tree:(x,z,r)=>r>44||(r>14&&hypot(x,z-26)>24&&rnd()<.10),rock:(x,z,r)=>r>12&&hypot(x,z-26)>20,
  props(P,o,h){for(const[x,z,ry]of[[-24,-22,.8],[22,-26,-.7]]){hut(P,x,z,ry,h,1);o.cols.push([x,z,2.4])}}},
 arena:{dry:1,clear:()=>0,tree:()=>0,rock:()=>0,
  props(P,o,h){const c1='#b08458',c2='#8f6440',n=36;for(let i=0;i<n;i++){const a=i/n*TAU,x=sin(a)*25,z=cos(a)*25,y=h(x,z);P.box([x,y+1.6,z],[4.5,3.6,1.1],i%2?c1:'#a87c50',{ry:a,d:5,s:.6});P.box([x,y+3.5,z],[4.7,.25,1.4],'#d8a85a',{ry:a,d:5,s:.6});const X=sin(a)*28,Z=cos(a)*28;P.box([X,y+3.4,Z],[5.1,3.4,2.2],c2,{ry:a,d:5,s:.4});P.box([X,y+5.2,Z],[5.2,.3,2.6],'#d8a85a',{ry:a,d:5,s:.6});
    if(i%3===0){P.lathe([sin(a)*24.1,y,cos(a)*24.1],[[.50,0],[.50,.25],[.32,.4],[.28,4.2],[.42,4.5],[.50,4.7],[.50,4.95],[0,5.0]],'#c89a62',{d:5,n:14});const t=[sin(a)*24.1,y+5,cos(a)*24.1];P.tube([t,add(t,[0,3,0])],.05,'#5c4128');const C=hex(i%2?'#b3231c':'#d08a20'),b=P.v.length/ST;for(let u=0;u<=6;u++)for(const w of[0,1]){P.vtx(add(t,[u*.24,2.9-w*.95*(1-u*.07),.10*sin(u*1.3+i)]),[0,0,1],mul(C,.85),[0,0,.8],4,1,0);if(u&&w){const q=b+u*2+1;P.i.push(q-3,q-2,q,q-3,q,q-1)}}}}
   for(const[x,z,s,r,m]of[[0,52,7,0,6],[-22,48,5,.3,5],[22,48,5,-.3,5],[-50,20,4.5,1.2,5],[50,20,4.5,-1.2,5]])gopura(P,x,z,h(x,z)-1,s,r,m);
   // Kamsa's seat
   P.box([0,h(0,21)+.5,21],[7,1.2,4],'#8f6440',{d:5});P.box([0,h(0,21)+1.9,22.2],[1.8,1.8,.4],'#d8a040',{m:'gold',ro:.35,d:0});P.box([0,h(0,21)+1.35,21.4],[1.8,.5,1.4],'#9a1c24',{d:3});o.cols.push([0,21.6,3.3])}}};
const PATHS={vana:[[0,-62],[-6,-44],[8,-28],[2,-10],[-12,4],[-6,20],[12,30],[10,46],[0,62]]};
function pathD(x,z,P){let m=99;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],dx=b[0]-a[0],dz=b[1]-a[1],t=cl(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz));m=min(m,hypot(x-a[0]-dx*t,z-a[1]-dz*t))}return m}
let W=null; // current world
function heightFn(k){const riv=(x,z)=>{const c=(k==='yaga'?34:-38)+7*sin(z*.045)+3*sin(z*.11);return abs(x-c)};
  if(k==='gokul')return(x,z)=>{const r=hypot(x,z);let h=(fbm(x*.05,z*.05)-.45)*1.1*ss(4,20,r)+ss(48,98,r)*(fbm(x*.028+3,z*.028,4)*20-3);if(h<0)h*=.4;const w=abs(x-48-6*sin(z*.05));return mix(-1.7,h,ss(3.5,11,w))};
  if(k==='pool')return(x,z)=>{const r=hypot(x,z*1.05);return mix(-3.2,(fbm(x*.06+5,z*.06,4)-.2)*3.2+ss(40,95,r)*(fbm(x*.03,z*.03,4)*18),ss(15,24,r+3*vn(x*.12,z*.12)))};
  if(k==='hill')return(x,z)=>{const r=hypot(x,z);return(fbm(x*.05+2,z*.05,4)-.45)*1.6*ss(3,14,min(r,hypot(x,z-26)*.9))+ss(50,96,r)*(fbm(x*.028+6,z*.028,4)*20)};
  if(k==='arena')return(x,z)=>{const r=hypot(x,z);return ss(34,96,r)*(fbm(x*.03+2,z*.03,4)*9)};
  if(k==='lanka')return(x,z)=>{const r=hypot(x,z);return(fbm(x*.09+5,z*.09,4)-.5)*1.5*ss(3,16,r)+ss(52,95,r)*(fbm(x*.03,z*.03,4)*16)};
  if(k==='yaga')return(x,z)=>{const r=hypot(x,z);let h=(fbm(x*.07,z*.07)-.45)*1.7*ss(9,26,r)+ss(44,98,r)*(fbm(x*.028+3,z*.028,4)*22-3);if(h<0)h*=.3;const w=riv(x,z);return mix(-1.7,h,ss(3.5,11,w))};
  return(x,z)=>{const r=hypot(x,z);const p=pathD(x+3*vn(x*.12,z*.12)-1.5,z,PATHS.vana);let h=(fbm(x*.055+9,z*.055)-.45)*5.2;h=mix(h*.35,h,ss(1.5,8,p));if(h<0)h*=.22;h+=ss(56,98,r)*(fbm(x*.03+3,z*.03,4)*20);const w=riv(x,z);return mix(-1.7,h,ss(3.5,11,w))}}
const BR={yaga:8.5,vana:0,lanka:11};
function genTree(o){const tr={v:[],i:[]},lf={v:[],i:[]},ends=[],bc=hex(o.bark);
  const grow=(p,d,L,r,lv)=>{const n=lv?4:7,P=[p];let q=p,e=d;for(let i=0;i<n;i++){e=norm(add(e,[rnd(.5,-.5)*o.tw,lv?.10*o.up:0,rnd(.5,-.5)*o.tw]));q=add(q,e,L/n);P.push(q)}
    tube(tr,P,t=>lv?r*(1-t*.62):r*(1-t*.45)*(1+.9*exp(-t*13)),bc,[1,0,.92],lv?max(4,6-lv):9,o.det||1);
    if(lv>=o.lv){ends.push([q,e]);if(o.more)ends.push([lerp3(P[2],P[3],rnd()),e]);return}
    const k=lv?3:o.br;for(let i=0;i<k;i++){const t=lv?mix(.45,1,(i+1)/k):mix(o.st,1,(i+.8)/k),j=min(n-1,floor(t*n)),s=lerp3(P[j],P[j+1],cl(t*n-j)),a=i*2.4+rnd(.7),sp=o.sp*(lv?1:mix(1.2,.6,t));const x=norm(cross(e,[.3,1,.2])),y=cross(e,x),dd=norm(add(add(mul(e,cos(sp)),x,sin(sp)*cos(a)),y,sin(sp)*sin(a)));grow(s,dd,L*(lv?.62:o.bl)*rnd(1.1,.85),r*(lv?.55:.42),lv+1)}
    if(!lv)ends.push([q,e])};
  grow([0,-.25,0],[0,1,0],o.h,o.r,0);
  let c=[0,0,0];for(const e of ends)c=add(c,e[0],1/ends.length);
  if(o.leaf)for(const[p]of ends)for(let i=0;i<o.leaf;i++){const s=o.ls*rnd(1.2,.8),q=add(p,[rnd(1,-1)*o.lr,rnd(.8,-.55)*o.lr,rnd(1,-1)*o.lr]),a=rnd(TAU),t=rnd(.75,-.75);let x=[cos(a),rnd(.5,-.5),sin(a)];x=norm(x);let y=norm([-sin(a)*sin(t),cos(t),cos(a)*sin(t)]);y=norm(sub(y,mul(x,dot(x,y))));const n=norm(add(sub(q,c),[0,1.2,0])),b=lf.v.length/ST,dk=cl(.42+.6*len(sub(q,c))/o.cr,.35,1),lc=mul(hex(o.lc),rnd(1.12,.86));
    for(const[u,v]of[[-1,-1],[1,-1],[1,1],[-1,1]])lf.v.push(...add(add(q,x,u*s),y,v*s),...n,...lc,0,.6,(u+1)/2,(v+1)/2,1,dk);lf.i.push(b,b+1,b+2,b,b+2,b+3)}
  return{tr:inst(mesh(tr.v,tr.i)),lf:o.leaf?inst(mesh(lf.v,lf.i)):null}}
function genRock(sd_,col){const v=[],ix=[],n=14,m=20;for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){const a=i%m/m*TAU,b=j/n*PI;let d=[sin(b)*cos(a),cos(b),sin(b)*sin(a)];let r=.62+.75*(fbm(d[0]*1.6+sd_+20,d[1]*1.6+d[2]*1.3+20,3))+.0;for(const q of[[.6,.5,.6],[-.7,.3,.5],[.1,.8,-.6],[.5,-.1,-.85],[-.6,.2,-.7],[.9,.1,.1]]){const e=dot(d,norm(q));if(e*r>.72)r=.72/e}v.push([d[0]*r,d[1]*r*.75,d[2]*r])}
  for(let j=0;j<n;j++)for(let i=0;i<m;i++){const a=j*(m+1)+i;ix.push(a,a+1,a+m+1,a+1,a+m+2,a+m+1)}const N=v.map(()=>[0,0,0]);for(let i=0;i<ix.length;i+=3){const[a,b,c]=[ix[i],ix[i+1],ix[i+2]],q=cross(sub(v[b],v[a]),sub(v[c],v[a]));for(const k of[a,b,c])N[k]=add(N[k],q)}
  for(let j=0;j<=n;j++){const a=j*(m+1),b=a+m,s=add(N[a],N[b]);N[a]=N[b]=s}const o=[];v.forEach((p,i)=>o.push(...p,...norm(dot(N[i],p)<0?mul(N[i],-1):N[i]),...col,0,.88,2,1,0,0));return inst(mesh(o,ix))}
// static set dressing
class Props{constructor(){this.v=[];this.i=[]}
  vtx(p,n,c,m,d,s,g){this.v.push(...p,...n,...c,m[1],m[2],d,s,g,0)}
  box(c,s,col,o={}){const q=o.ry?qY(o.ry):[0,0,0,1],Q=o.q||q,C=hex(col),m=MAT[o.m||'skin'];for(let a=0;a<3;a++)for(const g of[-1,1]){const n=[0,0,0];n[a]=g;const u=[0,0,0],w=[0,0,0];u[(a+1)%3]=1;w[(a+2)%3]=1;const b=this.v.length/ST;for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const k=o.tp&&true;const l=[0,1,2].map(t=>(n[t]+u[t]*i+w[t]*j)*s[t]/2);if(k&&l[1]>0){l[0]*=o.tp;l[2]*=o.tp}this.vtx(add(c,qr(Q,l)),qr(Q,n),C,[0,m[1],o.ro??m[2]+.3],o.d??5,o.s??1,o.g||0)}g>0?this.i.push(b,b+1,b+2,b,b+2,b+3):this.i.push(b,b+2,b+1,b,b+3,b+2)}return this}
  lathe(c,P,col,o={}){const C=hex(col),m=MAT[o.m||'skin'],n=o.n||18,b=this.v.length/ST,Q=o.q||[0,0,0,1];P.forEach((p,i)=>{const a=P[max(i-1,0)],e=P[min(i+1,P.length-1)],t=norm([e[1]-a[1],-(e[0]-a[0]),0]);for(let k=0;k<=n;k++){const w=k/n*TAU,cc=cos(w),s=sin(w);this.vtx(add(c,qr(Q,[p[0]*cc,p[1],p[0]*s])),qr(Q,[t[0]*cc,t[1],t[0]*s]),C,[0,m[1],o.ro??m[2]+.2],o.d??5,o.s??1,o.g||0);if(i&&k){const q=b+i*(n+1)+k;this.i.push(q-1,q,q-n-2,q,q-n-1,q-n-2)}}});return this}
  tube(P,r,col,o={}){const t={v:[],i:[]};tube(t,P,typeof r==='function'?r:()=>r,hex(col),[0,MAT[o.m||'skin'][1],o.ro??.85],o.n||8,o.d??1);const b=this.v.length/ST;for(let i=0;i<t.v.length;i++)this.v.push(t.v[i]);for(const i of t.i)this.i.push(i+b);return this}
  done(){return mesh(this.v,this.i)}}
function hut(P,x,z,ry,h,s=1){const y=h(x,z)-.1;P.lathe([x,y,z],[[2.05*s,0],[2.05*s,2.1*s]],'#8d6a46',{d:5,s:.6});P.lathe([x,y,z],[[2.9*s,1.75*s],[2.86*s,1.86*s],[1.5*s,3.2*s],[.12,4.5*s],[0,4.6*s]],'#a88a50',{d:3,s:1,n:26});for(let i=0;i<9;i++){const a=i/9*TAU;P.tube([[x+cos(a)*2.55*s,y,z+sin(a)*2.55*s],[x+cos(a)*2.55*s,y+2.05*s,z+sin(a)*2.55*s]],.07,'#5c4128')}P.box([x+sin(ry)*2.02*s,y+.95*s,z+cos(ry)*2.02*s],[.95*s,1.7*s,.12],'#1a120c',{ry});P.box([x+sin(ry)*2.06*s,y+1.84*s,z+cos(ry)*2.06*s],[1.25*s,.12,.14],'#6a4526',{ry,d:1})}
function gopura(P,x,z,y,s,ry,n=6){const c='#7a5a3a';for(let i=0;i<n;i++){const k=1-i/n*.72;P.box([x,y+s*(i*.62+.31),z],[s*2.1*k,s*.62,s*1.25*k],i%2?'#8a6a40':c,{ry,tp:.93,d:5,s:.5});P.box([x,y+s*(i*.62+.58),z],[s*2.25*k,s*.08,s*1.4*k],'#d79a34',{ry,m:'gold',ro:.35,d:0});for(let j=-2;j<=2;j++){const a=qr(qY(ry),[j*s*.36*k,0,-s*.632*k]);P.box([x+a[0],y+s*(i*.62+.28),z+a[2]],[s*.13*k,s*.27,s*.05],'#ffb050',{ry,d:6,g:5})}}P.lathe([x,y+s*n*.62,z],[[s*.34,0],[s*.38,s*.14],[s*.16,s*.42],[s*.05,s*.62],[0,s*.8]],'#e0a53a',{m:'gold',ro:.3,d:0,n:12})}
function makeWorld(k,q){if(W)for(const m of W.own)free(m);seed={gokul:77,pool:313,hill:991,arena:55}[k];const T=THEME[k],h=heightFn(k),own=[],o={k,T,h,own,trees:[],rocks:[],cols:[],fires:[],smokes:[]};
  // height + ground cover map
  const n=256,hm=new Float32Array(n*n*4),occ=[];
  const cfg=KW[k];o.birds=cfg.birds;const clear=(x,z)=>{const r=hypot(x,z);if(cfg)return cfg.clear(x,z,r);if(k==='vana'){const d=pathD(x+3*vn(x*.12,z*.12)-1.5,z,PATHS.vana);return ss(.9,2.6,d)*(1-(1-ss(4,8,hypot(x-0,z-62)))*.9)}if(k==='yaga')return min(ss(5.0,12.5,r+4*vn(x*.3,z*.3)-2),ss(1.0,2.4,abs(x-3*sin(z*.09))+(z>0?9:0)));return ss(.62,.78,vn(x*.16+4,z*.16))*ss(5,14,r)};
  // trees
  const tryT=(x,z,t,s)=>{if(h(x,z)<-.35)return;for(const a of o.trees)if((a.x-x)**2+(a.z-z)**2<(a.s+s)**2*(t==='bush'||a.t==='bush'?.8:3.4))return;o.trees.push({x,z,y:h(x,z)-.12,s,t,r:rnd(TAU),c:rnd(1,-.4)})};
  if(k!=='lanka'){for(let i=0;i<2600&&o.trees.length<(q>1?330:205);i++){const a=rnd(TAU),r=sqrt(rnd())*96,x=cos(a)*r,z=sin(a)*r;if(cfg&&!cfg.tree(x,z,r))continue;if(k==='vana'&&(pathD(x,z,PATHS.vana)<3.6||hypot(x,z-62)<9))continue;const w=rnd();tryT(x,z,w<.42?'a':w<.72?'b':'bush',w<.72?rnd(1.25,.8):rnd(1.3,.7))}}
  else for(let i=0;i<300&&o.trees.length<34;i++){const a=rnd(TAU),r=mix(20,80,rnd());tryT(cos(a)*r,sin(a)*r,'dead',rnd(1.1,.6))}
  o.T3=k==='lanka'?{dead:genTree({h:5,r:.30,lv:2,br:5,st:.35,bl:.62,sp:.85,tw:.75,up:.5,bark:'#2c211b'})}:{a:genTree({h:6.8,r:.40,lv:2,br:7,st:.42,bl:.60,sp:1.0,tw:.42,up:1,bark:'#6b543c',leaf:q>1?15:11,ls:.92,lr:1.45,cr:4.6,lc:'#76863f'}),b:genTree({h:10.5,r:.33,lv:2,br:8,st:.40,bl:.33,sp:1.05,tw:.22,up:.7,bark:'#75624c',leaf:q>1?13:10,ls:.86,lr:1.2,cr:4.6,lc:'#64803c'}),bush:genTree({h:.5,r:.05,lv:1,br:6,st:.1,bl:1.5,sp:.9,tw:.6,up:.4,bark:'#4a3a28',leaf:4,ls:.46,lr:.42,cr:1.1,lc:'#6f8a3a',more:1,x:0})};
  for(const t of Object.values(o.T3)){own.push(t.tr);t.lf&&own.push(t.lf)}
  for(const t of o.trees){const R0={a:.52,b:.42,dead:.36,bush:0}[t.t]*t.s;if(R0&&hypot(t.x,t.z)<80)o.cols.push([t.x,t.z,R0]);occ.push([t.x,t.z,{a:4.2,b:3.4,dead:1,bush:1.3}[t.t]*t.s])}
  // rocks
  for(let i=0;i<(k==='lanka'?90:70);i++){const a=rnd(TAU),r=mix(k==='lanka'?13:15,86,sqrt(rnd())),x=cos(a)*r,z=sin(a)*r,s=rnd()<.16?rnd(2.6,1.3):rnd(.8,.22);if(cfg&&!cfg.rock(x,z,r))continue;o.rocks.push([x,h(x,z)-s*.18,z,s,rnd(TAU),0,0,0,floor(rnd(3))]);if(s>.7)o.cols.push([x,z,s*.8])}
  o.R3=[0,1,2].map(i=>genRock(i*7.3,mul(hex(T.rk),.75)));own.push(...o.R3);o.R3.forEach((m,i)=>setInst(m,o.rocks.filter(r=>r[8]===i).flatMap(r=>r.slice(0,8))));
  // props
  const P=new Props();
  if(k==='yaga'){const y=h(0,0);o.altar=[0,y+.62,0];for(const[s,a,b,c]of[[2.9,-.2,.18,'#9c5a3c'],[2.35,.18,.40,'#a8643f'],[1.85,.40,.62,'#9c5236']])for(const[i,j,l,w]of[[0,1,s,.34],[0,-1,s,.34],[1,0,.34,s-.68],[-1,0,.34,s-.68]])P.box([i*(s/2-.17),y+(a+b)/2,j*(s/2-.17)],[l,b-a,w],c,{d:5,s:.8});P.box([0,y+.22,0],[1.6,.1,1.6],'#1a0f0a',{d:6,g:.6});
    for(let i=0;i<7;i++){const a=i*.9;P.tube([[cos(a)*.62,y+.38,sin(a)*.62],[-cos(a+.3)*.3,y+.72+.03*i,-sin(a+.3)*.3]],.065,'#2a1a12')}o.cols.push([0,0,1.75]);
    for(const[x,z]of[[1.9,1.9],[-1.9,1.9],[1.9,-1.9],[-1.9,-1.9]]){P.lathe([x,h(x,z),z],[[.10,0],[.21,.06],[.25,.20],[.17,.34],[.10,.38],[.15,.44],[.13,.45]],'#d8a040',{m:'gold',ro:.3,d:0});P.lathe([x,h(x,z)+.5,z],[[0,-.1],[.10,-.02],[.09,.08],[0,.16]],'#7a5a30',{d:3})}
    for(let i=0;i<4;i++){const a=i*PI/2+.785,x=cos(a)*4.9,z=sin(a)*4.9,b=h(x,z);P.tube([[x,b-.2,z],[x,b+3.1,z]],.085,'#6b4a2c');P.lathe([x,b+3.1,z],[[.13,0],[.15,.1],[.05,.24],[0,.3]],'#e0a53a',{m:'gold',d:0,ro:.3});o.cols.push([x,z,.15])}
    for(let i=0;i<4;i++){const a=i*PI/2+.785,b=a+PI/2,A=[cos(a)*4.9,0,sin(a)*4.9],B=[cos(b)*4.9,0,sin(b)*4.9];const L=[];for(let t=0;t<=10;t++){const u=t/10,q=lerp3(A,B,u);q[1]=h(q[0],q[2])+3.0-.55*sin(u*PI);L.push(q)}P.tube(L,.05,'#e07a1a',{d:3,s:6});L.forEach((q,t)=>{if(t%2)P.lathe(add(q,[0,-.36,0]),[[0,0],[.075,.06],[.02,.32]],t%4===1?'#f0a020':'#b8321a',{d:4,n:6})})}
    hut(P,-13,-11,.9,h);hut(P,12.5,-13,-.8,h,.9);o.cols.push([-13,-11,2.4],[12.5,-13,2.2]);o.fires.push({p:[0,y+.62,0],s:1.25,l:9})}
  if(k==='vana'){hut(P,0,66,PI,h,1.05);o.cols.push([0,66,2.5]);const hy=h(3.4,62.5);P.lathe([3.4,hy,62.5],[[.28,0],[.3,.5],[.42,.56],[.42,.72],[.2,.74]],'#8d6a46',{d:5});for(let i=0;i<10;i++){const a=PI+.5+i/9*(TAU-1),x=cos(a+PI/2)*7,z=64+sin(a+PI/2)*7;P.tube([[x,h(x,z)-.2,z],[x+.05,h(x,z)+1.0,z]],.06,'#5c4128')}
    o.lot=[[7,-29],[-19,-22],[17,-4],[-15,6],[-22,27],[15,33],[9,50]].map(([x,z])=>{let X=x,Z=z;return[X,h(X,Z),Z]})}
  if(k==='lanka'){for(const[x,z,s,r]of[[-6,98,9,0],[-34,92,6,.2],[24,95,7,-.2],[50,84,5.5,-.5],[-60,78,5,.6],[8,112,12,0]])gopura(P,x,z,h(x,z)-2,s,r);for(let i=-9;i<=9;i++){const a=i*.115,x=sin(a)*80,z=cos(a)*80;P.box([x,h(x,z)+1.5,z],[9.6,9,2.2],'#5a4232',{ry:a,d:5,s:.4});for(let j=-2;j<=2;j++){const q=qr(qY(a),[j*1.9,0,0]);P.box([x+q[0],h(x,z)+6.5,z+q[2]],[1.1,1.1,2.2],'#5a4232',{ry:a,d:5,s:.4})}}
    for(let i=0;i<16;i++){const a=rnd(TAU),r=rnd(46,15),x=cos(a)*r,z=sin(a)*r,y=h(x,z),l=rnd(.35,-.35),t=[x+l*3.4,y+3.4,z+rnd(.3,-.3)*3.4];P.tube([[x,y-.3,z],t],.045,'#3a2616');const c=i%2?'#8a1a14':'#d08a20',b=P.v.length/ST;for(let u=0;u<=6;u++)for(const w of[0,1]){P.vtx(add(t,[u*.22,-.1-w*.95*(1-u*.07)-.03*u*u*.4,.10*sin(u*1.3+i)]),[.1*cos(u*1.3+i),0,1],mul(hex(c),.8),[0,0,.8],4,1,0);if(u&&w){const q=b+u*2+1;P.i.push(q-3,q-2,q,q-3,q,q-1)}}}
    for(let i=0;i<9;i++){const a=i*2.4+.5,r=14+i*3.1,x=cos(a)*r,z=sin(a)*r,y=h(x,z);if(i%3===0){for(const e of[-.8,.8]){const w=[];for(let t=0;t<=20;t++)w.push([x+e,y+.55+.75*sin(t/20*TAU),z+.75*cos(t/20*TAU)]);P.tube(w,.07,'#4a2f1a');for(let t=0;t<4;t++)P.tube([[x+e,y+.55+.7*sin(t*PI/4),z+.7*cos(t*PI/4)],[x+e,y+.55-.7*sin(t*PI/4),z-.7*cos(t*PI/4)]],.035,'#4a2f1a')}P.box([x,y+.85,z],[1.4,.5,1.7],'#5a3018',{q:qX(.35),d:1});P.box([x,y+1.25,z-.6],[1.5,.5,.1],'#c08a2c',{m:'gold',q:qX(.35),d:5});o.cols.push([x,z,1.3])}
      if(i%2===0){o.fires.push({p:[x+1.3,h(x+1.3,z+.5),z+.5],s:.95+rnd(.5),l:5});for(let t=0;t<4;t++)P.tube([[x+1.3+cos(t*1.6)*.7,h(x+1.3,z+.5)+.03,z+.5+sin(t*1.6)*.7],[x+1.3-cos(t*1.6)*.25,h(x+1.3,z+.5)+.38,z+.5-sin(t*1.6)*.25]],.075,'#17100c')}else o.smokes.push([x,y,z])}}
  cfg.props(P,o,h);o.props=P.done();own.push(o.props);
  // ambient occlusion under crowns
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=((i+.5)/n-.5)*200,z=((j+.5)/n-.5)*200,q=(j*n+i)*4;const y=h(x,z);let ao=1;hm[q]=y;hm[q+1]=clear(x,z)*ss(-.35,.1,y);hm[q+3]=ao}
  for(const[x,z,r]of occ){const c=(x/200+.5)*n,d=(z/200+.5)*n,g=r/200*n;for(let j=max(0,floor(d-g));j<min(n,d+g+1);j++)for(let i=max(0,floor(c-g));i<min(n,c+g+1);i++){const e=hypot(i+.5-c,j+.5-d)/g;if(e<1){const q=(j*n+i)*4;hm[q+3]=min(hm[q+3],mix(.52,1,e*e))}}}
  o.hm=tex(n,n,gl.RGBA16F,gl.RGBA,gl.FLOAT,hm);
  // terrain mesh, finer near the middle
  const G=200,tv=new Float32Array((G+1)*(G+1)*ST),ti=[];const w=t=>{const u=t*2-1;return 128*(.55*u+.45*u*u*u)};for(let j=0;j<=G;j++)for(let i=0;i<=G;i++){const x=w(i/G),z=w(j/G),a=(j*(G+1)+i)*ST,nn=norm([h(x-.4,z)-h(x+.4,z),.8,h(x,z-.4)-h(x,z+.4)]);tv.set([x,h(x,z),z,...nn],a);if(i&&j){const q=j*(G+1)+i;ti.push(q-G-2,q-1,q-G-1,q-G-1,q-1,q)}}o.ter=mesh(tv,ti);own.push(o.ter);
  if(!cfg.dry){const v=[];for(const[x,z]of[[-1,-1],[1,-1],[1,1],[-1,1]])v.push(x*100,-.85,z*100,0,1,0,...new Array(9).fill(0));o.wat=mesh(v,[0,2,1,0,3,2]);own.push(o.wat)}
  // grass tuft
  {const v=[],ix=[],bc=hex(T.blade);for(let b=0;b<6;b++){const a=b*1.05+rnd(.5),r=rnd(.17),x=cos(a)*r,z=sin(a)*r,H=rnd(1,.6),wd=rnd(.022,.014),d=[cos(a*1.7),sin(a*1.7)],l=rnd(.32,.1),s=v.length/ST;const cc=mul(bc,rnd(1.2,.8));for(let t=0;t<3;t++){const u=t/2.4,k=wd*(1-u*.7);for(const e of[-1,1])v.push(x-d[1]*k*e+d[0]*l*u*u,H*u,z+d[0]*k*e+d[1]*l*u*u,d[0],.3,d[1],...cc,0,.6,0,0,0,0)}v.push(x+d[0]*l,H,z+d[1]*l,d[0],.3,d[1],...cc,0,.6,0,0,0,0);ix.push(s,s+1,s+2,s+1,s+3,s+2,s+2,s+3,s+4,s+3,s+5,s+4,s+4,s+5,s+6)}
    o.gr=inst(mesh(v,ix));own.push(o.gr);const N=k==='lanka'?3500:q>1?15000:7500,a=new Float32Array(N*8);o.gA=q>1?23:18;for(let i=0;i<N;i++)a.set([rnd(o.gA,-o.gA),0,rnd(o.gA,-o.gA),rnd(k==='gokul'?.42:.55,.22),rnd(TAU),rnd(1,-.3),rnd(1),0],i*8);setInst(o.gr,a);o.gN=N}
  W=o;o.lod=null;return o}
function lod(c){const o=W;if(o.lod&&hypot(o.lod[0]-c[0],o.lod[1]-c[2])<3)return;o.lod=[c[0],c[2]];for(const k in o.T3){const a=[];for(const t of o.trees)if(t.t===k)a.push([hypot(t.x-c[0],t.z-c[2]),t]);a.sort((x,y)=>x[0]-y[0]);const d=new Float32Array(a.length*8);let nr=0;a.forEach(([r,t],i)=>{if(r<30)nr++;d.set([t.x,t.y,t.z,t.s,t.r,t.c,0,0],i*8)});const m=o.T3[k];setInst(m.tr,d);m.near=nr;if(m.lf)setInst(m.lf,d)}}

// ---------- particles ----------
const PT=[];let parM,parD;const PMAX=700;
function initParts(){const v=[];for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])v.push(x,y,0,...new Array(12).fill(0));parM=inst(mesh(v,[0,1,2,0,2,3]));parD=new Float32Array(PMAX*8);const r=new Float32Array(120*ST),ix=[];for(let i=0;i<58;i++)if(i%2===0||1)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);W0.rib=mesh(r,ix,1)}
const W0={};
const spark=(p,v,l,s,c,ty=0,g=0,dr=1)=>{if(PT.length<PMAX-60)PT.push({p:[...p],v:[...v],l,L:l,s,c,ty,g,dr,r:Math.random()})};
function burst(p,n,c,sp,s=.09,l=.7,g=-5){for(let i=0;i<n;i++){const d=norm([R(1,-1),R(1,-.4),R(1,-1)]);spark(p,mul(d,sp*R(1,.3)),l*R(1,.5),s*R(1,.5),c,0,g,2)}}
function stepParts(dt){for(let i=PT.length;i--;){const p=PT[i];p.l-=dt;if(p.l<=0){PT[i]=PT[PT.length-1];PT.pop();continue}const k=exp(-p.dr*dt);p.v[0]*=k;p.v[1]=p.v[1]*k+p.g*dt;p.v[2]*=k;p.p=add(p.p,p.v,dt)}}
function drawParts(vp,rt,up,cam,extra){const a=[];for(const p of PT){const t=p.l/p.L,d=(p.p[0]-cam[0])**2+(p.p[1]-cam[1])**2+(p.p[2]-cam[2])**2;let f=p.ty===1?min(1,(1-t)*5)*t:t,s=p.ty===1?p.s*(1+2.2*(1-t)):p.ty===2?p.s*(1.1-t):p.s*(.4+.6*t);a.push([d,p.p,s,p.c,p.ty,f,p.r])}for(const e of extra)a.push([(e[0][0]-cam[0])**2+(e[0][2]-cam[2])**2,...e]);a.sort((x,y)=>y[0]-x[0]);const n=min(a.length,PMAX);for(let i=0;i<n;i++){const[,p,s,c,ty,f,r]=a[i];const k=ty===1?1:f;parD.set([p[0],p[1],p[2],s,c[0]*k,c[1]*k,c[2]*k,ty+min(.99,ty===0?r:ty===3?r:f)],i*8)}setInst(parM,parD.subarray(0,n*8));use(P.par);set('uVP',vp);set('uR',rt);set('uU',up);set('uNz',NZ);set('uT',G.t);draw(parM,n)}

// ---------- frame ----------
const G={t:0,cam:[0,2,-6],f:[0,0,1],fov:1,shake:0,hurt:0,chars:[],rigid:[],glow:[],trails:[],lights:[],fc:[0,0,0],bill:[],sat:1,scale:1,grass:1};
const ONE=ID;
function env(){const T=W.T;for(const k of[['uSun',G.sun],['uSunC',T.sunC],['uZen',T.zen],['uHor',T.hor],['uGnd',T.gnd],['uFog',T.fog],['uAmb',T.amb],['uCam',G.cam],['uT',G.t],['uSh',G.sh],['uShOn',1],['uShT',SHT],['uNz',NZ],['uNG',NG],['uPL',G.pl],['uPC',G.pc],['uWind',T.wind]])set(k[0],k[1])}
function drawChars(vp,depth){use(depth?P.dskin:P.skin);if(!depth)env();set('uVP',vp);if(depth)set('uNz',NZ);for(const c of G.chars){const K=KIT[c.kind];if(!K||!c.B||c.hide)continue;const f=depth?null:frustum(c);if(f===false)continue;set('uB',c.B);set('uTx',K.face);set('uDis',c.dis||0);if(!depth){set('uFlash',c.flash||0);set('uThread',c.thread||0);set('uGlow',c.glow||[0,0,0])}draw(K.m)}if(!depth){inkOn(P.osk,vp);for(const c of G.chars){const K=KIT[c.kind];if(!K||!c.B||c.hide||c.dis>0||frustum(c)===false)continue;set('uB',c.B);draw(K.m)}inkOff()}}
const INK=[.030,.012,.035],inkOn=(p,vp)=>{use(p);set('uVP',vp);set('uCam',G.cam);set('uK',INK);gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT)},inkOff=()=>{gl.cullFace(gl.BACK);gl.disable(gl.CULL_FACE)};
const frustum=c=>{const d=sub([c.x,c.y+1,c.z],G.cam);return dot(d,G.f)>-2.5*(c.s||1)};
function drawRigid(vp,depth){use(depth?P.dprop:P.prop);if(!depth)env();set('uVP',vp);set('uM',ONE);set('uHero',[...(G.hero||[0,0,0]),G.hero?1:0]);draw(W.props);for(const m of W.R3)draw(m);for(const k in W.T3){const m=W.T3[k];draw(m.tr,depth?m.near:undefined)}set('uHero',[0,0,0,0]);if(G.cloth)for(const c of G.cloth)draw(c.m);for(const[m,M]of G.rigid){set('uM',M);draw(m)}set('uM',ONE);if(!depth){inkOn(P.opr,vp);for(const[m,M]of G.rigid)if(m.ink){set('uM',M);draw(m)}set('uM',ONE);inkOff()}}
function drawLeaf(vp,depth){use(depth?P.dleaf:P.leaf);if(!depth)env();else{set('uT',G.t);set('uWind',W.T.wind);set('uCam',G.cam)}set('uVP',vp);set('uM',ONE);set('uHero',[...(G.hero||[0,0,0]),G.hero?1:0]);set('uTx',LEAFT);for(const k in W.T3){const m=W.T3[k];if(m.lf)draw(m.lf,depth?m.near:undefined)}}
function render(){const T=W.T;G.sun=norm(T.sun);lod(G.cam);const w=max(64,Math.round(cv.clientWidth*G.scale)),h=max(64,Math.round(cv.clientHeight*G.scale));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}targets(w,h,4);
  const f=G.f,rt=norm(cross(f,[0,1,0])),up=cross(rt,f);let e=G.cam;if(G.shake>0)e=add(e,[R(1,-1),R(1,-1),R(1,-1)],G.shake*.06);G.cam=e;const V=look(e,f),PJ=persp(G.fov,w/h,.08,320),VP=mm(PJ,V);G.vp=VP;
  // fire lights
  const L=[...W.fires.map(a=>[add(a.p,[0,a.s*.8,0]),a.l*1.5,mul([5.5,2.1,.55],a.s*(.85+.15*sin(G.t*13+a.p[0])+.1*sin(G.t*23)))]),...G.lights].sort((a,b)=>len(sub(a[0],e))-len(sub(b[0],e))).slice(0,3);G.pl=new Float32Array(12);G.pc=new Float32Array(9);L.forEach((l,i)=>{G.pl.set([...l[0],l[1]],i*4);G.pc.set(l[2],i*3)});
  // shadow
  const sz=17,c=add(G.fc,[f[0]*8,0,f[2]*8]),sf=mul(G.sun,-1);let SV=look(add(c,G.sun,60),sf);const tx=2*sz/SHN;SV[12]=Math.round(SV[12]/tx)*tx;SV[13]=Math.round(SV[13]/tx)*tx;G.sh=mm(ortho(sz,sz,1,130),SV);
  gl.bindFramebuffer(gl.FRAMEBUFFER,SHF);gl.viewport(0,0,SHN,SHN);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.depthFunc(gl.LEQUAL);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,2);drawChars(G.sh,1);drawRigid(G.sh,1);drawLeaf(G.sh,1);gl.disable(gl.POLYGON_OFFSET_FILL);
  // main
  gl.bindFramebuffer(gl.FRAMEBUFFER,RT.ms);gl.viewport(0,0,w,h);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
  drawChars(VP);drawRigid(VP);gl.enable(gl.CULL_FACE);use(P.ter);env();set('uVP',VP);set('uHM',W.hm);for(const[a,b]of[['uG1','g1'],['uG2','g2'],['uD1','d1'],['uD2','d2'],['uRk','rk']])set(a,hex(T[b]));set('uWet',T.wet);draw(W.ter);gl.disable(gl.CULL_FACE);
  use(P.grass);env();set('uVP',VP);set('uHM',W.hm);set('uC',add(e,[f[0]*W.gA*.62,0,f[2]*W.gA*.62]));set('uA',W.gA);const ps=new Float32Array(16);G.chars.slice(0,4).forEach((c,i)=>ps.set([c.x,c.y,c.z,1],i*4));set('uPush',ps);draw(W.gr,floor(W.gN*G.grass));
  gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);drawLeaf(VP);gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
  gl.depthMask(false);use(P.sky);env();set('uIV',minv(VP));set('uCl',T.cl);set('uCC',T.cc);draw(quad);
  gl.enable(gl.BLEND);if(W.wat){gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);use(P.wat);env();set('uVP',VP);set('uHM',W.hm);draw(W.wat)}
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);drawTrails(VP,e);
  const ex=[...G.bill];for(const a of W.fires){ex.push([a.p,a.s,[1,1,1],3,1,.31],[add(a.p,[.14*a.s,0,.05]),a.s*.72,[1,1,1],3,1,.62],[add(a.p,[0,a.s*.6,0]),a.s*2.1,[.42,.13,.03],0,1,0])}drawParts(VP,rt,up,e,ex);
  gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,RT.ms);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,RT.main.f);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT,gl.NEAREST);
  // post
  let s=RT.main;RT.dn.forEach((d,i)=>{pass(P.down,d,{uA:s.t,uP:[1/s.w,1/s.h],uTh:i?0:1.9});s=d});
  // ray source: bright sky only
  const sp=mm(VP,[1,0,0,0,0,1,0,0,0,0,1,0,...add(e,G.sun,200),1]).slice(12),on=sp[3]>0?ss(1.9,.7,max(abs(sp[0]/sp[3]),abs(sp[1]/sp[3]))):0;pass(P.ray,RT.ray,{uA:RT.dn[1].t,uS:on?[sp[0]/sp[3]*.5+.5,sp[1]/sp[3]*.5+.5]:[.5,.5],uK:T.ray*on});
  let u=RT.dn[4];for(let i=3;i>=0;i--){pass(P.up,RT.up[i],{uA:u.t,uB:RT.dn[i].t,uP:[1/u.w,1/u.h]});u=RT.up[i]}
  pass(P.fin,null,{uA:RT.main.t,uB:u.t,uR:RT.ray.t,uT:G.t%10,uHurt:G.hurt,uExp:T.exp,uSat:T.sat*G.sat,uTint:T.tint,uPx:[1/w,1/h]});gl.enable(gl.DEPTH_TEST);gl.depthMask(true)}
function drawTrails(vp,e){if(!G.trails.length)return;use(P.rib);set('uVP',vp);for(const t of G.trails){const n=min(t.p.length,59);if(n<2)continue;const a=new Float32Array(n*2*ST);for(let i=0;i<n;i++){const p=t.p[i],d=norm(sub(t.p[min(i+1,n-1)],t.p[max(i-1,0)])),s=norm(cross(d,sub(p,e))),k=i/(n-1);for(const g of[0,1]){a.set([...add(p,s,(g*2-1)*t.w*k),t.a*k*k,0,0,...t.c],(i*2+g)*ST)}}gl.bindBuffer(gl.ARRAY_BUFFER,W0.rib.vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,a);draw(W0.rib,(n-1)*6)}}
