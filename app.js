import {Graph, prim} from './core.mjs'
import {createLesson, code as source, stage6, checkQuiz} from './lesson.mjs'

function graphOf(n,edges){
  const graph=new Graph(n)
  for(const edge of edges)graph.addEdge(...edge)
  return graph
}
const $=id=>document.getElementById(id)
const nameOf=i=>'ABCDEFG'[i]
const campusPoints=[[65,164],[195,52],[195,266],[366,52],[366,266],[525,52],[525,266]]
const campusRoads=[[0,1,4],[0,2,3],[1,2,5],[1,3,6],[2,4,7],[3,4,2],[3,5,9],[4,5,8],[4,6,10],[5,6,1],[1,4,11]]
let points=campusPoints, roads=campusRoads
const pair=([a,b])=>nameOf(a)+nameOf(b)
const optimum=prim(graphOf(7,roads)).weight
const lessons=[
 ['Graphs','Connect the campus','Imagine seven buildings. Each line is a possible cable route. Follow the lines from A with your finger.<p>A building is a <b>vertex</b>. A route is an <b>edge</b>. Together they form a <b>graph</b>. Here every route works both ways. Two vertices are <b>neighbours</b> if they share an edge. A <b>path</b> can pass through other vertices without repeating a vertex.</p>',
 'Which buildings connect directly to A?', ['B and C','Only B','B, C and D'],0,'Trace each line that touches A. Getting to D requires another building along the way.'],
 ['Trees','Pay for each link','The number on a route is its cost, called its <b>weight</b>. AB and AC together cost 4 + 3 = 7.<p>Adding BC closes a loop A–B–C–A, called a <b>cycle</b>. A <b>spanning tree</b> reaches every building without cycles. Starting with one building, each new link brings in one more, so n buildings need n − 1 links.</p>',
 'How many links does a tree on this campus need?', ['5','6','7'],1,'Start with A and count the other buildings. Each needs one link to join.'],
 ['MST','Try your own network','A <b>minimum spanning tree</b> (MST) has the lowest total cost among all spanning trees.<p>Select costs on the map to build one. Select again to remove a link. Try to connect every building as cheaply as possible.</p>'],
 ['Prim’s idea','Look beyond the last stop','Start at A. The cheapest way out is AC (3). From C alone you might pick CB (5). But A still offers AB (4). That saves one unit and connects the same buildings.<p>Prim considers every <b>candidate</b> — an edge with exactly one end in the tree. Pick a cheapest candidate.</p><p>Why is this safe? If an optimal tree lacks that edge, adding it makes a cycle. The cycle must cross back outside. Remove that other crossing edge. It costs at least as much, so the new tree is still optimal.</p>',
 'After AC, why can’t we pick FG (1)?',['It is too cheap','Both ends are outside','F is already connected'],1,'A new edge must extend the current tree. Neither F nor G belongs to it yet.'],
 ['Practice','Grow your tree','A building’s <b>key</b> is the cheapest direct link offered by the tree so far. ∞ means no offer yet. A joined building keeps its entry cost.<p>Use Next and Back to explore. Switch on <b>Pick vertices</b> and select a building with the smallest outside key. Try another start and compare totals.</p>',
 'At the end, what do the entry costs add up to?', ['The cost of all routes','The number of buildings','The MST cost'],2,'Each new building contributes exactly one chosen link. The start contributes zero.'],
 ['Code','Follow the queue','A <b>priority queue</b> returns a pair with the smallest cost first. When a cheaper offer arrives, we insert a new pair. The old one stays in the queue, crossed out below.<p>Start at A. C offers E a link for 7. Later D improves that offer to 2. Watch what happens to (7, E). Step through the highlighted code. Each step processes one queue removal.</p>',
 'What if a popped vertex has already joined?', ['Skip the entry','Add its cost again','Remove the vertex'],0,'An old offer is stale. The vertex already has its link, so charging again would count it twice.']
]
let stage=0, step=0, start=0, manual=false, frames=[]
const passed=new Set(), chosen=new Set()
let playback
function trace(){
  step=0
  playback=createLesson(graphOf(points.length,roads),start)
  groupFrames()
}

