// ---------- landscape ----------
const lat=new Float32Array(65536);{let s=9;for(let i=0;i<65536;i++){s=(s*16807)%2147483647;lat[i]=s/2147483647}}
const vn=(x,z)=>{const i=floor(x),j=floor(z),a=x-i,b=z-j,u=a*a*(3-2*a),v=b*b*(3-2*b),g=(p,q)=>lat[((q&255)<<8)|(p&255)];return mix(mix(g(i,j),g(i+1,j),u),mix(g(i,j+1),g(i+1,j+1),u),v)};
const fbm=(x,z,o=4)=>{let s=0,a=.5,t=0;for(let i=0;i<o;i++){s+=a*vn(x,z);t+=a;x=x*2.03+17;z=z*2.03+31;a*=.5}return s/t};
const THEME={
 snow:{sun:[.55,.42,.62],sunC:[2.7,1.85,1.25],zen:[.07,.15,.42],hor:[.62,.42,.52],gnd:[.12,.14,.22],fog:.0095,amb:.80,cl:.42,cc:[.98,.80,.78],g1:'#a9bcd8',g2:'#d3deee',d1:'#a3b6d2',d2:'#c6d3e6',rk:'#5e6880',exp:.66,sat:1.12,tint:[1.02,1,1.02],ray:.34,wind:1.8,blade:'#9fb0c0',moss:[.70,.76,.88],wl:null},
 fort:{sun:[-.45,.55,.50],sunC:[1.05,1.35,2.1],zen:[.022,.040,.115],hor:[.12,.11,.20],gnd:[.05,.04,.045],fog:.0085,amb:1.15,cl:.45,cc:[.14,.15,.24],g1:'#33502c',g2:'#4a6a34',d1:'#6a4c38',d2:'#86644a',rk:'#6a5e5a',exp:1.35,sat:1.10,tint:[1.03,1,.98],ray:.10,wind:.9,blade:'#3f5a30',moss:[.07,.11,.04],wl:-2.6},
 sea:{sun:[-.42,.30,-.86],sunC:[3.3,1.9,1.0],zen:[.09,.27,.60],hor:[.74,.47,.36],gnd:[.10,.08,.05],fog:.0040,amb:1.15,cl:.50,cc:[1.05,.72,.58],g1:'#4a7a22',g2:'#7a9c34',d1:'#a5713e',d2:'#c99a5c',rk:'#7a5a48',exp:.80,sat:1.16,tint:[1.05,1,.94],ray:.22,wind:1.5,blade:'#5f8f2a',moss:[.13,.21,.04],wl:-1.2}};
