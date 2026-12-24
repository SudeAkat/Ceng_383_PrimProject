function test(){
  function assert(ok){if(!ok)throw Error('lesson '+stage+' step '+step)}
  function answer(i){
    const items=$('quiz').querySelectorAll('fieldset')
    if(stage===2)$('quiz').querySelector('button').click()
    else{
      assert(items.length===2)
      const choices=items[0].querySelectorAll('button')
      choices[(i+1)%3].click()
      assert(items[0].querySelector('.answer.retry') && !passed.has(stage))
      choices[i].click()
      assert(!passed.has(stage))
      const tf=items[1].querySelectorAll('button')
      const [left,right]=Array.from(tf,b=>b.getBoundingClientRect())
      assert(left.top===right.top && left.height===right.height && Math.abs(left.width-right.width)<1 && left.right<right.left)
      const key=[1,1,null,0,1,0][stage]
      tf[1-key].click()
      assert(items[1].querySelector('.answer.retry'))
      assert(passed.has(stage))
      tf[key].click()
      assert(items[1].querySelector('.answer.success'))
    }
    assert(!$('forward').disabled)
    if(stage!==5)$('forward').click()
    else assert(!$('results').hidden)
  }
  const go=i=>document.querySelectorAll('nav button')[i].click()
  go(4)
  assert(stage===4 && step===0 && !document.querySelector('.next').disabled)
  $('forward').click()
  assert(stage===5 && $('forward').disabled && $('results').hidden)
  go(0)
  for(let i=1;i<=4;i++){
    $('forward').click()
    assert(stage===i)
  }
  assert(!passed.size && attempts.every(row=>row.size===0) && $('completion').value===0)
  go(0)
  const nodes=()=>$('map').querySelectorAll('button:not(.cost)')
  if(stage===0){
    assert(document.querySelectorAll('.campus .building svg').length===7)
    nodes()[0].click()
    const before=nodes()[0].getBoundingClientRect()
    $('viewSwitch').click()
    assert(!$('map').classList.contains('campus') && nodes()[0].classList.contains('selected'))
    const after=nodes()[0].getBoundingClientRect()
    assert(before.x===after.x && before.y===after.y)
    $('viewSwitch').click()
    assert($('map').classList.contains('campus'))
    $('viewSwitch').click()
  }else nodes()[0].click()
  assert(nodes()[1].classList.contains('neighbour') && nodes()[2].classList.contains('neighbour'))
  assert(document.querySelectorAll('line.linked').length===2 && !$('map').querySelectorAll('line')[2].classList.contains('linked'))
  nodes()[4].click()
  assert(document.querySelectorAll('line.linked').length===5 && !nodes()[0].classList.contains('neighbour'))
  nodes()[4].click()
  assert(!document.querySelector('.linked,.selected,.neighbour'))
  answer(0)
 nodes()[0].click()
  assert(document.querySelectorAll('.cost.linked').length===2)
  answer(1)
  const toggleEdge=i=>document.querySelectorAll('.cost')[i].click()
  for(const i of [0,1,3])toggleEdge(i)
  assert(!$('cycleWarning').textContent)
  toggleEdge(2)
  nodes()[1].click()
  assert($('cycleWarning').textContent.includes('one path'))
  assert(document.querySelectorAll('line.cycle').length===3 && !document.querySelectorAll('line')[3].classList.contains('cycle'))
  assert(getComputedStyle(document.querySelector('line.cycle.linked')).stroke==='rgb(197, 22, 53)')
  for(const i of [7,8,9])toggleEdge(i)
  assert(document.querySelectorAll('.cost.cycle').length===6)
  toggleEdge(2)
  assert(document.querySelectorAll('line.cycle').length===3 && $('cycleWarning').textContent)
  toggleEdge(8)
  assert(!document.querySelector('.cycle') && !$('cycleWarning').textContent)
  toggleEdge(5)
  answer(0)
  answer(1)
  document.querySelector('#controls [aria-pressed]').click()
  const vertex=i=>$('map').querySelectorAll('button:not(.cost)')[i].click()
  assert(document.querySelector(".next").disabled)
  vertex(1)
  assert(step===0 && $('note').textContent.includes('cheaper'))
  vertex(2)
  assert(step===1)
  document.querySelector('.back').click()
  assert(step===0 && frames[step].weight===0)
  for(const i of [2,1,3,4,5,6])vertex(i)
  assert(frames[step].weight===24)
  const practice=$('quiz').querySelectorAll('fieldset')
  practice[0].querySelector('button').click()
  assert(!passed.has(4))
  practice[1].querySelector('button').click()
  assert(passed.has(4) && score(4)===0 && $('completion').value===5)
  assert(document.querySelectorAll('nav button')[4].classList.contains('done'))
  practice[0].querySelectorAll('button')[2].click()
  assert(practice[0].querySelector('.answer.success') && score(4)===0)
  $('forward').click()
  const extra=$('lesson').querySelectorAll('fieldset')
  assert(extra.length===4)
  extra[0].querySelectorAll('button')[1].click()
  assert(extra[0].textContent.includes('Correct.'))
  assert(frames.filter(f=>f.stale).length===3)
  assert(frames.length===10)
  for(let i=0;i<30 && !document.querySelector('.next').disabled;i++)document.querySelector('.next').click()
  assert(frames[step].weight===24 && frames[step].queue.length===0 && document.querySelector('.hit'))
  assert($('details').querySelector('pre').textContent===source.join(''))
  assert([...document.querySelectorAll('.hit')].some(el=>el.textContent.includes('continue')))
  answer(0)
  assert(passed.size===6 && document.querySelector('progress').value===6 && document.querySelectorAll('nav .done').length===6)
  assert($('percent').textContent==='9/100' && $('breakdown').children.length===6)
  $('breakdown').querySelector('button').click()
  $('quiz').querySelector('button').click()
  assert(score(0)===0 && score(2)===1)
  $('resultsLink').click()
  assert($('percent').textContent==='9/100')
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
  $('resultsLink').click()
  window.confirm=()=>true
  $('restart').click()
  assert(stage===0 && !passed.size && !chosen.size && attempts.every(a=>!a.size))
  for(let i=0;i<6;i++){
    openLesson(i)
    if(i===2){
      for(const id of [0,1,3,5,7,9])toggleEdge(id)
      $('quiz').querySelector('button').click()
    }else{
      if(i>=4)while(!document.querySelector('.next').disabled)document.querySelector('.next').click()
      const boxes=$('quiz').querySelectorAll('fieldset')
      boxes[1].querySelectorAll('button')[[1,1,null,0,1,0][i]].click()
      boxes[0].querySelectorAll('button')[[0,1,null,1,2,0][i]].click()
    }
  }
  assert(!$('results').hidden && $('percent').textContent==='100/100' && $('summaryText').textContent.startsWith('11 of 11'))
  assert($('skippedChecks').hidden && !$('skippedList').children.length)
  $('restart').click()
  $('quiz').querySelector('.skip').click()
  assert(!$('forward').disabled && !passed.has(0) && attempts[0].get(0)===null)
  go(1)
  go(0)
  assert($('quiz').querySelector('legend').textContent.includes('Skipped'))
  $('quiz').querySelector('.binary button:last-child').click()
  assert(!$('forward').disabled && score(0)===1 && passed.has(0))
  for(let i=1;i<6;i++){
    $('forward').click()
    if(i>=4)while(!document.querySelector('.next').disabled)document.querySelector('.next').click()
    for(const skip of $('quiz').querySelectorAll('.skip'))skip.click()
    assert(!$('forward').disabled && score(i)===0)
  }
  assert(!$('results').hidden && $('summaryText').textContent.includes('10 skipped') && $('percent').textContent==='9/100')
  assert(!$('skippedChecks').hidden && $('skippedList').children.length===10)
  assert($('skippedList').textContent.includes('Lesson 5 · Question 2'))
  assert($('skippedList').textContent.includes('Lesson 3 · Activity'))
  $('breakdown').querySelector('button').click()
  $('quiz').querySelector('button').click()
  assert(score(0)===1)
  document.body.textContent='ALL_CHECKS_PASSED'
}

