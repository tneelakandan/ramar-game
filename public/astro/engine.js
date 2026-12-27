// Positions of the sun, moon and planets, and the Tamil almanac made from them. Everything runs on the visitor's phone.
// Moon: Meeus, Astronomical Algorithms, ch. 47. Mercury, Venus, Mars: JPL approximate elements. Jupiter, Saturn: Schlyter with perturbations. Ayanamsa: Lahiri.
const ASTRO=(()=>{const D=Math.PI/180,mod=(x,n=360)=>((x%n)+n)%n,sin=x=>Math.sin(x*D),cos=x=>Math.cos(x*D),atan2=(y,x)=>mod(Math.atan2(y,x)/D);
const jd=ms=>ms/864e5+2440587.5,ms=j=>(j-2440587.5)*864e5;
const DT=[[1900,-3],[1910,10],[1920,21],[1930,24],[1940,24],[1950,29],[1960,33],[1970,40],[1980,51],[1990,57],[2000,64],[2010,66],[2020,69],[2030,70],[2060,85],[2100,120]];
const deltaT=j=>{const y=2000+(j-2451545)/365.25;if(y<=1900)return-3;for(let i=1;i<DT.length;i++)if(y<=DT[i][0]){const[a,b]=DT[i-1],[c,d]=DT[i];return b+(d-b)*(y-a)/(c-a)}return 120};
const tt=j=>j+deltaT(j)/86400,cent=j=>(tt(j)-2451545)/36525;
const ayan=T=>23.853222+1.3968876*T+.000307*T*T;
const MOON='0 0 1 0 6288774,2 0 -1 0 1274027,2 0 0 0 658314,0 0 2 0 213618,0 1 0 0 -185116,0 0 0 2 -114332,2 0 -2 0 58793,2 -1 -1 0 57066,2 0 1 0 53322,2 -1 0 0 45758,0 1 -1 0 -40923,1 0 0 0 -34720,0 1 1 0 -30383,2 0 0 -2 15327,0 0 1 2 -12528,0 0 1 -2 10980,4 0 -1 0 10675,0 0 3 0 10034,4 0 -2 0 8548,2 1 -1 0 -7888,2 1 0 0 -6766,1 0 -1 0 -5163,1 1 0 0 4987,2 -1 1 0 4036,2 0 2 0 3994,4 0 0 0 3861,2 0 -3 0 3665,0 1 -2 0 -2689,2 0 -1 2 -2602,2 -1 -2 0 2390,1 0 1 0 -2348,2 -2 0 0 2236,0 1 2 0 -2120,0 2 0 0 -2069,2 -2 -1 0 2048,2 0 1 -2 -1773,2 0 0 2 -1595,4 -1 -1 0 1215,0 0 2 2 -1110,3 0 -1 0 -892,2 1 1 0 -810,4 -1 -2 0 759,0 2 -1 0 -713,2 2 -1 0 -700,2 1 -2 0 691,2 -1 0 -2 596,4 0 1 0 549,0 0 4 0 537,4 -1 0 0 520,1 0 -2 0 -487,2 1 0 -2 -399,0 0 2 -2 -381,1 1 1 0 351,3 0 -2 0 -340,4 0 -3 0 330,2 -1 2 0 327,0 2 1 0 -323,1 1 -1 0 299,2 0 3 0 294'.split(',').map(s=>s.split(' ').map(Number));
function moon(T){const L=218.3164477+481267.88123421*T-.0015786*T*T+T**3/538841,d=297.8501921+445267.1114034*T-.0018819*T*T,m=357.5291092+35999.0502909*T-.0001536*T*T,n=134.9633964+477198.8675055*T+.0087414*T*T,f=93.272095+483202.0175233*T-.0036539*T*T,E=1-.002516*T-.0000074*T*T;let s=3958*sin(119.75+131.849*T)+1962*sin(L-f)+318*sin(53.09+479264.29*T);for(const[a,b,c,e,k]of MOON)s+=k*E**Math.abs(b)*sin(a*d+b*m+c*n+e*f);return mod(L+s/1e6)}
function sun(T){const L=280.46646+36000.76983*T+.0003032*T*T,m=357.52911+35999.05029*T-.0001537*T*T,C=(1.914602-.004817*T-.000014*T*T)*sin(m)+(.019993-.000101*T)*sin(2*m)+.000289*sin(3*m);return mod(L+C-.00569)}
const EL={me:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,.00000037,.00001906,-.00594749,149472.67411175,.16047689,-.12534081],ve:[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,.0000039,-.00004107,-.0007889,58517.81538729,.00268329,-.27769418],ea:[1.00000261,.01671123,-.00001531,100.46457166,102.93768193,0,.00000562,-.00004392,-.01294668,35999.37244981,.32327364,0],ma:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,.00001847,.00007882,-.00813131,19140.30268499,.44441088,-.29257343],ju:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-.00011607,-.00013253,-.00183714,3034.74612775,.21252668,.20469106],sa:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.0012506,-.00050991,.00193609,1222.49362201,-.41897216,-.28867794]};
const kepler=(M,e)=>{M=mod(M)*D;let E=M+e*Math.sin(M);for(let i=0;i<12;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return E};
const place=(a,e,i,N,w,M)=>{const E=kepler(M,e),x=a*(Math.cos(E)-e),y=a*Math.sqrt(1-e*e)*Math.sin(E),u=atan2(y,x)+w,r=Math.hypot(x,y);return[r*(cos(N)*cos(u)-sin(N)*sin(u)*cos(i)),r*(sin(N)*cos(u)+cos(N)*sin(u)*cos(i)),r*sin(u)*sin(i)]};
// heliocentric, in the equinox of date
const jpl=(p,T)=>{const e=EL[p],v=k=>e[k]+e[k+6]*T,pr=1.396971*T+.0003086*T*T;return place(v(0),v(1),v(2),v(5)+pr,v(4)-v(5),v(3)-v(4))};
const outer=(p,T)=>{const d=T*36525+1.5,Mj=19.895+.0830853001*d,Ms=316.967+.0334442282*d;const v=p==='ju'?place(5.20256,.048498+4.469e-9*d,1.303-1.557e-7*d,100.4542+2.76854e-5*d,273.8777+1.64505e-5*d,Mj):place(9.55475,.055546-9.499e-9*d,2.4886-1.081e-7*d,113.6634+2.3898e-5*d,339.3939+2.97661e-5*d,Ms);
 const c=p==='ju'?-.332*sin(2*Mj-5*Ms-67.6)-.056*sin(2*Mj-2*Ms+21)+.042*sin(3*Mj-5*Ms+21)-.036*sin(Mj-2*Ms)+.022*cos(Mj-Ms)+.023*sin(2*Mj-3*Ms+52)-.016*sin(Mj-5*Ms-69):.812*sin(2*Mj-5*Ms-67.6)-.229*cos(2*Mj-4*Ms-2)+.119*sin(Mj-2*Ms-3)+.046*sin(2*Mj-6*Ms-69)+.014*sin(Mj-3*Ms+32);
 return[v[0]*cos(c)-v[1]*sin(c),v[0]*sin(c)+v[1]*cos(c),v[2]]};
const planet=(p,T,f)=>{f=f||(p==='ju'||p==='sa'?outer:jpl);let t=T,g;for(let i=0;i<2;i++){const a=f(p,t),b=jpl('ea',t);g=a.map((x,k)=>x-b[k]);t=T-Math.hypot(...g)*.0057755/36525}return atan2(g[1],g[0])};
const node=T=>mod(125.0445479-1934.1362891*T+.0020754*T*T);
const TROP={su:sun,mo:moon,ma:T=>planet('ma',T),me:T=>planet('me',T),ju:T=>planet('ju',T),ve:T=>planet('ve',T),sa:T=>planet('sa',T),ra:node,ke:T=>node(T)+180},ORDER=['su','mo','ma','me','ju','ve','sa','ra','ke'];
const lon=(p,j)=>{const T=cent(j);return mod(TROP[p](T)-ayan(T))};
const retro=(p,j)=>p!=='su'&&p!=='mo'&&p!=='ra'&&p!=='ke'&&mod(lon(p,j+.5)-lon(p,j-.5)+180)-180<0;
const gmst=j=>{const T=(j-2451545)/36525;return mod(280.46061837+360.98564736629*(j-2451545)+.000387933*T*T)},obl=T=>23.4392911-.0130042*T;
const lagna=(j,la,lo)=>{const T=cent(j),th=gmst(j)+lo,e=obl(T);return mod(atan2(cos(th),-(sin(th)*cos(e)+Math.tan(la*D)*sin(e)))-ayan(T))};
const alt=(j,la,lo)=>{const T=cent(j),l=sun(T),e=obl(T),ra=atan2(sin(l)*cos(e),cos(l)),de=Math.asin(sin(l)*sin(e))/D,h=gmst(j)+lo-ra;return Math.asin(sin(la)*sin(de)+cos(la)*cos(de)*cos(h))/D};
const root=(f,a,b)=>{let x=f(a);for(let i=0;i<40;i++){const m=(a+b)/2,y=f(m);if(x<0===y<0){a=m;x=y}else b=m}return(a+b)/2};
// jn: any moment; gives the sunrise and sunset of that civil day (midnight at the place = j0)
const rise=(j0,la,lo)=>{const n=j0+.5,f=t=>alt(t,la,lo)+.833;return f(j0)<0&&f(n)>0&&f(j0+1)<0?[root(f,j0,n),root(f,n,j0+1)]:null};
// when does an angle that grows with time reach the next multiple of step?
const nextEnd=(f,j,step,rate)=>{const goal=(Math.floor(f(j)/step)+1)*step,g=t=>mod(f(t)-goal+180)-180;let b=j+(goal-f(j))/rate;b=Math.max(b,j+.001);let a=j;while(g(b)<0)b+=.05;return root(g,a,b)};
const tithiA=j=>mod(lon('mo',j)-lon('su',j)),yogaA=j=>mod(lon('mo',j)+lon('su',j)),moonA=j=>lon('mo',j);
function panchang(j){const t=tithiA(j),y=yogaA(j),m=moonA(j);return{tithi:Math.floor(t/12),tithiEnd:nextEnd(tithiA,j,12,12.19),karana:Math.floor(t/6),yoga:Math.floor(y*3/40),yogaEnd:nextEnd(yogaA,j,40/3,14.16),star:Math.floor(m*3/40),pada:Math.floor(m*3/10)%4,starEnd:nextEnd(moonA,j,40/3,13.18),rasi:Math.floor(m/30),rasiEnd:nextEnd(moonA,j,30,13.18)}}
// Tamil solar date: the month begins on the day the sun enters the sign before sunset
function tamilDate(j0,la,lo){const set=k=>{const r=rise(j0-k,la,lo);return r?r[1]:j0-k+.75},s=Math.floor(lon('su',set(0))/30);let n=0;while(n<33&&Math.floor(lon('su',set(n+1))/30)===s)n++;return{month:s,day:n+1}}
const DASA=[['ke',7],['ve',20],['su',6],['mo',10],['ma',7],['ra',18],['ju',16],['sa',19],['me',17]];
function dasa(j){const m=moonA(j),k=m*3/40,i=Math.floor(k)%9,gone=k-Math.floor(k),Y=365.25,out=[];let s=j-gone*DASA[i][1]*Y;for(let n=0;n<9;n++){const[p,y]=DASA[(i+n)%9],sub=[];let q=s;for(let b=0;b<9;b++){const[c,z]=DASA[(i+n+b)%9],e=q+y*z/120*Y;sub.push([c,q,e]);q=e}out.push({p,from:s,to:s+y*Y,sub});s+=y*Y}return out}
const change=(p,j)=>{const s=Math.floor(lon(p,j)/30);let t=j;while(Math.floor(lon(p,t+4)/30)===s&&t<j+1500)t+=4;let a=t,b=t+4;for(let i=0;i<24;i++){const m=(a+b)/2;Math.floor(lon(p,m)/30)===s?a=m:b=m}return[b,Math.floor(lon(p,b+.01)/30)]};
function chart(j,la,lo){const pos={};for(const p of ORDER)pos[p]=lon(p,j);return{pos,lagna:la==null?null:lagna(j,la,lo),retro:ORDER.filter(p=>retro(p,j))}}
return{jd,ms,lon,chart,panchang,rise,tamilDate,dasa,lagna,change,mod,ORDER,cent,_:{moon,sun,planet,jpl,outer,ayan}}})();
if(typeof module!=='undefined')module.exports=ASTRO;
