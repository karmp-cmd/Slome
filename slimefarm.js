(()=>{
var w=window,d=document,P=WebSocket.prototype;
w.stopSlimeFarm&&w.stopSlimeFarm(1);
d.getElementById('sfh')&&d.getElementById('sfh').remove();
if(!P.__sf){var o=P.send;P.send=function(x){w.jogoWS=this;try{if(typeof x=='string'&&x.indexOf('"mv"')>-1){var k=JSON.parse(x);if(k.t=='mv'&&Number.isFinite(k.x)&&Number.isFinite(k.y))w.__playerPos={x:+k.x,y:+k.y}}}catch(e){}return o.apply(this,arguments)};P.__sf=1}
var W=()=>w.jogoWS,
C={homeX:231,homeY:231,questX:235,questY:230,questKills:16,attackRange:5,selfDefenseRange:4,clickOffsetY:1,timeoutMs:16000,intervalMs:800,atkCooldownMs:650,kingKeyIntervalMs:2000,questArriveDist:2.2,useQ:1,autoQuest:1},
on=0,cur=null,t0=0,la=0,lk=0,kc=0,E=new Set,st='farm',info={t:null,n:0},T,U;
var tap=(x,y)=>{var b=w.__bravia;typeof(b&&b.tap)=='function'&&b.tap(x,y);typeof(b&&b.tapAt)=='function'&&b.tapAt(x,y)};
var q=()=>{var z={key:'q',code:'KeyQ',keyCode:81,which:81,bubbles:true,cancelable:true},a=d.activeElement,e=a&&a.id!='sfh'?a:(d.body||w),K=t=>new KeyboardEvent(t,z);e.dispatchEvent(K('keydown'));w.dispatchEvent(K('keydown'));setTimeout(()=>{e.dispatchEvent(K('keyup'));w.dispatchEvent(K('keyup'))},60)};
var M=p=>{var b=w.__bravia,l=b&&b.mobsAt&&b.mobsAt();return Array.isArray(l)?l.filter(m=>Array.isArray(m)&&m.length>=5).map(([id,k,x,y,h])=>{var r=String(k==null?'':k).trim(),n=r.toLowerCase();x=+x;y=+y;return{id,r,n,x,y,h:+h,d:Math.hypot(x-p.x,y-p.y),p:n=='rei slime'?2:n=='slime'?1:0}}).filter(m=>m.h>0&&Number.isFinite(m.x)&&Number.isFinite(m.y)):[]};
var A=(id,n)=>{if(n-la<C.atkCooldownMs)return;la=n;E.add(id);var s=W();s&&s.send(JSON.stringify({t:'atk',id}))};
var h=d.createElement('div');h.id='sfh';
h.style.cssText='position:fixed;top:0;left:0;width:0;height:0;margin:0;padding:0;border:0;overflow:visible;background:transparent;z-index:2147483647';
var S=h.attachShadow({mode:'open'});
var CS='*{box-sizing:border-box}.p{position:fixed;top:10px;right:10px;width:270px;max-width:calc(100vw - 20px);max-height:calc(100vh - 20px);display:flex;flex-direction:column;background:rgb(20,22,28);color:rgb(230,232,238);font:13px system-ui,sans-serif;border:1px solid rgb(42,46,58);border-radius:12px;overflow:hidden;user-select:none}.H{padding:10px 12px;font-weight:700;cursor:move;touch-action:none;display:flex;justify-content:space-between}.X{padding:0 8px}.B{padding:10px;overflow:auto;display:flex;flex-direction:column;gap:8px}.m .B{display:none}.R{display:flex;gap:6px}button{flex:1;padding:12px;border:0;border-radius:8px;background:rgb(35,39,54);color:inherit;font:700 13px system-ui}button.g{background:rgb(48,164,108)}button.r{background:rgb(229,72,77)}input{width:auto;min-width:0;font-size:16px;background:rgb(13,15,20);color:inherit;border:1px solid rgb(42,46,58);border-radius:6px;padding:6px}label{display:flex;flex-direction:column;font-size:10px;opacity:.7}.G{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:6px}.K{height:6px;background:rgb(13,15,20);border-radius:3px;overflow:hidden}.K i{display:block;height:6px;background:rgb(48,164,108);transform-origin:left;transform:scaleX(0)}.S{font-size:12px;line-height:1.4}';
S.innerHTML='<div class=p><div class=H><span>Slime Farm</span><b class=X>-</b></div><div class=B><div class=S></div><div class=K><i></i></div><div class=R><button class="O g">Ligar</button><button class=Q>Quest</button></div><div class=R><button class=Z>Zerar kills</button><button class="F r">Fechar</button></div><details><summary>Config (0/1 = off/on)</summary><div class=G></div></details></div></div>';
try{var sh=new CSSStyleSheet();sh.replaceSync(CS);S.adoptedStyleSheets=[sh]}catch(e){var sy=d.createElement('style');sy.textContent=CS;S.appendChild(sy)}
var $=i=>S.querySelector('.'+i);
var tg=v=>{on=v;$('O').textContent=on?'Pausar':'Ligar';$('O').className='O '+(on?'r':'g')};
var loop=()=>{
if(!on)return;
var p=w.__playerPos;if(!p)return;
var n=Date.now(),m=M(p);info.n=m.length;
if(st=='farm'){var al=new Set(m.map(x=>x.id));for(var id of[...E])if(!al.has(id)){E.delete(id);kc++}if(C.autoQuest&&kc>=C.questKills){st='qw';cur=null}}
if(st=='qw'){info.t=null;if(Math.hypot(C.questX-p.x,C.questY-p.y)>C.questArriveDist){tap(C.questX,C.questY);return}st='qt';var s=W();s&&s.send(JSON.stringify({t:'quest',a:'turnin'}));setTimeout(()=>{if(!on){st='farm';return}var s2=W();s2&&s2.send(JSON.stringify({t:'quest',a:'accept'}));kc=0;E.clear();st='farm'},1000);return}
if(st=='qt')return;
var th=m.filter(x=>!x.p&&x.d<C.selfDefenseRange).sort((a,b)=>a.d-b.d)[0];if(th)A(th.id,n);
var g=m.filter(x=>x.p).sort((a,b)=>b.p!=a.p?b.p-a.p:a.d-b.d)[0];info.t=g||null;
if(!g){cur=null;t0=0;tap(C.homeX,C.homeY);return}
if(g.id!=cur){cur=g.id;t0=n}
if(g.d>=C.attackRange&&n-t0>C.timeoutMs){cur=null;t0=0;tap(C.homeX,C.homeY);return}
tap(g.x,g.y+C.clickOffsetY);
if(g.d<C.attackRange){A(g.id,n);if(C.useQ&&g.n=='rei slime'&&n-lk>=C.kingKeyIntervalMs){lk=n;q()}}
};
var rl=()=>{clearInterval(T);T=setInterval(loop,Math.max(100,C.intervalMs))};
Object.keys(C).forEach(k=>{var l=d.createElement('label');l.innerHTML=k+'<input type=number step=any value='+C[k]+'>';l.lastChild.onchange=e=>{var v=+e.target.value;if(Number.isFinite(v)){C[k]=v;k=='intervalMs'&&rl()}};$('G').appendChild(l)});
$('O').onclick=()=>tg(!on);
$('Q').onclick=()=>{st='qw';cur=null;on||tg(1)};
$('Z').onclick=()=>{kc=0;E.clear()};
$('F').onclick=()=>w.stopSlimeFarm();
$('X').onclick=()=>{var c=$('p').classList;c.toggle('m');$('X').textContent=c.contains('m')?'+':'-'};
var H=$('H'),dg;
H.onpointerdown=e=>{if(e.target==$('X'))return;var r=$('p').getBoundingClientRect();dg=[e.clientX-r.left,e.clientY-r.top];H.setPointerCapture(e.pointerId)};
H.onpointermove=e=>{if(!dg)return;var p=$('p'),y=p.style;y.left=Math.max(0,Math.min(w.innerWidth-p.offsetWidth,e.clientX-dg[0]))+'px';y.top=Math.max(0,Math.min(w.innerHeight-40,e.clientY-dg[1]))+'px';y.right='auto'};
H.onpointerup=()=>{dg=0};
['pointerdown','pointerup','mousedown','mouseup','click','dblclick','touchstart','touchend','wheel','contextmenu','keydown','keyup','keypress'].forEach(v=>h.addEventListener(v,x=>x.stopPropagation()));
h.setAttribute('popover','manual');d.documentElement.appendChild(h);try{h.showPopover()}catch(e){}
U=setInterval(()=>{var p=w.__playerPos,g=W(),i=info;$('S').textContent=(!w.__bravia?'SEM __bravia':!g||g.readyState!=1?'Ande 1 passo (aguardando WS)':!p?'Ande 1 passo':on?'ON':'OFF')+' | '+st+' | pos '+(p?p.x+','+p.y:'-')+' | alvo '+(i.t?i.t.r+' '+i.t.d.toFixed(1):'-')+' | mobs '+i.n+' | kills '+kc+'/'+C.questKills;$('K').children[0].style.transform='scaleX('+Math.min(1,kc/Math.max(1,C.questKills))+')'},300);
w.stopSlimeFarm=()=>{on=0;clearInterval(T);clearInterval(U);h.remove();w.stopSlimeFarm=null};
rl();
})();
