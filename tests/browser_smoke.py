from pathlib import Path
from playwright.sync_api import sync_playwright
from threading import Thread
from functools import partial
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
root=Path(__file__).resolve().parents[1]
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{server.server_port}/'
issues=[]
with sync_playwright() as p:
 browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,height in [(390,844),(768,1024),(1280,800),(1600,900)]:
  page=browser.new_page(viewport={'width':width,'height':height})
  page.on('pageerror',lambda exc:issues.append(f'JS: {exc}'))
  page.goto(base+'index.html',wait_until='networkidle');page.screenshot(path=str(root/'tests'/f'homepage_{width}.png'),full_page=True)
  assert page.locator('h1').count()>0
  overflow=page.evaluate('document.documentElement.scrollWidth > innerWidth + 1')
  if overflow:issues.append(f'Overflow at {width}')
  if width==390:
   page.locator('#mobile-toggle').click();assert page.locator('#mobile-nav').is_visible();page.locator('#mobile-toggle').click();assert not page.locator('#mobile-nav').is_visible()
   page.locator('#search-toggle').click();page.locator('#global-search').fill('courses');assert page.locator('#search-results a').count()>0;page.keyboard.press('Escape');assert not page.locator('#search-overlay').is_visible()
  page.close()
 for slug in ['about','academics','courses','faculty','labs','projects','research','news','notices','admissions','resources','contact','sources']:
  page=browser.new_page();page.on('pageerror',lambda exc:issues.append(f'JS: {exc}'))
  page.goto(base+slug+'.html',wait_until='networkidle');assert page.locator('h1').count()>0,(slug,'missing heading')
  assert 'Content could not be loaded' not in page.locator('#page-content').inner_text(),slug
  if slug=='courses':
   assert page.locator('tbody tr').count()==22
   page.locator('#course-search').fill('motion');assert page.locator('tbody tr').count()==1
   assert 'q=motion' in page.url
   page.locator('#course-clear').click();assert page.locator('tbody tr').count()==22
  if slug=='faculty':
   assert page.locator('.faculty-card').count()==11
   page.locator('#faculty-search').fill('Salah');assert page.locator('.faculty-card').count()==1
  if slug=='projects':
   assert page.locator('#project-list article').count()==6
   page.locator('[data-filter="UI/UX"]').click();assert page.locator('#project-list article').count()==1
  if slug=='notices':
   assert page.locator('.notice-row').count()==7
   page.locator('#notice-cat').select_option('Examination');assert page.locator('.notice-row').count()==3
  if slug=='contact':
   page.locator('#contact-name').fill('Test Person');page.locator('#contact-email').fill('test@example.com');page.locator('#contact-subject').fill('Demo question');page.locator('#contact-message').fill('This is a sample test message.');page.locator('#contact-form button[type="submit"]').click();assert 'not sent' in page.locator('#contact-feedback').inner_text().lower()
  page.close()
 browser.close()
server.shutdown()
print('Browser page tests passed; issues:',issues)
if issues:raise SystemExit(1)