// ---------- the three journeys, laid out from left to right ----------
// seg: solid ground from x0 to x1 at height y; pf: ledges [x,y,width,kind,extra]
const LV={
 snow:{start:-88,end:88,seg:[[-96,-70,0],[-66.4,-52,.8],[-48,-39,2.2],[-27.5,-9.5,4],[-6,14,4],[17.5,33,3],[42,57,3.6],[73,98,4]],
  pf:[[-35.8,3.1,2.6,'ice'],[-31.4,3.9,2.4,'ice'],[37.5,3.6,3,'move',{ax:'y',a:1.1,w:1.1}],[60.6,4.2,2.6,'crumb'],[64.9,5.0,2.6,'crumb'],[69.2,4.7,2.6,'crumb']],
  lamp:[-86,-46,-11,19,44,75],shrine:-17,
  foe:[['yak',4,4],['yak',11,4],['yak',27,3],['yak',48,3.6],['yak',53,3.6]],wall:[[13,4,'ice',3],[32,3,'ice',3],[56,3.6,'ice',4]],roll:[[31,3,17.5]],icicle:[-60,-56,-43,22,25,50,78,83],boss:['giant',89,4],
  bead:[[-82,1.2,5],[-68.2,2.7,3,1],[-60,2,5],[-50,3.6,3,1],[-44,3.4,4],[-35.8,4.4,2],[-31.4,5.2,2],[-22,5.2,4],[-7.7,6,3,1],[1,5.2,5],[15.8,5.8,3,1],[24,4.2,4],[37.5,6.2,3],[46,4.8,5],[62.8,6.8,3,1],[67,7.0,3,1],[76,5.2,4]]},
 fort:{start:-88,end:90,seg:[[-96,-65,0],[-56,-37,0],[-33,-19,2.2],[-10.5,9,2.2],[13,33,1.2],[37.5,53,2.6],[57,98,1]],
  pf:[[-60.5,0,9.2,'bridge'],[-46,2.9,3.4,'wood'],[-38.6,1.2,2.4,'wood'],[-14.8,2.8,3,'move',{ax:'x',a:2.6,w:.9}],[-2,5.0,3.2,'wood'],[23,3.9,3.4,'wood'],[45,5.3,3.6,'wood'],[35.2,2.2,2.2,'wood']],
  rope:[[-57.2,3.6,0]],lamp:[-86,-54,-31,-9,14.5,39,59],
  foe:[['grd',-74,0],['grd',-69,0],['arch',-46,2.9],['grd',-50,0],['grd',-42,0],['grd',-26,2.2],['mal',-22,2.2],['arch',-2,5],['mal',3,2.2],['arch',23,3.9],['grd',28,1.2],['grd',42,2.6],['arch',45,5.3],['mal',50,2.6]],wall:[[7.6,2.2,'gate',5],[52,2.6,'gate',5]],jet:[[-28.5,2.2,0],[17.5,1.2,0],[20.2,1.2,1.1],[30.8,1.2,.5]],boss:['king',80,1],cow:92,
  bead:[[-82,1.2,5],[-60.5,1.6,5],[-46,4.3,3],[-35,3.4,3,1],[-25,3.6,4],[-14.8,4.6,3],[-6,3.6,4],[-2,6.4,3],[11,4.2,3,1],[19,3.8,3,1],[23,5.3,3],[35.2,4.0,3,1],[45,6.7,3],[55,4.4,3,1],[62,2.4,5]]},
 sea:{start:-88,end:86,seg:[[-96,-69,1],[-64,-50,1.6],[-40,-26,2],[-20.5,-6,1],[-1.5,14,2.4],[31,44,2],[48.5,60,1.2],[64.5,98,2.6]],
  pf:[[-46.6,2.2,2.4,'crumb'],[-43.2,3.0,2.2,'crumb'],[17.6,3.0,2.4,'crumb'],[21.4,3.8,2.4,'crumb'],[25.2,3.4,2.4,'crumb'],[28.4,2.6,2,'crumb']],
  lamp:[-86,-62,-38,-19,0,33,50,67],
  foe:[['grd',-72,1],['mal',-55,1.6],['grd',-31,2],['grd',-11,1],['mal',7,2.4],['arch',12,2.4],['grd',36,2],['mal',41,2],['grd',56,1.2],['mal',72,2.6]],
  fish:[[-66.5,0],[-48.4,.8],[-23.2,.4],[-3.7,1.3],[15.7,.3],[23.3,1.1],[46.2,.6],[62.2,0]],wave:[[-57,1.6,0],[-13,1,1.5],[38,2,.6],[53,1.2,2.2]],
  bead:[[-82,2.2,5],[-66.5,3.6,3,1],[-57,3,4],[-45,4.6,3],[-33,3.4,5],[-23.2,4.0,3,1],[-13,2.4,5],[-3.7,4,3,1],[4,3.8,4],[19.5,5.4,3,1],[23.3,6,3,1],[36,3.4,4],[46.2,4.6,3,1],[54,2.6,4],[62.2,4.4,3,1],[76,4,5]]}};
let W=null;
const trackY=(L,x)=>{for(const s of L.seg)if(x>=s[0]&&x<=s[1])return s[2];return null};
function heightFn(k){const L=LV[k],f=(x,z)=>(fbm(x*.045+3,z*.045+7,4)-.45);
  const back=k==='snow'?(x,z)=>{const d=-z,r=ss(16,70,d);let h=-6+f(x,z)*6+r*(fbm(x*.022+5,z*.03,5)-.22)*62;const q=hypot((x-34)*.72,z+88);h=max(h,mix(-6,58,Math.pow(cl(1-q/62),1.25))+f(x*2,z*2)*7*cl(1-q/62)*1.5);return h}
   :k==='fort'?(x,z)=>{const d=-z,riv=ss(3.2,6.5,abs(d-12-2*sin(x*.05)));return mix(-4.4,.3+f(x,z)*2.2+ss(46,96,d)*(fbm(x*.03,z*.03,4)*22),riv)}
   :(x,z)=>{const d=-z;const n=fbm(x*.035+8,z*.04,4);return-3.0+ss(16,40,d)*(n*4.2-1.0)+ss(8,14,d)*.0+f(x*1.6,z*1.6)*1.2};
  return(x,z)=>{const a=trackY(L,x),b=back(x,z),deep=k==='sea'?-3.4:-9;let c=a??deep;if(z>2.3)c=mix(c,(a??0)-9,ss(2.3,5.5,z+f(x*4,z)*1.5));if(z<-2.6){const e=k==='sea'?ss(-3.2,-6.5,z+f(x*5,3)*3):ss(-2.8,-7,z+f(x*4,z)*2);c=mix(a??mix(deep,b,.4),b,e)}return c}}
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
  grid(f,nu,nv,col,hint,o={}){const b=this.v.length/ST,e=.01;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=f(u,v),a=sub(f(min(1,u+e),v),f(max(0,u-e),v)),c=sub(f(u,min(1,v+e)),f(u,max(0,v-e)));let n=cross(a,c);if(len(n)<1e-9)n=[0,1,0];n=norm(n);const h=typeof hint==='function'?hint(p):hint;if(dot(n,h)<0)n=mul(n,-1);this.vtx(p,n,typeof col==='function'?col(p,n):col,[0,o.me||0,o.ro??.9],o.d??2,o.s??.6,o.g||0);if(i&&j){const q=b+j*(nu+1)+i;this.i.push(q-nu-2,q-1,q-nu-1,q-nu-1,q-1,q)}}return this}
  done(){return mesh(this.v,this.i)}}
