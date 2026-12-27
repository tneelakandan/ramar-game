// ---------- sculpted characters: signed distance shapes -> smooth skinned mesh ----------
// bones: 0 pelvis 1 chest 2 head 3-5 left arm 6-8 right arm 9-11 left leg 12-14 right leg, 15-23 Ravana's other heads
const JT=[[0,.96,0],[0,1.12,0],[0,1.48,0],[.200,1.415,0],[.384,1.190,0],[.548,.989,0],[-.200,1.415,0],[-.384,1.190,0],[-.548,.989,0],[.095,.93,0],[.10,.51,0],[.10,.09,0],[-.095,.93,0],[-.10,.51,0],[-.10,.09,0]];
const MIRB=[0,1,2,6,7,8,3,4,5,12,13,14,9,10,11];
function sd(p,x,y,z){switch(p.t){
  case 0:{const a=p.a,b=p.b,X=x-a[0],Y=y-a[1],Z=z-a[2],h=cl((X*b[0]+Y*b[1]+Z*b[2])/p.bb);const q=X-b[0]*h,r=Y-b[1]*h,s=Z-b[2]*h;return sqrt(q*q+r*r+s*s)-p.r-(p.r2-p.r)*h}
  case 1:{const X=(x-p.a[0])/p.b[0],Y=(y-p.a[1])/p.b[1],Z=(z-p.a[2])/p.b[2],k=sqrt(X*X+Y*Y+Z*Z);if(k<1e-4)return-min(p.b[0],p.b[1],p.b[2]);const u=X/p.b[0],v=Y/p.b[1],w=Z/p.b[2];return k*(k-1)/sqrt(u*u+v*v+w*w)}
  case 2:{let X=x-p.a[0],Y=y-p.a[1],Z=z-p.a[2];if(p.tilt){const c=p.tc,s=p.ts,q=Y*c-Z*s;Z=Y*s+Z*c;Y=q}const q=sqrt((X/p.b[0])**2+(Z/p.b[1])**2);const d=(q-1)*min(p.b[0],p.b[1]);return sqrt(d*d+Y*Y*p.sq)-p.r}
  default:{const a=p.a,b=p.b,X=x-a[0],Y=y-a[1],Z=z-a[2],h=(X*b[0]+Y*b[1]+Z*b[2])/p.bb,L=p.L;const q=X-b[0]*h,r=Y-b[1]*h,s=Z-b[2]*h,dr=sqrt(q*q+r*r+s*s)-(p.r+(p.r2-p.r)*cl(h)),dh=(abs(h-.5)-.5)*L;return min(max(dr,dh),0)+sqrt(max(dr,0)**2+max(dh,0)**2)-.003}}}
const MAT={skin:[0,0,.52],cloth:[1,0,.75],gold:[2,.95,.27],hair:[3,0,.45],glow:[4,0,.5],leather:[0,0,.6],iron:[2,.85,.42],bone:[0,0,.45]};
let SQ=1; // mesh coarseness, raised on phones
class Sculpt{constructor(){this.p=[]}
  add(t,a,b,o){const p={t,a,b,k:.02,bone:0,c:hex(o.c||'#888888'),m:MAT[o.m||'skin'],...o};p.c=hex(o.c);p.m=MAT[o.m||'skin'];if(t===0||t===3){p.r2=o.r2??o.r;p.b=sub(b,a);p.bb=dot(p.b,p.b)||1e-6;p.L=sqrt(p.bb);p.o=lerp3(a,b,.5);p.R=p.L/2+max(p.r,p.r2)}else{p.o=a;p.R=max(...b)+(p.r||0)}if(p.tilt){p.tc=cos(p.tilt);p.ts=sin(p.tilt)}p.sq=o.sq||1;this.p.push(p);return this}
  mir(t,a,b,o){this.add(t,a,b,o);const f=v=>[-v[0],v[1],v[2]];return this.add(t,f(a),t===0||t===3?f(b):b,{...o,bone:MIRB[o.bone]})}
  ev(L,x,y,z){let d=9;for(const p of L){const e=sd(p,x,y,z);if(p.neg){const h=max(p.k-abs(d+e),0)/p.k;d=max(d,-e)+h*h*p.k/4}else{const h=max(p.k-abs(d-e),0)/p.k;d=min(d,e)-h*h*p.k/4}}return d}
  // skin, cloth, hair and metal are meshed apart, so their edges stay crisp
  mesh(lo,hi,s,out,remap){s*=SQ;const g=[[],[],[],[]];for(const p of this.p)g[p.m[0]===1?1:p.m[0]===3?2:p.m===MAT.skin?0:3].push(p);g.forEach((L,i)=>{if(!L.length)return;const q=new Sculpt();q.p=L;q.mesh1(lo,hi,i===3?s*.70:i===1?s*1.05:s,out,remap)});return out}
  mesh1(lo,hi,s,out,remap){const N=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/s)+1),[nx,ny,nz]=N,D=new Float32Array(nx*ny*nz).fill(1),B=8,LS=new Map(),hd=B*s*.87;
    const ix=(i,j,k)=>i+nx*(j+ny*k);
    for(let bk=0;bk<nz;bk+=B)for(let bj=0;bj<ny;bj+=B)for(let bi=0;bi<nx;bi+=B){const cx=lo[0]+(bi+B/2)*s,cy=lo[1]+(bj+B/2)*s,cz=lo[2]+(bk+B/2)*s;const L=[];let m=9;for(const p of this.p){if(hypot(cx-p.o[0],cy-p.o[1],cz-p.o[2])>p.R*1.02+hd+.12)continue;const e=sd(p,cx,cy,cz)*(p.t===1?.6:1);if(e<hd+p.k+.02){L.push(p);if(!p.neg)m=min(m,e)}}
      if(m>hd+.03){continue}LS.set((bi/B)+1000*((bj/B)+1000*(bk/B)),L);
      for(let k=bk;k<min(nz,bk+B);k++)for(let j=bj;j<min(ny,bj+B);j++)for(let i=bi;i<min(nx,bi+B);i++)D[ix(i,j,k)]=this.ev(L,lo[0]+i*s,lo[1]+j*s,lo[2]+k*s)}
    const V=new Int32Array(nx*ny*nz).fill(-1),base=out.v.length/ST;let n=0;const E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
    for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const d=[];let g=0;for(let c=0;c<8;c++){const q=D[ix(i+(c&1),j+(c>>1&1),k+(c>>2))];d.push(q);if(q<0)g|=1<<c}if(g===0||g===255)continue;
      let x=0,y=0,z=0,m=0;for(const[a,b]of E){if((d[a]<0)===(d[b]<0))continue;const t=d[a]/(d[a]-d[b]);x+=mix(a&1,b&1,t);y+=mix(a>>1&1,b>>1&1,t);z+=mix(a>>2,b>>2,t);m++}
      x=lo[0]+(i+x/m)*s;y=lo[1]+(j+y/m)*s;z=lo[2]+(k+z/m)*s;const L=LS.get(floor(i/B)+1000*(floor(j/B)+1000*floor(k/B)))||this.p;
      const e=s*.6,f0=this.ev(L,x+e,y-e,z-e),f1=this.ev(L,x-e,y-e,z+e),f2=this.ev(L,x-e,y+e,z-e),f3=this.ev(L,x+e,y+e,z+e);const nn=norm([f0-f1-f2+f3,-f0-f1+f2+f3,-f0+f1-f2+f3]);
      let bd=9,bp=null;const bw={};for(const p of L){if(p.neg)continue;const q=sd(p,x,y,z);if(q-(p.pr||0)<bd){bd=q-(p.pr||0);bp=p}bw[p.bone]=min(bw[p.bone]??9,q)}
      if(!bp){n++;V[ix(i,j,k)]=base+n-1;out.v.push(x,y,z,...nn,.5,.5,.5,0,.6,0,0,1,0);continue}
      let b0=bp.bone,b1=b0,w0=1;if(!bp.rigid){const q=Object.entries(bw).map(([b,q])=>[+b,exp(-max(q,0)/.022)]).sort((a,b)=>b[1]-a[1]);b0=q[0][0];if(q[1]){b1=q[1][0];w0=q[0][1]/(q[0][1]+q[1][1])}}
      if(remap!=null)b0=b1=remap;
      V[ix(i,j,k)]=base+n++;out.v.push(x,y,z,...nn,...bp.c,bp.m[1],bp.m[2],b0,b1,w0,bp.m[0])}
    const q4=(a,b,c,d,f)=>{if(min(a,b,c,d)<0)return;f?out.i.push(a,b,c,a,c,d):out.i.push(a,c,b,a,d,c)};
    for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const a=D[ix(i,j,k)]<0;let b=D[ix(i+1,j,k)]<0;if(a!==b)q4(V[ix(i,j-1,k-1)],V[ix(i,j,k-1)],V[ix(i,j,k)],V[ix(i,j-1,k)],a);b=D[ix(i,j+1,k)]<0;if(a!==b)q4(V[ix(i-1,j,k-1)],V[ix(i-1,j,k)],V[ix(i,j,k)],V[ix(i,j,k-1)],a);b=D[ix(i,j,k+1)]<0;if(a!==b)q4(V[ix(i-1,j-1,k)],V[ix(i,j-1,k)],V[ix(i,j,k)],V[ix(i-1,j,k)],a)}
    return out}}

