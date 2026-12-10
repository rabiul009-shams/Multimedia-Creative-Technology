from pathlib import Path
from bs4 import BeautifulSoup
import json,re
p=Path(__file__).resolve().parents[1]
html=list(p.glob('*.html'))
assert len(html)==14
for f in html:
 s=BeautifulSoup(f.read_text(encoding='utf-8'),'html.parser')
 assert s.title and s.title.text.strip(),f
 assert s.find('main',id='main') is not None,f
 assert s.find('meta',attrs={'name':'viewport'}) is not None,f
 assert s.body.get('data-page')==f.stem,f
 assert not s.find_all(attrs={'style':True}),f
 for x in s.find_all(['a','link','script','img']):
  value=x.get('href') or x.get('src')
  if value and not value.startswith(('http://','https://','#','mailto:','tel:','data:','//')):
   assert (p/value.split('?')[0]).exists(),(f.name,value)
for f in (p/'assets/data').glob('*.json'):
 assert isinstance(json.loads(f.read_text()),list)
assert len(json.loads((p/'assets/data/courses.json').read_text()))==22
assert len(json.loads((p/'assets/data/faculty.json').read_text()))==11
assert len(json.loads((p/'assets/data/labs.json').read_text()))==7
assert len(json.loads((p/'assets/data/notices.json').read_text()))==7
assert len(json.loads((p/'assets/data/projects.json').read_text()))==6
for f in (p/'assets/images').glob('*.svg'):
 assert '<svg ' in f.read_text() and '</svg>' in f.read_text(),f
s=(p/'assets/js/main.js').read_text();assert 'updateCourses' in s and 'setupSearch' in s and 'setupMobileNav' in s
print(f'PASS: {len(html)} HTML pages, 5 JSON datasets, {len(list((p/"assets/images").glob("*.svg")))} SVGs, local links, no inline styles, dynamic pages')