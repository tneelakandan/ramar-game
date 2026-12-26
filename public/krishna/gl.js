// ---------- maths ----------
const {sin,cos,abs,min,max,PI,hypot,sqrt,floor,atan2,exp}=Math, TAU=PI*2;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v, mix=(a,b,t)=>a+(b-a)*t, ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const add=(a,b,s=1)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s], sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const len=a=>hypot(a[0],a[1],a[2]), norm=a=>{const l=len(a)||1;return[a[0]/l,a[1]/l,a[2]/l]}, lerp3=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const damp=(a,b,k,dt)=>mix(b,a,exp(-k*dt)), angd=(a,b)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d};
let seed=11;const rnd=(a=1,b=0)=>{seed=(seed*16807)%2147483647;return b+(seed/2147483647)*(a-b)};
const R=(a=1,b=0)=>b+Math.random()*(a-b);
// quaternions x,y,z,w
const qax=(ax,a)=>{const s=sin(a/2);return[ax[0]*s,ax[1]*s,ax[2]*s,cos(a/2)]}, qX=a=>[sin(a/2),0,0,cos(a/2)], qY=a=>[0,sin(a/2),0,cos(a/2)], qZ=a=>[0,0,sin(a/2),cos(a/2)];
const qm=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
const qi=q=>[-q[0],-q[1],-q[2],q[3]], qr=(q,v)=>{const t=mul(cross(q,v),2);return add(add(v,t,q[3]),cross(q,t))};
const qarc=(a,b)=>{const d=dot(a,b);if(d<-.9999)return qax([1,0,0],PI);const c=cross(a,b),q=[c[0],c[1],c[2],1+d],l=hypot(...q);return q.map(x=>x/l)};
const qmat=(q,t,s=1)=>{const[x,y,z,w]=q;return[(1-2*(y*y+z*z))*s,2*(x*y+z*w)*s,2*(x*z-y*w)*s,0,2*(x*y-z*w)*s,(1-2*(x*x+z*z))*s,2*(y*z+x*w)*s,0,2*(x*z+y*w)*s,2*(y*z-x*w)*s,(1-2*(x*x+y*y))*s,0,t[0],t[1],t[2],1]};
const qslerp=(a,b,t)=>{const s=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3]<0?-1:1,q=a.map((x,i)=>mix(x,b[i]*s,t)),l=hypot(...q);return q.map(x=>x/l)};
const ID=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
const mm=(a,b)=>{const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const persp=(f,a,n,z)=>{const t=1/Math.tan(f/2);return[t/a,0,0,0,0,t,0,0,0,0,(z+n)/(n-z),-1,0,0,2*z*n/(n-z),0]};
const ortho=(r,t,n,f)=>[1/r,0,0,0,0,1/t,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1];
const look=(e,f)=>{const z=mul(f,-1),x=norm(cross([0,1,0],z)),y=cross(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1]};
const minv=m=>{const o=[],b=[];const[a,c,d,e,f,g,h,i,j,k,l,n,p,q,r,s]=m;b[0]=a*g-c*f;b[1]=a*h-d*f;b[2]=a*i-e*f;b[3]=c*h-d*g;b[4]=c*i-e*g;b[5]=d*i-e*h;b[6]=j*q-k*p;b[7]=j*r-l*p;b[8]=j*s-n*p;b[9]=k*r-l*q;b[10]=k*s-n*q;b[11]=l*s-n*r;const t=1/(b[0]*b[11]-b[1]*b[10]+b[2]*b[9]+b[3]*b[8]-b[4]*b[7]+b[5]*b[6]);
  return[(g*b[11]-h*b[10]+i*b[9])*t,(d*b[10]-c*b[11]-e*b[9])*t,(q*b[5]-r*b[4]+s*b[3])*t,(l*b[4]-k*b[5]-n*b[3])*t,(h*b[8]-f*b[11]-i*b[7])*t,(a*b[11]-d*b[8]+e*b[7])*t,(r*b[2]-p*b[5]-s*b[1])*t,(j*b[5]-l*b[2]+n*b[1])*t,(f*b[10]-g*b[8]+i*b[6])*t,(c*b[8]-a*b[10]-e*b[6])*t,(p*b[4]-q*b[2]+s*b[0])*t,(k*b[2]-j*b[4]-n*b[0])*t,(g*b[7]-f*b[9]-h*b[6])*t,(a*b[9]-c*b[7]+d*b[6])*t,(q*b[1]-p*b[3]-r*b[0])*t,(j*b[3]-k*b[1]+l*b[0])*t]};
const hex=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2));

// ---------- WebGL2 ----------
const cv=document.getElementById('cv');
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:!!self.TEST});
const HALF=gl&&(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float'));
if(gl)gl.getExtension('OES_texture_float_linear');
const HEAD='#version 300 es\nprecision highp float;precision highp int;precision highp sampler2DShadow;\n';
function prog(vs,fs,def=''){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,HEAD+def+s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h)+def);gl.attachShader(p,h)}
  ['aP','aN','aC','aM','aE','aI','aJ'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  const u={};let unit=0;const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);gl.useProgram(p);
  for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i),nm=a.name.replace('[0]',''),l=gl.getUniformLocation(p,a.name);const o=u[nm]={l,t:a.type};if(a.type===gl.SAMPLER_2D||a.type===gl.SAMPLER_2D_SHADOW){o.u=unit;gl.uniform1i(l,unit++)}}
  return{p,u}}
