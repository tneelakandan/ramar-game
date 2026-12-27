"""Builds the front page of play.theinnertamil.com into public/mini. Run: python3 tools/build_play.py"""
import json, pathlib
OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'mini'
SITE = 'https://play.theinnertamil.com'
SWEETS = 'https://sweets.theinnertamil.com/'
PUZZLE = [('blocks', 'Block Garden', 'கட்டத் தோட்டம்', 'Fit the pieces and clear whole rows.', 'துண்டுகளைப் பொருத்தி வரிசையை நிரப்புங்கள்.'),
 ('arrows', 'Arrow Escape', 'அம்பு விடுதலை', 'Find the arrow that can leave first.', 'முதலில் வெளியேறும் அம்பைக் கண்டுபிடியுங்கள்.'),
 ('pour', 'Colour Pour', 'வண்ண நீர்', 'Pour until each glass holds one colour.', 'ஒவ்வொரு குவளையிலும் ஒரே நிறம் சேருங்கள்.'),
 ('tiles', 'Triple Tiles', 'மூன்று ஒன்று', 'Collect three of a kind from the pile.', 'ஒரே படம் மூன்றைச் சேருங்கள்.'),
 ('double', 'Double Up', 'இரட்டிப்பு', 'Slide equal numbers together.', 'ஒரே எண்களை இணையுங்கள்.'),
 ('pairs', 'Memory Pairs', 'நினைவு ஜோடி', 'Remember where each picture was.', 'எந்தப் படம் எங்கே என்று நினைவில் வையுங்கள்.')]
ACTION = [('kite', 'Kite Flight', 'பட்டம்', 'Tap to fly through the gaps.', 'தட்டித் தட்டி இடைவெளியில் பறங்கள்.'),
 ('slice', 'Fruit Slice', 'பழ வெட்டு', 'Cut the fruit, leave the crackers.', 'பழத்தை வெட்டுங்கள், பட்டாசைத் தொடாதீர்கள்.'),
 ('bubbles', 'Flower Bubbles', 'பூப் பந்துகள்', 'Shoot and join three of one colour.', 'ஒரே நிறப் பூக்கள் மூன்றை இணையுங்கள்.'),
 ('tower', 'Temple Tower', 'கோபுரம்', 'Stack each storey exactly.', 'அடுக்குகளைச் சரியாக அடுக்குங்கள்.'),
 ('darts', 'Dart Wheel', 'சக்கர அம்பு', 'Fill the wheel without a clash.', 'மோதாமல் சக்கரத்தை நிரப்புங்கள்.'),
 ('snake', 'Hungry Snake', 'பசித்த பாம்பு', 'Eat mangoes and mind your tail.', 'மாம்பழம் சாப்பிடுங்கள், வாலில் மோதாதீர்கள்.')]
# Released one a day at 6 pm in India; the Worker holds the same times and picks the front page that fits (home/<how many are out>.html)
CLASSIC = [('kolam', 'One Line Kolam', 'ஒரு கோட்டுக் கோலம்', 'Draw the whole kolam without lifting.', 'கையெடுக்காமல் கோலம் வரையுங்கள்.', None),
 ('pallanguzhi', 'Pallanguzhi', 'பல்லாங்குழி', 'Sow the seeds and win the most.', 'சோழிகளை விதைத்து அதிகம் சேருங்கள்.', ('28 December', 'டிசம்பர் 28')),
 ('paramapadam', 'Snakes and Ladders', 'பரமபதம்', 'Two dice, and you choose one.', 'இரண்டு தாயத்தில் ஒன்றைத் தேர்ந்தெடுங்கள்.', ('29 December', 'டிசம்பர் 29')),
 ('carrom', 'Carrom', 'கேரம்', 'Pocket the white pieces first.', 'வெள்ளைக் காய்களை முதலில் முடியுங்கள்.', ('30 December', 'டிசம்பர் 30')),
 ('goats', 'Goats and Tigers', 'ஆடு புலி ஆட்டம்', 'Be the tiger, then be the goats.', 'ஒருமுறை புலி, ஒருமுறை ஆடு.', ('31 December', 'டிசம்பர் 31'))]
