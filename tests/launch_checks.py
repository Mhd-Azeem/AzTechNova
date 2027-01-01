import pathlib, re, xml.etree.ElementTree as ET
root=pathlib.Path('site')
html=(root/'index.html').read_text()
# Text assets kept in this snapshot. Binary assets (favicon.svg,
# social-preview.jpg) live in the repo and are preserved across snapshot
# pushes, which are UTF-8 only; their references are checked below.
pages=['index.html','work/index.html','work/portfolio/index.html','work/campaign/index.html',
 'work/business-website/index.html','work/website-redesign/index.html','work/online-store/index.html',
 'systems/index.html','systems/crm/index.html','systems/lms/index.html',
 'systems/whatsapp-orders/index.html','systems/tuition/index.html','systems/recruitment/index.html',
 'systems/custom/index.html','team/index.html','careers/index.html','contact/index.html',
 'examples/index.html','examples/portfolio/index.html','examples/campaign/index.html','examples/crm/index.html','examples/lms/index.html','examples/whatsapp-orders/index.html','examples/tuition/index.html','examples/recruitment/index.html','examples/restaurant/index.html','examples/shop/index.html','examples/custom/index.html','privacy/index.html','terms/index.html','cookies/index.html']
for name in pages+['404.html','az-analytics.js','az-analytics-config.js','robots.txt','_redirects','sitemap.xml','assets/site.css','assets/site.js']:
    assert (root/name).stat().st_size, name
assert 'application/ld+json' in html
assert 'name="google-site-verification"' in html
assert 'rel="canonical" href="https://aztechnova.pages.dev/"' in html
assert 'favicon.svg' in html and 'social-preview.jpg' in html
assert 'noindex' in (root/'404.html').read_text()
assert 'https://aztechnova.pages.dev/sitemap.xml' in (root/'robots.txt').read_text()
assert '/privacy-policy/ /privacy/ 301' in (root/'_redirects').read_text()
assert '/work/landing/ /work/campaign/ 301' in (root/'_redirects').read_text()
ET.parse(root/'sitemap.xml')
# No prices anywhere, no merged-away service names, no owner name/automation/revisions wording.
forbidden=re.compile(r'azeem|automation|five revisions|5 revisions|LKR\s*[0-9]|Rs\.?\s*[0-9]|landing page|advertising|pricing|77 123 4567|ourWhatsApp',re.I)
for page in list(root.rglob('*.html'))+[root/'assets/site.js',root/'assets/site.css',root/'sitemap.xml']:
    if page.name.startswith('google') and page.parent==root:
        continue
    text=re.sub(r'data:image/[^"\']+','',page.read_text())
    assert not forbidden.search(text), (page, forbidden.search(text).group(0))
    assert '#/' not in text, page
css=(root/'assets/site.css').read_text()
# Header plain white, no gradient/shadow; slight green corner gradient on page only.
assert 'color-scheme:light only' in css
assert 'radial-gradient(70vw 420px at 100% 0%' in html
js=(root/'assets/site.js').read_text()
assert "94718978193" in js and 'Campaign Page' in js
assert 'Email: aztechnovacom@gmail.com' in html and 'Phone: +94 71 897 8193' in html
assert 'Copy email' not in html and 'Copy phone' not in html
for label in ['Portfolio','Campaign Page','Business Website','Website Redesign','Online Store','All work']:
    assert label in html, label
print('Static launch checks passed')

assert 'See example previews' in (root/'assets/site.js').read_text()
assert 'Example preview' in (root/'assets/site.js').read_text()
assert 'countdown' not in (root/'assets/site.js').read_text().lower()
assert '/examples/' in (root/'sitemap.xml').read_text()

assert 'booking' not in (root/'assets/site.js').read_text().lower()
assert 'mx-dash' in (root/'assets/site.js').read_text()

assert 'Preview prototype' in (root/'assets/site.js').read_text()
for slug in ['portfolio','campaign','crm','lms','whatsapp-orders','tuition','recruitment','restaurant','shop','custom']:
    txt=(root/'examples'/slug/'index.html').read_text()
    assert 'example preview' in txt.lower() and 'Back to examples' in txt and ('dark' in txt.lower() and 'light' in txt.lower()), slug
    assert 'booking' not in txt.lower(), slug
    assert 'az-view-tabs-v1' in txt and 'data-az-view="desktop"' in txt and 'data-az-view="mobile"' in txt and 'width=1280' in txt, slug
assert 'az-view-tabs' not in (root/'examples/index.html').read_text()