let cur;const use=p=>{cur=p;gl.useProgram(p.p)};
function set(n,v){const o=cur.u[n];if(!o)return;const l=o.l;switch(o.t){case gl.FLOAT:v.length?gl.uniform1fv(l,v):gl.uniform1f(l,v);break;case gl.FLOAT_VEC2:gl.uniform2fv(l,v);break;case gl.FLOAT_VEC3:gl.uniform3fv(l,v);break;case gl.FLOAT_VEC4:gl.uniform4fv(l,v);break;case gl.FLOAT_MAT4:gl.uniformMatrix4fv(l,false,v);break;case gl.INT:gl.uniform1i(l,v);break;default:gl.activeTexture(gl.TEXTURE0+o.u);gl.bindTexture(gl.TEXTURE_2D,v)}}
const ST=15; // floats per vertex: pos3 normal3 colour3 metal,rough extra4
function mesh(v,ix,dyn){const m={vao:gl.createVertexArray(),vb:gl.createBuffer(),n:ix.length,vn:v.length/ST};gl.bindVertexArray(m.vao);gl.bindBuffer(gl.ARRAY_BUFFER,m.vb);gl.bufferData(gl.ARRAY_BUFFER,v instanceof Float32Array?v:new Float32Array(v),dyn?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);
  [[3,0],[3,3],[3,6],[2,9],[4,11]].forEach(([s,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,s,gl.FLOAT,false,ST*4,o*4)});
  const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(ix),gl.STATIC_DRAW);gl.bindVertexArray(null);m.ib=ib;return m}
function inst(m){m.nb=gl.createBuffer();gl.bindVertexArray(m.vao);gl.bindBuffer(gl.ARRAY_BUFFER,m.nb);for(const i of[0,1]){gl.enableVertexAttribArray(5+i);gl.vertexAttribPointer(5+i,4,gl.FLOAT,false,32,i*16);gl.vertexAttribDivisor(5+i,1)}gl.bindVertexArray(null);m.ni=0;return m}
function setInst(m,a){gl.bindBuffer(gl.ARRAY_BUFFER,m.nb);gl.bufferData(gl.ARRAY_BUFFER,a instanceof Float32Array?a:new Float32Array(a),gl.DYNAMIC_DRAW);m.ni=a.length/8}
function draw(m,n){gl.bindVertexArray(m.vao);if(m.nb){n=n??m.ni;if(n)gl.drawElementsInstanced(gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0,n)}else{gl.vertexAttrib4f(5,0,0,0,1);gl.vertexAttrib4f(6,0,0,0,0);gl.drawElements(gl.TRIANGLES,n??m.n,gl.UNSIGNED_INT,0)}}
function free(m){if(!m)return;gl.deleteVertexArray(m.vao);gl.deleteBuffer(m.vb);gl.deleteBuffer(m.ib);if(m.nb)gl.deleteBuffer(m.nb)}
function tex(w,h,ifm,fm,ty,data,o={}){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,ifm,w,h,0,fm,ty,data);const f=o.near?gl.NEAREST:gl.LINEAR,wr=o.rep?gl.REPEAT:gl.CLAMP_TO_EDGE;if(o.mip)gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,o.mip?gl.LINEAR_MIPMAP_LINEAR:f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wr);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wr);
  if(o.mip){const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameteri(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,4)}return t}