two = lambda en, ta: f'<span class="en">{en}</span><span class="ta" lang="ta">{ta}</span>'
cards = lambda g, more='', new='': '<div class="grid">' + ''.join(f'<a href="/{k}/">{"<i>" + two("New", "புதிது") + "</i>" if k == new else ""}<img src="/img/{k}.jpg" alt="" width="480" height="480" loading="lazy"><b>{two(n, t)}</b><small>{two(d, e)}</small></a>' for k, n, t, d, e in g) + more + '</div>'
CSS = '''*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}body{margin:0;background:#fff1d2;color:#2b1430;font:500 18px/1.5 Arima,"Noto Sans Tamil",Latha,sans-serif;overflow-x:clip}
html:lang(en) .ta,html:lang(ta) .en{display:none}a{color:inherit}a:focus-visible,button:focus-visible{outline:3px solid #c4125f;outline-offset:3px;border-radius:8px}
header,main,footer{max-width:1180px;margin:auto;padding-left:20px;padding-right:20px}header{display:flex;align-items:center;gap:10px;padding-top:16px;padding-bottom:16px;font-weight:700;font-size:21px}header a{display:flex;align-items:center;gap:10px;text-decoration:none;margin-right:auto}header img{width:34px;height:34px}
header button{font:inherit;font-size:17px;border:2px solid #2b1430;background:none;color:inherit;border-radius:12px;padding:4px 16px;min-height:44px;cursor:pointer}
.top{display:grid;grid-template-columns:1fr 1fr;background:#c4125f;color:#fff4dc;border-radius:26px;overflow:hidden;text-decoration:none}.top div{padding:clamp(22px,4vw,48px);align-self:center}.top h1,.top h2{color:#ffe08a}.top img{width:100%;height:100%;object-fit:cover;object-position:52% 50%;display:block}.top p{margin:10px 0 20px}.btn{display:inline-block;background:#ffbf3a;color:#2b1430;font-weight:700;font-size:20px;padding:10px 28px;border-radius:14px;box-shadow:0 4px 0 #b06a10}
h1,h2{margin:0;line-height:1.15;font-weight:700;text-wrap:balance;overflow-wrap:anywhere}h1{font-size:clamp(34px,5vw,54px)}h2{font-size:clamp(26px,3.4vw,36px)}.lead{margin:8px 0 26px;max-width:40em}section{margin:46px 0}.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:28px 18px;margin-top:20px}.grid a{text-decoration:none;display:flex;flex-direction:column}.grid img{width:100%;height:auto;aspect-ratio:1;border-radius:20px;transition:transform .16s}.grid a:hover img{transform:translateY(-4px)}.grid a{position:relative}.grid i{position:absolute;z-index:1;top:10px;left:10px;background:#c4125f;color:#fff;font-style:normal;font-weight:700;font-size:15px;line-height:1;padding:6px 10px 5px;border-radius:9px}.soon{display:flex;flex-direction:column;align-self:start}.soon div{aspect-ratio:1;border-radius:20px;border:3px dashed #d3b27a;display:grid;place-items:center;text-align:center;padding:12px;font-weight:700;font-size:18px;line-height:1.3;color:#7a4a2a}.grid b{font-size:21px;line-height:1.25;margin-top:10px}.grid small{font-size:16px;line-height:1.4;color:#5e4560;margin-top:2px}
footer{padding-top:20px;padding-bottom:36px;border-top:2px solid #ead3a6;font-size:16px}.text{max-width:720px}.text h2{margin-top:30px;font-size:25px}
@media(max-width:900px){.grid{grid-template-columns:repeat(3,1fr)}}@media(max-width:620px){.grid{grid-template-columns:repeat(2,1fr);gap:24px 14px}.top{grid-template-columns:1fr}.top img{height:220px}}@media(prefers-reduced-motion:reduce){*{transition:none!important}}'''
def page(name, path, title, desc, body, ld=None, toggle=True):
    (OUT / name).write_text(f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}"><link rel="canonical" href="{SITE}{path}"><link rel="icon" href="/icon.svg">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{SITE}{path}"><meta property="og:image" content="{SITE}/img/blocks.jpg">
