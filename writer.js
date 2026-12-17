import {env,pipeline} from './engine/transformers.min.js'
env.allowLocalModels=false
env.backends.onnx.wasm.wasmPaths=new URL('./engine/',self.location.href).href
env.backends.onnx.wasm.numThreads=1
let model
self.onmessage=async ({data:{idea,base}})=>{
 try{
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
