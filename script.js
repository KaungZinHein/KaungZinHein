/* ===== Shared header & footer: edit the links here once, every page updates ===== */
const PAGES=[["index","Home"],["about","About"],["projects","Projects"],["skills","Skills"],["experience","Experience"],["contact","Contact"]];
const page=document.body.dataset.page||"index";
document.getElementById("site-header").innerHTML=`<header><div class="wrap nav">
<a class="brand" href="index.html"><span class="logo">KZ</span><span>kaungzinhein</span></a>
<nav id="nav" aria-label="Main"><ul>${PAGES.map(([f,n])=>`<li><a href="${f}.html" class="${f===page?"on":""}">${n}</a></li>`).join("")}</ul></nav>
<a class="btn talk" href="contact.html">Let’s Talk</a><button class="menu" aria-label="Menu" id="menu">☰</button></div></header>`;
document.getElementById("site-footer").innerHTML=`<footer><div class="wrap foot">
<a class="brand" href="index.html"><span class="logo">KZ</span><span>kaungzinhein<br><small>Computer Science Portfolio</small></span></a>
<span>© 2025 kaungzinhein. All rights reserved.</span>
<div class="soc"><a href="#" aria-label="GitHub">GH</a><a href="#" aria-label="LinkedIn">in</a><a href="https://www.facebook.com/share/1JjvrmqBLp/" target="_blank" rel="noopener" aria-label="Facebook">f</a><a href="mailto:kaungzinheinjohn@gmail.com" aria-label="Email">✉</a></div>
<em>Dream Big. Build Bigger.</em></div></footer>`;
document.getElementById("menu").onclick=()=>document.getElementById("nav").classList.toggle("open");
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ===== Background: starfield warp (flying through space). Tweak SPEED / COUNT ===== */
(function(){const c=document.getElementById("bg");if(!c)return;const x=c.getContext("2d"),SPEED=6,COUNT=260,DEPTH=900,F=300;
let w,h,S=[];const m={x:0,y:0,tx:0,ty:0};
addEventListener("mousemove",e=>{m.tx=e.clientX/innerWidth-.5;m.ty=e.clientY/innerHeight-.5});
const mk=z=>({x:(Math.random()-.5)*w*2.4,y:(Math.random()-.5)*h*2.4,z:z??Math.random()*DEPTH,c:Math.random()});
function size(){w=c.width=innerWidth;h=c.height=innerHeight;x.fillStyle="#050816";x.fillRect(0,0,w,h);S=Array.from({length:COUNT},()=>mk())}
size();addEventListener("resize",size);
function frame(){m.x+=(m.tx-m.x)*.05;m.y+=(m.ty-m.y)*.05;
x.fillStyle="rgba(5,8,22,.3)";x.fillRect(0,0,w,h);
const cx=w/2+m.x*140,cy=h/2+m.y*140;
S.forEach(s=>{const z0=s.z;s.z-=SPEED;if(s.z<=1){Object.assign(s,mk(DEPTH));return}
const sx=cx+s.x*F/s.z,sy=cy+s.y*F/s.z,px=cx+s.x*F/z0,py=cy+s.y*F/z0;
if(sx<0||sx>w||sy<0||sy>h){Object.assign(s,mk(DEPTH));return}
const k=1-s.z/DEPTH;x.strokeStyle=`hsla(${205+s.c*70},90%,${70+k*25}%,${.25+k*.75})`;x.lineWidth=.4+k*2.4;x.beginPath();x.moveTo(px,py);x.lineTo(sx,sy);x.stroke()});
if(!still)requestAnimationFrame(frame)}
frame()})();

/* ===== Hero typing effect (edit data-words in index.html), static skill bars and counters ===== */
(function(){const el=document.getElementById("typed");if(!el)return;const W=el.dataset.words.split(","),out=el.querySelector("b");
if(still){out.textContent=W.join(", ");return}let i=0,j=0,del=false;
(function s(){const word=W[i];out.textContent=word.slice(0,j);if(!del&&j++===word.length){del=true;return setTimeout(s,1400)}
if(del&&--j<0){del=false;j=0;i=(i+1)%W.length}setTimeout(s,del?45:90)})()})();
document.querySelectorAll(".bar i").forEach(b=>b.style.width=b.dataset.w+"%");
document.querySelectorAll("[data-count]").forEach(n=>n.textContent=n.dataset.count+(n.dataset.suf||""));

