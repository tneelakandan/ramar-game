// astrotamil.life: serves the pages. Birth details never come here, the horoscope is worked out on the visitor's phone.
const REV='__REV__',BASE='https://raw.githubusercontent.com/tneelakandan/ramar-game/'+REV+'/public/astro/';
const FILES=new Set('404.html about/index.html app.js cover.jpg engine.js icon.svg index.html natchathiram/index.html panchangam/index.html porutham/index.html privacy/index.html rasi-palan/index.html robots.txt sitemap.xml style.css text.js'.split(' '));
const TYPE={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',svg:'image/svg+xml',jpg:'image/jpeg',txt:'text/plain; charset=utf-8',xml:'application/xml; charset=utf-8'};
const SAFE={'strict-transport-security':'max-age=15552000','x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin','permissions-policy':'camera=(), microphone=(), geolocation=()','x-frame-options':'SAMEORIGIN','content-security-policy':"default-src 'none'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://cloudflareinsights.com; base-uri 'none'; form-action 'none'; frame-ancestors 'self'"};
export default{async fetch(req){
  const u=new URL(req.url),go=p=>Response.redirect('https://astrotamil.life'+p,301);if(u.hostname.startsWith('www.'))return go(u.pathname);
  if(req.method!=='GET'&&req.method!=='HEAD')return new Response('GET only',{status:405,headers:SAFE});
  let p=u.pathname.slice(1),status=200;if(p&&!p.endsWith('/')&&FILES.has(p+'/index.html'))return go('/'+p+'/');if(!p||p.endsWith('/'))p+='index.html';if(!FILES.has(p)){p='404.html';status=404}
  const r=await fetch(BASE+p,{cf:{cacheEverything:true,cacheTtl:2592000}});if(!r.ok)return new Response('Please try again in a minute',{status:502,headers:{'cache-control':'no-store'}});
  const x=p.split('.').pop();return new Response(req.method==='HEAD'?null:r.body,{status,headers:{'content-type':TYPE[x],'cache-control':x==='html'?'no-cache':'public, max-age=3600',...SAFE}})}};