// The map shows one completed pop at a time, including its key updates.
// Leave playback at done so a click can rewind to the exact choice frame.
function groupFrames(){
  frames=[]
  let frame
  while(playback.current.event!=='root') playback.back()
  while(playback.current.event!=='done'){
    const s=playback.current
    if(s.event==='add' || s.event==='stale'){
      frame={u:s.vertex,stale:s.event==='stale',cost:s.cost??s.key[s.vertex],
        changes:[],ranges:[s.lines]}
      if(!frame.stale)frame.ranges.push([source.findIndex(l=>l.includes('queue.pop('))+1,
        source.findIndex(l=>l.includes('if (inTree[u]'))+1])
      if(!frame.stale || stage===5)frames.push(frame)
    }
    if(s.event==='update'){
      frame.changes.push(s.vertex)
      frame.ranges.push(s.lines)
    }
    if(['add','update','stale'].includes(s.event)){
      Object.assign(frame,{
        weight:s.weight,key:s.key,inside:new Set(s.inTree.flatMap((yes,i)=>yes?[i]:[])),
        parent:s.parentEdge.map((id,v)=>id===null?null:roads[id][0]===v?roads[id][1]:roads[id][0]),
        queue:s.queue.map(x=>[x.key,x.vertex])
      })
    }
    playback.next()
  }
}
function button(parent,label,action,disabled=false){
  const b=document.createElement('button')
  b.textContent=label
  b.disabled=disabled
  b.onclick=action
  parent.append(b)
  return b
}
const attempts=lessons.map(()=>new Map())
const capacity=i=>i===2?1:2
const score=i=>[...attempts[i].values()].filter(Boolean).length
const topics=[
  ['Direct neighbours','Paths versus edges'],
  ['Counting tree edges','Cycles and connectivity'],
  ['Building a minimum spanning tree'],
  ['Edges leaving the tree','Choosing from the whole tree'],
  ['Total tree cost','Keys versus path costs'],
  ['Skipping stale entries','Avoiding duplicate costs']
]
function showLessonScore(){
  const row=attempts[stage]
  const skipped=[...row.values()].filter(v=>v===null).length
  $('lessonScore').textContent=row.size+' / '+capacity(stage)+' done · '+score(stage)+' correct · '+skipped+' skipped'
  $('scoreRule').textContent=stage===2
    ? 'Only your first “Check my tree” submission counts toward your score out of 100. You can skip for zero points.'
    : 'Each check counts equally toward your score out of 100. Only first answers count. Retry for practice or skip for zero points.'
}
// null marks an unanswered check that was explicitly skipped.
function recordAnswer(id,ok){
  if(!attempts[stage].has(id))attempts[stage].set(id,ok)
  showLessonScore()
}
function setResultsVisible(visible){
  $('results').hidden=!visible
  document.querySelector('.grid').hidden=visible
  $('resultsLink').hidden=visible || passed.size!==lessons.length
}
function showResults(){
  if(passed.size!==lessons.length)return
  const earned=lessons.reduce((sum,_,i)=>sum+score(i),0)
  const possible=lessons.reduce((sum,_,i)=>sum+capacity(i),0)
  const percent=Math.round(100*earned/possible)
  $('percent').textContent=percent+'/100'
  $('ring').style.setProperty('--filled',percent+'%')
  const skipped=attempts.reduce((sum,row)=>sum+[...row.values()].filter(v=>v===null).length,0)
  $('skippedChecks').hidden=skipped===0
  $('skippedList').replaceChildren()
  topics.forEach((items,i)=>items.forEach((topic,j)=>{
    if(attempts[i].get(j)!==null)return
    const item=document.createElement('li')
    const label=i===2?'Activity':'Question '+(j+1)
    item.textContent='Lesson '+(i+1)+' · '+label+' — '+topic
    $('skippedList').append(item)
  }))
  $('summaryText').textContent=earned+' of '+possible+' correct on the first try. '+(earned===possible?'Every check was correct on your first attempt!':skipped+' skipped · '+(possible-earned-skipped)+' incorrect on the first try.')
  $('breakdown').replaceChildren()
  lessons.forEach(([title],i)=>{
    const row=document.createElement('div')
    const text=document.createElement('div')
    const heading=document.createElement('b')
    heading.textContent=(i+1)+'. '+title+' · '+score(i)+' / '+capacity(i)+' correct'
    const missed=topics[i].flatMap((topic,j)=>{
      const result=attempts[i].get(j)
      return result===true?[]:[(result===null?'Skipped — ':'Review — ')+topic]
    })
    text.append(heading,missed.length?missed.join(' · '):'All correct on the first try')
    row.append(text)
    const review=button(row,'Review',()=>openLesson(i))
    review.setAttribute('aria-label','Review '+title)
    $('breakdown').append(row)
  })
  setResultsVisible(true)
  $('finishTitle').focus()
  $('results').scrollIntoView({block:'start'})
}
$('resultsLink').onclick=showResults
$('closeResults').onclick=()=>{
  setResultsVisible(false)
  $('resultsLink').focus()
}
$('restart').onclick=()=>{
  if(!confirm('Clear your scores and start again from lesson 1?'))return
  passed.clear()
  chosen.clear()
  attempts.forEach(record=>record.clear())
  openLesson(0)
}
function check(ok,msg){
  if(stage===2)recordAnswer(0,ok)
  const firstPass=!passed.has(stage)
  $('feedback').className=ok?'success':'retry'
  $('feedback').textContent=msg
  if(ok){
    passed.add(stage)
    navigation()
    if(firstPass && passed.size===lessons.length)showResults()
  }
}
function navigation(){
  const nav=document.querySelector('nav')
  nav.replaceChildren()
  $('completion').value=passed.size
  $('count').textContent=passed.size+' of 6 complete'
  lessons.forEach(([title],i)=>{
    const b=button(nav,title,()=>openLesson(i))
    const badge=document.createElement('span')
    badge.textContent=passed.has(i)?'\u2713':i+1
    b.prepend(badge)
    if(passed.has(i))b.className='done'
    if(i===stage)b.setAttribute('aria-current','step')
  })
  $('prev').disabled=!stage
  $('forward').disabled=stage===5 && passed.size!==lessons.length
  $('forward').title=$('forward').disabled?'Complete or skip the checks in all six lessons to see results.':''
  $('forward').textContent=stage===5?'View results →':'Continue →'
}
$('prev').onclick=()=>openLesson(stage-1)
$('forward').onclick=()=>stage===5?showResults():openLesson(stage+1)
function extraPractice(){
  const practice=document.createElement('details')
  practice.innerHTML='<summary>Queue practice · four ungraded questions</summary>'
  for(const [index,item] of stage6.quiz.entries()){
    const box=document.createElement('fieldset')
    const legend=document.createElement('legend')
    legend.textContent=item.question.replace('City 4','Building E').replace('(7, 4)','(7, E)')
    box.append(legend)
    const feedback=document.createElement('p')
    feedback.setAttribute('role','status')
    item.options.forEach((label,choice)=>button(box,label,()=>{
      const result=checkQuiz(index,choice)
      feedback.textContent=(result.ok?'Correct. ':'Try again. ')+result.message
    }))
    box.append(feedback)
    practice.append(box)
  }
  $('lesson').append(practice)
}