<link rel="stylesheet" href="/fonts.css?v=2"><style>{CSS}</style>{f'<script type="application/ld+json">{json.dumps(ld)}</script>' if ld else ''}
{"<script>try{if(localStorage.getItem('ramar-lang')==='ta')document.documentElement.lang='ta'}catch{}</script>" if toggle else ''}</head><body>
<header><a href="/"><img src="/icon.svg" alt="" width="34" height="34">{two('Mini games', 'மினி கேம்கள்')}</a>{'<button id="lg">' + two('தமிழ்', 'English') + '</button>' if toggle else ''}</header>
<main>{body}</main>
<footer><a href="/privacy.html">{two('Privacy and ads', 'தனியுரிமையும் விளம்பரமும்')}</a></footer>
{"<script>document.getElementById('lg').onclick=()=>{const d=document.documentElement;d.lang=d.lang==='ta'?'en':'ta';try{localStorage.setItem('ramar-lang',d.lang)}catch{}}</script>" if toggle else ''}</body></html>
''', encoding='utf8')
(OUT / 'home').mkdir(exist_ok=True)
WORDS = {14: ('Fourteen', 'பதினான்கு'), 15: ('Fifteen', 'பதினைந்து'), 16: ('Sixteen', 'பதினாறு'), 17: ('Seventeen', 'பதினேழு'), 18: ('Eighteen', 'பதினெட்டு')}
for n in range(1, len(CLASSIC) + 1):
    out, nxt = [c[:5] for c in CLASSIC[:n]], CLASSIC[n] if n < len(CLASSIC) else None
    allg = out + PUZZLE + ACTION; total = len(allg) + 1; en, ta = WORDS[total]
    soon = f'<div class="soon"><div>{two(f"Next: {nxt[5][0]}, 6 pm", f"அடுத்தது: {nxt[5][1]}, மாலை 6")}</div><b>{two(nxt[1], nxt[2])}</b></div>' if nxt else ''
    page(f'home/{n}.html', '/', f'Mini games: {total} free games to play in your browser', f'{en} free mini games: kolam, Indian sweets, blocks, colour pouring, arrows, matching tiles, bubbles, snake and more. Nothing to install.',
 f'''<h1>{two('Pick a game and play', 'ஒரு கேமைத் தேர்ந்தெடுங்கள்')}</h1><p class="lead">{two(f'{en} short games. Free, with nothing to install.', f'{ta} சிறிய கேம்கள். இலவசம், எதையும் நிறுவ வேண்டாம்.')}</p>
<a class="top" href="{SWEETS}"><div><h2>Sweet India: Merge</h2><p>{two('Drop Indian sweets into the box. Two of a kind join into a bigger one, all the way up to the wedding cake.', 'இனிப்புகளைப் பெட்டியில் போடுங்கள். ஒரே இனிப்பு இரண்டு சேர்ந்தால் பெரிய இனிப்பாக மாறும். இந்த கேம் ஆங்கிலத்தில் உள்ளது.')}</p><span class="btn">{two('Play', 'விளையாடு')}</span></div><img src="/img/sweets.jpg" alt="" width="480" height="480"></a>
<section><h2>{two('Indian classics', 'நம்ம ஊர் விளையாட்டுகள்')}</h2>{cards(out, soon, out[-1][0])}</section><section><h2>{two('Puzzles', 'யோசித்து விளையாட')}</h2>{cards(PUZZLE)}</section><section><h2>{two('Action', 'வேகமாக விளையாட')}</h2>{cards(ACTION)}</section>''',
 {'@context': 'https://schema.org', '@type': 'ItemList', 'name': 'Mini games', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': a, 'url': u} for i, (a, u) in enumerate([('Sweet India: Merge', SWEETS)] + [(g[1], f'{SITE}/{g[0]}/') for g in allg])]})
    (OUT / 'home' / f'{n}.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join(f'<url><loc>{SITE}/{p}</loc></url>' for p in [''] + [g[0] + '/' for g in allg]) + '</urlset>\n')
page('privacy.html', '/privacy.html', 'Privacy and ads: Mini games', 'What the mini games on play.theinnertamil.com store and share.', '''<div class="text"><h1>Privacy and ads</h1><p>Last updated: 27 December 2026. This page covers play.theinnertamil.com. Sweet India: Merge has <a href="https://sweets.theinnertamil.com/privacy.html">its own page</a>.</p>
<h2>What you give us</h2><p>Nothing. There are no accounts, and we do not ask for your name, email or phone number.</p>
<h2>What stays on your device</h2><p>Your best scores, levels and language are saved only in your own browser. Clearing your browser data removes them.</p>
<h2>Hosting</h2><p>The site runs on Cloudflare. Like any web host, it receives your IP address and browser type when a page loads. To see how many people visit, we use Cloudflare Web Analytics. It counts pages, countries, referring sites and browser types, and sets no cookies.</p>
<h2>Ads</h2><p>In most games you can choose to watch a video ad to continue after losing, and a full-screen ad may show between two games. The ads come from Playgama and its advertising partners. Their ad code loads with each game. They receive your IP address and browser details, and may use cookies or similar storage to choose ads, count views and stop fraud. See the <a href="https://playgama.com/confidential">Playgama privacy policy</a>.</p></div>''', toggle=False)
(OUT / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n')
