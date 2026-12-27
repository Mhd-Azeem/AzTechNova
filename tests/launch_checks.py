import pathlib, re, xml.etree.ElementTree as ET
root=pathlib.Path('site')
html=(root/'index.html').read_text()
for name in ['404.html','az-analytics.js','az-analytics-config.js','privacy/index.html','work/index.html','team/index.html','contact/index.html','pricing/index.html','robots.txt','sitemap.xml','social-preview.jpg','az-favicon-2026.png','assets/site.css','assets/site.js']:
    assert (root/name).stat().st_size, name
assert 'application/ld+json' in html
assert 'name="google-site-verification"' in html
assert 'rel="canonical" href="https://aztechnova.pages.dev/"' in html
assert 'noindex' in (root/'404.html').read_text()
assert 'https://aztechnova.pages.dev/sitemap.xml' in (root/'robots.txt').read_text()
ET.parse(root/'sitemap.xml')
forbidden=re.compile(r'azeem|automation|five revisions|5 revisions|LKR\s*[0-9]|Rs\.?\s*[0-9]',re.I)
for page in root.rglob('*.html'):
    text=page.read_text()
    assert not forbidden.search(text), page
    assert '#/' not in text, page
print('Static launch checks passed')
