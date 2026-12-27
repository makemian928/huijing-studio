"use strict";
const themes = [
 {id:'harbor',name:'雾海鎏金',type:'海岸悬疑',layout:'classic',r:/雾|海|港|灯塔|沉船|谎言|案|调查|悬疑|detective|sea\b|light|mystery|ocean|harbor/i,base:['信任','灯油','线索']},
 {id:'orbit',name:'星环信号',type:'星际探索',layout:'band',r:/星际|星舰|信号|科技|机甲|末日|宇宙|赛博|太空|星球|空间站|舱|轨道|科幻|机器人|space|orbit|sci.fi|cyber|starship|planet/i,base:['氧气','能量','信号']},
 {id:'ink',name:'朱砂远山',type:'东方武侠',layout:'left',r:/剑|江湖|武林|侠|古风|宫廷|长安|修仙|仙侠|仙门|内力|朝堂|仗剑|宗门|妖|wuxia|xianxia|sword|dynasty/i,base:['内力','声望','剑意']}
];
const layouts=[['classic','底部对白'],['left','侧边叙事'],['band','横向状态']];
const samples=[
 {title:'雾港来信',genre:'海岸悬疑',location:'北岬灯塔',time:'日落前',speaker:'林汐',role:'守塔人',
 description:'海雾封港，失踪七年的邮船送来了一封明天的信。根据信任变化收集线索。',
 text:'你听见了吗？那艘船每晚都会按时鸣笛。可七年前，\n我亲眼看着它沉进了海里。',
 stats:{信任:42,灯油:78,线索:'2/8'},
 choices:[{label:'递给她那封信',effect:[12,-4,1],reply:'她把信纸举到灯下。盐渍慢慢化开，露出了一行小字。「天黑前，别让灯塔亮起来。」',options:['熄掉灯火','继续守灯'],ends:['海面暗了下去。星光之下，一条从未有人见过的石阶浮出水面，通向那艘船。','光束扫过甲板，照见了七年前的你。那人抬手，正把这封信递给邮差。']},
 {label:'询问沉船的位置',effect:[-3,-6,2],reply:'她指向灯光照不到的地方。「那片礁石在海图上不存在。你确定还要去吗？」',options:['划船去礁石','展开旧海图'],ends:['木桨触到礁石的瞬间，整座灯塔沉入倒影。你终于听清了水下的求救声。','两张地图重叠，空白处竟是家乡的轮廓。林汐一直守着回去的路。']}]},
 {title:'零点航标',genre:'星际探索',location:'静海空间站',time:'舱时 03:17',speaker:'黎珂',role:'轨道工程师',
 description:'失联空间站收到来自未来的航标。选择回收黑匣或发送信号。',text:'这段求救信号，用的是我们的呼号。\n但它的发送时间，在三小时之后。',stats:{氧气:69,能量:43,信号:'4/6'},
 choices:[{label:'回放原始信号',effect:[-6,-8,1],reply:'「把速度调慢十倍。」杂音里藏着一句话，请不要对接。舱外的引导灯却全亮了。',options:['关闭引导灯','启动手动对接'],ends:['站体掠过舷窗，你避开了一场还没有发生的撞击。','舱门打开，另一位黎珂递来一只还在录音的黑匣。']},
 {label:'切断自动导航',effect:[-5,16,-1],reply:'惯性接管一切。黑暗中，环形站背后露出第二颗太阳。',options:['记录坐标','朝向光源'],ends:['你留下坐标，三小时后它们被送回零点。','那不是太阳。数万艘小船开着灯，在等一条回家的航线。']}]},
 {title:'松下闻笛',genre:'东方武侠',location:'栖霞山',time:'霜降 · 申时',speaker:'顾遥',role:'行剑客',
 description:'一支失传的笛曲牵出江湖旧案。以声望与剑意决定行动。',
 text:'你师父临行前留了半阕曲，说是有人能接上最后三音，我便得随他下山。',stats:{内力:86,声望:56,剑意:'3/9'},
 choices:[{label:'敲剑应和',effect:[-8,12,2],reply:'剑吟未歇，满山松涛忽止。「是了。可你只学了曲子，没听懂他的叮嘱。」',options:['收剑行礼','请他解曲'],ends:['他笑了。你们并肩走过石桥，身后万山复响。','「山外有人等你，不要回头。」说罢他把竹笛系在你的剑上。']},
 {label:'请他再奏一次',effect:[4,3,1],reply:'他摇头，却把笛子递了过来。笛身最后一个音孔被一张薄纸封住。',options:['揭开薄纸','连纸吹奏'],ends:['纸上是一幅雪夜归山的地图，落款是你自己的名字。','气息受阻，音色却恰如那年冬夜。原来曲子的最后三音，是留白。']}]}
];
const copy=o=>JSON.parse(JSON.stringify(o));
const limit=(v,a,b)=>Math.min(b,Math.max(a,v));
const str=(v,f='',n=100)=>['string','number'].includes(typeof v)&&String(v).trim()?String(v).trim().slice(0,n):f;
const parseNum=(v,f)=>v!==null&&v!==''&&Number.isFinite(Number(v))?limit(Number(v),-999999999,999999999):f;
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function cleanStat(label,raw,k){
 const obj=raw&&typeof raw==='object'?raw:{value:raw};
 let value=obj.value??obj.current??obj.数值??obj.val??0, max=obj.max??obj.最大值??100;
 if(typeof value==='string'&&value.includes('/'))[value,max]=value.split('/');
 const name=str(obj.name??obj.label??obj.名称,str(label,'属性'+(k+1)),40);
 return {name,value:parseNum(String(value).replace('%',''),0),max:Math.max(.01,parseNum(max,100))};
}
function analyze(raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('请使用 JSON 对象，例如 { "title": "我的故事", "text": "你好" }。');
 const d=raw.data&&typeof raw.data==='object'&&!Array.isArray(raw.data)?raw.data:raw;
 const person=d.characters?.[0]||d.角色?.[0]||d.character||{};
 const words=[d.title,d.genre,d.name,d.scenario,d.description,d.background,d.world,d.text,d.first_mes,d.标题,d.世界观,d.题材,d.简介,d.开场白,d.setting,d.背景,d.location,person.name].map(v=>str(v,'',3000)).join(' ').replace(/\s+/g,' ').trim();
 if(!words&&!d.speaker&&!d.dialogue&&!d.名称&&!d.作品名&&!d.对白&&!d.对话&&!d.stats&&!d.状态&&!d.状态栏)throw Error('没有找到故事字段。请至少提供 title、name、description、first_mes、text、stats 或对应中文字段。');
 const scores=themes.map(t=>(words.match(new RegExp(t.r.source,'ig'))||[]).length);
 const best=themes[scores.indexOf(Math.max(...scores))];
 const style=themes.find(t=>t.id===d.theme)||best;
 const type=str(d.genre??d.题材,Math.max(...scores)>0?best.type:'互动叙事',22);
 const defaults=/魔法|学院|校园|青春|现代|恋爱|都市/i.test(words)?(/魔法/.test(words)?['魔力','体力','经验']:['好感','心情','精力']):Math.max(...scores)?best.base:['信任','体力','进度'];
 const stats=d.stats??d.status??d.attributes??d.状态栏??d.状态??d.属性??person.stats;
 let meters=Array.isArray(stats)?stats.slice(0,6).map((v,i)=>cleanStat(null,v,i)):stats&&typeof stats==='object'?Object.entries(stats).slice(0,6).map(([key,val],i)=>cleanStat(key,val,i)):[];
 if(!meters.length)meters=defaults.map((name,i)=>cleanStat(name,[61,85,35][i],i));
 const dialogue=d.dialogue??d.对话??d.对白;
 const first=Array.isArray(dialogue)?dialogue[0]:dialogue;
 const speaker=str(d.speaker??d.说话人??d.角色名??first?.speaker??person.name??d.name??d.姓名??d.角色??d.character,'旁白',60);
 let text=str(d.text??d.first_mes??d.开场白??d.台词??first?.text??first?.content??first,str(d.scenario??d.场景??d.description??d.简介??d.世界观,'故事从这里开始。',1800),2000).replace(/\{\{char\}\}/gi,()=>speaker).replace(/\{\{user\}\}/gi,'旅人');
 let src=d.choices??d.options??d.选项??first?.choices;
 let choices=Array.isArray(src)?src.slice(0,4).map((v,i)=>{
   const opts=Array.isArray(v?.options)?v.options.slice(0,4).map(x=>str(x,'继续')):[];
   return {label:str(v?.label??v?.text??v?.标题??v,'选择 '+(i+1),140),reply:str(v?.reply??v?.result??v?.回复,'',1500),effect:Array.isArray(v?.effect)?v.effect.slice(0,6).map(x=>parseNum(x,0)):[],options:opts,ends:opts.map((_,n)=>str(v?.ends?.[n],'这一幕到此结束。',1500))};
 }):[];
 if(!choices.length)choices=[{label:'继续阅读',reply:str(Array.isArray(dialogue)?dialogue[1]?.text??dialogue[1]:d.scenario,'本段预览结束。可以在作品 JSON 中补充选项与回应。',1500),effect:[],options:[]}];
 const hex=v=>/^#[a-f0-9]{6}$/i.test(v)?v:'';
 const isProject=d.editor==='huijing/1';
 return {
   title:str(d.title??d.标题??d.作品名??d.name??d.名称,'无题故事',80),genre:type,description:str(d.description??d.简介??d.世界观??d.scenario,'',1000),
   location:str(d.location??d.place??d.地点??d.场景,'序章',90),time:str(d.time??d.时间,'初见',55),
   speaker,role:str(d.role??d.身份??person.role??d.职业,'',50),text,choices,stats:meters,
   theme:style.id,preferred:best.id,layout:layouts.some(x=>x[0]===d.layout)?d.layout:style.layout,
   titleColor:isProject?hex(d.titleColor):'',speechColor:isProject?hex(d.speechColor):'',nameColor:isProject?hex(d.nameColor):'',
   fontSize:isProject&&d.fontSize?limit(parseNum(d.fontSize,18),14,34):0,
   alpha:isProject&&d.alpha?limit(parseNum(d.alpha,.88),.35,1):0,
   round:isProject&&d.round!==null&&d.round!==undefined?limit(parseNum(d.round,3),0,32):null,
   showStatus:isProject?d.showStatus!==false:true,showRole:isProject?d.showRole!==false:true,showTitle:isProject?d.showTitle!==false:true,
   align:isProject&&['left','center','right'].includes(d.align)?d.align:'left',art:''
 };
}
function themeChange(v,id){
 v.theme=id;v.layout=themes.find(t=>t.id===id).layout;
 for(const k of ['nameColor','speechColor','titleColor'])v[k]='';
 v.alpha=0;v.round=null;
}
const palette={'金':'#ffd184','黄':'#ffe78b','白':'#ffffff','黑':'#181619','红':'#ff8880','朱砂':'#c34430','蓝':'#8cc7ff','粉':'#ffadce','青':'#68e0d3','绿':'#9be5a7','紫':'#ceaeff','橙':'#ffad6a'};
const examples=v=>[
 ['布局',['把状态栏移到底部','改成侧边叙事','恢复底部对白']],
 ['文字',['标题改为月落之前','角色名改为阿宁','身份改为旅人','地点改为无名岛','时间改为午夜','对白改为我一直在等你。','第一个选项改为翻开日记']],
 ['样式',['对白字号改为22','对白居中','对白框不透明度90%','选项圆角设为18','角色名改成金色','标题颜色改为#91DFD0','对白颜色改为白色']],
 ['显隐与数值',['隐藏身份','显示身份','隐藏状态栏','显示状态栏',v.stats[0].name+'改为79','第1项数值改为35/80']],
 ['版本',['撤回','重做']]
];
function interpret(s,v){
 const q=s.trim().replace(/[！!？?]$/,'').replace(/^(请|帮我|把|将|让|麻烦|给我|\s)+/g,'');
 const num=q.match(/-?\d+(\.\d+)?/);
 const val=num?Number(num[0]):null;
 const color=q.match(/#[0-9a-fA-F]{6}\b/)?.[0]||palette[q.match(/(朱砂|[红金黄白黑蓝粉青绿紫橙])色?$/)?.[1]];
 const swap=q.match(/(?:修改为|设置为|改成|换成|变成|改为|设为|调整为|调整到|改到|改名为|替换为|改一下为|变为|[：:=])\s*(.+)$/s);
 const payload=swap?.[1]?.trim().replace(/^[“「『"](.+)[”」』"]$/s,'$1');
 const set=(path,x)=>{v[path]=x;return path};
 const named=v.stats.findIndex(k=>q.startsWith(k.name));
 const n=/第([一二三四五六123456])(?:个|项|条)?/.exec(q)?.[1];
 const index=n?(/[1-6]/.test(n)?Number(n)-1:'一二三四五六'.indexOf(n)):-1;
 if(named>=0||(index>=0&&/属性|状态|数值/.test(q))){
   let i=named>=0?named:index;
   if(!v.stats[i])throw Error('当前没有这一项状态。');
   let delta=q.slice(named>=0?v.stats[i].name.length:q.indexOf(n)+1).match(/(-?\d+(?:\.\d+)?)\s*(?:\/\s*(\d+(?:\.\d+)?))?/);
   if(!delta)throw Error('请附上数值，例如「'+v.stats[i].name+'改为76」。');
   let target=Number(delta[1]);
   if(/增加|提高|加上|加\d/.test(q))target+=v.stats[i].value;
   if(/减少|降低|减去|减\d/.test(q))target=v.stats[i].value-target;
   v.stats[i].value=parseNum(target,0);if(delta[2]&&Number(delta[2])>0)v.stats[i].max=parseNum(delta[2],100);
   return '状态 · '+v.stats[i].name;
 }
 if(index>=0&&/选项|选择|按钮/.test(q)&&payload){if(!v.choices[index])throw Error('这个选项不存在。');v.choices[index].label=payload.slice(0,140);return '选项 '+(index+1)}
 if(/^(隐藏|关掉|关闭|不要|移除|去掉|显示|恢复显示|展示|开启|打开)/.test(q)||/(隐藏|显示)$/.test(q)){
   const on=!/隐藏|关掉|关闭|不要|移除|去掉/.test(q);
   if(/状态|属性|数值/.test(q))return set('showStatus',on);
   if(/身份|称谓|职业/.test(q))return set('showRole',on);
   if(/标题|题目/.test(q))return set('showTitle',on);
 }
 if(/^(布局|改成|切到|切换|恢复|状态栏|属性栏|对白框|对话框|使用|底部对白|横向状态|侧边叙事|改为)/.test(q)){
   if(/侧边|左侧|左边|双栏|靠左侧/.test(q))return set('layout','left');
   if(/底部对白|底部对话|右上|上方|经典|顶部|对白框.*(下方|底部)/.test(q))return set('layout','classic');
   if(/横向|底部|下方|最下/.test(q))return set('layout','band');
 }
 if(/主题|风格|切到|切换/.test(q)){
   const id=themes.find(t=>q.includes(t.name)||q.includes(t.name.slice(0,2)));
   if(id){themeChange(v,id.id);return '主题'}
 }
 if(/^(对白框|对话框|对话面板|背景|面板|对白|对话)?(的|更|再|稍微|有点)?(不透明度|透明|背景透明|调亮|调暗|不透明|更透明)/.test(q)){
   if(val===null&&!/再|更|一点|一些/.test(q))throw Error('请指定不透明度，例如「对白框不透明度85%」。');
   const x=val===null?(v.alpha||.86)+(/不透明|调暗/.test(q)?.08:-.08):(/不透明/.test(q)?val/100:1-val/100);
   return set('alpha',limit(x,.35,1))
 }
 if(/^(选项|按钮|选项按钮|选择按钮)?的?圆角/.test(q)&&val!==null)return set('round',limit(val,0,32));
 if(/^(对白|对话|台词|正文|文字)?的?(字号|字体|文字|字大|字小|大一点|小一点|再大|再小|放大|缩小)/.test(q)&&!color){
   let size=val??((v.fontSize||18)+(/大|加/.test(q)?2:-2));return set('fontSize',limit(size,14,34))
 }
 if(/^(对白|对话|台词|正文|文字)(文字|内容|改为|改成|向)?(居中|靠左|左对齐|靠右|右对齐)/.test(q))return set('align',/居中/.test(q)?'center':/右/.test(q)?'right':'left');
 const f=[['title',/^(书名|标题|作品名|题目)/],['speaker',/^(角色名|说话人|角色姓名|姓名|名字|人物名|角色|人名)/],['role',/^(身份|职业|称谓)/],['location',/^(地点|位置|场景名)/],['time',/^(时间|时刻)/],['text',/^(对白|对话|正文|台词|文案)/]].find(([,r])=>r.test(q))?.[0];
 if(f&&color&&(!payload||payload.length<=8||/颜色|色彩/.test(q))&&['title','speaker','text'].includes(f))return set(f==='speaker'?'nameColor':f==='text'?'speechColor':'titleColor',color);
 if(f&&payload&&!/颜色|色彩/.test(q.split(/改为|改成|设为/)[0]))return set(f,payload.slice(0,f==='text'?1500:70));
 throw Error('没有找到可安全修改的字段，画面保留原样。请从「指令示例」选择一条再调整。');
}
const labels={title:'标题',speaker:'角色名',location:'地点',time:'时间',role:'身份',text:'对白',titleColor:'标题颜色',speechColor:'对白颜色',nameColor:'角色名颜色',fontSize:'对白字号',alpha:'对白框不透明度',round:'选项圆角',showRole:'身份显示',showStatus:'状态栏显示',showTitle:'标题显示',align:'对白对齐',layout:'布局',theme:'主题',stats:'状态数据',choices:'选项',art:'场景插画'};
function deltaPaths(a,b){
 let changes=[];
 for(const k of Object.keys(b)){
   if(JSON.stringify(a[k])===JSON.stringify(b[k]))continue;
   if(k==='stats'&&a.stats.length===b.stats.length){
    b.stats.forEach((s,i)=>{for(const m of ['name','max','value'])if(s[m]!==a.stats[i][m])changes.push('stats['+i+'].'+m)});
   }else if(k==='choices'&&a.choices.length===b.choices.length){
    b.choices.forEach((s,i)=>{if(JSON.stringify(s)!==JSON.stringify(a.choices[i]))changes.push('choices['+i+']')});
   }else changes.push(k);
 }
 return changes
}
