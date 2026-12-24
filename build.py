#!/usr/bin/env python3
"""Builds every page except index.html. Run: python3 build.py  (needs beautifulsoup4 only for the privacy page)."""
import os, re, datetime
R = os.path.dirname(os.path.abspath(__file__))
idx = open(f'{R}/index.html', encoding='utf8').read()
HEAD_NAV = idx[idx.index('<header>'):idx.index('<main>')]
FOOT = idx[idx.index('</main>'):]
def fix(h): return re.sub(r'(src|href)="(images|css|js|fonts|favicon)', r'\1="/\2', h)
HEAD_NAV, FOOT = fix(HEAD_NAV), fix(FOOT)
NAV = {'about':'About','products':'Products','capabilities':'Capabilities','quality':'Quality','industries':'Industries','gallery':'Gallery','careers':'Careers'}
def nav(cur):
    h = HEAD_NAV.replace(' aria-current="page"', '')
    return h.replace(f'<a href="/{cur}/">', f'<a href="/{cur}/" aria-current="page">') if cur in NAV else h
def img(n, alt, cls=''): return f'<img src="/images/{n}" alt="{alt}" loading="lazy" {cls}>'
def sec(inner, cls=''): return f'<section class="{cls}"><div class="wrap">{inner}</div></section>'
def card(t, p, href=None, im=None):
    a = 'a' if href else 'div'
    return f'<{a} class="card"' + (f' href="{href}"' if href else '') + f'>{im or ""}<div><h3>{t}</h3><p>{p}</p></div></{a}>'
def row(i, alt, t, p, flip=False):
    return f'<div class="split{" flip" if flip else ""}"><div>{img(i, alt, "class=rimg")}</div><div><h2>{t}</h2><p>{p}</p></div></div>'
CTA = sec('<h2>Looking for the right paper or carton?</h2><p>Share your application, size and quantity. Our team will reply with the next step.</p><a class="btn" href="/contact/">Request a quote</a>', 'cta')
SEND = '<ul class="tick"><li>Grade or carton type</li><li>Dimensions, reel width or sheet size</li><li>Quantity and delivery destination</li><li>Print or other special requirements</li></ul>'

pages = {}
def page(slug, title, desc, lead, body, cur=None):
    pages[slug] = (title, desc, lead, body, cur or slug.split('/')[0])

page('about', 'About', 'About Ideal Fluting & Craft Paper (Pvt) Ltd, a paper and corrugated packaging company in Sheikhupura, Pakistan.', 'Built for the work behind every package.',
     sec(row('plant-1.jpg', 'Corrugator line at the Ideal plant', 'Rooted in Sheikhupura',
             'Ideal Fluting &amp; Craft Paper (Private) Limited is based at 31 KM Lahore Rd, Sheikhupura. We supply paper and make corrugated packaging at our own plant, and we welcome enquiries from businesses across Pakistan and from buyers exploring export supply.')) +
     sec('<div class="cards c3">' + card('What we make', 'Kraft and craft paper, test liner, paper reels and printed corrugated cartons.') + card('How we work', 'We start with your application, grade, dimensions, quantity and delivery needs. Details are confirmed directly with you.') + card('Who we serve', 'Box makers, converters, fresh produce packers, distributors and export buyers.') + '</div>', 'alt') + CTA)

PRODUCTS = [('kraft-paper', 'Kraft / Craft Paper', 'Versatile paper for converting and everyday packaging.', 'plant-2.jpg'),
            ('test-liner', 'Test Liner', 'Liner paper for corrugated board and box manufacturing.', 'plant-5.jpg'),
            ('paper-reels', 'Paper Reels / Jumbo Rolls', 'Roll formats for efficient handling and downstream conversion.', 'plant-2.jpg'),
            ('corrugated-packaging', 'Corrugated Packaging', 'Corrugated board and printed cartons for protection in transit.', 'plant-4.jpg'),
            ('other-paper-products', 'Other Paper Products', 'Tell us what you need and we will help identify a suitable route.', 'plant-6.jpg')]
ex = [('carton-apple.jpg', 'Printed white cartons for fresh apples'), ('carton-guava.jpg', 'Printed kraft cartons for fresh guava'), ('carton-apple2.jpg', 'Printed brown cartons for fresh apples'), ('carton-apricot.jpg', 'Printed export cartons for fresh apricots'), ('carton-persimmon.jpg', 'Printed cartons for fresh persimmons')]
page('products', 'Products', 'Kraft paper, test liner, paper reels and printed corrugated packaging from Ideal Paper Packaging, Sheikhupura.', 'Paper products for practical work.',
     sec('<div class="cards">' + ''.join(card(t, d, f'/products/{s}/', img(i, t)) for s, t, d, i in PRODUCTS[:4]) + '</div><p class="note">Grades, sizes and availability are confirmed with you for each enquiry.</p>') +
     sec('<div class="head"><div class="label">Packaging examples</div><h2>Printed corrugated cartons in use.</h2></div><div class="gal">' + ''.join(f'<figure>{img(i, a)}<figcaption>{a}</figcaption></figure>' for i, a in ex) + '</div>', 'alt') + CTA)
