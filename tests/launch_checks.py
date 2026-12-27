import pathlib, re, xml.etree.ElementTree as ET
root=pathlib.Path('site')
html=(root/'index.html').read_text()
# Text assets kept in this snapshot. Binary assets (az-favicon-2026.png,
# social-preview.jpg) live in the repo and are preserved across snapshot
# pushes, which are UTF-8 only; their references are checked below.
for name in ['404.html','az-analytics.js','az-analytics-config.js','privacy/index.html','work/index.html','team/index.html','contact/index.html','pricing/index.html','robots.txt','_redirects','sitemap.xml','assets/site.css','assets/site.js']:
    assert (root/name).stat().st_size, name
assert 'application/ld+json' in html
assert 'name="google-site-verification"' in html
assert 'rel="canonical" href="https://aztechnova.pages.dev/"' in html
assert 'az-favicon-2026.png' in html and 'social-preview.jpg' in html
assert 'noindex' in (root/'404.html').read_text()
assert 'https://aztechnova.pages.dev/sitemap.xml' in (root/'robots.txt').read_text()
assert '/privacy-policy/ /privacy/ 301' in (root/'_redirects').read_text()
ET.parse(root/'sitemap.xml')
forbidden=re.compile(r'azeem|automation|five revisions|5 revisions|LKR\s*[0-9]|Rs\.?\s*[0-9]|77 123 4567|ourWhatsApp',re.I)
for page in root.rglob('*.html'):
    if page.name.startswith('google') and page.parent==root:
        continue  # Google verification file: no headings by design, preserved in repo only
    text=page.read_text()
    assert not forbidden.search(text), page
    assert '#/' not in text, page
    if 'http-equiv="refresh"' not in text:
        levels=[int(x) for x in re.findall(r'<h([1-6])[\s>]',text)]
        assert levels and levels[0]==1, (page,levels)
        for a,b in zip(levels,levels[1:]):
            assert b<=a+1, (page,levels)
css=(root/'assets/site.css').read_text()
assert '--header:#E9E9E9' in css and '#25D366' not in css
# Text-bearing panel mocks and rotator must never fade (desktop a11y contrast)
assert '.mock-growth,.mock-chat{opacity:1}' in css
assert '.rotator.swap{opacity:1' in css and '--lime-deep:#365314' in css
assert 'opacity:0;transform:translateY(28px)' not in css
js=(root/'assets/site.js').read_text()
assert "94718978193" in js and "'noopener'" in js
assert '20</span>' in html and 'Projects worked on' in html and 'Finished &amp; working' in html and 'PageSpeed score' in html
assert 'surprises</span>' not in html and 'clear quote' not in html
print('Static launch checks passed')