// a stretch of the path: flat top with a broken rock face towards the camera
function cliff(P,x0,x1,y,T,o={}){const dp=o.dp||9,zf=2.5,zb=-3.2,top=hex(o.top||T.d2),rk=mul(hex(T.rk),.9),w=x1-x0,n=max(4,Math.round(w/.8)),bul=(x,d)=>(fbm(x*.55+40,d*.5+y*3,3)-.45)*1.5*ss(0,1.2,d)+.10*sin(x*2.1);
  P.grid((u,v)=>{const x=mix(x0,x1,u);return[x,y+.02-.05*ss(.8,1,v),mix(zb,zf+bul(x,.0),v)]},n,5,(p)=>mul(top,.9+.2*vn(p[0]*.9,p[2]*.9)),[0,1,0],{d:o.td??2,s:.7});
  P.grid((u,v)=>{const d=v*v*dp,x=mix(x0,x1,u)+(u<.5?1:-1)*0;return[x+(u-.5)*-.0,y-d,zf+bul(x,d)-d*.05]},n,12,(p)=>mul(rk,.75+.5*vn(p[0]*.5,p[1]*.8)),[0,.1,1],{s:.55});
  for(const e of[0,1]){const X=e?x1:x0;P.grid((u,v)=>{const d=v*v*dp,z=mix(zb,zf,u);return[X+(e?1:-1)*(fbm(z*.6+X,d*.6,3)-.5)*.9*ss(0,.9,d)*(1),y-d,u>.98?zf+bul(X,d)-d*.05:z]},7,12,(p)=>mul(rk,.65+.4*vn(p[2]*.5,p[1]*.8)),[e?1:-1,.1,0],{s:.55})}}
function pine(q){const P=new Props(),s=q>1?14:9;P.tube([[0,-.3,0],[.05,2,0],[0,6.4,0]],t=>.20*(1-t*.8),'#4a3a2e');for(let i=0;i<7;i++){const y=1.1+i*.85,r=1.75*(1-i/7.6);P.lathe([0,y,0],[[0,.95],[r*.45,.55],[r,-.05],[r*.9,-.12],[r*.3,.16]],i%2?'#2f4a44':'#38564c',{d:2,s:2.2,n:s,ro:.9});P.lathe([0,y+.09,0],[[0,.93],[r*.42,.56],[r*.78,.16]],'#dfe9f6',{d:0,n:s,ro:.8})}return inst(P.done())}
function palm(q){const P=new Props(),T=[];for(let i=0;i<=8;i++){const u=i/8;T.push([1.5*u*u,-.3+6.4*u,.25*sin(u*3)])}P.tube(T,t=>.20-.09*t+.05*exp(-t*12),'#7a6248',{n:7,d:1});const c=T[8];for(let i=0;i<6;i++)P.lathe(add(c,[cos(i*1.05)*.2,-.22,sin(i*1.05)*.2]),[[0,-.17],[.13,-.08],[.15,.05],[0,.17]],i%2?'#c98a2a':'#8a9a34',{d:0,n:7});
  const nf=q>1?13:10;for(let k=0;k<nf;k++){const a=k/nf*TAU+.3*(k%2),up=.75-.55*(k%3)/2,L=2.7,rib=u=>[c[0]+cos(a)*L*u,c[1]+up*L*u*(1-u*1.15)-.55*u*u*u*L,c[2]+sin(a)*L*u];for(const e of[-1,1])P.grid((u,v)=>{const p=rib(u),w=.52*sin(PI*min(1,.12+u*.9))*(1-.25*(floor(u*16)%2));return[p[0]-sin(a)*e*w*v,p[1]-.42*w*v,p[2]+cos(a)*e*w*v]},16,2,p=>mul(hex(k%2?'#3f7a2a':'#5a8f30'),.8+.3*vn(p[0]*3,p[2]*3)),[0,1,0],{d:4,ro:.55,s:1})}return inst(P.done())}