for s, t, d, i in PRODUCTS:
    page(f'products/{s}', t, f'{t} from Ideal Paper Packaging, Sheikhupura. {d}', d,
         sec(f'<div class="split">{img(i, t, "class=rimg")}<div><h2>About {t.lower()}</h2><p>{d} Tell us your application and we will confirm the suitable grade, size and availability before supply.</p><h3 style="margin:22px 0 8px">Send us</h3>{SEND}<a class="btn" href="/contact/">Request a quote</a></div></div>') + CTA, 'products')

steps = [('plant-2.jpg', 'Paper reels', 'Kraft and liner reels are held in stock, ready to feed the line.'), ('plant-3.jpg', 'Corrugating', 'Paper runs into the corrugator, where the board is formed.'),
         ('plant-9.jpg', 'Printing and slotting', 'Printing and slotting on the machine line, with production counted on the line.'), ('plant-6.jpg', 'Folding and gluing', 'Printed cartons are folded and glued on the automatic folder gluer.'),
         ('plant-4.jpg', 'Storage and dispatch', 'Finished sheets and cartons are stacked and prepared for delivery.')]
page('capabilities', 'Capabilities', 'Corrugating, printing, folding and gluing at the Ideal plant in Sheikhupura.', 'From reel to dispatch, on our own production line.',
     sec(''.join(row(i, t, f'{n+1}. {t}', d, n % 2) for n, (i, t, d) in enumerate(steps))) +
     sec('<h2>Local and export enquiries</h2><p>We welcome conversations with customers across Pakistan and export markets. Delivery arrangements are agreed for each requirement.</p>', 'alt') + CTA)

page('quality', 'Quality & sustainability', 'Quality checks and responsible material use at Ideal Paper Packaging.', 'Clear specifications. Responsible progress.',
     sec('<div class="cards c3">' + card('Confirmed for every order', 'Final grades, dimensions, specifications and availability are confirmed directly for each order. Share technical requirements at the enquiry stage.') + card('Checked on instruments', 'Paper samples are checked on testing instruments in our quality lab.') + card('Materials with purpose', 'We focus on useful paper and packaging materials with a practical approach to responsible resource use.') + '</div>') + CTA)

page('industries', 'Industries', 'Paper and corrugated packaging for box makers, converters, fresh produce and export buyers.', 'Paper for practical work.',
     sec('<div class="cards c3">' + card('Corrugated board and boxes', 'Liner and paper for corrugated packaging production.') + card('Converting and packaging', 'Paper reels and sheets for downstream converting and everyday packaging.') + card('Distribution and export', 'Packaging that protects goods during handling and transit.') +
         card('Fresh produce', 'Printed corrugated cartons for fruit such as apples, guavas, apricots and persimmons.', None, img('carton-apple.jpg', 'Printed apple cartons')) + '</div>') + CTA)

page('gallery', 'Gallery', 'Photos of the Ideal Paper Packaging plant, paper reels and printed cartons.', 'A closer look at our plant and products.',
     sec('<div class="gal">' + ''.join(f'<figure>{img(i, a)}<figcaption>{a}</figcaption></figure>' for i, a in
        [('plant-1.jpg', 'Corrugator line'), ('plant-2.jpg', 'Paper reels in stock'), ('plant-3.jpg', 'Corrugator controls'), ('plant-5.jpg', 'Reel stands at the corrugator'), ('plant-9.jpg', 'Printing and slotting line'),
         ('plant-6.jpg', 'Folder gluer with printed cartons'), ('plant-4.jpg', 'Finished sheet stock'), ('carton-apple.jpg', 'Printed apple cartons'), ('carton-guava.jpg', 'Printed guava cartons')]) + '</div>') + CTA)

roles = [('Production &amp; quality control', ['Incharge Corrugator', 'Incharge Printing &amp; Folder Gluer', 'Incharge Quality Control', 'Production Planner', 'Printing Operator', 'Folder Gluer Operator']), ('Sales &amp; marketing', ['Sales &amp; Marketing Head', 'Sales Officers'])]
WA = 'https://wa.me/923294095098?text=Hello%2C%20I%27m%20interested%20in%20a%20career%20opportunity%20at%20Ideal%20Packages.'
page('careers', 'Careers', 'Jobs at the Ideal Packages corrugated plant in Sheikhupura. Apply by WhatsApp.', 'Build your career. Shape our future.',
     sec('<div class="split"><div><h2>We are hiring</h2><p>Join the team behind our corrugated packaging plant in Sheikhupura. Send your CV on WhatsApp: 0329 4095098.</p>' + ''.join(f'<h3 style="margin:20px 0 6px">{g}</h3><ul class="tick">' + ''.join(f'<li>{r}</li>' for r in rs) + '</ul>' for g, rs in roles) + f'<a class="btn" href="{WA}">Apply on WhatsApp</a></div>' + img('hiring.jpg', 'Ideal Packages hiring poster', 'class=rimg') + '</div>'))

