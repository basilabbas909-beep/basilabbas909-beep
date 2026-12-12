(()=>{"use strict";
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,fine=matchMedia("(hover:hover) and (pointer:fine)").matches,mobile=innerWidth<820;
const gs=window.gsap,st=window.ScrollTrigger;if(gs&&st)gs.registerPlugin(st);
const projects=[
{name:"WORDPRESS WEBSITES",desc:"Business websites and custom WordPress builds.",items:[["ONA Constructions","WordPress website"],["Chasewood Financial","Business website"],["Dirt B Gone Home Cleaning","Service business website"],["One Stop Car Services","Business website"]]},
{name:"WOOCOMMERCE",desc:"Online store setup, product layouts and checkout customization.",items:[]},
{name:"LANDING PAGES",desc:"Responsive, conversion-focused landing page development.",items:[]},
{name:"CUSTOM DEVELOPMENT",desc:"WordPress customization, basic plugin work and website improvements.",items:[]}
];
const mb=$("#mb"),menu=$("#menu");
function setMenu(open){if(!mb||!menu)return;menu.classList.toggle("on",open);mb.textContent=open?"CLOSE":"MENU";mb.setAttribute("aria-expanded",String(open));document.body.style.overflow=open?"hidden":""}
mb?.addEventListener("click",()=>setMenu(!menu.classList.contains("on")));
$$("#menu a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
if(gs&&st&&!reduce){
 gs.fromTo(".name i",{y:"105%"},{y:0,duration:1.1,stagger:.13,ease:"power4.out",delay:.15});
 gs.from(".role,.sub,.scr",{y:18,opacity:0,duration:.8,stagger:.12,delay:.7});
 gs.to("#home .in",{scale:.82,opacity:0,y:-60,scrollTrigger:{trigger:"#home",start:"top top",end:"bottom top",scrub:true}});
 const words=$("#words");if(words){words.innerHTML=words.textContent.split(/\s+/).map(w=>`<span>${w}</span>`).join(" ");gs.fromTo("#words span",{opacity:.3},{opacity:1,stagger:.035,scrollTrigger:{trigger:"#words",start:"top 82%",end:"bottom 45%",scrub:true}})}
 gs.from(".st",{y:28,opacity:0,stagger:.1,scrollTrigger:{trigger:".stats",start:"top 86%"}});
 gs.from(".sk",{y:28,opacity:0,stagger:.12,scrollTrigger:{trigger:".sk-grid",start:"top 85%"}});
 $$(".ti").forEach((e,i)=>gs.from(e,{x:i%2?45:-45,opacity:0,duration:.7,scrollTrigger:{trigger:e,start:"top 90%"}}));
}else{$$(".name i").forEach(e=>e.style.transform="translateY(0)")}
if(gs&&st&&!reduce)gs.from("#big span",{y:45,opacity:0,stagger:.025,scrollTrigger:{trigger:"#big",start:"top 92%"}});
const canvas=$("#gl");
if(canvas&&window.THREE&&!reduce){try{
 const T=THREE,R=new T.WebGLRenderer({canvas,alpha:true,antialias:!mobile});R.setPixelRatio(Math.min(devicePixelRatio||1,mobile?1.2:1.6));
 const S=new T.Scene(),C=new T.PerspectiveCamera(45,innerWidth/innerHeight,.1,50);C.position.z=7;const G=new T.Group();S.add(G);
 const mat=(color,opacity)=>new T.MeshBasicMaterial({color,wireframe:true,transparent:true,opacity});
 const orb=new T.Mesh(new T.IcosahedronGeometry(1.65,mobile?1:2),mat(0x19e68c,.42)),core=new T.Mesh(new T.IcosahedronGeometry(.82,1),mat(0xffffff,.2));
 const ring=new T.Mesh(new T.TorusGeometry(2.35,.012,6,96),new T.MeshBasicMaterial({color:0x19e68c}));ring.rotation.x=1.15;G.add(orb,core,ring);
 const n=mobile?90:220,a=new Float32Array(n*3);for(let i=0;i<a.length;i++)a[i]=(Math.random()-.5)*12;
 const geo=new T.BufferGeometry();geo.setAttribute("position",new T.BufferAttribute(a,3));const pts=new T.Points(geo,new T.PointsMaterial({color:0x19e68c,size:.028,transparent:true,opacity:.55}));S.add(pts);
 let tx=0,ty=0,x=0,y=0,frame=0,active=true;addEventListener("pointermove",e=>{tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2},{passive:true});
 function size(){R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()}addEventListener("resize",size);size();
 function draw(){if(!active)return;x+=(tx-x)*.04;y+=(ty-y)*.04;G.rotation.y+=.0025;G.rotation.x+=(y*.22-G.rotation.x)*.025;G.position.x+=(x*.25-G.position.x)*.025;core.rotation.y-=.004;pts.rotation.y+=.00035;R.render(S,C);frame=requestAnimationFrame(draw)}draw();
 document.addEventListener("visibilitychange",()=>{active=!document.hidden;if(active)draw();else cancelAnimationFrame(frame)});
 }catch(e){canvas.hidden=true;console.warn("3D background unavailable",e)}}else if(canvas)canvas.hidden=true;
if(fine){const dot=$(".cur"),ring=$(".ring"),label=$(".rl");document.documentElement.classList.add("fine");let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y;
 addEventListener("pointermove",e=>{x=e.clientX;y=e.clientY;if(dot)dot.style.transform=`translate(${x}px,${y}px)`},{passive:true});
 if(!reduce)(function tick(){rx+=(x-rx)*.16;ry+=(y-ry)*.16;if(ring)ring.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(tick)})();
 document.addEventListener("pointerover",e=>{const t=e.target.closest("a,button,.cat"),isCat=t?.classList.contains("cat");ring?.classList.toggle("big",!!isCat);if(label)label.textContent=isCat?"EXPLORE":""})}
const cats=$("#cats"),ov=$("#ov"),grid=$("#pg"),close=$("#cl");let prior=null;
function closeModal(){if(!ov||ov.style.display!=="block")return;const done=()=>{ov.style.display="none";ov.setAttribute("aria-hidden","true");document.body.style.overflow="";prior?.focus?.()};if(gs&&!reduce)gs.to(ov,{opacity:0,duration:.18,onComplete:done});else done()}
function openModal(p,i){prior=document.activeElement;$("#ovn").textContent=`0${i+1} — ${p.name}`;$("#ovt").textContent=p.name;$("#ovd").textContent=p.desc;grid.replaceChildren();
 if(p.items.length){p.items.forEach(([name,type])=>{const card=document.createElement("article");card.className="pc";const img=document.createElement("div");img.className="pi";img.textContent=name.split(/\s+/).map(w=>w[0]).join("").slice(0,3).toUpperCase();const body=document.createElement("div");body.className="pb";const h=document.createElement("h3");h.textContent=name;const t=document.createElement("p");t.textContent=type;const note=document.createElement("p");note.textContent="Project details available on request.";body.append(h,t,note);card.append(img,body);grid.append(card)})}
 else{const note=document.createElement("p");note.className="project-empty";note.textContent="Selected examples for this category are being prepared. Contact me to discuss similar work.";grid.append(note)}
 ov.style.display="block";ov.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";ov.scrollTop=0;if(gs&&!reduce)gs.fromTo(ov,{opacity:0},{opacity:1,duration:.25});close?.focus()}
projects.forEach((p,i)=>{const b=document.createElement("button");b.type="button";b.className="cat";const n=document.createElement("small");n.textContent=`0${i+1}`;const t=document.createElement("span");t.className="d";t.textContent=p.name;b.append(n,t);b.addEventListener("click",()=>openModal(p,i));b.addEventListener("pointerenter",()=>{if(gs&&!reduce)gs.to("#work",{backgroundColor:"rgba(11,30,20,.48)",duration:.35})});b.addEventListener("pointerleave",()=>{if(gs&&!reduce)gs.to("#work",{backgroundColor:"rgba(5,7,6,0)",duration:.35})});cats?.append(b)});
close?.addEventListener("click",closeModal);ov?.addEventListener("click",e=>{if(e.target===ov)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){setMenu(false);closeModal()}});
const services=["WordPress Development","Elementor Development","WooCommerce","Business Websites","Landing Pages","Website Customization","Website Maintenance","Responsive Web Design","Custom WordPress Work","Basic Plugin Development"],stage=$("#stage"),ring3=$("#ring3"),bgh=$(".bgh");
if(stage&&ring3){const w=mobile?150:210,r=Math.round((w+26)/2/Math.tan(Math.PI/services.length));stage.style.setProperty("--cw",w+"px");
 const cards=services.map((s,i)=>{const c=document.createElement("div");c.className="c3";c.style.transform=`rotateY(${i*360/services.length}deg) translateZ(${r}px)`;const inner=document.createElement("div");inner.className="fl";const num=document.createElement("i");num.textContent=String(i+1).padStart(2,"0");const title=document.createElement("b");title.textContent=s;inner.append(num,title);c.append(inner);ring3.append(c);return c});
 let angle=0,drag=false,last=0,velocity=0,hover=false;const paint=()=>{ring3.style.transform=`translateZ(${-r}px) rotateY(${angle}deg)`;cards.forEach((c,i)=>{const f=Math.cos((i*360/services.length+angle)*Math.PI/180);c.style.opacity=String(.35+.65*(f+1)/2)});if(bgh)bgh.style.transform=`translate(-50%,-50%) translateX(${Math.sin(angle*Math.PI/180)*20}px)`};
 stage.tabIndex=0;stage.setAttribute("role","group");stage.setAttribute("aria-label","Interactive services carousel. Drag to rotate or use arrow keys.");
 stage.addEventListener("pointerdown",e=>{drag=true;last=e.clientX;stage.setPointerCapture?.(e.pointerId);stage.style.cursor="grabbing"});
 stage.addEventListener("pointermove",e=>{if(drag){const dx=e.clientX-last;last=e.clientX;angle+=dx*.42;velocity=dx*.3;paint()}});
 ["pointerup","pointercancel","lostpointercapture"].forEach(t=>stage.addEventListener(t,()=>{drag=false;stage.style.cursor="grab"}));
 stage.addEventListener("pointerenter",()=>hover=true);stage.addEventListener("pointerleave",()=>hover=false);
 stage.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){angle+=e.key==="ArrowLeft"?-24:24;paint();e.preventDefault()}});
 if(!reduce)(function spin(){if(!drag){velocity+=(hover?0:.12-velocity)*.035;angle+=velocity;paint()}requestAnimationFrame(spin)})();else paint()
}
$$(".sw").forEach(b=>b.addEventListener("click",()=>{const color=b.dataset.c;if(!color)return;document.documentElement.style.setProperty("--g",color);$$(".sw").forEach(x=>{const on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",String(on))})}));
$$("[data-n]").forEach(el=>{const target=Number(el.dataset.n);if(!Number.isFinite(target))return;let done=false;const run=()=>{if(done)return;done=true;if(reduce){el.textContent=target;return}const start=performance.now(),duration=1300;const step=now=>{const p=Math.min(1,(now-start)/duration);el.textContent=Math.round(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
 if("IntersectionObserver"in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();run()}},{threshold:.3});io.observe(el)}else run()});
const big=$("#big");if(big){big.textContent="LET'S WORK TOGETHER";if(fine&&!reduce){big.innerHTML=[...big.textContent].map(ch=>ch===" "?'<span class="sp"> </span>':`<span>${ch}</span>`).join("");const letters=$$("span",big);let px=-1000,py=-1000;addEventListener("pointermove",e=>{px=e.clientX;py=e.clientY},{passive:true});(function react(){letters.forEach(l=>{const r=l.getBoundingClientRect(),d=Math.hypot(px-r.left-r.width/2,py-r.top-r.height/2),f=Math.max(0,1-d/220);l.style.transform=`translateY(${-f*18}px) scaleY(${1+f*.2})`;l.style.color=f>.4?"var(--g)":""});requestAnimationFrame(react)})()}}
})();