import {parseEnv} from 'node:util'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {generate,request} from './src/llm.ts'

const types:Record<string,string>={mp3:'audio/mpeg',jpg:'image/jpeg',png:'image/png',js:'text/javascript',css:'text/css',html:'text/html'}
const port=Number(process.env.PORT||4173)
createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store')
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'self'")
  try{
    if(req.method==='POST'&&req.url==='/api/dialogue'){
      if(!req.headers['content-type']?.startsWith('application/json')||
        (req.headers.origin&&req.headers.origin!=='http://'+req.headers.host&&req.headers.origin!=='https://'+req.headers.host)){
        res.writeHead(403).end();return
      }
      let size=0
      const chunks=[]
      for await(const chunk of req){
        if((size+=chunk.length)>32768){res.writeHead(413).end();return}
        chunks.push(chunk)
      }
      const state=request.parse(JSON.parse(Buffer.concat(chunks).toString()))
      const local=await readFile(new URL('./.env',import.meta.url),'utf8').catch(()=>'')
      const data=await generate(state,fetch,{...process.env,...parseEnv(local)})
      res.writeHead(200,{'Content-Type':'application/json'}).end(JSON.stringify(data));return
    }
    const file=new URL(req.url||'/','http://localhost').pathname.slice(1)||'index.html'
    if(req.method!=='GET'||!/^[-\w]+\.(html|js|css|png|jpg|mp3)$/.test(file)){res.writeHead(404).end();return}
    const body=await readFile(new URL('./build/'+file,import.meta.url))
    res.writeHead(200,{'Content-Type':types[file.split('.')[1]]}).end(body)
  }catch{res.writeHead(req.method==='POST'?400:404).end()}
}).listen(port,process.env.HOST||'127.0.0.1',()=>console.log('SleepTight V1.2 http://127.0.0.1:'+port))