// ---------- shaders ----------
const LIB=`
uniform vec3 uSun,uSunC,uZen,uHor,uGnd,uCam;uniform float uT,uFog,uAmb,uShOn;uniform mat4 uSh;uniform sampler2DShadow uShT;uniform sampler2D uNz,uNG;uniform vec4 uPL[3];uniform vec3 uPC[3];
vec3 sky(vec3 d){float y=d.y;vec3 c=mix(uHor,uZen,pow(clamp(y,0.,1.),.55));c=mix(c,uGnd,smoothstep(.0,-.25,y));float s=max(dot(d,uSun),0.);return c+uSunC*(pow(s,6.)*.10+pow(s,40.)*.22);}
float shadow(vec3 w,vec3 N){vec4 s=uSh*vec4(w+N*.05,1.);vec3 q=s.xyz*.5+.5;float e=max(abs(s.x),abs(s.y));if(e>1.||q.z>1.)return 1.;q.z-=.0009;
 float a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)*6.283;vec2 r=vec2(cos(a),sin(a))*1.6/2048.;vec2 t=vec2(-r.y,r.x);
 float v=texture(uShT,q)+texture(uShT,vec3(q.xy+r,q.z))+texture(uShT,vec3(q.xy-r,q.z))+texture(uShT,vec3(q.xy+t,q.z))+texture(uShT,vec3(q.xy-t,q.z));return mix(v*.2,1.,smoothstep(.85,1.,e));}
vec3 g3(vec3 q,vec3 an,float s,bool fine){vec4 a=texture(uNG,q.zy*s),b=texture(uNG,q.xz*s),c=texture(uNG,q.xy*s);vec2 x=(fine?a.zw:a.xy)*2.-1.,y=(fine?b.zw:b.xy)*2.-1.,z=(fine?c.zw:c.xy)*2.-1.;return vec3(0.,x.y,x.x)*an.x+vec3(y.x,0.,y.y)*an.y+vec3(z.x,z.y,0.)*an.z;}
vec3 shade(vec3 w,vec3 N,vec3 al,float me,float ro,float ao,float wr,float tr){vec3 V=normalize(uCam-w),L=uSun,H=normalize(V+L);float nl=dot(N,L),nv=max(dot(N,V),.03),nh=max(dot(N,H),0.),sh=uShOn>0.?shadow(w,N):1.;
 float a=ro*ro,a2=a*a,dd=nh*nh*(a2-1.)+1.;float D=a2/(3.1416*dd*dd);float k=(ro+1.)*(ro+1.)/8.;float G=1./((max(nl,0.)*(1.-k)+k)*(nv*(1.-k)+k)*4.);
 vec3 F0=mix(vec3(.04),al,me);vec3 F=F0+(1.-F0)*pow(1.-max(dot(H,V),0.),5.);vec3 kd=al*(1.-me);
 float td=max((nl+wr)/(1.+wr),0.)*sh;td=smoothstep(.05,.11,td)*.52+smoothstep(.40,.47,td)*.40;vec3 c=uSunC*(kd*td+sh*min(D*G,5.)*F*max(nl,0.)*(me*.8+.04));
 c+=uSunC*sh*kd*tr*pow(max(dot(-V,normalize(L+N*.3)),0.),3.);c+=uSunC*sh*kd*tr*.35*max(-nl,0.);
 vec3 am=mix(uGnd*1.1,mix(uHor,uZen,.5),N.y*.5+.5)*uAmb;c+=am*kd*mix(1.,ao,.5)*1.15;
 vec3 Fe=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);c+=mix(sky(reflect(-V,N)),am,ro*ro)*Fe*ao*mix(.7,1.25,me);
 for(int i=0;i<3;i++){vec3 q=uPL[i].xyz-w;float d2=dot(q,q);if(uPL[i].w>0.&&d2<uPL[i].w*uPL[i].w){q=normalize(q);float at=1./(1.+d2*.18)*(1.-d2/(uPL[i].w*uPL[i].w));c+=uPC[i]*at*(kd*max(dot(N,q)*.8+.2,0.)+F0*pow(max(dot(N,normalize(q+V)),0.),20.)*2.);}}
 return c;}
vec3 fog(vec3 c,vec3 w){vec3 d=w-uCam;float l=length(d);d/=l;float f=1.-exp(-l*uFog*exp(-max(w.y,0.)*.03));float s=max(dot(d,uSun),0.);vec3 k=mix(uHor*.85,uSunC*.45,pow(s,5.)*.55);return mix(c,k,clamp(f,0.,1.));}
`;
const OBJ_VS=`
in vec3 aP,aN,aC;in vec2 aM;in vec4 aE,aI,aJ;uniform mat4 uVP,uM;uniform float uT,uWind;
#ifdef OUT
uniform vec3 uCam;
#endif
#ifdef SKIN
uniform mat4 uB[24];
#endif
out vec3 vW,vN,vC,vB,vBN,vX,vY,vZ;out vec2 vM;out vec4 vE;
void main(){vec3 p=aP,n=aN;vB=aP;vBN=aN;vC=aC;vM=aM;vE=aE;
#ifdef SKIN
mat4 b=uB[int(aE.x+.5)]*aE.z+uB[int(aE.y+.5)]*(1.-aE.z);p=(b*vec4(p,1.)).xyz;n=mat3(b)*n;vX=b[0].xyz;vY=b[1].xyz;vZ=b[2].xyz;
#else
float c=cos(aJ.x),s=sin(aJ.x);mat3 r=mat3(c,0.,-s,0.,1.,0.,s,0.,c);p=r*p*aI.w+aI.xyz;n=r*n;
#ifdef LEAF
float w=uWind*aE.z;p.x+=sin(uT*1.3+aI.x+p.y*.35)*.10*w+sin(uT*4.1+aP.x*3.+aP.y*2.)*.035*w;p.z+=cos(uT*1.1+aI.z+aP.x*2.)*.06*w;vC*=1.+aJ.y*vec3(.35,.12,.05);
#endif
p=(uM*vec4(p,1.)).xyz;n=mat3(uM)*n;mat3 mr=mat3(uM)*r;vX=mr[0];vY=mr[1];vZ=mr[2];
#endif

#ifdef OUT
p+=normalize(n)*.0019*length(uCam-p);
#endif
vW=p;vN=n;gl_Position=uVP*vec4(p,1.);}`;
const OUT_FS='uniform vec3 uK;out vec4 o;void main(){o=vec4(uK,1.);}';
const OBJ_FS=LIB+`
in vec3 vW,vN,vC,vB,vBN,vX,vY,vZ;in vec2 vM;in vec4 vE;out vec4 o;uniform sampler2D uTx;uniform float uDis,uFlash,uThread;uniform vec3 uGlow;
#if !defined(SKIN) && !defined(DEPTH)
uniform vec4 uHero;
// opens a soft window in trees, rocks and huts that stand between the camera and Rama
void cut(){if(uHero.w<.5)return;vec3 h=uHero.xyz-uCam,d=vW-uCam;float L=length(h),l=length(d);h/=L;float t=dot(d,h);float n=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9,78.2)))*43758.5);float k=t<L-.3?smoothstep(1.3,2.3,l):1.;if(t>.02&&t<L-.55){vec3 q=d*(L/t)-h*L;float e=length(vec2(length(q.xz)/.95,q.y/1.35));k=min(k,smoothstep(1.35,1.9,e));}
#ifdef LEAF
if(t<L-1.5)k=0.;
#endif
if(vE.x>.5&&vE.x<1.5&&t>.02&&t<L-1.5)k=min(k,smoothstep(3.,4.,length(d-h*t)));if(n>=k)discard;}
#endif
void main(){vec3 N=normalize(vN),al=vC,bn=normalize(vBN),an=abs(bn),gd=vec3(0);an/=an.x+an.y+an.z;float me=vM.x,ro=vM.y,ao=1.,wr=0.,tr=0.;vec3 em=vec3(0);
#if !defined(SKIN) && !defined(DEPTH)
cut();
#endif
#ifdef LEAF
vec4 t=texture(uTx,vE.xy);float a=(t.a-.42)/max(fwidth(t.a),.0001)+.5;
#ifdef DEPTH
if(t.a<.4)discard;o=vec4(1);return;
#endif
float cd=length(vW-uCam);if(cd<2.2&&fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9,78.2)))*43758.5)>smoothstep(.9,2.2,cd))discard;
if(a<.02)discard;al*=t.rgb*t.rgb*5.2;tr=.36;wr=.15;ao=vE.w;ro=.6;o.a=clamp(a,0.,1.);
#else
#ifdef DEPTH
o=vec4(1);return;
#endif
o.a=1.;
#endif
#ifdef SKIN
if(uDis>0.){float n=texture(uNz,vB.xy*1.7+vB.z).r*.7+texture(uNz,vB.zy*5.).g*.3;float e=n-uDis*1.15+.12;if(e<0.)discard;em+=vec3(3.,.8,.15)*smoothstep(.07,0.,e)*2.;}
float id=vE.w;vec3 bp=vB;
if(id<.5){float s=texture(uNz,bp.xy*9.+bp.z*7.).a;al*=.9+.2*texture(uNz,bp.xy*2.3+bp.zz*1.7).r;ro+=(s-.5)*.16;wr=.35;
 if(bp.y>1.515&&bp.y<1.76&&vBN.z>-.1&&abs(bp.x)<.1&&bp.z>.0){vec4 f=texture(uTx,vec2(bp.x/.22+.5,(1.745-bp.y)/.225));al=mix(al,f.rgb*f.rgb,f.a*smoothstep(-.1,.25,vBN.z));if(f.a>.9&&f.b<.12&&f.r<.15)ro=.16;}
 if(uThread>0.&&bp.y>.99&&bp.y<1.50&&abs(bp.x)<.2){float q=dot(bp.xy-vec2(0.,1.22),normalize(vec2(.62,-.38)));q+=bp.z*.0;float b=abs(q+.045);if(uThread>1.5&&b<.047){float g=smoothstep(.036,.040,b);al=mix(vec3(.42,.035,.03),vec3(.85,.52,.10),g);me=g*.8;ro=mix(.8,.35,g);gd+=vec3(.62,-.38,0.)*cos(q*260.)*.22;wr=0.;}else if(b<.056&&uThread<1.5||abs(q-.03)<.004){al=vec3(.55,.5,.4);ro=.7;}}
 gd+=g3(bp,an,7.,true)*.09;}
else if(id<1.5){float f=bp.x*abs(vBN.z)+bp.z*abs(vBN.x)*1.1;float n=texture(uNz,bp.xy*vec2(1.3,.45)+bp.z*.8).r;float pa=f*105.+n*13.,pb=f*47.+n*19.;float h=sin(pa)*.5+sin(pb)*.6;gd+=vec3(abs(vBN.z),0.,1.1*abs(vBN.x))*(cos(pa)*.30+cos(pb)*.30)+vec3(0.,1.,0.)*cos(pb)*.10+g3(bp,an,16.,true)*.12;ao*=.72+.26*h;al*=.92+.16*texture(uNz,bp.xy*14.+bp.zy*9.).a;ro=.72;wr=.15;}
else if(id<2.5){float n=texture(uNz,bp.xy*5.+bp.zy*4.).b;gd+=g3(bp,an,9.,true)*.30+g3(bp,an,3.,false)*.2;al*=.55+.6*n;ao*=.6+.5*n;ro+=.10*(1.-n);}
else if(id<3.5){float n=texture(uNz,vec2(bp.x*5.+bp.z*4.,bp.y*.9)).a;vec2 q=texture(uNG,vec2(bp.x*5.+bp.z*4.,bp.y*.9)).zw*2.-1.;gd+=vec3(q.x,0.,q.x)*.55;al*=.5+n;ro=.42;wr=.1;}
else{em+=al*4.;}
al+=uFlash*vec3(.8,.15,.05);em+=uGlow*smoothstep(.16,.0,length(bp-vec3(0.,1.13,.1)));
float rim=pow(1.-max(dot(N,normalize(uCam-vW)),0.),4.);em+=rim*sky(vec3(-uSun.x,.4,-uSun.z))*.16;
#else
#ifndef LEAF
float dt=vE.x;vec3 q=vB*vE.y;
#define TN(s) (texture(uNz,q.zy*s)*an.x+texture(uNz,q.xz*s)*an.y+texture(uNz,q.xy*s)*an.z)
if(dt>.5){if(dt<1.5){float v=texture(uNz,vec2((q.x+q.z)*.55,q.y*.09)).r,g=texture(uNz,vec2((q.x-q.z)*1.6,q.y*.3)).a;vec2 w=texture(uNG,vec2((q.x+q.z)*.55,q.y*.09)).xy*2.-1.;vec2 w2=texture(uNG,vec2((q.x-q.z)*1.6,q.y*.3)).zw*2.-1.;gd+=vec3(w.x,w.y*.2,w.x)*.8+vec3(w2.x,w2.y*.2,-w2.x)*.45;ao=.55+.6*v;al*=.45+v*1.1;al=mix(al,vec3(.12,.17,.05),smoothstep(.55,.75,texture(uNz,q.xy*.23+q.z*.2).g)*.55*smoothstep(3.5,0.,q.y));}
 else if(dt<2.5){vec4 n=TN(.35);vec4 m=TN(1.7);gd+=g3(q,an,.35,false)*.8+g3(q,an,1.3,true)*.45;al*=.45+n.r*.8+m.a*.35;al=mix(al,vec3(.10,.15,.04),smoothstep(.45,.7,n.g)*smoothstep(.3,.9,N.y)*.7);ao=.6+.5*n.r;}
 else if(dt<3.5){vec4 n=TN(.9);float s=sin(q.y*70.+n.r*9.)+sin((q.x+q.z)*46.+n.g*12.);gd+=vec3(.5,0.,.5)*cos((q.x+q.z)*46.+n.g*12.)*.5+g3(q,an,2.,true)*.5;al*=.6+n.a*.7;ao=.7+.15*s;}
 else if(dt<4.5){float s=sin((q.x+q.z)*40.);al*=.9+.1*s;tr=.3;wr=.3;ro=.8;}
 else{vec4 n=TN(.9);al*=.7+.5*n.g;gd+=g3(q,an,.9,true)*.35;if(dt>5.5)em+=al*vE.z;}}
#endif
#endif
gd*=.20;ao=mix(1.,ao,.35);
#ifndef LEAF
#ifdef SKIN
if(id>.5)al=mix(al,vC,.75);
#else
al=mix(al,vC*.82,.65);
#endif
#endif
gd-=bn*dot(gd,bn);N=normalize(N-(vX*gd.x+vY*gd.y+vZ*gd.z)/max(length(vY),1e-4));
if(!gl_FrontFacing)N=-N;
vec3 c=shade(vW,N,al,me,clamp(ro,.08,1.),ao,wr,tr)+em;o.rgb=fog(c,vW);}`;
const GRASS_VS=`
in vec3 aP,aN,aC;in vec4 aE,aI,aJ;uniform mat4 uVP;uniform vec3 uC,uCam;uniform float uT,uA;uniform sampler2D uHM;uniform vec4 uPush[4];out vec3 vW,vN,vC;out float vH;
void main(){vec2 b=mod(aI.xz-uC.xz+uA,2.*uA)-uA+uC.xz;vec4 h=textureLod(uHM,b/200.+.5,0.);float d=length(b-uC.xz),k=smoothstep(.5,1.6,length(vec3(b.x,h.r+.4,b.y)-uCam))*smoothstep(uA,uA*.6,d)*smoothstep(.12,.55,h.g-aJ.z*.25);float c=cos(aJ.x),s=sin(aJ.x);
vec3 p=aP*vec3(1.,aI.w*(.55+.7*h.g),1.)*k;p.xz=mat2(c,s,-s,c)*p.xz;float t=aP.y*aP.y;float w=sin(uT*1.6+b.x*.35+b.y*.22)*.5+sin(uT*3.3+b.x*1.1)*.2;p.x+=(w*.22+.08)*t;p.z+=w*.1*t;
for(int i=0;i<4;i++){vec2 q=b-uPush[i].xz;float l=length(q);p.xz+=q/(l+.01)*smoothstep(.8,.0,l)*t*.8*uPush[i].w;p.y*=1.-.6*smoothstep(.7,.0,l)*uPush[i].w;}
vW=p+vec3(b.x,h.r-.03,b.y);vH=aP.y;vN=normalize(mix(vec3(aN.x*c-aN.z*s,.3,aN.x*s+aN.z*c),vec3(0,1,0),.65));vC=aC*(1.+aJ.y*vec3(.5,.15,.0));gl_Position=k<.03?vec4(2.,2.,2.,1.):uVP*vec4(vW,1.);}`;
const GRASS_FS=LIB+`in vec3 vW,vN,vC;in float vH;out vec4 o;void main(){vec3 c=shade(vW,normalize(vN),vC*mix(.35,1.25,vH),0.,.6,mix(.35,1.,vH),.25,.5*vH);o=vec4(fog(c,vW),1.);}`;
const TER_VS=`in vec3 aP,aN;uniform mat4 uVP;out vec3 vW,vN;void main(){vW=aP;vN=aN;gl_Position=uVP*vec4(aP,1.);}`;
const TER_FS=LIB+`in vec3 vW,vN;out vec4 o;uniform sampler2D uHM;uniform vec3 uG1,uG2,uD1,uD2,uRk;uniform float uWet;
void main(){vec4 h=texture(uHM,vW.xz/200.+.5);vec3 N=normalize(vN);vec2 p=vW.xz;float cd=length(vW-uCam),fa=smoothstep(30.,6.,cd);
vec4 a=texture(uNz,p*.031),b=texture(uNz,p*.17+a.rg*.2),c=texture(uNz,p*.9),d=texture(uNz,p*3.1);
float dirt=clamp(1.-h.g+(b.r-.5)*.9,0.,1.);dirt=smoothstep(.35,.65,dirt);
vec3 g=mix(uG1,uG2,a.r*.7+b.g*.5)*(.55+.6*c.r+.35*d.a*fa);vec3 e=mix(uD1,uD2,b.r)*(.6+.5*c.g+.35*d.a);
float peb=smoothstep(.62,.7,c.b)*dirt;e=mix(e,uRk*(.6+.7*d.r),peb*.8);float leaf=smoothstep(.66,.72,texture(uNz,p*1.7+3.1).b);e=mix(e,vec3(.20,.10,.035)*(.5+d.a),leaf*.5*(1.-uWet));
vec3 al=mix(g,e,dirt);float rk=smoothstep(.80,.66,N.y+(c.r-.5)*.15);al=mix(al,uRk*(.5+.8*c.r),rk);
al=mix(al,mix(mix(uG1,uG2,smoothstep(.35,.65,a.r))*1.05,mix(uD1,uD2,smoothstep(.35,.65,b.r)),dirt),.62*(1.-rk));vec2 g1=(texture(uNG,p*.17+a.rg*.2).xy*2.-1.)*.35+(texture(uNG,p*.9).xy*2.-1.)*.40+(texture(uNG,p*2.3).zw*2.-1.)*.50*fa;g1*=.25;N=normalize(N-vec3(g1.x,0.,g1.y)*N.y);float ro=mix(.95,.8,dirt);
float pud=uWet*smoothstep(.60,.42,b.r)*dirt;ro=mix(ro,.12,pud);al*=mix(1.,.45,pud);N=normalize(mix(N,vec3(0,1,0),pud*.9));
float mud=smoothstep(.15,-.5,vW.y);al*=mix(1.,.55,mud);ro=mix(ro,.45,mud);
o=vec4(fog(shade(vW,N,al,0.,ro,h.a*(.65+.4*c.r),0.,0.),vW),1.);}`;
const WAT_FS=LIB+`in vec3 vW,vN;out vec4 o;uniform sampler2D uHM;void main(){vec2 p=vW.xz;vec3 V=normalize(uCam-vW);float h=texture(uHM,p/200.+.5).r;float dp=vW.y-h;
vec2 n=(texture(uNz,p*.06+uT*vec2(.012,.02)).rg-.5)+(texture(uNz,p*.21-uT*vec2(.03,.012)).gr-.5)*.6+(texture(uNz,p*.8+uT*.05).ga-.5)*.25;vec3 N=normalize(vec3(n.x*.32,1.,n.y*.32));
vec3 r=reflect(-V,N);r.y=abs(r.y);float f=.03+.97*pow(1.-max(dot(N,V),0.),5.);vec3 c=mix(vec3(.02,.055,.05)*uAmb*2.+uSunC*.012,sky(r)*.9,f);float s=pow(max(dot(r,uSun),0.),420.);c+=uSunC*s*14.*shadow(vW,vec3(0,1,0));
float fo=smoothstep(.28,.0,dp+(texture(uNz,p*.5+uT*.03).r-.5)*.35);c=mix(c,vec3(.75,.78,.75)*(uSunC*.4+uAmb*uZen),fo*.5);o=vec4(fog(c,vW),clamp(dp*3.+.35,0.,.96));}`;
const FULL='in vec3 aP;out vec2 vU;void main(){vU=aP.xy*.5+.5;gl_Position=vec4(aP.xy,1.,1.);}';
const SKY_FS=LIB+`in vec2 vU;out vec4 o;uniform mat4 uIV;uniform float uCl;uniform vec3 uCC;void main(){vec4 q=uIV*vec4(vU*2.-1.,1.,1.);vec3 d=normalize(q.xyz/q.w-uCam);vec3 c=sky(d);float s=max(dot(d,uSun),0.);c+=uSunC*(smoothstep(.9994,.9997,s)*14.+pow(s,350.)*1.6);
if(d.y>.0){vec2 p=d.xz/(d.y+.12);float n=texture(uNz,p*.045+uT*.0006).r*.6+texture(uNz,p*.13+uT*.0011).g*.3+texture(uNz,p*.4).a*.1;float k=smoothstep(1.-uCl,1.08-uCl*.5,n)*smoothstep(0.,.18,d.y);float n2=texture(uNz,(p+uSun.xz*.5)*.045+uT*.0006).r;float li=clamp((n-n2)*2.+.65,.25,1.2);c=mix(c,(uCC*li+uSunC*(.12+.7*pow(s,8.))*li),k*.9);}
o=vec4(c,1.);}`;
const PAR_VS=`in vec3 aP;in vec4 aI,aJ;uniform mat4 uVP;uniform vec3 uR,uU;out vec2 q;out vec4 c;out vec3 vW;flat out float ty;void main(){float k=floor(aJ.w);float s=abs(aI.w);vec2 p=aP.xy;float a=fract(aJ.w)*6.283;ty=k;q=p;c=vec4(aJ.xyz,1.);if(k<1.5)p=mat2(cos(a),sin(a),-sin(a),cos(a))*p;else c.a=fract(aJ.w);vec2 z=vec2(s);if(k>2.5&&k<3.5){z=vec2(s*.62,s);p.y+=.85;}if(k>3.5){z=vec2(s,s*22.);p.y+=1.;}vec3 w=aI.xyz+uR*p.x*z.x+(k>2.5?vec3(0,1,0):uU)*p.y*z.y;vW=w;gl_Position=uVP*vec4(w,1.);}`;
const PAR_FS=`in vec2 q;in vec4 c;in vec3 vW;flat in float ty;out vec4 o;uniform sampler2D uNz;uniform float uT;void main(){float r=length(q);if(ty<.5){float a=exp(-r*r*5.)-.0067;if(a<=0.)discard;o=vec4(c.rgb*a,0.);}
else if(ty<1.5){float n=texture(uNz,q*.22+c.rg*3.+vW.xz*.02).r;float a=smoothstep(1.,.1,r+(n-.5)*.9);float k=max(c.b,0.);o=vec4(c.rgb*(.6+.7*n)*a,a)*c.a;o*=clamp(r<1.?.55:0.,0.,1.);}
else if(ty<2.5){float a=smoothstep(.06,.0,abs(r-.8))*c.a;o=vec4(c.rgb*a,0.);}
else if(ty<3.5){vec2 p=vec2(q.x,q.y*.5+.5);float n=texture(uNz,vec2(p.x*.22+c.a*5.,p.y*.28-uT*.55+c.a*3.)).r,m=texture(uNz,vec2(p.x*.5-c.a*7.,p.y*.5-uT*.95)).g;p.x+=(n-.5)*.9*p.y;float sh=1.-smoothstep(.0,.62*(1.-p.y*.85)+.02,abs(p.x));float f=sh*smoothstep(1.02,.15,p.y+(m-.45)*.9)*smoothstep(0.,.10,p.y);if(f<.01)discard;vec3 k=mix(vec3(1.,.13,.015),vec3(1.,.55,.12),smoothstep(.1,.6,f));k=mix(k,vec3(1.,.86,.5),smoothstep(.55,1.,f));o=vec4(k*f*c.rgb*3.2,f*.25);}
else{float a=smoothstep(1.,0.,abs(q.x));a*=a*smoothstep(1.,-.9,q.y);o=vec4(c.rgb*a,0.);}}`;
const RIB_VS='in vec3 aP,aN,aC;uniform mat4 uVP;out vec4 c;void main(){c=vec4(aC,aN.x);gl_Position=uVP*vec4(aP,1.);}', RIB_FS='in vec4 c;out vec4 o;void main(){o=vec4(c.rgb*c.a,0.);}';
const DOWN_FS=`in vec2 vU;out vec4 o;uniform sampler2D uA;uniform vec2 uP;uniform float uTh;void main(){vec3 c=texture(uA,vU+uP*vec2(-.5,-.5)).rgb+texture(uA,vU+uP*vec2(.5,-.5)).rgb+texture(uA,vU+uP*vec2(-.5,.5)).rgb+texture(uA,vU+uP*vec2(.5,.5)).rgb;c*=.25;c=min(c,vec3(12.));if(uTh>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(uTh,uTh*2.2,l);}o=vec4(c,1.);}`;
const UP_FS=`in vec2 vU;out vec4 o;uniform sampler2D uA,uB;uniform vec2 uP;void main(){vec3 c=texture(uA,vU).rgb*.3;for(int i=0;i<8;i++){float a=float(i)*.7854;c+=texture(uA,vU+vec2(cos(a),sin(a))*uP*1.2).rgb*.0875;}o=vec4(c+texture(uB,vU).rgb,1.);}`;
const RAY_FS=`in vec2 vU;out vec4 o;uniform sampler2D uA;uniform vec2 uS;uniform float uK;void main(){vec2 d=(uS-vU)/22.;vec2 p=vU+d*fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5);vec3 c=vec3(0);float w=1.;for(int i=0;i<18;i++){c+=min(texture(uA,p).rgb,vec3(3.))*w;w*=.94;p+=d;}o=vec4(c/18.*uK,1.);}`;
const FIN_FS=`in vec2 vU;out vec4 o;uniform sampler2D uA,uB,uR;uniform float uT,uHurt,uExp,uSat;uniform vec3 uTint;uniform vec2 uPx;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 u=vU;vec3 c=texture(uA,u).rgb;vec3 bl=(texture(uA,u+vec2(uPx.x,0.)).rgb+texture(uA,u-vec2(uPx.x,0.)).rgb+texture(uA,u+vec2(0.,uPx.y)).rgb+texture(uA,u-vec2(0.,uPx.y)).rgb)*.25;c=max(c+clamp((c-bl)*.45,-.12,.12),0.);
c+=texture(uB,u).rgb*.06+texture(uR,u).rgb;c*=uExp*uTint;c=aces(c);float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(l),c,uSat);c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.35);
vec2 q=u-.5;float v=dot(q,q);c*=1.-v*.30;c=mix(c,vec3(.55,.03,.02),uHurt*smoothstep(.08,.5,v));c+=(fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9,78.2)))*43758.5)-.5)*.006;o=vec4(c,1.);}`;