function body(o){const S=new Sculpt(),sk={c:o.skin,m:'skin',k:.035},B=o.bulk||1,G={c:o.gold||'#e8a93a',m:'gold',k:.004,pr:.004};
  // torso
  S.add(1,[0,1.27,-.005],[.163*B,.185,.108*B],{...sk,bone:1}).add(1,[0,1.07,0],[.122*B,.17,.088*(o.belly||1)],{...sk,bone:1,k:.06}).add(1,[0,.97,-.01],[.135*B,.12,.10*B],{...sk,bone:0,k:.05});
  S.mir(1,[.072*B,1.325,.066*B],[.075,.056,.042],{...sk,bone:1,k:.022}).mir(0,[.06,1.46,-.012],[.165*B,1.425,-.005],{...sk,bone:1,r:.040*B,k:.04}).mir(0,[.115*B,1.33,-.05],[.075*B,1.14,-.03],{...sk,bone:1,r:.052*B,k:.05});
  if(!o.belly)for(const y of[1.19,1.12,1.05])S.mir(1,[.03,y,.078],[.032,.034,.020],{...sk,bone:1,k:.018});
  S.add(0,[0,1.42,-.012],[0,1.56,.004],{...sk,bone:2,r:.060*B,r2:.055*B});
  // arms
  S.mir(1,[.203*B,1.405,0],[.068*B,.072*B,.066*B],{...sk,bone:3}).mir(0,[.208*B,1.39,0],JT[4],{...sk,bone:3,r:.050*B,r2:.038*B}).mir(1,[.288*B,1.31,.014],[.046*B,.070,.045*B],{...sk,bone:3,k:.04}).mir(0,JT[4],[.415,1.135,.004],{...sk,bone:4,r:.040*B,r2:.044*B}).mir(0,[.415,1.135,.004],JT[5],{...sk,bone:4,r:.044*B,r2:.026*B});
  // hands: a loose fist
  S.mir(1,[.565,.950,.004],[.034*B,.040*B,.028*B],{...sk,bone:5,k:.02});for(let i=0;i<4;i++)S.mir(0,[.578+.007*i,.928-.002*i,.028-.019*i],[.562+.003*i,.905,.030-.017*i],{...sk,bone:5,r:.0115*B,k:.007});S.mir(0,[.553,.958,.030],[.575,.925,.046],{...sk,bone:5,r:.012*B,k:.01});
  // legs
  S.mir(0,JT[9],JT[10],{...sk,bone:9,r:.082*B,r2:.050*B}).mir(1,[.104,.405,-.022],[.046*B,.11,.048*B],{...sk,bone:10}).mir(0,JT[10],JT[11],{...sk,bone:10,r:.049*B,r2:.031*B}).mir(1,[.10,.505,.026],[.036,.042,.03],{...sk,bone:10});
  S.mir(0,[.10,.052,-.035],[.107,.038,.115],{...sk,bone:11,r:.036*B,r2:.026*B}).mir(1,[.112,.030,.135],[.044*B,.024,.046],{...sk,bone:11,k:.02});for(let i=0;i<4;i++)S.mir(1,[.088+.019*i,.022,.180-.008*i],[.0105,.0125,.016],{...sk,bone:11,k:.008});
  // dhoti
  const D={c:o.cloth,m:'cloth',k:.035,pr:.006},hem=o.hem??.27;
  S.add(1,[0,.965,0],[.146*B,.105,.118*B],{...D,bone:0}).mir(0,[.092,.90,.002],[.104,.53,.004],{...D,bone:9,r:.102*B,r2:.085*B}).mir(0,[.104,.53,.004],[.112,hem+.05,-.004],{...D,bone:10,r:.088*B,r2:.076*B});
  if(o.pleat!==0)S.add(0,[0,.95,.095*B],[0,.56,.10*B],{...D,bone:0,r:.040,r2:.052,k:.05}).add(0,[.035,.95,.105*B],[.05,.66,.12*B],{...D,bone:0,r:.020,r2:.028,k:.03,c:o.cloth2||o.cloth});
  if(o.trim)S.mir(3,[.113,hem+.012,-.004],[.112,hem+.036,-.004],{...D,bone:10,r:.080*B,c:o.trim,m:'cloth',pr:.012,k:.01});
  // belt
  if(o.belt!==0){S.add(2,[0,1.035,0],[.137*B,.104*B*(o.belly||1)],{...G,bone:0,r:.017,sq:.35}).add(1,[0,1.03,.112*B*(o.belly||1)],[.034,.036,.016],{...G,bone:0});S.add(1,[0,1.03,.125*B*(o.belly||1)],[.013,.014,.010],{c:'#c01018',m:'bone',k:.002,pr:.008,bone:0})}
  return{S,sk,G,B}}
// find the body surface from outside, so ornaments sit on the skin
function onSkin(S,L,a,y){const d=[sin(a),0,cos(a)];let r=.34;for(let i=0;i<40;i++){const e=S.ev(L,d[0]*r,y,d[2]*r);if(e<.001)break;r-=max(e*.8,.001)}return[d[0]*r,y,d[2]*r]}
function garland(S,y0,y1,w,n,sz,o){const L=S.p.slice();for(let i=0;i<n;i++){const u=i/(n-1)*2-1,p=onSkin(S,L,u*w,mix(y0,y1,Math.pow(abs(u),1.7)));S.add(1,p,typeof sz==='function'?sz(i,u):sz,o)}}
function jewels(S,G,B){const base=S.p.slice(),J={...G,bone:1,k:.005};garland(S,1.375,1.445,1.25,25,[.0115,.0115,.0105],J);garland(S,1.335,1.435,1.30,17,(i,u)=>i===8?[.024,.030,.013]:[.0135,.0185,.010],J);garland(S,1.235,1.425,1.15,31,[.0090,.0090,.0090],{...J,c:'#9c8c70',m:'bone',k:.002});
  const q=onSkin(S,base,0,1.335);S.add(1,[0,1.335,q[2]+.013],[.011,.014,.008],{c:'#b80f1c',m:'bone',k:.002,pr:.008,bone:1});
  const at=(a,b,t)=>lerp3(a,b,t);S.mir(3,at(JT[3],JT[4],.42),at(JT[3],JT[4],.54),{...G,bone:3,r:.067*B}).mir(1,add(at(JT[3],JT[4],.44),[.030,.020,.060]),[.020,.026,.014],{...G,bone:3}).mir(3,at(JT[4],JT[5],.76),at(JT[4],JT[5],.92),{...G,bone:4,r:.036*B,r2:.034*B}).mir(3,[.10,.115,0],[.10,.140,0],{...G,bone:11,r:.043*B})}
