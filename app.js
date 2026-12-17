const $=s=>document.querySelector(s),dialog=$('dialog'),search=$('input'),sort=$('select')
const paths={search:'M17 17l5 5 M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0',plus:'M12 4v16M4 12h16',down:'M5 9l7 7 7-7',heart:'M12 21C9 18 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-7 10-10 13Z',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',close:'M5 5l14 14M5 19L19 5',star:'M12 2l3 6.5 7 1-5 5 1 7-6-3.4-6 3.4 1-7-5-5 7-1Z'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('i').forEach(el=>el.outerHTML=icon(el.dataset.icon))
const cats=['全部','智能科技','创意生活','数码影音','户外出行'], sections=['产品背景','用户痛点','解决方法','产品形态']
const data=[
['Momo 桌面陪伴机器人',1,'会回应你的情绪，也会提醒你适时休息。',128600,100000,826,18,
'居家办公时，独自面对屏幕的人很容易连续坐上几个小时。Momo 想在桌面上留一个能和人打招呼的小伙伴。',
'手机闹钟会打断会议，打开手机关掉提醒，又容易被消息吸引。一个人工作时，疲惫也很难被察觉。',
'轻拍头顶选择今天的心情，Momo 用眼神和动作回应。转动侧边旋钮设置专注时长，到点后它伸个懒腰，提示你一起活动。长按即可静音。',
'掌心大小的坐姿机器人，黄色圆角外壳、黑色表情屏和可动双臂。通过 USB-C 供电，基础互动无需手机。'],
['Hush 模块化降噪耳机',3,'耳罩、头梁和电池，都能单独换新。',76400,80000,325,12,
'通勤耳机几乎每天都在使用，软垫和电池往往先于发声单元老化。','耳罩开裂后佩戴闷热，电池续航缩短又很难自行更换。','将易损部件设计为独立模块。耳罩采用磁吸结构，头梁软垫可拆洗，电池仓用标准螺丝固定。','银色包耳式无线耳机，搭配米白色记忆海绵耳垫、实体降噪拨杆和可拆卸音频线。'],
['Pico 口袋数码相机',3,'拿起就拍，把街头的偶遇装进口袋。',58600,50000,412,9,
'散步时遇到有趣的光影，许多人只想随手拍一张照片。','手机通知打断取景，大相机携带麻烦，错过的瞬间很难再现。','用独立快门启动拍摄，转动拨轮切换三种预设色彩。回家再用数据线一次导出原片。','橘色卡片机身配定焦镜头、小型取景屏和防滑腕带，能放进外套口袋。'],
['Luma 蘑菇呼吸灯',2,'轻轻一旋，让卧室的光慢慢暗下来。',31800,50000,214,24,
'睡前阅读和夜间起身对亮度的要求不同，合住者也常有不同的作息。','开顶灯容易吵醒身边人，摸黑找手机调灯又很刺眼。','旋转底座旋钮调节亮度，按下进入渐暗模式。夜间再次触碰时从最低亮度亮起。','磨砂蘑菇形柔光罩搭配铝制底座，内置充电电池，可以从床头提到走廊。'],
['Nomad 随行咖啡机',4,'带上热水和咖啡粉，在营地压一杯浓缩。',46200,60000,173,16,
'喜欢露营的人想保留早晨喝浓缩咖啡的习惯。','传统设备占用背包空间，露营地也未必有稳定的电源。','注入自带的热水，用充电泵控制萃取。粉碗和接液杯可拆下冲洗，收纳时套在一起。','水壶大小的深绿圆柱机身，顶部为注水仓，底部留出放置透明小杯的空间。']]
const state=JSON.parse(localStorage.getItem('zaowu-v1')||'{"mine":[],"fav":[],"support":{}}'),save=()=>localStorage.setItem('zaowu-v1',JSON.stringify(state))
data.push(...state.mine)
let mode='all',cat=0,slide=0
const money=n=>'¥'+n.toLocaleString('en-US'),amount=i=>data[i][3]+(state.support[i]||0),count=i=>data[i][5]+Number(!!state.support[i]),percent=i=>Math.floor(amount(i)*100/data[i][4])
function hero(i){
slide=(i+3)%3
let j=[0,2,3][slide],d=data[j],el=$('#hero')
el.style.background=['#bfdef5','#fbc6aa','#dcc2dc'][slide]
el.innerHTML=`<img class="cover ${j?'other':'robot'}" src="${j}.webp" alt=""><div><span class="pill">${icon('star')}本周精选 · 概念示例</span><h1>${d[0]}</h1><p>${d[2]}</p><div class="stats"><div><strong>${money(amount(j))}</strong><span>意向金额</span></div><div><strong>${count(j)} 人</strong><span>支持人数</span></div><div><strong>${d[6]} 天</strong><span>剩余时间</span></div></div><button class="primary" onclick="detail(${j})">查看项目</button></div><div class="dots">${[0,1,2].map(k=>'<button aria-label="精选项目 '+(k+1)+'" class="'+(k===slide?'on':'')+'" onclick="hero('+k+')"></button>').join('')}</div><div class="controls"><button class="circle" aria-label="上一个" onclick="hero(slide-1)">${icon('left')}</button><button class="circle" aria-label="下一个" onclick="hero(slide+1)">${icon('right')}</button></div>`
}
function go(m){mode=m;search.value='';cat=0;sort.selectedIndex=0;render();scrollTo(0,0)}
function fav(i){if(state.fav.includes(i))state.fav=state.fav.filter(x=>x!==i);else state.fav.push(i);save();render()}
function photo(i){return '<div class="photo">'+(data[i][12]?'<img alt="产品概念示意图" src="'+sketch(data[i][12])+'">':i<5?'<img class="'+(i?'':'robotcard')+'" src="'+i+'.webp" alt="">':'<b>'+cats[data[i][1]]+' · 创意提案</b>')+'</div>'}
function render(){
let q=search.value.trim().toLowerCase(),f=mode==='fav'
$('#hero').hidden=f||!!q;hero(slide)
document.querySelectorAll('nav button').forEach((b,k)=>b.classList.toggle('active',k===+f))
$('#heading').textContent=f?'我的收藏':q?'搜索结果':'探索创意'
$('.tabs').innerHTML=cats.map((x,k)=>'<button class="'+(cat===k?'active':'')+'" onclick="cat='+k+';render()">'+x+'</button>').join('')
let ids=[...state.mine.map((_,k)=>k+5).reverse(),1,2,3,4,0].filter(i=>(!f||state.fav.includes(i))&&(!cat||data[i][1]===cat)&&data[i].some(x=>typeof x==='string'&&x.toLowerCase().includes(q)))
if(sort.selectedIndex)ids.sort([null,(a,b)=>count(b)-count(a),(a,b)=>b-a,(a,b)=>data[a][6]-data[b][6]][sort.selectedIndex])
$('#cards').innerHTML=ids.map(i=>{
let d=data[i],on=state.fav.includes(i)
return `<article>${photo(i)}<span class="tag">${cats[d[1]]}</span><button aria-label="${on?'取消收藏':'收藏'}${d[0]}" aria-pressed="${on}" class="circle ${on?'marked':''}" onclick="fav(${i})">${icon('heart')}</button><h3><button onclick="detail(${i})">${d[0]}</button></h3><p>${d[2]}</p><progress value="${amount(i)}" max="${d[4]}"></progress><small class="row"><span>意向 ${money(amount(i))} <b>${percent(i)}%</b></span>剩余 ${d[6]} 天</small></article>`
}).join('')||'<div class="empty">'+(f&&!state.fav.length?'点击项目上的爱心，将喜欢的创意收藏到这里。':'没有匹配的创意')+'<button class="primary" onclick="go(\'all\')">查看全部创意</button></div>'
}
search.oninput=sort.onchange=render
function show(title,body){
dialog.innerHTML='<div class="row"><h2>'+title+'</h2><button aria-label="关闭" class="circle" onclick="dialog.close()">'+icon('close')+'</button></div>'+body
if(!dialog.open)dialog.showModal()
dialog.scrollTop=0
}
function detail(i){
let d=data[i]
show(d[0],`<small>${cats[d[1]]} · ${i<5?'概念示例':'我的创意'} · 剩余 ${d[6]} 天</small>${photo(i)}<div class="row"><b>意向 ${money(amount(i))}</b><small>目标 ${money(d[4])} · ${count(i)} 人支持</small></div><progress max="${d[4]}" value="${amount(i)}"></progress>${sections.map((t,k)=>'<h3>'+t+'</h3><p>'+d[k+7]+'</p>').join('')}<button class="primary" onclick="pledge(${i})">${state.support[i]?'已意向支持 '+money(state.support[i])+' · 修改':'意向支持'}</button>`)
}
function pledge(i){
show('意向支持',`<h3>${data[i][0]}</h3><form><label>支持金额（元）<input type="number" min="1" max="1000000" required value="${state.support[i]||99}"></label><small>仅在此浏览器记录支持意向，不会扣款或产生订单。</small><button class="primary">确认意向</button></form>${state.support[i]?'<button style="margin:16px auto" onclick="update('+i+',0)">撤回支持</button>':''}`)
$('form').onsubmit=e=>{e.preventDefault();update(i,+$('form input').value)}
}
function update(i,v){state.support[i]=v;save();render();detail(i)}
function createIdea(proposal){
show(proposal?'编辑创意提案':'发起创意',`<small>本机保存，默认展示期为 30 天。请勿填写敏感信息。</small><form><label>产品名称<input required maxlength="32" pattern=".*\\S.*"></label><label>产品分类<select>${cats.slice(1).map(x=>'<option>'+x+'</option>').join('')}</select></label><label>众筹目标（元）<input type="number" required min="1" max="100000000"></label>${sections.map((x,k)=>'<label>'+x+'<textarea required maxlength="1000" placeholder="'+['谁在什么场景下需要它？','现有做法最麻烦的地方是什么？','产品如何解决这个问题？','它长什么样，具体怎么用？'][k]+'"></textarea></label>').join('')}<button class="primary">保存到本机并查看</button></form>`)
if(proposal){
const form=$('form'),fields=form.elements
fields[0].value=proposal.name
fields[1].selectedIndex=proposal.cat-1
fields[2].value=10000
proposal.parts.forEach((part,i)=>fields[3+i].value=part.slice(0,1000))
form.insertAdjacentHTML('beforebegin',`<p id="notice"></p><img class="art" alt="产品概念示意图"><div class="artbar"><select aria-label="示意图类型">${['台灯','水杯','机器人','穿戴设备','背包','宠物设备','相机','耳机','应用','通用原型'].map(x=>'<option>'+x+'</option>').join('')}</select><button>换个配色</button><a download="concept.svg">下载示意图</a></div><small>概念示意图可调整。筹资目标为预填值，请按实际预算修改。</small>`)
$('#notice').textContent=proposal.note
const draw=()=>$('.artbar a').href=$('.art').src=sketch(proposal.art)
$('.artbar select').selectedIndex=proposal.art[0]
$('.artbar select').onchange=e=>{proposal.art[0]=e.target.selectedIndex;draw()}
$('.artbar button').onclick=()=>{proposal.art[1]=(proposal.art[1]+1)%tones.length;draw()}
draw()
}
$('form').onsubmit=e=>{
e.preventDefault()
const fields=Array.from(e.target.elements).slice(0,7)
for(let el of fields)if(!el.value.trim()){el.value='';el.reportValidity();return}
let [name,,goal,...desc]=fields.map(x=>x.value.trim().replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'))
let d=[name,fields[1].selectedIndex+1,desc[2],0,+goal,0,30,...desc,Date.now(),proposal?.art||null]
state.mine.push(d);data.push(d);save();go('all');detail(data.length-1)
}}
state.mine.forEach(d=>d[6]=Math.max(0,30-Math.floor((Date.now()-d[11])/86400000)))
render()
let engine
function studio(){
show('一句话生成创意',`<div class="studio"><p>说说你想为谁做什么产品，解决什么问题。</p><textarea maxlength="180" aria-label="产品想法" placeholder="例如，给经常忘记喝水的上班族做一款会发光提醒的水杯"></textarea><div class="row"><button>阅读台灯</button><button>陪伴机器人</button><button>通勤背包</button></div><button class="primary" id="generate">AI 生成提案和示意图</button><small>首次使用需从 Hugging Face 下载约 520 MB 的 Qwen 中文模型，建议使用电脑和 Wi-Fi。文案在本机生成，概念图按产品类型绘制。</small><p role="status" id="notice"></p><button class="plain" id="instant">快速套用模板和示意图</button><button class="plain" id="manual">手动填写创意</button></div>`)
const box=$('.studio textarea'),status=$('#notice'),ai=$('#generate')
let busy=false,timer
const stop=()=>{clearTimeout(timer);if(busy){engine?.terminate();engine=null;busy=false}}
dialog.onclose=stop
function finish(p){clearTimeout(timer);busy=false;dialog.onclose=null;createIdea(p)}
$('.studio .row').querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{box.value=['为夜间读书的人设计一款可折叠蓝色台灯','给独居老人做一个能提醒日程的橙色陪伴机器人','为骑行通勤者设计能单手取水的绿色背包'][k];box.focus()})
$('#manual').onclick=()=>{stop();createIdea()}
function read(){
 const idea=box.value.trim()
 if(idea.length<2){status.textContent='请先描述你的产品想法。';box.focus();return}
 return idea
}
$('#instant').onclick=()=>{const idea=read();if(idea){stop();finish({...draft(idea),note:'已套用本地模板，请按你的想法调整四段内容。'})}}
ai.onclick=()=>{
 if(busy){stop();unlock('已停止生成，想法仍然保留。');return}
 const idea=read();if(!idea)return
 const p=draft(idea)
 function unlock(msg){
 status.textContent=msg;ai.textContent='AI 生成提案和示意图'
 box.disabled=false;$('.studio .row').hidden=false
 }
 function fail(){stop();unlock('本机模型未能完成生成，请检查网络或内存后重试，也可以使用下方快速模板。')}
 busy=true;box.disabled=true;$('.studio .row').hidden=true;ai.textContent='停止生成';status.textContent='正在准备本地模型…'
 const watchdog=()=>{clearTimeout(timer);timer=setTimeout(fail,180000)}
 watchdog()
 try{
 engine??=new Worker('./writer.js',{type:'module'})
 engine.onerror=fail
 engine.onmessage=({data})=>{
 if(!busy)return
 if(data.error)return fail()
 if(data.status){status.textContent=data.status;watchdog();return}
 const changed=data.result.filter((v,i)=>v!==p.parts[i]).length
 if(!changed)return fail()
 p.parts=data.result
 p.note='本机 AI 已撰写 '+changed+' 段'+(changed<4?'，其余为模板':'')+'。请核对内容后保存。'
 finish(p)
 }
 engine.postMessage({idea,base:p.parts})
 }catch{fail()}
}
}