let P,NG,NZ,LEAFT,quad,SHT,SHF;const SHN=2048;
function noiseTex(){const n=512,d=new Uint8Array(n*n*4);const lat=f=>{const g=new Float32Array(f*f);for(let i=0;i<g.length;i++)g[i]=rnd();return g};
  const layers=[[4,8,16,32,64],[8,16,32,64,128],null,[64,128,256]];
  for(const ch of[0,1,3]){const acc=new Float32Array(n*n);let A=1,s=0;for(const f of layers[ch]){const g=lat(f),st=n/f;for(let y=0;y<n;y++){const v=y/st,j=floor(v),fy=v-j,wy=fy*fy*(3-2*fy),j1=(j+1)%f;for(let x=0;x<n;x++){const u=x/st,i=floor(u),fx=u-i,wx=fx*fx*(3-2*fx),i1=(i+1)%f;acc[y*n+x]+=A*mix(mix(g[j*f+i],g[j*f+i1],wx),mix(g[j1*f+i],g[j1*f+i1],wx),wy)}}s+=A;A*=.55}
    let lo=9,hi=-9;for(const q of acc){if(q<lo)lo=q;if(q>hi)hi=q}for(let i=0;i<acc.length;i++)d[i*4+ch]=(acc[i]-lo)/(hi-lo)*255}
  const f=28,px=[],st=n/f;for(let i=0;i<f*f;i++)px.push([rnd(),rnd()]);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/st,v=y/st,i=floor(u),j=floor(v);let m=9;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const p=px[((j+b+f)%f)*f+(i+a+f)%f],q=(i+a+p[0]-u)**2+(j+b+p[1]-v)**2;if(q<m)m=q}d[(y*n+x)*4+2]=cl(1-sqrt(m))*255}
  const e=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const q=(X,Y,c)=>d[((Y+n)%n*n+(X+n)%n)*4+c],i=(y*n+x)*4;[[0,9],[3,5]].forEach(([c,k],m)=>{e[i+m*2]=cl(128+(q(x+1,y,c)-q(x-1,y,c))*k,0,255);e[i+m*2+1]=cl(128+(q(x,y+1,c)-q(x,y-1,c))*k,0,255)})}
  NG=tex(n,n,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,e,{rep:1,mip:1});return tex(n,n,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,d,{rep:1,mip:1})}
