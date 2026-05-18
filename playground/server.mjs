import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {setTimeout as wait} from 'node:timers/promises'

const host = '127.0.0.1:4317'
const assets = new Map([
  ['/', ['lab.html','text/html; charset=utf-8']],
  ['/lab.css', ['lab.css','text/css']],
  ...['plus-jakarta-sans','ibm-plex-mono'].map(name =>
    ['/'+name+'.woff2', ['fonts/'+name+'.woff2','font/woff2']])
])
let tasks, next
function reset() {
  tasks = [{id:1,title:'Open the Network panel',done:false},
           {id:2,title:'Inspect a response',done:false}]
  next = 3
}
reset()
createServer(async (req,res)=>{
  const {method,url,headers} = req
  function send(code,body,type='application/json'){
    res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store'})
    res.end(type==='application/json'? JSON.stringify(body):body)
  }
  if(headers.host!==host || (headers.origin && headers.origin!=='http://'+host))
    return send(403,{error:'Local access only'})
  if(method==='GET' && assets.has(url)){
    const [file,type]=assets.get(url)
    try { return send(200,readFileSync(new URL(file,import.meta.url)),type) }
    catch { return send(404,{error:'Lab asset unavailable'}) }
  }
  if(method==='GET' && url==='/api/tasks') return send(200,tasks)
  if(method!=='GET' && headers['content-type']!=='application/json')
    return send(415,{error:'JSON required'})
  try {
    let raw=''
    req.setEncoding('utf8')
    for await (const chunk of req){
      raw+=chunk
      if(raw.length>4096) return send(413,{error:'Payload too large'})
    }
    const data=JSON.parse(raw||'{}')
    if(method==='POST' && url==='/api/reset'){
      reset()
      return send(200,tasks)
    }
    if(method==='POST' && url==='/api/tasks'){
      const title=data?.title
      if(typeof title!=='string'||!title.trim()||title.length>80)
        return send(422,{error:'Use 1–80 characters including some visible text.'})
      const mode=headers['x-lab-mode']
      if(mode==='slow') await wait(1800)
      if(mode==='fault'||mode==='mystery') return send(500,{error:'Practice incident: storage unavailable.'})
      const task={id:next++,title:title.trim(),done:false}
      tasks.push(task)
      return send(201,task)
    }
    const id=Number(url.match(/^\/api\/tasks\/(\d+)$/)?.[1])
    const task=tasks.find(t=>t.id===id)
    if(!task) return send(404,{error:'Task not found'})
    if(method==='PATCH'){
      if(typeof data?.done!=='boolean') return send(422,{error:'Expected a boolean'})
      task.done=data.done
      return send(200,task)
    }
    if(method==='DELETE'){
      tasks=tasks.filter(t=>t!==task)
      return send(204)
    }
    return send(405,{error:'Method not supported'})
  } catch {send(400,{error:'Invalid request'})}
}).listen(4317,'127.0.0.1',()=>console.log('TaskFlow at http://'+host))
