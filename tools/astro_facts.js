// Where the planets are on a day in India, for writing the daily rasi palan. Run: node tools/astro_facts.js 2026-12-28
const A=require('../public/astro/engine.js'),fs=require('fs'),X=JSON.parse(fs.readFileSync(__dirname+'/../public/astro/text.js','utf8').replace(/^const X=/,'').replace(/;\s*$/,''));
const day=process.argv[2]||new Date(Date.now()+198e5).toISOString().slice(0,10),j0=A.jd(Date.parse(day+'T00:00:00+05:30')),la=13.08,lo=80.27,r=A.rise(j0,la,lo),p=A.panchang(r[0]),at=j=>new Date(A.ms(j)+198e5).toISOString().slice(0,16).replace('T',' '),S=q=>Math.floor(A.lon(q,r[0])/30),td=A.tamilDate(j0,la,lo);
const moon2=p.rasiEnd<j0+1?(p.rasi+1)%12:null;
console.log(JSON.stringify({day,weekday:X.week[new Date(day).getUTCDay()],tamil:X.month[td.month]+' '+td.day,tithi:(p.tithi===14?'பௌர்ணமி':p.tithi===29?'அமாவாசை':(p.tithi<15?'வளர்பிறை ':'தேய்பிறை ')+X.tithi[p.tithi%15])+' until '+at(p.tithiEnd),star:X.star[p.star][0]+' until '+at(p.starEnd),moon:X.rasi[p.rasi]+' until '+at(p.rasiEnd),
 planets:Object.fromEntries(A.ORDER.map(q=>[X.pl[q],X.rasi[S(q)]+(A.chart(r[0],null).retro.includes(q)?' (retrograde)':'')])),
 rasis:X.rasi.map((n,i)=>({rasi:n,moonHouse:(p.rasi-i+12)%12+1,...(moon2===null?{}:{moonHouseAfterChange:(moon2-i+12)%12+1}),houses:A.ORDER.filter(q=>q!=='mo').map(q=>X.pl[q]+' '+((S(q)-i+12)%12+1)).join(', ')}))},null,1));
