const designs=[
['台灯|夜灯|阅读灯|灯具|照明|灯',2,'光线微弱时，读书和起夜需要不同的亮度。','普通顶灯照亮整间屋子，容易干扰身边的人。','旋钮无级调光，轻按切换局部阅读和低亮夜灯模式。','半透明柔光罩、短支柱和带旋钮的防滑圆底座。'],
['水杯|保温杯|水瓶|杯子|喝水|水壶|杯',2,'忙起来时，人很容易忽略喝水间隔。','拿起杯子才发现水已经凉了，也记不清上次喝水的时间。','在杯盖上显示温度，通过柔光环提示饮水间隔，提杯后自动重置。','圆柱形双层杯身，配可拆洗密封盖与环形指示灯。'],
['机器人|机器狗|陪伴|智能玩具',1,'一个人在家时，日常事务之外也需要轻松的互动。','手机提醒容易被忽略，持续的语音播报又会打扰旁人。','轻触头部唤醒，用眼神和点头反馈当前任务，长按暂停提醒。','圆角机身配表情屏，两侧为可动短臂，底部设充电触点。'],
['戒指|手环|手表|腕带|可穿戴',1,'运动或通勤时，需要在双手忙碌的情况下获取提醒。','频繁掏手机不方便，声音提示又会打扰他人。','用不同节奏的振动区分事件，单击外壳即可确认。','贴肤的环形结构，顶部集成状态窗与触控区域。'],
['背包|书包|旅行包|行李箱|收纳包',4,'短途出行时，随身用品需要多次取放。','小物件容易沉到包底，翻找时还要先取出其他物品。','按取用频率划分分区，侧面快取袋和可替换隔板兼顾不同负载。','圆角立体包体、顶部提手、独立前袋和防泼水拉链。'],
['猫|狗|宠物|喂食',1,'主人短时间外出时，希望宠物仍能保持日常作息。','在外面难以了解家中情况，回家后也无法确认任务是否执行。','按计划执行日常照护任务，保留执行记录，异常时亮灯提醒。','可拆洗圆角外壳，正面设状态窗，底部为防滑托盘。'],
['相机|摄像|拍照|记录仪',3,'户外活动中的精彩瞬间往往转瞬即逝。','解锁手机、切换应用和对焦会让人错过拍摄时机。','实体按键唤醒并拍摄，长按录像，回家后按时间批量导出。','掌心大小的机身，正面突出镜头，顶部是防滑快门键。'],
['耳机|耳麦|助听',3,'通勤时需要在专注聆听和感知周围环境之间切换。','操作手机切换监听模式不便，耳垫磨损也影响舒适度。','耳侧拨键切换模式，常磨损的耳垫采用可替换设计。','轻量弧形头梁，两侧为带实体按键的包耳式耳罩。'],
['软件|小程序|平台|网站|app|应用',1,'用户需要在有限的时间里完成一项重复任务。','在多个页面之间来回切换，很容易遗漏必要步骤。','将常用操作集中在首页，保存上次进度，并在完成前列出待确认项。','移动端应用，首页展示当前任务，下方提供新建和历史记录入口。'],
['.',1,'使用者希望在日常场景中更轻松地完成这项任务。','现有流程需要分步操作，重复使用时还要重新确认状态。','将高频步骤合并成一次操作，提供明确的完成反馈，并允许随时中止。','首版采用模块化原型，主体保留操作区、状态指示和可替换的功能模块。']
]
const tones=['#3268dc','#ee8850','#36a493','#916cca','#e5b33c','#374456','#dbdeda','#ec6375']
function draft(idea){
 const k=designs.findIndex(d=>new RegExp(d[0],'i').test(idea)),d=designs[k]
 const shade=['蓝','橙','绿','紫','黄','黑','白','红'].findIndex(c=>idea.includes(c))
 const name=idea.replace(/^(想做|设计|开发|做)?(一个|一款|一种|一台)?/,'').replace(/[。！.!]$/,'')
 return {name:Array.from(name||idea).slice(0,30).join(''),cat:d[1],parts:['设计目标是「'+idea+'」。'+d[2],...d.slice(3)],art:[k,shade<0?Array.from(idea).reduce((s,c)=>s+c.charCodeAt(0),0)%tones.length:shade]}
}
function sketch([k,h]){
 const tone=tones[h]||tones[0]
 const rect=(x,y,w,g,r=12,c='url(#body)')=>`<rect x="${x}" y="${y}" width="${w}" height="${g}" rx="${r}" fill="${c}"/>`
 const dot=(x,y,r,c='#203042')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const dark='#233243',milk='#fcfaf5',screen=rect(148,86,104,62,26,dark)+rect(175,105,10,23,5,milk)+rect(215,105,10,23,5,milk)
 const shapes=[
 rect(191,100,18,120,8,dark)+rect(136,205,128,20,12)+dot(200,127,30,'#fff8ce')+'<path d="M94 134 Q100 43 200 43T306 134Z" fill="url(#body)"/>'+dot(232,214,6,milk),
 rect(146,66,108,163,23)+rect(146,44,108,38,13,dark)+rect(148,82,104,6,3,'#acf8fc')+dot(200,128,17,dark)+dot(200,128,6,milk),
 rect(145,141,110,84,36)+rect(115,157,27,55,14)+rect(258,157,27,55,14)+rect(115,55,170,108,48)+screen+dot(200,193,11,milk),
 '<ellipse cx="200" cy="136" rx="75" ry="88" fill="none" stroke="'+tone+'" stroke-width="22"/>'+rect(135,96,130,85,28,dark)+dot(200,138,29,tone)+dot(200,138,21,dark)+'<path d="M200 120v18l12 6" stroke="white" fill="none" stroke-width="4"/>',
 rect(166,33,68,45,16,dark)+rect(175,41,50,27,9,milk)+rect(120,57,160,173,35)+rect(132,136,136,83,25)+rect(142,152,116,4,2,dark)+rect(239,152,8,21,3,dark)+rect(180,92,40,16,4,milk),
 rect(129,51,142,160,33)+rect(112,186,176,43,21,dark)+rect(156,138,88,60,17,dark)+rect(141,181,118,39,20)+dot(200,93,17,dark)+dot(197,90,6,milk),
 rect(123,71,44,23,6,dark)+rect(78,84,244,130,28)+rect(97,106,35,18,7,milk)+dot(223,149,61,dark)+dot(223,149,49,'#526579')+dot(223,149,41,'#121d31')+dot(211,136,12,'#658592'),
 '<path d="M111 174V130a89 89 0 0 1 178 0v44" stroke="'+tone+'" stroke-width="20" fill="none"/>'+rect(93,126,60,99,29)+rect(138,134,27,84,14,dark)+rect(247,126,60,99,29)+rect(235,134,27,84,14,dark),
 rect(135,24,130,219,24,dark)+rect(142,32,116,203,20,milk)+rect(153,61,94,59,10)+[132,157,182].map(y=>rect(153,y,94,17,5,'#d7e2ed')).join('')+rect(185,40,30,6,3,dark),
 rect(93,64,214,145,48)+rect(109,80,182,113,35,dark)+dot(168,137,36,tone)+dot(168,137,25,dark)+rect(225,115,42,10,5,milk)+rect(225,137,28,7,3,tone)
 ]
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280"><defs><linearGradient id="body" x2="1" y2=".45"><stop stop-color="white"/><stop offset=".31" stop-color="${tone}"/><stop offset=".78" stop-color="${tone}"/><stop offset="1" stop-color="${tone}"/><stop offset="1" stop-color="#233243"/></linearGradient><pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#405670" opacity=".2"/></pattern></defs><rect width="400" height="280" fill="#f5f7fc"/><rect width="400" height="280" fill="${tone}" opacity=".13"/><rect width="400" height="280" fill="url(#dots)"/><ellipse cx="200" cy="234" rx="109" ry="8" fill="#273854" opacity=".1"/><g stroke="#1c314b" stroke-width="1.6">${shapes[k]||shapes[9]}</g></svg>`
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
}