function lampPost(P,x,y,z){P.lathe([x,y,z],[[.42,0],[.42,.12],[.30,.18],[.13,.30],[.10,1.05],[.16,1.12],[.30,1.20],[.34,1.32],[.26,1.30],[0,1.26]],'#c98a34',{m:'gold',ro:.35,d:0,n:14})}
function hut(P,x,z,ry,h,s=1){const y=h(x,z)-.1;P.lathe([x,y,z],[[2.05*s,0],[2.05*s,2.1*s]],'#8d6a46',{d:5,s:.6});P.lathe([x,y,z],[[2.9*s,1.75*s],[2.86*s,1.86*s],[1.5*s,3.2*s],[.12,4.5*s],[0,4.6*s]],'#a88a50',{d:3,s:1,n:26});for(let i=0;i<9;i++){const a=i/9*TAU;P.tube([[x+cos(a)*2.55*s,y,z+sin(a)*2.55*s],[x+cos(a)*2.55*s,y+2.05*s,z+sin(a)*2.55*s]],.07,'#5c4128')}P.box([x+sin(ry)*2.02*s,y+.95*s,z+cos(ry)*2.02*s],[.95*s,1.7*s,.12],'#1a120c',{ry});P.box([x+sin(ry)*2.06*s,y+1.84*s,z+cos(ry)*2.06*s],[1.25*s,.12,.14],'#6a4526',{ry,d:1})}
function gopura(P,x,z,y,s,ry,n=6){const c='#7a5a3a';for(let i=0;i<n;i++){const k=1-i/n*.72;P.box([x,y+s*(i*.62+.31),z],[s*2.1*k,s*.62,s*1.25*k],i%2?'#8a6a40':c,{ry,tp:.93,d:5,s:.5});P.box([x,y+s*(i*.62+.58),z],[s*2.25*k,s*.08,s*1.4*k],'#d79a34',{ry,m:'gold',ro:.35,d:0});for(let j=-2;j<=2;j++){const a=qr(qY(ry),[j*s*.36*k,0,-s*.632*k]);P.box([x+a[0],y+s*(i*.62+.28),z+a[2]],[s*.13*k,s*.27,s*.05],'#ffb050',{ry,d:6,g:5})}}P.lathe([x,y+s*n*.62,z],[[s*.34,0],[s*.38,s*.14],[s*.16,s*.42],[s*.05,s*.62],[0,s*.8]],'#e0a53a',{m:'gold',ro:.3,d:0,n:12})}
function makeWorld(k,q){if(W)for(const m of W.own)free(m);seed={snow:77,fort:313,sea:991}[k];const T=THEME[k],L=LV[k],h=heightFn(k),own=[],o={k,T,L,h,own,trees:[],rocks:[],cols:[],fires:[],smokes:[],hidden:[]};
  const n=256,hm=new Float32Array(n*n*4),occ=[];
  const clear=(x,z)=>k==='snow'?1:z>-2.2?ss(.5,.72,vn(x*.5+4,z*.5))*(k==='fort'?.6:1):k==='fort'?ss(.35,.6,vn(x*.12+4,z*.12)):o.green?1:0;
  const put=(x,z,t,s)=>{const y=h(x,z);for(const a of o.trees)if((a.x-x)**2+(a.z-z)**2<(a.s+s)**2*1.6)return;o.trees.push({x,z,y:y-.1,s,t,r:rnd(TAU),c:rnd(1,-.4),g:1})};
  if(k==='snow'){o.T3={pine:{tr:pine(q)}};for(let i=0;i<900&&o.trees.length<(q>1?150:90);i++){const x=rnd(94,-94),z=-mix(7,58,rnd()**1.5);if(h(x,z)>15||h(x,z)<-8)continue;put(x,z,'pine',rnd(1.25,.6))}for(const s of L.seg)for(let x=s[0]+2;x<s[1]-1;x+=rnd(9,5))if(abs(x-L.shrine)>6)put(x,rnd(-2.6,-3.3),'pine',rnd(.62,.38))}
  if(k==='fort'){o.T3={a:genTree({h:6.8,r:.40,lv:2,br:7,st:.42,bl:.60,sp:1.0,tw:.42,up:1,bark:'#6b543c',leaf:q>1?14:10,ls:.92,lr:1.45,cr:4.6,lc:'#35502c'})};for(let i=0;i<500&&o.trees.length<(q>1?70:42);i++){const x=rnd(94,-94),z=-mix(18,70,rnd());if(h(x,z)<0)continue;put(x,z,'a',rnd(1.2,.7))}}
  if(k==='sea'){o.T3={palm:{tr:palm(q)}};for(const s of L.seg)for(let x=s[0]+1.5;x<s[1]-1;x+=rnd(8,4))if(x<78)put(x,rnd(-1.9,-2.9),'palm',rnd(1.05,.7));for(let i=0;i<900&&o.hidden.length<(q>1?190:120);i++){const x=rnd(98,30),z=-mix(9,80,rnd()**1.3),y=h(x,z);if(y<-3.6)continue;const a={x,z,y:y-.1,s:rnd(1.25,.7),t:'palm',r:rnd(TAU),c:0,g:0,d:-z};o.hidden.push(a);o.trees.push(a)}}
  for(const t of Object.values(o.T3)){own.push(t.tr);t.lf&&own.push(t.lf)}
  for(const t of o.trees)if(t.g)occ.push([t.x,t.z,{a:4.2,palm:1.6,pine:1.9}[t.t]*t.s]);
  for(let i=0;i<150;i++){const x=rnd(94,-94),z=rnd()<.45?rnd(-2.5,-4):-mix(5,46,rnd()),y=h(x,z),s=z>-4.2?rnd(.42,.16):rnd()<.25?rnd(3.2,1.4):rnd(1,.3);if(z>-4.2&&trackY(L,x)==null)continue;o.rocks.push([x,y-s*.2,z,s,rnd(TAU),0,0,0,floor(rnd(3))])}
  o.R3=[0,1,2].map(i=>genRock(i*7.3,mul(hex(T.rk),.85)));own.push(...o.R3);o.R3.forEach((m,i)=>setInst(m,o.rocks.filter(r=>r[8]===i).flatMap(r=>r.slice(0,8))));
  const P=new Props();for(const s of L.seg)cliff(P,s[0],s[1],s[2],T,k==='snow'?{top:'#bccce2',dp:11,td:0}:k==='fort'?{top:'#8a6e54',dp:9,td:5}:{top:'#b98a56',dp:7});
  for(const x of L.lamp)lampPost(P,x,trackY(L,x),-1.25);
  if(k==='snow'){const x=L.shrine,y=trackY(L,x),z=-1.9;P.box([x,y+.2,z],[5.2,.4,2.4],'#8a94a8',{d:5,s:.6}).box([x,y+.5,z],[4.0,.3,1.9],'#97a1b4',{d:5,s:.6});P.lathe([x,y+.62,z],[[.95,0],[1.0,.12],[.80,.20],[.62,.34],[.80,.46],[.92,.52],[.90,.60],[.52,.60],[.52,.7]],'#4a4d58',{d:0,ro:.35,n:28}).lathe([x,y+1.2,z],[[.50,0],[.50,.75],[.42,1.05],[.24,1.24],[0,1.32]],'#23242c',{d:0,ro:.14,n:28});for(let i=0;i<3;i++)P.box([x,y+1.62+i*.09,z+.505],[.52,.035,.03],'#f2ead8',{d:0});P.lathe([x,y+1.67,z+.52],[[0,-.03],[.045,0],[0,.03]],'#d01a1a',{d:0,q:qX(PI/2)});
    for(const e of[-1,1]){P.box([x+e*2.5,y+1.9,z-.5],[.42,3.6,.42],'#7d879c',{d:5,s:.8});P.lathe([x+e*1.7,y+.65,z+.6],[[.16,0],[.2,.1],[.12,.2],[.16,.3],[0,.3]],'#c98a34',{m:'gold',ro:.35,d:0});o.fires.push({p:[x+e*1.7,y+.95,z+.6],s:.42,l:7})}P.box([x,y+3.85,z-.5],[5.9,.42,.6],'#8a94a8',{d:5,s:.8}).box([x,y+4.2,z-.5],[4.4,.32,.5],'#97a1b4',{d:5,s:.8});P.lathe([x,y+3.05,z-.5],[[.30,0],[.26,.08],[.20,.32],[.10,.44],[0,.46]],'#d8a040',{m:'gold',ro:.3,d:0});
    const tx=x+2.9,tz=z+.6;P.tube([[tx,y,tz],[tx,y+3.0,tz]],.035,'#c98a34',{m:'gold',ro:.35,d:0});for(const e of[-1,0,1]){const A=[];for(let i=0;i<=8;i++){const u=i/8;A.push([tx+e*(.30*sin(u*PI*.62)),y+2.9+(e?.85:1.05)*u,tz])}P.tube(A,t=>.032*(1-t*.8),'#d6dce4',{m:'iron',ro:.3,d:0})}
    for(const s of L.seg)for(let u=s[0]+3;u<s[1]-3;u+=17){if(abs(u-x)<9)continue;const by=trackY(L,u);for(const e of[0,5.2])P.tube([[u+e,by-.2,-2.6],[u+e,by+2.9,-2.6]],.05,'#5a4634');for(let i=0;i<9;i++){const v=(i+.5)/9,X=u+5.2*v,Y=by+2.85-.5*sin(v*PI);P.box([X,Y-.2,-2.6],[.34,.36,.02],['#c8321e','#e8a020','#f2ead8','#2a6fa8','#3a8a4a'][i%5],{d:4})}}}
  if(k==='fort'){for(const[x,z,s,r,m]of[[-70,-34,5.2,.1,6],[-30,-44,6.4,0,7],[8,-36,5,-.1,6],[42,-46,7.6,0,8],[78,-34,5.6,.05,6]])gopura(P,x,z,h(x,z)-1.5,s,r+PI,m);
    for(let i=-9;i<=9;i++){const x=i*10.4,z=-24-1.5*sin(i);P.box([x,h(x,z)+2.2,z],[10.6,7.4,1.8],'#6a5244',{d:5,s:.45});for(let j=-2;j<=2;j++)P.box([x+j*2.1,h(x,z)+6.4,z],[1.2,1.1,1.8],'#6a5244',{d:5,s:.45})}
    let c=0;for(const s of L.seg)for(let u=s[0]+3.5;u<s[1]-2;u+=11){const y=s[2],z=-2.7;P.box([u,y+1.6,z],[.55,3.2,.55],'#7a5c48',{d:5,s:.8});P.box([u,y+3.3,z],[.85,.25,.85],'#d79a34',{m:'gold',ro:.4,d:0});if(c++%2===0){P.lathe([u,y+3.42,z],[[.12,0],[.34,.22],[.30,.28],[0,.2]],'#4a3a30',{m:'iron',ro:.5,d:0});o.fires.push({p:[u,y+3.7,z],s:.62,l:9})}else{const C=hex(c%4?'#a81e1a':'#c98a20');P.grid((a,b)=>[u+.34+a*.9,y+3.0-b*1.9*(1-.22*(abs(a-.5)<.25?0:1)),z+.3+.06*sin(b*5+a*3)],5,7,C,[0,0,1],{d:4,s:1})}}
    const bx=L.boss[1];for(const e of[-13,14]){P.box([bx+e,trackY(L,bx)+3,-2.6],[1.3,6,1],'#7a5c48',{d:5,s:.6});P.box([bx+e,trackY(L,bx)+6.2,-2.6],[1.8,.4,1.4],'#d79a34',{m:'gold',ro:.4,d:0})}}
  if(k==='sea'){for(let i=0;i<13;i++){const x=rnd(90,-94),z=-rnd(42,13),s=rnd(3.4,1.2);P.lathe([x,-3.2,z],[[s*1.2,0],[s*1.05,1.2],[s*.7,2.4+s*.5],[s*.35,3.0+s*1.0],[0,3.2+s*1.1]],'#6a4e40',{d:2,s:.7,n:11})}
    const y=trackY(L,84);P.box([84,y+.15,-.4],[4.4,.3,3.2],'#a07a5a',{d:5,s:.7});for(const e of[-1.9,1.9])P.lathe([84+e,y+.3,-1.6],[[.2,0],[.22,.7],[.3,.8],[.3,.9],[0,.9]],'#8a6a50',{d:5})}
  o.props=P.done();own.push(o.props);
  // ambient occlusion under crowns
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=((i+.5)/n-.5)*200,z=((j+.5)/n-.5)*200,q=(j*n+i)*4;const y=h(x,z);let ao=1;hm[q]=y;hm[q+1]=clear(x,z)*(k==='snow'?1:ss(-.35,.1,y));hm[q+3]=ao}
  for(const[x,z,r]of occ){const c=(x/200+.5)*n,d=(z/200+.5)*n,g=r/200*n;for(let j=max(0,floor(d-g));j<min(n,d+g+1);j++)for(let i=max(0,floor(c-g));i<min(n,c+g+1);i++){const e=hypot(i+.5-c,j+.5-d)/g;if(e<1){const q=(j*n+i)*4;hm[q+3]=min(hm[q+3],mix(.52,1,e*e))}}}
  o.hm=tex(n,n,gl.RGBA16F,gl.RGBA,gl.FLOAT,hm);
  // terrain mesh, finer near the middle
  const GX=q>1?256:210,GZ=q>1?150:120,tv=new Float32Array((GX+1)*(GZ+1)*ST),ti=[];const zz=t=>t<.24?mix(13,-3,t/.24):-3-115*Math.pow((t-.24)/.76,1.75);for(let j=0;j<=GZ;j++)for(let i=0;i<=GX;i++){const x=mix(-116,116,i/GX),z=zz(j/GZ),a=(j*(GX+1)+i)*ST,nn=norm([h(x-.5,z)-h(x+.5,z),1,h(x,z-.5)-h(x,z+.5)]),tr=z>-3.4&&z<3.2?.12:0;tv.set([x,h(x,z)-tr,z,...nn],a);if(i&&j){const q=j*(GX+1)+i;ti.push(q-GX-2,q-GX-1,q-1,q-GX-1,q,q-1)}}o.ter=mesh(tv,ti);own.push(o.ter);
  if(T.wl!=null){const v=[];for(const[x,z]of[[-1,-1],[1,-1],[1,1],[-1,1]])v.push(x*140,T.wl,z*140,0,1,0,...new Array(9).fill(0));o.wat=mesh(v,[0,2,1,0,3,2]);own.push(o.wat)}
  // grass tuft
  {const v=[],ix=[],bc=hex(T.blade);for(let b=0;b<6;b++){const a=b*1.05+rnd(.5),r=rnd(.17),x=cos(a)*r,z=sin(a)*r,H=rnd(1,.6),wd=rnd(.022,.014),d=[cos(a*1.7),sin(a*1.7)],l=rnd(.32,.1),s=v.length/ST;const cc=mul(bc,rnd(1.2,.8));for(let t=0;t<3;t++){const u=t/2.4,k=wd*(1-u*.7);for(const e of[-1,1])v.push(x-d[1]*k*e+d[0]*l*u*u,H*u,z+d[0]*k*e+d[1]*l*u*u,d[0],.3,d[1],...cc,0,.6,0,0,0,0)}v.push(x+d[0]*l,H,z+d[1]*l,d[0],.3,d[1],...cc,0,.6,0,0,0,0);ix.push(s,s+1,s+2,s+1,s+3,s+2,s+2,s+3,s+4,s+3,s+5,s+4,s+4,s+5,s+6)}
    o.gr=inst(mesh(v,ix));own.push(o.gr);const N=k==='snow'?8:q>1?11000:6000,a=new Float32Array(N*8);o.gA=q>1?23:18;for(let i=0;i<N;i++)a.set([rnd(o.gA,-o.gA),0,rnd(o.gA,-o.gA),rnd(.46,.16),rnd(TAU),rnd(1,-.3),rnd(1),0],i*8);setInst(o.gr,a);o.gN=N}
  o.regrow=()=>{for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=((i+.5)/n-.5)*200,z=((j+.5)/n-.5)*200,q=(j*n+i)*4;hm[q+1]=z<-5&&x>10?1:hm[q+1]}gl.bindTexture(gl.TEXTURE_2D,o.hm);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,n,n,0,gl.RGBA,gl.FLOAT,hm)};
  W=o;o.lod=null;return o}
