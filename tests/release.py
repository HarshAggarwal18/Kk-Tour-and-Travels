"""Run against the public deployment or the local static server via SITE."""
import os, shutil
from playwright.sync_api import sync_playwright
url=os.getenv('SITE','https://harshaggarwal18.github.io/Kk-Tour-and-Travels/').rstrip('/')+'/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'))
 for w in [390,1440]:
  g=b.new_page(viewport={'width':w,'height':810},is_mobile=w==390,has_touch=w==390)
  g.on('pageerror',lambda e:print('Error',e,flush=True))
  g.set_default_timeout(18000)
  data=g.request.get(url+'business.json').json()
  assert g.goto(url).ok
  g.wait_for_selector('.card.on')
  g.locator('.route-shortcut').click()
  print(w,g.inner_text('#routeSummary'),flush=True)
  g.keyboard.press('Escape')
  g.evaluate("document.querySelector('#fare').scrollIntoView({behavior:'instant'})")
  g.wait_for_timeout(360)
  for k in ['ked','char','do','bad','char']:
   pos=lambda:g.locator('#fare').bounding_box()['y']
   y=pos()
   button=g.locator('[name=fy][value='+k+']+span')
   if w==390:button.tap()
   else:button.click()
   g.wait_for_timeout(850)
   assert abs(pos()-y)<2,(k,y,pos())
  print('Pricing stayed in place',w,flush=True)
  g.locator('#enqBtn').click()
  g.get_by_label('Special requests').fill('Early pickup')
  g.get_by_text('Review WhatsApp enquiry').click()
  assert 'Early pickup' in g.locator('textarea').input_value()
  assert g.locator('main a.wa:visible').get_attribute('href').startswith('https://wa.me/'+data['whatsapp']+'?')
  g.go_back()
  assert g.get_by_label('Special requests').input_value()=='Early pickup'
  if w==390:
   for slug,param in [('do-dham-taxi','trip=1'),('taxi-hotel-packages','hotel=yes'),('char-dham-taxi-delhi','city=Delhi'),('senior-citizen-char-dham','days=11')]:
    g.goto(url+slug+'/')
    if param=='days=11':g.get_by_role('button',name='11 days').click()
    g.wait_for_function("p=>document.querySelector('.dock a.wa').href.includes(p)",arg=param)
   g.goto(url+'pickup/')
   g.locator('main a.wa').first.click()
   assert g.get_by_label('Meeting point').input_value()=='Railway station'
   g.get_by_label('Return drop').fill('Delhi')
   g.get_by_text('Custom quote for',exact=False).wait_for()
   g.goto(url+'before-you-go/')
   g.get_by_label('Register each').check()
   g.get_by_label('Remember my checklist').check()
   g.reload()
   g.get_by_text('Saved on this device').wait_for()
   assert g.get_by_label('Register each').is_checked()
   g.get_by_label('Remember my checklist').uncheck()
   print('Mobile shortcuts and review Back verified',flush=True)
  assert g.goto(url+'admin/').ok
  g.select_option('#field','vehicle2')
  assert g.input_value('#value').endswith(data['fleet'][1]['name'])
  assert 'gh-pages' in g.inner_text('main')
  print('Admin form loaded',w,flush=True)
 b.close()
