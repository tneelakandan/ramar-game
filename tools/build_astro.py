"""Builds astrotamil.life into public/astro. Run: python3 tools/build_astro.py"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import astro_data as D
OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'astro'
SITE = 'https://astrotamil.life'; V = 2
NAV = [('/', 'ஜாதகம்'), ('/rasi-palan/', 'இன்றைய ராசி பலன்'), ('/panchangam/', 'பஞ்சாங்கம்'), ('/porutham/', 'திருமணப் பொருத்தம்'), ('/natchathiram/', '27 நட்சத்திரங்கள்')]
cities = []
for line in D.CITY.split('\n'):
    names, tz = line.split('|')
    for c in names.split(';'):
        n, la, lo = c.rsplit(' ', 2); cities.append([n, float(la), float(lo), tz])
assert len(D.STAR) == 27 and len(D.YEAR) == 60 and len(D.YOGA) == 27 and all(len(x) == 12 for x in (D.RASI, D.RT, D.LT, D.HOUSE, D.DAY, D.MONTH))
pages = []
def page(path, title, desc, body, js=False, index=True, ld=None):
    nav = ''.join(f'<a href="{u}"{" aria-current=page" if u == path or u != "/" and path.startswith(u) else ""}>{t}</a>' for u, t in NAV)
    s = ''.join(f'<script src="/{f}.js?v={V}" defer></script>' for f in ('engine', 'text', 'app')) if js else ''
    h = f'''<!DOCTYPE html>
<html lang="ta"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><meta name="description" content="{desc}">{'' if index else '<meta name="robots" content="noindex">'}
<link rel="canonical" href="{SITE}{path}"><link rel="icon" href="/icon.svg"><meta name="theme-color" content="#7d1128"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{SITE}{path}"><meta property="og:locale" content="ta_IN"><meta property="og:image" content="{SITE}/cover.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Arima:wght@600;700&family=Mukta+Malar:wght@400;600;700&display=swap"><link rel="stylesheet" href="/style.css?v={V}">{f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>' if ld else ''}{s}</head><body>
<a class="skip" href="#main">உள்ளடக்கத்துக்குச் செல்</a><header><a class="logo" href="/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 2h20v20H2zM2 7h20M2 17h20M7 2v20M17 2v20" fill="none" stroke="currentColor" stroke-width="1.800"/><path d="M12 8.500l1.100 2.400 2.600.3-1.900 1.800.5 2.600-2.300-1.300-2.300 1.300.5-2.600-1.900-1.800 2.600-.3z" fill="currentColor"/></svg>அஸ்ட்ரோ தமிழ்</a><nav aria-label="முதன்மை">{nav}</nav></header>
<main id="main">{body}</main>
<footer><p>ஜோதிடம் ஒரு மரபு நம்பிக்கை, உறுதியான அறிவியல் அல்ல. உடல்நலம், பணம், சட்டம், திருமணம் போன்ற முக்கிய முடிவுகளை இதை மட்டும் நம்பி எடுக்க வேண்டாம்.</p><nav aria-label="கீழ்"><a href="/about/">தளம் பற்றி</a><a href="/privacy/">தனியுரிமை</a></nav></footer></body></html>
'''
    f = OUT / path.strip('/') / 'index.html' if not path.endswith('.html') else OUT / path.strip('/')
    f.parent.mkdir(parents=True, exist_ok=True); f.write_text(h, encoding='utf8')
    if index: pages.append(path)
opt = lambda a: ''.join(f'<option value="{i}">{x}</option>' for i, x in enumerate(a))
city = '<option value="">ஊரைத் தேர்ந்தெடுங்கள்</option>' + opt([c[0] for c in cities])
topics = ''.join(f'<label><input type="radio" name="topic" value="{t[0]}"{" checked" if i == 0 else ""}>{t[1]}</label>' for i, t in enumerate(D.TOPIC))
page('/', 'இலவச ஜாதகம் தமிழில்: பிறந்த தேதி, நேரம், ஊர் போதும் | அஸ்ட்ரோ தமிழ்', 'பிறந்த தேதி, நேரம், ஊர் கொடுத்தால் ராசி, நட்சத்திரம், லக்னம், ராசிக் கட்டம், நவாம்சம், தசாபுத்தி, பலன் எல்லாம் இலவசமாகத் தமிழில்.', f'''
<section class="hero"><div class="intro"><h1>உங்கள் ஜாதகம், இலவசமாக, இப்போதே</h1><p>ஜோதிடர் கேட்கும் அதே விவரங்களைக் கொடுங்கள். கட்டம், நட்சத்திரம், தசாபுத்தி, பலன் எல்லாம் சில நொடியில் வரும்.</p><figure class="now" id="now" hidden><div id="nowc"></div><figcaption>இந்த நிமிடம் சென்னை வானத்தில் கிரகங்கள் இருக்கும் இடம்</figcaption></figure></div>
<form id="jf" novalidate><h2>பிறந்த விவரம்</h2>
<label>பெயர் <small>விருப்பம்</small><input id="name" maxlength="40" autocomplete="off"></label>
<fieldset><legend>பிறந்த தேதி</legend><div class="row3"><label>நாள்<input id="dd" inputmode="numeric" maxlength="2" placeholder="15" autocomplete="off"></label><label>மாதம்<select id="mm"><option value="">மாதம்</option>{opt(['ஜனவரி','பிப்ரவரி','மார்ச்','ஏப்ரல்','மே','ஜூன்','ஜூலை','ஆகஸ்ட்','செப்டம்பர்','அக்டோபர்','நவம்பர்','டிசம்பர்'])}</select></label><label>வருடம்<input id="yy" inputmode="numeric" maxlength="4" placeholder="1995" autocomplete="off"></label></div></fieldset>
<fieldset id="tf"><legend>பிறந்த நேரம்</legend><div class="row3"><label>மணி<select id="hh"><option value="">மணி</option>{''.join(f'<option>{i}</option>' for i in (12, *range(1, 12)))}</select></label><label>நிமிடம்<input id="mi" inputmode="numeric" maxlength="2" placeholder="30" autocomplete="off"></label><label>AM / PM<select id="ap"><option value="0">AM</option><option value="12">PM</option></select></label></div><p class="hint tm">நள்ளிரவு 12 முதல் காலை வரை AM. மதியம் 12 முதல் இரவு வரை PM.</p></fieldset>
<label class="ck"><input type="checkbox" id="nt">பிறந்த நேரம் தெரியாது</label>
<label>பிறந்த ஊர்<select id="city">{city}<option value="x">என் ஊர் இல்லை, இடத்தை நானே தருகிறேன்</option></select></label><p class="hint" id="chint">உங்கள் ஊர் இல்லை என்றால் அருகில் உள்ள பெரிய ஊரைத் தேர்ந்தெடுங்கள்.</p>
<div class="row3" id="own" hidden><label>அட்சரேகை<input id="la" inputmode="text" placeholder="11.02"></label><label>தீர்க்கரேகை<input id="lo" inputmode="text" placeholder="76.96"></label><label>நேர வித்தியாசம்<input id="of" value="5.5"></label></div>
<fieldset class="tp"><legend>முக்கியமாக எதைப் பற்றி அறிய வேண்டும்?</legend>{topics}</fieldset>
<p class="err" id="err" role="alert" hidden></p><button>ஜாதகம் பார்</button><p class="hint">இந்த விவரங்கள் உங்கள் போனை விட்டு வெளியே போகாது. கணக்கு எல்லாம் உங்கள் போனிலேயே நடக்கிறது.</p></form></section>
<section class="wrap" id="res" hidden></section>
<section class="wrap" id="more"><h2>என்னென்ன கிடைக்கும்?</h2><div class="three"><div><h3>கட்டங்கள்</h3><p>ராசிக் கட்டம், நவாம்சக் கட்டம், ஒவ்வொரு கிரகமும் எந்த ராசியில், எத்தனை டிகிரியில், எந்தப் பாதத்தில் என்ற பட்டியல்.</p></div><div><h3>காலம்</h3><p>பிறந்தது முதல் வரும் தசைகள், இப்போது நடக்கும் தசாபுத்தி, ஏழரைச் சனி, குருப் பெயர்ச்சி எப்போது என்று தேதியோடு.</p></div><div><h3>பலன்</h3><p>வேலை, திருமணம், பணம், கல்வி, வெளிநாடு. ஏன் அப்படிச் சொல்கிறோம் என்ற காரணத்தோடு எளிய தமிழில்.</p></div></div>
<h2>இதையும் பாருங்கள்</h2><div class="links"><a href="/rasi-palan/">இன்றைய ராசி பலன்</a><a href="/panchangam/">இன்றைய பஞ்சாங்கம், ராகு காலம்</a><a href="/porutham/">பத்துப் பொருத்தம்</a><a href="/natchathiram/">உங்கள் நட்சத்திரத்தின் குணம்</a></div></section>''', js=True,
 ld={'@context': 'https://schema.org', '@type': 'WebApplication', 'name': 'அஸ்ட்ரோ தமிழ் ஜாதகம்', 'url': SITE + '/', 'applicationCategory': 'LifestyleApplication', 'operatingSystem': 'Any', 'inLanguage': 'ta', 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'INR'}})
page('/rasi-palan/', 'இன்றைய ராசி பலன், 12 ராசிகளுக்கும் | அஸ்ட்ரோ தமிழ்', 'இன்று சந்திரன் இருக்கும் ராசியை வைத்து 12 ராசிகளுக்கும் இன்றைய பலன், சந்திராஷ்டமம், சனி, குரு நிலை.', '<section class="wrap first"><h1>இன்றைய ராசி பலன்</h1><p class="lead" id="rd">உங்கள் ராசியைத் தொடுங்கள்.</p><div id="rp"><noscript>இந்தப் பக்கத்துக்கு JavaScript தேவை.</noscript></div><h2>இது எப்படி வருகிறது?</h2><p>இன்று சந்திரன் எந்த ராசியில் இருக்கிறது என்று கணக்கிட்டு, அது உங்கள் ராசியிலிருந்து எத்தனையாவது வீடு என்று பார்க்கிறோம். இது "கோசாரம்" என்ற மரபு முறை. உங்கள் முழு ஜாதகத்தையும் பார்க்க <a href="/">பிறந்த விவரம் கொடுங்கள்</a>.</p></section>', js=True)
# the daily rasi palan: one checked file for each day in content/astro/palan, one page for each day
import datetime, difflib, html, re, subprocess
ROOT = OUT.parent.parent
EN = 'ஜனவரி பிப்ரவரி மார்ச் ஏப்ரல் மே ஜூன் ஜூலை ஆகஸ்ட் செப்டம்பர் அக்டோபர் நவம்பர் டிசம்பர்'.split()
TODAY = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=5, minutes=30)).date()
PART = (('palan', '', 60, 260), ('work', 'வேலை, பணம்', 25, 170), ('family', 'குடும்பம்', 25, 170), ('tip', 'இன்று செய்யுங்கள்', 8, 90))
BAD = 'மரண சாவு இறப்ப விபத்து நோய் புற்று அறுவை விவாகரத்து கருச்சிதை தற்கொலை சாபம் பரிகார ரத்தின லாட்டரி சூதாட்ட நிச்சயம் கண்டிப்பாக உறுதியாக'.split()
def stop(w, t): sys.exit(f'NOT BUILT: {w}: {t}')
def dmy(d): return f'{d.day} {EN[d.month - 1]} {d.year}'
def clock(t):
    d = datetime.datetime.fromisoformat(t); return f'{d.hour % 12 or 12}:{d.minute:02d} {"AM" if d.hour < 12 else "PM"}'
days, seen = [], []
for f in sorted((ROOT / 'content/astro/palan').glob('*.json')):
    x = json.loads(f.read_text(encoding='utf8')); w = f.name
    d = datetime.date.fromisoformat(x['date'])
    if f.stem != x['date'] or d > TODAY + datetime.timedelta(days=2): stop(w, 'the file name must be its date, at most two days ahead')
    if len(x['rasis']) != 12: stop(w, 'needs 12 rasis')
    days.append((d, x))
    if d < TODAY - datetime.timedelta(days=3): seen = (seen + [(d, y['palan']) for y in x['rasis']])[-180:]; continue
    facts = json.loads(subprocess.run(['node', str(ROOT / 'tools/astro_facts.js'), x['date']], capture_output=True, text=True, check=True).stdout); x['facts'] = facts
    for i, (y, q) in enumerate(zip(x['rasis'], facts['rasis'])):
        for k, _, a, b in PART:
            t = y[k]
            if not a <= len(t) <= b: stop(w, f'{q["rasi"]} {k}: {len(t)} letters, must be {a} to {b}')
            if re.search(r'[<>{}]|https?:|www\.|[A-Za-z]{4,}', t): stop(w, f'{q["rasi"]} {k}: plain Tamil text only')
            for v in BAD:
                if v in t: stop(w, f'{q["rasi"]} {k}: do not use "{v}"')
        eight = 8 in (q['moonHouse'], q.get('moonHouseAfterChange'))
        if eight != ('சந்திராஷ்டம' in ' '.join(y.values())): stop(w, f'{q["rasi"]}: சந்திராஷ்டமம் {"must" if eight else "must not"} be mentioned')
        for d2, o in seen:
            if difflib.SequenceMatcher(None, o, y['palan'], autojunk=False).ratio() > .8: stop(w, f'{q["rasi"]}: too close to a text of {d2}')
        seen.append((d, y['palan']))
def moonline(q):
    n, t = q['moon'].split(' until '); r = D.RASI.index(n); a = datetime.datetime.fromisoformat(t)
    return f'சந்திரன் {D.RA[r]} ராசியில், ' + (f'{clock(t)} வரை. பிறகு {D.RA[(r + 1) % 12]} ராசியில்.' if str(a.date()) == q['day'] else 'நாள் முழுவதும்.')
for n, (d, x) in enumerate(days):
    if 'facts' not in x: # old pages stay as they were published
        pages.append(f'/rasi-palan/{d}/'); continue
    q = x['facts']; star, su = q['star'].split(' until ')
    chips = '<nav class="chips" aria-label="ராசிகள்">' + ''.join(f'<a href="#r{i}">{t}</a>' for i, t in enumerate(D.RASI)) + '</nav>'
    arts = ''.join(f'<article id="r{i}"{" class=ash" if 8 in (q["rasis"][i]["moonHouse"], q["rasis"][i].get("moonHouseAfterChange")) else ""}><h2>{D.RASI[i]}</h2>' + ''.join(f'<p>{"<b>" + lab + ":</b> " if lab else ""}{html.escape(y[k])}</p>' for k, lab, _, _ in PART) + '</article>' for i, y in enumerate(x['rasis']))
    old = ''.join(f'<a href="/rasi-palan/{e}/">{dmy(e)}</a>' for e, _ in reversed(days[max(0, n - 6):n]))
    page(f'/rasi-palan/{d}/', f'ராசி பலன் {dmy(d)}, {q["weekday"]}: 12 ராசிகளுக்கும் | அஸ்ட்ரோ தமிழ்', f'{dmy(d)}, {q["weekday"]} ராசி பலன். மேஷம் முதல் மீனம் வரை 12 ராசிகளுக்கும் வேலை, பணம், குடும்பம், சந்திராஷ்டமம்.', f'<section class="wrap first"><h1>ராசி பலன், {dmy(d)}</h1><p class="lead">{q["weekday"]}, {q["tamil"]}. நட்சத்திரம் {star}. {moonline(q)}</p>{chips}<div class="rasis day">{arts}</div>{"<h2>முந்தைய நாட்கள்</h2><div class=links>" + old + "</div>" if old else ""}<h2>இது எப்படி எழுதப்படுகிறது?</h2><p>அன்றைய சந்திரன், சனி, குரு உள்ளிட்ட கிரகங்களின் இடத்தை முதலில் கணக்கிடுகிறோம். அதை வைத்து AI உதவியோடு தினமும் புதிதாக எழுதப்படும் பொதுவான பலன் இது, தனிப்பட்ட ஜாதகம் அல்ல. உங்களுக்கானதைப் பார்க்க <a href="/">பிறந்த விவரம் கொடுங்கள்</a>.</p></section>',
     ld={'@context': 'https://schema.org', '@type': 'Article', 'headline': f'ராசி பலன் {dmy(d)}', 'datePublished': str(d), 'inLanguage': 'ta', 'publisher': {'@type': 'Organization', 'name': 'அஸ்ட்ரோ தமிழ்'}})
    if d > TODAY: pages.pop() # the server shows it when its day begins, the sitemap names it after that
page('/panchangam/', 'இன்றைய பஞ்சாங்கம்: திதி, நட்சத்திரம், ராகு காலம், எமகண்டம் | அஸ்ட்ரோ தமிழ்', 'உங்கள் ஊருக்கான இன்றைய தமிழ்ப் பஞ்சாங்கம்: திதி, நட்சத்திரம், யோகம், கரணம், ராகு காலம், எமகண்டம், குளிகை.', f'<section class="wrap first"><h1>பஞ்சாங்கம்</h1><div class="bar"><label>ஊர்<select id="pcity">{opt([c[0] for c in cities])}</select></label><div class="dn"><button id="pp" type="button">முந்தைய நாள்</button><button id="pn" type="button">அடுத்த நாள்</button></div></div><div id="pc" aria-live="polite"><noscript>இந்தப் பக்கத்துக்கு JavaScript தேவை.</noscript></div><p class="hint">திருக்கணித முறை, லாஹிரி அயனாம்சம். வாக்கியப் பஞ்சாங்கத்தோடு சில மணி நேரம் வித்தியாசம் வரலாம். கோயில் விழாக்களுக்கு உங்கள் கோயில் பஞ்சாங்கத்தைப் பாருங்கள்.</p></section>', js=True)
combo = []
for r in range(12):
    for s in range(27):
        pads = [p + 1 for p in range(4) if (s * 4 + p) // 9 == r]
        if pads: combo.append((r, s, pads))
co = '<option value="">தேர்ந்தெடுங்கள்</option>' + ''.join(f'<optgroup label="{D.RASI[r]}">' + ''.join(f'<option value="{r}-{s}">{D.STAR[s][0]}{"" if len(p) == 4 else " (பாதம் " + ", ".join(map(str, p)) + ")"}, {D.RASI[r]}</option>' for a, s, p in combo if a == r) + '</optgroup>' for r in range(12))
page('/porutham/', 'திருமணப் பொருத்தம்: பத்துப் பொருத்தம் இலவசமாக | அஸ்ட்ரோ தமிழ்', 'ஆண், பெண் நட்சத்திரத்தைக் கொடுத்தால் தினம், கணம், ரஜ்ஜு உட்பட பத்துப் பொருத்தமும் விளக்கத்தோடு.', f'<section class="wrap first"><h1>திருமணப் பொருத்தம்</h1><p class="lead">இருவரின் நட்சத்திரத்தையும் தேர்ந்தெடுங்கள். தெரியாவிட்டால் முதலில் <a href="/">ஜாதகம்</a> பாருங்கள்.</p><form id="pf" class="bar"><label>பெண் நட்சத்திரம்<select id="g">{co}</select></label><label>ஆண் நட்சத்திரம்<select id="b">{co}</select></label><button>பொருத்தம் பார்</button></form><div id="po" aria-live="polite"></div><h2>இதை எப்படி எடுத்துக்கொள்வது?</h2><p>நட்சத்திரப் பொருத்தம் ஒரு மரபு வழிகாட்டி மட்டுமே. ஜோதிடருக்கு ஜோதிடர் சில விதிகள் மாறும். இருவரின் விருப்பம், குணம், பேச்சு, குடும்பம் இவை எந்தப் பொருத்தத்தைவிடவும் முக்கியம்.</p></section>', js=True)
LORD = ['ke', 've', 'su', 'mo', 'ma', 'ra', 'ju', 'sa', 'me']
def star_rasi(s): return ', '.join(dict.fromkeys(D.RASI[(s * 4 + p) // 9] for p in range(4)))
page('/natchathiram/', '27 நட்சத்திரங்களின் குணங்கள், அதிபதி, தெய்வம் | அஸ்ட்ரோ தமிழ்', 'அஸ்வினி முதல் ரேவதி வரை 27 நட்சத்திரங்களின் குணம், ராசி, அதிபதி, தெய்வம் எளிய தமிழில்.', '<section class="wrap first"><h1>27 நட்சத்திரங்கள்</h1><p class="lead">பிறந்தபோது சந்திரன் இருந்த நட்சத்திரமே உங்கள் ஜென்ம நட்சத்திரம். உங்களுடையது தெரியாவிட்டால் <a href="/">இங்கே பாருங்கள்</a>.</p><div class="stars">' + ''.join(f'<article id="s{i}"><h2>{n}</h2><p class="meta">{star_rasi(i)}. அதிபதி {D.PL[LORD[i % 9]]}, தெய்வம் {g}</p><p>{t}</p></article>' for i, (n, g, t) in enumerate(D.STAR)) + '</div></section>')
page('/about/', 'தளம் பற்றி, கணக்கு முறை | அஸ்ட்ரோ தமிழ்', 'அஸ்ட்ரோ தமிழ் ஜாதகத்தை எப்படிக் கணிக்கிறது, எவ்வளவு துல்லியம்.', '<article class="wrap first text"><h1>தளம் பற்றி</h1><p>ஜாதகம் பார்க்கப் பணமோ கணக்கோ தேவையில்லாத தமிழ்த் தளம் இது. பரிகாரம், ரத்தினம், பூஜை எதையும் நாங்கள் விற்பதில்லை.</p><h2>எப்படிக் கணிக்கிறோம்?</h2><p>திருக்கணித முறை, லாஹிரி அயனாம்சம், சராசரி ராகு, விம்சோத்தரி தசை. சூரியன், சந்திரன், கிரகங்களின் இடத்தை வானியல் சூத்திரங்களால் கணக்கிடுகிறோம். சூத்திரத்தின் சந்திரக் கணக்கை வானியல் நூலின் உதாரணத்தோடும், மற்றவற்றை வெளியான பஞ்சாங்கங்களோடும் ஒப்பிட்டுப் பார்த்தோம்.</p><h2>எங்கே வித்தியாசம் வரலாம்?</h2><ul><li>வாக்கியப் பஞ்சாங்கம் பயன்படுத்தும் ஜோதிடரின் ஜாதகத்தில் நட்சத்திர நேரமும் தசை இருப்பும் மாறும்.</li><li>பிறந்த நேரம் நான்கு நிமிடம் மாறினால் லக்னம் சுமார் ஒரு டிகிரி நகரும். எல்லைக்கு அருகில் இருந்தால் நாங்களே சொல்வோம்.</li></ul><h2>பலன் எப்படி எழுதப்படுகிறது?</h2><p>அந்த வீட்டின் அதிபதி எங்கே இருக்கிறார், எவ்வளவு பலமாக இருக்கிறார் என்ற மரபு விதிகளை வைத்து, முன்பே எழுதிய வாக்கியங்களைச் சேர்க்கிறோம். ஆயுள், மரணம், நோய் பற்றி எதுவும் சொல்வதில்லை. மனம் கலங்கும்படி எதையாவது படித்தால் அதை விட்டுவிடுங்கள், நம்பிக்கையானவரிடம் பேசுங்கள்.</p></article>')
page('/privacy/', 'தனியுரிமை | அஸ்ட்ரோ தமிழ்', 'astrotamil.life உங்கள் பிறந்த விவரங்களை என்ன செய்கிறது.', '<article class="wrap first text"><h1>தனியுரிமை</h1><p>கடைசியாக மாற்றியது: 27 டிசம்பர் 2026</p><h2>பிறந்த விவரங்கள்</h2><p>பெயர், பிறந்த தேதி, நேரம், ஊர் எதுவும் எங்களுக்கு வருவதில்லை. ஜாதகக் கணக்கு முழுவதும் உங்கள் போனிலேயே நடக்கிறது. பக்கத்தை மூடினால் விவரங்கள் போய்விடும், நாங்கள் எங்கும் சேமிப்பதில்லை.</p><h2>மற்றவர்கள்</h2><p>தளம் Cloudflare-ல் ஓடுகிறது, எழுத்துரு Google Fonts-லிருந்து வருகிறது. பக்கம் திறக்கும்போது இவர்களுக்கு உங்கள் இணைய முகவரியும் browser வகையும் தெரியும்.</p><h2>பார்வையாளர் எண்ணிக்கை</h2><p>எத்தனை பேர் வருகிறார்கள் என்று அறிய Cloudflare Web Analytics பயன்படுத்துகிறோம். எந்தப் பக்கம், எந்த நாடு என்பது மொத்த எண்ணிக்கையாகத் தெரியும். இதற்காக cookie வைப்பதில்லை.</p><h2>விளம்பரம்</h2><p>இப்போது விளம்பரம் இல்லை. சேர்த்தால் முதலில் இந்தப் பக்கத்தை மாற்றுவோம்.</p></article>')
page('/404.html', 'பக்கம் இல்லை | அஸ்ட்ரோ தமிழ்', 'இந்தப் பக்கம் இல்லை.', '<article class="wrap first text"><h1>இந்தப் பக்கம் இல்லை</h1><p>தளம் புதிதாக மாற்றப்பட்டுள்ளது. <a href="/">முதல் பக்கத்தில் ஜாதகம் பாருங்கள்</a>.</p></article>', index=False)
J = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
(OUT / 'text.js').write_text('const X=' + J({'rasi': D.RASI, 'ra': D.RA, 'pa': D.PA, 'month': D.MONTH, 'week': D.WEEK, 'pl': D.PL, 'ab': D.AB, 'tithi': D.TITHI, 'yoga': D.YOGA, 'karana': D.KARANA, 'year': D.YEAR, 'star': D.STAR, 'rt': D.RT, 'lt': D.LT, 'house': D.HOUSE, 'pq': D.PQ, 'topic': D.TOPIC, 'dasa': D.DASA_T, 'day': D.DAY, 'city': cities}) + ';\n', encoding='utf8')
(OUT / 'icon.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#7d1128"/><path d="M4 4h16v16H4zM4 8h16M4 16h16M8 4v16M16 4v16" fill="none" stroke="#ffc93c" stroke-width="1.200"/><path d="M8.600 8.600h6.800v6.800H8.600z" fill="#7d1128"/><path d="M12 8.800l1 2.100 2.300.3-1.700 1.600.4 2.300-2-1.100-2 1.100.4-2.300-1.700-1.600 2.300-.3z" fill="#ffc93c"/></svg>')
(OUT / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n')
(OUT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join(f'<url><loc>{SITE}{p}</loc></url>' for p in pages) + '</urlset>\n')
