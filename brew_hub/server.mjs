import {createServer} from 'node:http'
import {readFile,mkdir,rename,writeFile} from 'node:fs/promises'
import {dirname,join} from 'node:path'

const files=['manifest.json','config_flow.py','__init__.py','library.py'].map(f=>'custom_components/brewhub/'+f)
files.push('www/brewhub/card.js')
const home=process.env.BREWHUB_TEST_HOME || '/homeassistant'
const assets=await Promise.all(files.map(f=>readFile(f.startsWith('www/')?'web/card.js':f)))
async function install(){
  for(const [i,file] of files.entries()){
    const path=join(home,file)
    if((await readFile(path).catch(()=>null))?.equals(assets[i])) continue
    await mkdir(dirname(path),{recursive:true})
    const tmp=path+'.'+crypto.randomUUID()
    await writeFile(tmp,assets[i],{flag:'wx'})
    await rename(tmp,path)
  }
}
await install()
createServer(async(req,res)=>{
  if(req.socket.remoteAddress!=='172.30.32.2' && !process.env.BREWHUB_TEST_HOME) return res.writeHead(403).end()
  const path=req.url.split('?')[0]
  res.setHeader('Cache-Control','no-store')
  if(path==='/status'){
    const matches=await Promise.all(files.map(async(f,i)=>(await readFile(join(home,f)).catch(()=>null))?.equals(assets[i])))
    return res.end(JSON.stringify({card:matches.pop(),integration:matches.every(Boolean)}))
  }
  if(!['/','/index.html','/card.js','/setup.mjs'].includes(path)) return res.writeHead(404).end()
  res.setHeader('Content-Type',path.endsWith('.js') || path.endsWith('.mjs')?'text/javascript':'text/html; charset=utf-8')
  res.end(path==='/card.js'?assets.at(-1):await readFile(path==='/setup.mjs'?'web/setup.mjs':'web/index.html'))
}).listen(8099,process.env.BREWHUB_TEST_HOME?'127.0.0.1':'0.0.0.0')
