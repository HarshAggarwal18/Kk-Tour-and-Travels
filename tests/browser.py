"""Run after npm run build. No external communications."""
import threading, shutil, os
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from urllib.parse import urlparse,parse_qs
from playwright.sync_api import sync_playwright
prefix=os.environ.get("BASE_PATH","")
class Quiet(SimpleHTTPRequestHandler):
 def translate_path(self,path):
  if prefix and not path.startswith(prefix+'/'):return '/missing'
  return super().translate_path(path[len(prefix):])
 def copyfile(self,source,outputfile):
  try: super().copyfile(source,outputfile)
  except (BrokenPipeError, ConnectionResetError):pass
 def log_message(self,*args):pass
import json
config=json.loads(Path('data/business.json').read_text())
fleet=config['fleet']
def fee(car,days):
 def rupees(x):
  n=str(x*days)
  rest=n[:-3]; parts=[n[-3:]]
  while rest:parts.insert(0,rest[-2:]);rest=rest[:-2]
  return '₹'+','.join(parts)
 return ' – '.join(rupees(fleet[car][k]) for k in ['low','high']) if config['showPrices'] else ''
small=next(i for i,f in enumerate(fleet) if i>=1 and f['max']>=5)
party=fleet[2]['max']+1
os.chdir('out')
ThreadingHTTPServer.request_queue_size=64
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(server.server_port)+prefix
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'))
 g=b.new_page()
 g.on('dialog',lambda d:d.accept())
 errors=[]
 g.on('pageerror',lambda e:errors.append(str(e)))
 g.on('response',lambda r:errors.append(r.url) if r.status>=400 and r.url.startswith(url) else None)
 g.set_default_timeout(6500)
 g.on('pageerror',lambda e:print(str(e)[:250],flush=True))
 def goto(path):
  g.goto(url+path,wait_until='load')
  g.evaluate('document.fonts.ready')
 def check():
  g.wait_for_selector('main h1:visible')
  assert g.locator('main h1:visible').count()==1,g.url
  if g.evaluate('document.body.scrollWidth>innerWidth+1'):errors.append('Overflow '+g.url+' '+str(w))
  for href in g.locator('a').evaluate_all('(as)=>as.map(a=>a.getAttribute("href"))'):
   if href.startswith('/'):assert Path(urlparse(href).path.removeprefix(prefix).lstrip('/'),'index.html').is_file(),href
 for w in [1440,360,390,768]:
  g.set_viewport_size({'width':w,'height':844 if w<500 else 960})
  goto('/')
  g.wait_for_selector('#cards article',state='attached')
  check()
  if os.getenv('SHOTS'):g.screenshot(path='../../hero'+str(w)+'.jpg')
  g.locator('.hd-tab[data-i="1"]').click()
  assert g.locator('.hd-sl.on').get_attribute('data-k')=='badrinath'
  g.locator('[data-film]').click()
  g.frame_locator('#filmFrame').locator('#play').wait_for()
  g.locator('#filmDlg [data-close]').click()
  g.locator('#begin').click()
  g.locator('[data-pick="do"]').click()
  g.wait_for_function("document.querySelector('#cards .on') && getComputedStyle(document.querySelector('#cards .on')).opacity==='1'")
  if os.getenv('SHOTS'):g.screenshot(path='../../map'+str(w)+'.jpg')
  g.locator('#pPlus').click()
  g.locator('.toggle').click()
  assert '7 days' in g.inner_text('#sheetH')
  assert fee(small,7) in g.inner_text('#sheetTotal')
  assert '5 travellers' in parse_qs(urlparse(g.locator('#quick').get_attribute('href')).query)['text'][0]
  if os.getenv('SHOTS'):g.screenshot(path='../../fare'+str(w)+'.jpg')
  g.locator('#enqBtn').click()
  g.get_by_text('Review WhatsApp enquiry').click()
  assert all(t in g.locator('textarea').input_value() for t in ['7 days','Do Dham','5 including',fleet[small]['name']])
  paths=sorted(Path('.').glob('*/index.html')) if w in [1440,360] else []
  g.evaluate("sessionStorage.clear()")
  if os.getenv('QUICK'):continue
  for f in paths:
   if f.parent.name not in ('404','_not-found'):goto('/'+f.parent.name+'/');check()
  for path in ['/','/kedarnath/','/plan/','/vehicles-fares/','/senior-citizen-char-dham/']:
   goto(path);check()
   if os.environ.get('SHOTS'):
    g.screenshot(path='../../web'+str(w)+path.replace('/','')+'.jpg')
  goto('/plan/')
  g.get_by_role('combobox',name='Travellers',exact=True).select_option(label=str(party))
  g.get_by_label('Special requests').fill('Rest stops & help')
  g.get_by_role('button',name='12 days').click()
  assert fee(3,12) in g.inner_text('main')
  g.get_by_text('Review WhatsApp enquiry').click()
  msg=g.locator('textarea').input_value()
  assert all(t in msg for t in [fee(3,12),fleet[3]['name'],'Rest stops & help','12 days'])
  number=g.locator('header a[href^="tel:"]').get_attribute("href").split("+")[1]
  assert g.locator("main a.wa:visible").get_attribute("href").startswith("https://wa.me/"+os.getenv("NEXT_PUBLIC_WHATSAPP",config["whatsapp"])+"?text=")
  assert parse_qs(urlparse(g.locator('main a.wa:visible').get_attribute('href')).query)['text'][0]==msg
  g.get_by_text('Edit trip details').click()
  assert g.get_by_label('Special requests').input_value()=='Rest stops & help'
  if w==360:
   goto('/')
   g.wait_for_selector('#cards article',state='attached');g.get_by_label('Menu',exact=True).click()
   g.locator('dialog').get_by_text('Compare taxis').click()
   g.wait_for_url('**/vehicles-fares/')
  print('Checked',w,flush=True)
 b.close()
 assert not errors,errors[:12]