form = '''<form id="f" class="form"><label>Name *<input name="n" required></label><label>Company<input name="c"></label><label>Phone<input name="p" type="tel"></label><label>Business email *<input name="e" type="email" required></label>
<label>Product interest<select name="i"><option>Kraft / Craft Paper</option><option>Test Liner</option><option>Paper Reels / Jumbo Rolls</option><option>Corrugated Packaging</option><option>Other Paper Products</option></select></label>
<label>How can we help? *<textarea name="m" rows="5" required></textarea></label><button class="btn" type="submit">Continue to WhatsApp</button>
<small>WhatsApp opens with your message for you to review and send. Your details are not submitted to this website. Please do not include confidential information.</small></form>
<script>f.onsubmit=e=>{e.preventDefault();const d=new FormData(f),g=k=>d.get(k)||'-';open('https://wa.me/923294095098?text='+encodeURIComponent(`Hello, I am ${g('n')} (${g('c')}).\\nInterest: ${g('i')}\\nEmail: ${g('e')} | Phone: ${g('p')}\\n${g('m')}`),'_blank')}</script>'''
page('contact', 'Contact', 'Contact Ideal Paper Packaging in Sheikhupura for paper, corrugated board and carton enquiries.', 'Let us talk about your requirement.',
     sec('<div class="split top"><div><h2>Visit or write to us</h2><p><b>Address</b><br>31 KM Lahore Rd, Sheikhupura, Pakistan</p><p><b>Phone and WhatsApp</b><br><a href="tel:+923294095098">+92 329 4095098</a></p><p><b>Email</b><br><a href="mailto:info@idealpaperpackaging.com">info@idealpaperpackaging.com</a></p><p><b>Hours</b><br>Call or message us on WhatsApp and we will confirm office and response hours.</p></div><div><h2>Send an enquiry</h2>' + form + '</div></div>'))

priv = ''
try:
    from bs4 import BeautifulSoup
    s = BeautifulSoup(open('/home/claude/static/privacy-policy/index.html', encoding='utf8').read(), 'html.parser').find('main')
    priv = ''.join(str(e) for e in s.find_all(['h2', 'h3', 'p', 'ul']) if not e.find_parent('footer'))
    for t in re.findall(r'<(?:h2|h3|p|ul)[^>]*>', priv): pass
    priv = re.sub(r'\s(class|style|id)="[^"]*"', '', priv)
except Exception: priv = '<p>Please contact us at info@idealpaperpackaging.com for our privacy information.</p>'
page('privacy-policy', 'Privacy policy', 'Privacy policy of Ideal Fluting & Craft Paper (Pvt) Ltd.', 'How we handle your information.', sec(f'<div class="prose">{priv}</div>'), 'x')

DOM = 'https://idealpaperpackaging.com'
for slug, (title, desc, lead, body, cur) in pages.items():
    html = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title} | Ideal Paper Packaging</title><meta name="description" content="{desc.replace('&','&amp;')}"><link rel="canonical" href="{DOM}/{slug}/"><link rel="icon" href="/favicon.png"><link rel="stylesheet" href="/css/style.css"></head><body>{nav(cur)}<main><div class="phero"><div class="wrap"><div class="eyebrow">{title}</div><h1>{lead}</h1></div></div>{body}'''
    os.makedirs(f'{R}/{slug}', exist_ok=True)
    open(f'{R}/{slug}/index.html', 'w', encoding='utf8').write(html + (FOOT.replace('<a class="btn fab" href="/contact/">Request a quote</a>', '') if slug == 'contact' else FOOT))
open(f'{R}/404.html', 'w', encoding='utf8').write(f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Ideal Paper Packaging</title><link rel="stylesheet" href="/css/style.css"></head><body>{nav("x")}<main><div class="phero"><div class="wrap"><h1>Page not found</h1></div></div>' + sec('<p>The page you are looking for has moved. <a href="/">Go to the homepage</a> or <a href="/contact/">contact us</a>.</p>') + FOOT)
today = datetime.date.today().isoformat()
urls = [''] + [f'{s}/' for s in pages]
open(f'{R}/sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join(f'<url><loc>{DOM}/{u}</loc><lastmod>{today}</lastmod></url>' for u in urls) + '</urlset>')
open(f'{R}/robots.txt', 'w').write(f'User-agent: *\nAllow: /\nSitemap: {DOM}/sitemap.xml\n')
print(len(pages), 'pages built')