function openLesson(i){
  stage=i
  setResultsVisible(false)
  showLessonScore()
  points=campusPoints
  roads=campusRoads
  $('editor').hidden=i!==4
  if(i===4) buildEditor()
  manual=false
  start=0
  trace()
  navigation()
  const [,title,body]=lessons[i]
  $('tag').textContent='Lesson 0'+(i+1)+' / 06'
  document.querySelector('h1').textContent=title
  $('lesson').innerHTML=body
  if(i===5)extraPractice()
  $('feedback').textContent=''
  draw()
  document.querySelector('h1').focus()
}
function quiz(){
  const [,,,question,answers,correct,why]=lessons[stage]
  const q=$('quiz')
  q.replaceChildren()
  if(stage===2){
    q.textContent='Can you match the minimum cost?'
    button(q,'Check my tree',()=>{
      const selected=[...chosen].map(i=>roads[i])
      if(!prim(graphOf(7,selected)).connected)return check(false,'Some buildings are still isolated from the rest. Trace a path from A to each one.')
      if(selected.length!==6)return check(false,'There is a cycle. Remove a link from a loop while keeping everyone connected.')
      const extra=total()-optimum
      check(!extra,extra?'Connected! You can still save '+extra+'. Try adding a cheap route and removing the most expensive link on its loop.':'Minimum reached! Your six links cost '+optimum+'.')
    })
    if(!passed.has(stage))button(q,'Skip activity →',()=>{
      recordAnswer(0,null)
      check(true,attempts[stage].get(0)===null?'Activity skipped. You can continue or practise building a tree.':'Activity finished. Your first attempt stays recorded.')
      quiz()
    }).className='skip'
    if(attempts[stage].get(0)===null)q.append(' Skipped · practice only.')
    return
  }
  if(stage>=4 && step<frames.length-1){
    q.textContent='Finish the walkthrough to unlock both questions.'
    return
  }
  const statements={
    0:['A and D are neighbours because you can travel from A to D through B.',false,
      'A–B–D is a path of two edges. Neighbours share one edge, and there is no AD edge.',
      'Select A. Does a highlighted edge reach D directly?'],
    1:['Six links on seven buildings always form a spanning tree.',false,
      'AB, AC, BC, BD, DE and EF make six links, but ABC is a cycle and G is isolated.',
      'Imagine that three links form a triangle. Can the other three reach all four remaining buildings?'],
    3:['After AC, Prim can choose AB even though C joined most recently.',true,
      'A is still in the tree. AB costs 4, less than CB (5) or CE (7).',
      'Compare all the dashed edges leaving A or C. Which one costs the least?'],
    4:['On the campus map, start at A and add AC (3). The key of E is now 10 because the path A–C–E costs 3 + 7.',false,
      'AC is already paid for. Only CE would bring E into the tree, so its key is 7.',
      'The tree already contains A and C. How much would you pay just to attach E?'],
    5:['On the campus map starting at A, popping (7, E) after E joined for 2 leaves the total unchanged.',true,
      'E already joined via DE. The old offer from C is stale, so the program skips it.',
      'Check whether E is already in the tree before adding the cost of another offer.']
  }
  const [claim,truth,explanation,hint]=statements[stage]
  function finish(){
    if(attempts[stage].size===capacity(stage))
      check(true,'Quick check complete. Skipped questions are listed in your results. Retry for practice.')
  }
  function ask(title,prompt,choices,key,reason,clue){
    const id=choices.length===2?1:0
    const box=document.createElement('fieldset')
    const caption=document.createElement('legend')
    caption.textContent=title+(attempts[stage].get(id)===null?' · Skipped':'')
    const options=document.createElement('div')
    if(choices.length===2)options.className='binary'
    box.append(caption,prompt,options)
    const response=document.createElement('div')
    response.setAttribute('role','status')
    choices.forEach((text,i)=>{
      const option=button(options,text,()=>{
        const ok=i===key
        recordAnswer(id,ok)
        for(const other of options.querySelectorAll('button')){
          other.className=''
          other.setAttribute('aria-pressed',other===option)
          if(ok)other.disabled=true
        }
        option.className=ok?'success':'retry'
        response.className='answer '+option.className
        response.textContent=ok?'Correct! '+reason:'Try again. '+clue
        skip.remove()
        finish()
      })
      option.setAttribute('aria-pressed','false')
      if(choices.length>2)option.dataset.letter='ABC'[i]
    })
    const skip=button(box,'Skip question →',()=>{
      recordAnswer(id,null)
      skip.remove()
      caption.textContent=title+' · Skipped'
      response.className='answer skipped'
      response.textContent='Skipped for zero points. You can still practise this question.'
      finish()
      if($('results').hidden){
        const next=q.querySelector('.skip')?.closest('fieldset')
        ;(next?.querySelector('button') || $('forward')).focus()
      }
    })
    skip.className='skip'
    skip.setAttribute('aria-label','Skip question '+(id+1))
    if(attempts[stage].has(id))skip.remove()
    box.append(response)
    q.append(box)
  }
  const tips={
    0:'Select A and count only the lines that touch it.',
    1:'Start with one building. Each link adds one new building. How many are left to add?',
    3:'Look at F and G. How many of those two buildings belong to the tree containing A and C?',
    4:'Each entry cost pays for one selected link. Which links are included in the final sum?',
    5:'Look at the highlighted skip step. Would this offer connect a new building?'
  }
  ask('1 / 2 · Choose one',question,answers,correct,why,tips[stage])
  ask('2 / 2 · True or false',claim,['True','False'],truth?0:1,explanation,hint)
}
const total=()=>[...chosen].reduce((sum,i)=>sum+roads[i][2],0)
function exploreVertex(selected){
  const map=$('map')
  const vertices=map.querySelectorAll('button:not(.cost)')
  const lines=map.querySelectorAll('line')
  const costs=map.querySelectorAll('.cost')
  const routes=$('legend').querySelectorAll('b')
  const neighbours=new Set()
  if(vertices[selected]?.classList.contains('selected'))selected=null
  roads.forEach(([a,b],i)=>{
    const linked=a===selected || b===selected
    if(linked)neighbours.add(a===selected?b:a)
    for(const el of [lines[i],costs[i],routes[i]])el?.classList.toggle('linked',linked)
  })
  vertices.forEach((v,i)=>{
    v.classList.toggle('selected',i===selected)
    v.classList.toggle('neighbour',neighbours.has(i))
    v.setAttribute('aria-pressed',i===selected)
  })
  const names=[...neighbours].sort().map(nameOf)
  $('explore').textContent=selected===null
    ? 'Select a vertex to see its direct neighbours and the links to them.'
    : nameOf(selected)+' has '+names.length+' direct neighbour'+(names.length===1?'':'s')+' — '+names.join(', ')+'. Select '+nameOf(selected)+' again to clear.'
}
// A link is on a cycle if its endpoints still connect without that link.
function cycleLinks(){
  const adj=points.map(()=>[])
  for(const i of chosen){
    const [a,b]=roads[i]
    adj[a].push([b,i])
    adj[b].push([a,i])
  }
  const result=new Set()
  for(const skip of chosen){
    const [from,to]=roads[skip]
    const seen=new Set([from])
    const stack=[from]
    while(stack.length){
      for(const [v,id] of adj[stack.pop()]){
        if(id===skip || seen.has(v))continue
        seen.add(v)
        stack.push(v)
      }
    }
    if(seen.has(to))result.add(skip)
  }
  return result
}
const buildings=['Library','Café','Lab','Hall','Gym','Arts','Dorm']
function buildingIcon(i){
  const facades=[
    '<path fill="#f8b765" d="M3 16 24 4l21 12Z"/><path d="M8 39V20m10 19V20m12 19V20m10 19V20M4 42h40" stroke-width="5"/>',
    '<path fill="#ffe6c7" d="M7 15h34v27H7z"/><path fill="#ff997f" d="M3 20 9 8h30l6 12q-4 7-10 1-5 6-11 0-6 6-11 0-6 6-10-1Z"/><path d="M14 42V28h8v14m5-14h9v7h-9z"/>',
    '<path fill="#a1e4db" d="M6 42V15h28V6h7v36Z"/><path d="M12 22h5m6 0h5M12 29h5m6 0h5M17 42v-7h8v7"/>',
    '<path fill="#ffda96" d="M5 42V23h38v19ZM15 23V12l9-9 9 9v11Z"/><circle cx="24" cy="16" r="4" fill="white"/><path d="M18 42V32q6-9 12 0v10M10 30v5m28 0v-5"/>',
    '<path fill="#a6d5ff" d="M4 42V21Q24-7 44 21v21Z"/><path d="M4 22h40M15 42V29h18v13m-9 0V29"/>',
    '<path fill="#ffb4bf" d="M5 42V17L18 7v10L31 7v10L43 7v35Z"/><path d="M12 25h5m5 0h5m5 0h5M18 42V32h12v10"/>',
    '<path fill="#bdb5ff" d="M9 5h30v37H9z"/><path d="M15 13h4m10 0h4m-18 8h4m10 0h4m-18 8h4m10 0h4M20 42v-7h8v7"/>'
  ]
  return '<svg aria-hidden="true" viewBox="0 0 48 48" stroke="#303663" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" fill="white">'+facades[i]+'</svg>'
}
function campusSwitch(){
  const map=$('map')
  const toggle=button($('bar'),'Show as graph',()=>{
    const campus=map.classList.toggle('campus')
    toggle.textContent=campus?'Show as graph':'Show buildings'
    $('bar').querySelector('b').textContent=campus?'Campus map':'Campus graph'
    $('mapping').textContent=campus?'Each line is a possible cable route. Try switching to the graph.':'Each building became a vertex. The same routes are now edges.'
  })
  toggle.id='viewSwitch'
  toggle.setAttribute('aria-controls','map')
}
function draw(){
  const cycles=stage===2 ? cycleLinks() : new Set()
  $('cycleWarning').textContent=cycles.size
    ? 'A spanning tree has only one path between any two vertices. Remove a red link to break the cycle.'
    : ''
  quiz()
  const s=stage>=4?frames[step]:stage===3?frames[1]:null
  const map=$('map')
  const lines=[]
  const occupied=points.map(([x,y])=>[x,y+10])
  map.replaceChildren()
  map.classList.toggle('campus',stage===0)
  $('mapping').textContent=stage===0?'Each line is a possible cable route. Try switching to the graph.':''
  function place(x,y,text,action){
    const b=button(map,text,action,!action)
    b.style.left=x/6+'%'
    b.style.top=y/3.6+'%'
    return b
  }
  roads.forEach(([a,b,w],i)=>{
    const [x,y]=points[a], [X,Y]=points[b]
    const tree=stage===2?chosen.has(i):s && (s.parent[b]===a && s.inside.has(b)||s.parent[a]===b && s.inside.has(a))
    const candidate=s && s.inside.has(a)!==s.inside.has(b)
    const cycle=cycles.has(i)?' cycle':''
    const latest=tree && s && !s.stale && (s.u===a || s.u===b)
    lines.push(`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" class="${cycle} ${tree?'tree':candidate?'candidate':''}${latest?' latest':''}"/>`)
    if(stage){
      // Keep labels on their link, away from vertices and other costs.
      const clearance=t=>Math.min(...occupied.map(([px,py])=>
        Math.hypot(x+(X-x)*t-px,y+(Y-y)*t-py)))
      const t=roads===campusRoads?0.5:[.5,.4,.6,.3,.7,.25,.75,.2,.8]
        .reduce((best,v)=>clearance(v)>clearance(best)?v:best)
      occupied.push([x+(X-x)*t,y+(Y-y)*t])
      const label=place(x+(X-x)*t,y+(Y-y)*t,w,stage===2?()=>{
        if(!chosen.delete(i))chosen.add(i)
        $('feedback').textContent=''
        draw()
        map.querySelectorAll('.cost')[i].focus()
      }:null)
      label.className='cost'+cycle+(tree?' joined':'')
      label.setAttribute('aria-label',pair(roads[i])+' cost '+w+(cycle?', on a cycle':''))
      if(stage===2)label.setAttribute('aria-pressed',tree)
    }
  })
  map.insertAdjacentHTML('afterbegin','<svg preserveAspectRatio="none" viewBox="0 0 600 360" aria-hidden="true">'+lines.join('')+'</svg>')
  points.forEach(([x,y],i)=>{
    const b=place(x,y,nameOf(i),manual ? (step<frames.length-1?()=>pick(i):null) : ()=>exploreVertex(i))
    if(s?.inside.has(i)){b.className='joined';b.setAttribute('aria-description','Already in the tree')}
    if(stage>=4)b.innerHTML+='<span>key '+(s.key[i]===Infinity?'∞':s.key[i])+'</span>'
    if(!stage){
      b.classList.add('building')
      b.setAttribute('aria-label',nameOf(i)+' · '+buildings[i])
      b.innerHTML=buildingIcon(i)+'<b>'+nameOf(i)+'</b><span>'+nameOf(i)+' · '+buildings[i]+'</span>'
    }
  })
  $('bar').innerHTML='<b>'+(roads===campusRoads?'Campus map':'My graph')+'</b><small>'+(stage===2?chosen.size+' links · Cost '+total():s?'Cost '+s.weight:'7 buildings')+'</small>'
  if(!stage){
    $('bar').querySelector('small').remove()
    campusSwitch()
  }
  $('legend').replaceChildren()
  if(s){
    for(const label of ['Tree','Candidate','Other links']){
      const item=document.createElement('span')
      item.textContent=label
      $('legend').append(item)
    }
  }else if(stage===2)$('legend').textContent='Select a cost to add or remove a link.'
  else{
    $('legend').textContent='Routes'
    roads.forEach(edge=>{
      const chip=document.createElement('b')
      chip.textContent=pair(edge)
      $('legend').append(chip)
    })
  }
  if(roads!==campusRoads){
    const list=document.createElement('details')
    list.innerHTML='<summary>All links and costs</summary>'+roads.map(e=>pair(e)+' ('+e[2]+')').join(', ')
    $('legend').append(list)
  }
  for(const id of ['controls','note','details'])$(id).replaceChildren()
  $('explore').hidden=manual
  if(!manual)exploreVertex(null)
  if(stage>=4)walk(s)
}
function pick(i){
  // The starting city is already included. Stage 5 hides stale pops.
  const turn=step+1
  while(playback.current.event!=='choose' || playback.current.turn!==turn){
    if(playback.current.event==='root')throw Error('Missing decision')
    playback.back()
  }
  const result=playback.choose(i)
  if(!result.ok){
    $('note').textContent=result.message
    while(playback.current.event!=='done')playback.next()
    return
  }
  groupFrames()
  move(1,'Correct! ')
}
function move(delta,prefix=''){
  step+=delta
  $('feedback').textContent=''
  draw()
  if(delta>0) $('map').querySelector('.latest')?.classList.add('pulse')
  $('note').prepend(prefix)
  const target=manual?$('map').querySelector('button:enabled:not(.joined)'):$('controls').querySelector(delta>0?'.next:enabled':'.back:enabled')
  ;(target||$('quiz').querySelector('button')||$('controls').querySelector('select')).focus()
}
function walk(s){
  const c=$('controls')
  c.innerHTML='<label>Start <select>'+points.map((_,i)=>'<option '+(start===i?'selected':'')+'>'+nameOf(i)+'</option>').join('')+'</select></label>'
  c.querySelector('select').onchange=e=>{start=e.target.selectedIndex;trace();$('feedback').textContent='';draw();c.querySelector('select').focus()}
  if(stage===4){
    const toggle=button(c,manual?'Pick vertices ✓':'Pick vertices',()=>{manual=!manual
      draw()
      const first=manual && $('map').querySelector('button:enabled:not(.joined)')
      ;(first||c.querySelector('[aria-pressed]')).focus()})
    toggle.setAttribute('aria-pressed',manual)
  }
  button(c,'Back',()=>move(-1),!step).className='back'
  c.append((step+1)+' / '+frames.length)
  button(c,'Next',()=>move(1),manual||step===frames.length-1).className='next'
  const u=nameOf(s.u)
  $('note').textContent=(s.stale?'Skip stale offer '+s.cost+' for '+u+'.':step?nameOf(s.parent[s.u])+' → '+u+' adds '+s.cost+'.':'Start at '+u+' for free.')+
    (s.changes?.length?' Updated keys: '+s.changes.map(nameOf).join(', ')+'.':'')+
    (step===frames.length-1?' Complete. Minimum cost = '+s.weight+'.':manual?' Pick the next vertex.':'')
  const queue=s.queue.map(([k,v])=>{
    const label='('+k+', '+nameOf(v)+')'
    return s.inside.has(v)||k!==s.key[v]?'<s>'+label+'</s>':label
  })
  const candidates=roads.filter(([a,b])=>s.inside.has(a)!==s.inside.has(b))
  $('details').innerHTML='<b>Candidates</b> '+(candidates.map(e=>pair(e)+' ('+e[2]+')').join(', ')||'none')+
    '<p><b>Priority queue</b> · cheapest first · crossed out = stale<br>'+(queue.join(' &nbsp; ')||'empty')+'</p><b>Prim · current iteration</b><pre></pre>'
  const tree=roads.filter(([a,b])=>s.inside.has(a)&&s.inside.has(b)&&(s.parent[a]===b||s.parent[b]===a))
  $('details').insertAdjacentHTML('afterbegin','<p><b>Tree</b> '+(tree.map(e=>pair(e)+' ('+e[2]+')').join(', ')||'no links yet')+'</p>')
  const pre=$('details').querySelector('pre')
  source.forEach((line,i)=>{
    const code=document.createElement('code')
    code.textContent=line
    if(s.ranges.some(([first,last])=>first<=i+1 && i+1<=last))code.className='hit'
    pre.append(code)
  })
  pre.scrollTop=Math.max(0,pre.querySelector('.hit').offsetTop-32)
}
openLesson(0)