function head(S,o){const s={c:o.skin,m:'skin',bone:2,rigid:1,k:.02},h={c:o.hair||'#120c0a',m:'hair',bone:2,rigid:1,k:.025,pr:.002},G={c:'#e8a93a',m:'gold',k:.004,pr:.005,bone:2,rigid:1},w=o.wide||1;
  S.add(1,[0,1.665,-.012],[.077,.098,.094],s).add(1,[0,1.602,.016],[.063*w,.076,.070],s).add(1,[0,1.543,.060],[.026*w,.019,.022],{...s,k:.03}).mir(1,[.036*w,1.600,.050],[.030,.032,.030],{...s,k:.03}).mir(0,[.014,1.656,.078],[.050,1.657,.058],{...s,r:.0115*(o.brow||1),k:.022});
  S.mir(1,[.032,1.635,.080],[.021,.012,.012],{...s,neg:1,k:.018});S.mir(1,[.0315,1.636,.0625],[.0165,.0155,.0165],{...s,k:.004});
  S.add(0,[0,1.650,.080],[0,1.605,.1055],{...s,r:.0065,r2:.0105*(o.nose||1),k:.013}).mir(1,[.0115*(o.nose||1),1.603,.090],[.0078,.0075,.0100],{...s,k:.007});
  S.add(1,[0,1.5765,.0805],[.0235*w,.0058,.0100],{...s,k:.007}).add(1,[0,1.5665,.0790],[.0195*w,.0066,.0095],{...s,k:.007}).mir(1,[.079,1.625,-.006],[.0095,.031,.019],{...s,k:.012});
  // hair
  if(o.hat!=='bald'){S.add(1,[0,1.690,-.030],[.088,.092,.090],h).mir(0,[.076,1.69,-.03],[.080,1.60,-.036],{...h,r:.022,r2:.018}).add(0,[0,1.62,-.075],[0,1.40,-.100],{...h,r:.066,r2:.052,rigid:0}).mir(0,[.055,1.60,-.070],[.105,1.38,-.088],{...h,r:.040,r2:.024,rigid:0}).mir(0,[.082,1.60,-.035],[.120,1.41,.035],{...h,r:.020,r2:.010,rigid:0})}
  if(o.ear!==0)S.mir(1,[.088,1.588,.004],[.0075,.019,.013],G).mir(2,[.090,1.566,.006],[.012,.014],{...G,r:.0045,tilt:1.57});
  if(o.hat==='crown'){S.add(3,[0,1.708,-.012],[0,1.752,-.016],{...G,r:.099,r2:.095}).add(0,[0,1.755,-.018],[0,1.900,-.034],{...G,r:.080,r2:.030,k:.012}).add(1,[0,1.945,-.040],[.017,.034,.017],{...G,k:.01});for(const[y,r]of[[1.756,.097],[1.812,.070],[1.862,.050]])S.add(2,[0,y,-.018-(y-1.756)*.1],[r,r],{...G,r:.0075});
    for(let i=0;i<11;i++){const a=(i-5)*.36,H=i===5?.055:.034;S.add(1,[sin(a)*.099,1.762+H*.4,-.012+cos(a)*.099],[.016,H,.009],{...G,k:.006})}S.add(1,[0,1.748,.092],[.013,.016,.010],{c:'#c80f1c',m:'bone',k:.002,pr:.01,bone:2,rigid:1});for(const x of[-.05,.05])S.add(1,[x,1.738,.074],[.008,.009,.008],{c:'#0f8a4a',m:'bone',k:.002,pr:.01,bone:2,rigid:1})}
  if(o.hat==='jata'){S.add(1,[0,1.795,-.040],[.058,.048,.056],h).add(1,[0,1.845,-.045],[.036,.030,.035],h).add(2,[0,1.765,-.036],[.058,.056],{c:'#7a3a18',m:'bone',k:.004,pr:.004,bone:2,rigid:1,r:.0095});for(let i=0;i<3;i++)S.add(2,[0,1.712+i*.018,-.022],[.083-.008*i,.090-.008*i],{...h,r:.009,tilt:.1*i})}
  if(o.beard){const b={...h,c:o.beard,k:.03,pr:.006};S.add(1,[0,1.535,.050],[.056,.040,.040],b).add(0,[0,1.52,.055],[0,1.30,.110],{...b,r:.048,r2:.016}).mir(0,[.064,1.61,.012],[.045,1.55,.045],{...b,r:.016}).mir(0,[.004,1.590,.094],[.040,1.570,.076],{...b,r:.0075,k:.008})}
  if(o.must){const b={...h,k:.006,pr:.004};S.mir(0,[.003,1.589,.096],[.036,1.582,.084],{...b,r:.0085,r2:.008}).mir(0,[.036,1.582,.084],[.066,1.606,.062],{...b,r:.008,r2:.003})}
  if(o.horn){const b={c:'#cdb98a',m:'bone',bone:2,rigid:1,k:.012,pr:.002};S.mir(0,[.055,1.735,.0],[.115,1.800,-.01],{...b,r:.024,r2:.017}).mir(0,[.115,1.800,-.01],[.125,1.895,.03],{...b,r:.017,r2:.004})}
  if(o.fang)S.mir(0,[.017,1.566,.088],[.021,1.592,.099],{c:'#efe6cf',m:'bone',bone:2,rigid:1,k:.002,pr:.006,r:.0055,r2:.0016});
  return S}
