const fs=require('node:fs')
const {pathToFileURL}=require('node:url')
const {spawnSync}=require('node:child_process')
function test(){
  function assert(ok){if(!ok)throw Error('lesson '+stage+' step '+step)}
  function answer(i){
    $('quiz').querySelectorAll('button')[i].click()
    assert(!$('forward').disabled)
    $('forward').click()
  }
  answer(0)
  answer(1)
  for(const i of [0,1,3,5,7,9])document.querySelectorAll('.cost')[i].click()
  answer(0)
  answer(1)
  document.querySelector('[aria-pressed]').click()
  const vertex=i=>$('map').querySelectorAll('button:not(.cost)')[i].click()
  vertex(1)
  assert(step===0 && $('note').textContent.includes('cheaper'))
  vertex(2)
  assert(step===1)
  document.querySelector('.back').click()
  assert(step===0 && frames[step].weight===0)
  for(const i of [2,1,3,4,5,6])vertex(i)
  assert(frames[step].weight===24)
  answer(2)
  for(let i=0;i<30 && !document.querySelector('.next').disabled;i++)document.querySelector('.next').click()
  assert(frames[step].weight===24 && frames[step].queue.length===0 && document.querySelector('.hit'))
  answer(0)
  assert(passed.size===6)
  openLesson(4)
  $('editor').querySelector('details').open=true
  $('runGraph').click()
  assert($('warning').textContent.includes('disconnected'))
  $('edgeAB').value='2.5'
  $('runGraph').click()
  assert(document.activeElement===$('edgeAB'))
  $('size').value='5'
  $('size').onchange()
  for(const id of ['AB','AC','AD','AE'])$('edge'+id).value='1'
  $('runGraph').click()
  assert(points.length===5 && frames.length===5)
  document.querySelector('#controls [aria-pressed]').click()
  assert(document.activeElement.textContent.startsWith('B'))
  vertex(4)
  assert(frames[step].u===4)
  assert(document.activeElement.textContent.startsWith('B'))
  vertex(3)
  assert(frames[step].u===3 && frames[step].inside.has(4))
  document.querySelector('.back').click()
  vertex(2)
  assert(frames[step].u===2 && frames[step].inside.has(4))
  $('edgeAB').value='-3'
  $('edgeAC').value='0'
  $('edgeAE').value=''
  $('edgeDE').value='4'
  $('runGraph').click()
  assert(frames.at(-1).weight===2)
  const startSelect=$('controls').querySelector('select')
  startSelect.selectedIndex=4
  startSelect.dispatchEvent(new Event('change'))
  assert(frames[0].u===4 && frames.at(-1).weight===2)
  $('campus').click()
  assert(frames.at(-1).weight===24)
  document.body.textContent='ALL_CHECKS_PASSED'
}
const file='browser-check.tmp.html'
const tmp=fs.mkdtempSync(require('node:path').join(require('node:os').tmpdir(),'campus-'))
fs.writeFileSync(file,fs.readFileSync('index.html','utf8').replace('</html>','<script>('+test.toString()+')()</script></html>'))
try{
  const r=spawnSync(process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless','--disable-gpu','--no-first-run','--user-data-dir='+tmp,'--dump-dom',pathToFileURL(file).href],{encoding:'utf8',timeout:20000})
  if(!r.stdout?.includes('<body>ALL_CHECKS_PASSED'))throw Error(String(r.error||r.stderr).slice(-400)+r.stdout?.slice(0,800))
  console.log('Six lessons passed in Chrome')
}finally{fs.unlinkSync(file)}


