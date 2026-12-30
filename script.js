const $=id=>document.getElementById(id),S=[...document.querySelectorAll("section")];
const go=i=>{S.forEach((s,n)=>s.classList.toggle("on",n==i));scrollTo(0,0)};
const cv=$("c"),x=cv.getContext("2d");let W,H;
const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};size();addEventListener("resize",size);
const R=Math.random;
const star=(a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(a,b-r);x.quadraticCurveTo(a,b,a+r,b);x.quadraticCurveTo(a,b,a,b+r);x.quadraticCurveTo(a,b,a-r,b);x.quadraticCurveTo(a,b,a,b-r);x.fill()};
const bg=Array.from({length:260},()=>[R(),R(),1+R()*R()*5]);
const leaves=Array.from({length:45},()=>({x:R(),y:R(),s:7+R()*10,v:.0006+R()*.001,a:R()*6,c:["#f0a83c","#d9641e","#a8321f","#c98a2b"][R()*4|0]}));
let burst=[];
const boom=(a,b)=>{for(let i=0;i<110;i++){const t=R()*6.283,v=2+R()*7;burst.push({x:a,y:b,dx:Math.cos(t)*v,dy:Math.sin(t)*v,l:1})}};
const P=[],Q=[];let phase=0,t0=0;
const shot=[];
function fx(t){
if(Math.random()<.008)shot.push({x:R()*W,y:R()*H*.5,l:1});
for(let i=shot.length;i--;){const m=shot[i];x.strokeStyle=`rgba(255,255,255,${m.l})`;x.lineWidth=1.5;x.beginPath();x.moveTo(m.x,m.y);x.lineTo(m.x+45,m.y-22);x.stroke();m.x-=8;m.y+=4;m.l-=.025;if(m.l<=0)shot.splice(i,1)}
if(!phase)return;const e=(t-t0)/1000;
if(phase==1&&e<.9){const k=e/.9;[.2,.5,.8].forEach((a,i)=>star(W*a,H-(H*(.6+(i==1?.12:0)))*k,7,"#fff"))}
if(phase==1&&e>=.9){phase=2;[.2,.5,.8].forEach((a,i)=>boom(W*a,H*(i==1?.28:.4)));
Q.forEach(([a,b],i)=>{const n=[.2,.5,.8][i%3],r=R()*6.283,d=R()*130;P.push({x:W*n,y:H*.35,mx:W*n+Math.cos(r)*d,my:H*.35+Math.sin(r)*d,a,b})})}
if(phase==2){P.forEach(p=>{const tx=e<1.8?p.mx:p.a,ty=e<1.8?p.my:p.b;p.x+=(tx-p.x)*.09;p.y+=(ty-p.y)*.09;x.globalAlpha=e>5?Math.max(0,1-(e-5)*2):1;star(p.x,p.y,2.6+R(),"#fff")});x.globalAlpha=1;
if(e>5)$("date").classList.add("show");if(e>5.6){phase=0;$("enter").classList.add("show");boom(W*.25,H*.2);boom(W*.75,H*.25)}}}
function prep(){const o=document.createElement("canvas");o.width=W;o.height=H;const g=o.getContext("2d"),r=$("date").getBoundingClientRect(),y=r.top+r.height/2,w=Math.min(W*.9,420);
g.textAlign="center";g.textBaseline="middle";g.direction="rtl";g.fillStyle=g.strokeStyle="#fff";g.font=`700 ${w/7.5}px "Aref Ruqaa",serif`;g.fillText("1 يناير 2027",W/2,y);g.lineWidth=4;
[-1,1].forEach(v=>[-1,1].forEach(h=>{g.beginPath();g.moveTo(W/2,y+v*50);g.bezierCurveTo(W/2+h*w*.25,y+v*85,W/2+h*w*.4,y+v*30,W/2+h*w*.48,y+v*55);g.arc(W/2+h*w*.44,y+v*55,w*.04,h>0?0:3.14,h>0?4.5:7.9);g.stroke()}));
const d=g.getImageData(0,0,W,H).data;for(let b=0;b<H;b+=4)for(let a=0;a<W;a+=4)if(d[(b*W+a)*4+3]>128)Q.push([a,b]);
phase=1;t0=performance.now()}
(document.fonts?Promise.race([document.fonts.load('700 40px "Aref Ruqaa"',"يناير 2027"),new Promise(r=>setTimeout(r,1500))]):Promise.resolve()).then(prep,prep);
(function draw(t){x.clearRect(0,0,W,H);
bg.forEach(([a,b,r],i)=>star(a*W,b*H,r*(1+Math.sin((t||0)/600+i)*.4),"#fff8"));
leaves.forEach(l=>{l.y=(l.y+l.v)%1;l.a+=.01;x.fillStyle=l.c;x.globalAlpha=.7;x.save();x.translate(l.x*W+Math.sin(l.a)*25,l.y*H);x.rotate(l.a);x.beginPath();x.moveTo(-l.s,0);x.quadraticCurveTo(0,-l.s,l.s,0);x.quadraticCurveTo(0,l.s,-l.s,0);x.fill();x.fillRect(-l.s*1.5,-.7,l.s*2,1.4);x.restore();x.globalAlpha=1});
burst=burst.filter(p=>p.l>0);burst.forEach(p=>{p.x+=p.dx;p.y+=p.dy;p.dx*=.96;p.dy*=.96;p.l-=.011;x.globalAlpha=Math.max(p.l,0);star(p.x,p.y,4,"#fff")});x.globalAlpha=1;
fx(t||performance.now());requestAnimationFrame(draw)})();
$("enter").onclick=()=>{phase=0;go(1)};
const CODE="02112004";let v="";const show=()=>$("dots").innerHTML=Array.from({length:8},(_,i)=>`<span class="${v[i]?"f":""}">${v[i]||""}</span>`).join("");show();
[1,2,3,4,5,6,7,8,9,"",0,"⌫"].forEach(k=>{const b=document.createElement("button");b.textContent=k;if(k==="")b.style.visibility="hidden";
b.onclick=()=>{$("err").textContent="";if(k==="⌫")v=v.slice(0,-1);else if(v.length<8)v+=k;show();
if(v.length==8){if(v===CODE){go(2);boom(W/2,H/3)}else{v="";show();$("err").textContent="الرمز غلط، جربي مرة ثانية"}}};$("pad").append(b)});
const start=new Date(2025,6,18);
const tick=()=>{let s=Math.max(0,(Date.now()-start)/1000|0);const p=[[s/86400|0,"يوم"],[s/3600%24|0,"ساعة"],[s/60%60|0,"دقيقة"],[s%60,"ثانية"]];$("count").innerHTML=p.map(([n,l])=>`<div><b>${n}</b>${l}</div>`).join("")};tick();setInterval(tick,1000);
const words=["أهواك","احبك","اعشقك","ياملاكي الحامي احبك","يابنتي وطفلتي واغلى ما املك","عمري مابنساك"];
const pos=[[50,30],[74,11],[91,40],[50,88],[9,40],[26,11]];
let cur=0;const st=pos.map(([a,b],i)=>{const e=document.createElement("button");e.className="s";e.textContent="✦";e.setAttribute("aria-label","نجمة "+(i+1));e.style.left=a+"%";e.style.top=b+"%";
e.onclick=()=>{if(i>cur)return;$("word").textContent=words[i];e.classList.remove("move");void e.offsetWidth;e.classList.add("move");const r=e.getBoundingClientRect();boom(r.x+r.width/2,r.y+r.height/2);
if(i==cur){cur++;e.classList.remove("lit");e.classList.add("done");st[cur]&&st[cur].classList.add("lit")}};
$("heart").append(e);return e});st[0].classList.add("lit");
