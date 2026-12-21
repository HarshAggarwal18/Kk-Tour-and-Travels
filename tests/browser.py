"""Run after npm run build. No external communications."""
import threading, shutil, os
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from urllib.parse import urlparse,parse_qs
from playwright.sync_api import sync_playwright
class Quiet(SimpleHTTPRequestHandler):
 def copyfile(self,source,outputfile):
  try: super().copyfile(source,outputfile)
  except (BrokenPipeError, ConnectionResetError):pass
 def log_message(self,*args):pass
os.chdir('out')
ThreadingHTTPServer.request_queue_size=64
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(server.server_port)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'))
 g=b.new_page()
 errors=[]
 g.on('pageerror',lambda e:errors.append(str(e)))
 g.on('response',lambda r:errors.append(r.url) if r.status>=400 and r.url.startswith(url) else None)
 g.set_default_timeout(4500)
 def goto(path):
  g.goto(url+path,wait_until='load')
  g.evaluate('document.fonts.ready')
 def check():
  g.wait_for_selector('main h1:visible')
  assert g.locator('main h1:visible').count()==1,g.url
  if g.evaluate('document.body.scrollWidth>innerWidth+1'):errors.append('Overflow '+g.url+' '+str(w))
  for href in g.locator('a').evaluate_all('(as)=>as.map(a=>a.getAttribute("href"))'):
   if href.startswith('/'):assert Path(urlparse(href).path.lstrip('/'),'index.html').is_file(),href
 for w in [1440,360,390,768]:
  g.set_viewport_size({'width':w,'height':844 if w<500 else 960})
  paths=sorted(Path('.').glob('*/index.html')) if w in [1440,360] else []
  for f in paths:
   if f.parent.name not in ('404','_not-found'):goto('/'+f.parent.name+'/');check()
  for path in ['/','/kedarnath/','/plan/','/vehicles-fares/','/senior-citizen-char-dham/']:
   goto(path);check()
   if os.environ.get('SHOTS'):
    g.screenshot(path='/tmp/web'+str(w)+path.replace('/','')+'.jpg')
  goto('/plan/')
  g.get_by_role('combobox',name='Travellers',exact=True).select_option(label='8')
  g.get_by_label('Special requests').fill('Rest stops & help')
  g.get_by_role('button',name='12 days').click()
  assert 'Custom quote' in g.inner_text('main')
  g.get_by_text('Review WhatsApp enquiry').click()
  msg=g.locator('textarea').input_value()
  assert all(t in msg for t in ['Tempo Traveller 12','Rest stops & help','12 days'])
  number=g.locator('header a[href^="tel:"]').get_attribute("href").split("+")[1]
  assert g.locator("main a.wa:visible").get_attribute("href").startswith("https://wa.me/"+os.getenv("NEXT_PUBLIC_WHATSAPP",number)+"?text=")
  assert parse_qs(urlparse(g.locator('main a.wa:visible').get_attribute('href')).query)['text'][0]==msg
  g.get_by_text('Edit trip details').click()
  assert g.get_by_label('Special requests').input_value()=='Rest stops & help'
  if w==360:
   goto('/')
   g.get_by_label('Menu',exact=True).click()
   g.locator('dialog').get_by_text('Taxi fares').click()
   g.wait_for_url('**/vehicles-fares/')
  print('Checked',w,flush=True)
 b.close()
 assert not errors,errors[:12]
