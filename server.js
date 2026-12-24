const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const files = new Map([
  ['index.html','text/html'], ['style.css','text/css'],
  ['app.js','text/javascript'], ['core.mjs','text/javascript'], ['lesson.mjs','text/javascript']
])

function serve(port, ready, testScript = '') {
  const server = http.createServer((req,res)=>{
    const name = req.url === '/' ? 'index.html' : req.url.slice(1)
    if (!files.has(name)) return res.writeHead(404).end()
    fs.readFile(path.join(__dirname,name),'utf8',(error,text)=>{
      if (error) return res.writeHead(500).end()
      res.writeHead(200, {'Content-Type':files.get(name)+'; charset=utf-8','Cache-Control':'no-store'})
      res.end(name === 'app.js' ? text + testScript : text)
    })
  })
  server.listen(port,'127.0.0.1',()=>ready('http://127.0.0.1:'+server.address().port))
  return server
}
module.exports = serve
if (require.main === module) serve(3830,url=>console.log('Open '+url+' in Chrome. Press Ctrl+C to stop.'))