function leafTex(){const n=512,mk=()=>{const c=document.createElement('canvas');c.width=c.height=n;return c.getContext('2d',{willReadFrequently:true})},a=mk(),b=mk();a.fillStyle='#5d7a35';a.fillRect(0,0,n,n);
  const leaf=(x,y,l,r,g)=>{for(const[c,al]of[[a,0],[b,1]]){c.save();c.translate(x,y);c.rotate(r);const w=l*.30;const gr=c.createLinearGradient(0,-w,0,w);gr.addColorStop(0,`hsl(${g},40%,${rnd(62,22)}%)`);gr.addColorStop(.5,`hsl(${g-4},40%,24%)`);gr.addColorStop(1,`hsl(${g+4},42%,${rnd(46,16)}%)`);c.fillStyle=al?'#fff':gr;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(l*.3,-w,l*.7,-w*.9,l,0);c.bezierCurveTo(l*.7,w*.9,l*.3,w,0,0);c.fill();if(!al){c.strokeStyle='rgba(190,205,120,.55)';c.lineWidth=1.4;c.beginPath();c.moveTo(0,0);c.lineTo(l*.95,0);c.stroke()}c.restore()}};
  const bl=[];for(let i=0;i<15;i++){const an=rnd(TAU),r=sqrt(rnd())*175;bl.push([256+cos(an)*r,256+sin(an)*r,rnd(66,34)])}
  for(const[x,y]of bl)for(const c of[a,b]){c.strokeStyle=c===a?'#3a2d1c':'#fff';c.lineWidth=3;c.beginPath();c.moveTo(256,256);c.quadraticCurveTo(256+(x-256)*.5+12,256+(y-256)*.5-12,x,y);c.stroke()}
  for(let q=0;q<620;q++){const b0=bl[floor(rnd(15))],an=rnd(TAU),r=sqrt(rnd())*b0[2]*1.12,x=b0[0]+cos(an)*r,y=b0[1]+sin(an)*r;leaf(cl(x,30,482),cl(y,30,482),rnd(33,19),atan2(y-256,x-256)+rnd(1.3,-1.3),rnd(106,76))}
  const A=a.getImageData(0,0,n,n),B=b.getImageData(0,0,n,n).data;for(let i=0;i<B.length;i+=4)A.data[i+3]=B[i+3];return tex(n,n,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(A.data.buffer),{mip:1})}