function buildEditor(){
  const editor=$('editor')
  editor.innerHTML=`<details><summary>Build your own graph</summary>
    <p>Choose 2–7 vertices. Enter a whole number from −99 to 99 for each link you want. Clear a box to remove a link. Zero is a valid cost.</p>
    <label>Vertices <select id="size">${[2,3,4,5,6,7].map(n=>'<option '+(n===4?'selected':'')+'>'+n+'</option>').join('')}</select></label>
    <div id="links"></div><p id="warning" role="alert"></p>
    <button class="primary" id="runGraph">Run Prim</button> <button id="campus">Campus map</button>
    <p>Equal cheapest offers? Either vertex works. Different trees can have the same total.</p>
    </details>`
  for(let b=1;b<7;b++)for(let a=0;a<b;a++){
    const id=pair([a,b])
    $('links').insertAdjacentHTML('beforeend',`<label>${id} <input id="edge${id}" data-a="${a}" data-b="${b}" type="text" inputmode="text" placeholder="—"></label>`)
  }
  const fields=[...editor.querySelectorAll('input')]
  function resize(){
    for(const field of fields)field.parentElement.hidden=Number(field.dataset.b)>=Number($('size').value)
    $('warning').textContent=''
  }
  $('size').onchange=resize
  resize()
  function run(vertices,edges){
    points=vertices
    roads=edges
    start=0
    manual=false
    $('warning').textContent=$('feedback').textContent=''
    trace()
    draw()
    $('controls').querySelector('select').focus()
  }
  $('campus').onclick=()=>run(campusPoints,campusRoads)
  $('runGraph').onclick=()=>{
    const n=Number($('size').value), edges=[]
    for(const field of fields){
      const value=field.value.trim()
      if(field.parentElement.hidden || !value)continue
      if(!/^-?\d{1,2}$/.test(value)){
        $('warning').textContent='Check '+field.id.slice(4)+'. Enter a whole number between −99 and 99.'
        field.focus()
        return
      }
      edges.push([Number(field.dataset.a),Number(field.dataset.b),Number(value)])
    }
    if(!prim(graphOf(n,edges)).connected){
      $('warning').textContent='The map is disconnected. Add links until every vertex can be reached from A.'
      return
    }
    const vertices=Array.from({length:n},(_,i)=>{
      const angle=2*Math.PI*i/n
      return [300-240*Math.cos(angle),163-117*Math.sin(angle)]
    })
    run(vertices,edges)
  }
}





// Keep keyboard navigation in the same order as the narrow layout.
const compact=matchMedia('(max-width: 900px)')
function positionQuiz(){
  const checkPanel=document.querySelector('.check')
  if(compact.matches)document.querySelector('.board').after(checkPanel)
  else document.querySelector('.learn').append(checkPanel)
}
compact.addEventListener('change',positionQuiz)
positionQuiz()