/* ===== Contact form: edit these two values to change where messages go ===== */
const MY_EMAIL="kaungzinheinjohn@gmail.com",MY_FACEBOOK="https://www.facebook.com/share/1JjvrmqBLp/";
const f=document.getElementById("contact-form");
if(f)f.querySelectorAll("[data-via]").forEach(b=>b.onclick=async()=>{
if(!f.reportValidity())return;const d=new FormData(f),st=document.getElementById("status");
const text=`Subject: ${d.get("subject")}\nFrom: ${d.get("name")} (${d.get("email")})\n\n${d.get("message")}`;
if(b.dataset.via==="email"){location.href=`mailto:${MY_EMAIL}?subject=${encodeURIComponent(d.get("subject"))}&body=${encodeURIComponent(`${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`)}`;st.textContent="Opening your email app…"}
else{try{await navigator.clipboard.writeText(text);st.textContent="Message copied. Paste it into the Messenger chat that just opened."}catch(e){st.textContent="Open the chat and type your message there."}window.open(MY_FACEBOOK,"_blank","noopener")}});

/* ===== Cursor effect: sparkle trail (hidden on touch screens) ===== */
(function(){if(still||!matchMedia("(pointer:fine)").matches)return;
const cv=document.createElement("canvas");cv.id="trail";document.body.appendChild(cv);const x=cv.getContext("2d");
let w,h,P=[],mx=-99,my=-99,lx=-99,ly=-99;
function size(){w=cv.width=innerWidth;h=cv.height=innerHeight}size();addEventListener("resize",size);
addEventListener("mousemove",e=>{mx=e.clientX;my=e.clientY;const n=Math.min(4,1+(Math.hypot(mx-lx,my-ly)/12|0));
for(let i=0;i<n;i++)P.push({x:mx+(Math.random()-.5)*6,y:my+(Math.random()-.5)*6,vx:(Math.random()-.5)*.8,vy:(Math.random()-.5)*.8+.3,r:Math.random()*2.2+.8,l:1,h:200+Math.random()*80});
if(P.length>150)P.splice(0,P.length-150);lx=mx;ly=my});
(function f(){x.clearRect(0,0,w,h);
P=P.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.l-=.025;if(p.l<=0)return false;
x.fillStyle=`hsla(${p.h},95%,70%,${p.l})`;x.shadowColor=`hsl(${p.h},95%,60%)`;x.shadowBlur=12;
const r=p.r*(1+p.l*1.5);x.beginPath();x.moveTo(p.x,p.y-r*2);x.quadraticCurveTo(p.x,p.y,p.x+r*2,p.y);x.quadraticCurveTo(p.x,p.y,p.x,p.y+r*2);x.quadraticCurveTo(p.x,p.y,p.x-r*2,p.y);x.quadraticCurveTo(p.x,p.y,p.x,p.y-r*2);x.fill();return true});
requestAnimationFrame(f)})()})();

/* ===== Skills globe (skills.html): add or rename skills in GROUPS. Hover pauses it ===== */
(function(){const g=document.getElementById("galaxy");if(!g)return;
const GROUPS=[{c:"#e8f4ff",items:["HTML","CSS","JavaScript","Python","C++","C#","SQL"]},{c:"#9aa4ff",items:["React","Firebase","Windows Forms","NASM","Git & GitHub"]},{c:"#5fe8b5",items:["Blender","Unity","3D Graphics","Game Dev","AI Tools"]}];
const list=[];for(let i=0;i<8;i++)GROUPS.forEach(r=>r.items[i]&&list.push([r.items[i],r.c]));
const cv=document.createElement("canvas");g.appendChild(cv);const x=cv.getContext("2d"),N=list.length;
const pts=list.map(([n,c],i)=>{const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),th=i*2.39996,e=document.createElement("div");e.className="orb-chip";e.style.setProperty("--c",c);e.innerHTML=`<i></i>${n}`;g.appendChild(e);return{e,x:Math.cos(th)*r,y,z:Math.sin(th)*r}});
let W,H,R,dpr,a=0,paused=false,last=performance.now();const tilt=-.38,cb=Math.cos(tilt),sb=Math.sin(tilt);
function size(){dpr=devicePixelRatio||1;W=g.clientWidth;H=g.clientHeight;cv.width=W*dpr;cv.height=H*dpr;R=Math.min(W*.4,H*.4)}
function proj(px,py,pz){const ca=Math.cos(a),sa=Math.sin(a),x1=px*ca+pz*sa,z1=-px*sa+pz*ca,y2=py*cb-z1*sb,z2=py*sb+z1*cb,s=1/(1-z2*.2);return[x1*R*s,y2*R*s,z2]}
function seg(p,q){x.strokeStyle=`rgba(110,160,255,${.06+.22*((p[2]+q[2])/2+1)/2})`;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke()}
function curve(f){let prev=null;for(let k=0;k<=48;k++){const p=f(k/48*Math.PI*2);if(prev)seg(prev,p);prev=p}}
function draw(now){if(!paused)a+=(now-last)*.0004;last=now;
x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);x.translate(W/2,H/2);x.lineWidth=1;
for(let m=0;m<10;m++){const lon=m/10*Math.PI;curve(t=>proj(Math.sin(t)*Math.cos(lon),Math.cos(t),Math.sin(t)*Math.sin(lon)))}
for(let l=-3;l<=3;l++){const yy=l/4,rr=Math.sqrt(1-yy*yy);curve(t=>proj(Math.cos(t)*rr,yy,Math.sin(t)*rr))}
pts.forEach(o=>{const[px,py,pz]=proj(o.x,o.y,o.z),d=(pz+1)/2;o.e.style.transform=`translate(${px}px,${py}px) translate(-50%,-50%) scale(${.65+.5*d})`;o.e.style.opacity=.25+.75*d;o.e.style.zIndex=Math.round(d*10)+1});
if(!still)requestAnimationFrame(draw)}
size();addEventListener("resize",size);g.onmouseenter=()=>paused=true;g.onmouseleave=()=>paused=false;requestAnimationFrame(draw)})();