const fs=require('node:fs')
const path=require('node:path')
const {execFile}=require('node:child_process')
const serve=require('../server.js')
const browser=process.env.CHROME || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  path.join(process.env.LOCALAPPDATA||'','Google/Chrome/Application/chrome.exe'),
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
].find(file=>fs.existsSync(file))
if(!browser)throw Error('Set CHROME to your browser executable')
const tmp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'campus-'))
const script='\n;try {('+test.toString()+')()} catch(e){document.body.textContent="TEST_FAILED "+e.stack}'
const {pathToFileURL}=require('node:url')
const run=require('node:util').promisify(execFile)
const root=path.resolve(__dirname,'..')
async function check(url,label,expected='<body>ALL_CHECKS_PASSED'){
  const {stdout:html}=await run(browser,['--headless','--disable-gpu','--no-first-run',
    '--user-data-dir='+path.join(tmp,label),'--dump-dom',url],{encoding:'utf8',timeout:30000})
  if(!html.includes(expected))throw Error(label+': '+(html.match(/TEST_FAILED[^<]*/)?.[0]||html.slice(-450)))
  console.log(label+' passed in '+path.basename(browser))
}
async function main(){
  await run(process.execPath,[path.join(root,'build.mjs'),'--check'])
  const folder=path.join(tmp,'Campus Links')
  fs.mkdirSync(folder)
  for(const name of ['index.html','style.css','bundle.js'])
    fs.copyFileSync(path.join(root,name),path.join(folder,name))
  const url=pathToFileURL(path.join(folder,'index.html')).href
  await check(url,'offline-startup','Connect the campus')
  // Inject assertions into the private scope of the temporary copy only.
  const file=path.join(folder,'bundle.js')
  const bundle=fs.readFileSync(file,'utf8')
  fs.writeFileSync(file,bundle.replace(/\}\)\(\);\s*$/,()=>script+'\n})();'))
  await check(url,'offline-six-lessons')
  const server=serve(0,async address=>{
    try{await check(address,'server-six-lessons')}
    catch(error){console.error(error);process.exitCode=1}
    finally{server.close()}
  },script)
}
main().catch(error=>{console.error(error);process.exitCode=1})
