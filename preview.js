// Standalone reference for UI development. Pairs are [cost, vertex].
class MinQueue {
  data = []
  constructor(order=[]){ this.rank=new Map(order.map((u,i)=>[u,i])) }
  before([a,u],[b,v]){
    if(a!==b) return a<b
    return (this.rank.get(u)??Infinity)<(this.rank.get(v)??Infinity) ||
      (!this.rank.has(u) && !this.rank.has(v) && u<v)
  }
  push(pair){
    const a=this.data
    let i=a.length
    while(i>0){
      const p=(i-1)>>1
      if(!this.before(pair,a[p])) break
      a[i]=a[p]
      i=p
    }
    a[i]=pair
  }
  pop(){
    const a=this.data, first=a[0], last=a.pop()
    if(a.length){
      let i=0
      while(2*i+1<a.length){
        let j=2*i+1
        if(j+1<a.length && this.before(a[j+1],a[j])) j++
        if(!this.before(a[j],last)) break
        a[i]=a[j]
        i=j
      }
      a[i]=last
    }
    return first
  }
}
function prim(n, edges, start=0, record=null, tieOrder=[]) {
  const adj=Array.from({length:n},()=>[])
  for(const [a,b,w] of edges){
    adj[a].push([b,w])
    adj[b].push([a,w])
  }
  const key=Array(n).fill(Infinity)
  const parent=Array(n).fill(-1)
  const inside=new Set(), queue=new MinQueue(tieOrder)
  let weight=0, components=0
  for(let i=0;i<n;i++){
    const root=(start+i)%n
    if(inside.has(root)) continue
    components++
    key[root]=0
    queue.push([0,root])
    while(queue.data.length){
      const [cost,u]=queue.pop()
      if(inside.has(u)){
        record?.({u,cost,stale:true,key,parent,inside,queue,weight})
        continue
      }
      inside.add(u)
      weight+=cost
      const changes=[]
      for(const [v,w] of adj[u]){
        if(!inside.has(v) && w<key[v]){
          key[v]=w
          parent[v]=u
          queue.push([w,v])
          changes.push(v)
        }
      }
      record?.({u,cost,changes,key,parent,inside,queue,weight})
    }
  }
  return {weight,edges:n-components,connected:components===1}
}

if(typeof module!=='undefined'){
  module.exports=prim
  if(require.main===module){
    const nums=require('node:fs').readFileSync(process.argv[2],'utf8').trim().split(/\s+/).map(Number)
    const [n,m]=nums
    const edges=Array.from({length:m},(_,i)=>nums.slice(2+3*i,5+3*i))
    const r=prim(n,edges)
    console.log('weight',r.weight,' edges',r.edges,' connected',r.connected?'yes':'no')
  }
}
