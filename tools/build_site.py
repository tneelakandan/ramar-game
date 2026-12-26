"""Builds theinnertamil.com into public/site. Run: python3 tools/build_site.py"""
import json, os, pathlib
OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'site'
SITE = 'https://theinnertamil.com'
EMAIL = ''            # the contact page and its links appear once this is filled in
RAMA = 'https://game.theinnertamil.com/rama/'
NAV = [('/', 'Home'), ('/rama/', 'How to play'), ('/ramayana/', 'The Ramayana'), ('/about/', 'About')] + ([('/contact/', 'Contact')] if EMAIL else [])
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
<link rel="stylesheet" href="/style.css?v=3">{f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>' if ld else ''}
</head><body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="logo" href="/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3c9 1 14 8 14 18M5 3l14 18" fill="none" stroke="#ffc22e" stroke-width="2.200" stroke-linecap="round"/><path d="M3 20L17 8M17 8h-5M17 8v5" fill="none" stroke="#fff4de" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>Inner Tamil Games</a><nav aria-label="Main">{links}</nav></header>
<main id="main">
{body}
</main>
<footer><p>Spiritual games from Inner Tamil.</p><nav aria-label="Footer">{''.join(f'<a href="{u}">{t}</a>' for u, t in FOOT)}</nav></footer>
</body></html>
'''
    f = OUT / path.strip('/') / 'index.html' if not path.endswith('.html') else OUT / path.strip('/')
    f.parent.mkdir(parents=True, exist_ok=True); f.write_text(html, encoding='utf8')
    if index: pages.append(path)

def shots(items): return '<div class="shots">' + ''.join(f'<figure><img src="/img/{f}.jpg" alt="{a}" width="1280" height="720" loading="lazy"><figcaption>{c}</figcaption></figure>' for f, a, c in items) + '</div>'
def faq(items): return '<div class="faq">' + ''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in items) + '</div>'
def game_ld(name, url, desc, img, genre, langs): return {'@context': 'https://schema.org', '@type': 'VideoGame', 'name': name, 'url': url, 'description': desc, 'image': SITE + img, 'genre': genre, 'inLanguage': langs, 'gamePlatform': 'Web browser', 'applicationCategory': 'Game', 'operatingSystem': 'Any', 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'USD'}}

KANDA = [('Bala Kanda', 'Rama is born in Ayodhya. As a young prince he guards the fire ritual of the sage Vishwamitra, lifts the great bow of Shiva and marries Sita.'),
 ('Ayodhya Kanda', 'On the eve of his crowning, Rama is sent to the forest for fourteen years. He goes willingly, so that his father can keep a promise. Sita and Lakshmana go with him.'),
 ('Aranya Kanda', 'The three live among the sages of the forest. A golden deer draws Rama away, and Ravana carries Sita to Lanka.'),
 ('Kishkindha Kanda', 'Searching for Sita, Rama meets Hanuman and becomes a friend of the vanara king Sugriva.'),
 ('Sundara Kanda', 'Hanuman leaps across the ocean, finds Sita in Lanka and gives her Rama\u2019s ring.'),
 ('Yuddha Kanda', 'A bridge is built across the sea. Rama defeats Ravana, Sita is free, and Rama is crowned in Ayodhya.')]
CH3 = shots([('rama-1', 'Rama aims at a demon in the forest', 'Guard the Sacred Fire'), ('rama-2', 'Rama walks a forest path towards a beam of light', 'Forest Exile'), ('rama-3', 'Rama aims at ten-headed Ravana before the towers of Lanka', 'Battle with Ravana')])

page('/', 'Inner Tamil Games: spiritual games from the Ramayana',
 'Walk the path of dharma in a free 3D game from the Ramayana. Play Rama: Path of Dharma in English or Tamil, right in your browser.',
f'''<section class="hero"><img src="/img/hero-rama.jpg" alt="" width="1600" height="900" fetchpriority="high"><div><h1>Rama: Path of Dharma</h1><p>Guard the sacred fire, cross the forest and face ten-headed Ravana. A free 3D game from the Ramayana, in English and Tamil.</p><p class="go"><a class="btn" href="{RAMA}">Play now</a><a class="btn line" href="/rama/">How to play</a></p></div></section>
<section class="wrap"><h2>Three chapters, three lessons</h2><div class="lessons">
<article><img src="/img/rama-1.jpg" alt="Rama aims at a demon in the forest" width="1280" height="720"><h3>Guard the Sacred Fire</h3><p>Demons come to break the ritual of the sage Vishwamitra, and young Rama stands guard. True courage protects the weak.</p></article>
<article><img src="/img/rama-2.jpg" alt="Rama walks a forest path towards a beam of light" width="1280" height="720"><h3>Forest Exile</h3><p>Rama gives up a throne so that his father can keep his word. To keep a promise is dharma.</p></article>
<article><img src="/img/rama-3.jpg" alt="Rama aims at ten-headed Ravana before the towers of Lanka" width="1280" height="720"><h3>Battle with Ravana</h3><p>Ravana has ten heads and great learning, but his pride brings him down. Dharma stands.</p></article>
</div></section>
<section class="teal"><div class="wrap split"><h2>The story behind the game</h2><div><p>The Ramayana has been told for more than two thousand years, in many languages. In Tamil it is loved through the verses of the poet Kamban.</p><p class="go"><a class="btn" href="/ramayana/">Read the Ramayana in short</a></p></div></div></section>
<section class="wrap split"><h2>Play it with your family</h2><p>The game opens in the browser on a phone, tablet or computer. There is nothing to install and no account to make. Tap the தமிழ் button on the first screen to read and hear the story in Tamil.</p></section>''',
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

page('/ramayana/', 'The Ramayana in short: Inner Tamil Games',
 'The story of Rama told briefly, book by book, with the main characters and the three moments you play in Rama: Path of Dharma.',
f'''<section class="hero small"><img src="/img/rama-2.jpg" style="object-position:40% 45%" alt="" width="1280" height="720" fetchpriority="high"><div><h1>The Ramayana in short</h1><p>The journey of one man who walked the path of dharma.</p></div></section>
<article class="wrap text"><h2>Where it comes from</h2><p>The oldest known telling is the Sanskrit poem of the sage Valmiki. The story then travelled through India and across Southeast Asia, and each language gave it a voice of its own.</p><p>In Tamil, the poet Kamban retold it around the twelfth century as the Ramavataram, also called the Kamba Ramayanam. His poem has six books and ends with the crowning of Rama. Valmiki's version has a seventh, the Uttara Kanda, about the years that follow.</p>
<h2>The story, book by book</h2><ol class="kanda">{''.join(f'<li><h3>{n}</h3><p>{d}</p></li>' for n, d in KANDA)}</ol>
<h2>Who is who</h2><dl><dt>Rama</dt><dd>Prince of Ayodhya, who keeps his word whatever it costs him.</dd><dt>Sita</dt><dd>His wife, who chooses the forest over the palace and stays steadfast in Lanka.</dd><dt>Lakshmana</dt><dd>His younger brother, who follows him into exile and stands beside him in battle.</dd><dt>Hanuman</dt><dd>The devoted vanara who crosses the ocean for Rama.</dd><dt>Vishwamitra</dt><dd>The sage whose ritual young Rama protects.</dd><dt>Ravana</dt><dd>The ten-headed king of Lanka, a great scholar undone by pride.</dd></dl>
<h2>What dharma means here</h2><p>Dharma has no single English word. It is close to duty, right conduct and keeping faith with others. In the Ramayana it shows in choices: Rama could have stayed and ruled, and he walks into the forest instead.</p>
<h2>The parts you can play</h2><p>Rama: Path of Dharma follows three moments of the epic: the ritual of Vishwamitra, the life in the forest, and the last battle in Lanka. Some details, such as the seven golden lotuses, were made up for the game.</p>
<p class="go"><a class="btn" href="{RAMA}">Play the story</a><a href="/rama/">How to play</a></p></article>
<section class="wrap"><h2>Pictures from the game</h2>{CH3}</section>''', '/img/rama-2.jpg')

page('/about/', 'About Inner Tamil Games', 'Inner Tamil Games turns the stories of the Indian epics into free games you can play in the browser.',
f'''<article class="wrap text first"><h1>About Inner Tamil Games</h1>
<p>Inner Tamil shares spiritual stories. Here those stories become games, so that children and grown-ups can walk through an epic instead of only hearing about it.</p>
<h2>What we care about</h2><ul><li><b>Respect for the story.</b> The game follows the epic, and we say so where something was made up for play.</li><li><b>Tamil and English.</b> Both the text and the storyteller's voice come in both languages.</li><li><b>Open and play.</b> No download and no account.</li></ul>
<h2>The first game</h2><p><a href="/rama/">Rama: Path of Dharma</a> tells three chapters of the Ramayana as a 3D archery adventure.</p>{'<h2>Say hello</h2><p>Found a problem or have an idea? <a href="/contact/">Write to us</a>.</p>' if EMAIL else ''}</article>''')

if EMAIL:
    page('/contact/', 'Contact Inner Tamil Games', 'How to reach Inner Tamil Games about a problem, an idea or business.',
f'''<article class="wrap text first"><h1>Contact</h1><p>Write to <a href="mailto:{EMAIL}">{EMAIL}</a>.</p><h2>Reporting a problem</h2><p>Please tell us which game it is, what happened, and which phone or browser you use. A screenshot helps.</p></article>''')

page('/privacy/', 'Privacy: Inner Tamil Games', 'What theinnertamil.com and its games store and share.',
f'''<article class="wrap text first"><h1>Privacy</h1><p>Last updated: 27 December 2026. This page covers theinnertamil.com and the game Rama: Path of Dharma on game.theinnertamil.com.</p>
<h2>What you give us</h2><p>Nothing. There are no accounts, and we do not ask for your name, email or phone number.</p>
<h2>What stays on your device</h2><p>The game saves finished chapters, stars and language in your own browser. Clearing your browser data removes them.</p>
<h2>Who receives technical data</h2><p>The site runs on Cloudflare, and its lettering comes from Google Fonts. Like any web host, they receive your IP address and browser type when a page loads.</p>
<h2>Ads</h2><p>There are no ads on these pages or in this game at the moment.</p>
<h2>Changes</h2><p>If this changes, for example when ads are added, we will update this page first.</p></article>''')

page('/terms/', 'Terms of use: Inner Tamil Games', 'The terms for playing the games on theinnertamil.com.',
'''<article class="wrap text first"><h1>Terms of use</h1><p>Last updated: 27 December 2026.</p>
<h2>Playing</h2><p>You may play the games here free of charge for your own enjoyment. You may share links, screenshots and videos of your play.</p>
<h2>What is not allowed</h2><p>Please do not copy the games to another site, sell them, or use automated tools to load ads or overload the site.</p>
<h2>No promises about uptime</h2><p>The games are offered as they are. We try to keep them working, but they may change or stop, and saved progress in your browser can be lost.</p>
<h2>Links to others</h2><p>Ads and links can lead to other sites. Those sites have their own terms, and we do not control them.</p></article>''')

page('/404.html', 'Page not found: Inner Tamil Games', 'This page does not exist.', '<article class="wrap text first"><h1>This page is not here</h1><p>The link may be old. The game is one tap away.</p><p class="go"><a class="btn" href="/">Go to the first page</a></p></article>', index=False)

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
.teal{background:#0a5a69}.teal .btn{color:#3a0a1b}
.shots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:20px}figure{margin:0}.shots img{width:100%;border-radius:12px}dl{margin:8px 0;display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 22px}dt{font-weight:600;color:#ffd06a}dd{margin:0}.kanda{list-style:none;padding:0;margin:0}.kanda li{margin:0 0 18px}.kanda h3{margin:0}.lessons{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:28px}.lessons img{width:100%;border-radius:12px}.lessons h3{margin:14px 0 6px;font-size:26px}.teal h2{color:#ffe08f}.teal .go{margin-top:20px}figcaption{padding-top:8px;font-weight:600}
.split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:12px 48px;align-items:start}.split p{font-size:20px}
.text{max-width:860px}.text h2{margin:38px 0 10px}.text>h2:first-child{margin-top:0}.text p+p{margin-top:12px}.text h1+p{margin-top:14px;font-size:20px}.text ul{margin:8px 0;padding-left:22px}.text li{margin:5px 0}.text h3{margin-top:12px}.first{min-height:60svh}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:6px 40px}
.faq details{border-bottom:1px solid #8a3350}.faq summary{cursor:pointer;padding:14px 0;font-weight:600;font-size:19px}.faq p{padding:0 0 16px}
footer{background:#260511;padding:22px max(20px,calc(50vw - 600px));display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px 28px}
@media(max-width:760px){.split{grid-template-columns:minmax(0,1fr)}.wrap{padding-block:40px}nav{gap:0 18px}nav a{font-size:16px}.hero>div{padding-top:120px;padding-bottom:28px}.top{padding-block:10px 2px}.hero{min-height:min(620px,82svh)}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
''')