function initGL(){P={osk:prog(OBJ_VS,OUT_FS,'#define SKIN\n#define OUT\n'),opr:prog(OBJ_VS,OUT_FS,'#define OUT\n'),skin:prog(OBJ_VS,OBJ_FS,'#define SKIN\n'),prop:prog(OBJ_VS,OBJ_FS),leaf:prog(OBJ_VS,OBJ_FS,'#define LEAF\n'),dskin:prog(OBJ_VS,OBJ_FS,'#define SKIN\n#define DEPTH\n'),dprop:prog(OBJ_VS,OBJ_FS,'#define DEPTH\n'),dleaf:prog(OBJ_VS,OBJ_FS,'#define LEAF\n#define DEPTH\n'),grass:prog(GRASS_VS,GRASS_FS),ter:prog(TER_VS,TER_FS),wat:prog(TER_VS,WAT_FS),sky:prog(FULL,SKY_FS),par:prog(PAR_VS,PAR_FS),rib:prog(RIB_VS,RIB_FS),down:prog(FULL,DOWN_FS),up:prog(FULL,UP_FS),ray:prog(FULL,RAY_FS),fin:prog(FULL,FIN_FS)};
  NZ=noiseTex();LEAFT=leafTex();const v=[];for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])v.push(x,y,0,...new Array(12).fill(0));quad=mesh(v,[0,1,2,0,2,3]);
  SHT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,SHT);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SHN,SHN);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,a,b);
  SHF=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,SHF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,SHT,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE)}
