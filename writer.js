import {env,pipeline} from './engine/transformers.min.js'
env.allowLocalModels=false
env.backends.onnx.wasm.wasmPaths=new URL('./engine/',self.location.href).href
env.backends.onnx.wasm.numThreads=1
env.remoteHost='https://modelscope.cn/models/'
env.remotePathTemplate='{model}/resolve/master/'
const coreHash='c46655e8a94afc45338d4cb2b840475f88e5012d524509916e505079c00bfa39'
async function verified(bytes){
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('')
 if(hash!==coreHash)throw Error('runtime integrity')
 return new Uint8Array(bytes)
}
async function loadCore(){
 const cache=await caches.open('idea-runtime-v1').catch(()=>null)
 const key=new URL('./engine/'+coreHash,self.location.href)
 const hit=await cache?.match(key)
 if(hit)try{return await verified(await hit.arrayBuffer())}catch{await cache.delete(key)}
 const pieces=new Array(16)
 let next=0,done=0
 async function download(){
  while(next<pieces.length){
   const i=next++
   const url='./engine/core-'+String(i).padStart(2,'0')+'.bin'
   for(let attempt=0;attempt<3;attempt++){
    try{
     const r=await fetch(url,{signal:AbortSignal.timeout(22000)})
     if(!r.ok)throw Error('runtime unavailable')
     pieces[i]=await r.arrayBuffer()
     postMessage({status:'正在准备运行组件 · '+(++done)+' / '+pieces.length})
     break
    }catch(e){if(attempt===2)throw e}
   }
  }
 }
 let bytes
 try{
  await Promise.all(Array.from({length:5},download))
  const stream=new Blob(pieces).stream().pipeThrough(new DecompressionStream('gzip'))
  bytes=await verified(await new Response(stream).arrayBuffer())
 }catch{
  const r=await fetch('./engine/ort-wasm-simd-threaded.jsep.wasm')
  bytes=await verified(await r.arrayBuffer())
 }
 if(cache)await cache.put(key,new Response(bytes)).catch(()=>{})
 return bytes
}

let model
self.onmessage=async ({data:{idea,base}})=>{
 try{
 if(!model) {
  postMessage({status:'正在准备运行组件…'})
  env.backends.onnx.wasm.wasmBinary=await loadCore()
  postMessage({status:'正在从魔搭社区加载 Qwen…'})
 }
 model??=await pipeline('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',{dtype:'int8',device:'wasm',progress_callback:e=>{
 if(e.status==='progress'&&e.file.includes('onnx'))postMessage({status:'正在下载中文模型 · '+Math.round(e.loaded/1e6)+' / 512 MB'})
 else if(e.status==='done'&&e.file.includes('onnx'))postMessage({status:'正在载入模型…'})
 }})
 let result=[]
 for(let [i,question] of ['这款产品适用于哪些用户和使用场景？','用户在没有这款产品时会遇到什么具体困难？','这款产品通过什么具体功能解决困难？','请描述产品外观、材质和操作方式。'].entries()){
 postMessage({status:'正在撰写「'+['产品背景','用户痛点','解决方法','产品形态'][i]+'」 · '+(i+1)+'/4'})
 const [out]=await model([{role:'system',content:'你是中文工业设计师。只写一句简明中文，沿用提供的设计，不额外发明功能，不写标题或序号。'},{role:'user',content:'产品创意：'+idea+'。参考草稿：'+base[i]+'。'+question}],{max_new_tokens:78,do_sample:false,return_full_text:false})
 const msg=out.generated_text
 const raw=(typeof msg==='string'?msg:msg.at(-1).content).trim().replace(/\*\*/g,'')
 const clean=raw.replace(/^产品名称[：:][^\n]*\n+/, '').replace(/^\d+[.、]\s*/, '').replace(/^(设计理念|解决困难|外观设计|产品背景|用户痛点|产品形态|解决方法)[：:]\s*/, '').trim()
 const finish=clean.indexOf('。',10)
 result.push(finish>9&&finish<90?clean.slice(0,finish+1):clean.length>10&&clean.length<90?clean:base[i])
 }
 postMessage({result})
 }catch{postMessage({error:true})}
}
