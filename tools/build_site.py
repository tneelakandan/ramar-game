"""Builds theinnertamil.com into public/site. Run: python3 tools/build_site.py"""
import json, os, pathlib
OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'site'
SITE = 'https://theinnertamil.com'
EMAIL = ''            # the contact page and its links appear once this is filled in
RAMA, SWEETS = 'https://game.theinnertamil.com/rama/', 'https://sweets.theinnertamil.com/'
NAV = [('/#games', 'Games'), ('/rama/', 'Rama'), ('/sweet-india/', 'Sweet India'), ('/about/', 'About')] + ([('/contact/', 'Contact')] if EMAIL else [])
FOOT = [('/about/', 'About'), ('/privacy/', 'Privacy'), ('/terms/', 'Terms')] + ([('/contact/', 'Contact')] if EMAIL else [])
pages = []

def page(path, title, desc, body, image='/img/hero-rama.jpg', ld=None, index=True):
    links = ''.join(f'<a href="{u}"{" aria-current=page" if u == path else ""}>{t}</a>' for u, t in NAV)
    html = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>{title}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="{desc}">{'' if index else '<meta name="robots" content="noindex">'}
<link rel="canonical" href="{SITE}{path}"><link rel="icon" href="/icon.svg">
<meta property="og:site_name" content="Inner Tamil Games"><meta property="og:type" content="website"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{SITE}{path}"><meta property="og:image" content="{SITE}{image}"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&family=Mukta:wght@400;600&display=swap">
<link rel="stylesheet" href="/style.css?v=2">{f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>' if ld else ''}
</head><body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="logo" href="/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3c9 1 14 8 14 18M5 3l14 18" fill="none" stroke="#ffc22e" stroke-width="2.200" stroke-linecap="round"/><path d="M3 20L17 8M17 8h-5M17 8v5" fill="none" stroke="#fff4de" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>Inner Tamil Games</a><nav aria-label="Main">{links}</nav></header>
<main id="main">
{body}
</main>
<footer><p>Free browser games from Inner Tamil Games.</p><nav aria-label="Footer">{''.join(f'<a href="{u}">{t}</a>' for u, t in FOOT)}</nav></footer>
</body></html>
'''
    f = OUT / path.strip('/') / 'index.html' if not path.endswith('.html') else OUT / path.strip('/')
    f.parent.mkdir(parents=True, exist_ok=True); f.write_text(html, encoding='utf8')
    if index: pages.append(path)

def shots(items): return '<div class="shots">' + ''.join(f'<figure><img src="/img/{f}.jpg" alt="{a}" width="1280" height="720" loading="lazy"><figcaption>{c}</figcaption></figure>' for f, a, c in items) + '</div>'
def faq(items): return '<div class="faq">' + ''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in items) + '</div>'
def game_ld(name, url, desc, img, genre, langs): return {'@context': 'https://schema.org', '@type': 'VideoGame', 'name': name, 'url': url, 'description': desc, 'image': SITE + img, 'genre': genre, 'inLanguage': langs, 'gamePlatform': 'Web browser', 'applicationCategory': 'Game', 'operatingSystem': 'Any', 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'USD'}}

SWEET = [('Candy', 'A striped boiled sweet, and the smallest thing in the box.'),
 ('Laddu', 'A ball of gram flour or semolina with sugar and ghee, made for almost every celebration.'),
 ('Jalebi', 'Batter piped into hot oil in spirals, then soaked in sugar syrup.'),
 ('Gulab jamun', 'Soft fried balls of milk solids, served in warm syrup.'),
 ('Mysore pak', 'Gram flour, sugar and plenty of ghee. It takes its name from the city of Mysore.'),
 ('Rasgulla', 'White balls of fresh cheese cooked in light syrup, loved in Bengal and Odisha.'),
 ('Modak', 'A pleated dumpling filled with coconut and jaggery.'),
 ('Kaju katli', 'Thin cashew diamonds, often finished with silver leaf.'),
 ('Ghevar', 'A honeycombed disc from Rajasthan, soaked in syrup.'),
 ('Wedding cake', 'The biggest of all. Make one and you earn a free second chance.')]

page('/', 'Inner Tamil Games: free games in your browser',
 'Play Rama: Path of Dharma, a 3D archery adventure, and Sweet India: Merge, a puzzle with Indian sweets. Free, with no download and no account.',
f'''<section class="hero"><img src="/img/hero-rama.jpg" alt="" width="1600" height="900" fetchpriority="high"><div><h1>Rama: Path of Dharma</h1><p>Draw the bow, guard the sacred fire and face ten-headed Ravana in a 3D archery adventure.</p><p class="go"><a class="btn" href="{RAMA}">Play now</a><a class="btn line" href="/rama/">How to play</a></p></div></section>
<section class="wrap" id="games"><h2>Games</h2><div class="cards">
<article><a class="pic" href="{RAMA}" tabindex="-1" aria-hidden="true"><img src="/img/rama-3.jpg" alt="" width="1280" height="720"></a><div><h3><a href="{RAMA}">Rama: Path of Dharma</a></h3><p class="meta">3D archery adventure. English and Tamil.</p><p>Three chapters from the Ramayana, from the sage's fire to the battlefield of Lanka.</p><p class="go"><a class="btn" href="{RAMA}">Play</a><a href="/rama/">Read the guide</a></p></div></article>
<article><a class="pic" href="{SWEETS}" tabindex="-1" aria-hidden="true"><img src="/img/sweets-2.jpg" alt="" width="1280" height="720"></a><div><h3><a href="{SWEETS}">Sweet India: Merge</a></h3><p class="meta">Merge puzzle. English.</p><p>Drop sweets into the box. Two of the same join into a bigger one, all the way up to a wedding cake.</p><p class="go"><a class="btn" href="{SWEETS}">Play</a><a href="/sweet-india/">Read the guide</a></p></div></article>
</div></section>
<section class="teal"><div class="wrap"><h2>From candy to wedding cake</h2><ol class="chain">{''.join(f'<li><img src="/img/s{i}.png" alt="" width="120" height="120" loading="lazy">{n}</li>' for i, (n, _) in enumerate(SWEET))}</ol><p><a href="/sweet-india/#sweets">What is each sweet made of?</a></p></div></section>
<section class="wrap"><h2>Three chapters of Rama</h2>{shots([('rama-1', 'Rama aims at a demon in the forest', 'Guard the Sacred Fire'), ('rama-2', 'Rama walks a forest path towards a beam of light', 'Forest Exile'), ('rama-3', 'Rama aims at ten-headed Ravana before the towers of Lanka', 'Battle with Ravana')])}</section>
<section class="wrap split"><h2>Open the page and play</h2><p>Every game here runs in the browser on a phone, tablet or computer. There is nothing to install and no account to make, and your progress stays on your own device.</p></section>''',
 ld={'@context': 'https://schema.org', '@type': 'WebSite', 'name': 'Inner Tamil Games', 'url': SITE + '/'})

page('/rama/', 'Rama: Path of Dharma, how to play',
 'Controls, chapter guide and tips for Rama: Path of Dharma, a free 3D archery game from the Ramayana in English and Tamil.',
f'''<section class="hero small"><img src="/img/rama-2.jpg" style="object-position:40% 45%" alt="" width="1280" height="720" fetchpriority="high"><div><h1>Rama: Path of Dharma</h1><p>A free 3D archery adventure in three chapters. English and Tamil.</p><p class="go"><a class="btn" href="{RAMA}">Play now</a></p></div></section>
<article class="wrap text">
<h2>The story</h2><p>The Ramayana is one of the great epics of India. This game follows Prince Rama through three of its turning points: the fire ritual he protects as a young man, the forest he enters to keep his father's word, and the battle in Lanka against the ten-headed king Ravana.</p>
<h2>Controls</h2><div class="cols"><div><h3>On a phone</h3><ul><li>Slide on the left side to walk.</li><li>Slide on the right side to look around.</li><li>Press and hold the bow button to draw. Slide to aim, then let go to shoot.</li><li>Tap the arrow button to jump.</li><li>Tap the flame button, once its ring is full, for a fire arrow.</li></ul><p>Hold the phone sideways for the widest view.</p></div>
<div><h3>On a computer</h3><ul><li>W, A, S, D or the arrow keys to walk.</li><li>Move the mouse to look and aim.</li><li>Hold the mouse button to draw, let go to shoot.</li><li>Space to jump.</li><li>E for a fire arrow.</li><li>P to pause.</li></ul></div></div>
<h2>Chapter 1: Guard the Sacred Fire</h2><p>The sage Vishwamitra is performing a ritual, and demons want to put out his fire. Three waves arrive with three, five and then six demons. After them comes Subahu, who is larger and hits harder.</p><p>Watch two bars: Rama's health and the sacred fire. If either runs out, the chapter ends. Demons who are far from you head for the fire, so stay near it and shoot the closest one first.</p>
<h2>Chapter 2: Forest Exile</h2><p>Seven golden lotuses are hidden in the forest. Each one sends up a beam of light, and the arrow on screen points to the nearest. Every lotus restores some health and charges your fire arrow. Most are guarded, and the guards wake when you come close, so shoot from a distance. When you have all seven, walk to the forest hut.</p>
<h2>Chapter 3: Battle with Ravana</h2><p>First defeat three soldiers. Then aim at Ravana's heads and bring them down one by one. A fire arrow can take up to three at once. When the last extra head falls, his navel glows for eleven seconds: draw the bow fully and hit it. His heads grow back once, so you need to do this twice.</p>
<h2>Tips</h2><ul><li>A fully drawn arrow does twice the damage. Wait until the ring around the aim point closes.</li><li>The dotted line shows where the arrow will land.</li><li>A shot to a demon's head counts double.</li><li>Health returns if you avoid being hit for five seconds.</li><li>Each hit charges the fire arrow, which also hurts everyone near the spot where it lands.</li><li>Finish with plenty of health to earn three stars.</li></ul>
<h2>Questions</h2>{faq([('Is the game free?', 'Yes. You can play all three chapters without paying.'), ('Can I play in Tamil?', 'Yes. Tap the தமிழ் button on the first screen. The text and the storyteller both change to Tamil.'), ('Is my progress saved?', 'Finished chapters and stars are saved in your browser. Clearing browser data removes them.'), ('The game is slow on my phone. What can I do?', 'Close other tabs and apps, and use an up-to-date version of Chrome or Safari. The game also lowers its own picture quality when a phone struggles.')])}
<p class="go"><a class="btn" href="{RAMA}">Play Rama: Path of Dharma</a></p></article>
<section class="wrap"><h2>Pictures from the game</h2>{shots([('rama-1', 'Rama aims at a demon in the forest', 'Guard the Sacred Fire'), ('rama-2', 'Rama walks a forest path towards a beam of light', 'Forest Exile'), ('rama-3', 'Rama aims at ten-headed Ravana before the towers of Lanka', 'Battle with Ravana')])}</section>''',
 '/img/rama-3.jpg', game_ld('Rama: Path of Dharma', RAMA, 'A 3D archery adventure in three chapters from the Ramayana.', '/img/rama-3.jpg', 'Action', ['en', 'ta']))

page('/sweet-india/', 'Sweet India: Merge, how to play',
 'Rules, tips and all ten sweets in Sweet India: Merge, a free puzzle where two of the same sweet join into a bigger one.',
f'''<section class="hero small"><img src="/img/hero-sweets.jpg" style="object-position:50% 80%" alt="" width="1600" height="900" fetchpriority="high"><div><h1>Sweet India: Merge</h1><p>A free one-finger puzzle with ten Indian sweets.</p><p class="go"><a class="btn" href="{SWEETS}">Play now</a></p></div></section>
<article class="wrap text">
<h2>How to play</h2><p>Sweets fall into a glass box. When two of the same kind touch, they join into the next sweet up. Two candies make a laddu, two laddus make a jalebi, and so on. The game ends when a sweet stays above the line at the top for about two seconds.</p>
<div class="cols"><div><h3>On a phone</h3><ul><li>Slide your finger to choose the spot.</li><li>Lift it to drop the sweet.</li><li>Tap the shake button to toss the whole box. You get two shakes per game.</li></ul></div><div><h3>On a computer</h3><ul><li>Move the mouse and click to drop.</li><li>Or use the left and right arrow keys, and Space to drop.</li></ul></div></div>
<h2 id="sweets">The ten sweets, smallest to biggest</h2><ol class="sweets">{''.join(f'<li><img src="/img/s{i}.png" alt="" width="120" height="120" loading="lazy"><div><h3>{n}</h3><p>{d}</p></div></li>' for i, (n, d) in enumerate(SWEET))}</ol>
<h2>Tips</h2><ul><li>Keep the biggest sweet in one corner and build down in size beside it.</li><li>Look at the Next sweet before you drop the current one.</li><li>Quick merges in a row multiply your points, up to five times.</li><li>Do not bury small sweets under big ones. They are hard to reach again.</li><li>Save a shake for the moment the pile gets close to the line.</li></ul>
<h2>Questions</h2>{faq([('Is the game free?', 'Yes. Ads pay for it. A short ad may appear between two games, and you can choose to watch one for a second chance or more shakes.'), ('What happens when two wedding cakes meet?', 'They disappear with a big bonus and leave room in the box.'), ('Is my best score saved?', 'Yes, in your own browser.')])}
<p class="go"><a class="btn" href="{SWEETS}">Play Sweet India: Merge</a></p></article>
<section class="wrap"><h2>Pictures from the game</h2>{shots([('sweets-1', 'A few sweets at the bottom of the box', 'The first few drops'), ('sweets-2', 'A box filled with sweets of many sizes', 'A box that is filling up')])}</section>''',
 '/img/sweets-2.jpg', game_ld('Sweet India: Merge', SWEETS, 'A merge puzzle with ten Indian sweets.', '/img/sweets-2.jpg', 'Puzzle', ['en']))

page('/about/', 'About Inner Tamil Games', 'Inner Tamil Games makes small, free browser games drawn from the stories, food and festivals of India.',
f'''<article class="wrap text first"><h1>About Inner Tamil Games</h1>
<p>Inner Tamil Games makes small, free games that open in the browser. The ideas come from the stories, food and festivals of India: an epic told as an archery adventure, and a puzzle set in a sweet shop.</p>
<h2>What we care about</h2><ul><li><b>Open and play.</b> No download and no account.</li><li><b>Made for phones first.</b> The games also work with a mouse and keyboard.</li><li><b>Clear about ads.</b> Where a game shows ads, its guide says when they appear.</li></ul>
<h2>The games so far</h2><p><a href="/rama/">Rama: Path of Dharma</a> is a 3D adventure in English and Tamil. <a href="/sweet-india/">Sweet India: Merge</a> is a one-finger puzzle.</p>{'<h2>Say hello</h2><p>Found a problem or have an idea? <a href="/contact/">Write to us</a>.</p>' if EMAIL else ''}</article>''')

if EMAIL:
    page('/contact/', 'Contact Inner Tamil Games', 'How to reach Inner Tamil Games about a problem, an idea or business.',
f'''<article class="wrap text first"><h1>Contact</h1><p>Write to <a href="mailto:{EMAIL}">{EMAIL}</a>.</p><h2>Reporting a problem</h2><p>Please tell us which game it is, what happened, and which phone or browser you use. A screenshot helps.</p></article>''')

page('/privacy/', 'Privacy: Inner Tamil Games', 'What theinnertamil.com and its games store and share.',
f'''<article class="wrap text first"><h1>Privacy</h1><p>Last updated: 27 December 2026. This page covers theinnertamil.com and the games on game.theinnertamil.com and sweets.theinnertamil.com.</p>
<h2>What you give us</h2><p>Nothing. There are no accounts, and we do not ask for your name, email or phone number.</p>
<h2>What stays on your device</h2><p>The games save scores, finished chapters, language and sound choice in your own browser. Clearing your browser data removes them.</p>
<h2>Who receives technical data</h2><p>The site runs on Cloudflare, and its lettering comes from Google Fonts. Like any web host, they receive your IP address and browser type when a page loads.</p>
<h2>Ads</h2><p>Sweet India: Merge shows ads from Playgama and its advertising partners. Their ad code loads with that game. They receive your IP address and browser details, and may use cookies or similar storage to choose ads, count views and stop fraud. See the <a href="https://playgama.com/confidential">Playgama privacy policy</a>. The other pages and Rama: Path of Dharma show no ads at the moment.</p>
<h2>Changes</h2><p>If this changes, for example when ads are added elsewhere, we will update this page first.</p></article>''')

page('/terms/', 'Terms of use: Inner Tamil Games', 'The terms for playing the games on theinnertamil.com.',
'''<article class="wrap text first"><h1>Terms of use</h1><p>Last updated: 27 December 2026.</p>
<h2>Playing</h2><p>You may play the games here free of charge for your own enjoyment. You may share links, screenshots and videos of your play.</p>
<h2>What is not allowed</h2><p>Please do not copy the games to another site, sell them, or use automated tools to load ads or overload the site.</p>
<h2>No promises about uptime</h2><p>The games are offered as they are. We try to keep them working, but they may change or stop, and saved progress in your browser can be lost.</p>
<h2>Links to others</h2><p>Ads and links can lead to other sites. Those sites have their own terms, and we do not control them.</p></article>''')

page('/404.html', 'Page not found: Inner Tamil Games', 'This page does not exist.', '<article class="wrap text first"><h1>This page is not here</h1><p>The link may be old. The games are one tap away.</p><p class="go"><a class="btn" href="/">See the games</a></p></article>', index=False)

(OUT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join(f'<url><loc>{SITE}{p}</loc></url>' for p in pages) + '</urlset>\n')
(OUT / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n')
(OUT / 'icon.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#6d1230"/><path d="M7 5c7 1 11 6 11 14M7 5l11 14" fill="none" stroke="#ffc22e" stroke-width="2" stroke-linecap="round"/><path d="M5 18L16 9M16 9h-4M16 9v4" fill="none" stroke="#fff4de" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>')
(OUT / 'style.css').write_text('''*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth;scroll-padding-top:20px}
body{margin:0;background:#3a0a1b;color:#fff1da;font:400 18px/1.6 Mukta,"Noto Sans Tamil",system-ui,sans-serif;overflow-x:clip}
h1,h2,h3,.btn,.logo,nav{font-family:"Baloo 2","Baloo Thambi 2",system-ui,sans-serif}h1,h2,h3{line-height:1.1;text-wrap:balance;margin:0}
h1{font-size:clamp(36px,5.200vw,64px);font-weight:800}h2{font-size:clamp(28px,3.200vw,38px);font-weight:800;color:#ffd06a}h3{font-size:23px;font-weight:700}
p{margin:0}a{color:#ffd06a;text-underline-offset:3px}a:focus-visible,summary:focus-visible{outline:3px solid #fff;outline-offset:3px}img{display:block;max-width:100%;height:auto}
.skip{position:absolute;left:-999px}.skip:focus{left:12px;top:12px;z-index:9;background:#fff;color:#000;padding:10px}
.top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 28px;padding:12px max(20px,calc(50vw - 600px));background:#260511}
.logo{display:flex;align-items:center;gap:10px;font-size:24px;font-weight:800;color:#fff1da;text-decoration:none;line-height:1}.logo svg{width:34px;height:34px}
nav{display:flex;flex-wrap:wrap;gap:0 24px}nav a{color:#fff1da;text-decoration:none;font-weight:500;font-size:17px;min-height:44px;display:flex;align-items:center}nav a:hover,nav a[aria-current]{color:#ffc22e}
.hero{position:relative;min-height:min(680px,78svh);display:flex;align-items:flex-end;overflow:hidden}.hero.small{min-height:min(460px,60svh)}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:70% 25%}
.hero>div{position:relative;width:100%;padding:150px max(20px,calc(50vw - 600px)) 44px;background:linear-gradient(transparent,#3a0a1bb3 55%,#3a0a1b)}
.hero p{max-width:36em;margin-top:10px;font-size:20px}
.go{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;margin-top:20px!important}
.btn{display:inline-flex;align-items:center;min-height:52px;padding:4px 32px;border-radius:12px;background:#ffc22e;color:#3a0a1b;font-size:20px;font-weight:700;text-decoration:none}.btn:hover{background:#ffd76f}.btn.line{background:#3a0a1bb3;color:#fff1da;box-shadow:inset 0 0 0 2px #fff1da}.btn.line:hover{background:#3a0a1b}
.wrap{max-width:1240px;margin:auto;padding:52px 20px}.wrap>h2{margin-bottom:22px}
.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px}.cards article{background:#560f2a;border-radius:16px;overflow:hidden;display:flex;flex-direction:column}.cards .pic img{width:100%;aspect-ratio:16/9;object-fit:cover}.cards article>div{padding:20px 24px 26px;display:flex;flex-direction:column;flex:1}.cards h3{font-size:28px}.cards h3 a{color:#fff1da;text-decoration:none}.cards .meta{color:#ffd06a;font-weight:600;margin:4px 0 8px}.cards .go{margin-top:auto!important;padding-top:20px}
.teal{background:#0a5a69}.teal a{color:#ffe08f}.chain{list-style:none;margin:0 0 22px;padding:0;display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:14px;text-align:center;font-weight:600;font-size:16px;line-height:1.25}.chain img{width:100%;margin-bottom:8px}
.shots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:20px}figure{margin:0}.shots img{width:100%;border-radius:12px}figcaption{padding-top:8px;font-weight:600}
.split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:12px 48px;align-items:start}.split p{font-size:20px}
.text{max-width:860px}.text h2{margin:38px 0 10px}.text>h2:first-child{margin-top:0}.text p+p{margin-top:12px}.text h1+p{margin-top:14px;font-size:20px}.text ul{margin:8px 0;padding-left:22px}.text li{margin:5px 0}.text h3{margin-top:12px}.first{min-height:60svh}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:6px 40px}
.sweets{list-style:none;padding:0!important;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:14px 32px}.sweets li{display:flex;gap:16px;align-items:center}.sweets img{width:84px;flex:none}.sweets h3{margin:0}.sweets p{line-height:1.4}
.faq details{border-bottom:1px solid #8a3350}.faq summary{cursor:pointer;padding:14px 0;font-weight:600;font-size:19px}.faq p{padding:0 0 16px}
footer{background:#260511;padding:22px max(20px,calc(50vw - 600px));display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px 28px}
@media(max-width:760px){.cards,.split{grid-template-columns:minmax(0,1fr)}.chain{grid-template-columns:repeat(5,minmax(0,1fr));font-size:14px}.wrap{padding-block:40px}nav{gap:0 18px}nav a{font-size:16px}.hero>div{padding-top:120px;padding-bottom:28px}.top{padding-block:10px 2px}.hero{min-height:min(620px,82svh)}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
''')
