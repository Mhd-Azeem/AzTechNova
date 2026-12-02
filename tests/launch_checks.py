import pathlib, re, xml.etree.ElementTree as ET
root=pathlib.Path('site')
html=(root/'index.html').read_text()
for name in ['404.html','az-analytics.js','az-analytics-config.js','privacy-policy/index.html','robots.txt','sitemap.xml','social-preview.jpg','az-favicon-2026.png']:
    assert (root/name).stat().st_size, name
assert 'application/ld+json' in html
assert 'azPrivacySettings' in html
assert 'contactForm' in html and 'az-pricing.js' in html
assert 'noindex' in (root/'404.html').read_text()
assert 'https://aztechnova.pages.dev/sitemap.xml' in (root/'robots.txt').read_text()
ET.parse(root/'sitemap.xml')
print('Static launch checks passed')
