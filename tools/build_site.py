"""Builds theinnertamil.com into public/site. Run: python3 tools/build_site.py"""
import json, os, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from articles import A as ARTICLES
OUT = pathlib.Path(os.environ.get('SITE_OUT') or pathlib.Path(__file__).resolve().parent.parent / 'public' / 'site')
SITE = 'https://theinnertamil.com'
EMAIL = os.environ.get('SITE_EMAIL', 'openclawnk@gmail.com')            # shown on the contact and privacy pages
ADSENSE = 'pub-3168449347676408'   # empty takes the ad code and ads.txt off the site
RAMA = 'https://game.theinnertamil.com/rama/'
KRISHNA = 'https://game.theinnertamil.com/krishna/'
PARASHU = 'https://game.theinnertamil.com/parashurama/'
NAV = [('/', 'Home'), ('https://play.theinnertamil.com/', 'Mini games'), ('/krishna/', 'Krishna'), ('/rama/', 'Rama'), ('/parashurama/', 'Parashurama'), ('/stories/', 'Stories'), ('/about/', 'About')] + ([('/contact/', 'Contact')] if EMAIL else [])
FOOT = [('/about/', 'About'), ('/privacy/', 'Privacy'), ('/terms/', 'Terms')] + ([('/contact/', 'Contact')] if EMAIL else [])
pages = []

def page(path, title, desc, body, image='/img/hero-rama.jpg', ld=None, index=True):
    links = ''.join(f'<a href="{u}"{" aria-current=page" if u == path else ""}>{t}</a>' for u, t in NAV)
    html = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>{title}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="{desc}">{'' if index else '<meta name="robots" content="noindex">'}
