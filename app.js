const $=id=>document.getElementById(id)
const nameOf=i=>'ABCDEFG'[i]
const campusPoints=[[65,164],[195,52],[195,266],[366,52],[366,266],[525,64],[525,266]]
const campusRoads=[[0,1,4],[0,2,3],[1,2,5],[1,3,6],[2,4,7],[3,4,2],[3,5,9],[4,5,8],[4,6,10],[5,6,1],[1,4,11]]
let points=campusPoints, roads=campusRoads
const pair=([a,b])=>nameOf(a)+nameOf(b)
const optimum=prim(7,roads).weight
const lessons=[
 ['Graphs','Connect the campus','Imagine seven buildings. Each line is a possible cable route. Follow the lines from A with your finger.<p>A building is a <b>vertex</b>. A route is an <b>edge</b>. Together they form a <b>graph</b>. Here every route works both ways.</p>',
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
let stage=0, unlocked=0, step=0, start=0, manual=false, frames=[]
const passed=new Set(), chosen=new Set()
function trace(order=[]){
  frames=[]
  prim(points.length,roads,start,s=>frames.push({...s,key:[...s.key],parent:[...s.parent],inside:new Set(s.inside),
    queue:[...s.queue.data].sort(([a,u],[b,v])=>a-b||u-v)}),order)
  if(stage===4) frames=frames.filter(s=>!s.stale)
  step=0
}
function button(parent,label,action,disabled=false){
  const b=document.createElement('button')
  b.textContent=label
  b.disabled=disabled
  b.onclick=action
  parent.append(b)
  return b
}
function check(ok,msg){
  $('feedback').textContent=msg
  if(ok){
    passed.add(stage)
    unlocked=Math.max(unlocked,Math.min(5,stage+1))
    navigation()
  }
}
function navigation(){
  const nav=document.querySelector('nav')
  nav.replaceChildren()
  lessons.forEach(([title],i)=>{
    const b=button(nav,(i+1)+'  '+title,()=>openLesson(i),i>unlocked)
    if(i===stage)b.setAttribute('aria-current','step')
  })
  $('prev').disabled=!stage
  $('forward').disabled=!passed.has(stage)
  $('forward').textContent=stage===5?'Review from start':'Continue →'
}
$('prev').onclick=()=>openLesson(stage-1)
$('forward').onclick=()=>openLesson((stage+1)%6)
function openLesson(i){
  stage=i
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
      if(!prim(7,selected).connected)return check(false,'Some buildings are still isolated from the rest. Trace a path from A to each one.')
      if(selected.length!==6)return check(false,'There is a cycle. Remove a link from a loop while keeping everyone connected.')
      const extra=total()-optimum
      check(!extra,extra?'Connected! You can still save '+extra+'. Try adding a cheap route and removing the most expensive link on its loop.':'Minimum reached! Your six links cost '+optimum+'.')
    })
    return
  }
  if(stage>=4 && step<frames.length-1){
    q.textContent='Finish the walkthrough to unlock the question.'
    return
  }
  q.textContent=question
  answers.forEach((a,i)=>button(q,a,()=>check(i===correct,(i===correct?'Correct! ':'Try again. ')+why)))
}
const total=()=>[...chosen].reduce((sum,i)=>sum+roads[i][2],0)
function draw(){
  quiz()
  const s=stage>=4?frames[step]:stage===3?frames[1]:null
  const map=$('map')
  const lines=[]
  const occupied=points.map(([x,y])=>[x,y+10])
  map.replaceChildren()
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
    const latest=tree && !s?.stale && (s?.u===a || s?.u===b)
    lines.push(`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" class="${tree?'tree':candidate?'candidate':''}${latest?' latest':''}"/>`)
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
      label.className='cost'+(tree?' joined':'')
      label.setAttribute('aria-label',pair(roads[i])+' cost '+w)
      if(stage===2)label.setAttribute('aria-pressed',tree)
    }
  })
  map.insertAdjacentHTML('afterbegin','<svg preserveAspectRatio="none" viewBox="0 0 600 360" aria-hidden="true">'+lines.join('')+'</svg>')
  points.forEach(([x,y],i)=>{
    const b=place(x,y,nameOf(i),manual && step<frames.length-1?()=>pick(i,s):null)
    if(s?.inside.has(i)){b.className='joined';b.setAttribute('aria-description','Already in the tree')}
    if(stage>=4)b.innerHTML+='<span>key '+(s.key[i]===Infinity?'∞':s.key[i])+'</span>'
    if(!stage)b.innerHTML+='<span>'+['Library','Café','Lab','Hall','Gym','Arts','Dorm'][i]+'</span>'
  })
  $('bar').innerHTML='<b>'+(roads===campusRoads?'Campus map':'My graph')+'</b><small>'+(stage===2?chosen.size+' links · Cost '+total():s?'Cost '+s.weight:'7 buildings')+'</small>'
  $('legend').textContent=s?'━━ Tree   ·   ┄┄ Candidate   ·   Thin grey = other routes':stage===2?'Select a cost to toggle a route. Solid green links are yours.':'Routes: '+roads.map(pair).join(', ')
  if(roads!==campusRoads){
    const list=document.createElement('details')
    list.innerHTML='<summary>All links and costs</summary>'+roads.map(e=>pair(e)+' ('+e[2]+')').join(', ')
    $('legend').append(list)
  }
  for(const id of ['controls','note','details'])$(id).replaceChildren()
  if(stage>=4)walk(s)
}
function pick(i,s){
  const min=s.key[frames[step+1].u]
  if(s.inside.has(i)) $('note').textContent='Already joined. Choose an outside building.'
  else if(s.key[i]===Infinity)$('note').textContent='No link from the tree reaches '+nameOf(i)+' yet. Look for dashed lines.'
  else if(s.key[i]>min)$('note').textContent='Your link costs '+s.key[i]+'. A cheaper candidate costs '+min+'.'
  else {
    // Replay earlier choices so a valid tie follows the learner's actual click.
    if(i!==frames[step+1].u){
      const previous=step
      trace([...s.inside,i])
      step=previous
    }
    move(1,'Correct! ')
  }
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
  const source=prim.toString().split('\n')
  for(const line of source.slice(source.findIndex(l=>l.includes('queue.pop')),source.findIndex(l=>l.includes('record?.({u,cost,changes')))){
    const code=document.createElement('code')
    code.textContent=line.slice(6)
    if(line.includes('queue.pop')||line.includes('if(inside.has(u))')||
      (s.stale?/continue|stale:true/.test(line):/inside.add|weight\+=|const changes|for\(const \[v|if\(!inside/.test(line)||s.changes.length && /key\[v\]=|parent\[v\]=|queue.push|changes.push/.test(line)))code.className='hit'
    pre.append(code)
  }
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
    if(!prim(n,edges).connected){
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