function lod(c){const o=W;if(o.lod&&hypot(o.lod[0]-c[0],o.lod[1]-c[2])<3)return;o.lod=[c[0],c[2]];for(const k in o.T3){const a=[];for(const t of o.trees)if(t.t===k)a.push([hypot(t.x-c[0],t.z-c[2]),t]);a.sort((x,y)=>x[0]-y[0]);const d=new Float32Array(a.length*8);let nr=0;a.forEach(([r,t],i)=>{if(r<30)nr++;d.set([t.x,t.y,t.z,t.s*t.g,t.r,t.c,0,0],i*8)});const m=o.T3[k];setInst(m.tr,d);m.near=nr;if(m.lf)setInst(m.lf,d)}}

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
function env(){const T=W.T;for(const k of[['uSun',G.sun],['uSunC',T.sunC],['uZen',T.zen],['uHor',T.hor],['uGnd',T.gnd],['uFog',T.fog],['uAmb',T.amb],['uCam',G.cam],['uT',G.t],['uSh',G.sh],['uShOn',1],['uShT',SHT],['uNz',NZ],['uNG',NG],['uPL',G.pl],['uPC',G.pc],['uWind',T.wind],['uMoss',T.moss]])set(k[0],k[1])}
function drawChars(vp,depth){use(depth?P.dskin:P.skin);if(!depth)env();set('uVP',vp);if(depth)set('uNz',NZ);for(const c of G.chars){const K=KIT[c.kind];if(!K||!c.B||c.hide)continue;const f=depth?null:frustum(c);if(f===false)continue;set('uB',c.B);set('uTx',K.face);set('uDis',c.dis||0);if(!depth){set('uFlash',c.flash||0);set('uThread',c.thread||0);set('uGlow',c.glow||[0,0,0])}draw(K.m)}}
const frustum=c=>{const d=sub([c.x,c.y+1,c.z],G.cam);return dot(d,G.f)>-2.5*(c.s||1)};
function drawRigid(vp,depth){use(depth?P.dprop:P.prop);if(!depth)env();set('uVP',vp);set('uM',ONE);set('uHero',[...(G.hero||[0,0,0]),G.hero?1:0]);draw(W.props);for(const m of W.R3)draw(m);for(const k in W.T3){const m=W.T3[k];draw(m.tr,depth?m.near:undefined)}set('uHero',[0,0,0,0]);if(G.cloth)for(const c of G.cloth)draw(c.m);for(const[m,M]of G.rigid){set('uM',M);draw(m)}set('uM',ONE)}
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
  drawChars(VP);drawRigid(VP);gl.enable(gl.CULL_FACE);use(P.ter);env();set('uVP',VP);set('uHM',W.hm);for(const[a,b]of[['uG1','g1'],['uG2','g2'],['uD1','d1'],['uD2','d2'],['uRk','rk']])set(a,hex(T[b]));set('uWet',T.wet||0);draw(W.ter);gl.disable(gl.CULL_FACE);
  use(P.grass);env();set('uVP',VP);set('uHM',W.hm);set('uC',add(e,[f[0]*W.gA*.62,0,f[2]*W.gA*.62]));set('uA',W.gA);const ps=new Float32Array(16);G.chars.slice(0,4).forEach((c,i)=>ps.set([c.x,c.y,c.z,1],i*4));set('uPush',ps);draw(W.gr,floor(W.gN*G.grass));
  gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);drawLeaf(VP);gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
  gl.depthMask(false);use(P.sky);env();set('uIV',minv(VP));set('uCl',T.cl);set('uCC',T.cc);draw(quad);
  gl.enable(gl.BLEND);if(W.wat){gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);use(P.wat);env();set('uVP',VP);set('uHM',W.hm);draw(W.wat)}
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);drawTrails(VP,e);
  const ex=[...G.bill];for(const a of W.fires){ex.push([a.p,a.s,[1,1,1],3,1,.31],[add(a.p,[.14*a.s,0,.05]),a.s*.72,[1,1,1],3,1,.62],[add(a.p,[0,a.s*.6,0]),a.s*2.1,[.42,.13,.03],0,1,0])}drawParts(VP,rt,up,e,ex);
  gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,RT.ms);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,RT.main.f);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT,gl.NEAREST);
  // post
  let s=RT.main;RT.dn.forEach((d,i)=>{pass(P.down,d,{uA:s.t,uP:[1/s.w,1/s.h],uTh:i?0:1.5});s=d});
  // ray source: bright sky only
  const sp=mm(VP,[1,0,0,0,0,1,0,0,0,0,1,0,...add(e,G.sun,200),1]).slice(12),on=sp[3]>0?ss(1.9,.7,max(abs(sp[0]/sp[3]),abs(sp[1]/sp[3]))):0;pass(P.ray,RT.ray,{uA:RT.dn[1].t,uS:on?[sp[0]/sp[3]*.5+.5,sp[1]/sp[3]*.5+.5]:[.5,.5],uK:T.ray*on});
  let u=RT.dn[4];for(let i=3;i>=0;i--){pass(P.up,RT.up[i],{uA:u.t,uB:RT.dn[i].t,uP:[1/u.w,1/u.h]});u=RT.up[i]}
  pass(P.fin,null,{uA:RT.main.t,uB:u.t,uR:RT.ray.t,uT:G.t%10,uHurt:G.hurt,uExp:T.exp,uSat:T.sat*G.sat,uTint:T.tint,uPx:[1/w,1/h]});gl.enable(gl.DEPTH_TEST);gl.depthMask(true)}
function drawTrails(vp,e){if(!G.trails.length)return;use(P.rib);set('uVP',vp);for(const t of G.trails){const n=min(t.p.length,59);if(n<2)continue;const a=new Float32Array(n*2*ST);for(let i=0;i<n;i++){const p=t.p[i],d=norm(sub(t.p[min(i+1,n-1)],t.p[max(i-1,0)])),s=norm(cross(d,sub(p,e))),k=i/(n-1);for(const g of[0,1]){a.set([...add(p,s,(g*2-1)*t.w*k),t.a*k*k,0,0,...t.c],(i*2+g)*ST)}}gl.bindBuffer(gl.ARRAY_BUFFER,W0.rib.vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,a);draw(W0.rib,(n-1)*6)}}