<link rel="canonical" href="{SITE}{path}"><link rel="icon" href="/icon.svg">{f'<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-{ADSENSE}" crossorigin="anonymous"></script>' if ADSENSE and index else ''}
<meta property="og:site_name" content="Inner Tamil Games"><meta property="og:type" content="website"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{SITE}{path}"><meta property="og:image" content="{SITE}{image}"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&family=Mukta:wght@400;600&display=swap">
<link rel="stylesheet" href="/style.css?v=7">{f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>' if ld else ''}
</head><body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><a class="logo" href="/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3c9 1 14 8 14 18M5 3l14 18" fill="none" stroke="#ffc22e" stroke-width="2.200" stroke-linecap="round"/><path d="M3 20L17 8M17 8h-5M17 8v5" fill="none" stroke="#fff4de" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>Inner Tamil Games</a><nav aria-label="Main">{links}</nav></header>
<main id="main">
{body}
</main>
<footer><p>Spiritual games from Inner Tamil.</p><nav aria-label="Footer">{''.join(f'<a href="{u}">{t}</a>' for u, t in FOOT)}</nav></footer>
</body></html>
'''
    html = html.replace('.jpg"', '.jpg?v=3"')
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

KR4 = [('krishna-1', 'Little Krishna plays the flute with two butter pots on his head while a woman of the village listens', 'The Butter Thief', 'Carry butter to your friends without being seen, and use the flute when someone gets too close. What is shared tastes sweetest.'),
 ('krishna-2', 'Krishna dances on the five hoods of the serpent Kaliya', 'Dance on Kaliya', 'Leap from hood to hood in time with the ring until the serpent bows. Anger can be calmed without hatred.'),
 ('krishna-3', 'Krishna holds up Govardhana hill with cows and villagers sheltering under it', 'Lifting the Hill', 'Bring everyone out of the storm, then hold Govardhana steady for seven nights. The strong are strong so that others may shelter.'),
 ('krishna-4', 'Krishna faces King Kamsa in the wrestling ring', 'The End of Kamsa', 'Face the wrestlers, the guards and at last the king himself. No tyranny lasts for ever.')]
KSTORY = [('A birth in prison', 'Kamsa, king of Mathura, heard a prophecy that the eighth child of his sister Devaki would end his life, and locked her up with her husband Vasudeva. On the night Krishna was born the guards slept and the doors opened. Vasudeva carried the baby across the Yamuna to Gokula, where Nanda and Yashoda raised him.'),
 ('The butter thief', 'Krishna grew up among cowherds with his brother Balarama. He was known for stealing butter and sharing it with his friends, and for a flute that people and cows could not walk away from.'),
 ('Kaliya', 'A many-headed serpent had poisoned a pool of the Yamuna. Krishna jumped in and danced on its hoods until it gave up. When Kaliya\u2019s wives pleaded for him, Krishna spared his life and sent him away to the sea.'),
 ('Govardhana', 'Krishna persuaded the village to honour the hill that fed its cattle, and Indra sent a flood of rain in anger. Krishna lifted the hill and held it over everyone for seven days, until Indra gave in.'),
 ('Kamsa', 'Kamsa invited the brothers to a wrestling match in Mathura, meaning to have them killed. They defeated the champions Chanura and Mushtika. Then Krishna killed Kamsa and set his parents free.'),
 ('The Gita', 'Many years later Krishna drove Arjuna\u2019s chariot at Kurukshetra. When Arjuna could not bring himself to fight, Krishna spoke the Bhagavad Gita to him: do your duty, and do not cling to its reward.')]
PR3 = [('parashurama-1', 'Parashurama prays before a Shiva lingam in the snow as a shining axe comes down', 'The Gift of Shiva', 'Climb the snows of Kailasa and receive the axe. Strength comes after devotion.'),
 ('parashurama-2', 'Parashurama leaps at Kartavirya, a king with many arms, in a fortress at night', 'The Stolen Cow', 'Cross the fortress by night and bring Kamadhenu home. A thousand arms cannot hold what was taken unjustly.'),
 ('parashurama-3', 'Parashurama stands on a cape as palm trees rise where the sea was', 'Land from the Sea', 'Reach the last cape and throw the axe across the waves. He gave everything away, and the sea gave him a home.')]
PSTORY = [('A sage\u2019s son', 'Rama was the youngest son of the sage Jamadagni and Renuka. He was born into a family of priests but had the heart of a warrior, and he is counted as the sixth avatar of Vishnu.'),
 ('The axe', 'He went to the Himalaya and prayed to Shiva for years. Shiva taught him the use of weapons and gave him an axe, the parashu. From then on he was called Parashurama, Rama with the axe.'),
 ('Kartavirya', 'Kartavirya Arjuna, king of Mahishmati, had a thousand arms by a boon. He was welcomed at Jamadagni\u2019s ashram, saw the wondrous cow that fed all the guests, and took her by force. Parashurama followed him, defeated him and brought the cow back.'),
 ('War and giving', 'In revenge the king\u2019s sons killed Jamadagni. The old books say Parashurama then made war on the warrior kings twenty-one times over. When it ended he gave all the land he had won to the sage Kashyapa and kept nothing.'),
 ('Land from the sea', 'In a legend loved on the western coast, he asked the sea for a place to live and threw his axe over the water. The waves drew back as far as it flew, and the coast of Kerala came up.'),
 ('Teacher', 'In the Ramayana he meets the younger Rama, son of Dasharatha, and recognises who he is. In the Mahabharata he teaches Bhishma, Drona and Karna. He is one of the seven who never die, and is said to be praying on Mahendra hill.')]
def lessons(items): return '<div class="lessons two">' + ''.join(f'<article><img src="/img/{f}.jpg" alt="{a}" width="1280" height="720" loading="lazy"><h3>{c}</h3><p>{d}</p></article>' for f, a, c, d in items) + '</div>'

MINI = 'https://play.theinnertamil.com/'
MINIS = [('Puzzles', 'Think first. Most have levels that grow harder.', [
  ('blocks', 'Block Garden', 'கட்டத் தோட்டம்', 'Fit the pieces and clear whole rows.'),
  ('arrows', 'Arrow Escape', 'அம்பு விடுதலை', 'Find the arrow that can leave first.'),
  ('pour', 'Colour Pour', 'வண்ண நீர்', 'Pour until each glass holds one colour.'),
  ('tiles', 'Triple Tiles', 'மூன்று ஒன்று', 'Collect three of a kind from the pile.'),
  ('double', 'Double Up', 'இரட்டிப்பு', 'Slide equal numbers together.'),
  ('pairs', 'Memory Pairs', 'நினைவு ஜோடி', 'Remember where each picture was.')]),
 ('Action', 'Quick hands and good timing.', [
  ('kite', 'Kite Flight', 'பட்டம்', 'Tap to fly through the gaps.'),
  ('slice', 'Fruit Slice', 'பழ வெட்டு', 'Cut the fruit, leave the crackers.'),
  ('bubbles', 'Flower Bubbles', 'பூப் பந்துகள்', 'Shoot and join three of one colour.'),
  ('tower', 'Temple Tower', 'கோபுரம்', 'Stack each storey exactly.'),
  ('darts', 'Dart Wheel', 'சக்கர அம்பு', 'Fill the wheel without a clash.'),
  ('snake', 'Hungry Snake', 'பசித்த பாம்பு', 'Eat mangoes and mind your tail.')])]
def mini_url(k): return 'https://sweets.theinnertamil.com/' if k == 'sweets' else f'{MINI}{k}/'
def minis(items): return '<div class="minis">' + ''.join(f'<a href="{mini_url(k)}"><img src="/img/mini/{k}.jpg" alt="" width="480" height="480" loading="lazy"><b>{n}</b><span lang="ta">{t}</span><small>{d}</small></a>' for k, n, t, d in items) + '</div>'
ALLM = [m for _, _, g in MINIS for m in g]

DATE = '2026-12-27'
def inline(t):
    t = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2">\1</a>', t)
    return re.sub(r'(?<!\*)\*([^*]+)\*(?!\*)', r'<i>\1</i>', re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t))
def prose(lines):
    out, ul = [], False
    for l in lines:
        if l.startswith('- ') != ul: ul = not ul; out.append('<ul>' if ul else '</ul>')
        if ul: out.append(f'<li>{inline(l[2:])}</li>')
        elif l.startswith('## '): out.append(f'<h2>{inline(l[3:])}</h2>')
        elif l.startswith('? '): out.append(f'<aside class="ask"><b>To talk about</b><p>{inline(l[2:])}</p></aside>')
        elif l.startswith('= '): out.append(f'<p class="src"><b>Where to read more:</b> {inline(l[2:])}</p>')
        else: out.append(f'<p>{inline(l)}</p>')
    return ''.join(out)
def story_cards(items, tag='h3'): return '<div class="lessons three">' + ''.join(f'<article><a href="/stories/{a[0]}/"><img src="/img/stories/{a[0]}.jpg" alt="" width="1280" height="720" loading="lazy"></a><{tag}><a href="/stories/{a[0]}/">{a[2]}</a></{tag}><p>{a[3]}</p></article>' for a in items) + '</div>'
for i, (slug, group, title, desc, art, body) in enumerate(ARTICLES):
    mins = max(3, round(len(' '.join(body).split()) / 200))
    more = [a for a in ARTICLES if a[1] == group and a[0] != slug] + [a for a in ARTICLES[i + 1:] + ARTICLES[:i] if a[1] != group]
    page(f'/stories/{slug}/', f'{title}: Inner Tamil Games', desc,
     f'''<article class="wrap text read"><p class="crumb"><a href="/stories/">Stories</a> / {group}</p><h1>{title}</h1><p class="stand">{desc}</p><p class="meta">{mins} minute read</p><img src="/img/stories/{slug}.jpg" alt="" width="1280" height="720" fetchpriority="high">{prose(body)}</article>
<section class="wrap"><h2>Read next</h2>{story_cards(more[:3])}</section>''', f'/img/stories/{slug}.jpg',
     {'@context': 'https://schema.org', '@type': 'Article', 'headline': title, 'description': desc, 'image': f'{SITE}/img/stories/{slug}.jpg', 'datePublished': DATE, 'inLanguage': 'en', 'mainEntityOfPage': f'{SITE}/stories/{slug}/', 'publisher': {'@type': 'Organization', 'name': 'Inner Tamil Games', 'url': SITE + '/'}})

page('/', 'Inner Tamil Games: free 3D games of Krishna, Rama and Parashurama',
 'Free 3D games of Krishna, Rama and Parashurama. Lift Govardhana hill, face Ravana, raise a coast from the sea. In English and Tamil, right in your browser.',
f'''<section class="hero"><img src="/img/hero-parashurama.jpg" alt="" width="1600" height="900" fetchpriority="high"><div><h1>Parashurama: The Axe of Shiva</h1><p>Our newest game. Climb Kailasa, throw an axe that always comes back, face the king with a thousand arms and raise a coast from the sea.</p><p class="go"><a class="btn" href="{PARASHU}">Play Parashurama</a><a class="btn line" href="/parashurama/">How to play</a></p></div></section>
<section class="hero"><img src="/img/hero-krishna.jpg" alt="" width="1600" height="900" loading="lazy"><div><h2>Krishna: Gokula to Mathura</h2><p>Share butter with your friends, dance on the serpent Kaliya, lift Govardhana hill and face Kamsa. A free 3D game in English and Tamil.</p><p class="go"><a class="btn" href="{KRISHNA}">Play Krishna</a><a class="btn line" href="/krishna/">How to play</a></p></div></section>
<section class="wrap"><h2>Mini games</h2><p class="lead">Short games for a few free minutes.</p>{minis([ALLM[i] for i in (0, 1, 6, 8, 3, 7)])}<p class="go" style="margin-top:28px"><a class="btn" href="{MINI}">See all the mini games</a></p></section>
<section class="wrap"><h2>Four chapters from Krishna\u2019s life</h2>{lessons(KR4)}</section>
<section class="hero"><img src="/img/hero-rama.jpg" alt="" width="1600" height="900" loading="lazy"><div><h2>Rama: Path of Dharma</h2><p>Guard the sacred fire, cross the forest and face ten-headed Ravana, bow in hand. Three chapters from the Ramayana.</p><p class="go"><a class="btn" href="{RAMA}">Play Rama</a><a class="btn line" href="/rama/">How to play</a></p></div></section>
<section class="teal"><div class="wrap split"><h2>The stories behind the games</h2><div><p>The games follow stories that families in India have told for many centuries. You can read each one here in a few minutes.</p><p class="go"><a class="btn" href="/krishna-story/">Krishna</a><a class="btn" href="/ramayana/">The Ramayana</a><a class="btn" href="/parashurama-story/">Parashurama</a></p></div></div></section>
<section class="wrap"><h2>New to read</h2>{story_cards([a for a in ARTICLES if a[0] in ("andal-tiruppavai", "yaksha-questions", "hanuman-leap")])}<p class="go" style="margin-top:28px"><a class="btn" href="/stories/">All stories</a></p></section>
<section class="wrap split"><h2>Play with your family</h2><p>The games open in the browser on a phone, tablet or computer. There is nothing to install and no account to make. Tap the தமிழ் button on the first screen to play in Tamil.</p></section>''',
 '/img/hero-parashurama.jpg', {'@context': 'https://schema.org', '@type': 'WebSite', 'name': 'Inner Tamil Games', 'url': SITE + '/'})

GAMESTORIES = [('/krishna-story/', 'krishna-3', 'Krishna', 'From a prison in Mathura to the field of Kurukshetra.'), ('/ramayana/', 'rama-3', 'The Ramayana', 'A prince who gave up a throne to keep his father\u2019s word.'), ('/parashurama-story/', 'parashurama-3', 'Parashurama', 'The sage with the axe, who won the earth and gave it away.')]
page('/stories/', 'Stories from the epics and the Tamil country: Inner Tamil Games',
 'Fifteen short reads on the Ramayana, the Mahabharata, Krishna, Murugan, Andal and Kamban, each with a question to talk about at home.',
 '<section class="wrap first"><h1>Stories</h1><p class="lead">Old stories in plain words, each a few minutes long. We say where a tale comes from, and where people tell it differently. Most end with a question to talk about at home.</p><h2 class="sub">Behind our games</h2><div class="lessons three" style="margin-top:20px">' + ''.join(f'<article><a href="{u}"><img src="/img/{i}.jpg" alt="" width="1280" height="720" loading="lazy"></a><h3><a href="{u}">{n}</a></h3><p>{d}</p></article>' for u, i, n, d in GAMESTORIES) + '</div>' + ''.join(f'<h2 class="sub" style="margin-bottom:20px">{g}</h2>{story_cards([a for a in ARTICLES if a[1] == g])}' for g in dict.fromkeys(a[1] for a in ARTICLES)) + '</section>', '/img/stories/hanuman-leap.jpg')

page('/parashurama/', 'Parashurama: The Axe of Shiva, how to play',
 'Controls, chapter guide and tips for Parashurama: The Axe of Shiva, a free 3D side-view adventure in English and Tamil.',
f'''<section class="hero small"><img src="/img/hero-parashurama.jpg" alt="" width="1600" height="900" fetchpriority="high"><div><h1>Parashurama: The Axe of Shiva</h1><p>A free 3D adventure in three chapters, seen from the side.</p><p class="go"><a class="btn" href="{PARASHU}">Play now</a></p></div></section>
<article class="wrap text">
<h2>Controls</h2><div class="cols"><div><h3>On a phone</h3><ul><li>Hold the left or right arrow to run.</li><li>Tap the double arrow to jump. Tap it again in the air for a second jump.</li><li>Tap the axe to throw it. It hits on the way out and on the way back.</li></ul><p>Hold the phone sideways for the widest view.</p></div>
<div><h3>On a computer</h3><ul><li>A and D or the arrow keys to run.</li><li>Space to jump, twice for a double jump.</li><li>F or a click to throw the axe.</li><li>P to pause.</li></ul></div></div>
<h2>Good to know</h2><ul><li>The axe finds the nearest target in front of you by itself. Close to an enemy it swings instead of flying.</li><li>Large temple lamps light up as you pass and give back some health. If you fall, you can continue from the last one.</li><li>Collect the small floating lamps. Eight out of ten or more earns three flames for the chapter.</li></ul>
<h2>Chapter 1: The Gift of Shiva</h2><p>The first half is a climb without a weapon. A ring on the snow means an icicle is about to fall there. At the shrine Shiva gives the axe. Use it on the ice spirits, the rolling snowballs and the walls of ice. The lord of the ice strikes the ground, and the shock runs along the snow, so jump over it.</p>
<h2>Chapter 2: The Stolen Cow</h2><p>Throw the axe at the glowing rope to drop the bridge. It also breaks gates and knocks arrows out of the air. Flames leap from the floor in a steady rhythm. Kartavirya blocks everything while his bar is grey. After each of his attacks it turns orange, and that is when to strike. He loses arms as he weakens.</p>
<h2>Chapter 3: Land from the Sea</h2><p>Some stones fall soon after you land on them. White spray along the path warns of a wave. Sea serpents leap from the gaps, and you can hit them in the air. On the last cape, throw the axe when the marker is in the gold. Three good throws raise the coast.</p>
<h2>Questions</h2>{faq([('Is the game free?', 'Yes. You can play all three chapters without paying.'), ('Can I play in Tamil?', 'Yes. Tap the தமிழ் button on the first screen and all the text changes to Tamil.'), ('Is it suitable for children?', 'There is fighting with an axe, but no blood. Defeated enemies fall and fade away.'), ('Is my progress saved?', 'Finished chapters and flames are saved in your browser. Clearing browser data removes them.')])}
<p class="go"><a class="btn" href="{PARASHU}">Play Parashurama</a><a href="/parashurama-story/">Read the story</a></p></article>
<section class="wrap"><h2>Pictures from the game</h2>{shots([k[:3] for k in PR3])}</section>''',
 '/img/parashurama-1.jpg', game_ld('Parashurama: The Axe of Shiva', PARASHU, 'A 3D side-view adventure in three chapters from the legends of Parashurama.', '/img/parashurama-1.jpg', 'Action', ['en', 'ta']))

page('/parashurama-story/', 'Parashurama\u2019s story in short: Inner Tamil Games',
 'The life of Parashurama told briefly: the axe of Shiva, the king with a thousand arms, and the legend of the coast that rose from the sea.',
f'''<section class="hero small"><img src="/img/parashurama-3.jpg" alt="" width="1280" height="720" fetchpriority="high"><div><h1>Parashurama\u2019s story in short</h1><p>The sage with the axe, who won the earth and gave it away.</p></div></section>
<article class="wrap text"><h2>Where it comes from</h2><p>Parashurama appears in the Mahabharata, the Ramayana and several Puranas. The story of the land raised from the sea belongs to the western coast. Kerala tells it in the Keralolpathi, and Konkan and coastal Karnataka have versions of their own.</p>
<h2>The story</h2><ol class="kanda">{''.join(f'<li><h3>{n}</h3><p>{d}</p></li>' for n, d in PSTORY)}</ol>
<h2>Who is who</h2><dl><dt>Parashurama</dt><dd>Sage and warrior, sixth avatar of Vishnu.</dd><dt>Jamadagni and Renuka</dt><dd>His father and mother.</dd><dt>Kamadhenu</dt><dd>The cow who grants every wish. In some tellings the king takes her calf.</dd><dt>Kartavirya Arjuna</dt><dd>King of Mahishmati, with a thousand arms. He is not the Arjuna of the Mahabharata.</dd><dt>Kashyapa</dt><dd>The sage who received the earth as a gift.</dd></dl>
<h2>What was made up for the game</h2><p>The ice spirits of Kailasa, the sea serpents, the traps in the fortress and the three throws of the axe were invented for play. In the old tellings the cow is taken before Parashurama comes home, and he sets out alone.</p>
<p class="go"><a class="btn" href="{PARASHU}">Play the story</a><a href="/parashurama/">How to play</a></p></article>''', '/img/parashurama-3.jpg')

page('/krishna/', 'Krishna: Gokula to Mathura, how to play',
 'Controls, chapter guide and tips for Krishna: Gokula to Mathura, a free 3D game from the life of Krishna in English and Tamil.',
f'''<section class="hero small"><img src="/img/hero-krishna.jpg" alt="" width="1600" height="900" fetchpriority="high"><div><h1>Krishna: Gokula to Mathura</h1><p>A free 3D game in four chapters, and each one plays differently.</p><p class="go"><a class="btn" href="{KRISHNA}">Play now</a></p></div></section>
<article class="wrap text">
<h2>Controls</h2><div class="cols"><div><h3>On a phone</h3><ul><li>Slide on the left side to walk.</li><li>Slide on the right side to look around.</li><li>The large button plays the flute or strikes, depending on the chapter.</li><li>The small button jumps. In the last chapter it dodges.</li></ul><p>Hold the phone sideways for the widest view.</p></div>
<div><h3>On a computer</h3><ul><li>W, A, S, D or the arrow keys to walk.</li><li>Drag the mouse to look around.</li><li>F to play the flute. Click or press F to strike.</li><li>Space to jump or dodge.</li><li>E for the power strike.</li><li>P to pause.</li></ul></div></div>
<h2>Chapter 1: The Butter Thief</h2><p>Eight pots of butter stand near the houses. Carry them to your friends under the tree. You can stack up as many as you like, but if you are caught they all go back. The butterflies fly ahead and show the way. Four women walk around the village, and the orange marks on the ground show how far each one can see. A light above her head grows when she notices you. If she sees you clearly she runs after you, so get behind a hut.</p><p>Each pot charges the flute. When you play it, everyone nearby stands still for a few seconds. If you are caught three times the chapter ends.</p>
<h2>Chapter 2: Dance on Kaliya</h2><p>The serpent has five hoods. A white ring closes on one of them. Tap that hood when the ring meets the inner circle, and Krishna lands on it. Perfect timing calms Kaliya faster, and five in a row restores some health. The rings close faster as he calms down.</p>
<h2>Chapter 3: Lifting the Hill</h2><p>First find three cows and three friends in the storm. Follow the butterflies to find them, and they walk with you once you come close. A glowing circle on the ground means lightning is about to strike there.</p><p>When all six are safe, Krishna lifts the hill. Slide left or right to keep the light in the middle of the bar for seven nights. Now and then a calf runs out into the rain. Play the flute to call it back.</p>
<h2>Chapter 4: The End of Kamsa</h2><p>Chanura and Mushtika come first, then the palace guards, then Kamsa. Tap to strike; every third blow is the heaviest. An enemy\u2019s hand glows before he hits, and that is the time to dodge. When Kamsa charges and misses, he is dazed for a moment and takes double damage. Once the ring around the sun button is full, use the power strike.</p>
<h2>Questions</h2>{faq([('Is the game free?', 'Yes. You can play all four chapters without paying.'), ('Can I play in Tamil?', 'Yes. Tap the தமிழ் button on the first screen and all the text changes to Tamil. Where your phone has a Tamil voice, it reads the story aloud too.'), ('Is it suitable for children?', 'The first three chapters have no fighting between people. The last is a wrestling match and a sword fight, without blood.'), ('Is my progress saved?', 'Finished chapters and stars are saved in your browser. Clearing browser data removes them.')])}
<p class="go"><a class="btn" href="{KRISHNA}">Play Krishna</a><a href="/krishna-story/">Read the story</a></p></article>
<section class="wrap"><h2>Pictures from the game</h2>{shots([k[:3] for k in KR4])}</section>''',
 '/img/krishna-3.jpg', game_ld('Krishna: Gokula to Mathura', KRISHNA, 'A 3D game in four chapters from the life of Krishna.', '/img/krishna-3.jpg', 'Adventure', ['en', 'ta']))

page('/krishna-story/', 'Krishna\u2019s story in short: Inner Tamil Games',
 'The life of Krishna told briefly, from his birth in a prison in Mathura to the Bhagavad Gita, with the four moments you play in the game.',
f'''<section class="hero small"><img src="/img/krishna-3.jpg" style="object-position:50% 60%" alt="" width="1280" height="720" fetchpriority="high"><div><h1>Krishna\u2019s story in short</h1><p>From a prison in Mathura to the field of Kurukshetra.</p></div></section>
<article class="wrap text"><h2>Where it comes from</h2><p>Krishna\u2019s childhood is told in the Harivamsa and most fully in the Bhagavata Purana. His later life belongs to the Mahabharata. In Tamil, the Alvars sang of him as Kannan and Mayon, and Periyalvar wrote whole poems in the voice of his mother Yashoda.</p>
<h2>The story</h2><ol class="kanda">{''.join(f'<li><h3>{n}</h3><p>{d}</p></li>' for n, d in KSTORY)}</ol>
<h2>Who is who</h2><dl><dt>Krishna</dt><dd>The dark-skinned cowherd boy, also called Kannan in Tamil.</dd><dt>Balarama</dt><dd>His fair and very strong elder brother.</dd><dt>Yashoda and Nanda</dt><dd>The couple in Gokula who raise him.</dd><dt>Devaki and Vasudeva</dt><dd>The parents he was born to.</dd><dt>Kamsa</dt><dd>King of Mathura and brother of Devaki.</dd><dt>Indra</dt><dd>Lord of the rain, who learns humility at Govardhana.</dd></dl>
<h2>What was made up for the game</h2><p>The eight pots, the people lost in the storm and the calf that runs into the rain were invented for play. So was the wave of palace guards. The four events themselves come from the old tellings.</p>
<p class="go"><a class="btn" href="{KRISHNA}">Play the story</a><a href="/krishna/">How to play</a></p></article>''', '/img/krishna-3.jpg')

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

page('/about/', 'About Inner Tamil Games', 'Inner Tamil Games turns the stories of the Indian epics into free games and short reads.',
f'''<article class="wrap text first"><h1>About Inner Tamil Games</h1>
<p>Inner Tamil is an Instagram page that shares spiritual stories. On this site those stories become games and short reads, so that children and grown-ups can walk through an epic as well as hear about it.</p>
<h2>What you find here</h2><ul><li><b>Three story games.</b> <a href="/krishna/">Krishna: Gokula to Mathura</a> tells four chapters of Krishna\u2019s life. <a href="/rama/">Rama: Path of Dharma</a> is a 3D archery adventure in three chapters. <a href="/parashurama/">Parashurama: The Axe of Shiva</a> is a side-view journey in three chapters.</li><li><b>Stories to read.</b> The <a href="/stories/">stories</a> cover the Ramayana, the Mahabharata, the Puranas and the saints and poets of the Tamil country.</li><li><b>Mini games.</b> For a short break there are <a href="{MINI}">mini games</a> on their own address.</li></ul>
<h2>How we treat the stories</h2><p>These stories are sacred to many people, and they have been told in many ways. We name the old book a tale comes from. Where a well known scene is a later addition or a folk tale, we say so. Where we invented something for a game, such as the enemies in a level, the game\u2019s own page says that too.</p><p>If you know a tale differently, you are probably right as well. Grandmothers and temple towns have their own versions.</p>
<h2>What it costs</h2><p>Nothing. There is no download and no account. We hope to cover the costs with advertising, and the <a href="/privacy/">privacy page</a> explains how that works.</p>{'<h2>Say hello</h2><p>Found a mistake or have an idea? <a href="/contact/">Write to us</a>.</p>' if EMAIL else ''}</article>''')

if EMAIL:
    page('/contact/', 'Contact Inner Tamil Games', 'How to reach Inner Tamil Games about a problem, an idea or business.',
f'''<article class="wrap text first"><h1>Contact</h1><p>Write to <a href="mailto:{EMAIL}">{EMAIL}</a>.</p><h2>A problem in a game</h2><p>Please tell us which game it is, what happened, and which phone or browser you use. A screenshot helps.</p><h2>A mistake in a story</h2><p>Tell us which story, and where you read or heard it differently. We correct mistakes and are glad to learn of other versions.</p><h2>Advertising and business</h2><p>The same address works for this. Please say which site or game you are writing about.</p></article>''')

page('/privacy/', 'Privacy: Inner Tamil Games', 'What theinnertamil.com and its games store and share.',
f'''<article class="wrap text first"><h1>Privacy</h1><p>Last updated: 27 December 2026. This page covers theinnertamil.com and the games Krishna: Gokula to Mathura, Rama: Path of Dharma and Parashurama: The Axe of Shiva on game.theinnertamil.com.</p>
<h2>What you give us</h2><p>Nothing. There are no accounts, and we do not ask for your name, email or phone number.</p>
<h2>What stays on your device</h2><p>The games save finished chapters, levels, best scores, stars and language in your own browser. Clearing your browser data removes them.</p>
<h2>Who receives technical data</h2><p>The site runs on Cloudflare, and its lettering comes from Google Fonts. Like any web host, they receive your IP address and browser type when a page loads. To see how many people visit, we use Cloudflare Web Analytics. It counts pages, countries, referring sites and browser types, and sets no cookies.</p>
<h2>Ads and cookies</h2><p>The pages of theinnertamil.com load Google\u2019s advertising code (AdSense), and ads from Google may appear on them. The games named above have no ads. This is how Google\u2019s ads work:</p><ul><li>Third party vendors, including Google, use cookies to serve ads based on your earlier visits to this website or other websites.</li><li>Google\u2019s advertising cookies let Google and its partners serve ads to you based on your visits to this site and other sites on the internet.</li><li>These companies may place and read cookies on your browser, or use web beacons and IP addresses, to choose ads, count views and prevent fraud.</li></ul><p>You can turn off personalised ads in <a href="https://adssettings.google.com/">Google\u2019s Ads Settings</a>, and opt out of some other vendors at <a href="https://www.aboutads.info/choices/">aboutads.info</a>. Google explains <a href="https://policies.google.com/technologies/partner-sites">how it uses information from sites like this one</a>. Where the law asks for it, you will be asked for your consent first.</p><p>Our mini games on play.theinnertamil.com already show ads from another company, Playgama. They have <a href="{MINI}privacy.html">their own privacy page</a>.</p>
<h2>Children</h2><p>The games and stories are meant for the whole family. We do not ask anyone for personal details, children included.</p>
<h2>Changes</h2><p>If anything here changes, we will update this page and the date at the top.</p>{'<h2>Questions</h2><p>Write to <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.</p>' if EMAIL else ''}</article>''')

page('/terms/', 'Terms of use: Inner Tamil Games', 'The terms for playing the games on theinnertamil.com.',
'''<article class="wrap text first"><h1>Terms of use</h1><p>Last updated: 27 December 2026.</p>
<h2>Playing</h2><p>You may play the games here free of charge for your own enjoyment. You may share links, screenshots and videos of your play.</p>
<h2>What is not allowed</h2><p>Please do not copy the games to another site, sell them, or use automated tools to load ads or overload the site.</p>
<h2>No promises about uptime</h2><p>The games are offered as they are. We try to keep them working, but they may change or stop, and saved progress in your browser can be lost.</p>
<h2>Links to others</h2><p>Ads and links can lead to other sites. Those sites have their own terms, and we do not control them.</p></article>''')

page('/404.html', 'Page not found: Inner Tamil Games', 'This page does not exist.', '<article class="wrap text first"><h1>This page is not here</h1><p>The link may be old. The games are one tap away.</p><p class="go"><a class="btn" href="/">Go to the first page</a></p></article>', index=False)

(OUT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join(f'<url><loc>{SITE}{p}</loc></url>' for p in pages) + '</urlset>\n')
# the subdomain lines tell ad buyers that those addresses keep their own ads.txt (Playgama)
(OUT / 'ads.txt').write_text(f'google.com, {ADSENSE}, DIRECT, f08c47fec0942fa0\nsubdomain=play.theinnertamil.com\nsubdomain=sweets.theinnertamil.com\n' if ADSENSE else '')
(OUT / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n')
(OUT / 'icon.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#6d1230"/><path d="M7 5c7 1 11 6 11 14M7 5l11 14" fill="none" stroke="#ffc22e" stroke-width="2" stroke-linecap="round"/><path d="M5 18L16 9M16 9h-4M16 9v4" fill="none" stroke="#fff4de" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>')
(OUT / 'style.css').write_text('''*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth;scroll-padding-top:20px}
body{margin:0;background:#3a0a1b;color:#fff1da;font:400 18px/1.6 Mukta,"Noto Sans Tamil",system-ui,sans-serif;overflow-x:clip}
h1,h2,h3,.btn,.logo,nav{font-family:"Baloo 2","Baloo Thambi 2",system-ui,sans-serif}h1,h2,h3{overflow-wrap:anywhere;line-height:1.1;text-wrap:balance;margin:0}
h1{font-size:clamp(36px,5.200vw,64px);font-weight:800}h2{font-size:clamp(28px,3.200vw,38px);font-weight:800;color:#ffd06a}h3{font-size:23px;font-weight:700}
p{margin:0}a{color:#ffd06a;text-underline-offset:3px}a:focus-visible,summary:focus-visible{outline:3px solid #fff;outline-offset:3px}img{display:block;max-width:100%;height:auto}
.skip{position:absolute;left:-999px}.skip:focus{left:12px;top:12px;z-index:9;background:#fff;color:#000;padding:10px}
.top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 28px;padding:12px max(20px,calc(50vw - 600px));background:#260511}
.logo{display:flex;align-items:center;gap:10px;font-size:24px;font-weight:800;color:#fff1da;text-decoration:none;line-height:1}.logo svg{width:34px;height:34px}
nav{display:flex;flex-wrap:wrap;gap:0 24px}nav a{color:#fff1da;text-decoration:none;font-weight:500;font-size:17px;min-height:44px;display:flex;align-items:center}nav a:hover,nav a[aria-current]{color:#ffc22e}
.hero{position:relative;min-height:min(680px,78svh);display:flex;align-items:flex-end;overflow:hidden}.hero.small{min-height:min(460px,60svh)}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:70% 25%}
.hero>div{position:relative;width:100%;padding:150px max(20px,calc(50vw - 600px)) 44px;background:linear-gradient(transparent,#3a0a1bb3 55%,#3a0a1b)}
.hero h2{font-size:clamp(32px,4.6vw,56px);color:#fff1da}.hero p{max-width:36em;margin-top:10px;font-size:20px}
.go{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;margin-top:20px!important}
.btn{display:inline-flex;align-items:center;min-height:52px;padding:4px 32px;border-radius:12px;background:#ffc22e;color:#3a0a1b;font-size:20px;font-weight:700;text-decoration:none}.btn:hover{background:#ffd76f}.btn.line{background:#3a0a1bb3;color:#fff1da;box-shadow:inset 0 0 0 2px #fff1da}.btn.line:hover{background:#3a0a1b}
.wrap{max-width:1240px;margin:auto;padding:52px 20px}.wrap>h2{margin-bottom:22px}
.teal{background:#0a5a69}.teal .btn{color:#3a0a1b}
.shots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:20px}figure{margin:0}.shots img{width:100%;border-radius:12px}dl{margin:8px 0;display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 22px}dt{font-weight:600;color:#ffd06a}dd{margin:0}.kanda{list-style:none;padding:0;margin:0}.kanda li{margin:0 0 18px}.kanda h3{margin:0}.lessons{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:28px}.lessons.two{grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr))}.lessons img{width:100%;border-radius:12px}.lessons h3{margin:14px 0 6px;font-size:26px}.lead{margin:0 0 24px;max-width:44em}.sub{margin:44px 0 4px}.sub+.lead{margin-bottom:18px}.minis{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(46%,170px),1fr));gap:26px 18px}.minis a{display:flex;flex-direction:column;text-decoration:none;color:inherit}.minis img{width:100%;height:auto;aspect-ratio:1;border-radius:18px;transition:transform .18s}.minis a:hover img,.minis a:focus-visible img{transform:translateY(-4px)}.minis b{font:700 21px/1.2 "Baloo 2",system-ui,sans-serif;margin-top:10px;color:#ffe08f}.minis span{font-size:16px;line-height:1.4}.minis small{font-size:16px;line-height:1.35;color:#e9cfc0;margin-top:4px}.lessons.three{grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr))}.lessons h3 a{text-decoration:none}.lessons h3 a:hover{text-decoration:underline}.read{padding-top:32px;max-width:780px;font-size:19px;line-height:1.7}.read h1{font-size:clamp(34px,4.6vw,54px)}.read img{border-radius:16px;margin:22px 0 28px}.crumb{font-size:16px;margin-bottom:14px}.read .stand{font-size:21px;line-height:1.5;margin-top:12px}.read p+p{margin-top:16px}.read .meta{margin-top:8px;font-size:16px;color:#e9cfc0}.read ul{margin:14px 0 16px}.read h2{font-size:30px}.ask{background:#0a5a69;border-radius:16px;padding:18px 22px;margin:34px 0 22px}.ask b{color:#ffe08f}.src{font-size:17px;color:#e9cfc0}.teal h2{color:#ffe08f}.teal .go{margin-top:20px}figcaption{padding-top:8px;font-weight:600}
.split{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:12px 48px;align-items:start}.split p{font-size:20px}
.text{max-width:860px}.text h2{margin:38px 0 10px}.text>h2:first-child{margin-top:0}.text p+p{margin-top:12px}.text h1+p{margin-top:14px;font-size:20px}.text ul{margin:8px 0;padding-left:22px}.text li{margin:5px 0}.text h3{margin-top:12px}.first{min-height:60svh}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:6px 40px}
.faq details{border-bottom:1px solid #8a3350}.faq summary{cursor:pointer;padding:14px 0;font-weight:600;font-size:19px}.faq p{padding:0 0 16px}
footer{background:#260511;padding:22px max(20px,calc(50vw - 600px));display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px 28px}
@media(max-width:760px){dl{grid-template-columns:minmax(0,1fr);gap:0}dd{margin-bottom:12px}.split{grid-template-columns:minmax(0,1fr)}.wrap{padding-block:40px}nav{gap:0 18px}nav a{font-size:16px}.hero>div{padding-top:120px;padding-bottom:28px}.top{padding-block:10px 2px}.hero{min-height:min(620px,82svh)}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
''')
