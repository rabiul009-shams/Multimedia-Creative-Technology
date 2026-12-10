from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
errors=[]
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':844});page.route('**/*',lambda route:(route.fulfill(status=200,body=(root/route.request.url.split('mct-preview.invalid/')[-1].split('?')[0]).read_bytes(),content_type='application/javascript' if route.request.url.endswith('.js') else 'text/css' if route.request.url.endswith('.css') else 'application/json' if route.request.url.endswith('.json') else 'image/svg+xml' if route.request.url.endswith('.svg') else 'text/html') if route.request.url.startswith('https://mct-preview.invalid/') and (root/route.request.url.split('mct-preview.invalid/')[-1].split('?')[0]).is_file() else route.abort()))
 try:
  page.goto('https://mct-preview.invalid/index.html',wait_until='domcontentloaded',timeout=10000)
  page.wait_for_timeout(1000)
  print('TITLE',page.title(),'h1:',page.locator('h1').count(),'error',page.locator('#page-content').inner_text()[:120]);page.screenshot(path=str(root/'tests/preview-mobile.png'),full_page=True)
 except Exception as e:print('BROWSER BLOCKED',str(e)[:400])
 b.close()