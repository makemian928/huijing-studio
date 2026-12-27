"use strict";
const $=id=>document.getElementById(id), all=(s,root=document)=>Array.from(root.querySelectorAll(s));
const paths={
 down:'M6 9l6 6 6-6',file:'M14 2H5a1 1 0 00-1 1v18a1 1 0 001 1h14a1 1 0 001-1V8z M14 2v6h6 M12 11v7m-3-4 3-3 3 3',undo:'M4 5v6h6 M4 11l4-4a7 7 0 111 12',redo:'M20 5v6h-6 M20 11l-4-4a7 7 0 10-1 12',clock:'M3 6v5h5M3 11a9 9 0 11 2 7M12 7v5l4 2',
 save:'M4 15v5h16v-5M12 3v12m-5-5 5 5 5-5',play:'M6 4v16l13-8z',compare:'M12 2v20M9 4H4a1 1 0 00-1 1v14a1 1 0 001 1h5M15 4h4a2 2 0 012 2v1m0 4v2m0 4v1a2 2 0 01-2 2h-4',
 screen:'M4 4h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M12 17v4M8 21h8',phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 18h2',
 expand:'M3 9V4h5M16 4h5v5m0 6v5h-5M8 20H3v-5',shrink:'M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6',close:'M5 5l14 14M19 5 5 19',
 book:'M2 5q4-2 10 1 6-3 10-1v15q-4-2-10 0-6-2-10 0zM12 6v14',eye:'M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 11-6 0 3 3 0 016 0',
 spark:'M10 3q.8 8.2 8 9-7.2.8-8 9-.8-8.2-8-9 7.2-.8 8-9zM19 2v6M16 5h6M19 17v4M17 19h4',
 help:'M22 12a10 10 0 11-20 0 10 10 0 0120 0M9 9a3 3 0 116 0c0 2-3 2-3 5M12 17h.01',image:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M3 17l6-6 5 5 3-3 4 4M17 8a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0',
 sliders:'M3 7h5m4 0h9m-18 10h9m4 0h5M12 7a2 2 0 11-4 0 2 2 0 014 0M16 17a2 2 0 11-4 0 2 2 0 014 0',prompt:'M4 5h16v12H9l-5 4zM8 9h8M8 13h5',wand:'M3 18l13-13 3 3L6 21zM12 9l3 3M6 2v6M3 5h6M19 14v6M16 17h6',tick:'M4 12l5 5L20 6',
 heart:'M12 21L3.8 13A5.8 5.8 0 0112 5 5.8 5.8 0 0120.2 13z',drop:'M12 2C9 7 5 10 5 14a7 7 0 0014 0c0-4-4-7-7-12zM8 14q0 3 3 4',gem:'M12 2l9 10-9 10L3 12zM12 8l3 4-3 4-3-4z',
 mail:'M2 5h20v14H2zM2 5l10 8L22 5',compass:'M22 12a10 10 0 11-20 0 10 10 0 0120 0M17 7l-3 7-7 3 3-7z',bolt:'M14 2L5 14h6l-1 8 9-12h-6z',signal:'M3 20v-3M9 20v-8M15 20V7M21 20V2',restart:'M4 10a8 8 0 111 6M4 4v6h6'
};
const icon=k=>`<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]||paths.gem}"/></svg>`;
all('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i));
const crests={
 harbor:'<circle cx="32" cy="32" r="23"/><circle cx="32" cy="32" r="28" stroke-dasharray="1 4"/><path d="M32 1l5 26 26 5-26 5-5 26-5-26L1 32l26-5Z" fill="currentColor" fill-opacity=".24"/><path d="M32 2v60M2 32h60M13 13l38 38M51 13L13 51"/><circle cx="32" cy="32" r="6" fill="currentColor"/>',
 orbit:'<circle cx="32" cy="32" r="18"/><circle cx="32" cy="32" r="11"/><ellipse cx="32" cy="32" rx="33" ry="8" transform="rotate(-35 32 32)"/><circle cx="43" cy="9" r="3" fill="currentColor"/><path d="M32 0v16M32 48v16M0 32h12M52 32h12"/>',
 ink:'<circle cx="32" cy="32" r="25" stroke-width="2"/><path d="M3 44l14-14 6 4L36 13l23 30-18-12-4 7-12-2-13 9ZM14 49q18-4 35 0M24 53h14"/><circle cx="21" cy="21" r="5" fill="currentColor"/>'
};
const mini=(i)=>`<svg viewBox="0 0 46 30" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><rect width="44" height="28" x="1" y="1" rx="3"/><path d="M6 6h10"/>${['<path d="M33 6h7m-7 4h7"/><rect fill="currentColor" opacity=".55" x="5" y="17" width="36" height="8" rx="1"/>','<path d="M34 6h6m-6 4h6"/><rect fill="currentColor" opacity=".55" x="5" y="10" width="14" height="15" rx="1"/>','<path d="M5 24h9m5 0h8m5 0h9"/><rect fill="currentColor" opacity=".55" x="5" y="11" width="36" height="8" rx="1"/>'][i]}</svg>`;
const artPaths={harbor:'harbor.webp',orbit:'orbit.webp',ink:'ink.webp'};
const artCache=new Map();
let timeline=[{data:analyze(samples[0]),title:'打开《雾港来信》',keys:[],log:[]}],at=0,comparing=false,playing=false,trial=null,trialLog=[],activeTip=0,delay;
const current=()=>timeline[at].data;
const scene=()=>playing?trial:comparing?timeline[at-1].data:current();
function notify(msg){clearTimeout(delay);$('toast').textContent=msg;$('toast').hidden=false;delay=setTimeout(()=>$('toast').hidden=true,2800)}
function change(title,mutator,log,kind='edit'){
 const data=copy(current());
 const note=mutator(data);
 const keys=deltaPaths(current(),data);
 if(!keys.length&&kind!=='story'&&kind!=='import'){notify('画面已经是这个设置');return false}
 comparing=false;timeline.splice(at+1);
 timeline.push({title,data,keys,kind,note:typeof note==='string'?note:null,log:log??timeline[at].log});
 if(timeline.length>61)timeline.shift();
 at=timeline.length-1;render(true);
 return true;
}
function jump(i){
 if(playing||i<0||i>=timeline.length)return;
 comparing=false;at=i;render(true);notify(timeline[i].title);
}
function apply(s){
 let q=s.trim();if(!q)return;
 if(/^(撤回|撤销|上一步|回退|undo)$/i.test(q)){jump(at-1);return}
 if(/^(重做|下一步|redo)$/i.test(q)){jump(at+1);return}
 try{change(q,v=>interpret(q,v));$('prompt').value='';$('scope').textContent='一次调整一处，可撤回';}
 catch(e){message(q,e.message);$('scope').textContent='请参考指令示例'}
}
function message(q,desc){
 const item=document.createElement('div');item.className='message';
 item.innerHTML=`<div class="note">${esc(q)}</div><div class="entry">${icon('help')}<span>${esc(desc)}</span></div>`;
 $('changes').append(item);$('scrollpane').scrollTop=$('scrollpane').scrollHeight;
}
function steps(v){
 return v.choices.length?v.choices:[{label:'重新开始',restart:true}];
}
function choose(i){
 if(comparing)return;
 const v=scene(),c=steps(v)[i];
 if(!c)return;
 if(c.restart){
  if(playing){trial=copy(current());trialLog=[];paint(trial);return}
  let start=at;while(start>0&&timeline[start].log.length)start--;jump(start);return;
 }
 const log=[...(playing?trialLog:timeline[at].log),{speaker:v.speaker,text:v.text,answer:c.label}];
 const advance=data=>{
  data.text=c.reply||'分支预览结束。可在 JSON 的 reply 字段里为选项写入对应的下一句。';
  data.choices=(c.options||[]).map((label,n)=>({label,reply:c.ends[n],effect:[],options:[]}));
  for(const [j,stat] of data.stats.entries())if(c.effect?.[j])stat.value=limit(stat.value+c.effect[j],0,stat.max);
 };
 if(playing){advance(trial);trialLog=log;paint(trial)}
 else change('选择「'+c.label+'」',advance,log,'story');
}

const statIcon=(name,i)=>/信任|好感|心情|生命/.test(name)?'heart':/油|氧|体力/.test(name)?'drop':/能量|内力|电/.test(name)?'bolt':/信号/.test(name)?'signal':/线索|进度/.test(name)?'compass':['gem','bolt','compass'][i%3];
function putHTML(el,html){if(el._last!==html){el.innerHTML=html;el._last=html}}
function putText(id,x){if($(id).textContent!==x)$(id).textContent=x}
function paint(v){
 const stage=$('stage');
 stage.classList.remove('clean');$('reveal').hidden=true;
 stage.dataset.theme=v.theme;stage.dataset.layout=v.layout;
 for(const [name,x] of [['--alpha',v.alpha||''],['--choiceR',v.round===null?'':v.round+'px'],['--font',v.fontSize?v.fontSize+'px':'']])stage.style.setProperty(name,x);
 const img=artCache.get(v.art)||artPaths[v.theme];
 if($('art').getAttribute('src')!==img)$('art').src=img;
 $('storyhead').hidden=!v.showTitle;
 putHTML($('storyhead'),`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">${crests[v.theme]}</svg><div><h2 title="${esc(v.title)}" style="color:${v.titleColor||'inherit'}">${esc(v.title)}</h2><p><span title="${esc(v.location)}">${esc(v.location)}</span><i></i><span title="${esc(v.time)}">${esc(v.time)}</span></p></div>`);
 $('meters').hidden=!v.showStatus;
 putHTML($('meters'),v.stats.map(({name,value,max},i)=>{
    let tone=['--red','--teal','--tone'][i%3];
    return `<div class="stat" title="${esc(name)} · ${value} / ${max}" style="--key:var(${tone});--pct:${limit(value/max*100,0,100)}%"><span>${icon(statIcon(name,i))}<b>${esc(name)}</b><em>${value}<small>/${max}</small></em></span><i></i></div>`;
 }).join(''));
 putText('who',v.speaker);$('who').title=v.speaker;$('who').style.color=v.nameColor;
 putText('role',v.role);$('role').title=v.role;$('role').hidden=!v.showRole||!v.role;
 if($('speech').textContent!==v.text)$('conversation').scrollTop=0;
 putText('speech',v.text);$('speech').style.textAlign=v.align;$('speech').style.color=v.speechColor;
 const opts=steps(v);
 $('choices').style.setProperty('--n',opts.length>2?2:opts.length);
 putHTML($('choices'),opts.map((c,i)=>`<button data-choice="${i}" ${comparing?'disabled':''}>${icon(c.restart?'restart':(/信|纸|图/.test(c.label)?'mail':i?'compass':'gem'))}<span>${esc(c.label)}</span></button>`).join(''));
}
function explain(edit){
 const {keys:k,data:v,note}=edit;
 let target=labels[note]||note||labels[k[0]]||'当前画面';
 let desc=k.length===1?'仅修改了 <b>'+esc(target)+'</b>。':'本次改动 <b>'+k.length+' 个字段</b>。';
 return desc+'<div class="meta">'+esc(k.map(x=>x.replace(/stats\[(\d+)\]\.(\w+)/,(_,i,m)=>(v.stats[i]?.name||'状态')+' · '+({max:'上限',value:'数值',name:'名称'}[m]||m))).join(' · '))+'</div>';
}
function render(follow=false){
 const v=current();paint(scene());putText('current',v.title);$('current').title=v.title;
 $('undo').disabled=!at;$('redo').disabled=at===timeline.length-1;$('before').disabled=!at;
 $('before').setAttribute('aria-pressed',comparing);$('switchback').hidden=!comparing;
 $('play').disabled=comparing;
 const matched=themes.find(t=>v.preferred===t.id);
 $('analysis').innerHTML=`已载入「<strong>${esc(v.genre)}</strong>」作品，推荐「${matched.name}」。已整理 ${v.stats.length} 项状态和 ${v.choices.length} 个剧情选项。`;
 $('themes').innerHTML=themes.map(t=>`<button data-theme="${t.id}" aria-pressed="${v.theme===t.id}"><img src="${artPaths[t.id]}" alt=""><span>${t.name}</span>${v.theme===t.id?'<b class="tick">'+icon('tick')+'</b>':''}</button>`).join('');
 $('layouts').innerHTML=layouts.map(([id,label],i)=>`<button data-layout="${id}" aria-pressed="${v.layout===id}">${mini(i)}${label}</button>`).join('');
 $('pickart').innerHTML=icon('image')+(v.art?'恢复场景':'自选场景');
 let prompts=[
   v.stats[0].name.length<=5?v.stats[0].name+'改为'+(v.stats[0].value===76?42:76):'第1项数值改为76',
   v.fontSize===22?'对白字号改为18':'对白字号改为22',
   v.round===20?'选项圆角改为3':'选项圆角改为20',
   v.showRole&&v.role?'隐藏身份':'角色名改成青色'
 ];
 $('tips').innerHTML=prompts.map(t=>`<button>${esc(t)}</button>`).join('');
 let start=at;
 while(start>0&&timeline[start].kind!=='import'&&at-start<12)start--;
 let edits=timeline.slice(start+1,at+1).filter(x=>x.kind==='edit');
 $('changes').innerHTML=edits.map(x=>`<div class="note">${esc(x.title)}</div><div class="entry">${icon('spark')}<div>${explain(x)}</div></div>`).join('');
 if(follow)$('scrollpane').scrollTop=edits.length&&timeline[at].kind==='edit'?$('scrollpane').scrollHeight:0;
}
function order(raw){
 const data=analyze(raw);
 change('打开《'+data.title+'》',v=>Object.assign(v,data),[],'import');
 $('dialog').close();document.body.classList.remove('open');$('prompt').value='';
 clearTimeout(delay);$('toast').hidden=true;
}
function fit(){
 const root=$('viewport'),f=$('frame'),mobile=root.classList.contains('mobile');
 if(mobile){
  const scale=Math.min(1,(root.clientWidth-12)/390,(root.clientHeight-12)/844);
  f.style.width=(390*scale)+'px';f.style.height=(844*scale)+'px';
  $('view').style.transform='scale('+scale+')';
 }else{f.style.width='';f.style.height='';$('view').style.transform=''}
 $('size').textContent=mobile?'390 × 844':root.clientWidth+' × '+root.clientHeight;
 $('desktop').setAttribute('aria-pressed',!mobile);$('phone').setAttribute('aria-pressed',mobile);
}
new ResizeObserver(fit).observe($('viewport'));
$('desktop').onclick=()=>{$('viewport').classList.remove('mobile');fit()};
$('phone').onclick=()=>{$('viewport').classList.add('mobile');fit()};
function toggleFull(){
 const full=document.body.classList.toggle('full');
 $('expand').innerHTML=icon(full?'shrink':'expand');$('expand').title=full?'恢复编辑器':'放大画布';fit();
}
$('expand').onclick=toggleFull;
function togglePlay(){
 playing=!playing;document.body.classList.toggle('playing',playing);
 trial=playing?copy(current()):null;trialLog=[];$('exitplay').hidden=!playing;
 paint(scene());fit();
}
$('play').onclick=$('exitplay').onclick=togglePlay;
$('mobileedit').onclick=()=>document.body.classList.add('open');
$('fold').onclick=()=>document.body.classList.remove('open');
$('undo').onclick=()=>jump(at-1);$('redo').onclick=()=>jump(at+1);
$('before').onclick=$('return').onclick=()=>{if(at){comparing=!comparing;render()}};
$('hide').onclick=()=>{$('stage').classList.add('clean');$('reveal').hidden=false};
$('reveal').onclick=()=>{$('stage').classList.remove('clean');$('reveal').hidden=true};
$('choices').onclick=e=>{const btn=e.target.closest('[data-choice]');if(btn)choose(+btn.dataset.choice)};
$('themes').onclick=e=>{
 const id=e.target.closest('button')?.dataset.theme;
 if(id&&id!==current().theme)change('切换至「'+themes.find(x=>x.id===id).name+'」',v=>themeChange(v,id),null,'design');
};
$('layouts').onclick=e=>{
 const id=e.target.closest('button')?.dataset.layout;
 if(id)change('切换至「'+layouts.find(x=>x[0]===id)[1]+'」',v=>{v.layout=id},null,'design');
};
$('tips').onclick=e=>{let b=e.target.closest('button');if(b)apply(b.textContent)};
$('command').onsubmit=e=>{e.preventDefault();apply($('prompt').value)};
$('prompt').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&!e.shiftKey){e.preventDefault();apply(e.target.value)}};
$('prompt').oninput=()=>putText('scope','一次调整一处，可撤回');
document.addEventListener('keydown',e=>{
 if($('dialog').open||e.isComposing)return;
 if(e.key==='Escape'){
  if(playing)togglePlay();else if(comparing)$('return').click();else if(document.body.classList.contains('open'))$('fold').click();else if(document.body.classList.contains('full'))toggleFull();else $('reveal').click();
 }
 if(e.target.matches('textarea,input'))return;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();jump(at+(e.shiftKey?1:-1))}
 if(!e.metaKey&&!e.ctrlKey&&/^[1-4]$/.test(e.key)&&!document.body.classList.contains('open'))choose(+e.key-1)
});
function openWindow(title,body){
 putText('dialogTitle',title);$('dlgbody').innerHTML=body;$('dialog').showModal();$('dialog').scrollTop=0;
}
$('close').onclick=()=>$('dialog').close();
$('dialog').onclick=e=>{if(e.target===$('dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}};
$('works').onclick=()=>{
 openWindow('切换作品',samples.map((x,i)=>`<button data-work="${i}" class="linebtn ${current().title===x.title?'pick':''}"><img alt="" src="${artPaths[themes[i].id]}"><span><strong>${esc(x.title)}</strong>${esc(x.genre)} · ${esc(x.speaker)}</span></button>`).join('')+'<button class="soft" id="fromJSON">'+icon('file')+'导入自己的 JSON</button>');
 all('[data-work]').forEach(b=>b.onclick=()=>order(samples[+b.dataset.work]));
 $('fromJSON').onclick=()=>$('load').click()
};
$('history').onclick=()=>{
 openWindow('版本记录',`<p>点击一条记录即可查看对应画面。最多保留最近 60 次操作，刷新前请导出作品。</p>`+timeline.map((x,i)=>`<button data-rev="${i}" class="linebtn ${i===at?'pick':''}"><span class="meta">${i===at?'当前':'V'+(i+1)}</span><span>${esc(x.title)}<span class="meta" style="display:block">${esc(x.keys.join(' · '))}</span></span></button>`).reverse().join(''));
 all('[data-rev]').forEach(b=>b.onclick=()=>{jump(+b.dataset.rev);$('dialog').close()})
};
$('storylog').onclick=()=>{
 let log=playing?trialLog:timeline[comparing?at-1:at].log;
 openWindow('对白记录',[...log,scene()].map(r=>`<div><h2>${esc(r.speaker)}</h2><p style="white-space:pre-wrap">${esc(r.text)}</p></div>${r.answer?'<div class="note">选择了「'+esc(r.answer)+'」</div>':''}`).join(''));
};
$('help').onclick=()=>{
 const rules=examples(current());
 openWindow('局部修改指令','<p>每次输入一个要求。选择下方例句后，可以先改文字或数字，再点「应用」。</p>'+rules.map(([label,items])=>`<h2>${label}</h2><div class="hint">${items.map(x=>'<button>'+esc(x)+'</button>').join('')}</div>`).join(''));
 all('.hint button').forEach(b=>b.onclick=()=>{$('dialog').close();$('prompt').value=b.textContent;$('prompt').focus()});
};
$('info').onclick=()=>openWindow('关于绘境','<p>这是一个互动叙事编辑原型。它用本地关键词和结构化字段选择主题，用规则解析单项指令，再记录修改过的字段。无法理解的要求会保留原图。</p><p>提供三组预制插画和界面，也可以从本机选择背景。示例美术由 AI 辅助创作。这里没有接入在线大模型，无法为任意题材实时绘制插画或续写故事。</p><p>导入的文本和图片只在当前页面处理，不向外发送。刷新前请导出 JSON。自选图片需单独保留。</p>');


function project(v){const data={...v,editor:'huijing/1'};delete data.art;delete data.preferred;return data}
$('load').onclick=()=>{
 const ex=JSON.stringify({title:'山雨将至',genre:'江湖',speaker:'林深',role:'剑客',location:'桃花渡',time:'入夜',text:'有人比我们先到了。',stats:{内力:81,戒备:45,线索:'3/7'},choices:[{label:'走近渡口',reply:'岸边还留着一盏灯。'},{label:'先去客栈',reply:'帘子后面是谁？'}]},null,2);
 openWindow('导入作品 JSON',`<p>粘贴故事对象或选择本地文件。支持常见角色卡的 data.name、scenario、first_mes 等字段。仅在页面内解析，建议使用脱敏内容。</p><div class="row"><button id="chooseFile" class="soft">选择文件</button><input hidden type="file" id="jsonfile" accept=".json,application/json"><button id="example" class="soft">填入示例</button><button id="here" class="soft">编辑当前</button></div><textarea id="source" spellcheck="false" aria-label="作品 JSON" placeholder="粘贴 JSON，或点击「填入示例」"></textarea><div id="plan" class="meta">最多 1 MB，预览最多 6 项数值、4 个选项和两轮分支。</div><div class="action"><button id="generate" class="gold" disabled>生成预览</button></div>`);
 let next;
 const parse=()=>{
  next=null;const s=$('source').value;$('plan').className='meta';
  try{
   if(s.length>1024*1024)throw Error('文本过大，请删减至 1 MB 以内。');
   const data=JSON.parse(s);const v=analyze(data);next=data;
   $('plan').textContent=v.genre+' · 推荐「'+themes.find(t=>t.id===v.theme).name+'」 · '+v.stats.map(t=>t.name).join(' / ')+' · '+v.choices.length+' 个选项';
  }catch(e){$('plan').className='err';$('plan').textContent=e instanceof SyntaxError?'请检查 JSON 的引号、逗号与括号。':e.message}
  $('generate').disabled=!next;
 };
 $('chooseFile').onclick=()=>$('jsonfile').click();
 $('jsonfile').onchange=async e=>{const f=e.target.files[0];if(!f)return;if(f.size>1024*1024){$('plan').textContent='请选择不超过 1 MB 的文件。';$('generate').disabled=true;return}
  try{$('source').value=(await f.text()).replace(/^\uFEFF/,'');parse()}catch{$('plan').textContent='文件无法读取，请直接粘贴内容。';$('generate').disabled=true}};
 $('example').onclick=()=>{$('source').value=ex;parse()};
 $('here').onclick=()=>{$('source').value=JSON.stringify(project(current()),null,2);parse()};
 $('source').oninput=parse;$('generate').onclick=()=>{if(next)order(next)};
};
$('status').onclick=()=>{
 const v=current(),stats=copy(v.stats);
 openWindow('编辑状态栏',`<p>可设置 1 到 6 项。状态条在 0 到上限之间显示，文字保留越界数值，长名称可悬停查看。</p><div id="editor" style="display:grid;gap:12px"></div><div class="row"><button id="add" class="soft">添加状态</button><div class="fill"></div><button id="confirm" class="gold">应用数据</button></div><p id="warn" class="err"></p>`);
 function show(){
  $('editor').innerHTML=stats.map((s,i)=>`<div class="row" data-row="${i}"><label style="flex:1.35">名称<input maxlength="40" aria-label="状态${i+1}名称" value="${esc(s.name)}"></label><label>当前<input type="number" step="any" value="${s.value}"></label><label>上限<input type="number" step="any" value="${s.max}"></label><button style="padding:4px;margin-top:20px" title="移除此项" aria-label="移除此项" ${stats.length===1?'disabled':''}>${icon('close')}</button></div>`).join('');
  $('add').disabled=stats.length>=6;
  all('[data-row]').forEach((r,i)=>{
   all('input',r).forEach((a,k)=>a.oninput=()=>{stats[i][['name','value','max'][k]]=a.value});
   r.querySelector('button').onclick=()=>{stats.splice(i,1);show()}
  });
 }
 show();
 $('add').onclick=()=>{stats.push({name:'属性'+(stats.length+1),value:50,max:100});show()};
 $('confirm').onclick=()=>{
  if(stats.some(s=>!s.name.trim()||s.value===''||!Number.isFinite(Number(s.value))||!(Number(s.max)>0))){$('warn').textContent='请填写名称、有效数值和正数上限。';return}
  $('dialog').close();change('更新状态栏',d=>{d.stats=stats.map((s,i)=>cleanStat(null,s,i));d.showStatus=true;return 'stats'})
 }
};
$('pickart').onclick=()=>{if(current().art)change('恢复主题场景',v=>{v.art=''});else $('artfile').click()};
$('artfile').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;e.target.value='';
 if(file.size>6*1024*1024||!['image/png','image/jpeg','image/webp'].includes(file.type)){notify('请选择 6 MB 以内的 PNG、JPG 或 WebP');return}
 const url=URL.createObjectURL(file),test=new Image();test.src=url;
 try{await test.decode();if(test.naturalWidth*test.naturalHeight>24000000)throw Error();
 const key='art-'+artCache.size;artCache.set(key,url);change('替换本地场景',v=>{v.art=key});}
 catch{URL.revokeObjectURL(url);notify('无法解码图片，或尺寸超过 2400 万像素。')}
};
$('save').onclick=()=>{
 openWindow('导出作品',`<p>导出当前画面的角色、对白、状态、主题、布局与选项，之后可以从「导入 JSON」继续编辑。文件不含历史记录或自选图片。</p><div class="action"><button id="download" class="gold">${icon('save')}下载作品 JSON</button></div>`);
 $('download').onclick=()=>{
  const blob=new Blob([JSON.stringify(project(current()),null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=current().title.replace(/[^\p{L}\p{N}_-]/gu,'_').slice(0,48)+'-绘境.json';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);$('dialog').close()
 };
};
render();fit();