// ---------- render targets ----------
let RT=null;
function targets(w,h,ms){if(RT&&RT.w===w&&RT.h===h)return;if(RT){for(const t of RT.all){gl.deleteFramebuffer(t.f);t.t&&gl.deleteTexture(t.t);t.r&&t.r.forEach(r=>gl.deleteRenderbuffer(r))}}
  const all=[],F=HALF?gl.RGBA16F:gl.RGBA8,Y=HALF?gl.HALF_FLOAT:gl.UNSIGNED_BYTE;
  const mk=(w,h)=>{const t=tex(w,h,F,gl.RGBA,Y,null),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);const o={t,f,w,h};all.push(o);return o};
  const main=mk(w,h);const s=min(ms,gl.getParameter(gl.MAX_SAMPLES));const f=gl.createFramebuffer(),c=gl.createRenderbuffer(),d=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,c);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,F,w,h);gl.bindRenderbuffer(gl.RENDERBUFFER,d);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,gl.DEPTH_COMPONENT24,w,h);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,c);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d);all.push({f,r:[c,d]});
  const dn=[],up=[];let a=w,b=h;for(let i=0;i<5;i++){a=max(2,a>>1);b=max(2,b>>1);dn.push(mk(a,b));if(i<4)up.push(mk(a,b))}
  RT={w,h,all,main,ms:f,dn,up,ray:mk(max(2,w>>2),max(2,h>>2)),ray0:dn[1]}}
function pass(p,t,o){use(p);gl.bindFramebuffer(gl.FRAMEBUFFER,t?t.f:null);gl.viewport(0,0,t?t.w:cv.width,t?t.h:cv.height);for(const k in o)set(k,o[k]);draw(quad)}