function faceTex(o){const n=512,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');const X=x=>(x/.22+.5)*n,Y=y=>(1.745-y)/.225*n;g.lineCap='round';
  const E=(x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(X(x),Y(y),a/.22*n,b/.225*n,0,0,TAU);g.fill()};
  for(const s of[-1,1]){const x=.0315*s,y=1.636;g.save();g.beginPath();g.moveTo(X(x-s*.0175),Y(y-.001));g.quadraticCurveTo(X(x),Y(y+.0145),X(x+s*.0195),Y(y+.0015));g.quadraticCurveTo(X(x),Y(y-.0105),X(x-s*.0175),Y(y-.001));g.closePath();
    g.fillStyle=o.white||'#e9e4da';g.fill();g.clip();E(x,y+.0008,.0076,.0078,o.iris||'#2a1509');E(x,y+.0008,.0040,.0042,'#050202');E(x+.0022,y+.0036,.0014,.0014,'#ffffff');g.fillStyle='rgba(20,5,5,.35)';g.fillRect(X(x)-60,Y(y+.0125),120,9);g.restore();
    g.strokeStyle='#0c0504';g.lineWidth=5;g.beginPath();g.moveTo(X(x-s*.018),Y(y-.001));g.quadraticCurveTo(X(x),Y(y+.0145),X(x+s*.0225),Y(y+.0025));g.stroke();g.lineWidth=2.5;g.beginPath();g.moveTo(X(x-s*.0175),Y(y-.001));g.quadraticCurveTo(X(x),Y(y-.0105),X(x+s*.0195),Y(y+.0015));g.stroke();
    g.strokeStyle=o.browc||'#120806';for(let i=0;i<3;i++){g.lineWidth=(o.browW||8)-i*2;g.beginPath();g.moveTo(X(x-s*.0155),Y(y+.0185-(o.angry||0)));g.quadraticCurveTo(X(x+s*.004),Y(y+.0275),X(x+s*(.021+.003*i)),Y(y+.0195+(o.angry||0)*.7));g.stroke()}
    const r=g.createRadialGradient(X(s*.042),Y(1.598),2,X(s*.042),Y(1.598),46);r.addColorStop(0,o.blush||'rgba(110,40,50,.07)');r.addColorStop(1,'rgba(150,50,60,0)');g.fillStyle=r;g.fillRect(0,0,n,n)}
  g.fillStyle=o.lip||'#64383f';g.beginPath();g.moveTo(X(-.0235),Y(1.573));g.quadraticCurveTo(X(-.008),Y(1.586),X(0),Y(1.5805));g.quadraticCurveTo(X(.008),Y(1.586),X(.0235),Y(1.573));g.quadraticCurveTo(X(0),Y(1.5535),X(-.0235),Y(1.573));g.fill();g.strokeStyle='rgba(40,8,12,.85)';g.lineWidth=2.6;g.beginPath();g.moveTo(X(-.0245),Y(1.5745));g.quadraticCurveTo(X(0),Y(o.stern?1.5735:1.5675),X(.0245),Y(1.5745));g.stroke();
  if(o.naama){g.strokeStyle='#f4ead2';g.lineWidth=5.5;g.beginPath();g.moveTo(X(-.0095),Y(1.704));g.lineTo(X(-.0055),Y(1.661));g.quadraticCurveTo(X(0),Y(1.653),X(.0055),Y(1.661));g.lineTo(X(.0095),Y(1.704));g.stroke();g.strokeStyle='#c4121e';g.lineWidth=5;g.beginPath();g.moveTo(X(0),Y(1.703));g.lineTo(X(0),Y(1.663));g.stroke()}
  if(o.vib){g.strokeStyle='rgba(235,228,215,.9)';g.lineWidth=5;for(const y of[1.678,1.687,1.696]){g.beginPath();g.moveTo(X(-.034),Y(y-.002));g.quadraticCurveTo(X(0),Y(y+.003),X(.034),Y(y-.002));g.stroke()}E(0,1.676,.0045,.005,'#c4121e')}
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
const BLO=[-.68,-.02,-.26],BHI=[.68,1.52,.26],HLO=[-.15,1.36,-.19],HHI=[.15,2.0,.19];
function recolor(v,a,b){const A=hex(a),B=hex(b);const o=v.slice();for(let i=0;i<o.length;i+=ST)if(abs(o[i+6]-A[0])+abs(o[i+7]-A[1])+abs(o[i+8]-A[2])<.002){o[i+6]=B[0];o[i+7]=B[1];o[i+8]=B[2]}return o}
const KIT={};
const SKIN={ps:'#b98258',gopi:'#a9744c',boy:'#94623e',mal:'#8a5a3a',grd:'#7d5236',kam:'#7a4a34'};
const neck=(H,sk,r=.052)=>H.add(0,[0,1.38,-.012],[0,1.56,.004],{c:sk,m:'skin',bone:2,r,r2:r-.003,k:.03});
// turns sculpted shapes into a loose object that is drawn with its own matrix
function solid(S,lo,hi,s,dt=5){const o={v:[],i:[]};S.mesh(lo,hi,s,o,0);for(let i=0;i<o.v.length;i+=ST){const g=o.v[i+14]===4;o.v[i+11]=g?6:dt;o.v[i+12]=1.6;o.v[i+13]=g?2.4:0;o.v[i+14]=0}const m=mesh(o.v,o.i);m.ink=1;return m}
let COWB=[],COWL=[],COWH=[],SNK,FLU,POT;
const BUILD=[
 [t('Parashurama','பரசுராமர்'),()=>{const sk=SKIN.ps,{S,G,B}=body({skin:sk,bulk:1.12,cloth:'#b5531c',cloth2:'#8a3a12',belt:0,trim:'#e0a030',hem:.36});
   // tiger skin round the waist, prayer beads on neck, arms and wrists
   S.add(3,[0,.80,0],[0,1.02,0],{c:'#c98a34',m:'cloth',k:.012,pr:.012,bone:0,rigid:1,r:.176,r2:.142});for(let i=0;i<26;i++){const a=i*2.4,y=.80+.21*((i*7)%26)/26,r=.176-.034*(y-.80)/.22;S.add(1,[sin(a)*r,y,cos(a)*r],[.012+.010*(i%3),.030,.014],{c:'#2a1408',m:'cloth',k:.002,pr:.016,bone:0,rigid:1})}
   S.add(2,[0,1.035,0],[.150,.116],{c:'#5a2a12',m:'leather',k:.004,pr:.006,bone:0,r:.020,sq:.5});
   const bd={c:'#5a2412',m:'bone',k:.003,pr:.006};garland(S,1.26,1.435,1.2,27,[.0145,.0145,.013],{...bd,bone:1});garland(S,1.12,1.44,1.15,33,[.0135,.0135,.012],{...bd,bone:1});
   S.mir(2,lerp3(JT[3],JT[4],.45),[.062,.062],{...bd,bone:3,r:.010,tilt:.3}).mir(3,lerp3(JT[4],JT[5],.70),lerp3(JT[4],JT[5],.94),{c:'#6a3216',m:'leather',k:.003,pr:.005,bone:4,r:.044,r2:.040});
   const o={v:[],i:[]};S.mesh([BLO[0],BLO[1],-.28],[BHI[0],BHI[1],.28],.0125,o);const H=head(new Sculpt(),{skin:sk,hat:'jata',hair:'#1c100a',beard:'#22130c',ear:0,brow:1.2,wide:1.03});H.add(0,[0,1.38,-.012],[0,1.56,.004],{c:sk,m:'skin',bone:2,r:.058,r2:.055,k:.03});H.mesh(HLO,HHI,.0064,o);KIT.ps={m:mesh(o.v,o.i),face:faceTex({vib:1,stern:1,browW:10,angry:.002,lip:'#7a3c34'})};
   // the axe: handle along z, edge towards -y
   const A={v:[],i:[]};tube(A,[[0,0,-.34],[0,0,.1],[0,0,.70]],()=>.0175,hex('#5a3216'),MAT.leather,9,1);for(const z of[-.34,-.10,.30,.66])tube(A,[[0,0,z],[0,0,z+.035]],()=>.024,hex('#e0a235'),MAT.gold,9);
   const E=new Sculpt(),I={c:'#cfd6de',m:'iron',k:.012,bone:0,pr:.002},Y={c:'#e8a93a',m:'gold',k:.004,bone:0,pr:.004};E.add(1,[0,-.05,.55],[.026,.09,.075],I);for(let i=0;i<9;i++){const a=(i-4)*.26;E.add(1,[0,.06-.33*cos(a),.55+.33*sin(a)],[.010,.050,.060],I).add(1,[0,-.0-.17*cos(a),.55+.17*sin(a)*.9],[.016,.085,.05],I)}E.add(1,[0,.075,.55],[.022,.055,.040],I).add(0,[0,.10,.55],[0,.21,.55],{...I,r:.020,r2:.003}).add(1,[0,-.13,.55],[.022,.030,.030],Y).add(0,[0,0,.68],[0,0,.80],{...I,r:.022,r2:.003});E.mesh([-.06,-.36,.12],[.06,.26,.98],.0115,A,0);for(let i=0;i<A.v.length;i+=ST){if(A.v[i+14]===4||A.v[i+14]>0){A.v[i+14]=0}A.v[i+11]=A.v[i+9]>0?0:1;A.v[i+12]=1;A.v[i+13]=0}AXE=mesh(A.v,A.i)}],
 [t('Spirits of the ice','பனி அசுரர்கள்'),()=>{for(const[k,sk,cl1,big]of[['yak','#7d9db4','#2c4a63',0]]){const{S,G,B}=body({skin:sk,cloth:cl1,cloth2:'#1f100a',bulk:1.32,belly:1.45,hem:.50,gold:'#8a6a34',pleat:1});const M={c:'#5b5650',m:'iron',k:.006,bone:8,rigid:1,pr:.002};
   S.add(0,[-.565,.93,-.22],[-.565,.93,.50],{c:'#3b2413',m:'leather',k:.004,bone:8,rigid:1,r:.017,pr:.003}).add(1,[-.565,.93,.58],[.098,.098,.108],M);for(let i=0;i<10;i++){const a=i*2.4,z=1-2*(i+.5)/10,q=sqrt(1-z*z);S.add(0,[-.565+cos(a)*q*.08,.93+sin(a)*q*.08,.58+z*.085],[-.565+cos(a)*q*.142,.93+sin(a)*q*.142,.58+z*.15],{...M,r:.020,r2:.003})}
   S.mir(3,lerp3(JT[4],JT[5],.55),lerp3(JT[4],JT[5],.92),{...M,bone:4,r:.058,r2:.052}).mir(1,[.215,1.445,0],[.085,.050,.085],{...M,bone:3,k:.01});for(let i=0;i<3;i++)S.mir(0,[.19+i*.035,1.48-.008*i,0],[.205+i*.050,1.555-.018*i,0],{...M,bone:3,r:.017,r2:.003});for(let i=0;i<7;i++){const a=(i-3)*.36;S.add(1,[sin(a)*.135,1.34+abs(i-3)*.02,.03+cos(a)*.115],[.020,.024,.018],{c:'#d8ccb0',m:'bone',k:.004,pr:.004,bone:1})}
   const o={v:[],i:[]};S.mesh([-.74,-.02,-.30],[.74,1.60,.76],big?.018:.0195,o);const H=head(new Sculpt(),{skin:sk,hat:'hair',horn:1,fang:1,must:1,wide:1.16,brow:1.5,nose:1.45,hair:'#dfe8f0'});H.add(0,[0,1.38,-.012],[0,1.56,.004],{c:sk,m:'skin',bone:2,r:.070,r2:.066,k:.03});H.mesh(HLO,HHI,.0088,o);KIT[k]={m:mesh(o.v,o.i),face:faceTex({white:'#dff6ff',iris:'#0d6aa0',angry:.007,browW:13,stern:1,lip:'#33566e'})}}}],
 [t('Creatures','விலங்குகள்'),()=>{for(const[c,d]of[['#e8e0d0','#cbb89a'],['#8a5230','#6a3a20']]){const S=new Sculpt(),m={c,m:'skin',k:.06,bone:0};
    S.add(1,[0,1.00,0],[.33,.35,.74],m).add(1,[0,1.03,-.52],[.30,.31,.30],m).add(1,[0,1.40,.38],[.13,.17,.19],m).add(0,[0,1.12,.55],[0,1.34,.90],{...m,r:.21,r2:.15}).add(1,[0,.98,.66],[.05,.22,.16],{...m,c:d}).add(0,[0,1.12,-.80],[0,.55,-.92],{...m,r:.035,r2:.018,k:.02}).add(1,[0,.50,-.92],[.045,.09,.045],{c:'#2a1c14',m:'hair',k:.01,bone:0});
    for(let i=0;i<16;i++){const a=i/16*TAU;S.add(1,[sin(a)*.215,1.16+cos(a)*.20,.74-cos(a)*.10],[.040,.040,.036],{c:i%2?'#f0a020':'#d8481c',m:'cloth',k:.006,pr:.02,bone:0})}
    COWB.push(solid(S,[-.42,.30,-1.02],[.42,1.66,1.12],.032));
    const H=new Sculpt(),h={...m,k:.04};H.add(1,[0,.02,.10],[.115,.135,.19],h).add(1,[0,-.05,.29],[.080,.085,.11],{...h,c:d}).mir(1,[.17,.03,.0],[.10,.040,.025],{...h,k:.02}).mir(0,[.065,.12,.02],[.15,.24,.0],{c:'#5a4a38',m:'bone',k:.01,bone:0,r:.026,r2:.020}).mir(0,[.15,.24,.0],[.11,.38,.03],{c:'#5a4a38',m:'bone',k:.01,bone:0,r:.020,r2:.006}).mir(1,[.098,.045,.17],[.018,.022,.020],{c:'#0c0706',m:'bone',k:.002,pr:.01,bone:0}).mir(1,[.030,-.045,.395],[.012,.012,.010],{c:'#1a0f0c',m:'bone',k:.002,pr:.01,bone:0});
    COWH.push(solid(H,[-.32,-.20,-.16],[.32,.44,.44],.020));
    const E=new Sculpt();E.add(0,[0,.05,0],[0,-.36,0],{...m,r:.115,r2:.065}).add(0,[0,-.36,0],[0,-.74,.01],{...m,r:.060,r2:.048}).add(1,[0,-.76,.02],[.060,.045,.075],{c:'#2a1c14',m:'bone',k:.01,bone:0});COWL.push(solid(E,[-.16,-.84,-.16],[.16,.18,.16],.028))}
   // one hooded head of Kaliya
   const S=new Sculpt(),g={c:'#1f5a78',m:'skin',k:.10,bone:0},y={c:'#b8a24a',m:'skin',k:.05,bone:0};
   S.add(1,[0,-.50,-.12],[.80,.84,.17],g).add(1,[0,-.52,-.02],[.54,.66,.12],{...y,k:.06}).add(1,[0,0,.22],[.44,.25,.62],g).add(1,[0,-.09,.62],[.32,.17,.30],g).add(1,[0,-.20,.42],[.30,.09,.42],{...y,k:.04}).add(0,[0,-.9,-.10],[0,-1.5,-.22],{...g,r:.34,r2:.32});for(let i=0;i<5;i++)S.add(1,[0,-.18-.20*i,.095-.018*i],[.34-.03*i,.035,.05],{c:'#d8c878',m:'skin',k:.03,bone:0,pr:.01});
   S.mir(1,[.30,.075,.50],[.075,.075,.085],{c:'#ffb020',m:'glow',k:.004,pr:.02,bone:0}).mir(1,[.335,.080,.545],[.030,.060,.050],{c:'#100404',m:'bone',k:.002,pr:.05,bone:0}).mir(0,[.13,-.17,.80],[.12,-.40,.86],{c:'#f2ead2',m:'bone',k:.004,pr:.01,bone:0,r:.030,r2:.004}).mir(1,[.10,.0,.90],[.022,.018,.018],{c:'#0c1410',m:'bone',k:.004,pr:.02,bone:0});
   for(let i=0;i<7;i++)S.add(1,[(i-3)*.12,.235-abs(i-3)*.020,.16],[.05,.035,.07],{c:'#e8a93a',m:'gold',k:.01,pr:.012,bone:0});S.mir(1,[.40,-.34,-.17],[.16,.20,.06],{c:'#0c2c40',m:'skin',k:.02,pr:.02,bone:0});SNK=solid(S,[-.92,-1.60,-.60],[.92,.42,1.04],.040,2);
   const P=new Props();P.lathe([0,0,0],[[.02,0],[.17,.03],[.24,.14],[.22,.25],[.13,.32],[.13,.35],[.17,.38],[.16,.40]],'#a8502a',{d:5});P.lathe([0,.36,0],[[.15,0],[.12,.06],[.05,.10],[0,.11]],'#fff6dc',{d:0,ro:.35});POT=P.done();POT.ink=1}],
 [t('Kartavirya and his army','கார்த்தவீரியனும் படையும்'),()=>{const M={c:'#6a6660',m:'iron',k:.006,pr:.004},GG={c:'#e8a93a',m:'gold',k:.004,pr:.004};
   {const{S}=body({skin:SKIN.mal,cloth:'#9a2418',cloth2:'#6a160e',bulk:1.30,belly:1.22,hem:.56,gold:'#8a6a34'});S.mir(3,lerp3(JT[3],JT[4],.40),lerp3(JT[3],JT[4],.52),{c:'#3a1a10',m:'leather',k:.004,pr:.004,bone:3,r:.082});const o={v:[],i:[]};S.mesh([-.76,-.02,-.30],[.76,1.60,.34],.0175,o);const H=head(new Sculpt(),{skin:SKIN.mal,hat:'bald',must:1,wide:1.14,brow:1.35,nose:1.25,ear:0});H.add(1,[0,1.700,-.030],[.084,.082,.086],{c:'#1a0f0a',m:'hair',bone:2,rigid:1,k:.02}).add(1,[0,1.800,-.045],[.034,.038,.034],{c:'#1a0f0a',m:'hair',bone:2,rigid:1,k:.02});neck(H,SKIN.mal,.072);H.mesh(HLO,HHI,.0088,o);KIT.mal={m:mesh(o.v,o.i),face:faceTex({angry:.005,browW:11,stern:1,lip:'#6a3028'})};KIT.mal2={m:mesh(recolor(recolor(o.v,'#9a2418','#1f3a5c'),'#6a160e','#142640'),o.i),face:KIT.mal.face}}
   {const{S}=body({skin:SKIN.grd,cloth:'#5a1a26',cloth2:'#3a1018',bulk:1.10,hem:.42,gold:'#8a6a34'});S.add(1,[0,1.25,.004],[.176,.165,.128],{...M,bone:1,k:.012}).mir(1,[.215,1.44,0],[.080,.050,.080],{...M,bone:3,k:.01}).mir(3,lerp3(JT[4],JT[5],.50),lerp3(JT[4],JT[5],.92),{...M,bone:4,r:.050,r2:.044});S.add(0,[-.565,.93,-.20],[-.565,.93,.52],{c:'#3b2413',m:'leather',k:.004,bone:8,rigid:1,r:.018,pr:.003}).add(1,[-.565,.93,.60],[.085,.085,.12],{...M,bone:8,rigid:1});
    const o={v:[],i:[]};S.mesh([-.72,-.02,-.30],[.72,1.60,.76],.0185,o);const H=head(new Sculpt(),{skin:SKIN.grd,hat:'hair',must:1,wide:1.06,brow:1.2,ear:0});H.add(1,[0,1.725,-.018],[.104,.090,.108],{...M,bone:2,rigid:1,k:.01}).add(0,[0,1.80,-.02],[0,1.90,-.03],{...GG,bone:2,rigid:1,r:.018,r2:.005});neck(H,SKIN.grd,.058);H.mesh(HLO,HHI,.0092,o);KIT.grd={m:mesh(o.v,o.i),face:faceTex({angry:.004,browW:10,stern:1,lip:'#5a2a24'})}}
   {const{S,G,B}=body({skin:SKIN.kam,cloth:'#5a0f14',cloth2:'#7d1a1e',trim:'#e0a030',bulk:1.20,hem:.22});jewels(S,G,B);S.add(1,[0,1.25,.010],[.150*B,.11,.112*B],{...G,bone:1,k:.012,pr:.002}).mir(1,[.215,1.445,0],[.088,.052,.085],{...G,bone:3,k:.01});
    S.add(3,[-.565,.93,-.10],[-.565,.93,.07],{c:'#3a1a10',m:'leather',k:.003,bone:8,rigid:1,r:.017,pr:.003}).add(1,[-.565,.93,.085],[.030,.070,.016],{...G,bone:8,rigid:1}).add(1,[-.565,.93,.52],[.010,.036,.44],{c:'#c9ced6',m:'iron',k:.003,bone:8,rigid:1,pr:.003});
    const o={v:[],i:[]};S.mesh([-.74,-.02,-.28],[.74,1.60,1.0],.0155,o);const H=head(new Sculpt(),{skin:SKIN.kam,hat:'crown',must:1,wide:1.08,brow:1.3,nose:1.15});neck(H,SKIN.kam,.062);H.mesh(HLO,HHI,.0085,o);KIT.kamsa={m:mesh(o.v,o.i),face:faceTex({white:'#efe2c4',iris:'#5a1206',angry:.006,browW:12,stern:1,vib:1,lip:'#5a2020'})}}}]];

// Kartavirya's extra arms: drawn as loose pieces around his shoulders
let AXE,ARM=[];
function armMeshes(){for(const w of[0,1]){const S=new Sculpt(),k={c:SKIN.kam,m:'skin',k:.03,bone:0},g={c:'#e8a93a',m:'gold',k:.004,bone:0,pr:.004};S.add(0,[0,0,0],[0,0,.32],{...k,r:.056,r2:.044}).add(0,[0,0,.32],[0,.24,.46],{...k,r:.044,r2:.030}).add(1,[0,.27,.475],[.036,.042,.034],k).add(3,[0,0,.12],[0,0,.18],{...g,r:.066}).add(3,[0,.15,.41],[0,.20,.436],{...g,r:.044});
   if(w)S.add(0,[0,.27,.36],[0,.27,.78],{c:'#3b2413',m:'leather',k:.003,bone:0,r:.014}).add(1,[0,.27,.86],[.075,.075,.10],{c:'#7a746c',m:'iron',k:.006,bone:0});else S.add(3,[0,.27,.36],[0,.27,.54],{...g,r:.015}).add(1,[0,.27,.56],[.05,.016,.016],g).add(1,[0,.27,.88],[.010,.030,.34],{c:'#c9ced6',m:'iron',k:.003,bone:0});ARM.push(solid(S,[-.14,-.12,-.10],[.14,.42,1.26],.018,0))}}

// ---------- posing ----------
const DIRA=norm(sub(JT[4],JT[3])),DIRF=norm(sub(JT[5],JT[4])),mir3=v=>[-v[0],v[1],v[2]],LA=len(sub(JT[4],JT[3])),LF=len(sub(JT[5],JT[4])),DN=[0,-1,0];
const DTH=[norm(sub(JT[10],JT[9])),norm(sub(JT[13],JT[12]))],DSH=[norm(sub(JT[11],JT[10])),norm(sub(JT[14],JT[13]))];
function ik(s,t,pole){let d=sub(t,s),l=len(d);const m=LA+LF-.004;if(l>m){d=mul(d,m/l);l=m}const n=norm(d),a=cl((LA*LA+l*l-LF*LF)/(2*LA*l),-1,1);let q=sub(pole,mul(n,dot(pole,n)));q=norm(q);const e=add(mul(n,a*LA),mul(q,sqrt(1-a*a)*LA));return[norm(e),norm(sub(d,e))]}
// ten heads: slot offsets beside the main head
const HS=[1,-1,2,-2,3,-3,4,-4,5].map(i=>[i*.135,-.0035*i*i,-.016*abs(i),i]);
function pose(c,dt){const p=c.a;p.t=(p.t||0)+dt;const br=sin(p.t*1.7+(c.id||0))*.012,sp=cl(p.sp,0,1.25),run=ss(.35,.9,sp),ph=p.ph||0,s1=sin(ph),aim=p.aim||0,atk=p.atk,hit=p.hit||0;
  const Q=new Array(24),X=new Array(24);const heavy=c.heavy?1:0;
  let lean=.05+sp*.20-(aim*.10)+heavy*.12-hit*.35, tw=s1*.16*sp*(1-aim), sw=heavy*sin(ph)*.05*sp;
  let atY=0,atX=0;if(p.pn>=0){const u=p.pn<.35?ss(0,.35,p.pn):1-ss(.45,1,p.pn);atY=(p.ps?-1:1)*.55*u;atX=.16*u}if(atk>=0){const u=atk<.45?ss(0,.45,atk):1-ss(.45,.62,atk);atY=mix(-.0,-.75,u)+(atk>.45?ss(.45,.6,atk)*(1-ss(.8,1,atk))*.7:0);atX=(atk>.45?ss(.45,.62,atk)*(1-ss(.8,1,atk))*.55:-.2*u)}
  const qP=qm(qY(-.55*aim-tw*.8+atY*.4),qm(qZ(sw),qX(lean*.45+(p.sit?0:0)))),qC=qm(qY(-1.02*aim+tw+atY),qm(qZ(-sw*.6),qX(lean+br+atX-aim*(p.pitch||0)*.55)));
  Q[0]=qP;Q[1]=qC;Q[2]=qm(qY((p.look||0)+(1-aim)*tw*.3+atY*.3),qX(lean*.25-(p.pitch||0)*(.4+.6*aim)+hit*-.3+(p.sit?.08:0)+atX*.3));
  const mA=p.mA||0,sd_=[sin(mA),cos(mA)],low=[];const legs=[];
  for(let i=0;i<2;i++){const q=ph+i*PI,sg=i?-1:1;let A=sin(q)*mix(.42,.82,run)*min(sp*1.3,1)+.12*run*sp,K=.10+max(0,cos(q))*mix(.75,1.55,run)*min(sp*1.4,1)+max(0,-sin(q))*.35*run*sp;let out=.06+.03*heavy;
    if(sp<.5&&!p.sit){const k=1-sp/.5;A+=(aim*(i?-.30:.34)+(1-aim)*(i?-.06:.10)+heavy*(i?-.15:.2))*k;K+=(.10*aim+.05+heavy*.2)*k;out+=(.05+.06*aim)*k}
    if(p.air){A=mix(A,i?-.35:.75,p.air);K=mix(K,i?.9:1.25,p.air)}if(p.sit){A=1.38;K=2.45;out=.95}if(p.dance>0){const up=(p.leg||0)===i;A=mix(A,up?1.15:-.02,p.dance);K=mix(K,up?1.75:.16,p.dance);out=mix(out,up?.75:.10,p.dance)}
    const dr=a=>norm([sd_[0]*sin(a)+sg*out*cos(a)*(p.sit?0:1),-cos(a),sd_[1]*sin(a)]);let th=dr(A),shn=dr(A-K);if(p.sit){th=norm([sg*.80,-.16,.58]);shn=norm([-sg*.96,-.10,-.10+.1*i])}
    const hq=qarc(DTH[i],th),l=qr(qi(hq),shn),kq=qm(hq,qarc(DSH[i],l));const pitchF=p.sit?.6:cl(-(A-K)*.55-max(0,cos(q))*.25*sp,-.5,.9);legs.push([hq,kq,qm(p.sit?kq:qY(aim*(i?-.9:-.1)+sg*.12+mA*.0),qX(pitchF))])}
  Q[9]=legs[0][0];Q[10]=legs[0][1];Q[11]=legs[0][2];Q[12]=legs[1][0];Q[13]=legs[1][1];Q[14]=legs[1][2];
  X[0]=[0,0,0];const j=(i,k)=>{X[i]=add(X[k],qr(Q[k],sub(JT[i],JT[k])))};j(9,0);j(12,0);j(10,9);j(11,10);j(13,12);j(14,13);
  let ft=9;for(const i of[11,14]){for(const o of[[0,-.075,-.05],[0,-.075,.15]])ft=min(ft,X[i][1]+qr(Q[i],o)[1])}let hy=-ft;if(p.sit)hy=.13;else hy+=run*sp*.045*max(0,abs(cos(ph))-.35);
  for(const i of[0,9,10,11,12,13,14])X[i][1]+=hy;j(1,0);j(2,1);
  const arms=(i,sgn,ua,fa)=>{const k=sgn>0?3:6;const bA=sgn>0?DIRA:mir3(DIRA),bF=sgn>0?DIRF:mir3(DIRF);const a=qm(Q[1],qarc(bA,qr(qi(Q[1]),ua))),f=qm(a,qarc(bF,qr(qi(a),fa)));Q[k]=a;Q[k+1]=f;Q[k+2]=f;j(k,1);j(k+1,k);j(k+2,k+1)};
  // free arms in character space
  const fr=(sgn,phs)=>{const w=sin(phs)*sp*mix(.55,.95,run),bend=mix(.28,1.45,run*min(sp,1))+heavy*.35;const o=.16+.10*heavy+.05*sp;const u=norm([sgn*o,-cos(w),sin(w)+.02]),f=norm([sgn*(o*.7-.12*run),-cos(w+bend),sin(w+bend)]);return[u,f]};
  let L=fr(1,ph+PI),Rr=fr(-1,ph);
  if(p.sit){L=[norm([.42,-.86,.30]),norm([.10,-.35,.93])];Rr=[norm([-.42,-.86,.30]),norm([-.10,-.35,.93])]}
  if(p.pray){L=[norm([.30,-.86,.42]),norm([-.62,.42,.66])];Rr=[mir3(L[0]),mir3(L[1])]}
  if(p.bless){Rr=[norm([-.35,-.80,.48]),norm([-.10,.85,.50])]}
  if(aim>0){j(3,1);j(6,1);const cp=cos(p.pitch||0),sy=sin(p.pitch||0),d=[0,sy,cp],pull=p.pull||0;const an=add(X[2],[-.055,.085,.075]);const gh=add(add(X[2],[.02,.02,0]),d,.66);const nk=lerp3(add(gh,d,-.20),add(an,d,-.02),pull);
    const l=ik(X[3],gh,[.6,-.8,0]),r=ik(X[6],nk,[-.9,.18,-.35]);const m=(a,b)=>norm(lerp3(a,b,aim));L=[m(L[0],l[0]),m(L[1],l[1])];Rr=[m(Rr[0],r[0]),m(Rr[1],r[1])];p.nk=nk;p.gh=gh}
  if(atk>=0){const u=atk<.45?ss(0,.45,atk):1-ss(.45,.62,atk)*1;const A=atk<.45?mix(-.3,2.75,u):mix(2.75,.55,ss(.45,.62,atk)),e=atk>.8?ss(.8,1,atk):0;const ar=[norm([-.35,-cos(A),sin(A)]),norm([-.05,-cos(A+(atk<.45?.9*u:.25)),sin(A+(atk<.45?.9*u:.25))])];Rr=[norm(lerp3(ar[0],Rr[0],e)),norm(lerp3(ar[1],Rr[1],e))];L=[norm([.55,-.6,.35+.3*u]),norm([.15,.1,.95])]}
  if(p.cast>0){const u=p.cast;const l=[norm([.75,.55,.25]),norm([.25,.93,.2])];L=[norm(lerp3(L[0],l[0],u)),norm(lerp3(L[1],l[1],u))]}
  // holding up the hill, playing the flute, punching, dancing
  const bl=(u,l,rr)=>{if(l)L=[norm(lerp3(L[0],l[0],u)),norm(lerp3(L[1],l[1],u))];if(rr)Rr=[norm(lerp3(Rr[0],rr[0],u)),norm(lerp3(Rr[1],rr[1],u))]};
  if(p.dance>0){const w=sin(p.t*5)*.12;bl(p.dance,[[.86,.18+w,.30],[.30,.90,.25]],[[-.90,-.05-w,.25],[-.45,.45,.75]])}
  if(p.lift>0)bl(p.lift,[[.13,.985,.06],[.03,.998,.04]],[[-.52,-.80,-.10],[.62,-.35,.55]]);
  if(p.flute>0){j(3,1);j(6,1);const mo=add(X[2],qr(Q[2],mul([0,.095,.115],c.hs||1))),l=ik(X[3],add(mo,[-.10,-.035,.035]),[.75,-.65,.1]),r=ik(X[6],add(mo,[-.32,-.050,.0]),[-.7,-.7,.1]);bl(p.flute,l,r);p.mo=mo}
  if(p.pn>=0){const u=p.pn<.35?ss(0,.35,p.pn):1-ss(.45,1,p.pn),f=[norm([-.05,.02,1]),norm([.05,.04,1])];if(p.ps)bl(u,[mir3(f[0]),mir3(f[1])],[[-.4,-.75,-.45],[-.1,.25,.95]]);else bl(u,[[.4,-.75,-.45],[.1,.25,.95]],f)}
  if(p.guard>0)bl(p.guard,[[.35,-.72,.55],[-.25,.72,.60]],[[-.35,-.72,.55],[.25,.72,.60]]);
  if(hit>0&&!(atk>=0)){L=[norm(add(L[0],[.5*hit,.4*hit,.2])),L[1]];Rr=[norm(add(Rr[0],[-.5*hit,.4*hit,.2])),Rr[1]]}
  arms(0,1,...L);arms(1,-1,...Rr);
  if(0)for(let h=0;h<9;h++){const s=HS[h],al=c.heads[h],k=al;const wob=sin(p.t*1.3+h)*.05;Q[15+h]=qm(Q[1],qm(qY(s[3]*.09+wob),qX(-.05+sin(p.t*1.7+h*2)*.04)));X[15+h]=add(X[1],qr(Q[1],sub(add(JT[2],[s[0],s[1]+.02,s[2]]),JT[1])));c.hk[h]=k}
  // fall
  let root=qY(c.yaw),rp=[c.x,c.y,c.z];const S=c.s||1;if(p.die>0){const e=p.die*p.die*(3-2*p.die);root=qm(root,qX(-1.45*e));rp=add(rp,[0,.16*e*S,0])}if(p.flip>0){const e=TAU*(1-p.flip);root=qm(root,qX(e));rp=add(add(rp,[0,1*S,0]),qr(root,[0,-1*S,0]))}
  const M=c.B||(c.B=new Float32Array(384)),W=c.W||(c.W=[]);for(let i=0;i<(15);i++){const jt=i<15?JT[i]:JT[2],k=i===2?(c.hs||1):1,q=qm(root,Q[i]),x=add(rp,qr(root,X[i]),S);W[i]=x;const m=qmat(q,[0,0,0],S*k),o=[m[0]*jt[0]+m[4]*jt[1]+m[8]*jt[2],m[1]*jt[0]+m[5]*jt[1]+m[9]*jt[2],m[2]*jt[0]+m[6]*jt[1]+m[10]*jt[2]];m[12]=x[0]-o[0];m[13]=x[1]-o[1];m[14]=x[2]-o[2];M.set(m,i*16)}
  c.root=root;c.Q=Q;return c}
const wpt=(c,v)=>add([c.x,c.y,c.z],qr(c.root,v),c.s||1);

// ---------- bow, arrow, cloth ----------
function tube(o,pts,rad,col,mat,seg=8,det=0){const b=o.v.length/ST;let up=[.01,1,.02];pts.forEach((p,i)=>{const t=norm(sub(pts[min(i+1,pts.length-1)],pts[max(i-1,0)]));let x=cross(up,t);if(len(x)<.01)x=cross([1,0,0],t);x=norm(x);const y=cross(t,x);const r=rad(i/(pts.length-1));for(let k=0;k<=seg;k++){const a=k/seg*TAU,n=add(mul(x,cos(a)),mul(y,sin(a)));o.v.push(...add(p,n,r),...n,...(typeof col==='function'?col(i/(pts.length-1)):col),mat[1],mat[2],det,1,0,0);if(i&&k){const q=b+i*(seg+1)+k;o.i.push(q-1,q-seg-2,q,q,q-seg-2,q-seg-1)}}});return o}
let BOWM,ARRM;
function bowMeshes(){const o={v:[],i:[]},g=hex('#e2a433'),r=hex('#7a1d12');const pt=t=>{const u=abs(t);return[0,t*.70,-.30*u*u+.10*Math.pow(u,6)*1.4+.0]};const P=[];for(let i=-18;i<=18;i++)P.push(pt(i/18));tube(o,P,t=>{const u=abs(t*2-1);return u<.12?.021:mix(.019,.008,u)},t=>{const u=abs(t*2-1);return u<.12?r:u>.86||(u>.42&&u<.5)?hex('#b8860f'):g},MAT.gold,10,0);
  for(const s of[-1,1]){const e=pt(s);tube(o,[e,add(e,[0,.03*s,.03]),add(e,[0,.05*s,.065])],t=>.009*(1-t*.6),g,MAT.gold,8)}BOWM=mesh(o.v,o.i);BOWM.tip=pt(1);
  const a={v:[],i:[]};tube(a,[[0,0,0],[0,0,.78]],()=>.0055,hex('#8a5a2c'),MAT.leather,6);tube(a,[[0,0,.76],[0,0,.79],[0,0,.87]],t=>t<.4?.014*(1-t):.0012+.012*(1-t),hex('#d9dce2'),MAT.iron,6);for(let k=0;k<3;k++){const q=k*TAU/3,n=[cos(q),sin(q),0],m=[-sin(q),cos(q),0],b=a.v.length/ST;for(const[z,h]of[[.015,.004],[.0,.030],[.10,.026],[.15,.004]])a.v.push(...add(mul(n,h),[0,0,z]),...m,...hex(k?'#e8e0cc':'#c9251c'),0,.8,0,1,0,0);a.i.push(b,b+1,b+2,b,b+2,b+3)}ARRM=mesh(a.v,a.i)}
class Cloth{constructor(bone,off,n=9,L=.86,w=.115,col='#b3231c'){Object.assign(this,{bone,off,n,L,w,col:hex(col),gd:hex('#c98a24')});this.p=null;const ix=[];for(let i=0;i<n-1;i++)for(let k=0;k<3;k++){const a=i*4+k;ix.push(a,a+4,a+1,a+1,a+4,a+5)}this.v=new Float32Array(n*4*ST);this.m=mesh(this.v,ix,1)}
  step(c,dt,wind){const q=qm(c.root,c.Q[1]),o=add(c.W[1],qr(q,this.off),c.s||1),sg=this.L/(this.n-1);if(!this.p||len(sub(this.p[0],o))>1.5){this.p=[];for(let i=0;i<this.n;i++)this.p.push(add(o,[0,-i*sg,0]));this.o=this.p.map(x=>[...x])}
    const back=qr(c.root,[0,0,-1]);dt=min(dt,.033);this.p.forEach((p,i)=>{if(!i)return;let v=mul(sub(p,this.o[i]),.90);const vl=len(v);if(vl>.07)v=mul(v,.07/vl);this.o[i]=[...p];const g=wind*(.6+.5*sin(c.a.t*3+i*.7));p[0]+=v[0]+(back[0]*1.2+g)*dt*dt*4;p[1]+=v[1]-15*dt*dt;p[2]+=v[2]+(back[2]*1.2+g*.5)*dt*dt*4});
    const cx=c.x,cz=c.z;for(let k=0;k<3;k++){this.p[0]=o;for(let i=1;i<this.n;i++){const a=this.p[i-1],b=this.p[i],d=sub(b,a),l=len(d)||1;const f=(l-sg)/l;this.p[i]=add(b,d,-f);const e=this.p[i],loc=[e[0]-cx,e[2]-cz],bz=loc[0]*back[0]+loc[1]*back[2];if(bz<.17&&e[1]<c.y+1.35){e[0]+=back[0]*(.17-bz);e[2]+=back[2]*(.17-bz)}if(e[1]<c.y+.12)e[1]=c.y+.12}}
    const rt=qr(c.root,[1,0,0]),V=this.v;for(let i=0;i<this.n;i++){const t=norm(sub(this.p[min(i+1,this.n-1)],this.p[max(i-1,0)])),w=this.w*(.55+.45*min(1,i/3));const s=norm(sub(rt,mul(t,dot(rt,t)))),nn=cross(s,t);for(let k=0;k<4;k++){const u=(k-1.5)/1.5,z=(k===1||k===2)?.018*sin(i*1.3+c.a.t*2):-.006;const at=add(add(this.p[i],s,u*w),nn,z),e=k===0||k===3||i>this.n-2;V.set([...at,...norm(add(nn,s,u*.35)),...(e?this.gd:this.col),0,.75,e?0:0,1,0,0],(i*4+k)*ST)}}
    gl.bindBuffer(gl.ARRAY_BUFFER,this.m.vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,V)}}
