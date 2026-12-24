const fs = require('node:fs')
const {spawnSync} = require('node:child_process')
const core = process.argv[2] || 'preview.js'
const results = ['Core = '+core]
for (const [id,n,ds,M,m] of [['T9',1000,[1,2,3,4,5,6,7,8,9,10],101,9945],['T10',100000,[1,7],1009,199992]]) {
  const lines = [n+' '+m]
  for(let i=0;i<n;i++) for(const d of ds){
    const j=i+d
    if(j<n) lines.push([i,j,(i+1)*(j+3)%M+1].join(' '))
  }
  if(lines.length!==m+1) throw Error(id)
  fs.writeFileSync('tests/'+id+'.txt',lines.join('\n')+'\n')
}
for(const [id,w,e,c] of [['T6',12,4,'no'],['T7',3,3,'yes'],['T8',-3,3,'yes'],['T9',6995,999,'yes'],['T10',26733205,99999,'yes'],['Ceren',26,4,'yes']]){
  const start=performance.now()
  const r=spawnSync(process.execPath,[core,'tests/'+id+'.txt'],{encoding:'utf8',timeout:15000})
  const ms=performance.now()-start
  const out=r.stdout.trim()
  const ok=r.status===0 && out.replace(/[ \t]+/g,' ')===`weight ${w} edges ${e} connected ${c}` && (id!=='T10'||ms<5000)
  results.push(`${id} ${ok?'PASS':'FAIL'}  ${out}  ${ms.toFixed(1)} ms`)
  if(!ok){console.error(r.error||r.stderr); process.exitCode=1}
}
console.log(results.join('\n'))
fs.writeFileSync('tests/'+(core==='preview.js'?'preview':'integration')+'-results.txt',results.join('\n')+'\n')
